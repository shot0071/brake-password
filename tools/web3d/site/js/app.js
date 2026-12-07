// HackLock 3D: page logic. three.js r147 is loaded as a global (vendor/), this file is an ES module.
// Units in the scene: millimetres, Z up, origin at the outer front-left-bottom corner of the box.
// Views are switched with hash routes (#/bench, #/leak, #/attack, #/scale, #/parts, #/learn[/chapter]).
// There is one WebGL viewer, moved into the slot of the active view, so the scene is never reloaded.
import * as P from "./physics.js";
import * as T from "./timing.js";
import { MEASURED } from "./measured.js";
import * as CEN from "./content.js";
import * as CSK from "./content-sk.js";
import { initTalk, enterTalk, leaveTalk, talkKeysActive } from "./talk.js";
import { lang, sk, tr, tagHtml, applyStatic, setLang, fmtNum } from "./i18n.js";

const { CHAPTERS, EXPERIMENTS } = sk ? CSK : CEN;
const $ = id => document.getElementById(id);
const $$ = sel => [...document.querySelectorAll(sel)];
const THREE = window.THREE;
applyStatic();
$$("[data-lang]").forEach(b => { b.setAttribute("aria-pressed", b.dataset.lang === lang); b.onclick = () => { if (b.dataset.lang !== lang) setLang(b.dataset.lang); }; });
const mqReduce = matchMedia("(prefers-reduced-motion: reduce)");
let reduced = mqReduce.matches;
mqReduce.addEventListener("change", e => { reduced = e.matches; });
const sleep = ms => new Promise(r => setTimeout(r, ms));
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmt = (x, d = 1) => fmtNum(Math.abs(x) < 0.5 * 10 ** -d ? 0 : x, d);
const ms = us => fmtNum(us / 1000, 2) + " ms";

const KEYS = [["1", "2", "3", "A"], ["4", "5", "6", "B"], ["7", "8", "9", "C"], ["*", "0", "#", "D"]];
const PARTS = {
  esp:   [tr("ESP32-DevKitC (38 pin)"), tr("Runs the sketch. The keypad uses GPIO 13, 14, 27 and 26 for rows and 25, 33, 32 and 23 for columns. The servo is on GPIO 18 and the LED on GPIO 21.")],
  kp:    [tr("Keypad 4×4 membrane"), tr("The ESP32 scans it row by row. Its ribbon cable goes through the slot under the keypad.")],
  servo: [tr("Servo SG90"), tr("Its shaft is on the hinge line and turns the lid directly, to 90° for 1.5 s on a correct PIN. There is no latch.")],
  led:   [tr("Red LED + 220 Ω"), tr("Lights for 200 ms after a wrong PIN. It runs from GPIO 21 through the resistor.")],
  bb:    [tr("Breadboard 830"), tr("Carries the 5 V and GND rails. The resistor sits in column 25, which is our guess.")],
  res:   [tr("Resistor 220 Ω"), tr("Keeps the LED current to about 6 mA. Its bands are red, red, brown and gold.")],
  box:   [tr("Enclosure"), tr("175 × 105 × 80 mm of PLA, printed in the FabLab. It has holes for the USB cable, the servo cable and the LED.")],
  lid:   [tr("Lid"), tr("175 × 105 × 3 mm. Two printed hinges hold it on the left and in the middle, and the servo holds the right end.")],
};
// exploded view offsets, mm at 100 % (lid in the pivot frame: +Z = away from the closed box)
const EXPLODE = { lid: [0, 0, 75], servo: [40, 0, 0], kp: [0, -45, 0], led: [0, -28, 0], res: [0, 0, 40], esp: [-12, 0, 42], bb: [0, 0, 14], box: [0, 0, 0] };

/* ======================================================================
   state
   ====================================================================== */
let mode = "learning", entry = "", attackBusy = false, stopReq = false, typing = false, view = "bench";
let src = "sim", lastAttempt = null;
const tp = T.params;
// strings of the live widgets that the talk (js/talk.js) borrows. English on the site, Slovak in a Slovak talk.
const LV = {
  en: { digit: "Digit", waiting: "waiting", measuring: "measuring…", keeps: (b, d) => `keeps ${b}, ${d} ms ahead of the next`, ready: "Ready. Run the attack on the current firmware.",
    meas: n => `Measuring 10 candidates for each digit, ${n} tries each…`, found: (g, n) => `Found the PIN ${g} with ${n} requests. The lid opens.`, failed: g => `The attack failed. It guessed ${g} and the lock answered NO.`,
    stopped: "Stopped.", okOpen: "OK, open", no: "NO", noLen: "NO (length)", lastT: "last response time", lastR: "last answer" },
  sk: { digit: "Cifra", waiting: "čaká", measuring: "meria…", keeps: (b, d) => `drží ${b}, o ${d} ms pred ďalšou`, ready: "Pripravené. Spusti útok v aktuálnom režime.",
    meas: n => `Meriam 10 kandidátov na každú cifru, každý ${n}-krát…`, found: (g, n) => `PIN ${g} nájdený po ${n} požiadavkách. Veko sa otvára.`, failed: g => `Útok zlyhal. Tipol ${g} a zámok odpovedal NIE.`,
    stopped: "Zastavené.", okOpen: "OK, otvorené", no: "NIE", noLen: "NIE (dĺžka)", lastT: "posledný čas odpovede", lastR: "posledná odpoveď" },
};
let liveLang = lang, modeHook = null;
const lv = k => LV[liveLang][k];

/* ======================================================================
   serial log (simulated firmware output)
   ====================================================================== */
const logEl = $("log");
function log(txt, cls) {
  const d = document.createElement("div");
  if (cls) d.className = cls;
  d.textContent = txt;
  logEl.appendChild(d);
  while (logEl.childNodes.length > 120) logEl.removeChild(logEl.firstChild);
  logEl.scrollTop = logEl.scrollHeight;
}
const modeLine = () => mode === "learning" ? "MODE: VULNERABLE" : "MODE: HARDENED";
function banner() {
  log("HackLock ready.", "t");
  log(modeLine(), "t");
  log("Keypad: 4 digits then '#'  (* = clear, A = vulnerable, B = hardened, C = enroll new code)", "t");
  log("Serial: TRY 1234  |  PROBE 1234  |  MODE VULN  |  MODE SAFE  |  RESET", "t");
}

/* ======================================================================
   keypad + firmware behaviour (follows hacklock.ino)
   ====================================================================== */
const pad = $("pad");
pad.innerHTML = KEYS.flat().map(k => `<button class="key${/[A-D*#]/.test(k) ? " r" : ""}" data-k="${k}" aria-label="Key ${k}">${k}</button>`).join("");
pad.addEventListener("click", e => { const b = e.target.closest(".key"); if (b) press(b.dataset.k); });
document.addEventListener("keydown", e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const t = e.target;
  if (t.matches("input,select,textarea")) return;
  const inTalk = view === "talk";
  if (!["bench", "learn", "parts"].includes(view) && !(inTalk && talkKeysActive())) return;   // the keypad is only on these views (and on live slides)
  if (inTalk && (e.key === "Escape" || e.key === " ")) return;          // in the talk, Esc leaves full screen and Space moves on
  const interactive = t.matches("button,a,summary,[tabindex]") && t.id !== "v-talk";
  if (interactive && (e.key === "Enter" || e.key === " ")) return;       // let buttons and links work
  const k = e.key === "Enter" ? "#" : (e.key === "Escape" || e.key === "Backspace") ? "*" : e.key.length === 1 ? e.key.toUpperCase() : "";
  if (KEYS.flat().includes(k)) { press(k); e.preventDefault(); }
});
let lcdTimer = 0;
let enroll = null;                                                  // null, or the digits typed so far while setting a new code
function showEntry() {
  if ($("lcd").dataset.st) return;
  $("entry").textContent = enroll !== null ? "NEW " + "*".repeat(enroll.length) : entry ? "*".repeat(entry.length) : " ";
}
function codeChanged() {
  const custom = T.SECRET !== T.DEFAULT_SECRET;
  $("lcdHint").textContent = custom ? tr("custom code") : "PIN " + T.DEFAULT_SECRET;
  $("codeNote").hidden = !custom;
}
function resetCode(quiet) {
  const was = T.SECRET !== T.DEFAULT_SECRET || enroll !== null;
  T.setSecret(T.DEFAULT_SECRET); enroll = null; codeChanged(); showEntry();
  if (!quiet && was) { log("> RESET"); log("CODE RESET", "t"); }
}
$("codeReset").onclick = () => resetCode(false);
function lcdState(st, txt, dur) {
  const l = $("lcd"); clearTimeout(lcdTimer);
  l.classList.remove("okst", "nost"); l.dataset.st = "";
  if (st) { l.classList.add(st); l.dataset.st = st; $("entry").textContent = txt; lcdTimer = setTimeout(() => lcdState(null), dur); }
  else showEntry();
}

function press(k) {
  if (attackBusy) return;
  animateKey(k);
  if (!sim.powered) { log(tr("(The board is restarting and ignores the key.)"), "c"); return; }
  if (enroll !== null) {                                           // the firmware takes every key as part of the new code
    if (k === "#") {
      if (enroll.length === T.PIN_LEN) { T.setSecret(enroll); log("NEW CODE SET", "t"); } else log("enrollment cancelled", "c");
      enroll = null; codeChanged();
    } else if (k === "*") { enroll = null; log("enrollment cancelled", "c"); }
    else if (enroll.length < T.PIN_LEN) { enroll += k; log("*", "c"); }
    showEntry(); return;
  }
  if (k === "C") { enroll = ""; showEntry(); return; }             // start enrolling a new code
  if (k === "*") { entry = ""; showEntry(); log("cleared"); return; }
  if (k === "A" || k === "B") {                                    // live mode switch, the typed digits stay
    const m = k === "A" ? "learning" : "hardened";
    if (m === mode) log(modeLine(), "t"); else setMode(m);
    return;
  }
  if (k === "#") {
    if (entry.length >= T.PIN_LEN) attempt(entry, "keypad");
    else if (entry) log(tr("({n} digits typed. The firmware ignores anything shorter than 4.)", { n: entry.length }), "c");
    entry = ""; showEntry(); return;
  }
  if (entry.length < 15) { entry += k; showEntry(); log("*", "c"); }
}
function attempt(pin, srcName, quiet) {
  const ev = T.evaluate(pin), t = T.sample(mode, ev.k);
  lastAttempt = { pin, ok: ev.ok, t, lenOk: ev.lenOk };
  if (!quiet) {
    if (srcName !== "keypad") log("> TRY " + pin);
    log("< " + (ev.ok ? "OK" : "NO") + "      (" + ms(t) + tr(" on the laptop)"), ev.ok ? "o" : "n");
    log("RESULT " + (ev.ok ? "OK " : "NO ") + T.resultLineUs(mode, ev.k), "c");
    $$(".lastT").forEach(e => { e.firstChild.nodeValue = ms(t); });
    $$(".lastR").forEach(e => { e.firstChild.nodeValue = ev.ok ? lv("okOpen") : ev.lenOk ? lv("no") : lv("noLen"); e.className = "fig lastR " + (ev.ok ? "ok" : "no"); });
  }
  if (ev.ok) openLock(); else deny();
  return lastAttempt;
}
function flashKeyButton(k) {
  const b = pad.querySelector(`[data-k="${CSS.escape(k)}"]`); if (!b) return;
  b.classList.add("hit"); setTimeout(() => b.classList.remove("hit"), 140);
}
async function typePin(s) {
  while (typing) await sleep(50);
  typing = true;
  for (const c of s) { press(c); await sleep(reduced ? 60 : 200); }
  typing = false;
  return lastAttempt;
}

