---
# 🧩 Versioning – systém dopĺňa automaticky
fm_version: "1.0.1"

# Dátum buildu – generuje skript
fm_build: "2026-10-26T08:23:37.312513+00:00"

# Poznámka k verzii – voliteľné
fm_version_comment: ""


# 🆔 IDENTITY --------------------------------------------------------

# ID generuje CLI / skript

# Unikátne UUID – generuje skript
guid: "a96b1979-9daa-4be9-a105-ca4de288e3d1"


# 🧭 CONTEXT ---------------------------------------------------------

# DAO / doména (knife, sdlc, q12, 7ds...) dopĺňa skript
dao: "sthdf"

# Názov zápisu – dopĺňa používateľ
title: "code structure"

# Krátky popis – dopĺňa používateľ (voliteľné)
description: "Priečinky repozitára HackLock a hlavné funkcie firmvéru a nástrojov."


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
tags: ["sdlc", "implementation", "code"]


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

# 🧱 Code Structure

## Priečinky

```text
firmware/hacklock/hacklock.ino      firmvér zámku (Arduino, ESP32)
firmware/hacklock/sketch_nov08a/    test rozloženia klávesnice ("map test")
tools/attack/                       útok a meranie v Pythone
  attack.py                           recover a measure
  plot.py                             graf z CSV
  selftest.py                         celý experiment na emulátore
  live.py                             ručné pokusy s časom a pruhom
  monitor.py                          len číta port, ukazuje čas pokusov z klávesnice
tools/emulator/emulator.py          zámok v Pythone cez TCP, bez hardvéru
tools/show/                         dashboard pre projektor (server.py, index.html)
tools/web3d/                        3D stránka (build.py, export.scad, site/)
hardware/enclosure/                 krabička v OpenSCAD
hardware/parts/                     modely dielov pre 3D stránku
measurements/                       merania z dosky a z emulátora, RESULTS.md
docs/                               USAGE.md, WIRING.md, scope.md, diagrams.md, uml/, talk/
wokwi/                              projekt pre simulátor Wokwi
content/, core/, config/, mk/, publishing/   šablóna kurzu (Docusaurus)
```

## Firmvér (`hacklock.ino`)

| Funkcia | Čo robí |
|---|---|
| `checkPin` | Porovná vstup s uloženým kódom. V slabom režime skončí pri prvej zlej cifre a po každej správnej čaká 1500 µs. V zabezpečenom zbiera rozdiely cez XOR a OR a rozhodne až na konci. |
| `timedCheck` | Overí dĺžku vstupu (presne 4 znaky), zavolá `checkPin` a zmeria čas kontroly. V zabezpečenom režime potom čaká, kým od začiatku neuplynie 8000 µs. |
| `handleAttempt` | Pokus z klávesnice alebo z `TRY`. Vypíše `OK` alebo `NO`, otvorí veko alebo rozsvieti LED a vypíše riadok `RESULT`. |
| `handleProbe` | Pokus z `PROBE`. Rovnaké časovanie, ale len riadok `RESULT`, servo ani LED sa nepohnú. |
| `openLock`, `denyLock` | Najprv vypíšu odpoveď, potom zapnú servo alebo LED. Vypnutie riadi `serviceOutputs` v `loop`, takže doska na nič nečaká. |
| `setMode`, `printMode` | Prepnú režim a vypíšu `MODE: VULNERABLE` alebo `MODE: HARDENED`. |
| nastavenie kódu v `loop` | Po klávese `C` zbiera 4 cifry do `enrollBuf` a po `#` ich skopíruje do `secret`. Kód je len v RAM. `RESET` vráti `1379`. |

## Útok (`attack.py`)

| Funkcia | Čo robí |
|---|---|
| `open_target` | Otvorí cieľ `tcp:host:port` (emulátor) alebo `serial:port:baud` (doska). |
| `TcpTransport`, `SerialTransport` | Pošlú `TRY` alebo `PROBE` a zmerajú čas do prvej odpovede cez `time.perf_counter`. Sériový port po otvorení počká 2 sekundy na reštart dosky. |
| `timed_median` | Pošle ten istý pokus N-krát (štandardne cez `PROBE`) a vráti medián času. |
| `recover` | Pre každú pozíciu skúsi cifry 0 až 9, zvyšok doplní nulami a nechá si najpomalšiu. Na konci pošle jeden `TRY` na overenie. Štandardne 15 opakovaní. |
| `measure` | Pre 0 až 4 správne cifry na začiatku poskladá pokus a zmeria ho N-krát (štandardne 40). Výsledok zapíše do CSV. |
| `main` | Spracuje argumenty. Pri `--mode vuln` alebo `--mode safe` najprv pošle `MODE VULN` alebo `MODE SAFE`. |

Emulátor (`emulator.py`) má funkcie `check_vulnerable`, `check_hardened` a `handle_attempt`, ktoré robia to isté ako firmvér, len s čakaním v Pythone.

**Navigation:** [⬆️ Up](./index.md) · [🏠 Home](../index.md)
