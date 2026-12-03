# HackLock — presentation dashboard

A live, projector-friendly page for showing the timing attack to an audience:
a big "Reveal the Code" button runs the real recovery on the board, 10 tiles
per PIN position fill in with bars as each digit is timed, the slowest tile
is highlighted as the chosen digit, a 4-digit display fills in live, and a
small staircase chart builds response time vs. number of correct leading
digits. A "Hardened mode" toggle switches the board's firmware mode first, so
the same demo can be re-run to show the bars go flat and the attack fails.

**Fully offline.** The page is plain HTML/CSS/JS, nothing inline-fetched from
a CDN or the internet — it works with no venue wifi at all. The backend is
Python standard library only (`http.server`); the only dependency is
`pyserial`, already required by `tools/attack/`.

## Start commands

```bash
cd tools/attack
pip install -r requirements.txt     # first time only (pyserial)

cd ../show
python server.py --target serial:COM3:115200
```
Then open the printed URL (default `http://127.0.0.1:8000/`) in a browser —
ideally full-screen on the projector.

Useful flags: `--port 8000` (change if busy), `--host 127.0.0.1` (use `0.0.0.0`
to let other devices on the room network open the page too). The `--target`
is only the page's pre-filled default; it can be edited on the page itself
without restarting the server.

## Run order for the presenter

1. Make sure the board is flashed with the current `firmware/hacklock/hacklock.ino`
   (it needs the runtime `MODE VULN` / `MODE SAFE` support) and nothing else
   has the serial port open (close the Arduino Serial Monitor, `monitor.py`,
   `live.py`, etc. — only one program can use the port at a time).
2. Start `server.py` as above and open the page. Check the "Board target"
   field matches the real COM port.
3. Leave the "Hardened mode" toggle OFF and click **Reveal the Code**: the
   tiles fill in, the slowest tile per row lights up, the 4-digit display
   fills in live, the staircase chart climbs, and it ends on a big
   **CODE FOUND** — the board itself opens the servo and lights the green LED
   on the final correct try.
4. Switch **Hardened mode** ON and click **Reveal the Code** again (same
   button sends the mode switch to the board first): this time the bars stay
   flat with no clear winner, and it ends on **CODE NOT FOUND**, explained as
   the fix working — the constant-time firmware gives the attacker nothing
   to measure.
5. If the board is disconnected or the serial port drops mid-run, the page
   shows a clear red "SERIAL DISCONNECTED" banner with the error instead of
   hanging or crashing the server; just fix the connection and click the
   button again.

## How it fits together

`server.py` reuses `tools/attack/attack.py` directly — `open_target()` for
the serial/TCP transport and `recover()` for the actual digit-by-digit
timing attack (with an optional `on_event` callback, added in `attack.py`,
that streams live progress). Nothing about the serial protocol or the
recovery algorithm is duplicated here; this is just a browser front end for
it, served over Server-Sent Events (`GET /api/events`) so the page updates
in real time as each sample comes back from the board.