/* ======================================================================
   physics: lid + servo + supply
   ====================================================================== */
let sim = P.createSim(P.lidGeometry([175, 105, 80], [0, 109, 79.5]));   // replaced when wires.json arrives
let seq = null, resetUntil = 0, bodSince = 0, resets = 0, lastActive = 0;
const trace = [];
const TRACE_S = 4;

let acceptedUntil = 0, ledUntil = 0;
function openLock() {
  glow("sv_sig", 900);
  seq = { t0: performance.now() };
  sim.target = 90 * P.D2R; syncCmdSlider();
  acceptedUntil = performance.now() + 1500;                       // on-page "PIN accepted" badge only, no hardware lamp
  lcdState("okst", tr("OPEN"), 1500);
  log("servo.write(90)", "c");
  invalidate();
}
function deny() {
  ledUntil = performance.now() + 200;                          // firmware: redOffAt = millis() + 200
  ["led_io", "led_an", "led_k"].forEach(i => glow(i, 200));
  lcdState("nost", "NO", 600);
  invalidate();
}

function physicsFrame(now, dtFrame) {
  if (seq && now - seq.t0 >= 1500) { sim.target = 0; seq = null; syncCmdSlider(); log("servo.write(0)", "c"); }
  if (!sim.powered && now >= resetUntil) reboot();
  const h = 0.00025, n = Math.max(1, Math.min(400, Math.ceil(dtFrame / h)));
  let v5min = 9, v3min = 9, imax = 0;
  for (let i = 0; i < n; i++) {
    P.step(sim, dtFrame / n);
    const o = sim.out;
    v5min = Math.min(v5min, o.v5); v3min = Math.min(v3min, o.v3); imax = Math.max(imax, o.iServo);
    if (sim.powered && o.v3 < sim.supply.bod) {
      bodSince += dtFrame / n;
      if (bodSince > 0.002) { brownout(now); break; }
    } else bodSince = 0;
  }
  const o = sim.out;
  const active = Math.abs(sim.w) > 1e-3 || sim.hand.on || sim.handTorque !== 0 || seq || !sim.powered || imax > 0.05;
  if (active) lastActive = now;
  trace.push({ t: now, th: sim.th, cmd: sim.target, tm: o.tm, h: o.th, i: imax, v5: v5min, v3: v3min });
  while (trace.length && now - trace[0].t > TRACE_S * 1000) trace.shift();
  return active;
}
function brownout(now) {
  sim.powered = false; resetUntil = now + 400; resets++; seq = null; acceptedUntil = 0;
  entry = ""; showEntry();
  log("Brownout detector was triggered", "n");
  $("rRst").firstChild.nodeValue = String(resets);
  setHud();
}
function reboot() {
  sim.powered = true; sim.target = 0; syncCmdSlider();
  log("rst:0xf (BROWNOUT_RST), boot:0x13 (SPI_FAST_FLASH_BOOT)", "w");
  setMode("learning", true);                                       // the board always boots in vulnerable mode
  resetCode(true);                                                 // and with the default code, because the new code lives in RAM only
  banner(); setHud();
}

/* ======================================================================
   3D scene
   ====================================================================== */
const host = $("viewer");
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.outputEncoding = THREE.sRGBEncoding;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.domElement.setAttribute("aria-label", "3D model of the HackLock box. The buttons and sliders next to it do the same things from the keyboard.");
renderer.domElement.setAttribute("role", "img");
host.prepend(renderer.domElement);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(34, 1, 1, 5000);
camera.up.set(0, 0, 1);
const HOME_DIR = new THREE.Vector3(-0.42, -1, 0.82).normalize(), HOME_TGT = new THREE.Vector3(98, 52, 40);
const homePos = () => HOME_TGT.clone().add(HOME_DIR.clone().multiplyScalar(300 / Math.min(1, (camera.aspect || 1.6) / 1.35)));
camera.position.copy(homePos());
const controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.target.copy(HOME_TGT); controls.enableDamping = true; controls.maxDistance = 900; controls.minDistance = 25;
const hemi = new THREE.HemisphereLight(0xe6eef8, 0x1a1f27, 0.9); hemi.position.set(0, 0, 1); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffffff, 1.1); sun.position.set(120, -220, 320); scene.add(sun);
const fill = new THREE.DirectionalLight(0x9fd8ff, 0.35); fill.position.set(-200, 200, 120); scene.add(fill);
const grid = new THREE.GridHelper(600, 60, 0x2a3442, 0x1a212b); grid.rotation.x = Math.PI / 2; grid.position.set(95, 52, -0.2); scene.add(grid);
const ledLight = new THREE.PointLight(0xff3020, 0, 80); scene.add(ledLight);

let dirty = true, moved = false, inView = true;
const invalidate = () => { dirty = true; };
function fit() {
  const w = host.clientWidth, h = host.clientHeight;
  if (!w || !h) return;
  renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  if (!moved) camera.position.copy(homePos());
  invalidate();
}
new ResizeObserver(fit).observe(host);
new IntersectionObserver(es => { inView = es[0].isIntersecting; if (inView) invalidate(); }).observe(host);
controls.addEventListener("start", () => { moved = true; flyA = null; });
controls.addEventListener("change", invalidate);

const pick = [], byPiece = {}, wires = {}, groups = {};
let pivot = null, lidOff = null, hornOff = null, boxMode = "glass", KP0 = [20, 2], AX = [0, 109, 79.5], ledMat = null, explodeK = 0;
const keyCaps = {};
function group(name) {
  if (!groups[name]) { groups[name] = new THREE.Group(); groups[name].name = "grp:" + name; scene.add(groups[name]); }
  return groups[name];
}

fetch("model/wires.json").then(r => r.json()).then(W => {
  KP0 = [W.kp[0], W.kp[1]]; AX = W.axis;
  sim = Object.assign(P.createSim(P.lidGeometry(W.dims, W.axis)), { supply: sim.supply });
  setMass(+$("mass").value);
  pivot = new THREE.Group(); pivot.position.set(0, AX[1], AX[2]); scene.add(pivot);
  lidOff = new THREE.Group(); hornOff = new THREE.Group(); pivot.add(lidOff, hornOff); pivot.updateMatrixWorld(true);
  const s = W.slot, kg = group("kp");
  const rib = new THREE.Mesh(new THREE.BoxGeometry(20.5, W.conn_y - 6.5 - s[1], 0.3), new THREE.MeshStandardMaterial({ color: 0xd9d9cf, roughness: .6 }));
  rib.position.set(s[0], (s[1] + W.conn_y - 6.5) / 2, s[2]);
  const con = new THREE.Mesh(new THREE.BoxGeometry(20.8, 6.5, 2.6), new THREE.MeshStandardMaterial({ color: 0x111111, roughness: .6 }));
  con.position.set(s[0], W.conn_y - 3.25, s[2]);
  [rib, con].forEach(m => { m.userData.piece = "kp"; kg.add(m); pick.push(m); (byPiece.kp = byPiece.kp || []).push(m); });
  const capGeo = new THREE.BoxGeometry(12.5, 0.4, 11);
  KEYS.forEach((row, r) => row.forEach((k, c) => {
    const m = new THREE.Mesh(capGeo, new THREE.MeshBasicMaterial({ color: 0x00d4f5, transparent: true, opacity: 0, depthWrite: false }));
    m.position.set(KP0[0] + (69 - 3 * 15.5) / 2 + c * 15.5, -1.9, KP0[1] + 77 - 8.5 - 5.5 - r * 15.5);
    m.userData = { key: k, press: 0, hover: false }; m.renderOrder = 2; m.visible = false;
    kg.add(m); keyCaps[k] = m;
  }));
  const rows = [];
  W.wires.forEach(w => {
    const curve = new THREE.CatmullRomCurve3(w.pts.map(p => new THREE.Vector3(...p)), false, "centripetal");
    const m = new THREE.Mesh(new THREE.TubeGeometry(curve, 80, 0.6, 8, false), new THREE.MeshStandardMaterial({ color: w.color, roughness: .45 }));
    m.userData = { wire: w }; scene.add(m); pick.push(m); wires[w.id] = m;
    rows.push(`<tr><td><span class="sw" style="background:${esc(w.color)}"></span>${esc(tr(w.label))}</td><td>${esc(tr({ kp: "keypad", servo: "servo", power: "power", led: "LED" }[w.sig] || w.sig))}</td></tr>`);
  });
  $("wtab").innerHTML = rows.join("");
  return loadModel().then(g => {
    const meshes = [];
    g.scene.traverse(o => { if (o.isMesh) meshes.push(o); });
    scene.add(g.scene); scene.updateMatrixWorld(true);
    meshes.forEach(o => {
      const name = o.name || (o.parent && o.parent.name) || "";
      const [piece, grp] = name.split("|");
      o.userData.piece = piece; o.material = o.material.clone();
      o.userData.baseEmissive = o.material.emissive ? o.material.emissive.getHex() : 0;
      (byPiece[piece] = byPiece[piece] || []).push(o);
      if (piece === "led" && grp === "led_body") ledMat = o.material;
      pick.push(o);
      if (piece === "lid") lidOff.attach(o);
      else if (piece === "servo" && /horn|screws/.test(grp)) { o.userData.horn = true; hornOff.attach(o); }
      else group(piece).attach(o);
    });
    ledLight.position.set(130, -8, 60);
    setBox(boxMode); $("load").remove(); invalidate();
    if (pendingFocus) { focusPiece(pendingFocus); pendingFocus = null; }
  });
}).catch(err => { console.error(err); $("load").textContent = tr("The 3D model did not load ({e}). Open the page through a web server, not as a file.", { e: (err && err.message || err) }); });

async function loadModel() {
  const parse = buf => new Promise((ok, bad) => new THREE.GLTFLoader().parse(buf, "", ok, bad));
  try {
    const r = await fetch("model/hacklock.glb");
    const buf = r.ok ? await r.arrayBuffer() : null;
    if (buf && new TextDecoder().decode(new Uint8Array(buf, 0, 4)) === "glTF") return parse(buf);
  } catch (e) { /* fall through */ }
  const r2 = await fetch("model/hacklock.glb.b64.txt");
  if (!r2.ok) throw new Error("model files missing");
  const bin = atob((await r2.text()).trim()), u8 = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
  return parse(u8.buffer);
}

