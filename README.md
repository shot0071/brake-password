# HackLock

An educational keypad lock built on an ESP32, used to teach **side-channel security** in a hands-on way. The firmware has two modes, a deliberately weak one and a hardened one, so students can see, measure, and then close a real timing leak on physical hardware.

Course project for **Systémové myslenie v IT (SMVIT)**, STU FIIT Bratislava, 2026/2027.

Built on the [STHDF class template](https://github.com/06-STH-Projects/2026_sthdf_class_template) (clean clone, project history preserved).

---

## What it is

HackLock is a small box with a keypad. You type a PIN. If it is correct, a servo opens the lid. A wrong PIN lights the red LED. The interesting part is *how* the firmware checks the PIN:

- The **learning (weak) firmware** compares the entered PIN against the secret one character by character and reacts as soon as the first wrong character appears. This makes the device's response time depend on how many leading characters were correct — a classic **timing side channel**.
- The **hardened firmware** checks the whole PIN in constant time, so the response time no longer leaks information.

**Why does a better guess take longer?** The weak check loops over the PIN one digit at a time and, for every digit that *matches*, spends a tiny extra slice of time before moving to the next one; the moment it hits a *wrong* digit it returns immediately. So the more correct leading digits a guess has, the more of those slices it pays, and the **slower** the answer comes back. A completely wrong guess (first digit already wrong) is the **fastest** of all. This is the normal direction of a real early-exit string-comparison leak — slower means "more of your guess was right" — and the attack exploits it directly: for each position it tries all ten digits and keeps the one whose answer is consistently the **slowest** as the correct digit (`recover()` in `tools/attack/attack.py`).

A companion tool on a laptop measures the device's response time over the serial link, so the two firmware versions can be compared on the same hardware. The goal is to make an invisible class of bug (a few microseconds of difference) visible and measurable, and then to show the fix working.

> **Scope note:** HackLock is a teaching aid. It demonstrates a well-known vulnerability class against *our own* device and is meant for classroom and self-study use.

---

## Repository layout

Project folders:

```
.
├── firmware/
│   └── hacklock/            # ESP32 sketch (keys A / B switch between weak and constant-time)
├── hardware/                # OpenSCAD files of the enclosure and part models
├── measurements/            # timing data, logs and plots comparing the two versions
├── tools/
│   ├── attack/              # timing measurement and PIN recovery tools
│   ├── emulator/            # desktop emulator of the lock (no hardware needed)
│   ├── show/                # live presentation dashboard that attacks the real board
│   └── web3d/               # interactive 3D web viewer
├── wokwi/                   # Wokwi simulation files
├── docs/                    # usage, wiring, diagrams, notes
└── README.md
```

Course template (STHDF knowledge system):

```
├── content/docs/sk/         # course content, incl. sthdf/<PRJ-folder>/students/ (the 7 mandatory sections)
├── core/                    # shared tooling and automation (Makefile targets, generators)
├── config/                  # per-methodology configuration
├── mk/, Makefile*           # make targets (run `make help`)
├── publishing/docusaurus/   # Docusaurus site for publishing the content
└── .github/                 # CI workflows from the template
```

*(Planned folders are added as each part lands — see the commit history and `docs/` for progress.)*

---

## 3D web viewer

A web page with the box in 3D, a working keypad, the lid and servo physics, a timing attack you can watch and short lessons about each part.

![HackLock 3D viewer](docs/img/3d/web-viewer.png)

### Run it on your computer

You need Git, Python 3 and a browser. The 3D model is already built, so there is nothing else to install.

```bash
git clone https://github.com/shot0071/brake-password.git
cd brake-password
git switch feature/template
python3 -m http.server -d tools/web3d/site 8000
```

Open <http://localhost:8000> in the browser. Press `Ctrl+C` in the terminal to stop the server. On Windows type `python` instead of `python3`.

Opening `index.html` by double click does not work, because the browser blocks loading the model from a local file.

The attack on the page is a simulation that runs in the browser. To attack the emulator or the real board, use the Python tools described in [docs/USAGE.md](docs/USAGE.md).

You only need to rebuild the model after changing a file in `hardware/`. That needs OpenSCAD. See [tools/web3d/README.md](tools/web3d/README.md).

### Present it

The same page holds our presentation. Start the server as above and open <http://localhost:8000/#/talk>, or press **Present** in the top bar. The slides use the live 3D model, keypad and attack, so you do not have to switch between PowerPoint and a demo.

- The whole site is in English and Slovak. The **EN | SK** switch is in the top bar, and the page remembers the choice. The talk opens in Slovak the first time. Add `?lang=sk` or `?lang=en` to the address to force a language.
- There are two paths through the same deck. It starts with a title slide (what HackLock is, the course and the team). **Pitch** has 9 slides and the full talk has 15. Press `P` to switch.
- Arrows, Space, PageUp and PageDown move through the slides and their steps. Home and End jump to the start and the end. For full screen use the browser's own F11. On a touch screen, swipe.
- Every slide has its own address, for example `#/talk/10.0`, so reloading or the back button keeps your place.
- For a PDF, open the browser's print dialog and save as PDF. Each slide of the chosen path becomes one 16:9 page.
- The live slides are a simulation. For the real board, switch to `tools/show` (next section). The sources for every real-world attack on the slides are in [docs/talk/SOURCES.md](docs/talk/SOURCES.md).

---

## Live demo on the real board

`tools/show` is a page for the projector that runs the timing attack on the real board and fills in the code live. It has three tabs: **Machine reveal** (the attack, with a switch for the hardened mode), **Live keypad** (shows the response time of every guess typed on the keypad) and **Human vs machine** (counts how many guesses a person needs against the attack). It works offline and only needs `pyserial`.

```bash
cd tools/attack && pip install -r requirements.txt
cd ../show
python server.py --target serial:COM3:115200 --port 8001
```

Open <http://127.0.0.1:8001>. Close the Arduino Serial Monitor first, because only one program can use the serial port. The 3D viewer above is a simulation and needs no board. See [tools/show/README.md](tools/show/README.md) for the run order.

On the keypad, `A` selects the weak mode, `B` the constant-time mode and `C` sets a new code.

---

## Course site (the teacher's template)

The repository is built on the course template, a Docusaurus site that shows the course pages from `content/docs/sk/`. Our pages are in the menu under STHDF (SK), then PRJ-711-HackLock.

You need Node.js 22 (see `.nvmrc`) and `make`.

```bash
cd publishing/docusaurus && npm install && cd ../..   # first time only
make SY01-sync-content
make dev
```

Open <http://localhost:3000>. Press `Ctrl+C` to stop the server. Run `make SY01-sync-content` again after you edit a page, because the site reads a copy of `content/docs`. The sync also rewrites three `KNIFE_Overview_*` files and creates `content/docs/en/knifes/knifes_overview/`. They are generated, so do not commit them. To drop them:

```bash
git restore content/docs/sk/knifes/knifes_overview
rm -rf content/docs/en/knifes/knifes_overview
```

`make help` lists the other targets of the template.

---

## Hardware

| Part | Approx. price |
|------|---------------|
| ESP32 dev board | €5–8 |
| 4×4 membrane keypad | €1–2 |
| SG90 micro servo | €2–3 |
| LEDs, resistors, jumper wires, breadboard | €3–5 |
| Buzzer | ~€1 |
| **Total** | **~€25-30** |

The enclosure is designed in OpenSCAD and 3D printed (`hardware/enclosure/`).

---

## Emulator (run it without hardware)

Before the parts arrive, the whole concept can be explored in software. The emulator reproduces the lock's PIN-check behaviour on a PC, so the timing difference can be studied and the measurement/analysis tooling can be developed in parallel with the hardware.

```bash
cd tools/emulator
python emulator.py --mode vulnerable
```

Start it with `--mode hardened` for the constant-time lock. The other options and the attack commands are in [docs/USAGE.md](docs/USAGE.md).

---

## Quick start (for a new teammate)

The first three need no hardware. The last two need the board flashed from
`firmware/hacklock/hacklock.ino`. The board starts in the weak mode. Press `A`
(weak) or `B` (constant-time) on the keypad to switch, or add `--mode vuln` or
`--mode safe` to `attack.py`. Full details are in [`docs/USAGE.md`](docs/USAGE.md).

```bash
cd tools/attack

# 1) Emulator demo: start the leaky lock (one terminal), recover its PIN (another)
python ../emulator/emulator.py --mode vulnerable
python attack.py --target tcp:127.0.0.1:5555 recover --length 4

# 2) Self-test: run the whole experiment on the emulator and check it is "crisp"
python selftest.py

# 3) Live demo by hand: type PINs and watch the response-time bar grow
python live.py --target tcp:127.0.0.1:5555

# 4) Real board (adjust the COM port): watch timing by hand, then recover the PIN
python live.py   --target serial:COM3:115200
python attack.py --target serial:COM3:115200 recover --length 4
```

The emulator and the board speak the same protocol and behave the same way, so
you can learn the whole flow on the emulator before touching hardware.

---

## Design diagrams

Architecture, deployment, attack sequence and state machine are in [docs/diagrams.md](docs/diagrams.md).

---

## Course documentation (STHDF)

The mandatory course sections (About Me, Knowledge Contribution, Project Summary, Project Outcomes, Pitch Presentation, Final Presentation, Reflexia) live under `content/docs/sk/sthdf/<PRJ-folder>/students/`. Start from `students/index.md`, which holds the checklist.

Useful commands (from the repository root):

```bash
make help
```

---

## Team

| Role | Person |
|------|--------|
| Firmware & security | Nazar Bohach (ST-003) — [devNazarBohach](https://github.com/devNazarBohach) |
| Fabrication / enclosure | Mykola Malesh (ST-028) [MykolaMalesh](https://github.com/shot0071) |
| Documentation, 7Ds & diagrams | Viktor Hutsuliak (ST-005) — [Vtoshik](https://github.com/Vtoshik) |

---

## Status

Active — course project, autumn semester 2026/2027. See the commit history and `docs/` for weekly progress.

## License

Educational project. Code under MIT (`LICENSE`), documentation under CC-BY 4.0 (`LICENSE-DOCS`, see course template), unless noted otherwise.
