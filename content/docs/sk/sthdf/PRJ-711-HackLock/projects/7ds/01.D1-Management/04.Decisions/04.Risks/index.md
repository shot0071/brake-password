---
# 🧩 Versioning – systém dopĺňa automaticky
fm_version: "1.0.1"

# Dátum buildu – generuje skript
fm_build: "2026-10-26T08:23:37.339267+00:00"

# Poznámka k verzii – voliteľné
fm_version_comment: ""


# 🆔 IDENTITY --------------------------------------------------------

# ID generuje CLI / skript

# Unikátne UUID – generuje skript
guid: "ddde6fe7-9049-4123-a5c9-3a3ea74b8f2d"


# 🧭 CONTEXT ---------------------------------------------------------

# DAO / doména (knife, sdlc, q12, 7ds...) dopĺňa skript
dao: "sthdf"

# Názov zápisu – dopĺňa používateľ
title: "04.Risks"

# Krátky popis – dopĺňa používateľ (voliteľné)
description: "Riziká projektu HackLock a ich súčasný stav."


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
tags: ["7ds", "decisions", "risks"]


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

# Risks

| Riziko | Odkiaľ | Stav |
|---|---|---|
| Šum na USB zakryje únik | `docs/scope.md` | vyriešené: únik zväčšený na 1,5 ms, medián z 15 opakovaní, na doske 1,1 až 1,9 ms na cifru |
| Diely za vlastné peniaze, oneskorené dodanie | `docs/scope.md` | vyriešené: lacné bežné diely, zámok funguje na nepájivom poli |
| Koordinácia tímu | `docs/scope.md` | rozdelené roly, práca je rozložená nerovnomerne (pozri [Work Activities Evidence](../../05.WorkActivitiesEvidence/index.md)) |
| Servo pri pohybe reštartuje dosku | `docs/WIRING.md` | opatrenie: samostatné napájanie serva so spoločnou zemou |
| Otvorenie sériového portu reštartuje dosku do slabého režimu | `attack.py` | opatrenie: parameter `--mode` |
| Pohyb serva počas skenovania rozhodí merania | `measurements/run-recover.log` | opatrenie: príkaz `PROBE` |
| Dlhší PIN (`13790`) otvorí zámok | kontrola kódu | opravené kontrolou dĺžky |
| Dokumentácia sa rozíde s kódom | revízia 6. 12. 2026 | opravené, pravidlo: platí kód |

**Navigation:** [⬆️ Up](../index.md) · [🏠 Home](../../../index.md)