function setBox(m) {
  boxMode = m;
  $$("[data-box]").forEach(b => b.setAttribute("aria-pressed", b.dataset.box === m));
  ["box", "lid"].forEach(k => (byPiece[k] || []).forEach(o => {
    o.visible = m !== "hidden"; o.material.transparent = m === "glass";
    o.material.opacity = m === "glass" ? (k === "lid" ? 0.34 : 0.2) : 1; o.material.depthWrite = m !== "glass"; o.material.needsUpdate = true;
  }));
  invalidate();
}
$$("[data-box]").forEach(b => b.onclick = () => setBox(b.dataset.box));
function wiresVisible() { const on = $$(".wiresOn")[0].checked && explodeK < 0.01; Object.values(wires).forEach(w => { w.visible = on; }); invalidate(); }
$$(".wiresOn").forEach(c => c.onchange = wiresVisible);
function setExplode(k) {
  explodeK = k;
  $$(".explodeV").forEach(o => { o.textContent = Math.round(k * 100) + "%"; });
  $$(".explode").forEach(i => { i.value = Math.round(k * 100); });
  for (const [p, off] of Object.entries(EXPLODE)) {
    if (p === "lid") { if (lidOff) lidOff.position.set(off[0] * k, off[1] * k, off[2] * k); continue; }
    if (groups[p]) groups[p].position.set(off[0] * k, off[1] * k, off[2] * k);
    if (p === "servo" && hornOff) hornOff.position.set(off[0] * k, 0, 0);
  }
  const lo = EXPLODE.led; ledLight.position.set(130 + lo[0] * k, -8 + lo[1] * k, 60 + lo[2] * k);
  wiresVisible();
}
$$(".explode").forEach(i => i.oninput = e => setExplode(+e.target.value / 100));

const glows = {};
function glow(id, dur) { const w = wires[id]; if (!w) return; glows[id] = performance.now() + dur; w.material.emissive.set(w.userData.wire.color); w.material.emissiveIntensity = 0.9; invalidate(); }

let flyA = null, pendingFocus = null;
function fly(pos, tgt) {
  if (reduced) { camera.position.copy(pos); controls.target.copy(tgt); flyA = null; invalidate(); return; }
  flyA = { t0: performance.now(), p0: camera.position.clone(), q0: controls.target.clone(), p1: pos.clone(), q1: tgt.clone() };
}
function resetView() { moved = false; fly(homePos(), HOME_TGT); }
function focusPiece(k) {
  const objs = byPiece[k];
  if (!objs || !objs.length || !byPiece.box) { pendingFocus = k; return; }
  const box = new THREE.Box3(); objs.forEach(o => box.expandByObject(o));
  const c = box.getCenter(new THREE.Vector3()), r = Math.max(48, box.getSize(new THREE.Vector3()).length());
  moved = true;
  fly(c.clone().add(new THREE.Vector3(-0.45, -1, 0.8).normalize().multiplyScalar(r * 1.7)), c);
  if (k !== "box" && k !== "lid" && boxMode === "solid") setBox("glass");
}
$("partList").innerHTML = Object.entries(PARTS).map(([k, v]) => `<button class="part" data-p="${k}"><b>${esc(v[0])}</b><span>${esc(v[1])}</span></button>`).join("");
$("partList").addEventListener("click", e => {
  const p = e.target.closest(".part"); if (!p) return;
  focusPiece(p.dataset.p);
  if (matchMedia("(max-width: 1199px)").matches) host.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
});

/* ---------- picking: hover, key press, part click, lid drag ---------- */
const ray = new THREE.Raycaster(), mv = new THREE.Vector2(), tip = $("tip");
const cvs = renderer.domElement;
function castAt(ev) {
  const r = cvs.getBoundingClientRect();
  mv.set(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(mv, camera);
  const list = pick.filter(o => o.visible && !(boxMode === "glass" && o.userData.piece === "box"));
  return ray.intersectObjects(list, false)[0];
}
function keyAt(p) {
  const q = p.clone().sub(groups.kp ? groups.kp.position : new THREE.Vector3());
  if (Math.abs(q.y) > 2.5) return null;
  const fx = q.x - KP0[0], fy = q.z - KP0[1];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
    const kx = (69 - 3 * 15.5) / 2 + c * 15.5, ky = 77 - 8.5 - 5.5 - r * 15.5;
    if (Math.abs(fx - kx) < 6.5 && Math.abs(fy - ky) < 6) return KEYS[r][c];
  }
  return null;
}
const isLid = o => o.userData.piece === "lid" || o.userData.horn;
let downAt = null, drag = null, hoverPiece = null, hoverKey = null, offerTimer = 0;
function lidAngleAt(ev, x) {
  castAt(ev);
  const pl = new THREE.Plane(new THREE.Vector3(1, 0, 0), -x), q = new THREE.Vector3();
  if (!ray.ray.intersectPlane(pl, q)) return null;
  return Math.atan2(q.z - AX[2], AX[1] - q.y);
}
// capture phase on the container: runs before OrbitControls sees the event, so a lid drag does not orbit
host.addEventListener("pointerdown", e => {
  if (e.target !== cvs) return;
  downAt = [e.clientX, e.clientY];
  const h = castAt(e);
  if (h && isLid(h.object) && explodeK < 0.01) {
    const a0 = Math.atan2(h.point.z - AX[2], AX[1] - h.point.y);
    drag = { x: h.point.x, a0, th0: sim.th, r: Math.hypot(h.point.z - AX[2], AX[1] - h.point.y) / 1000 };
    sim.hand.on = true; sim.hand.th = sim.th;
    controls.enabled = false; cvs.setPointerCapture(e.pointerId);
    tip.hidden = true;
  }
}, true);
window.addEventListener("pointerup", () => endDrag());
cvs.addEventListener("pointermove", e => {
  if (drag) {
    const a = lidAngleAt(e, drag.x);
    if (a !== null) { let d = a - drag.a0; d = Math.atan2(Math.sin(d), Math.cos(d)); sim.hand.th = drag.th0 + d; }
    cvs.style.cursor = "grabbing"; return;
  }
  if (e.pointerType !== "mouse") return;
  const h = castAt(e);
  const piece = h ? (h.object.userData.wire ? null : h.object.userData.piece) : null;
  const k = piece === "kp" ? keyAt(h.point) : null;
  setHover(piece, k);
  if (!h) { tip.hidden = true; cvs.style.cursor = ""; return; }
  const u = h.object.userData;
  tip.textContent = u.wire ? tr(u.wire.label) : k ? tr("Key {k}, click to press it", { k }) : isLid(h.object) ? tr("The lid. Drag up or down to push it") : tr("{part}, click to zoom in", { part: (PARTS[u.piece] || [tr("Part")])[0] });
  const r = host.getBoundingClientRect(); tip.style.left = (e.clientX - r.left) + "px"; tip.style.top = (e.clientY - r.top) + "px"; tip.hidden = false;
  cvs.style.cursor = k ? "pointer" : isLid(h.object) ? "grab" : u.piece ? "pointer" : "";
});
function endDrag() {
  if (!drag) return;
  const movedLid = Math.abs(sim.hand.th - drag.th0) > 0.03;
  drag = null; sim.hand.on = false; controls.enabled = true; cvs.style.cursor = "";
  if (movedLid && !panelOpen) {                                   // offer (not force) the physics panel
    $("hudPanel").hidden = false; clearTimeout(offerTimer);
    offerTimer = setTimeout(() => { $("hudPanel").hidden = true; }, 7000);
  }
}
cvs.addEventListener("pointerup", e => {
  const wasDrag = drag && Math.abs(sim.hand.th - drag.th0) > 0.01;
  endDrag();
  if (wasDrag || !downAt || Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) > 5) return;
  const h = castAt(e); if (!h) return;
  const u = h.object.userData;
  if (u.piece === "kp") { const k = keyAt(h.point); if (k) { flashKeyButton(k); press(k); return; } }
  if (u.piece && !isLid(h.object)) focusPiece(u.piece);
});
cvs.addEventListener("pointercancel", endDrag);
cvs.addEventListener("pointerleave", () => { tip.hidden = true; setHover(null, null); });
$("hudPanel").onclick = () => { $("hudPanel").hidden = true; if (view !== "bench") location.hash = "#/bench"; setPanel(true); };

function setHover(piece, key) {
  if (piece !== hoverPiece) {
    const tint = (p, on) => (byPiece[p] || []).forEach(o => {
      if (!o.material.emissive || ((p === "box" || p === "lid") && boxMode === "glass")) return;
      if (o.material === ledMat) return;
      o.material.emissive.setHex(on ? 0x0b3440 : o.userData.baseEmissive);
    });
    if (hoverPiece) tint(hoverPiece, false);
    if (piece && piece !== "kp") tint(piece, true);
    hoverPiece = piece; invalidate();
  }
  if (key !== hoverKey) {
    if (hoverKey && keyCaps[hoverKey]) keyCaps[hoverKey].userData.hover = false;
    if (key && keyCaps[key]) keyCaps[key].userData.hover = true;
    hoverKey = key; capsStale = true;
  }
}
const keyAnims = new Set();
let capsStale = false;
function animateKey(k) {
  flashKeyButton(k);
  const m = keyCaps[k]; if (m) { m.userData.press = performance.now(); keyAnims.add(m); }
  KEYS.forEach((row, r) => row.forEach((x, c) => { if (x === k) { glow("kp" + r, 350); glow("kp" + (4 + c), 350); } }));
  invalidate();
}
function updateKeyCaps(now) {
  let changed = false;
  for (const m of Object.values(keyCaps)) {
    const age = (now - m.userData.press) / 1000;
    const p = m.userData.press && age < 0.35 ? 1 - age / 0.35 : 0;
    if (p <= 0) keyAnims.delete(m);
    const op = Math.max(p * 0.75, m.userData.hover ? 0.42 : 0);
    const y = -1.9 + (reduced || p <= 0 ? 0 : 0.45 * Math.sin(Math.min(1, p * 1.2) * Math.PI / 2));   // key face at y = -1.3
    if (op !== m.material.opacity || y !== m.position.y) changed = true;
    m.visible = op > 0.01; m.material.opacity = op; m.position.y = y;
  }
  return changed;
}

/* ======================================================================
   lid & servo panel (optional, bench only)
   ====================================================================== */
let panelOpen = false;
function setPanel(on) {
  panelOpen = on;
  $("lidPanel").hidden = !on; $("bench").classList.toggle("open", on);
  $("panelBtn").setAttribute("aria-expanded", on); $("panelBtn").textContent = on ? tr("Hide the physics panel") : tr("Lid and servo physics");
  if (on) { $("hudPanel").hidden = true; sizeCanvases(); updateReadouts(true); }
}
$("panelBtn").onclick = () => setPanel(!panelOpen);
$("panelX").onclick = () => { setPanel(false); $("panelBtn").focus(); };
$("powerBox").addEventListener("toggle", () => { sizeCanvases(); updateReadouts(true); });

