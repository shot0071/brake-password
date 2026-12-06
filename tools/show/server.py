#!/usr/bin/env python3
# ============================================================
#  HackLock - presentation dashboard backend
#
#  A small LOCAL web server (Python standard library only, no Flask) that
#  drives the real board's recover() live, for a classroom projector.
#
#  It REUSES tools/attack/attack.py entirely for the serial/TCP transport
#  (open_target) and the recovery algorithm (recover), instead of
#  duplicating either. recover() takes an optional on_event callback
#  (added in attack.py) that this server turns into a live event stream:
#  the browser page subscribes once via Server-Sent Events (GET /api/events)
#  and every attack.recover() progress event is pushed to it as it happens.
#
#  Three modes share the ONE serial port, so only one may run at a time
#  (enforced by _port_lock / _active_mode below):
#    - "reveal"  : the original automatic attack.recover() run.
#    - "keypad"  : passive live view -- holds the port open read-only and
#                  streams every "RESULT <OK|NO> <us>" line the firmware
#                  prints for ANY attempt, including ones typed on the
#                  physical keypad. Never writes to the port.
#    - "hvm"     : human-vs-machine scoreboard -- a human round (counts
#                  physical attempts, read-only, until an OK) followed by
#                  a machine round (attack.recover(), counts candidates).
#
#  Routes:
#    GET  /                   the dashboard page (tools/show/index.html)
#    GET  /api/events         Server-Sent Events stream (opened once on load)
#    GET  /api/config         {"target": <default target string>}
#    POST /api/start          {target,mode,length,samples} -> "reveal" run
#    POST /api/keypad/start   {target}                     -> start "keypad"
#    POST /api/keypad/stop    {}                            -> stop "keypad"
#    POST /api/hvm/human/start   {target}                  -> start human round
#    POST /api/hvm/human/stop    {}                         -> cancel human round
#    POST /api/hvm/machine/start {target,mode,samples}      -> start machine round
#
#  Run it, then open the printed URL in a browser (ideally full-screen on
#  the projector). See tools/show/README.md for the exact commands.
# ============================================================

import argparse
import json
import os
import queue
import re
import sys
import threading
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

HERE = os.path.dirname(os.path.abspath(__file__))
ATTACK_DIR = os.path.join(HERE, "..", "attack")
sys.path.insert(0, ATTACK_DIR)   # so "import attack" finds tools/attack/attack.py
import attack  # noqa: E402  (open_target, recover -- reused, not duplicated)

INDEX_HTML = os.path.join(HERE, "index.html")

# ----------------------- pub/sub for SSE -------------------
# Every connected browser tab gets its own queue; broadcast() fans events
# out to all of them. A classroom demo normally has exactly one viewer
# (the projector tab), but this supports more without extra code.
_subscribers = []
_subscribers_lock = threading.Lock()


def broadcast(event):
    with _subscribers_lock:
        for q in _subscribers:
            q.put(event)


def subscribe():
    q = queue.Queue()
    with _subscribers_lock:
        _subscribers.append(q)
    return q


def unsubscribe(q):
    with _subscribers_lock:
        if q in _subscribers:
            _subscribers.remove(q)


# ----------------------- port exclusivity --------------------
# The board has ONE serial port -- only one of "reveal" / "keypad" / "hvm"
# may hold it at a time. _port_lock is the actual mutex; _active_mode is
# just for /api/config-style introspection and clearer error messages.
_port_lock = threading.Lock()
_active_mode = {"name": None}
_active_mode_lock = threading.Lock()

DEFAULT_TARGET = "serial:COM3:115200"   # overridden by --target; read by GET /api/config


def acquire_mode(name):
    if not _port_lock.acquire(blocking=False):
        return False
    with _active_mode_lock:
        _active_mode["name"] = name
    return True


def release_mode():
    with _active_mode_lock:
        _active_mode["name"] = None
    _port_lock.release()


