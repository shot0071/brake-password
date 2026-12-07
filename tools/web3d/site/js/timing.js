// Timing model of the two firmware variants as seen from the laptop (SIMULATED).
// Follows firmware/hacklock/hacklock.ino:
//  - handleAttempt() first checks the length: only exactly PIN_LEN characters reach checkPin()
//    ("lenOk && checkPin(...)"), anything else is answered NO without comparing.
//  - learning (VULNERABLE 1): early exit at the first wrong digit, delayMicroseconds(LEAK_US)
//    after each correct one.
//  - hardened (VULNERABLE 0): XOR over all digits, then busy-wait until RESP_US has passed since t0.
// Response time on the laptop = USB round trip + firmware time + jitter (+ rare delay spikes).
// The round trip is taken from the board measurement (median of 0000 on the learning firmware,
// 2921 µs, measurements/RESULTS.md); jitter and spikes are model parameters.

export const DEFAULT_SECRET = "1379", PIN_LEN = 4, LEAK_US = 1500, RESP_US = 8000;
export let SECRET = DEFAULT_SECRET;                 // the board keeps the current code in RAM only
export function setSecret(s) { SECRET = s; }
export const BASE_US = 2900;      // round trip, rounded from the measured 2921 µs
// Unamplified early exit on the ESP32 (estimate, not measured): one loop iteration of a byte
// compare is a handful of Xtensa instructions, about 5-10 cycles at 240 MHz.
export const CPU_HZ = 240e6, CYCLES_PER_DIGIT = [5, 10];

// Defaults follow tools/attack/attack.py: `recover` ranks candidates by the MEDIAN of --samples 15.
export const params = { sigma: 300, samples: 15, spike: 0.02, spikeMean: 4000, estimator: "median" };

// Number of correct leading digits that the firmware actually compares (0 if the length is wrong).
export function evaluate(pin) {
  if (pin.length !== PIN_LEN) return { ok: false, k: 0, lenOk: false };
  let k = 0;
  for (let i = 0; i < PIN_LEN; i++) { if (pin[i] !== SECRET[i]) break; k++; }
  return { ok: k === PIN_LEN, k, lenOk: true };
}
export const prefix = pin => evaluate(pin).k;

export function gauss() {
  let u = 0, v = 0;
  while (!u) u = Math.random();
  while (!v) v = Math.random();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

export const firmwareUs = (mode, k) => mode === "learning" ? LEAK_US * k : RESP_US;
export const meanUs = (mode, k) => BASE_US + firmwareUs(mode, k);
// What the firmware's own "RESULT <OK|NO> <us>" line reports: micros() around checkPin only,
// measured before the hardened busy-wait. Sub-microsecond compare time prints as 0.
export const resultLineUs = (mode, k) => mode === "learning" ? LEAK_US * k : 0;

// One simulated response time in µs for a correct-prefix length k.
export function sample(mode, k, p = params) {
  let t = meanUs(mode, k) + gauss() * p.sigma;
  if (Math.random() < p.spike) t += -Math.log(1 - Math.random()) * p.spikeMean;   // OS / USB scheduling delay
  return Math.max(300, t);
}

export function estimate(xs, how) {
  const s = xs.slice().sort((a, b) => a - b);
  if (how === "mean") return s.reduce((a, b) => a + b, 0) / s.length;
  if (how === "median") { const m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; }
  const h = s.slice(0, Math.max(1, s.length >> 1));              // trimmed: mean of the fastest half
  return h.reduce((a, b) => a + b, 0) / h.length;
}
import { tr } from "./i18n.js";
export const ESTIMATORS = { median: tr("Median (what attack.py uses)"), trim: tr("Mean of the fastest half"), mean: tr("Plain mean") };

// Monte Carlo: probability that one attack position picks the right digit.
// Nine wrong candidates have prefix k, the right one has k+1 (k = 0 is representative:
// the step between neighbours is the same for every position on the learning firmware).
export function successRate(mode, how, p = params, trials = 300) {
  let ok = 0;
  for (let t = 0; t < trials; t++) {
    const right = Math.floor(Math.random() * 10);
    let best = -1, bestV = -Infinity;
    for (let d = 0; d < 10; d++) {
      const k = d === right ? 1 : 0;
      const xs = new Array(p.samples);
      for (let i = 0; i < p.samples; i++) xs[i] = sample(mode, k, p);
      const v = estimate(xs, how);
      if (v > bestV) { bestV = v; best = d; }
    }
    if (best === right) ok++;
  }
  return ok / trials;
}

// One full simulated attack without animation (for the "repeat" button and for tests).
export function attackOnce(mode, p = params) {
  let guess = "";
  for (let pos = 0; pos < PIN_LEN; pos++) {
    let best = 0, bestV = -Infinity;
    for (let d = 0; d < 10; d++) {
      const k = evaluate((guess + d).padEnd(PIN_LEN, "0")).k;
      const xs = Array.from({ length: p.samples }, () => sample(mode, k, p));
      const v = estimate(xs, p.estimator);
      if (v > bestV) { bestV = v; best = d; }
    }
    guess += best;
  }
  return guess;
}

// Samples per candidate needed to separate two candidates whose mean differs by d with noise sigma
// (difference of means > 3 standard errors): N = 18 (sigma / d)^2.
export const samplesNeeded = (sigmaNs, dNs) => Math.max(1, Math.ceil(18 * (sigmaNs / dNs) ** 2));