function syncCmdSlider() { const v = Math.round(sim.target * P.R2D); $("cmd").value = v; $("cmdV").textContent = v + "°"; }
$("cmd").oninput = e => { seq = null; sim.target = +e.target.value * P.D2R; $("cmdV").textContent = e.target.value + "°"; };
$("push").oninput = e => { sim.handTorque = +e.target.value / 100; $("pushV").textContent = fmt(+e.target.value, 1) + " N·cm"; };
function setMass(g) { sim.mass = g / 1000; $("massV").textContent = g + " g"; drawTorque(); }
$("mass").oninput = e => setMass(+e.target.value);
function startOpenSeq() { if (sim.powered) { log(tr("(open sequence, as on an accepted PIN)"), "c"); openLock(); } }
$$("[data-sup]").forEach(b => b.onclick = () => {
  sim.supply.separate = b.dataset.sup === "sep";
  $$("[data-sup]").forEach(x => x.setAttribute("aria-pressed", x === b));
});
function setR(v) { sim.supply.R = v; $("rpath").value = v; $("rpathV").textContent = v.toFixed(2) + " Ω"; }
$("rpath").oninput = e => setR(+e.target.value);

/* ---------- canvases ---------- */
const CV = {};
function sizeCanvases() {
  for (const id of ["cTorque", "cTrace", "cRail", "cHist"]) {
    const c = $(id); if (!c || c.offsetParent === null) continue;
    const w = c.clientWidth, h = +c.getAttribute("height"), dpr = Math.min(devicePixelRatio || 1, 2);
    if (CV[id] && CV[id].w === w && CV[id].dpr === dpr) continue;
    c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); c.style.height = h + "px";
    const ctx = c.getContext("2d"); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    CV[id] = { ctx, w, h, dpr };
  }
  drawTorque(); drawTrace(); drawHist();
}
let sizeT = 0;
new ResizeObserver(() => { clearTimeout(sizeT); sizeT = setTimeout(sizeCanvases, 60); }).observe(document.body);
const COL = { grid: "#263040", text: "#6b7785", mute: "#9aa7b4", cyan: "#00d4f5", amber: "#f5b942", red: "#ff5a5a", green: "#3ddc84", ink: "#e9eef3" };
function axes(ctx, x0, y0, x1, y1) { ctx.strokeStyle = COL.grid; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0, y1); ctx.lineTo(x1, y1); ctx.stroke(); }
function label(ctx, txt, x, y, col = COL.text, align = "left") { ctx.fillStyle = col; ctx.font = "11px ui-monospace, Menlo, Consolas, monospace"; ctx.textAlign = align; ctx.fillText(txt, x, y); }
const panelVisible = () => panelOpen && view === "bench";