# ----------------------- mode: reveal ------------------------
def run_recover(target, mode, length, samples):
    """Runs in a background thread. Never raises: every failure becomes an
    'error' event instead of killing the thread or the server."""
    dev = None
    try:
        broadcast({"type": "status", "message": f"Connecting to {target} ..."})
        dev = attack.open_target(target)

        if mode:
            # Opening the serial port resets the ESP32 to its default
            # (vulnerable) mode, so the requested mode is sent first.
            dev.send("MODE VULN" if mode == "vuln" else "MODE SAFE")
            time.sleep(0.2)
            dev.recv_line()
        broadcast({"type": "mode_set", "mode": mode or "vuln"})

        attack.recover(dev, length, "0123456789", samples, "0",
                        on_event=broadcast)
    except Exception as exc:                      # e.g. serial disconnected
        broadcast({"type": "error", "message": str(exc)})
    finally:
        if dev is not None:
            dev.close()
        release_mode()


def start_run(target, mode, length, samples):
    if not acquire_mode("reveal"):
        return False
    threading.Thread(target=run_recover, args=(target, mode, length, samples),
                      daemon=True).start()
    return True


# ----------------------- mode: keypad (passive) ---------------
# Holds the port open READ-ONLY and streams every RESULT line the firmware
# prints for any attempt (keypad or Serial). Never writes to the port.
RESULT_RE = re.compile(r"^RESULT (OK|NO) (\d+)$")

_keypad_stop = threading.Event()


def run_keypad(target):
    dev = None
    last_us = None
    try:
        broadcast({"type": "status", "message": f"Listening on {target} (keypad mode) ..."})
        dev = attack.open_target(target)
        broadcast({"type": "keypad_started"})
        while not _keypad_stop.is_set():
            try:
                raw = dev.recv_line()
            except TimeoutError:
                continue                      # just a read timeout, keep listening
            if not raw:
                continue
            line = raw.decode(errors="replace").strip()
            m = RESULT_RE.match(line)
            if not m:
                continue                      # ignore anything that isn't a RESULT line
            answer, us = m.group(1), int(m.group(2))
            warmer = None if last_us is None else (us > last_us)
            broadcast({"type": "keypad_result", "answer": answer, "us": us, "warmer": warmer})
            last_us = us
    except Exception as exc:                  # e.g. serial disconnected
        broadcast({"type": "error", "message": str(exc)})
    finally:
        if dev is not None:
            dev.close()
        broadcast({"type": "keypad_stopped"})
        release_mode()


def start_keypad(target):
    if not acquire_mode("keypad"):
        return False
    _keypad_stop.clear()
    threading.Thread(target=run_keypad, args=(target,), daemon=True).start()
    return True


def stop_keypad():
    _keypad_stop.set()


# ----------------------- mode: human vs machine ---------------
# Round 1 (human): passive listener like "keypad", but counts attempts and
# stops itself as soon as an OK comes back.
# Round 2 (machine): a normal recover() run, counting one "measurement" per
# candidate digit tried (i.e. per "sample" event -- attack.recover() already
# takes several raw samples per candidate internally and reports one timing
# per candidate, which is the fair unit to compare against a human attempt).
_hvm_stop = threading.Event()
_hvm_human_total = {"count": None}


def run_hvm_human(target):
    dev = None
    count = 0
    try:
        broadcast({"type": "status", "message": f"Listening on {target} (human round) ..."})
        dev = attack.open_target(target)
        broadcast({"type": "hvm_human_started"})
        while not _hvm_stop.is_set():
            try:
                raw = dev.recv_line()
            except TimeoutError:
                continue
            if not raw:
                continue
            line = raw.decode(errors="replace").strip()
            m = RESULT_RE.match(line)
            if not m:
                continue
            answer = m.group(1)
            count += 1
            broadcast({"type": "hvm_human_attempt", "count": count, "answer": answer})
            if answer == "OK":
                break
    except Exception as exc:
        broadcast({"type": "error", "message": str(exc)})
        count = None
    finally:
        if dev is not None:
            dev.close()
        if count is not None:
            _hvm_human_total["count"] = count
            broadcast({"type": "hvm_human_done", "count": count})
        release_mode()


