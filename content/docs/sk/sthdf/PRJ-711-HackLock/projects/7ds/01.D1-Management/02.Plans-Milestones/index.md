---
# 🧩 Versioning – systém dopĺňa automaticky
fm_version: "1.0.1"

# Dátum buildu – generuje skript
fm_build: "2026-10-26T08:23:37.332660+00:00"

# Poznámka k verzii – voliteľné
fm_version_comment: ""


# 🆔 IDENTITY --------------------------------------------------------

# ID generuje CLI / skript

# Unikátne UUID – generuje skript
guid: "2489c873-a244-45e8-8cf4-d28e815102b0"


# 🧭 CONTEXT ---------------------------------------------------------

# DAO / doména (knife, sdlc, q12, 7ds...) dopĺňa skript
dao: "sthdf"

# Názov zápisu – dopĺňa používateľ
title: "02.Plans Milestones"

# Krátky popis – dopĺňa používateľ (voliteľné)
description: "Výstupy z rozsahu projektu HackLock, kedy vznikli podľa gitu a čo z nich chýba."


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
tags: ["7ds", "management", "milestones"]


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

# Plans & Milestones

Rozsah projektu (`docs/scope.md`) určuje päť výstupov do januára. Dátumy sú dni, keď sa daná vec objavila v gite.

| Výstup | Stav | Podľa gitu |
|---|---|---|
| Funkčný zámok | na nepájivom poli funguje, krabička je navrhnutá, tlač nie je potvrdená | fotka zapojenia 16. 11., krabička v OpenSCAD 2. 12. |
| Oba režimy firmvéru v repozitári | hotové, od 23. 11. v jednom firmvéri s prepínačom za behu | prvý náčrt pre Wokwi 19. 10., firmvér 2. 11., prepínač 23. 11. |
| Emulátor a nástroj na meranie s dátami a grafmi | hotové | nástroje 2. 11., merania na doske a `selftest.py` 16. 11. |
| Dokumentácia (README, 7Ds, návod na stavbu) | hotová | diagramy 26. a 31. 10., stránky kurzu 6. 12. |
| Pitch (5 až 7 minút) a záverečná prezentácia (10 až 12 minút) | prezentácia je v 3D stránke | 6. 12. |

Navyše oproti rozsahu vznikla 3D stránka (2. 12.), dashboard pre projektor (3. 12.) a nastavenie nového kódu klávesom `C` (3. 12.).

**Navigation:** [⬆️ Up](../index.md) · [🏠 Home](../../index.md)
