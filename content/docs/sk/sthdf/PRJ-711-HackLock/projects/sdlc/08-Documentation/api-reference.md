---
# 🧩 Versioning – systém dopĺňa automaticky
fm_version: "1.0.1"

# Dátum buildu – generuje skript
fm_build: "2026-10-26T08:23:37.317505+00:00"

# Poznámka k verzii – voliteľné
fm_version_comment: ""


# 🆔 IDENTITY --------------------------------------------------------

# ID generuje CLI / skript

# Unikátne UUID – generuje skript
guid: "cccb43c6-5e1d-47e5-8e76-15dfb88bf002"


# 🧭 CONTEXT ---------------------------------------------------------

# DAO / doména (knife, sdlc, q12, 7ds...) dopĺňa skript
dao: "sthdf"

# Názov zápisu – dopĺňa používateľ
title: "api reference"

# Krátky popis – dopĺňa používateľ (voliteľné)
description: "Príkazy, ktorými sa so zámkom rozpráva cez sériovú linku, a jeho odpovede."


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
tags: ["sdlc", "documentation", "api", "serial"]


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

# 📘 API Reference

Sériová linka 115200 baud, každý príkaz je jeden riadok ukončený znakom nového riadku. Ten istý protokol (len `TRY` a `PROBE`) hovorí aj emulátor cez TCP na porte 5555.

| Príkaz | Odpoveď | Poznámka |
|---|---|---|
| `TRY <pin>` | `OK` alebo `NO`, potom `RESULT OK <µs>` alebo `RESULT NO <µs>` | pri `OK` otvorí veko, pri `NO` rozsvieti červenú LED |
| `PROBE <pin>` | `RESULT OK <µs>` alebo `RESULT NO <µs>` | rovnaké časovanie ako `TRY`, servo ani LED sa nepohnú |
| `MODE VULN` | `MODE: VULNERABLE` | slabý režim |
| `MODE SAFE` | `MODE: HARDENED` | zabezpečený režim |
| `RESET` | `CODE RESET` | kód sa vráti na `1379` |

Číslo v `RESULT` je čas samotnej kontroly PIN na doske v mikrosekundách. Na neznámy príkaz doska neodpovie. Po otvorení portu sa doska reštartuje a vypíše:

```text
HackLock ready.
MODE: VULNERABLE
Keypad: 4 digits then '#'  (* = clear, A = vulnerable, B = hardened, C = enroll new code)
Serial: TRY 1234  |  PROBE 1234  |  MODE VULN  |  MODE SAFE  |  RESET
```

Príklad z emulátora, ako ho vypísal `attack.py recover` 6. decembra 2026:

```text
  position 1: '1'  (  1641.1 us, +1527.7 us over 2nd)   prefix=1
  position 2: '3'  (  3161.9 us, +1473.0 us over 2nd)   prefix=13
  position 3: '7'  (  4729.4 us, +1500.3 us over 2nd)   prefix=137
  position 4: '9'  (  6210.1 us, +1476.8 us over 2nd)   prefix=1379

Recovered PIN candidate: 1379
Verification: TRY 1379 -> OK  (correct)
```

## Parametre nástrojov

| Nástroj | Parametre |
|---|---|
| `attack.py` | `--target tcp:host:port` alebo `serial:port:baud`, potom `recover` alebo `measure` |
| `recover` | `--length 4`, `--digits 0123456789`, `--samples 15`, `--filler 0`, `--mode vuln` alebo `safe` |
| `measure` | `--length 4`, `--samples 40`, `--out measurement.csv`, `--filler 0`, `--secret 1379`, `--mode vuln` alebo `safe` |
| `emulator.py` | `--mode vulnerable` alebo `hardened`, `--host 127.0.0.1`, `--port 5555`, `--secret 1379`, `--leak-us 1500`, `--resp-us 8000` |
| `plot.py` | jeden alebo dva súbory CSV, `--labels`, `--out` |
| `server.py` (`tools/show`) | `--target serial:COM3:115200`, `--port 8000`, `--host 127.0.0.1` |

Hodnoty sú predvolené hodnoty z kódu.

**Navigation:** [⬆️ Up](./index.md) · [🏠 Home](../index.md)
