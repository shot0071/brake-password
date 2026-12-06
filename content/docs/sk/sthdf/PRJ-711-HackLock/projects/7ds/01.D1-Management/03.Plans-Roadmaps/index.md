---
# 🧩 Versioning – systém dopĺňa automaticky
fm_version: "1.0.1"

# Dátum buildu – generuje skript
fm_build: "2026-10-26T08:23:37.331757+00:00"

# Poznámka k verzii – voliteľné
fm_version_comment: ""


# 🆔 IDENTITY --------------------------------------------------------

# ID generuje CLI / skript

# Unikátne UUID – generuje skript
guid: "d584d64a-58b8-400d-935d-25ffd7cdc5e6"


# 🧭 CONTEXT ---------------------------------------------------------

# DAO / doména (knife, sdlc, q12, 7ds...) dopĺňa skript
dao: "sthdf"

# Názov zápisu – dopĺňa používateľ
title: "03.Plans Roadmaps"

# Krátky popis – dopĺňa používateľ (voliteľné)
description: "Čo je na HackLocku hotové a čo ešte zostáva urobiť."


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
tags: ["7ds", "management", "roadmap"]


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

# Plans & Roadmaps

## Hotové

Zámok na nepájivom poli, firmvér s dvoma režimami a prepínačom za behu, príkazy `TRY`, `PROBE`, `MODE` a `RESET`, nový kód klávesom `C`, útok a meranie v Pythone, emulátor, `selftest.py`, merania na doske, dashboard `tools/show`, 3D stránka s prezentáciou, model krabičky v OpenSCAD, model v Enterprise Architect a stránky kurzu.

## Zostáva

| Úloha | Prečo |
|---|---|
| Nové meranie na doske s `PROBE` a zapísaný útok na zabezpečený režim na doske | merania sú zo 16. 11., pred `PROBE`, a útok na zabezpečený režim na doske nie je zaznamenaný |
| Vytlačiť a osadiť krabičku | zatiaľ je len model |
| Opraviť diagramy v Enterprise Architect | ukazujú plánované diely, ktoré na doske nie sú, a orezaný priemer namiesto mediánu |
| Limit pokusov | hrubá sila funguje aj v zabezpečenom režime |
| Režim s počítadlom taktov procesora | meranie skutočného, nezväčšeného rozdielu |
| Rozpoznanie automatického hádania pomocou strojového učenia | rozšírenie na známku A podľa `docs/scope.md` |
| Overiť, že súpravu postaví niekto mimo tímu | posledné kritérium úspechu |

Termíny pri týchto úlohách v repozitári nie sú, preto ich neuvádzame.

**Navigation:** [⬆️ Up](../index.md) · [🏠 Home](../../index.md)
