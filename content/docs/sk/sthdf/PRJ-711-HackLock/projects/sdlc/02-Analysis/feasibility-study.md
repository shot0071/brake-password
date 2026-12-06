---
# 🧩 Versioning – systém dopĺňa automaticky
fm_version: "1.0.1"

# Dátum buildu – generuje skript
fm_build: "2026-10-26T08:23:37.313411+00:00"

# Poznámka k verzii – voliteľné
fm_version_comment: ""


# 🆔 IDENTITY --------------------------------------------------------

# ID generuje CLI / skript

# Unikátne UUID – generuje skript
guid: "86129707-51f6-4216-8a0f-747bff000c88"


# 🧭 CONTEXT ---------------------------------------------------------

# DAO / doména (knife, sdlc, q12, 7ds...) dopĺňa skript
dao: "sthdf"

# Názov zápisu – dopĺňa používateľ
title: "feasibility study"

# Krátky popis – dopĺňa používateľ (voliteľné)
description: "Overenie, že únik sa dá zmerať, riziká projektu, zamietnuté alternatívy a výsledky meraní."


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
tags: ["sdlc", "analysis", "feasibility"]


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

# 📊 Feasibility Study

## Čo sme museli dokázať

Podľa `docs/scope.md` sme mali splniť tri veci. Rozdiel v čase odpovede medzi správnou a nesprávnou cifrou musí byť merateľný a opakovateľný. Nástroj musí nájsť štvorciferný PIN omnoho rýchlejšie ako hrubá sila. A v zabezpečenom režime musí ten istý nástroj zlyhať.

## Riziká a čo sme s nimi spravili

| Riziko (z `docs/scope.md`) | Čo sme spravili |
|---|---|
| Diely kupujeme za vlastné peniaze | Lacné bežné diely: ESP32 DevKit, membránová klávesnica, servo SG90. Rozpočet v README je asi 25 až 30 €. |
| Šum časovania na ESP32 a USB zakryje únik | Metódu sme najprv overili na emulátore (`tools/emulator/emulator.py`). Útok opakuje každý pokus 15-krát a berie medián. Únik sme naschvál zväčšili na 1,5 ms na správnu cifru. |
| Koordinácia tímu | Rozdelené roly: firmvér a bezpečnosť (Nazar), výroba a krabička (Mykola), dokumentácia, diagramy a 3D stránka (Viktor). |

## Čo sme nezvolili

Motorovú závoru. Podľa `docs/scope.md` boli pohyblivé mechanizmy hlavnou príčinou porúch v minulých projektoch, preto veko otvára jedno servo.

Skutočný, nezväčšený únik. Procesor ESP32 beží na 240 MHz, takže bez pauzy by bol rozdiel medzi pokusmi len desiatky nanosekúnd (náš odhad). Odpoveď cez USB pritom trvá asi 2,4 ms a kolíše v desatinách milisekundy. Taký rozdiel by sa na hodine za pár minút nedal ukázať. Preto firmvér v slabom režime po každej správnej cifre čaká `LEAK_US = 1500` µs.

Dva oddelené firmvéry. Na začiatku sa režim volil pri preklade cez `#define VULNERABLE`. Od 23. novembra 2026 je v jednom firmvéri prepínač za behu, viac na stránke [Change Request](../09-ChangeManagement/change-request.md).

Sieť a mobilnú aplikáciu. Zámok komunikuje len cez USB, aby bol rozsah malý a útok zostal na našom stole.

## Čo ukázali merania

Na skutočnej doske (medián z 20 meraní, `measurements/RESULTS.md`):

| správne cifry na začiatku | slabý režim | zabezpečený režim |
|---:|---:|---:|
| 0 | 2 921 µs | 10 788 µs |
| 1 | 4 066 µs | 10 793 µs |
| 2 | 5 928 µs | 10 377 µs |
| 3 | 7 062 µs | 10 345 µs |

V slabom režime čas rastie po schodoch a útok na doske našiel `1379`. Zabezpečený režim je rovný. Tým je projekt technicky uskutočniteľný. Detaily sú na stránke [Test Results](../05-Testing/test-results.md).

**Navigation:** [⬆️ Up](./index.md) · [🏠 Home](../index.md)
