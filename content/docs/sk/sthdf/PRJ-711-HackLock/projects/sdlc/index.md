---
# 🧩 Versioning – systém dopĺňa automaticky
fm_version: "1.0.1"

# Dátum buildu – generuje skript
fm_build: "2026-10-26T08:23:37.294299+00:00"

# Poznámka k verzii – voliteľné
fm_version_comment: ""


# 🆔 IDENTITY --------------------------------------------------------

# ID generuje CLI / skript

# Unikátne UUID – generuje skript
guid: "02bc9dc8-a961-4b1a-9818-5a2f7533ad03"


# 🧭 CONTEXT ---------------------------------------------------------

# DAO / doména (knife, sdlc, q12, 7ds...) dopĺňa skript
dao: "sthdf"

# Názov zápisu – dopĺňa používateľ
title: "sdlc"

# Krátky popis – dopĺňa používateľ (voliteľné)
description: "Prehľad deviatich fáz vývoja HackLocku, od požiadaviek po riadenie zmien."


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
tags: ["sdlc", "hacklock", "overview"]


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

# 🧭 Project Summary – SDLC v9 (Full Lifecycle)

HackLock je kódový zámok s doskou ESP32, klávesnicou 4x4 a servom, ktoré otvára veko. Má dva režimy. V slabom režime kontrola PIN skončí pri prvej nesprávnej cifre, takže čas odpovede prezradí, koľko cifier sedí. V zabezpečenom režime porovná vždy celý PIN a odpovie po pevnom čase. Notebook meria čas odpovede cez USB a v slabom režime z neho zistí PIN. Útočíme len na vlastné zariadenie, je to učebná pomôcka.

Fázy nižšie opisujú, ako sme projekt robili: čo sme chceli dosiahnuť, čo sme museli overiť, ako je zámok navrhnutý a postavený, ako sme ho testovali, ako sa spúšťa a zverejňuje, čo ešte chýba a ako sme riadili zmeny. Všetky čísla pochádzajú z repozitára, hlavne z `measurements/` a z firmvéru.

## 📂 Etapy SDLC

1️⃣ [**Requirements**](./01-Requirements/index.md) – Zachytenie potrieb, cieľov a očakávaní používateľov.
2️⃣ [**Analysis**](./02-Analysis/index.md) – Analýza uskutočniteľnosti, rizík a alternatív riešenia.
3️⃣ [**Design**](./03-Design/index.md) – Návrh architektúry, dátového modelu a UI/UX.
4️⃣ [**Implementation**](./04-Implementation/index.md) – Realizácia návrhu – kód, konfigurácia, build pipeline.
5️⃣ [**Testing**](./05-Testing/index.md) – Overenie kvality – test cases, QA checklist, výsledky.
6️⃣ [**Deployment**](./06-Deployment/index.md) – Nasadenie riešenia, demo alebo prezentácia MVP.
7️⃣ [**Maintenance**](./07-Maintenance/index.md) – Údržba a drobné vylepšenia po nasadení.
8️⃣ [**Documentation**](./08-Documentation/index.md) – Používateľská a technická dokumentácia.
9️⃣ [**Change Management**](./09-ChangeManagement/index.md) – Riadenie zmien – Change Log, Impact Analysis, CR.

**Navigation:** [🏠 Home](../index.md) · Otvor niektorú z podpriečinkov ↑