def start_hvm_human(target):
    if not acquire_mode("hvm"):
        return False
    _hvm_stop.clear()
    _hvm_human_total["count"] = None
    threading.Thread(target=run_hvm_human, args=(target,), daemon=True).start()
    return True


def stop_hvm_human():
    _hvm_stop.set()


def run_hvm_machine(target, mode, samples):
    dev = None
    machine_count = {"n": 0}

    def on_event(ev):
        # Only count here -- the hvm UI has its own scoreboard, not the
        # reveal panel's tiles/chart, so recover()'s raw events are not
        # forwarded to the page (they'd just confuse the hidden reveal tab).
        if ev.get("type") == "sample":
            machine_count["n"] += 1

    try:
        broadcast({"type": "status", "message": f"Connecting to {target} (machine round) ..."})
        dev = attack.open_target(target)
        if mode:
            dev.send("MODE VULN" if mode == "vuln" else "MODE SAFE")
            time.sleep(0.2)
            dev.recv_line()
        broadcast({"type": "hvm_machine_started"})
        attack.recover(dev, 4, "0123456789", samples, "0", on_event=on_event)

        human = _hvm_human_total["count"]
        machine = machine_count["n"]
        if human is None:
            broadcast({"type": "hvm_machine_done", "count": machine})
        else:
            winner = "human" if human < machine else ("machine" if machine < human else "tie")
            takeaway = (
                f"The timing leak turns {10 ** 4} possibilities into about "
                f"{machine} measurements -- the machine round took {machine} "
                f"candidates to the human round's {human} attempts."
            )
            broadcast({"type": "hvm_scoreboard", "human": human, "machine": machine,
                       "winner": winner, "takeaway": takeaway})
    except Exception as exc:
        broadcast({"type": "error", "message": str(exc)})
    finally:
        if dev is not None:
            dev.close()
        release_mode()


def start_hvm_machine(target, mode, samples):
    if not acquire_mode("hvm"):
        return False
    threading.Thread(target=run_hvm_machine, args=(target, mode, samples),
                      daemon=True).start()
    return True


