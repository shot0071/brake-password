---
# 🧩 Versioning – systém dopĺňa automaticky
fm_version: "1.0.1"

# Dátum buildu – generuje skript
fm_build: "2026-10-26T08:23:37.312073+00:00"

# Poznámka k verzii – voliteľné
fm_version_comment: ""


# 🆔 IDENTITY --------------------------------------------------------

# ID generuje CLI / skript

# Unikátne UUID – generuje skript
guid: "4984205a-9a4c-4cda-8713-88b6cb0fc921"


# 🧭 CONTEXT ---------------------------------------------------------

# DAO / doména (knife, sdlc, q12, 7ds...) dopĺňa skript
dao: "sthdf"

# Názov zápisu – dopĺňa používateľ
title: "used technologies"

# Krátky popis – dopĺňa používateľ (voliteľné)
description: "Hardvér, jazyky, knižnice a nástroje, ktoré repozitár HackLock naozaj používa."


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
tags: ["sdlc", "implementation", "technologies"]


# 🌍 LOCALIZATION -----------------------------------------------------

# Jazyk dokumentu – doplní skript podľa štruktúry
locale: "sk"


# 🕒 LIFECYCLE --------------------------------------------------------

# Dátum vytvorenia – generuje skript
created: "2026-10-26 09:23"

# Dátum poslednej úpravy – dopĺňa človek
modified: "2026-12-06 18:30"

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

# 🧰 Used Technologies

| Časť | Technológia | Na čo |
|---|---|---|
| Doska | ESP32 DevKit (ESP32-WROOM-32), jadro ESP32 pre Arduino | firmvér zámku |
| Knižnice firmvéru | Keypad, ESP32Servo | čítanie klávesnice, ovládanie serva |
| Simulácia firmvéru | Wokwi (`wokwi/diagram.json`, odkaz v hlavičke firmvéru) | skúšanie zapojenia bez hardvéru |
| Nástroje na notebooku | Python 3, štandardná knižnica (`argparse`, `csv`, `statistics`, `socket`, `http.server`) | útok, emulátor, dashboard |
| Sériová linka | pyserial 3.5 alebo novší | spojenie s doskou cez USB |
| Grafy | matplotlib 3.5 alebo novší | `plot.py` a `selftest.py` |
| 3D stránka | three.js r147 priamo v repozitári (`tools/web3d/site/vendor`) | 3D model, simulácia a prezentácia v prehliadači |
| 3D model | OpenSCAD, Python s trimesh a numpy | krabička, modely dielov a ich export do GLB (`tools/web3d/build.py`) |
| Diagramy | Enterprise Architect (`docs/uml/HackLock.qea`), Mermaid (`docs/diagrams.md`) | UML model a diagramy na GitHube |
| Dokumentácia kurzu | šablóna kurzu s Docusaurus 3.9 | tieto stránky |

Prečo práve toto. ESP32 je lacná doska s USB a programuje sa v Arduino IDE, ktoré poznáme. Python stačí na meranie času s presnosťou na mikrosekundy (`time.perf_counter`) a pyserial je jediná knižnica, ktorú treba na dosku. three.js je v repozitári priamo, aby 3D stránka fungovala aj bez internetu.

**Navigation:** [⬆️ Up](./index.md) · [🏠 Home](../index.md)
