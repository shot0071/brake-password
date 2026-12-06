---
# 🧩 Versioning – systém dopĺňa automaticky
fm_version: "1.0.1"

# Dátum buildu – generuje skript
fm_build: "2026-10-26T08:23:37.289676+00:00"

# Poznámka k verzii – voliteľné
fm_version_comment: ""


# 🆔 IDENTITY --------------------------------------------------------

# ID generuje CLI / skript

# Unikátne UUID – generuje skript
guid: "a28fadb7-d851-4132-b6a5-7de710da2b84"


# 🧭 CONTEXT ---------------------------------------------------------

# DAO / doména (knife, sdlc, q12, 7ds...) dopĺňa skript
dao: "sthdf"

# Názov zápisu – dopĺňa používateľ
title: "final presentation"

# Krátky popis – dopĺňa používateľ (voliteľné)
description: "Záverečná prezentácia HackLocku na 10 až 12 minút: od kontroly PIN cez skutočné útoky po živú ukážku a opravu"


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
category: "sthdf"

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
tags: ["sthdf", "hacklock"]


# 🌍 LOCALIZATION -----------------------------------------------------

# Jazyk dokumentu – doplní skript podľa štruktúry
locale: "sk"


# 🕒 LIFECYCLE --------------------------------------------------------

# Dátum vytvorenia – generuje skript
created: "2026-10-26 09:23"

# Dátum poslednej úpravy – dopĺňa človek
modified: "2026-12-06 12:00"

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

# 🎬 Final Presentation

Záverečná prezentácia predmetu Systémové myslenie v IT (SMVIT). Ukážeme na nej celú verziu našej prezentácie z 3D stránky. Vysvetľujeme v nej všetko od začiatku, pretože publikum nemusí vedieť, čo sa v počítači deje pri kontrole PIN.

## 🔖 Stav projektu
- HackLock funguje na reálnej doske. Na slabom režime zistíme PIN `1379` z času odpovede, na zabezpečenom útok zlyhá.
- Podrobný stav je v [Project Outcomes](../project-outcomes/index.md).

## 🧩 Výstupy podľa SDLC / V-modelu
Všetkých osem krokov V-modelu je rozpísaných v [Project Outcomes](../project-outcomes/index.md). V prezentácii ich neopakujeme, ukazujeme výsledok.
1. Business požiadavky
2. Top Level Architecture
3. Solution Architecture
4. Analysis
5. Design
6. Implementation
7. Verification & Testing
8. Operation

## 🏆 Finálny produkt
- Zámok s ESP32, klávesnicou, servom a červenou LED. Režim prepíname klávesmi `A` a `B`, nový kód nastavíme klávesom `C`.
- Nástroje na meranie a útok (`tools/attack`), emulátor, dashboard pre projektor (`tools/show`) a 3D stránka s kurzom a touto prezentáciou (`tools/web3d`).
- Merania z reálnej dosky sú v `measurements/RESULTS.md`.

## 🧭 Porovnanie s Project Summary
- Porovnanie plánu a výsledku je v [Project Outcomes](../project-outcomes/index.md). Úprimne v ňom uvádzame aj to, čo chýba: obmedzenie počtu pokusov a zámerne zväčšený únik.

## ⏱️ Časovanie
Cesta „Celá prezentácia" má 15 slajdov a plán asi 11 minút, potom otázky. Najviac času dostane živá ukážka na slajdoch 10 a 11.

| # | Slajd | Čas |
|---:|---|---:|
| 1 | HackLock: čo to je, predmet a tím | 0:30 |
| 2 | Čo vám ukážeme | 0:20 |
| 3 | Dva pokusy. Dvakrát NIE. | 0:45 |
| 4 | Kde sa PIN vlastne kontroluje? | 0:50 |
| 5 | Porovnanie bajt po bajte | 1:05 |
| 6 | Oprava: vždy všetky štyri bajty | 0:50 |
| 7 | Stalo sa to aj mimo školy | 0:55 |
| 8 | Rovnaká rodina, iné miesto | 0:35 |
| 9 | Toto je HackLock | 0:30 |
| 10 | Vyskúšajte si to (živá klávesnica) | 1:00 |
| 11 | 40 pokusov namiesto 10 000 (útok na slabý režim, potom B a útok znova) | 1:30 |
| 12 | Namerané na skutočnej doske | 0:40 |
| 13 | Čo náš zámok nezvládne | 0:40 |
| 14 | Kto sme a čo ďalej | 0:35 |
| 15 | Zdroje | 0:10 |
| | **Spolu** | **10:55** |

## Ako otvoriť prezentáciu
- Z koreňa repozitára: `python3 -m http.server -d tools/web3d/site 8000`, potom `http://localhost:8000/#/talk`.
- Šípky alebo medzerník posúvajú, `P` prepína pitch a celú prezentáciu. Celú obrazovku zapne kláves F11 v prehliadači. Tlačidlom EN prepnete do angličtiny.
- PDF vznikne cez Tlačiť v prehliadači, jeden slajd na stranu.
- Živá ukážka so skutočnou doskou: `cd tools/show` a `python server.py --target serial:COM3:115200 --port 8001`.

## Navigácia
- [↩️ Späť](../index.md)
