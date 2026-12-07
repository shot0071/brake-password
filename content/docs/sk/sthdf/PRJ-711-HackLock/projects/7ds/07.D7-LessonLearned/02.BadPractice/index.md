---
# 🧩 Versioning – systém dopĺňa automaticky
fm_version: "1.0.1"

# Dátum buildu – generuje skript
fm_build: "2026-10-26T08:23:37.328608+00:00"

# Poznámka k verzii – voliteľné
fm_version_comment: ""


# 🆔 IDENTITY --------------------------------------------------------

# ID generuje CLI / skript

# Unikátne UUID – generuje skript
guid: "2251a4da-2038-497b-9d87-73e903e96062"


# 🧭 CONTEXT ---------------------------------------------------------

# DAO / doména (knife, sdlc, q12, 7ds...) dopĺňa skript
dao: "sthdf"

# Názov zápisu – dopĺňa používateľ
title: "02.BadPractice"

# Krátky popis – dopĺňa používateľ (voliteľné)
description: "Chyby, ktoré sme v projekte HackLock urobili, a ako sme ich opravili."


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
tags: ["7ds", "lessons-learned", "bad-practice"]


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

# Bad Practice

| Čo sme spravili zle | Čo sa stalo | Oprava |
|---|---|---|
| Firmvér porovnával len prvé 4 znaky a dĺžku nekontroloval | `13790` otvoril zámok, našli sme to pri kontrole kódu | `timedCheck` vyžaduje presne 4 znaky |
| Útok skenoval príkazom `TRY` | pri správnej cifre na poslednej pozícii sa pohlo servo a čas skočil o 31 ms (`measurements/run-recover.log`) | príkaz `PROBE` s rovnakým časovaním bez serva |
| Bzučiak je vo firmvéri na GPIO 5 | ESP32 tento pin číta pri štarte, pripojený bzučiak môže štart ovplyvniť | bzučiak nie je osadený, pin treba zmeniť alebo vypnúť |
| Dokumentácia zaostala za kódom | po prepínači za behu ešte opisovala `#define VULNERABLE`, zelenú LED a orezaný priemer | zosúladené 6. 12. 2026, platí kód |
| Priečinok `7Ds` a v nastavení Docusauru `7ds` | na Linuxe sa stránka nezostavila, lebo názvy súborov rozlišujú veľké a malé písmená | opravené v `sidebars.ts` (commit `600a11a`) |

**Navigation:** [⬆️ Up](../index.md) · [🏠 Home](../../index.md)
