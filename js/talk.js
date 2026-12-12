// HackLock talk: a slide deck inside the viewer (#/talk/<slide>.<step>).
// Slides and steps, two paths (pitch and full), Slovak and English, keyboard and swipe,
// print to PDF (one slide per page). Full screen is the browser's own (F11).
// Live slides reuse the page's single WebGL host, keypad card and attack charts: they are moved
// into the slide and moved back afterwards, never copied, because app.js finds them by id.
import { MEASURED } from "./measured.js";
import { lang as pageLang, hasPref, setLang } from "./i18n.js";
import { TALK, SLIDES, INCIDENTS, SOURCES, TEAM } from "./talk-content.js";

const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const mq = matchMedia("(prefers-reduced-motion: reduce)");
const reduced = () => mq.matches;
const STORE = "hacklock.talk.v1";

let api = null, active = false, lang = hasPref ? pageLang : "sk", path = "full", cur = 0, step = 0, built = "";
let tick = 0;
const view = () => $("v-talk"), deck = () => $("talkDeck");

/* ---------- preferences (localStorage is optional) ---------- */
function loadPrefs() {
  try { const p = JSON.parse(localStorage.getItem(STORE) || "{}"); if (p.path === "pitch" || p.path === "full") path = p.path; } catch (e) { /* private mode */ }
}
function savePrefs() { try { localStorage.setItem(STORE, JSON.stringify({ path })); } catch (e) { /* ignore */ } }
const L = () => TALK[lang];

/* ---------- paths ---------- */
const order = () => SLIDES.map((s, i) => i).filter(i => path === "full" || SLIDES[i].pitch);

/* ---------- moving shared DOM in and out of slides ---------- */
const borrowed = [];
function borrow(el, target) {
  if (!el || !target) return;
  if (!borrowed.some(b => b.el === el)) {
    const ph = document.createComment("talk-home"); el.parentNode.insertBefore(ph, el);
    borrowed.push({ el, ph });
  }
  target.appendChild(el);
}
function restoreAll() {
  while (borrowed.length) { const { el, ph } = borrowed.pop(); ph.parentNode.insertBefore(el, ph); ph.remove(); }
}