function drawTorque() {
  const C = CV.cTorque; if (!C || !panelVisible()) return;
  const { ctx, w, h } = C; ctx.clearRect(0, 0, w, h);
  const L = 40, R = w - 10, Tp = 12, B = h - 24, ymax = 25;
  const X = a => L + (a / 120) * (R - L), Y = v => Tp + (1 - (v + ymax) / (2 * ymax)) * (B - Tp);
  ctx.strokeStyle = COL.grid; ctx.setLineDash([2, 3]);
  for (const v of [-20, -10, 10, 20]) { ctx.beginPath(); ctx.moveTo(L, Y(v)); ctx.lineTo(R, Y(v)); ctx.stroke(); label(ctx, v, L - 6, Y(v) + 4, COL.text, "right"); }
  ctx.setLineDash([]);
  ctx.strokeStyle = "#334155"; ctx.beginPath(); ctx.moveTo(L, Y(0)); ctx.lineTo(R, Y(0)); ctx.stroke(); label(ctx, "0", L - 6, Y(0) + 4, COL.text, "right");
  axes(ctx, L, Tp, R, B);
  for (const a of [0, 30, 60, 90, 120]) label(ctx, a + "°", X(a), B + 15, COL.text, a === 120 ? "right" : "center");
  const st = (sim.out.stall || P.SG90.stall) * 100;
  ctx.fillStyle = "#f5b94214"; ctx.fillRect(L, Y(st), R - L, Y(-st) - Y(st));
  ctx.strokeStyle = COL.amber; ctx.setLineDash([5, 4]);
  for (const v of [st, -st]) { ctx.beginPath(); ctx.moveTo(L, Y(v)); ctx.lineTo(R, Y(v)); ctx.stroke(); }
  ctx.setLineDash([]);
  label(ctx, tr("stall ±{v} N·cm", { v: fmtNum(st, 1) }), R - 2, Y(st) - 4, COL.amber, "right");
  ctx.strokeStyle = COL.mute; ctx.lineWidth = 2; ctx.beginPath();
  for (let a = 0; a <= 120; a += 2) { const v = P.gravityTorque(sim, a * P.D2R) * 100; a ? ctx.lineTo(X(a), Y(v)) : ctx.moveTo(X(a), Y(v)); }
  ctx.stroke(); ctx.lineWidth = 1;
  label(ctx, tr("+ opens"), L + 4, Tp + 10); label(ctx, tr("− closes"), L + 4, B - 5);
  const a = Math.min(120, Math.max(0, sim.th * P.R2D)), o = sim.out;
  const dot = (v, c, r) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(X(a), Y(Math.max(-ymax, Math.min(ymax, v))), r, 0, 7); ctx.fill(); };
  ctx.strokeStyle = "#00d4f555"; ctx.beginPath(); ctx.moveTo(X(a), Tp); ctx.lineTo(X(a), B); ctx.stroke();
  dot(o.tg * 100, COL.mute, 4); dot(o.tm * 100, COL.amber, 5); if (Math.abs(o.th) > 1e-4) dot(o.th * 100, COL.red, 5);
}
function drawTrace() {
  if (!panelVisible()) return;
  const now = performance.now();
  if (CV.cTrace) {
    const { ctx, w, h } = CV.cTrace; ctx.clearRect(0, 0, w, h);
    const L = 34, R = w - 8, Tp = 8, B = h - 18;
    const X = t => R - ((now - t) / (TRACE_S * 1000)) * (R - L);
    const Ya = a => B - (a / 120) * (B - Tp), Yt = v => (Tp + B) / 2 - (v / 25) * (B - Tp) / 2;
    axes(ctx, L, Tp, R, B);
    for (const a of [0, 90]) { label(ctx, a + "°", L - 4, Ya(a) + 4, COL.text, "right"); ctx.strokeStyle = COL.grid; ctx.setLineDash([2, 3]); ctx.beginPath(); ctx.moveTo(L, Ya(a)); ctx.lineTo(R, Ya(a)); ctx.stroke(); ctx.setLineDash([]); }
    label(ctx, "−4 s", L, B + 13); label(ctx, tr("now"), R, B + 13, COL.text, "right");
    const line = (f, col, dash) => { ctx.strokeStyle = col; ctx.lineWidth = 1.6; ctx.setLineDash(dash || []); ctx.beginPath(); trace.forEach((p, i) => { const x = X(p.t), y = f(p); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.stroke(); ctx.setLineDash([]); ctx.lineWidth = 1; };
    line(p => Yt(p.tm * 100), COL.amber); if (trace.some(p => p.h)) line(p => Yt(p.h * 100), COL.red);
    line(p => Ya(p.cmd * P.R2D), COL.cyan, [4, 3]); line(p => Ya(Math.max(0, p.th * P.R2D)), COL.cyan);
  }
  if (CV.cRail && $("powerBox").open) {
    const { ctx, w, h } = CV.cRail; ctx.clearRect(0, 0, w, h);
    const L = 34, R = w - 34, Tp = 8, B = h - 18;
    const X = t => R - ((now - t) / (TRACE_S * 1000)) * (R - L);
    const Yv = v => B - ((v - 2) / 3.2) * (B - Tp), Yi = i => B - (i / 1.0) * (B - Tp);
    axes(ctx, L, Tp, R, B);
    for (const v of [2.5, 3.3, 5]) label(ctx, v.toFixed(1), L - 4, Yv(v) + 4, COL.text, "right");
    for (const i of [0.5, 1]) label(ctx, i + " A", R + 3, Yi(i) + 4, COL.amber);
    ctx.strokeStyle = COL.red; ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.moveTo(L, Yv(sim.supply.bod)); ctx.lineTo(R, Yv(sim.supply.bod)); ctx.stroke(); ctx.setLineDash([]);
    const line = (f, col) => { ctx.strokeStyle = col; ctx.lineWidth = 1.6; ctx.beginPath(); trace.forEach((p, i) => { const x = X(p.t), y = f(p); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.stroke(); ctx.lineWidth = 1; };
    line(p => Yi(p.i), COL.amber); line(p => Yv(Math.max(2, p.v5)), COL.green); line(p => Yv(Math.max(2, p.v3)), COL.cyan);
    label(ctx, "−4 s", L, B + 13); label(ctx, tr("now"), R, B + 13, COL.text, "right");
  }
}
function setStatus(el, txt, cls) { if (el.dataset.t === txt) return; el.dataset.t = txt; el.textContent = txt; el.className = "status " + (cls || ""); }
let lastHudWarn = null;
function updateReadouts() {
  const o = sim.out, a = Math.max(0, sim.th * P.R2D);
  let txt, cls = "";
  const err = Math.abs(sim.target - sim.th) * P.R2D;
  if (!sim.powered) { txt = tr("The ESP32 is restarting. It sends no pulses, so the servo goes limp and gravity closes the lid."); cls = "warn"; }
  else if (o.sat && Math.abs(o.th) > 0.02 && err > 3 && Math.sign(o.th) !== Math.sign(o.tm)) { txt = tr("The hand is stronger than the servo. Its gears are turning backwards and the lid moves away from where the servo wants it."); cls = "warn"; }
  else if (Math.abs(o.th) > 0.005 && Math.sign(o.th) !== Math.sign(o.tm || 1) && Math.abs(o.tm) > 0.01) txt = tr("The servo pushes back with {a} N·cm. It can give {b} at most.", { a: fmt(Math.abs(o.tm) * 100), b: fmt(o.stall * 100) });
  else if (Math.abs(sim.w) > 0.05) txt = o.sat ? tr("Moving with all the torque the servo has.") : tr("Moving. The servo slows down as it gets close.");
  else if (o.contact && sim.target < 0.02) { txt = tr("The lid is closed and resting on the rim. Gravity holds it there and the servo has almost nothing to do."); cls = "good"; }
  else txt = tr("Holding at {a}°. The servo gives {b} N·cm against {c} N·cm of gravity.", { a: a.toFixed(0), b: fmt(o.tm * 100), c: fmt(o.tg * 100) });
  const warn = cls === "warn";
  if (warn !== lastHudWarn) { lastHudWarn = warn; setHud(warn); }
  if (!panelVisible()) return;
  $("rAng").firstChild.nodeValue = fmtNum(a, 1) + "°";
  $("rTm").firstChild.nodeValue = fmt(o.tm * 100);
  $("rTg").firstChild.nodeValue = fmt(o.tg * 100);
  $("rTh").firstChild.nodeValue = fmt(o.th * 100);
  $("rF").firstChild.nodeValue = Math.abs(o.th) > 1e-4 ? fmt(o.th / (drag ? drag.r : sim.geo.reach), 2) : "0";   // at the grab point, else at the front edge
  $("rI").firstChild.nodeValue = Math.round(o.iServo * 1000);
  setStatus($("servoStatus"), txt, cls);
  if ($("powerBox").open) {
    const v5 = Math.min(...trace.map(p => p.v5)), v3 = Math.min(...trace.map(p => p.v3));
    $("rV5").firstChild.nodeValue = isFinite(v5) ? fmtNum(v5, 2) : "–";
    $("rV3").firstChild.nodeValue = isFinite(v3) ? fmtNum(v3, 2) : "–";
    const recent = trace[trace.length - 1];
    let pt, pc = "";
    if (!sim.powered) { pt = tr("Brown-out reset. The ESP32 is restarting, and the servo gets no pulses until it has booted."); pc = "warn"; }
    else if (v3 < 3.0) { pt = v3 < sim.supply.bod ? tr("The 3.3 V rail dropped to {v} V, under the {b} V brown-out threshold.", { v: fmtNum(v3, 2), b: String(sim.supply.bod).replace(".", sk ? "," : ".") }) : tr("The 3.3 V rail dropped to {v} V. That is {d} V above the brown-out threshold.", { v: fmtNum(v3, 2), d: fmtNum(v3 - sim.supply.bod, 2) }); pc = "warn"; }
    else if (sim.supply.separate) { pt = tr("The servo current no longer goes through the ESP32's supply. Only the shared ground connects the two."); pc = "good"; }
    else pt = recent && recent.i > 0.1 ? tr("The servo draws {i} mA through the same path as the ESP32.", { i: Math.round(recent.i * 1000) }) : tr("The rail is fine. Move the servo to see it dip.");
    setStatus($("powerStatus"), pt, pc);
  }
}
function setHud(warn) {
  const s = $("hudState");
  if (!sim.powered) { s.hidden = false; s.className = "warn"; s.textContent = tr("brown-out reset"); return; }
  if (warn) { s.hidden = false; s.className = "warn"; s.textContent = tr("servo back-driven"); return; }
  if (performance.now() < acceptedUntil) { s.hidden = false; s.className = "okc"; s.textContent = tr("PIN accepted"); return; }
  s.hidden = true;
}

/* ======================================================================
   main loop: physics every frame, render only when something changed
   ====================================================================== */
let last = performance.now(), lastPivot = Infinity, lastChart = 0, lastLed = false, lastAccepted = false;
function loop(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  const active = physicsFrame(now, dt);
  if (pivot) {
    const r = -Math.max(-0.02, sim.th);
    if (Math.abs(r - lastPivot) > 1e-5) { pivot.rotation.x = r; lastPivot = r; dirty = true; $("hudLid").textContent = tr("lid") + " " + Math.max(0, sim.th * P.R2D).toFixed(0) + "°"; }
  }
  const on = now < ledUntil;
  if (on !== lastLed) {
    lastLed = on; dirty = true;
    if (ledMat) { ledMat.emissive.set(on ? 0xff2010 : 0x000000); ledMat.emissiveIntensity = on ? 2 : 0; }
    ledLight.intensity = on ? 2.2 : 0;
  }
  const gOn = now < acceptedUntil;                                  // only drives the on-page badge
  if (gOn !== lastAccepted) { lastAccepted = gOn; setHud(lastHudWarn); }
  for (const id in glows) if (now > glows[id]) { if (wires[id]) wires[id].material.emissive.set(0x000000); delete glows[id]; dirty = true; }
  if (capsStale || keyAnims.size) { capsStale = false; if (updateKeyCaps(now)) dirty = true; }
  if (flyA) {
    const k = Math.min(1, (now - flyA.t0) / 700), e = k < .5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
    camera.position.lerpVectors(flyA.p0, flyA.p1, e); controls.target.lerpVectors(flyA.q0, flyA.q1, e);
    if (k === 1) flyA = null; dirty = true;
  }
  if (controls.update()) dirty = true;
  if (dirty && inView && !document.hidden && host.clientWidth) { renderer.render(scene, camera); dirty = false; }
  if (now - lastChart > 33 && (active || now - lastActive < TRACE_S * 1000 + 100)) {
    lastChart = now; updateReadouts(); drawTorque(); drawTrace();
  }
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

/* ======================================================================
   firmware switch (several synced copies)
   ====================================================================== */
function setMode(m, force) {
  if (attackBusy || (m === mode && !force)) return;
  mode = m;
  $$("[data-fw]").forEach(b => b.setAttribute("aria-pressed", b.dataset.fw === m));
  $$(".fwnow").forEach(e => { e.textContent = m === "learning" ? tr("Firmware learning (it leaks)") : tr("Firmware hardened"); });
  if (!force) log(modeLine(), "t");
  resetCharts(); resample(); scheduleEst(); drawKeyIdea();
  if (modeHook) modeHook(m);
}
$$("[data-fw]").forEach(b => b.onclick = () => setMode(b.dataset.fw));

/* ======================================================================
   shared timing controls (rendered into The leak and Attack, kept in sync)
   ====================================================================== */
const PDEF = {
  sigma: { label: tr("How noisy the connection is"), sub: tr("USB jitter σ"), min: 0.05, max: 2, step: 0.05, get: () => tp.sigma / 1000, set: v => { tp.sigma = v * 1000; }, show: v => fmtNum(v, 2) + " ms",
    help: tr("Each answer wobbles by about this much. More noise makes the humps wider until they overlap.") },
  samples: { label: tr("How many times each guess is repeated"), sub: tr("samples per candidate, 15 in attack.py"), min: 1, max: 60, step: 1, get: () => tp.samples, set: v => { tp.samples = v; }, show: v => String(v),
    help: tr("The attack averages the repeats. More repeats cancel out the wobble, but each one costs time, 40 guesses times this many requests.") },
  spike: { label: tr("Random hiccups"), sub: tr("delay spikes"), min: 0, max: 30, step: 1, get: () => Math.round(tp.spike * 100), set: v => { tp.spike = v / 100; }, show: v => v + " %",
    help: tr("Now and then the laptop is busy and an answer comes back several ms late. These late answers drag the plain mean up. The median hardly moves.") },
};
function controlsHTML(kind) {
  const uid = kind + Math.random().toString(36).slice(2, 7);
  return Object.entries(PDEF).map(([k, d]) => `<div class="ctl"><div class="lab"><label for="${uid}-${k}">${d.label}</label><output data-out="${k}">${d.show(d.get())}</output></div>
    <span class="sub">${d.sub}</span><input type="range" id="${uid}-${k}" data-p="${k}" min="${d.min}" max="${d.max}" step="${d.step}" value="${d.get()}"><p class="help">${d.help}</p></div>`).join("") +
    `<div class="ctl"><label class="lab" for="${uid}-est">${tr("How we average the repeats")}</label><span class="sub">${tr("estimator")}</span>
    <select id="${uid}-est" data-p="estimator">${Object.entries(T.ESTIMATORS).map(([k, v]) => `<option value="${k}"${k === tp.estimator ? " selected" : ""}>${v}</option>`).join("")}</select>
    <p class="help">${tr("The median is the middle value of the repeats, which is what attack.py uses. The fastest-half mean averages only the quicker half. The plain mean is the ordinary average, and late answers drag it up.")}</p></div>` +
    `<div class="row"><button class="btn small" data-act="defaults">${tr("Reset to the attack.py settings")}</button></div>`;
}
$$("[data-controls]").forEach(el => { el.classList.toggle("compact", el.dataset.controls === "compact"); el.innerHTML = controlsHTML(el.dataset.controls); });
function syncControls() {
  for (const [k, d] of Object.entries(PDEF)) {
    $$(`[data-p="${k}"]`).forEach(i => { if (+i.value !== d.get()) i.value = d.get(); });
    $$(`[data-out="${k}"]`).forEach(o => { o.textContent = d.show(d.get()); });
  }
  $$('[data-p="estimator"]').forEach(s => { s.value = tp.estimator; });
}
document.addEventListener("input", e => {
  const k = e.target.dataset && e.target.dataset.p; if (!k) return;
  if (k === "estimator") tp.estimator = e.target.value; else PDEF[k].set(+e.target.value);
  syncControls(); paramsChanged();
});
document.addEventListener("change", e => { if (e.target.dataset && e.target.dataset.p === "estimator") { tp.estimator = e.target.value; syncControls(); paramsChanged(); } });
function setParams(o) { Object.assign(tp, o); syncControls(); paramsChanged(); }
function paramsChanged() { $("repOut").textContent = ""; if (src === "sim") resample(); else drawHist(); scheduleEst(); renderHonest(); drawKeyIdea(); }

/* ======================================================================
   The leak: key-idea sketches, histogram, estimator Monte Carlo, live sentence
   ====================================================================== */
function drawKeyIdea() {
  const gauss = (x, m, s) => Math.exp(-0.5 * ((x - m) / s) ** 2);
  const cols = ["#7d8fa3", "#3f9fbe", "#1fc0e0", "#9cf0ff"];
  const sets = { amp: [[25, 6], [70, 6], [115, 6], [160, 6]], noise: [[25, 26], [70, 26], [115, 26], [160, 26]], flat: [[96, 9], [100, 9], [104, 9], [108, 9]] };
  $$(".kisvg").forEach(svg => {
    const set = sets[svg.dataset.ki];
    svg.innerHTML = `<line x1="0" y1="66" x2="200" y2="66" stroke="#334155"/>` + set.map(([m, s], k) => {
      let d = "M0 66";
      for (let x = 0; x <= 200; x += 2) d += ` L${x} ${(66 - 56 * gauss(x, m, s) * (s < 10 ? 1 : 0.55)).toFixed(1)}`;
      return `<path d="${d} L200 66 Z" fill="${cols[k]}33" stroke="${cols[k]}" stroke-width="1.5"/>`;
    }).join("");
  });
}
const PREFIX_COL = ["#7d8fa3", "#3f9fbe", "#1fc0e0", "#9cf0ff"];
let histData = null, rugs = null;
function resample() {
  if (src === "meas") {
    const d = MEASURED[mode === "learning" ? "vulnerable" : "hardened"];
    histData = [0, 1, 2, 3].map(k => d[k].slice());
    rugs = histData.map(xs => [T.estimate(xs, tp.estimator)]);
  } else {
    histData = [0, 1, 2, 3].map(k => Array.from({ length: 200 }, () => T.sample(mode, k)));
    // the averaged value an attacker gets from one candidate, for 20 separate tries
    rugs = [0, 1, 2, 3].map(k => Array.from({ length: 20 }, () => T.estimate(Array.from({ length: tp.samples }, () => T.sample(mode, k)), tp.estimator)));
  }
  drawHist();
}
function drawHist() {
  const C = CV.cHist; if (!C || !histData || view !== "leak") return;
  const { ctx, w, h } = C; ctx.clearRect(0, 0, w, h);
  const L = 36, R = w - 12, Tp = 14, B = h - 46, xmax = 14000, meas = src === "meas", bin = meas ? 200 : 100;
  const X = us => L + (us / xmax) * (R - L);
  const nb = Math.ceil(xmax / bin);
  const counts = histData.map(xs => { const c = new Array(nb).fill(0); xs.forEach(x => { if (x < xmax) c[Math.floor(x / bin)]++; }); return c; });
  const off = histData.map(xs => xs.filter(x => x >= xmax).length);
  const cmax = Math.max(4, ...counts.flat());
  const Y = c => B - (c / cmax) * (B - Tp);
  axes(ctx, L, Tp, R, B);
  const stepMs = w < 520 ? 4 : 2;
  for (let m = 0; m <= 14; m += stepMs) { label(ctx, m + (m >= 12 ? " ms" : ""), X(m * 1000), B + 14, COL.text, m >= 12 ? "right" : "center"); ctx.strokeStyle = "#1a212b"; ctx.beginPath(); ctx.moveTo(X(m * 1000), Tp); ctx.lineTo(X(m * 1000), B); ctx.stroke(); }
  label(ctx, meas ? tr("answers (20 per guess)") : tr("answers (200 per guess)"), L + 6, Tp + 8);
  counts.forEach((c, k) => {
    ctx.fillStyle = PREFIX_COL[k] + "40"; ctx.strokeStyle = PREFIX_COL[k]; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(X(0), B);
    c.forEach((v, i) => { ctx.lineTo(X(i * bin), Y(v)); ctx.lineTo(X((i + 1) * bin), Y(v)); });
    ctx.lineTo(X(xmax), B); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.lineWidth = 1;
  });
  // rug: what the attack actually compares (averaged values), one row per guess type
  rugs.forEach((vals, k) => {
    const y = B + 22 + k * 5;
    ctx.strokeStyle = PREFIX_COL[k]; ctx.lineWidth = 1.5;
    vals.forEach(v => { if (v < xmax) { ctx.beginPath(); ctx.moveTo(X(v), y - 2); ctx.lineTo(X(v), y + 2); ctx.stroke(); } });
    ctx.lineWidth = 1;
  });
  $("histTitle").innerHTML = `${tr(meas ? "Response times measured on the board" : "Response times in the simulation")}, ${tr(mode === "learning" ? "learning firmware" : "hardened firmware")} ${tagHtml(meas ? "meas" : "sim")}`;
  $("histLegend").innerHTML = PREFIX_COL.map((c, k) => `<span><i style="background:${c}"></i>${tr("correct digits: {k} ({g})", { k, g: ["0000", "1000", "1300", "1370"][k] })}</span>`).join("") +
    `<span>${meas ? tr("Short ticks under the axis show the median of the 20 real answers.") : tr("Short ticks under the axis show the averaged value of {n} repeats, for 20 separate tries.", { n: tp.samples })}</span>`;
  const offTxt = off.some(Boolean) ? tr(" Answers slower than 14 ms are off the chart ({list}).", { list: off.map((n, k) => n ? tr("{n} with correct digits: {k}", { n, k }) : "").filter(Boolean).join(", ") }) : "";
  $("histNote").textContent = (meas
    ? tr("These are 20 real answers per guess from measurements/board-{f}.csv. We left out the full PIN. It takes about 39 ms on both firmwares because the servo and LED switch on, and that has nothing to do with the PIN check.", { f: mode === "learning" ? "vulnerable" : "hardened" })
    : tr("The simulation uses a {rt} µs round trip plus {fw}, with {s} ms of noise and {h} % hiccups.", { rt: T.BASE_US, fw: tr(mode === "learning" ? "1500 µs for each correct digit" : "a fixed 8000 µs"), s: fmtNum(tp.sigma / 1000, 2), h: Math.round(tp.spike * 100) })) + offTxt;
}
$$("[data-src]").forEach(b => b.onclick = () => {
  src = b.dataset.src;
  $$("[data-src]").forEach(x => x.setAttribute("aria-pressed", x === b));
  $("resample").disabled = src === "meas";
  resample(); renderSaw();
});
$("resample").onclick = resample;

let estT = 0, estRes = null;
function scheduleEst() { estRes = null; renderSaw(); clearTimeout(estT); estT = setTimeout(() => { estRes = Object.keys(T.ESTIMATORS).map(k => [k, T.successRate(mode, k)]); renderEst(); renderSaw(); }, 160); }
function renderEst() {
  if (!estRes) return;
  $("estBox").innerHTML = `<div class="erow ehead"><span>${tr("averaging")}</span><span></span><span style="text-align:right">${tr("1 digit")}</span><span style="text-align:right">${tr("whole PIN")}</span></div>` +
    estRes.map(([k, p]) => `<div class="erow${k === tp.estimator ? " cur" : ""}"><span>${esc(T.ESTIMATORS[k])}${k === tp.estimator ? " ◂" : ""}</span><span class="track"><span class="fill" style="width:${(p * 100).toFixed(1)}%"></span></span><b>${Math.round(p * 100)}%</b><span class="pin">${fmtNum(p ** 4 * 100, p ** 4 < 0.01 ? 2 : 0)}%</span></div>`).join("");
}
// one plain sentence about what the current settings mean
function sawText() {
  if (src === "meas" && view === "leak") return mode === "learning"
    ? [tr("On the real board the four humps are clearly apart, 1.1 to 1.9 ms for each correct digit. A few answers are much faster or slower than the rest. That is why the attack uses the median."), "good"]
    : [tr("On the real board the hardened humps all sit between about 10.3 and 10.8 ms, mixed together. The timing says nothing about the digits."), "good"];
  const cur = estRes && estRes.find(e => e[0] === tp.estimator);
  if (!cur) return [tr("Working out what these settings mean…"), ""];
  const p = cur[1], pin = p ** 4, pc = Math.round(p * 100), pp = Math.round(pin * 100);
  if (mode === "hardened") return [tr("On the hardened firmware all the humps sit on top of each other, at about {t}. No setting helps the attacker. One attack step is right about {pc} % of the time, which is plain chance (10 %).", { t: ms(T.BASE_US + T.RESP_US), pc }), "good"];
  const r = 1500 / tp.sigma;
  const shape = r >= 4 ? tr("The humps are clearly apart. Even one answer usually shows how many digits were right.")
    : r >= 2 ? tr("The humps touch. One answer can mislead, so the attack depends on repeating each guess.")
    : tr("The humps overlap a lot. One answer says very little, and only many repeats can still pull them apart.");
  return [tr("{shape} With {tries} per guess, one attack step picks the right digit about {pc} % of the time. The whole PIN comes out right about {pp} % of the time.", { shape, tries: tp.samples === 1 ? tr("one try") : tr("{n} tries", { n: tp.samples }), pc, pp }), pp >= 90 ? "bad" : pp >= 40 ? "mid" : "good"];
}
function renderSaw() {
  const [t, c] = sawText();
  for (const id of ["leakSaw", "attackSaw"]) { const e = $(id); e.textContent = t; e.className = "saw"; }
}

/* ======================================================================
   Attack
   ====================================================================== */
const charts = $("charts");
const SCALE = 14000;
function resetCharts() {
  charts.innerHTML = [0, 1, 2, 3].map(i => `<div class="ch"><b>${lv("digit")} ${i + 1}</b><span class="meta" id="cm${i}">${lv("waiting")}</span>
    <div class="bars" id="cb${i}">${[5, 10].map(m => `<span class="gl" style="bottom:${m / 14 * 100}%">${m} ms</span>`).join("")}${Array.from({ length: 10 }, () => '<div class="b"></div>').join("")}</div>
    <div class="digs">${Array.from({ length: 10 }, (_, d) => `<span>${d}</span>`).join("")}</div></div>`).join("");
  $("guess").textContent = "_ _ _ _"; $("verdict").textContent = lv("ready"); $("verdict").className = "verdict";
  $("attackExplain").textContent = tr("Run the attack and the explanation appears here.");
  $("repOut").textContent = "";
}
async function attack() {
  if (attackBusy) return null;
  attackBusy = true; stopReq = false; $("run").disabled = true; $("rep").disabled = true; $("stop").disabled = false; resetCharts();
  const N = tp.samples, est = tp.estimator;
  $("verdict").textContent = lv("meas")(N);
  log(tr("(Simulated attack in the browser. 40 candidates, {n} tries each, {e}.)", { n: N, e: T.ESTIMATORS[est].toLowerCase() }), "c");
  let guess = "";
  const margins = [];
  for (let pos = 0; pos < T.PIN_LEN; pos++) {
    $("cm" + pos).textContent = lv("measuring");
    const vals = [], bars = $("cb" + pos).querySelectorAll(".b");
    for (let d = 0; d < 10; d++) {
      if (stopReq) { endAttack(lv("stopped")); return null; }
      const cand = (guess + d).padEnd(T.PIN_LEN, "0"), ev = T.evaluate(cand);
      const xs = Array.from({ length: N }, () => T.sample(mode, ev.k));
      const v = T.estimate(xs, est); vals.push(v);
      bars[d].style.height = Math.min(100, v / SCALE * 100) + "%";
      if (ev.ok) attempt(cand, "attack", true);                        // the full PIN opens the lid during the scan, as on the board
      else if (!reduced && d % 3 === 0) { ledUntil = performance.now() + 120; }
      await sleep(reduced ? 20 : 90);
    }
    const best = vals.indexOf(Math.max(...vals)), sorted = vals.slice().sort((a, b) => b - a);
    margins.push(sorted[0] - sorted[1]);
    bars[best].classList.add("win");
    $("cm" + pos).textContent = lv("keeps")(best, fmtNum((sorted[0] - sorted[1]) / 1000, 2));
    guess += best;
    $("guess").textContent = (guess + "____".slice(guess.length)).split("").join(" ");
    await sleep(reduced ? 50 : 250);
  }
  const res = attempt(guess, "attack");
  const avg = margins.reduce((a, b) => a + b, 0) / margins.length / 1000;
  $("attackExplain").textContent = res.ok
    ? tr("In each chart one bar stood out, by {a} ms on average. That digit made the lock answer slower because one more digit was correct. {n} requests were enough to find 1379.", { a: fmtNum(avg, 2), n: 40 * N })
    : mode === "hardened"
      ? tr("All the bars were about the same height, around {t}. The \"winner\" in each chart was ahead by only {a} ms on average, and that is just noise. The guess {g} is random, so the lock said NO.", { t: ms(T.BASE_US + T.RESP_US), a: fmtNum(avg, 2), g: guess })
      : tr("The attack picked a wrong digit somewhere. With these settings the noise beat the leak at least once. Try more repeats or less noise.");
  endAttack(res.ok ? lv("found")(guess, 40 * N) : lv("failed")(guess), res.ok);
  return guess;
}
function endAttack(msg, ok) {
  attackBusy = false; $("run").disabled = false; $("rep").disabled = false; $("stop").disabled = true;
  $("verdict").textContent = msg; $("verdict").className = "verdict " + (ok === undefined ? "" : ok ? "ok" : "no");
}
$("run").onclick = attack;
$("stop").onclick = () => { stopReq = true; };
$("rep").onclick = () => {
  let ok = 0; for (let i = 0; i < 20; i++) if (T.attackOnce(mode) === T.SECRET) ok++;
  $("repOut").textContent = tr("{ok} of 20 simulated attacks found 1379. That was on the {fw} with {n} tries per guess, using the {e}.", { ok, fw: tr(mode === "learning" ? "learning firmware" : "hardened firmware"), n: tp.samples, e: T.ESTIMATORS[tp.estimator].toLowerCase() });
};

/* ======================================================================
   Real scale
   ====================================================================== */
const reqWord = n => sk ? (n === 1 ? "požiadavka" : n < 5 ? "požiadavky" : "požiadaviek") : (n > 1 ? "requests" : "request");
const sci = n => { if (n < 1e4) return String(n); const e = Math.floor(Math.log10(n)); return `${fmtNum(n / 10 ** e, 1)} × 10<sup>${e}</sup>`; };
const nsTxt = x => x < 1e3 ? fmtNum(x, x < 10 ? 1 : 0) + " ns" : x < 1e6 ? fmtNum(x / 1e3, x < 1e4 ? 1 : 0) + " µs" : fmtNum(x / 1e6, 1) + " ms";
function renderHonest() {
  const cyc = 1e9 / T.CPU_HZ, lo = T.CYCLES_PER_DIGIT[0] * cyc, hi = T.CYCLES_PER_DIGIT[1] * cyc, sig = tp.sigma * 1000;
  const pos = v => Math.max(0, Math.min(100, Math.log10(v) / 7 * 100));
  const rows = [
    [tr("One CPU cycle at 240 MHz"), cyc, cyc, "", ""],
    [tr("Extra time per correct digit without our pause"), lo, hi, "est", "EST"],
    [tr("USB noise, as set in The leak"), sig, sig, "", "SIM"],
    [tr("Extra time per correct digit with our pause"), 1.5e6, 1.5e6, "hot", ""],
    [tr("USB round trip, median on the board"), 2.921e6, 2.921e6, "", "MEAS"],
  ];
  $("scale").innerHTML = rows.map(([t, a, b, c, tag]) => `<div class="srow"><span>${esc(t)}${tag ? " " + tagHtml(tag === "EST" ? "est" : tag === "SIM" ? "sim" : "meas") : ""}</span><span class="track"><span class="fill ${c}" style="width:${pos(b)}%"></span></span><b>${a === b ? nsTxt(a) : nsTxt(a).replace(" ns", "") + "–" + nsTxt(b)}</b></div>`).join("") +
    `<div class="axis"><span></span><span class="ticks">${["1 ns", "10 ns", "100 ns", "1 µs", "10 µs", "100 µs", "1 ms", "10 ms"].map((l, i) => `<span style="left:${i / 7 * 100}%">${l}</span>`).join("")}</span><span></span></div>`;
  const d = (lo + hi) / 2, n = T.samplesNeeded(sig, d), secs = n * 2.921e-3, days = secs / 86400, nAmp = T.samplesNeeded(sig, 1.5e6);
  $("honestCalc").innerHTML = tr("Without the pause you would need about {n} requests per guess to tell a right digit from a wrong one through {noise} of USB noise. That is roughly {t} for just one of the 40 guesses. With the 1.5 ms pause, {amp} would be enough. The attack sends {k} so that a few hiccups do not fool it. {tag}", {
    n: `<b class="mono">${sci(n)}</b>`, noise: nsTxt(sig),
    t: `<b class="mono">${days >= 1 ? Math.round(days).toLocaleString(sk ? "sk-SK" : "en") + " " + tr("days") : fmtNum(secs / 3600, 1) + " " + tr("hours")}</b>`,
    amp: `<b class="mono">${nAmp}</b> ${reqWord(nAmp)}`, k: tp.samples, tag: tagHtml("est") });
  $("cycTab").innerHTML = `<tr><th>${tr("guess")}</th><th>${tr("correct digits")}</th><th>${tr("cycles for the compare")}</th><th>${tr("time")}</th></tr>` +
    ["0000", "1000", "1300", "1370", "1379"].map((p, k) => { const c = 20 + 7 * Math.min(4, k + 1); return `<tr><td class="mono">${p}</td><td>${k}</td><td class="mono">≈ ${c}</td><td class="mono">${fmtNum(c * cyc, 0)} ns</td></tr>`; }).join("") +
    `<tr><td colspan="4" class="note" style="border:0">${tr("This assumes about 20 cycles of overhead and 7 more for each compared digit. The loop stops after the first wrong digit. 1370 still compares all four digits, the same as 1379.")}</td></tr>`;
}

/* ======================================================================
   Learn: chapters, quiz, experiments, progress (localStorage, optional)
   ====================================================================== */
const STORE = "hacklock.learn.v1";
let progress = { done: {}, answers: {} };
try { const s = JSON.parse(localStorage.getItem(STORE) || "null"); if (s && s.done && s.answers) progress = s; } catch (e) { /* private mode: no saving */ }
const save = () => { try { localStorage.setItem(STORE, JSON.stringify(progress)); } catch (e) { /* ignore */ } };
let chapter = CHAPTERS[0].id;
function renderToc() {
  $("toc").innerHTML = CHAPTERS.map((c, i) => `<a href="#/learn/${c.id}" data-ch="${c.id}"${c.id === chapter ? ' aria-current="page"' : ""}><span class="n">${i + 1}</span>${esc(c.title)}${progress.done[c.id] ? '<span class="done" aria-label="${tr("done")}">✓</span>' : ""}</a>`).join("") +
    `<a href="#/learn/experiments" data-ch="experiments"${chapter === "experiments" ? ' aria-current="page"' : ""}><span class="n">+</span>${tr("All experiments")}</a>`;
  const n = CHAPTERS.filter(c => progress.done[c.id]).length;
  $("pfill").style.width = (n / CHAPTERS.length * 100) + "%";
  $("ptext").textContent = tr("{n} of {m} chapters done", { n, m: CHAPTERS.length });
}
function expCard(id) {
  const x = EXPERIMENTS[id]; if (!x) return "";
  return `<div class="exp" data-exp="${id}"><h4>${esc(x.title)}</h4><p>${x.setup}</p><p class="watch">${x.observe}</p>
    <button class="btn go small" data-try="${id}">${tr("Try it")}${x.where && x.where !== "learn" ? ", " + tr("opens {v}", { v: tr({ leak: "The leak", attack: "Attack", bench: "the Bench" }[x.where]) }) : ""}</button><div class="res" aria-live="polite"></div></div>`;
}
function renderLesson(id) {
  chapter = id;
  const L = $("lesson");
  if (id === "experiments") {
    L.innerHTML = `<span class="kicker">${tr("Experiments")}</span><h2>${tr("Try it yourself")}</h2><p>${tr("Each card sets up the scene for you and tells you what to look for. The result shows up on the card.")}</p><div class="exps">${Object.keys(EXPERIMENTS).map(expCard).join("")}</div>`;
    renderToc(); return;
  }
  const i = CHAPTERS.findIndex(c => c.id === id), c = CHAPTERS[i];
  if (!c) return renderLesson(CHAPTERS[0].id);
  L.innerHTML = `<span class="kicker">${tr("Chapter {i} of {m}", { i: i + 1, m: CHAPTERS.length })}</span><h2>${esc(c.title)}</h2>
    <div class="goal"><b>${tr("You will learn")}</b> ${c.goal}</div>
    ${c.body.map(p => `<p>${p}</p>`).join("")}
    ${c.code ? `<div class="codes">${c.code.map(k => `<div><b>${esc(k.title)}</b><pre>${esc(k.src)}</pre></div>`).join("")}</div>` : ""}
    ${c.demos && c.demos.length ? `<div class="demos">${c.demos.map(d => `<button class="btn" data-run="${esc(d.action)}">${esc(d.label)}</button>`).join("")}</div>` : ""}
    <div class="task"><b>${tr("Your turn.")}</b> ${c.task}</div>
    ${c.experiments && c.experiments.length ? `<h3>${tr("Experiments")}</h3><div class="exps">${c.experiments.map(expCard).join("")}</div>` : ""}
    <h3>${tr("Two questions")}</h3>
    ${c.quiz.map((q, qi) => quizHTML(c.id, qi, q)).join("")}
    <details class="eng"><summary>${tr("More detail, for engineers")}</summary><div class="dbody"><p>${c.engineer}</p></div></details>
    <div class="chnav">${i > 0 ? `<a class="btn" href="#/learn/${CHAPTERS[i - 1].id}">← ${esc(CHAPTERS[i - 1].title)}</a>` : "<span></span>"}${i < CHAPTERS.length - 1 ? `<a class="btn go" href="#/learn/${CHAPTERS[i + 1].id}">${tr("Next, {t}", { t: esc(CHAPTERS[i + 1].title.toLowerCase()) })} →</a>` : `<a class="btn go" href="#/learn/experiments">${tr("All experiments")} →</a>`}</div>`;
  renderToc();
  if (c.focus) focusPiece(c.focus); else resetView();
}
function quizHTML(cid, qi, q) {
  const key = cid + ":" + qi, a = progress.answers[key];
  return `<div class="quiz" data-q="${key}"><p class="q">${qi + 1}. ${q.q}</p><div class="opts">${q.options.map((o, oi) => `<button class="opt${a === oi ? (oi === q.correct ? " right" : " wrong") : ""}" data-o="${oi}">${o}</button>`).join("")}</div>
    <p class="why"${a === undefined ? " hidden" : ""}>${a === undefined ? "" : (a === q.correct ? `<b class="ok">${tr("Right.")}</b> ` : `<b class="no">${tr("Not quite.")}</b> `) + q.why}</p></div>`;
}
$("lesson").addEventListener("click", e => {
  const opt = e.target.closest(".opt");
  if (opt) {
    const box = opt.closest(".quiz"), [cid, qi] = box.dataset.q.split(":"), c = CHAPTERS.find(x => x.id === cid), q = c.quiz[+qi], oi = +opt.dataset.o;
    progress.answers[box.dataset.q] = oi;
    box.querySelectorAll(".opt").forEach(b => b.classList.remove("right", "wrong"));
    opt.classList.add(oi === q.correct ? "right" : "wrong");
    const why = box.querySelector(".why"); why.hidden = false;
    why.innerHTML = (oi === q.correct ? `<b class="ok">${tr("Right.")}</b> ` : `<b class="no">${tr("Not quite.")}</b> ${tr("Try another answer.")} `) + (oi === q.correct ? q.why : "");
    progress.done[cid] = c.quiz.every((qq, j) => progress.answers[cid + ":" + j] === qq.correct);
    save(); renderToc(); return;
  }
  const run = e.target.closest("[data-run]"); if (run) { runAction(run.dataset.run); return; }
});
document.addEventListener("click", e => {
  const t = e.target.closest("[data-try]");
  if (t) { runExperiment(t.dataset.try, t.closest(".exp").querySelector(".res")); return; }
  const a = e.target.closest("[data-act]");
  if (a) runAction(a.dataset.act);
});
$("preset").onclick = () => { progress = { done: {}, answers: {} }; save(); renderLesson(chapter); };

/* ---------- actions used by buttons, lessons and experiments ---------- */
async function animateExplode(k) {
  const k0 = explodeK;
  if (reduced) { setExplode(k); return; }
  for (let i = 1; i <= 24; i++) { const e = i / 24, s = e < .5 ? 2 * e * e : 1 - (-2 * e + 2) ** 2 / 2; setExplode(k0 + (k - k0) * s); await sleep(16); }
}
async function handPull(deg, dur) {
  if (drag) return 0;
  sim.hand.on = true; sim.hand.th = sim.th;
  const t0 = performance.now(), th0 = sim.th; let peak = 0, tm = 0;
  while (performance.now() - t0 < dur) {
    const k = Math.min(1, (performance.now() - t0) / 500);
    sim.hand.th = th0 + (deg * P.D2R - th0) * k;
    peak = Math.max(peak, sim.th); tm = Math.min(tm, sim.out.tm);
    await sleep(16);
  }
  sim.hand.on = false;
  return { peak: peak * P.R2D, tm: -tm * 100 };
}
function runAction(a) {
  const [k, arg] = a.split(":");
  if (k === "focus") return focusPiece(arg);
  if (k === "go") { location.hash = "#/" + arg; return; }
  if (k === "mode") return setMode(arg);
  if (k === "exp") return runExperiment(arg, document.querySelector(`[data-exp="${arg}"] .res`));
  if (k === "openSeq") return startOpenSeq();
  if (k === "explode") return animateExplode(0.85);
  if (k === "unexplode") return animateExplode(0);
  if (k === "resetView") return resetView();
  if (k === "defaults") return setParams({ sigma: 300, samples: 15, spike: 0.02, estimator: "median" });
}
const EXP_RUN = {
  async typeShort() { const before = lastAttempt; await typePin("137#"); return lastAttempt === before ? tr("No answer at all. The entry was shorter than 4 digits, so the firmware ignored it.") : tr("The lock answered, which it should not have."); },
  async typeLong() { const r = await typePin("13790#"); return tr("The lock answered {r} after {t}.", { r: r.ok ? "OK" : tr("NO"), t: ms(r.t) }) + " " + (r.ok ? "" : tr("The red LED lit and the lid stayed shut.")); },
  async wrongVsNear() {
    const a = await typePin("0000#"); await sleep(400); const b = await typePin("1370#");
    return tr("0000 took {a} and 1370 took {b}. That is {d} ms apart on the {fw}.", { a: ms(a.t), b: ms(b.t), d: fmtNum((b.t - a.t) / 1000, 2), fw: tr(mode === "learning" ? "learning firmware" : "hardened firmware") });
  },
  async pushLid() { if (explodeK > 0) await animateExplode(0); const r = await handPull(40, 2000); return tr("The lid got to {p}° while the servo pushed back with up to {m} N·cm, which is all it has. This is simulated.", { p: r.peak.toFixed(0), m: fmtNum(r.tm, 1) }); },
  async lidLanding() {
    if (!sim.powered) return tr("The board is restarting. Try again in a moment.");
    startOpenSeq(); let peak = 0, landed = false, rebound = 0; const t0 = performance.now();
    while (performance.now() - t0 < 3200) {
      const a = sim.th * P.R2D; peak = Math.max(peak, a);
      if (performance.now() - t0 > 1500) { if (a < 0.05) landed = true; else if (landed) rebound = Math.max(rebound, a); }
      await sleep(10);
    }
    return tr("The lid peaked at {p}° when told 90°, and bounced back up {r}° after landing. This is simulated.", { p: fmtNum(peak, 1), r: fmtNum(rebound, 1) });
  },
  async noise() { setParams({ sigma: 1500, samples: 1, spike: 0.02, estimator: "median" }); location.hash = "#/leak"; return tr("One attack step is now right about {p} % of the time.", { p: Math.round(T.successRate(mode, "median") * 100) }); },
  async repeat() { setParams({ sigma: 1500, samples: 60, spike: 0.02, estimator: "median" }); location.hash = "#/leak"; return tr("One attack step is now right about {p} % of the time.", { p: Math.round(T.successRate(mode, "median") * 100) }); },
  async hiccups() {
    setParams({ sigma: 300, samples: 10, spike: 0.15, estimator: "mean" }); location.hash = "#/leak";
    return tr("One step is right {a} % of the time with the plain mean and {b} % with the median. The plain mean is selected now.", { a: Math.round(T.successRate(mode, "mean") * 100), b: Math.round(T.successRate(mode, "median") * 100) });
  },
  async hardenedAttack() { setMode("hardened"); location.hash = "#/attack"; await sleep(300); const g = await attack(); return g ? tr("It guessed {g} and the lock answered {r}.", { g, r: g === T.SECRET ? "OK" : tr("NO") }) : lv("stopped"); },
  async brownout() {
    location.hash = "#/bench"; setPanel(true); $("powerBox").open = true; setR(3); await sleep(300);
    const r0 = resets; startOpenSeq(); await sleep(900);
    return resets > r0 ? tr("Brown-out. The ESP32 reset and the lid fell shut. A separate 5 V supply fixes it.") : tr("No reset this time. Raise the resistance a little and try again.");
  },
};
async function runExperiment(id, out) {
  resetCode(true);                                                 // every experiment assumes the default code
  const x = EXPERIMENTS[id]; if (!x || !EXP_RUN[x.action]) return;
  const away = x.where && x.where !== "learn";             // result shown in a banner on the destination view
  if (out) out.textContent = tr("Running…");
  if (away) showBanner(x, tr("Running…"));
  const r = await EXP_RUN[x.action]();
  if (out && out.isConnected) out.textContent = r;
  if (away) showBanner(x, r);
}
function showBanner(x, r) {
  $("expBan").hidden = false; $("expBan").dataset.view = x.where; $("expBanT").textContent = tr("Experiment.") + " " + x.title;
  $("expBanW").innerHTML = x.observe; $("expBanR").textContent = r;
}
$("expBanX").onclick = () => { $("expBan").hidden = true; };
$("expBanBack").addEventListener("click", () => { $("expBan").hidden = true; });

/* ======================================================================
   router
   ====================================================================== */
const ROUTES = ["bench", "leak", "attack", "scale", "parts", "learn", "talk"];
const NAMES = { bench: tr("Bench"), leak: tr("The leak"), attack: tr("Attack"), scale: tr("Real scale"), parts: tr("Parts"), learn: tr("Learn"), talk: tr("Presentation") };
const WHY_NEXT = {
  bench: tr("Type PINs, push the lid against the servo and watch the red LED."),
  leak: tr("See why a wrong PIN answers faster than a nearly right one."),
  attack: tr("Use that difference to recover the PIN one digit at a time."),
  scale: tr("Find out why we had to make the leak 1.5 ms long on purpose."),
  parts: tr("Look at the hardware and every wire behind these timings."),
  learn: tr("Go through the whole project chapter by chapter, with questions."),
};
$$(".view").forEach(sec => {
  const i = ROUTES.indexOf(sec.dataset.view), prev = ROUTES[i - 1], next = ROUTES[i + 1] === "talk" ? undefined : ROUTES[i + 1];
  if (!sec.querySelector(".pager")) return;                                       // the talk has no pager
  sec.querySelector(".pager").innerHTML =
    (prev ? `<a class="prev" href="#/${prev}"><b>← ${NAMES[prev]}</b><span>${WHY_NEXT[prev]}</span></a>` : "") +
    (next ? `<a class="next${prev ? "" : " solo"}" href="#/${next}"><b>${NAMES[next]} →</b><span>${WHY_NEXT[next]}</span></a>` : "");
});
let firstRoute = true;
function route() {
  const parts = location.hash.replace(/^#\/?/, "").split("/");
  let v = parts[0];
  if (!ROUTES.includes(v)) { v = "bench"; history.replaceState(null, "", "#/bench"); }
  const changed = v !== view || firstRoute, from = view;
  if (from === "talk" && v !== "talk") leaveTalk();                               // gives back the 3D host, keypad and charts
  view = v;
  if ($("expBan").dataset.view !== v) $("expBan").hidden = true;                 // the banner belongs to one view
  $$(".view").forEach(s => { s.hidden = s.dataset.view !== v; });
  $$(".views a").forEach(a => { if (a.dataset.route === v) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
  const cur = document.querySelector(".views a[aria-current]");                  // keep the active tab visible on phones
  if (cur && cur.parentElement.scrollWidth > cur.parentElement.clientWidth) cur.parentElement.scrollLeft = cur.offsetLeft - cur.parentElement.clientWidth / 2 + cur.offsetWidth / 2;
  if (v === "talk") { document.title = "HackLock, " + NAMES.talk; enterTalk(parts.slice(1).join("/")); firstRoute = false; return; }
  const slot = document.querySelector(`#v-${v} .vslot`);
  if (slot && host.parentElement !== slot) slot.appendChild(host);
  document.title = (v === "bench" ? "" : NAMES[v] + ", ") + "HackLock 3D";
  if (v === "learn") renderLesson(parts[1] || chapter);
  if (v === "leak") { resample(); renderSaw(); }
  if (v === "attack") renderSaw();
  sizeCanvases(); invalidate();
  if (changed && !firstRoute) window.scrollTo({ top: 0, behavior: "auto" });
  if (changed && !firstRoute && v === "bench" && (from === "learn" || from === "parts")) {   // drop a lesson or part close-up
    moved = false; flyA = null; pendingFocus = null;
    controls.target.copy(HOME_TGT); camera.position.copy(homePos()); invalidate();
  }
  firstRoute = false;
}
window.addEventListener("hashchange", route);

/* ---------- the talk (js/talk.js) reuses these, it never copies them ---------- */
initTalk({
  host, press, setMode, attack, invalidate, resetView,
  setLiveLang(l) {                                     // the talk switches the borrowed widgets to its language
    liveLang = LV[l] ? l : "en";
    const card = $("pad").closest(".card");
    card.querySelector(".lastT small").firstChild.nodeValue = lv("lastT");
    card.querySelector(".lastR small").firstChild.nodeValue = lv("lastR");
    if (!attackBusy) resetCharts();
  },
  getMode: () => mode,
  onMode(fn) { modeHook = fn; },
  keypadCard: () => $("pad").closest(".card"),
  snapshot() { try { renderer.render(scene, camera); return renderer.domElement.toDataURL("image/png"); } catch (e) { return ""; } },
});

/* ---------- init ---------- */
banner();
setMode("learning", true);
setMass(66);
renderHonest(); drawKeyIdea();
route();
// for automated checks in the browser console
window.hacklock = {
  get sim() { return sim; }, get state() { return { mode, view, entry, attackBusy, lid: sim.th * P.R2D, powered: sim.powered, resets, accepted: performance.now() < acceptedUntil, red: performance.now() < ledUntil }; },
  press, typePin, attack, attackOnce: () => T.attackOnce(mode), setParams,
  project(x, y, z) { const v = new THREE.Vector3(x, y, z).project(camera), r = cvs.getBoundingClientRect(); return [r.left + (v.x + 1) / 2 * r.width, r.top + (1 - v.y) / 2 * r.height]; },
};
