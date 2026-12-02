// Lid + SG90 servo + 5 V rail: a small rigid-body model for the viewer.
// Pure functions and plain objects, no DOM, no three.js. SI units inside (m, kg, s, rad, N·m, A, V);
// the page converts to mm / degrees / mA for display.
//
// Everything here is SIMULATED. Numbers marked [e] are estimates, not measurements:
//  - SG90: 1.8 kg·cm stall torque at 4.8 V and 0.1 s per 60° are the usual datasheet figures;
//    stall current, gear friction and reflected motor inertia are estimates.
//  - Lid: geometry from krabicka_kolega.scad (175 x 105 x 3 mm plate, hinge axis behind the back wall),
//    mass from the plate volume and the PLA density with a fill factor [e].
//  - Supply: one lumped resistance for USB cable, connectors and the board input path [e],
//    a fixed regulator dropout [e] and the ESP32 brown-out threshold [e]. Illustrative only.

export const G = 9.81;
export const D2R = Math.PI / 180, R2D = 180 / Math.PI;

export const SG90 = {
  stall: 1.8 * G / 100,   // 1.8 kg·cm at 4.8 V -> 0.177 N·m (datasheet figure)
  vRated: 4.8,            // V, voltage the datasheet figures refer to
  w0: 60 * D2R / 0.1,     // no-load speed, 0.1 s per 60° -> 10.5 rad/s (datasheet figure)
  band: 8 * D2R,          // [e] P band: full drive beyond 8° of error, proportional inside
  dead: 0.6 * D2R,        // [e] dead band of the servo electronics
  Jm: 1.5e-4,             // [e] motor + gears reflected to the output shaft, kg·m²
  fric: 0.008,            // [e] gear-train Coulomb friction at the output, N·m
  iStall: 0.65,           // [e] stall current at 4.8 V, A (published values range 0.55-0.75 A)
  iIdle: 0.008,           // [e] electronics, A
};

// Lid geometry, mm (Z up, origin at the outer front-left-bottom corner of the box).
export function lidGeometry(dims, axis) {
  const [L, W, H] = dims, T = 3;                       // LID_T = 3 in the enclosure file
  const vol = (L * W * T + 2 * (L + W) * 1.6 * 3 + 2500) / 1000;   // plate + lip + hinge knuckles/ear [e], cm³
  const com = [L / 2, W / 2, H + T / 2];               // plate centre; the lip and tab shift it < 2 mm
  return {
    L, W, T, vol,
    massSolid: vol * 1.24 / 1000,                      // PLA 1.24 g/cm³, kg
    dy: (com[1] - axis[1]) / 1000,                     // COM relative to the hinge axis, m (closed lid)
    dz: (com[2] - axis[2]) / 1000,
    gyr2: ((W * W + T * T) / 12) / 1e6,                // plate about its own centre, m²
    reach: (axis[1] - 0) / 1000,                       // axis to the front edge, m
  };
}

export function createSim(geo) {
  return {
    geo,
    mass: geo.massSolid * 0.9,  // [e] 3 mm parts are mostly shells: about 90 % of solid
    th: 0, w: 0,               // lid angle (0 closed, + opening) and angular speed
    target: 0,                 // servo command, rad
    powered: true,             // false while the ESP32 is in reset: no pulses, servo limp
    hand: { on: false, th: 0, k: 1.2, c: 0.05, max: 1.5 },   // virtual hand spring [e]
    handTorque: 0,             // torque from the "push" slider, N·m
    thMax: 120 * D2R,          // lid hits the servo mount at about 120°
    supply: { vUsb: 5.0, R: 0.6, separate: false, drop: 1.1, bod: 2.43, iEsp: 0.07 },
    // outputs of the last step
    out: { tm: 0, tg: 0, th: 0, tc: 0, iServo: 0, v5: 5, v3: 3.3, vServo: 5, sat: false, contact: false },
  };
}

export function inertia(s) {
  const g = s.geo;
  return s.mass * (g.gyr2 + g.dy * g.dy + g.dz * g.dz) + SG90.Jm;
}

// Gravity torque in the opening direction, N·m (negative = pulls the lid closed).
export function gravityTorque(s, th) {
  const g = s.geo;
  return s.mass * G * (g.dy * Math.cos(th) + g.dz * Math.sin(th));
}

const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

// One integration step (semi-implicit Euler). dt in seconds, keep it <= 0.5 ms (rim contact is stiff).
export function step(s, dt) {
  const o = s.out, sup = s.supply;
  // supply first (uses the servo current of the previous step)
  const iLed = 0.006;
  const iUsb = sup.iEsp + iLed + (sup.separate ? 0 : o.iServo);
  // the bulk capacitance on the 5 V net smooths the rail: first-order lag, tau = 1 ms [e]
  o.v5 += (sup.vUsb - sup.R * iUsb - o.v5) * Math.min(1, dt / 0.001);
  o.v3 = Math.min(3.3, o.v5 - sup.drop);
  o.vServo = sup.separate ? 5.0 : o.v5;
  const kv = Math.max(0, o.vServo / SG90.vRated);
  const stall = SG90.stall * kv, w0 = SG90.w0 * kv;

  // servo: P-type position control, linear DC motor torque-speed line, torque limit = stall
  let tm = 0;
  if (s.powered && stall > 0) {
    const e = s.target - s.th;
    const u = Math.abs(e) < SG90.dead ? 0 : clamp(e / SG90.band, -1, 1);
    tm = clamp(stall * (u - s.w / w0), -stall, stall);
  }
  const tg = gravityTorque(s, s.th);
  let th = s.handTorque;
  if (s.hand.on) th += clamp(s.hand.k * (s.hand.th - s.th) - s.hand.c * s.w, -s.hand.max, s.hand.max);
  // rim (closed) and servo mount (open) as stiff spring-dampers, push only
  let tc = 0;
  if (s.th < 0) tc = Math.max(0, -20 * s.th - 0.06 * s.w);
  else if (s.th > s.thMax) tc = Math.min(0, -20 * (s.th - s.thMax) - 0.06 * s.w);
  let net = tm + tg + th + tc - 0.0004 * s.w;
  // gear friction (Coulomb with stiction)
  const f = SG90.fric;
  if (Math.abs(s.w) > 1e-3) net -= Math.sign(s.w) * f;
  else if (Math.abs(net) <= f) { net = 0; s.w = 0; }
  else net -= Math.sign(net) * f;

  s.w += net / inertia(s) * dt;
  s.th += s.w * dt;

  o.tm = tm; o.tg = tg; o.th = th; o.tc = tc; o.contact = tc !== 0;
  o.sat = s.powered && stall > 0 && Math.abs(tm) >= stall * 0.98;
  o.stall = stall;
  o.iServo = s.powered ? SG90.iIdle + SG90.iStall * kv * Math.abs(tm) / Math.max(stall, 1e-9) : 0;
}
