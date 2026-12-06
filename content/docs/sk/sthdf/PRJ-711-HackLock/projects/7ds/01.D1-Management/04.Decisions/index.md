---
# 🧩 Versioning – systém dopĺňa automaticky
fm_version: "1.0.1"

# Dátum buildu – generuje skript
fm_build: "2026-10-26T08:23:37.333125+00:00"

# Poznámka k verzii – voliteľné
fm_version_comment: ""


# 🆔 IDENTITY --------------------------------------------------------

# ID generuje CLI / skript

# Unikátne UUID – generuje skript
guid: "1760266b-a9d4-471d-963f-e08f18a40394"


# 🧭 CONTEXT ---------------------------------------------------------

# DAO / doména (knife, sdlc, q12, 7ds...) dopĺňa skript
dao: "sthdf"

# Názov zápisu – dopĺňa používateľ
title: "04.Decisions"

# Krátky popis – dopĺňa používateľ (voliteľné)
description: "Hlavné rozhodnutia v projekte HackLock a odkazy na princípy, pravidlá, SWOT, riziká a opatrenia."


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
tags: ["7ds", "management", "decisions"]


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

# Decisions

| Rozhodnutie | Prečo |
|---|---|
| Veko otvára jedno servo, nie motorová závora | podľa `docs/scope.md` boli pohyblivé mechanizmy hlavnou príčinou porúch v minulých projektoch |
| Únik je zväčšený o 1,5 ms na každú správnu cifru | skutočný rozdiel by bol desiatky nanosekúnd (odhad), cez USB by sa stratil |
| Útok opakuje každý pokus 15-krát a berie medián | medián neposunie občasná oneskorená odpoveď |
| Oprava porovná vždy celý PIN a odpovie po pevných 8 ms | prvé odstráni závislosť v porovnaní, druhé prikryje všetko ostatné na ceste k odpovedi |
| Režim sa prepína za behu (`A`, `B`, `MODE`) | na ukážku útoku aj obrany netreba nahrávať firmvér |
| Popri `TRY` je `PROBE` | `TRY` pri správnom PIN pohol servom uprostred skenovania |
| Vetva `main` zostáva bez šablóny kurzu, šablóna a stránky sú na `feature/template` | firmvér a nástroje majú zostať čisté |
| Útočíme len na vlastnú dosku | je to učebná pomôcka, nie nástroj na cudzie zariadenia |

- [Principles](./01.Principles/index.md)
- [Rules](./02.Rules/index.md)
- [SWOT](./03.SWOT/index.md)
- [Risks](./04.Risks/index.md)
- [Measures](./05.Measures/index.md)

**Navigation:** [⬆️ Up](../index.md) · [🏠 Home](../../index.md)
