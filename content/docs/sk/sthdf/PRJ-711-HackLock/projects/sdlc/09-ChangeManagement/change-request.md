---
# 🧩 Versioning – systém dopĺňa automaticky
fm_version: "1.0.1"

# Dátum buildu – generuje skript
fm_build: "2026-10-26T08:23:37.309338+00:00"

# Poznámka k verzii – voliteľné
fm_version_comment: ""


# 🆔 IDENTITY --------------------------------------------------------

# ID generuje CLI / skript

# Unikátne UUID – generuje skript
guid: "21ed5c65-dfef-44bd-9e7d-284cc9d5cfec"


# 🧭 CONTEXT ---------------------------------------------------------

# DAO / doména (knife, sdlc, q12, 7ds...) dopĺňa skript
dao: "sthdf"

# Názov zápisu – dopĺňa používateľ
title: "change request"

# Krátky popis – dopĺňa používateľ (voliteľné)
description: "Zmena voľby režimu z prekladu na prepínač za behu, commit 461b130 z 23. novembra 2026."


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
tags: ["sdlc", "change-management", "change-request"]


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

# 📮 Change Request

| | |
|---|---|
| Zmena | Prepínanie medzi slabým a zabezpečeným režimom za behu, bez nového nahrávania firmvéru |
| Autor | Nazar Bohach |
| Commit | `461b130`, 23. novembra 2026, „Make VULNERABLE mode a runtime switch (no re-flash)“ |

## Stav pred zmenou

Režim sa volil pri preklade. Vo firmvéri bol riadok `#define VULNERABLE 1` alebo `0` a bloky `#if`. Na prepnutie bolo treba zmeniť riadok, firmvér preložiť a nahrať znova. Ukázať na jednej hodine útok aj obranu znamenalo uprostred ukážky nahrávať firmvér.

## Čo sa zmenilo

Podľa správy commitu:

- Vo firmvéri je namiesto `#define` premenná `bool vulnerable`. Obe kontroly, slabá aj zabezpečená s čakaním do 8 ms, sú preložené naraz a vyberá sa medzi nimi za behu.
- Režim sa prepína klávesom `A` (slabý) a `B` (zabezpečený) alebo príkazmi `MODE VULN` a `MODE SAFE`. Doska potvrdí `MODE: VULNERABLE` alebo `MODE: HARDENED`, štartuje v slabom režime a režim vypíše aj po zapnutí.
- `attack.py` dostal pre `recover` aj `measure` parameter `--mode vuln|safe`. Po pripojení pošle príkaz na prepnutie skôr ako prvý pokus, lebo otvorenie sériového portu dosku reštartuje do predvoleného režimu.
- `docs/USAGE.md` opisuje nový prepínač.

Kód, dĺžka PIN, `LEAK_US`, `RESP_US`, riadok `RESULT` a ovládanie výstupov bez čakania zostali rovnaké.

**Navigation:** [⬆️ Up](./index.md) · [🏠 Home](../index.md)
