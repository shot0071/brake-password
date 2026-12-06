# HackLock — presentation dashboard

A live, projector-friendly page for showing the timing attack to an audience.
It has three modes, as tabs at the top of the page — only one can use the
board's (one) serial port at a time, and switching tabs stops whichever mode
was running:

- **Machine reveal** — the original demo. A big "Reveal the Code" button runs
  the real recovery on the board: 10 tiles per PIN position fill in with bars
  as each digit is timed, the slowest tile is highlighted as the chosen
  digit, a 4-digit display fills in live, and a small staircase chart builds
  response time vs. number of correct leading digits. A "Hardened mode"
  toggle switches the board's firmware mode first, so the same demo can be
  re-run to show the bars go flat and the attack fails.
- **Live keypad** — a passive view: the server only *reads* the serial port,
  streaming every attempt's response time as the audience (or a volunteer)
  types guesses on the physical keypad. Shows the latest attempt's time as a
  big number and bar, a "warmer / colder" indicator versus the previous
  attempt (longer = closer, because more leading digits matched), and a
  scrolling log of recent attempts.
- **Human vs machine** — a scoreboard. Round 1: a human guesses on the
  keypad; a live counter tracks attempts until the board answers OK. Round 2:
  the automatic attack reports how many candidates it measured to find the
  same code. Both counts are shown side by side with the winner highlighted
  and a one-line takeaway (e.g. "the timing leak turns 10000 possibilities
  into about 40 measurements").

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

   **Machine reveal:**
3. On the **Machine reveal** tab, leave "Hardened mode" OFF and click
   **Reveal the Code**: the tiles fill in, the slowest tile per row lights
   up, the 4-digit display fills in live, the staircase chart climbs, and it
   ends on a big **CODE FOUND** — the board itself opens the servo and
   lights the green LED on the final correct try.
4. Switch **Hardened mode** ON and click **Reveal the Code** again (same
   button sends the mode switch to the board first): this time the bars stay
   flat with no clear winner, and it ends on **CODE NOT FOUND**, explained as
   the fix working — the constant-time firmware gives the attacker nothing
   to measure.

   **Live keypad:**
5. Switch to the **Live keypad** tab and click **Start listening**. Hand
   someone the keypad (vulnerable mode must be on) and let them type guesses
   — each attempt's time and the warmer/colder indicator update instantly,
   and the log below fills in. Click **Stop** when done (also stops
   automatically if the tab is switched away).

   **Human vs machine:**
6. Switch to the **Human vs machine** tab and click **Start human round**.
   Have a volunteer guess on the keypad until the lock opens — the human
   counter climbs live and the round ends itself on the first OK (or click
   **Stop human round** to cancel).
7. Click **Run machine round** (uses the same samples-per-digit and
   hardened-mode controls as the Machine reveal tab): it runs the automatic
   attack and reports how many candidates it measured. The lower count is
   highlighted as the winner, with a one-line takeaway underneath.

   **Any mode:**
8. If the board is disconnected or the serial port drops mid-run, the page
   shows a clear red "SERIAL DISCONNECTED" banner with the error instead of
   hanging or crashing the server; just fix the connection and try again.

## How it fits together

`server.py` reuses `tools/attack/attack.py` directly — `open_target()` for
the serial/TCP transport and `recover()` for the actual digit-by-digit
timing attack (with an optional `on_event` callback, added in `attack.py`,
that streams live progress; it also uses `attack.py`'s `probe()` under the
hood, which measures with "PROBE" instead of "TRY" so scanning never
actuates the servo/LEDs mid-run). Nothing about the serial protocol or the
recovery algorithm is duplicated here; this is just a browser front end for
it, served over Server-Sent Events (`GET /api/events`) so the page updates
in real time.

The **Live keypad** and **Human vs machine** modes read the same
`RESULT <OK|NO> <microseconds>` line the firmware prints after *every*
attempt (keypad or Serial) — the server just holds the transport open and
reads, never writing to it, so a human can type on the physical keypad while
the page watches. Only one mode may hold the port at a time; the server
enforces this (a second mode's start request gets HTTP 409) and the page
stops the active mode automatically when you switch tabs.
