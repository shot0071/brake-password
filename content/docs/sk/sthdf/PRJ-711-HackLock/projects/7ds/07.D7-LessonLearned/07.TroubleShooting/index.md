---
# 🧩 Versioning – systém dopĺňa automaticky
fm_version: "1.0.1"

# Dátum buildu – generuje skript
fm_build: "2026-10-26T08:23:37.329075+00:00"

# Poznámka k verzii – voliteľné
fm_version_comment: ""


# 🆔 IDENTITY --------------------------------------------------------

# ID generuje CLI / skript

# Unikátne UUID – generuje skript
guid: "ff45b0a1-bca1-4a40-9d98-9ef34594c711"


# 🧭 CONTEXT ---------------------------------------------------------

# DAO / doména (knife, sdlc, q12, 7ds...) dopĺňa skript
dao: "sthdf"

# Názov zápisu – dopĺňa používateľ
title: "07.TroubleShooting"

# Krátky popis – dopĺňa používateľ (voliteľné)
description: "Problémy, na ktoré sme pri HackLocku narazili, a ich riešenia."


# 👥 AUTHORSHIP ------------------------------------------------------

# Hlavný autor – z globálneho configu
author: "Viktor Hutsuliak"

# Zoznam autorov – generuje skript
authors:
  - "Viktor Hutsuliak"
  - "Nazar Bohach"
  - "Mykola Malesh"


# 🗂 CLASSIFICATION ---------------------------------------------------

# Nadradená kategória – môže doplniť používateľ
category: ""

# Typ dokumentu (guide, case, tutorial...) – používateľ (voliteľné)
type: ""

# Priorita (low/medium/high) – voliteľné
priority: ""

# Tagy – odporúča sa 2–6 tagov.
# Typy tagov:
#   - rámce: knife, 7ds, sdlc, q12
#   - účel: tutorial, guide, pattern, case-study
#   - téma: git, backup, ai, communication
#   - úroveň: beginner, intermediate, advanced
tags: ["7ds", "lessons-learned", "troubleshooting"]


# 🌍 LOCALIZATION -----------------------------------------------------

# Jazyk dokumentu – doplní skript podľa štruktúry
locale: "sk"


# 🕒 LIFECYCLE --------------------------------------------------------

# Dátum vytvorenia – generuje skript
created: "2026-10-26 09:23"

# Dátum poslednej úpravy – dopĺňa človek
modified: "2026-12-06 19:00"

# Stav dokumentu – default "backlog"
status: "in-progress"

# Viditeľnosť – default "public"
privacy: "public"


# ⚖ INTELLECTUAL PROPERTY -------------------------------------------

# Držiteľ práv k obsahu – dopĺňa skript
rights_holder_content: "HackLock team"

# Systémový vlastník práv
rights_holder_system: "CAA / KNIFE / LetItGrow"

# Licencia
license: "CC-BY-NC-SA-4.0"

# Disclaimer
disclaimer: "Use at your own risk. Methods provided as-is; participation is voluntary and context-aware."

# Copyright
copyright: "© 2026 HackLock team"


# 🔗 ORIGIN / PROVENANCE ---------------------------------------------

# Repozitár pôvodu
origin_repo: ""

# URL pôvodného repozitára
origin_repo_url: ""

# Commit pôvodu
origin_commit: ""

# Branch pôvodu
origin_branch: ""

# Systém pôvodu (CAA/KNIFE/STHDF…)
origin_system: "CAA"

# Pôvodný autor
origin_author: "Roman Kazicka"

# Importovaný zdroj
origin_imported_from: ""

# Dátum importu
origin_import_date: ""


# 🧱 RESERVED ---------------------------------------------------------

fm_reserved1: ""
fm_reserved2: ""
---

<!-- SDLC_INSTANCE_ID: PRJ-711-HackLock -->

# Troubleshooting

| Problém | Príčina | Riešenie |
|---|---|---|
| Doska sa reštartuje, keď sa pohne servo | servo na 5 V z USB stiahne napätie (brown-out) | servo z vlastného zdroja 5 V, spoločná zem (`docs/WIRING.md`) |
| Výsledky vyzerajú ako zo slabého režimu, hoci bol zapnutý `B` | otvorenie sériového portu dosku reštartuje a tá štartuje v slabom režime | `attack.py --mode safe` |
| Port je obsadený | otvorený Serial Monitor v Arduino IDE | zatvoriť ho, port môže mať len jeden program |
| Útok raz trafí a raz nie | šum na USB | viac opakovaní, `--samples` |
| Klávesy sú na zlých miestach | iné poradie riadkov a stĺpcov na module | prehodiť skupiny vodičov alebo upraviť `keys` vo firmvéri |
| Docusaurus 3.10 sa nespustí | voľba `future.experimental_faster` v `docusaurus.config.ts` | voľbu sme odstránili (commit `600a11a`) |
| Docusaurus na Linuxe nenájde stránky 7Ds | priečinok `7Ds`, v `sidebars.ts` `7ds` | rovnaký názov v `sidebars.ts` |

**Navigation:** [⬆️ Up](../index.md) · [🏠 Home](../../index.md)