/* ---------- small drawing helpers ---------- */
const BYTES = { "0": "00110000", "1": "00110001", "3": "00110011", "5": "00110101", "7": "00110111", "9": "00111001" };
const hex = c => "0x" + c.charCodeAt(0).toString(16).toUpperCase();
const bitsHTML = (b, diff) => `<span class="bits">${[...b].map((x, i) => `<i class="${x === "1" ? "one" : ""}${diff && diff[i] === "1" ? " diff" : ""}"></i>`).join("")}</span>`;
const tag = k => `<span class="ttag ${k}">${esc(L().ui[k])}</span>`;
function padlock(x, y, s, cls = "") {   // our own padlock outline, same shape language as the logo
  return `<g class="padlock ${cls}" transform="translate(${x} ${y}) scale(${s})"><path d="M14 30 V20 a16 16 0 0 1 32 0 V30" fill="none" stroke-width="5"/><rect x="6" y="30" width="48" height="38" rx="6"/></g>`;
}
const median = xs => { const s = xs.slice().sort((a, b) => a - b), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const fmtMs = (us, d = 2) => (us / 1000).toFixed(d).replace(".", lang === "sk" ? "," : ".") + " ms";

/* ======================================================================
   slide builders: html(lang text) and step(el, s, animate)
   ====================================================================== */
const B = {};

B.title = {
  html(t) {
    return `<div class="tin">
        <img class="tlogo" src="img/hacklock-icon.png" alt="" width="128" height="128">
        <h2 class="tt big">${t.title}</h2>
        <p class="tsub">${t.line}</p>
        ${t.teaser ? `<p class="tteaser">${t.teaser}</p>` : ""}
        <p class="tcourse">${t.course}</p>
        <ul class="tteam">${TEAM.map(([n, id], i) => `<li><b>${n}</b><span class="mono">${id}</span><span>${t.roles[i]}</span></li>`).join("")}</ul>
      </div>`;
  },
};

/* business slides: who it is for, why, how it reaches classrooms (our own line icons) */
const ICON = {
  school: `<path d="M8 54V28l24-14 24 14v26"/><path d="M4 54h56"/><path d="M26 54V40h12v14"/><path d="M32 14V4l10 4-10 4"/><rect x="14" y="32" width="7" height="7"/><rect x="43" y="32" width="7" height="7"/>`,
  uni: `<path d="M4 24l28-12 28 12-28 12z"/><path d="M16 30v14c0 5 8 9 16 9s16-4 16-9V30"/><path d="M58 25v18"/><circle cx="58" cy="46" r="2.5"/>`,
  self: `<circle cx="32" cy="15" r="8"/><path d="M14 44c2-11 9-17 18-17s16 6 18 17"/><rect x="18" y="38" width="28" height="16" rx="2"/><path d="M12 56h40"/>`,
  biz: `<rect x="6" y="20" width="52" height="34" rx="4"/><path d="M24 20v-6a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v6"/><path d="M6 34h52"/><path d="M28 34v5h8v-5"/>`,
  code: `<path d="M22 18L8 32l14 14"/><path d="M42 18l14 14-14 14"/><path d="M36 12l-8 40"/>`,
  box: `<path d="M8 20l24-12 24 12v26L32 58 8 46z"/><path d="M8 20l24 12 24-12"/><path d="M32 32v26"/><path d="M20 14l24 12"/>`,
  people: `<circle cx="20" cy="18" r="7"/><circle cx="44" cy="18" r="7"/><path d="M6 50c1-10 7-16 14-16s13 6 14 16"/><path d="M30 50c1-10 7-16 14-16s13 6 14 16"/>`,
};
const icon = k => `<svg class="bicon" viewBox="0 0 64 64" aria-hidden="true">${ICON[k]}</svg>`;

B.audience = {
  html(t) {
    return `<h2 class="tt">${t.title}</h2>
      <p class="blead">${t.lead}</p>
      <div class="segs">${t.segs.map(([k, h, p, tag], i) => `<div class="seg" data-from="${i}">${icon(k)}<b>${h}</b><p>${p}</p><span class="btag">${tag}</span></div>`).join("")}</div>`;
  },
};

B.value = {
  html(t) {
    return `<h2 class="tt">${t.title}</h2>
      <div class="vcols">
        <div class="vcol now"><p class="lk">${t.nowK}</p><ul>${t.now.map(x => `<li>${x}</li>`).join("")}</ul></div>
        <div class="vcol new" data-from="1"><p class="lk">${t.newK}</p><ul>${t.new.map(x => `<li>${x}</li>`).join("")}</ul></div>
      </div>
      <div class="lesson" data-from="2"><p class="lk">${t.lessonK}</p>
        <ol>${t.lesson.map(([h, m]) => `<li><b>${h}</b><span class="mono">${m}</span></li>`).join("")}</ol></div>`;
  },
};

B.model = {
  html(t) {
    return `<h2 class="tt">${t.title}</h2>
      <div class="tiers">${t.tiers.map(([k, h, price, p], i) => `<div class="tier" data-from="${i}">${icon(k)}<b>${h}</b><span class="price">${price}</span><p>${p}</p></div>`).join("")}</div>
      <div class="bnext" data-from="3"><p class="lk">${t.nextK}</p><ul>${t.next.map(x => `<li>${x}</li>`).join("")}</ul></div>`;
  },
};

B.agenda = {
  html(t) {
    return `<h2 class="tt">${t.title}</h2>
      <ol class="agenda">${t.parts.map(([h, p]) => `<li><b>${h}</b><span>${p}</span></li>`).join("")}</ol>`;
  },
};

B.hook = {
  html(t) {
    const a = MEASURED.vulnerable[0], b = MEASURED.vulnerable[1], ma = median(a), mb = median(b), max = 5000;
    const row = (pin, us, cls) => `<div class="hrow ${cls}"><svg viewBox="0 0 60 72" class="hlock" aria-hidden="true">${padlock(0, 0, 1)}</svg>
      <b class="mono">${pin}</b><span class="no">NIE</span>
      <span class="hbar" data-from="1"><i style="--w:${(us / max).toFixed(3)}"></i></span><span class="hval mono" data-from="1">${fmtMs(us)}</span></div>`;
    return `<h2 class="tt">${t.title}</h2>
      <div class="hrows">${row(t.a, ma, "a")}${row(t.b, mb, "b")}</div>
      <p class="cap" data-cap></p>
      <p class="hsrc" data-from="1">${t.src}</p>`;
  },
  step(el, s) { el.querySelectorAll(".no").forEach(n => { n.textContent = lang === "sk" ? "NIE" : "NO"; }); },
};

B.zoom = {
  // one scene, four camera positions (SVG viewBox). Coordinates in a 1600 x 900 frame.
  views: [[0, 0, 1600, 900], [480, 170, 940, 528.75], [800, 320, 300, 168.75], [846, 368, 210, 118.125]],
  html(t) {
    let keys = "";
    const K = [["1", "2", "3", "A"], ["4", "5", "6", "B"], ["7", "8", "9", "C"], ["*", "0", "#", "D"]];
    K.forEach((r, ri) => r.forEach((k, ci) => {
      const x = 130 + ci * 72, y = 230 + ri * 82, hot = "1379#".includes(k);
      keys += `<rect x="${x}" y="${y}" width="60" height="70" rx="8" class="zk${hot ? " hot" : ""}"/><text x="${x + 30}" y="${y + 47}" class="zkt">${k}</text>`;
    }));
    let wires = "";
    for (let i = 0; i < 8; i++) wires += `<path d="M430 ${330 + i * 8} C 500 ${330 + i * 8}, 500 ${300 + i * 12}, 570 ${300 + i * 12}" class="zw"/>`;
    let pins = "";
    for (let i = 0; i < 19; i++) { pins += `<rect x="${600 + i * 38}" y="226" width="14" height="14" class="zp"/><rect x="${600 + i * 38}" y="620" width="14" height="14" class="zp"/>`; }
    let legs = "";
    for (let i = 0; i < 8; i++) { legs += `<rect x="${868 + i * 20}" y="328" width="6" height="12" class="zl"/><rect x="${868 + i * 20}" y="520" width="6" height="12" class="zl"/>`; }
    // memory: four bytes of the secret, 8 bit cells each
    let mem = "";
    "1379".split("").forEach((c, r) => {
      const y = 382 + r * 23;
      mem += `<text x="870" y="${y + 13}" class="zmc">${c}</text><text x="884" y="${y + 13}" class="zmh">${hex(c)}</text>`;
      [...BYTES[c]].forEach((b, i) => { mem += `<rect x="${912 + i * 15}" y="${y}" width="13" height="17" rx="1.5" class="zb${b === "1" ? " one" : ""}"/><text x="${918.5 + i * 15}" y="${y + 12.5}" class="zbt">${b}</text>`; });
    });
    return `<h2 class="tt">${t.title}</h2>
      <svg class="zsvg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <rect x="110" y="210" width="300" height="350" rx="14" class="zkp"/>${keys}
        <text x="260" y="610" class="zlab">${t.lab.kp}</text>
        ${wires}
        <rect x="560" y="220" width="780" height="420" rx="16" class="zboard"/>${pins}
        <text x="960" y="690" class="zlab">${t.lab.board}</text>
        ${legs}
        <rect x="860" y="340" width="180" height="180" rx="10" class="zchip"/>
        <text x="950" y="508" class="zlab sm">${t.lab.chip}</text>
        <rect x="864" y="376" width="172" height="96" rx="4" class="zmem"/>${mem}
        <text x="952" y="477" class="zlab xs">${t.lab.mem}</text>
      </svg>
      <p class="cap big" data-cap></p>`;
  },
  step(el, s, anim) {
    const svg = el.querySelector(".zsvg"), to = this.views[s];
    const from = (svg.getAttribute("viewBox") || "0 0 1600 900").split(" ").map(Number);
    if (!anim || reduced()) { svg.setAttribute("viewBox", to.join(" ")); return; }
    const tA = performance.now(), D = 750;
    const f = now => {
      const k = Math.min(1, (now - tA) / D), e = 1 - Math.pow(1 - k, 4);
      svg.setAttribute("viewBox", from.map((v, i) => (v + (to[i] - v) * e).toFixed(2)).join(" "));
      if (k < 1) requestAnimationFrame(f);
    };
    requestAnimationFrame(f);
  },
};

B.loop = {
  html(t) {
    const sec = "1379", gue = "1359";
    const col = (c, g, i) => {
      const x = [...BYTES[c]].map((b, j) => b === BYTES[g][j] ? "0" : "1").join("");
      return `<div class="bcol" data-col="${i}">
        <div class="bc"><b class="mono">${c}</b><span class="mono hx">${hex(c)}</span>${bitsHTML(BYTES[c])}</div>
        <div class="bc"><b class="mono">${g}</b><span class="mono hx">${hex(g)}</span>${bitsHTML(BYTES[g], x)}</div>
        <div class="bc xr" data-from="${i + 1}" ${i > 2 ? 'data-never="1"' : ""}>${bitsHTML(x, x)}<span class="verd ${x.includes("1") ? "bad" : "good"}">${x.includes("1") ? t.stop : t.same}</span></div>
      </div>`;
    };
    return `<h2 class="tt">${t.title}</h2>
      <div class="loopw">
        <div class="rowlabs"><span>${t.stored}</span><span>${t.guess}</span><span>${t.xor}</span></div>
        <div class="bytes">${[...sec].map((c, i) => col(c, gue[i], i)).join("")}</div>
        <div class="ticks"><span class="tlab">${t.ticks}</span><b class="mono tnum">0</b><span class="tnote">${t.tickNote}</span>
          <div class="tcmp" data-from="4"><span>${t.cmp1}: <b class="mono">41</b></span><span>${t.cmp0}: <b class="mono">27</b></span></div></div>
      </div>
      <p class="cap" data-cap></p>`;
  },
  step(el, s, anim) {
    el.querySelectorAll(".bcol").forEach((c, i) => { c.classList.toggle("now", s >= 1 && s <= 3 && i === s - 1); c.classList.toggle("dead", s >= 3 && i === 3); });
    el.querySelectorAll("[data-never]").forEach(x => x.classList.remove("on"));
    const target = [0, 27, 34, 41, 41][s];
    const n = el.querySelector(".tnum"), from = +n.textContent || 0;
    if (!anim || reduced() || target < from) { n.textContent = target; return; }
    const tA = performance.now(), D = 500, id = ++tick;
    const f = now => { if (id !== tick) return; const k = Math.min(1, (now - tA) / D); n.textContent = Math.round(from + (target - from) * (1 - Math.pow(1 - k, 4))); if (k < 1) requestAnimationFrame(f); };
    requestAnimationFrame(f);
  },
};

B.fix = {
  html(t) {
    const bars = (vals, from, cls) => `<div class="cbars ${cls}" data-from="${from}">${["0000", "1300", "1379"].map((p, i) =>
      `<div class="cb"><span class="mono">${p}</span><span class="track"><i style="--w:${(vals[i] / 60).toFixed(3)}"></i></span><b class="mono">${vals[i]}</b></div>`).join("")}</div>`;
    return `<h2 class="tt">${t.title}</h2>
      <div class="two">
        <div class="side"><h3>${t.weak}</h3><pre class="code">${esc(t.codeWeak)}</pre>
          <p class="cyc" data-from="1">${t.cyc}</p>${bars([27, 41, 48], 1, "var")}<p class="why" data-from="1">${t.weakWhy}</p></div>
        <div class="side"><h3>${t.strong}</h3><pre class="code">${esc(t.codeStrong)}</pre>
          <p class="cyc" data-from="2">${t.cyc}</p>${bars([48, 48, 48], 2, "flat")}<p class="why" data-from="2">${t.strongWhy}</p><p class="why wait" data-from="3">${t.wait}</p></div>
      </div>`;
  },
};


B.timeline = {
  html(t) {
    const marks = INCIDENTS.map((it, i) => `<button class="tm" data-i="${i}" style="left:${8 + i * 84 / (INCIDENTS.length - 1)}%" aria-label="${it.year}, ${esc(t.items[i].t)}"><span class="mono">${it.year}</span></button>`).join("");
    return `<h2 class="tt">${t.title}</h2>
      <div class="tline"><div class="tax"></div>${marks}</div>
      <div class="tcard" aria-live="polite"></div>`;
  },
  step(el, s) {
    const t = L().timeline, it = INCIDENTS[s], tx = t.items[s];
    el.querySelectorAll(".tm").forEach((b, i) => { b.classList.toggle("sel", i === s); b.classList.toggle("seen", i < s); });
    el.querySelector(".tcard").innerHTML = this.card(t, it, tx);
  },
  card(t, it, tx) {
    return `<div class="tch"><b class="mono yr">${it.year}</b><h3>${esc(tx.t)}</h3><span class="rel ${it.rel}">${esc(t.rel[it.rel])}</span></div>
      <dl><dt>${t.rows[0]}</dt><dd>${tx.m}</dd><dt>${t.rows[1]}</dt><dd>${tx.l}</dd><dt>${t.rows[2]}</dt><dd>${tx.c}</dd></dl>
      <p class="srcs">${t.src}: ${it.links.map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${esc(n)}</a>`).join(", ")}</p>`;
  },
  printAll(el) {   // on paper every incident is listed, not only the selected one
    const t = L().timeline;
    el.querySelector(".tcard").innerHTML = `<div class="tall-list">${INCIDENTS.map((it, i) => `<div class="tpi"><b class="mono yr">${it.year}</b> <b>${esc(t.items[i].t)}</b> <span class="rel ${it.rel}">${esc(t.rel[it.rel])}</span><p>${t.items[i].l}</p><p class="srcs">${it.links.map(([n, u]) => `<a href="${u}">${esc(n)}</a>`).join(", ")}</p></div>`).join("")}</div>`;
  },
};

B.family = {
  html(t) {
    return `<h2 class="tt">${t.title}</h2>
      <div class="fam">
        <div class="fcol"><h3>${t.left}</h3><p class="fl mono">HackLock, Xbox 360 (2007), Keyczar (2009), OpenID (2010)</p><p>${t.leftWhy}</p></div>
        <div class="fcol" data-from="1"><h3>${t.right}</h3><p class="fl mono">Meltdown, Spectre (2018), GoFetch (2024)</p><p>${t.rightWhy}</p></div>
      </div>
      <p class="fmid" data-from="2">${t.mid}</p>
      <p class="cap strong" data-from="2">${t.bottom}</p>`;
  },
};

B.lock = {
  html(t) {
    return `<h2 class="tt">${t.title}</h2>
      <div class="split">
        <div class="tslot s3d" data-slot="host"><div class="printonly"><img class="snap" alt=""><p>${L().ui.printNote}</p></div></div>
        <div class="lockside">
          <ul class="plain">${t.items.map(x => `<li>${x}</li>`).join("")}</ul>
          <svg class="laptop" viewBox="0 0 420 200" aria-hidden="true"><rect x="70" y="20" width="220" height="130" rx="8" class="lt"/><rect x="40" y="150" width="280" height="14" rx="4" class="lt"/>
            <path d="M320 150 C 360 150, 360 90, 410 90" class="usb"/><text x="180" y="95" class="ltt">${t.laptop}</text><text x="300" y="190" class="ltt sm">${t.usb}</text></svg>
          <p class="mode tmode"></p>
        </div>
      </div>`;
  },
};

B.live = {
  html(t) {
    return `<h2 class="tt">${t.title}</h2>
      <div class="split live">
        <div class="lcol"><div class="tslot s3d" data-slot="host"><div class="printonly"><img class="snap" alt=""><p>${L().ui.printNote}</p></div></div>
          <ul class="plain hints">${t.hints.map(x => `<li>${x}</li>`).join("")}</ul></div>
        <div class="tslot kslot" data-slot="keypad"></div>
      </div>`;
  },
};

// one row: the digit display, the run button, the mode keys and the current mode
const actRow = () => `<div class="arow"><div class="tslot gslot" data-slot="guess"></div>
  <div class="mrow"><button class="tbtn go" data-run="1">${L().ui.run}</button><button class="tbtn" data-press="A">${L().ui.pressA}</button><button class="tbtn" data-press="B">${L().ui.pressB}</button><span class="mode tmode"></span></div></div>`;
// step 0: the attack on the weak mode. Step 1: the presenter presses B and runs it again.
// Both texts share one place, so the charts do not move between the steps.
B.attack = {
  html(t) {
    return `<h2 class="tt">${t.title}</h2>
      <div class="leads"><p class="lead" data-upto="0">${t.text}</p><p class="lead" data-from="1">${t.harden}</p></div>
      ${actRow()}
      <div class="tslot cslot" data-slot="charts"><p class="printonly">${L().ui.printNote}</p></div>
      <p class="tfoot">${t.amp} ${t.sim}</p>`;
  },
};

B.measured = {
  html(t) {
    const v = [0, 1, 2, 3].map(k => median(MEASURED.vulnerable[k])), h = [0, 1, 2, 3].map(k => median(MEASURED.hardened[k]));
    const fmt = us => Math.round(us).toLocaleString(lang === "sk" ? "sk-SK" : "en-GB").replace(/,/g, " ");
    const max = 12000, H = 300;
    let bars = "";
    v.forEach((x, k) => {
      const gx = 40 + k * 150;
      bars += `<rect x="${gx}" y="${H - x / max * H}" width="52" height="${x / max * H}" class="bw"/><rect x="${gx + 60}" y="${H - h[k] / max * H}" width="52" height="${h[k] / max * H}" class="bh"/><text x="${gx + 56}" y="${H + 34}" class="axt">${k}</text>`;
    });
    return `<h2 class="tt">${t.title}</h2>
      <div class="two meas">
        <div><table class="mt"><thead><tr>${t.cols.map(c => `<th>${c}</th>`).join("")}</tr></thead><tbody>${v.map((x, k) => `<tr><td>${k}</td><td class="mono">${fmt(x)}</td><td class="mono">${fmt(h[k])}</td></tr>`).join("")}</tbody></table>
          <p class="tfoot">${t.unit}</p><p class="tfoot">${t.note}</p></div>
        <div><svg class="msvg" viewBox="0 0 640 ${H + 50}" aria-hidden="true"><line x1="30" y1="${H}" x2="630" y2="${H}" class="ax"/>${bars}</svg>
          <p class="legend2"><i class="kw"></i>${t.cols[1]} <i class="kh"></i>${t.cols[2]}</p></div>
      </div>
      <div class="show" data-from="1"><p>${t.show}</p><pre class="code">cd tools/show
python server.py --target serial:COM3:115200 --port 8001</pre></div>`;
  },
};

B.limits = {
  html(t) {
    return `<h2 class="tt">${t.title}</h2>
      <div class="lims">
        <div class="lim big"><p class="lk">${t.bruteK}</p><p class="lnum mono">10 000 × 10,8 ms ≈ 2 min</p><p>${t.brute}</p></div>
        <div class="lim" data-from="1"><p class="lk">${t.ampK}</p><p>${t.amp}</p></div>
        <div class="lim" data-from="2"><p class="lk">${t.keysK}</p><p>${t.keys}</p></div>
      </div>`;
  },
  fix(el) { if (lang === "en") el.querySelector(".lnum").textContent = "10 000 × 10.8 ms ≈ 2 min"; },
};

B.team = {
  html(t) {
    return `<h2 class="tt">${t.title}</h2>
      <div class="teamw">
        <ul class="people">${t.people.map(([n, r]) => `<li><b>${n}</b><span>${r}</span></li>`).join("")}</ul>
        <div class="biz" data-from="1"><p class="lk">${t.bizK}</p><p>${t.biz}</p><p class="scope">${t.scope}</p></div>
      </div>`;
  },
};

B.sources = {
  html(t) {
    return `<h2 class="tt">${t.title}</h2><p class="lead">${t.text}</p>
      <ol class="srcl">${SOURCES.map(([n, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${esc(n)}</a><span class="mono url">${esc(u.replace(/^https?:\/\//, ""))}</span></li>`).join("")}</ol>`;
  },
};

/* ======================================================================
   build, render, navigate
   ====================================================================== */
// slides whose content block is centred in the space under the title (the rest fill it or pin their parts)
const BALANCED = new Set(["audience", "value", "model", "agenda", "hook", "loop", "fix", "family", "attack", "measured", "limits", "team", "sources"]);
function build() {
  restoreAll();
  const d = deck(), t = L();
  d.innerHTML = SLIDES.map((s, i) => `<section class="tslide k-${s.key}${BALANCED.has(s.key) ? " bal" : ""}" data-i="${i}" data-key="${s.key}" aria-roledescription="slide" aria-label="${t.ui.slide} ${i + 1}">${B[s.key].html(t[s.key])}</section>`).join("");
  d.querySelectorAll(".tslide").forEach(el => { const b = B[el.dataset.key]; if (b.fix) b.fix(el); });
  // toolbar text
  $("tkLang").textContent = t.ui.lang; $("tkLang").title = t.ui.langTitle;
  $("tkPath").textContent = path === "pitch" ? t.ui.pathPitch : t.ui.pathFull; $("tkPath").title = t.ui.pathTitle;
  $("tkExit").textContent = t.ui.exit;
  $("tkPrev").setAttribute("aria-label", t.ui.prev); $("tkNext").setAttribute("aria-label", t.ui.next);
  document.documentElement.lang = active ? lang : "en";
  built = lang;
}

function applyStep(el, s, anim) {
  const key = el.dataset.key, b = B[key], t = L()[key];
  el.dataset.step = s;
  el.querySelectorAll("[data-from]").forEach(x => x.classList.toggle("on", s >= +x.dataset.from && !x.dataset.never));
  el.querySelectorAll("[data-upto]").forEach(x => x.classList.toggle("off", s > +x.dataset.upto));
  const cap = el.querySelector("[data-cap]");
  if (cap && t.caps) cap.innerHTML = t.caps[s] || "";
  if (b.step) b.step(el, s, anim);
}

function mountLive(el) {
  const slot = n => el.querySelector(`[data-slot="${n}"]`);
  if (slot("host")) borrow(api.host, slot("host"));
  if (slot("keypad")) borrow(api.keypadCard(), slot("keypad"));
  if (slot("charts")) borrow($("charts"), slot("charts"));
  if (slot("guess")) { borrow($("guess"), slot("guess")); borrow($("verdict"), slot("guess")); }
  const m = api.getMode();
  el.querySelectorAll(".tmode").forEach(x => { x.textContent = m === "learning" ? L().ui.modeL : L().ui.modeH; });
  api.invalidate();
}

function render(anim) {
  if (built !== lang) build();
  const d = deck(), el = d.children[cur];
  const prev = d.querySelector(".tslide.cur");
  if (prev !== el) { restoreAll(); if (prev) prev.classList.remove("cur"); el.classList.add("cur"); mountLive(el); anim = false; }
  applyStep(el, step, anim);
  // progress and counter
  const o = order(), pos = Math.max(0, o.indexOf(cur));
  const frac = (pos + (step + 1) / SLIDES[cur].steps) / o.length;
  $("tkBar").style.transform = `scaleX(${Math.min(1, frac).toFixed(4)})`;
  $("tkPos").textContent = o.includes(cur) ? `${pos + 1} / ${o.length}` : L().ui.outside;
  d.querySelectorAll(".tslide").forEach((s, i) => s.classList.toggle("inpath", o.includes(i)));
  fit();
}
// A slide that is taller than the screen (phones, or a very small window) has to scroll, so it becomes
// focusable for the keyboard. All other slides stay out of the tab order and never show a focus ring.
function scrollFocus() {
  const el = deck().querySelector(".tslide.cur"); if (!el) return;
  const over = el.scrollHeight > el.clientHeight + 2;
  if (over) el.setAttribute("tabindex", "0"); else { el.removeAttribute("tabindex"); if (document.activeElement === el) view().focus({ preventScroll: true }); }
}

function setHash(push) {
  const h = `#/talk/${cur + 1}.${step}`;
  if (location.hash === h) return;
  if (push) location.hash = h; else history.replaceState(null, "", h);
}
function go(i, s, anim = true, push = true) {
  cur = Math.max(0, Math.min(SLIDES.length - 1, i)); step = Math.max(0, Math.min(SLIDES[cur].steps - 1, s));
  render(anim); setHash(push);
}
function next() {
  if (step < SLIDES[cur].steps - 1) { step++; render(true); setHash(false); return; }
  const o = order(), p = o.indexOf(cur), n = p < 0 ? o.find(i => i > cur) : o[p + 1];
  if (n !== undefined) go(n, 0);
}
function prev() {
  if (step > 0) { step--; render(true); setHash(false); return; }
  const o = order(), p = o.indexOf(cur), n = p < 0 ? [...o].reverse().find(i => i < cur) : o[p - 1];
  if (n !== undefined) go(n, SLIDES[n].steps - 1);
}

/* ---------- scaling: one design frame of 1600 x 900 units ---------- */
function fit() {
  const v = view(); if (!v || !active) return;
  const w = window.innerWidth, h = window.innerHeight;
  const tall = w < 760 || w / h < 1.05;
  const k = tall ? w / 760 : Math.min(w / 1600, h / 900);
  v.classList.toggle("tall", tall);
  v.style.setProperty("--u", k + "px"); v.style.setProperty("--k", k);
  scrollFocus();
  api.invalidate();
}

/* ======================================================================
   public API used by app.js
   ====================================================================== */
export function initTalk(a) {
  api = a; loadPrefs();
  api.onMode(() => { if (active) mountModeText(); });
  const v = view();
  v.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.id === "tkNext") next(); else if (b.id === "tkPrev") prev();
    else if (b.id === "tkLang") { setLang(lang === "sk" ? "en" : "sk"); }
    else if (b.id === "tkPath") togglePath();
    else if (b.id === "tkExit") location.hash = "#/bench";
    else if (b.dataset.run) { api.attack(); }
    else if (b.dataset.press) { api.press(b.dataset.press); mountModeText(); }
    else if (b.classList.contains("tm")) { step = +b.dataset.i; render(true); setHash(false); }
  });
  document.addEventListener("keydown", e => {
    if (!active || e.ctrlKey || e.metaKey || e.altKey) return;
    const t = e.target;
    if (t.matches("input,select,textarea")) return;
    const onBtn = t.matches("button,a,summary");
    const k = e.key;
    // a slide that is taller than the window scrolls itself while it has focus. Left and Right still change slides.
    const scroller = t.classList && t.classList.contains("tslide") && t.scrollHeight > t.clientHeight + 2;
    if (scroller && [" ", "PageDown", "PageUp", "ArrowDown", "ArrowUp"].includes(k)) return;
    if (k === "ArrowRight" || k === "PageDown" || (k === " " && !onBtn)) { next(); e.preventDefault(); }
    else if (k === "ArrowLeft" || k === "PageUp") { prev(); e.preventDefault(); }
    else if (k === "Home") { go(order()[0], 0); e.preventDefault(); }
    else if (k === "End") { const o = order(); go(o[o.length - 1], 0); e.preventDefault(); }
    else if (k === "p" || k === "P") { togglePath(); e.preventDefault(); }
  });
  // swipe on touch screens (not inside the 3D view or the keypad)
  let sx = 0, sy = 0, ok = false;
  v.addEventListener("touchstart", e => { const p = e.touches[0]; sx = p.clientX; sy = p.clientY; ok = !e.target.closest(".tslot,.tbar"); }, { passive: true });
  v.addEventListener("touchend", e => {
    if (!ok) return; const p = e.changedTouches[0], dx = p.clientX - sx, dy = p.clientY - sy;
    if (Math.abs(dx) > 60 && Math.abs(dy) < 50) { if (dx < 0) next(); else prev(); }
  }, { passive: true });
  window.addEventListener("resize", fit);
  window.addEventListener("beforeprint", beforePrint);
  window.addEventListener("afterprint", afterPrint);
  mq.addEventListener("change", () => render(false));
}
function mountModeText() {
  const el = deck().querySelector(".tslide.cur"); if (!el) return;
  const m = api.getMode();
  el.querySelectorAll(".tmode").forEach(x => { x.textContent = m === "learning" ? L().ui.modeL : L().ui.modeH; });
}
function togglePath() {
  path = path === "pitch" ? "full" : "pitch"; savePrefs();
  $("tkPath").textContent = path === "pitch" ? L().ui.pathPitch : L().ui.pathFull;
  if (path === "pitch" && !SLIDES[cur].pitch) { const n = order().find(i => i > cur); go(n !== undefined ? n : order()[order().length - 1], 0); } else render(false);
}

// "#/talk/<slide>.<step>" (slide counted from 1 in the full order)
export function enterTalk(arg) {
  const first = !active;
  if (first) { active = true; document.body.classList.add("talking"); document.documentElement.lang = lang; api.setLiveLang(lang); }
  if (built !== lang) build();
  const m = /^(\d+)(?:\.(\d+))?/.exec(arg || "");
  let i = m ? +m[1] - 1 : order()[0], s = m && m[2] ? +m[2] : 0;
  if (!(i >= 0 && i < SLIDES.length)) i = order()[0];
  s = Math.max(0, Math.min(SLIDES[i].steps - 1, s));
  if (!first && i === cur && s === step) return;
  const anim = !first && i === cur;
  cur = i; step = s;
  render(anim);
  if (!m) setHash(false);
  if (first) view().focus({ preventScroll: true });
}
export function leaveTalk() {
  if (!active) return;
  active = false; restoreAll(); api.setLiveLang("en");
  const c = deck().querySelector(".tslide.cur"); if (c) c.classList.remove("cur");
  document.body.classList.remove("talking"); document.documentElement.lang = "en";
}
// keypad typing is allowed only while the keypad card sits in the current slide
export function talkKeysActive() {
  if (!active) return false;
  const el = deck().querySelector(".tslide.cur");
  return !!(el && el.contains(api.keypadCard()));
}

/* ---------- print: every slide of the current path, last step, one per page ---------- */
let printing = false;
function beforePrint() {
  if (!active) return;
  printing = true;
  const snap = api.snapshot();
  restoreAll();
  deck().querySelectorAll(".tslide").forEach(el => {
    const n = SLIDES[+el.dataset.i].steps - 1;
    el.querySelectorAll("img.snap").forEach(img => { if (snap) img.src = snap; });
    applyStep(el, n, false);
    if (el.dataset.key === "timeline") B.timeline.printAll(el);
  });
  view().classList.add("printing");
}
function afterPrint() {
  if (!printing) return;
  printing = false; view().classList.remove("printing");
  const c = deck().querySelector(".tslide.cur"); if (c) c.classList.remove("cur");
  render(false);
}
