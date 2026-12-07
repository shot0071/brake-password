---
# 🧩 Versioning – systém dopĺňa automaticky
fm_version: "1.0.1"

# Dátum buildu – generuje skript
fm_build: "2026-10-26T08:23:37.331295+00:00"

# Poznámka k verzii – voliteľné
fm_version_comment: ""


# 🆔 IDENTITY --------------------------------------------------------

# ID generuje CLI / skript

# Unikátne UUID – generuje skript
guid: "86fabd72-ec19-448e-bc12-6cc51de345bb"


# 🧭 CONTEXT ---------------------------------------------------------

# DAO / doména (knife, sdlc, q12, 7ds...) dopĺňa skript
dao: "sthdf"

# Názov zápisu – dopĺňa používateľ
title: "05.WorkActivitiesEvidence"

# Krátky popis – dopĺňa používateľ (voliteľné)
description: "Commity v repozitári HackLock podľa ľudí a oblastí, spočítané skriptom z gitu."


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
tags: ["7ds", "management", "evidence", "git"]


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

# Work Activities Evidence

Čísla sú z `git log --no-merges` na vetve `feature/template` k 6. decembru 2026. Skript priradil každý zmenený súbor k oblasti podľa priečinka a pri každom človeku spočítal, v koľkých commitoch sa danej oblasti dotkol. Jeden commit môže patriť do viacerých oblastí. Okrem toho sú v histórii 3 zlučovacie commity.

| Človek | Commity | Oblasti (počet commitov) |
|---|---:|---|
| Viktor Hutsuliak | 21 | dokumentácia 12, 3D stránka 6, stránky kurzu 4, šablóna kurzu 4, krabička a modely 1 |
| Nazar Bohach | 14 | firmvér 9, nástroje útoku 9, dokumentácia 7, merania 5, dashboard 2 |
| Mykola Malesh | 2 | dokumentácia 2 (založenie repozitára a README) |
| Spolu | 37 | |

Commity nemerajú všetku prácu. Zapojenie a merania na doske sa v gite objavia ako jeden commit. Krabičku `hardware/enclosure/krabicka_kolega.scad` navrhol Mykola, do repozitára ju pridal Viktor v commite `c852218`.

## Výstupy

| Výstup | Kde |
|---|---|
| firmvér | `firmware/hacklock/hacklock.ino` |
| útok, meranie, emulátor, dashboard | `tools/attack`, `tools/emulator`, `tools/show` |
| merania a grafy | `measurements/` |
| krabička a modely dielov | `hardware/` |
| 3D stránka a prezentácia | `tools/web3d/site` |
| diagramy | `docs/diagrams.md`, `docs/uml/HackLock.qea` |
| návody | `docs/USAGE.md`, `docs/WIRING.md` |

**Navigation:** [⬆️ Up](../index.md) · [🏠 Home](../../index.md)
