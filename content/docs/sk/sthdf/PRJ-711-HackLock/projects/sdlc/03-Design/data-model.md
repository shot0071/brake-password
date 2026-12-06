---
# 🧩 Versioning – systém dopĺňa automaticky
fm_version: "1.0.1"

# Dátum buildu – generuje skript
fm_build: "2026-10-26T08:23:37.314836+00:00"

# Poznámka k verzii – voliteľné
fm_version_comment: ""


# 🆔 IDENTITY --------------------------------------------------------

# ID generuje CLI / skript

# Unikátne UUID – generuje skript
guid: "46a0a9d7-690f-4c70-92ad-0eeca0533a7f"


# 🧭 CONTEXT ---------------------------------------------------------

# DAO / doména (knife, sdlc, q12, 7ds...) dopĺňa skript
dao: "sthdf"

# Názov zápisu – dopĺňa používateľ
title: "data model"

# Krátky popis – dopĺňa používateľ (voliteľné)
description: "Príkazy a odpovede na sériovej linke, pravidlá klávesnice a stĺpce súborov s meraniami."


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
tags: ["sdlc", "design", "protocol", "serial"]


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

# 🗃️ Data Model

Databázu nemáme. Dáta sú textové riadky na sériovej linke (115200 baud, každý riadok končí znakom nového riadku) a súbory CSV v priečinku `measurements/`. Všetko nižšie je podľa `firmware/hacklock/hacklock.ino` a `tools/attack/attack.py`.

## Správy z notebooku do dosky

| Príkaz | Čo doska spraví | Čo vypíše |
|---|---|---|
| `TRY 1379` | skontroluje PIN, pri správnom otvorí veko servom, pri zlom rozsvieti červenú LED na 200 ms | `OK` alebo `NO`, potom `RESULT OK <µs>` alebo `RESULT NO <µs>` |
| `PROBE 1379` | skontroluje PIN s rovnakým časovaním, ale servom ani LED nepohne | len `RESULT OK <µs>` alebo `RESULT NO <µs>` |
| `MODE VULN` | prepne na slabý režim | `MODE: VULNERABLE` |
| `MODE SAFE` | prepne na zabezpečený režim | `MODE: HARDENED` |
| `RESET` | vráti kód na `1379` | `CODE RESET` |

Iné riadky doska ignoruje a nič neodpovie. Číslo v riadku `RESULT` je čas samotnej kontroly PIN na doske v mikrosekundách, meraný funkciou `micros()`. Nezahŕňa čakanie do 8 ms v zabezpečenom režime ani cestu cez USB.

Po zapnutí doska vypíše `HackLock ready.`, aktuálny režim a dva riadky s nápovedou. Nástroj `attack.py` preto po otvorení portu počká 2 sekundy a vyprázdni vstup.

## Pravidlá PIN

- PIN má presne 4 znaky. Kratší alebo dlhší vstup dostane `NO`, takže `13790` neotvorí.
- Pri vstupe z klávesnice `#` odošle pokus len vtedy, ak sú zadané aspoň 4 znaky. Kratšie zadanie sa ticho zahodí.
- `*` vymaže zadanie a vypíše `cleared`.
- `A` prepne na slabý režim, `B` na zabezpečený.
- `C` začne nastavenie nového kódu: 4 cifry a `#`. Doska vypíše `NEW CODE SET` a samotné cifry nikdy nevypíše. Kratší kód alebo `*` nastavenie zruší (`enrollment cancelled`). Nový kód je len v pamäti RAM a po reštarte platí znova `1379`.
- `D` nemá vlastnú funkciu a zapíše sa ako obyčajný znak.
- Zadané cifry sa na sériovej linke zobrazujú ako `*`.

## Súbory s meraniami

`attack.py measure` zapisuje CSV s týmito stĺpcami:

| Stĺpec | Význam |
|---|---|
| `correct_prefix` | koľko cifier na začiatku pokusu je správnych (0 až 4) |
| `candidate` | odoslaný pokus, napríklad `1300` |
| `answer` | prvý riadok odpovede |
| `elapsed_us` | čas od odoslania po prijatie odpovede na notebooku v mikrosekundách (`time.perf_counter`) |

Ukážka z `measurements/board-vulnerable.csv`:

```text
correct_prefix,candidate,answer,elapsed_us
0,0000,NO,33139.8
0,0000,NO,2923.7
```

Merania na doske vznikli 16. novembra 2026, ešte pred príkazom `PROBE`, preto je v stĺpci `answer` hodnota `NO`. Pri `PROBE` je prvým riadkom odpovede riadok `RESULT`, takže v nových meraniach z dosky bude v stĺpci `answer` celý tento riadok. Emulátor odpovedá na `PROBE` len `OK` alebo `NO`.

**Navigation:** [⬆️ Up](./index.md) · [🏠 Home](../index.md)