# ----------------------- HTTP handler -----------------------
class Handler(BaseHTTPRequestHandler):
    server_version = "HackLockShow/1"

    def log_message(self, fmt, *args):
        print(f"[show] {self.address_string()} " + fmt % args)

    def _send_json(self, code, payload):
        body = json.dumps(payload).encode()
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        if self.path in ("/", "/index.html"):
            self._serve_index()
        elif self.path == "/api/events":
            self._serve_events()
        elif self.path == "/api/config":
            self._send_json(200, {"target": DEFAULT_TARGET})
        else:
            self.send_error(404, "not found")

    def do_POST(self):
        if self.path == "/api/start":
            self._handle_start()
        elif self.path == "/api/keypad/start":
            self._handle_keypad_start()
        elif self.path == "/api/keypad/stop":
            stop_keypad()
            self._send_json(200, {"status": "stopping"})
        elif self.path == "/api/hvm/human/start":
            self._handle_hvm_human_start()
        elif self.path == "/api/hvm/human/stop":
            stop_hvm_human()
            self._send_json(200, {"status": "stopping"})
        elif self.path == "/api/hvm/machine/start":
            self._handle_hvm_machine_start()
        else:
            self.send_error(404, "not found")

    def _read_json_body(self):
        length = int(self.headers.get("Content-Length", 0))
        try:
            return json.loads(self.rfile.read(length) or b"{}")
        except json.JSONDecodeError:
            return None

    # ---- handlers ----
    def _serve_index(self):
        try:
            with open(INDEX_HTML, "rb") as fh:
                body = fh.read()
        except OSError as exc:
            self.send_error(500, f"cannot read index.html: {exc}")
            return
        self.send_response(200)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def _serve_events(self):
        self.send_response(200)
        self.send_header("Content-Type", "text/event-stream")
        self.send_header("Cache-Control", "no-cache")
        self.send_header("Connection", "keep-alive")
        self.end_headers()
        q = subscribe()
        try:
            while True:
                try:
                    event = q.get(timeout=15)
                    line = f"data: {json.dumps(event)}\n\n".encode()
                except queue.Empty:
                    line = b": keep-alive\n\n"       # stop proxies/browsers timing out
                self.wfile.write(line)
                self.wfile.flush()
        except (BrokenPipeError, ConnectionResetError):
            pass                                     # browser tab closed/reloaded
        finally:
            unsubscribe(q)

    def _handle_start(self):
        body = self._read_json_body()
        if body is None:
            self._send_json(400, {"error": "bad JSON body"})
            return
        target = body.get("target", "").strip()
        if not target:
            self._send_json(400, {"error": "missing 'target'"})
            return
        mode = body.get("mode")                       # "vuln" | "safe" | None
        pin_length = int(body.get("length", 4))
        samples = int(body.get("samples", 10))

        if start_run(target, mode, pin_length, samples):
            self._send_json(202, {"status": "started"})
        else:
            self._send_json(409, {"error": f"'{_active_mode['name']}' mode is already using the port"})

    def _handle_keypad_start(self):
        body = self._read_json_body()
        if body is None:
            self._send_json(400, {"error": "bad JSON body"})
            return
        target = body.get("target", "").strip()
        if not target:
            self._send_json(400, {"error": "missing 'target'"})
            return
        if start_keypad(target):
            self._send_json(202, {"status": "started"})
        else:
            self._send_json(409, {"error": f"'{_active_mode['name']}' mode is already using the port"})

    def _handle_hvm_human_start(self):
        body = self._read_json_body()
        if body is None:
            self._send_json(400, {"error": "bad JSON body"})
            return
        target = body.get("target", "").strip()
        if not target:
            self._send_json(400, {"error": "missing 'target'"})
            return
        if start_hvm_human(target):
            self._send_json(202, {"status": "started"})
        else:
            self._send_json(409, {"error": f"'{_active_mode['name']}' mode is already using the port"})

    def _handle_hvm_machine_start(self):
        body = self._read_json_body()
        if body is None:
            self._send_json(400, {"error": "bad JSON body"})
            return
        target = body.get("target", "").strip()
        if not target:
            self._send_json(400, {"error": "missing 'target'"})
            return
        mode = body.get("mode")
        samples = int(body.get("samples", 10))
        if start_hvm_machine(target, mode, samples):
            self._send_json(202, {"status": "started"})
        else:
            self._send_json(409, {"error": f"'{_active_mode['name']}' mode is already using the port"})


def main():
    ap = argparse.ArgumentParser(description="HackLock presentation dashboard")
    ap.add_argument("--host", default="127.0.0.1")
    ap.add_argument("--port", type=int, default=8000)
    ap.add_argument("--target", default="serial:COM3:115200",
                    help="default board target pre-filled on the page")
    args = ap.parse_args()

    # Stash the default target where GET /api/config (and the page's JS) read it.
    global DEFAULT_TARGET
    DEFAULT_TARGET = args.target


    srv = ThreadingHTTPServer((args.host, args.port), Handler)
    url = f"http://{args.host}:{args.port}/"
    print(f"HackLock dashboard ready.  Open {url}")
    print(f"Default board target: {args.target}  (editable on the page)")
    print("Ctrl+C to stop.")
    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        print("\nstopped")
    finally:
        srv.server_close()


if __name__ == "__main__":
    main()
