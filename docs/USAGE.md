# HackLock - how to use it

Two ways to run everything: **without hardware** (the emulator on your PC) and
**with hardware** (the ESP32 board). The attack tool is the same in both cases.

---

## A. Without hardware (emulator)

You only need Python 3. Open two terminals.

**Terminal 1 - start the lock (leaky version):**
```bash
cd tools/emulator
python emulator.py --mode vulnerable
```

**Terminal 2 - run the attack:**
```bash
cd tools/attack
python attack.py --target tcp:127.0.0.1:5555 recover --length 4
```
You should see it recover the PIN digit by digit and end with `-> OK`.

**See the timing by hand (optional).** Instead of the automatic attack you can
type PINs yourself and watch the response time and a proportional `#` bar:
```bash
python live.py --target tcp:127.0.0.1:5555
```
Try `0000`, then `1000`, `1370`, `1379`: on the leaky firmware each extra
correct leading digit makes the answer slower, so the bar grows longer. On the
hardened firmware the bar stays the same length whatever you type.

**Now prove the fix.** Stop the emulator (Ctrl+C) and restart it hardened:
```bash
python emulator.py --mode hardened
```
Run the same attack again - this time the recovered PIN is wrong, because the
timing no longer leaks. That contrast is the whole point of the project.

**Make the plot (the main picture):**
```bash
cd tools/attack
pip install -r requirements.txt          # first time only

# with the emulator running in --mode vulnerable:
python attack.py --target tcp:127.0.0.1:5555 measure --out ../../measurements/vulnerable.csv
# restart emulator in --mode hardened, then (give the PIN: timing no longer reveals it):
python attack.py --target tcp:127.0.0.1:5555 measure --secret 1379 --out ../../measurements/hardened.csv

python plot.py ../../measurements/vulnerable.csv ../../measurements/hardened.csv \
       --labels vulnerable hardened --out ../../measurements/leak.png
```
`leak.png` shows a rising "staircase" for the vulnerable firmware (more correct
digits = more time) and a flat line for the hardened one.

---

## B. With hardware (ESP32 board)

### 1. Install the Arduino tools (once)
- Arduino IDE -> **Boards Manager** -> install **esp32** (by Espressif).
- **Library Manager** -> install **Keypad** and **ESP32Servo**.

### 2. Flash the firmware
- Open `firmware/hacklock/hacklock.ino`.
- Select your board (e.g. "ESP32 Dev Module") and the right COM port, then Upload.
- The mode is a **runtime switch** now - no re-flash to change it. The board
  **boots in vulnerable (leaky) mode**; switch live with the keypad (`A` =
  vulnerable, `B` = hardened) or the Serial commands `MODE VULN` / `MODE SAFE`.
  It prints `MODE: VULNERABLE` or `MODE: HARDENED` whenever the mode changes.

### 3. Try it by hand
- Open **Serial Monitor** at **115200** baud. You should see `HackLock ready.`
- On the keypad type `1379` then `#`. The servo opens the lid.
- A wrong PIN lights the red LED for 200 ms.

### 4. Run the attack over Serial
Close the Serial Monitor first (only one program can use the port).
```bash
cd tools/attack
pip install -r requirements.txt           # first time only

# Windows:
python attack.py --target serial:COM5:115200 recover --length 4
# Linux/macOS:
python attack.py --target serial:/dev/ttyUSB0:115200 recover --length 4
```
Replace `COM5` / `/dev/ttyUSB0` with your actual port (shown in the Arduino IDE).

You can also drive the board by hand with the live demo (same `--target`):
```bash
python live.py --target serial:COM5:115200
```

**Live physical demo.** Flash the board, then run the read-only monitor:
```bash
python tools/attack/monitor.py --target serial:COM3:115200
```
Now type PINs on the physical keypad and press `#` — the terminal shows the
PIN-check (compare) time for each attempt as a number and a `#` bar, so the
leak is visible as you type. The monitor only reads the port; it never sends.

To show the fix, switch the board to hardened mode and run the attack again -
it fails, because the timing no longer leaks. Switch by pressing `B` on the
keypad, or pass `--mode safe` to `attack.py`. Both `recover` and `measure`
accept `--mode vuln|safe`, which sends the switch before measuring (needed
because opening the serial port resets the board back to vulnerable):
```bash
python attack.py --target serial:COM5:115200 recover --length 4 --mode vuln
python attack.py --target serial:COM5:115200 measure --secret 1379 --mode safe \
       --out ../../measurements/board-hardened.csv
```
Use `measure` + `plot.py` exactly as in section A to get the before/after plot
from the real board.

---

## Protocol (what the tools and firmware say to each other)
```
PC -> lock:   TRY 1379\n
lock -> PC:   OK      (correct)   or   NO   (wrong)

PC -> lock:   PROBE 1379\n      (same timing, never moves the servo or the LED)
lock -> PC:   RESULT OK <us>   or   RESULT NO <us>
```
`attack.py` scans with `PROBE` and sends a single `TRY` at the end to verify the PIN.
On the keypad: 4 digits then `#` to confirm, `*` to clear.

## Tuning the demo
In the firmware (and matching flags on the emulator):
- `SECRET` - the PIN (default `1379`).
- `LEAK_US` - extra microseconds per correct digit on the vulnerable version.
  Bigger = easier to measure (default 1500). On a real board, raise it if the
  attack is unreliable; lower it to make the demo more realistic.
- `RESP_US` - fixed answer time on the hardened version. Keep it larger than the
  slowest possible check.
- `attack.py ... --samples N` - more samples = more reliable, but slower.
