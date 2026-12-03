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
#  Routes:
#    GET  /                 the dashboard page (tools/show/index.html)
#    GET  /api/events       Server-Sent Events stream (opened once on load)
#    POST /api/start        {"target","mode","length","samples"} -> starts
#                           a run in a background thread (202 Accepted)
#
#  Run it, then open the printed URL in a browser (ideally full-screen on
#  the projector). See tools/show/README.md for the exact commands.
# ============================================================

import argparse
import json
import os
import queue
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


# ----------------------- the run itself --------------------
# Only one recover() run at a time -- the board only has one serial port.
_run_lock = threading.Lock()

DEFAULT_TARGET = "serial:COM3:115200"   # overridden by --target; read by GET /api/config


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
        _run_lock.release()


def start_run(target, mode, length, samples):
    if not _run_lock.acquire(blocking=False):
        return False
    threading.Thread(target=run_recover, args=(target, mode, length, samples),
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
        else:
            self.send_error(404, "not found")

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
        length = int(self.headers.get("Content-Length", 0))
        try:
            body = json.loads(self.rfile.read(length) or b"{}")
        except json.JSONDecodeError:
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
            self._send_json(409, {"error": "a run is already in progress"})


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
