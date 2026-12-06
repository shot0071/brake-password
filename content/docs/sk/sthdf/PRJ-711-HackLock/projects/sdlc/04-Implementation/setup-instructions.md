---
# 🧩 Versioning – systém dopĺňa automaticky
fm_version: "1.0.1"

# Dátum buildu – generuje skript
fm_build: "2026-10-26T08:23:37.311630+00:00"

# Poznámka k verzii – voliteľné
fm_version_comment: ""


# 🆔 IDENTITY --------------------------------------------------------

# ID generuje CLI / skript

# Unikátne UUID – generuje skript
guid: "580ffb98-b126-402f-a2d9-557f916607ff"


# 🧭 CONTEXT ---------------------------------------------------------

# DAO / doména (knife, sdlc, q12, 7ds...) dopĺňa skript
dao: "sthdf"

# Názov zápisu – dopĺňa používateľ
title: "setup instructions"

# Krátky popis – dopĺňa používateľ (voliteľné)
description: "Postup od nákupu dielov po prvé spustenie zámku a útoku, s doskou aj bez nej."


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
tags: ["sdlc", "implementation", "setup", "esp32"]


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

# 🛠️ Setup Instructions

## Diely

| Diel | Poznámka |
|---|---|
| ESP32 DevKit (38 pinov, ESP32-WROOM-32) | v Arduino IDE ako „ESP32 Dev Module“ |
| membránová klávesnica 4x4 | konektor s 8 pinmi |
| servo SG90 | polohové, 180° |
| červená LED a odpor 220 Ω | |
| nepájivé pole a prepojovacie káble | |

Podľa rozpočtu v `README.md` stojí súprava asi 25 až 30 €.

## Zapojenie

| Diel | ESP32 |
|---|---|
| klávesnica, riadky 1 až 4 | GPIO 13, 14, 27, 26 |
| klávesnica, stĺpce 1 až 4 | GPIO 25, 33, 32, 23 |
| servo, signál (oranžový) | GPIO 18 |
| servo, napájanie (červený) | 5 V (VIN) |
| servo, zem (hnedý) | GND |
| červená LED | GPIO 21 cez odpor 220 Ω, kratšia noha na GND |

Ak sa doska reštartuje, keď sa pohne servo, napájaj servo z vlastného zdroja 5 V a spoj zeme. Podrobnosti sú v [docs/WIRING.md](https://github.com/shot0071/brake-password/blob/main/docs/WIRING.md).

## Arduino a nahratie firmvéru

1. V Arduino IDE otvor Boards Manager a nainštaluj **esp32** od Espressif.
2. V Library Manager nainštaluj **Keypad** a **ESP32Servo**.
3. Otvor `firmware/hacklock/hacklock.ino`, vyber „ESP32 Dev Module“ a správny port, daj Upload.

## Prvé spustenie

1. Otvor Serial Monitor na 115200 baud. Doska vypíše `HackLock ready.` a `MODE: VULNERABLE`.
2. Na klávesnici zadaj `1379` a `#`. Servo otvorí veko a po 1,5 sekundy ho zatvorí.
3. Zadaj `0000` a `#`. Rozsvieti sa červená LED.
4. Zatvor Serial Monitor. Port môže mať otvorený len jeden program.

## Útok z notebooku

```bash
cd tools/attack
pip install -r requirements.txt
python attack.py --target serial:COM3:115200 recover --length 4 --mode vuln
```

Na Linuxe je port napríklad `/dev/ttyUSB0`. Výpis končí riadkom `Verification: TRY 1379 -> OK  (correct)`.

## Bez dosky: emulátor

Stačí Python 3, ďalšie knižnice netreba.

```bash
cd tools/emulator
python emulator.py --mode vulnerable
```

V druhom termináli:

```bash
cd tools/attack
python attack.py --target tcp:127.0.0.1:5555 recover --length 4
```

Pre zabezpečený režim spusti emulátor s `--mode hardened`. Celý experiment naraz spustí `python selftest.py` v `tools/attack`. Pozor, prepíše `measurements/vulnerable.csv`, `measurements/hardened.csv` a `measurements/leak.png`.

## 3D stránka

```bash
python3 -m http.server -d tools/web3d/site 8000
```

Potom otvor `http://localhost:8000`. Model je už zostavený, OpenSCAD treba len vtedy, keď meníš model (`python3 tools/web3d/build.py --clean`).

**Navigation:** [⬆️ Up](./index.md) · [🏠 Home](../index.md)
