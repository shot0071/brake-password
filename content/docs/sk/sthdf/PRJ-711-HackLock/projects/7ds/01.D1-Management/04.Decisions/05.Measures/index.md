---
# 🧩 Versioning – systém dopĺňa automaticky
fm_version: "1.0.1"

# Dátum buildu – generuje skript
fm_build: "2026-10-26T08:23:37.338814+00:00"

# Poznámka k verzii – voliteľné
fm_version_comment: ""


# 🆔 IDENTITY --------------------------------------------------------

# ID generuje CLI / skript

# Unikátne UUID – generuje skript
guid: "d7c4fb8f-07a6-4b0e-b37b-0614d973885d"


# 🧭 CONTEXT ---------------------------------------------------------

# DAO / doména (knife, sdlc, q12, 7ds...) dopĺňa skript
dao: "sthdf"

# Názov zápisu – dopĺňa používateľ
title: "05.Measures"

# Krátky popis – dopĺňa používateľ (voliteľné)
description: "Opatrenia, ktoré sme v projekte HackLock naozaj zaviedli, a čo riešia."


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
tags: ["7ds", "decisions", "measures"]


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

# Measures

| Opatrenie | Čo rieši | Kde je |
|---|---|---|
| `LEAK_US = 1500` v slabom režime | únik je merateľný cez USB | `firmware/hacklock/hacklock.ino` |
| Medián z opakovaní (`--samples 15`) | šum a občasné oneskorené odpovede | `timed_median` v `tools/attack/attack.py` |
| Porovnanie bez skorého konca a čakanie do `RESP_US = 8000` | obrana proti časovému útoku | `checkPin` a `timedCheck` vo firmvéri |
| Kontrola dĺžky vstupu | `13790` už neotvorí | `timedCheck` |
| `PROBE` | skenovanie nepohne servom | firmvér, `attack.py` |
| `--mode vuln` a `--mode safe` | doska po otvorení portu štartuje v slabom režime | `attack.py`, `tools/show` |
| Výstupy bez čakania (`serviceOutputs`) | servo a LED nezdržia odpoveď | firmvér |
| Emulátor a `selftest.py` | metóda overená pred prácou s doskou | `tools/emulator`, `tools/attack` |
| Poznámka v `measurements/RESULTS.md` | jasné, na akom firmvéri merania vznikli | `measurements/RESULTS.md` |

**Navigation:** [⬆️ Up](../index.md) · [🏠 Home](../../../index.md)
