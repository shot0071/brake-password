// Language support for the viewer. English is the source language, Slovak is the second one.
// tr("English text", { name: value }) returns the Slovak text when the language is Slovak.
// applyStatic() translates the text that is written in index.html. The language is kept in
// localStorage (optional) and can be forced with ?lang=sk or ?lang=en. Changing it reloads the page.
import { SK } from "./i18n-sk.js";

const KEY = "hacklock.lang";
const fromUrl = new URLSearchParams(location.search).get("lang");
let stored = null;
try { stored = localStorage.getItem(KEY); } catch (e) { /* storage is optional */ }
if (fromUrl === "sk" || fromUrl === "en") { stored = fromUrl; try { localStorage.setItem(KEY, fromUrl); } catch (e) { /* ignore */ } }

export const lang = stored === "sk" ? "sk" : "en";
export const hasPref = stored === "sk" || stored === "en";
export const sk = lang === "sk";

export function setLang(l) {
  try { localStorage.setItem(KEY, l); } catch (e) { /* ignore */ }
  const u = new URL(location.href); u.searchParams.delete("lang");
  if (u.toString() !== location.href) location.replace(u.toString()); else location.reload();
}

export function tr(en, vars) {
  let s = sk && SK[en] !== undefined ? SK[en] : en;
  if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
  return s;
}

// plain words for the labels, so nobody has to guess what SIM or EST means
const TAGS = {
  en: { sim: "simulated", est: "estimate", meas: "measured", asm: "assumed" },
  sk: { sim: "simulácia", est: "odhad", meas: "namerané", asm: "predpoklad" },
};
export const tagWord = cls => TAGS[lang][cls] || cls;
export const tagHtml = cls => `<span class="tag ${cls}">${tagWord(cls)}</span>`;
export const fmtNum = (x, d = 2) => (sk ? x.toFixed(d).replace(".", ",") : x.toFixed(d));

const INLINE = new Set(["CODE", "B", "I", "SPAN", "A", "SMALL", "EM", "KBD", "STRONG", "BR", "SUB", "SUP", "OUTPUT"]);
const norm = s => s.replace(/\s+/g, " ").trim();
const isLeaf = e => [...e.children].every(k => INLINE.has(k.tagName));

function translateTextNodes(e) {
  for (const n of [...e.childNodes]) {
    if (n.nodeType !== 3) continue;
    const t = norm(n.nodeValue);
    if (t && SK[t] !== undefined) n.nodeValue = n.nodeValue.replace(t, SK[t]);
  }
}

export function applyStatic(root = document.body) {
  if (sk) {
    for (const e of root.querySelectorAll("*")) {
      if (e.closest("#v-talk") || e.closest("svg") || ["SCRIPT", "STYLE", "PRE", "CANVAS"].includes(e.tagName)) continue;
      if (!e.isConnected || !isLeaf(e)) continue;
      const key = norm(e.innerHTML);
      if (SK[key] !== undefined) e.innerHTML = SK[key];
      else translateTextNodes(e);
    }
    // containers such as a label that holds a checkbox: only their own text nodes
    for (const e of root.querySelectorAll("label, button, summary, h1, h2, h3, h4, p, span, div, li")) {
      if (e.closest("#v-talk") || e.closest("svg") || isLeaf(e)) continue;
      translateTextNodes(e);
    }
    for (const e of root.querySelectorAll("[title],[aria-label],[placeholder],[alt]")) {
      if (e.closest("#v-talk")) continue;
      for (const a of ["title", "aria-label", "placeholder", "alt"]) {
        const v = e.getAttribute(a);
        if (v && SK[norm(v)] !== undefined) e.setAttribute(a, SK[norm(v)]);
      }
    }
    document.documentElement.lang = "sk";
    const d = document.querySelector('meta[name="description"]');
    if (d && SK[d.content] !== undefined) d.content = SK[d.content];
    if (SK["HackLock 3D"] !== undefined) document.title = SK["HackLock 3D"];
  }
  for (const t of root.querySelectorAll(".tag")) {
    const c = ["sim", "est", "meas", "asm"].find(k => t.classList.contains(k));
    if (c) t.textContent = tagWord(c);
  }
}
