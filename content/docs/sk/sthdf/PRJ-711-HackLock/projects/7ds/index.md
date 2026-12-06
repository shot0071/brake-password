---
# 🧩 Versioning – systém dopĺňa automaticky
fm_version: "1.0.1"

# Dátum buildu – generuje skript
fm_build: "2026-10-26T08:23:37.295803+00:00"

# Poznámka k verzii – voliteľné
fm_version_comment: ""


# 🆔 IDENTITY --------------------------------------------------------

# ID generuje CLI / skript

# Unikátne UUID – generuje skript
guid: "faaf5aef-fbdc-426e-82e2-da6154f598e5"


# 🧭 CONTEXT ---------------------------------------------------------

# DAO / doména (knife, sdlc, q12, 7ds...) dopĺňa skript
dao: "sthdf"

# Názov zápisu – dopĺňa používateľ
title: "7ds"

# Krátky popis – dopĺňa používateľ (voliteľné)
description: "Rozcestník 7Ds pre projekt HackLock: riadenie, motivácia, analýza, návrh, realizácia, testy a poučenia."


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
tags: ["7ds", "hacklock", "overview"]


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

# 7Ds – Navigačný rozcestník

HackLock je kódový zámok s ESP32, ktorý v slabom režime prezradí PIN časom odpovede a v zabezpečenom režime nie. Útočíme len na vlastné zariadenie. Projekt opisujeme dvakrát: fázy vývoja sú v [SDLC](../sdlc/index.md), riadenie projektu, motivácia, analýza a poučenia sú tu v 7Ds. Pri návrhu, implementácii a testovaní 7Ds len odkazuje na SDLC, aby sa text neopakoval.

## 📂 Hlavné disciplíny
| # | Disciplína | Čo tam nájdeš |
|---|-------------|--------|
| 1️⃣ | [**D1 – Management**](./01.D1-Management/index.md) | ciele, míľniky, rozhodnutia, evidencia práce, publikovanie |
| 2️⃣ | [**D2 – Motivation**](./02.D2-Motivation/index.md) | pre koho zámok robíme a čo od neho potrebujú |
| 3️⃣ | [**D3 – Analysis**](./03.D3-Analysis/index.md) | diely, rozpočet, nástroje a zdroje |
| 4️⃣ | [**D4 – Design**](./04.D4-Design/index.md) | návrh zámku a protokolu |
| 5️⃣ | [**D5 – Implementation**](./05.D5-Implementation/index.md) | firmvér, nástroje a 3D stránka |
| 6️⃣ | [**D6 – Verification & Testing**](./06.D6-Verification-Testing/index.md) | merania na doske a testy na emulátore |
| 7️⃣ | [**D7 – Lessons Learned**](./07.D7-LessonLearned/index.md) | čo sa osvedčilo, čo nie a čo ďalej |

**Navigation:** [🏠 Home](../index.md)
