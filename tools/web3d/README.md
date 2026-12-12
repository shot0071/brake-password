# HackLock 3D viewer

This is a web page about the HackLock box. It shows the box in 3D with every part and wire, and you can type a PIN on its keypad and watch the servo lift the lid. It also simulates the lid and servo physics and runs a simulated timing attack against the learning and the hardened firmware. A short course takes a class through all of it.

Six views sit in the top bar. Each has its own address (`#/bench`, `#/leak` and so on), so reloading and the back button work. The 3D scene and your settings stay as they are when you switch.

- **Bench** (`#/bench`) has the 3D model and a keypad. You can orbit, click a part to zoom in, pull the parts apart, make the enclosure solid, glass or hidden, and switch the wires on and off. You type on the page, on the 3D keypad or on your keyboard. The keys A and B switch between the learning and the hardened firmware, and C sets a new code (4 digits, then #), as on the board. The new code is forgotten after a restart, like on the board. A simulated serial monitor prints what `hacklock.ino` prints. A right PIN turns the servo and opens the lid. The keypad display shows a green "OPEN" and the 3D view shows "PIN accepted", and both of those are only on the page. A wrong PIN lights the red LED for 200 ms. The red LED never lights for a right PIN. The button under the 3D view opens the lid and servo physics panel, and the page also offers it after you drag the lid. The panel shows servo, gravity and hand torque, a torque against angle plot and a 4 s trace. At the bottom of the panel a collapsed power section holds the illustrative 5 V rail and brown-out model.
- **The leak** (`#/leak`) shows histograms of the response time for 0 to 3 correct digits. You can switch between simulated answers and the real samples from the board. Short ticks show the averaged values an attacker gets, and a sentence explains what the current settings mean. A small simulation shows how often one attack step is right with the median, the fastest-half mean and the plain mean.
- **Attack** (`#/attack`) runs a JavaScript copy of the digit-by-digit method from `tools/attack/attack.py recover`. By default it takes the median of 15 tries per guess, like the script. It shares its settings with The leak, can repeat the attack 20 times in one go, and lists the real commands for the emulator and the board. It never talks to hardware.
- **Real scale** (`#/scale`) puts the unamplified early-exit difference, an estimate in CPU cycles, next to the USB noise and our 1.5 ms pause. It also works out how many samples an attack would need without the pause.
- **Parts** (`#/parts`) has a card for each part, which flies the camera to it, and the wiring table.
- **Learn** (`#/learn/<chapter>`) is the course. It has nine chapters, on the keypad, the ESP32 and the PIN check, the servo and lid, the red LED, wiring and power, the leak, the attack, the fix and the honest limits. Each chapter has a goal, an explanation, a 3D view, a task, experiment cards with a "Try it" button and two questions. The browser keeps your progress in `localStorage` (`hacklock.learn.v1`) when it is allowed to. All lesson text lives in `site/js/content.js`, so it can be translated.
- **Presentation** (`#/talk/<slide>.<step>`, the **Present** button in the top bar) is our talk, built into the page. It opens in Slovak the first time, and the **EN | SK** switch in the top bar changes the language of the whole site. It opens with a title slide about the project, the course and the team, then three business slides (who HackLock is for, why, and how it reaches classrooms). Two paths go through the same deck: **Pitch** (12 slides) and the full talk (18 slides, with a short overview of what comes next), switched with `P`. Arrows, Space, PageUp and PageDown step through, Home and End jump to the ends, full screen is the browser's F11, and touch screens can swipe. The slides scale to the window, and a slide that still does not fit scrolls inside itself. The live slides move the page's own 3D view, keypad and attack charts into the slide and give them back afterwards. Printing (save as PDF) gives one 16:9 page per slide of the chosen path. Real-world claims on the slides come only from `docs/talk/SOURCES.md`. For the real board, use `tools/show` (`python server.py --target serial:COM3:115200 --port 8001`).

Labels on the page say where a number comes from. `SIM` is simulated, `EST` is our estimate, `MEAS` was measured on the board and `ASSUMED` is a guess about the wiring.

![Web viewer](../../docs/img/3d/web-viewer.png)

The 3D model is generated from the OpenSCAD sources in `hardware/`. Change a `.scad` file, run the build and the page follows.

## Layout

```
hardware/
├── enclosure/
│   ├── krabicka_kolega.scad   # the enclosure (print this). Not edited by the web build.
│   ├── krabicka_detail.scad   # includes the enclosure, swaps the block previews for real-looking parts
│   └── gallery.scad           # all parts side by side
└── parts/                     # preview models, one file per part, each with colour groups
    ├── esp32_devkitc.scad     # ESP32-DevKitC 38 pin, pin-out from Espressif, esp32_pin("IO18")
    ├── servo_sg90.scad        # SG90 with horn and cable, servo_wire_end()
    ├── keypad_4x4.scad        # membrane keypad, ribbon, 8-pin connector, keypad_pin(i)
    ├── breadboard_830.scad    # 830 holes as tiles (fast), bb_hole("a", 25), bb_rail("+", side, k)
    └── led_resistor.scad      # 5 mm LED and 220 R resistor (flat or upright)
tools/web3d/
├── build.py                   # OpenSCAD -> STL -> GLB, and wire paths -> site/model/
├── export.scad                # one piece or colour group per OpenSCAD run, plus anchor points
├── requirements.txt
└── site/                      # the static website (deploy this folder)
    ├── index.html             # markup of the six views
    ├── css/hacklock.css       # styles (local fonts only, no network)
    ├── img/                   # logo icon and favicon, cropped from docs/img/logo/HackLock.png
    ├── js/app.js              # router, scene, interface, charts, attack, Learn (ES module, three.js is a global)
    ├── js/content.js          # lesson chapters and experiments in English (text only)
    ├── js/content-sk.js       # the same lessons and experiments in Slovak, same structure
    ├── js/i18n.js             # language choice, tr() for texts and applyStatic() for index.html
    ├── js/i18n-sk.js          # Slovak texts of the interface (key = the English text)
    ├── js/talk.js             # the presentation: slides, steps, paths, keys, print
    ├── js/talk-content.js     # slide text in Slovak and English, incidents and sources
    ├── css/talk.css           # slide layout on a 1600 x 900 frame, phone layout, print to PDF
    ├── js/physics.js          # lid, SG90 and 5 V rail model, no DOM (runs in Node too)
    ├── js/timing.js           # response-time model of both firmwares, averaging, Monte Carlo
    ├── js/measured.js         # copy of measurements/board-*.csv (real samples)
    ├── vendor/                # three.js r147 (MIT), vendored, no CDN needed
    └── model/                 # generated: hacklock.glb, hacklock.glb.b64.txt, wires.json
```

## Build and run locally

```bash
sudo apt install openscad fonts-liberation        # macOS: brew install --cask openscad
pip install -r tools/web3d/requirements.txt
python3 tools/web3d/build.py                       # about 30-60 s the first time, cached afterwards
python3 -m http.server -d tools/web3d/site 8000    # then open http://localhost:8000
```

Open the page through a web server. If you double-click `index.html`, the browser blocks `fetch()` from `file://` and the page says the 3D model did not load.

`build.py --clean` exports every piece again. Without it the cached STL files in `tools/web3d/build/stl` are reused, so after you change a `.scad` file, use `--clean` or delete the matching STL.

## How it works

1. **Colour groups.** STL has no colour, so every part file wraps its geometry in `grp("name", only)`. `export.scad` places one part exactly as the enclosure does and renders only one group (`-D piece="esp" -D g="pins"`).
2. **Pack.** `build.py` loads all STL files with `trimesh`, gives each a PBR material and writes one GLB. The nodes are named `piece|group` (for example `servo|horn`), and the page uses those names to find the lid, the horn, the LED and the keypad.
3. **Wires.** `export.scad` with `piece="anchors"` prints the world coordinates of the pins, holes, LED legs and cable hole. `build.py` turns them into paths (`model/wires.json`) and the page draws them as tubes.
4. **Page.** three.js loads the GLB and puts the lid and the servo horn on one pivot, the hinge axis, which is also the servo shaft. `js/physics.js` sets the pivot angle, integrated in 0.25 ms steps every frame. The page only redraws the scene when something changed.

Coordinates are in millimetres with Z up. The origin is the outer front-left-bottom corner of the box, the same as in the enclosure file.

## Hosting on GitHub Pages

The folder `tools/web3d/site` is a complete static website with the model already built, so GitHub Pages only has to serve it. No build step and no OpenSCAD are needed.

1. Push the site folder to its own branch. Run this from the repository root, on a branch that contains the viewer.

   ```bash
   git subtree push --prefix tools/web3d/site origin gh-pages
   ```

2. Someone with admin rights on the repository opens Settings, then Pages. Under "Build and deployment" choose "Deploy from a branch", branch `gh-pages`, folder `/ (root)`.

The page then appears at `https://<owner>.github.io/<repository>/`. To publish a newer version, commit your changes and run the command from step 1 again.

A repository has only one Pages site. If the course Docusaurus site should be published from this repository instead, copy the viewer into its static folder and it will be served at `<site>/hacklock-3d/index.html`.

```bash
mkdir -p publishing/docusaurus/static/hacklock-3d
cp -r tools/web3d/site/. publishing/docusaurus/static/hacklock-3d/
```

## Languages

English is the source language and Slovak is the second one. `js/i18n.js` keeps the choice in `localStorage` (`hacklock.lang`), and `?lang=sk` or `?lang=en` in the address forces it. Changing the language reloads the page and keeps the view.

- Texts written in `index.html` and texts built in `js/app.js` are translated through `js/i18n-sk.js`. The key is the English text exactly as it appears in the source, and `{name}` marks a value that the code fills in. A missing key simply shows the English text.
- The lessons and experiments are in `js/content.js` and `js/content-sk.js`. Both files have the same structure, so change them together.
- The labels on numbers are words, not abbreviations: simulated, estimate, measured and assumed (in Slovak simulácia, odhad, namerané and predpoklad).
- The serial monitor prints what the firmware prints, so it stays in English in both languages.

## What is simulated and what is assumed

- **The timings are simulated.** They are built from the firmware constants (`LEAK_US = 1500` for each correct digit, `RESP_US = 8000` in the hardened build), a 2.9 ms USB round trip rounded from the board median of 2921 µs, Gaussian USB noise (0.3 ms by default) and rare delay spikes. The histogram can show the real board samples instead. They live in `js/measured.js`, a copy of `measurements/board-*.csv`, so regenerate that file if the CSVs change.
- **The lid and servo physics are simulated.** The SG90 stall torque of 1.8 kg·cm at 4.8 V and its 0.1 s per 60° come from the datasheet. Our estimates are the 8° control band, 0.8 N·cm of gear friction, a reflected motor inertia of 1.5e-4 kg·m², a 650 mA stall current and a lid mass of 66 g. That mass is 90 % of solid PLA for the 175 × 105 × 3 mm lid with its lip and hinges. The centre of mass is taken at the middle of the plate, 56.5 mm in front of the hinge axis.
- **The 5 V rail model is only an illustration.** It uses one supply resistance (0.6 Ω by default), a 1 ms time constant, 1.1 V of regulator dropout, a brown-out at 2.43 V held for 2 ms and a 400 ms reboot. We did not measure any of these.
- **The CPU cycles per compared digit** (5 to 10, about 7) are our estimate for Real scale. The cycle-counter firmware mode does not exist yet. The firmware's `RESULT <OK|NO> <us>` line, which is `micros()` around `checkPin()`, appears in the simulated serial log.
- **There is no green LED, and none is planned.** The firmware still has unused optional outputs on GPIO 19 and GPIO 5. Nothing is connected to them, so the page shows neither. A right PIN only moves the servo.
- **The attack** on the page is a JavaScript copy of the same method, running on simulated times. The real tool is `tools/attack/attack.py`.
- **Wiring.** The GPIO numbers come from the sketch. The breadboard layout is our guess, meaning where the 5 V and GND rails are fed and the resistor in column 25. Change it in `wires()` in `build.py`.
- **Dimensions** marked `[e]` in the part files are estimates and still need a caliper check. The most important one is the ESP32 header row spacing, assumed to be 25.4 mm.
