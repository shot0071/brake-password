---
# 🧩 Versioning – systém dopĺňa automaticky
fm_version: "1.0.1"

# Dátum buildu – generuje skript
fm_build: "2026-10-26T08:23:37.337885+00:00"

# Poznámka k verzii – voliteľné
fm_version_comment: ""


# 🆔 IDENTITY --------------------------------------------------------

# ID generuje CLI / skript

# Unikátne UUID – generuje skript
guid: "107feb49-16c8-47bb-bec8-fc0c9255e03e"


# 🧭 CONTEXT ---------------------------------------------------------

# DAO / doména (knife, sdlc, q12, 7ds...) dopĺňa skript
dao: "sthdf"

# Názov zápisu – dopĺňa používateľ
title: "03.SWOT"

# Krátky popis – dopĺňa používateľ (voliteľné)
description: "Silné a slabé stránky, príležitosti a hrozby projektu HackLock."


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
tags: ["7ds", "decisions", "swot"]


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

# SWOT

| Silné stránky | Slabé stránky |
|---|---|
| Útok aj oprava na jednej doske, prepínané jedným klávesom | Únik je naschvál zväčšený, skutočný rozdiel by bol desiatky nanosekúnd (odhad) |
| Merania na skutočnej doske: schody v slabom režime, rovná čiara v zabezpečenom | Merania sú zo 16. 11., pred `PROBE` a prepínačom za behu |
| Emulátor, takže celý postup sa dá vyskúšať bez hardvéru | Zámok nemá limit pokusov, hrubá sila trvá najviac asi 2 minúty (výpočet) |
| Lacné bežné diely, asi 25 až 30 € podľa README | Obrázky z modelu v EA treba znovu exportovať po oprave modelu |

| Príležitosti | Hrozby |
|---|---|
| Rovnakú chybu mali Xbox 360, Keyczar a knižnice OpenID (`docs/talk/SOURCES.md`), téma je známa | Servo pri pohybe môže dosku reštartovať (brown-out) |
| Súprava pre školské laboratóriá | Bzučiak by v zapojení podľa firmvéru sedel na GPIO 5, ktorý ESP32 číta pri štarte |
| Rozšírenie o počítadlo taktov a strojové učenie | Ktokoľvek pri klávesnici zmení režim aj kód |

**Navigation:** [⬆️ Up](../index.md) · [🏠 Home](../../../index.md)
