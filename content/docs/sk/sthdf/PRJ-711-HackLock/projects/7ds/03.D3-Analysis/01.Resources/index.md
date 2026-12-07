---
# 🧩 Versioning – systém dopĺňa automaticky
fm_version: "1.0.1"

# Dátum buildu – generuje skript
fm_build: "2026-10-26T08:23:37.325790+00:00"

# Poznámka k verzii – voliteľné
fm_version_comment: ""


# 🆔 IDENTITY --------------------------------------------------------

# ID generuje CLI / skript

# Unikátne UUID – generuje skript
guid: "5df79d1e-b198-4c48-b398-be805f3e1ff1"


# 🧭 CONTEXT ---------------------------------------------------------

# DAO / doména (knife, sdlc, q12, 7ds...) dopĺňa skript
dao: "sthdf"

# Názov zápisu – dopĺňa používateľ
title: "01.Resources"

# Krátky popis – dopĺňa používateľ (voliteľné)
description: "Diely, rozpočet, softvér a zdroje, z ktorých je HackLock postavený."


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
tags: ["7ds", "analysis", "resources"]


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

# Resources

## Diely a cena

| Diel | Cena podľa README |
|---|---|
| ESP32 DevKit | 5 až 8 € |
| membránová klávesnica 4x4 | 1 až 2 € |
| servo SG90 | 2 až 3 € |
| LED, odpory, káble, nepájivé pole | 3 až 5 € |
| bzučiak | asi 1 € (na našej doske nie je osadený) |
| spolu podľa README | asi 25 až 30 € |

Zapojenie a piny sú v `docs/WIRING.md`.

## Softvér a nástroje

Arduino IDE s jadrom ESP32 a knižnicami Keypad a ESP32Servo, Python 3 s pyserial a matplotlib, OpenSCAD, Enterprise Architect, Wokwi a šablóna kurzu s Docusaurom. Podrobne na stránke [Used Technologies](../../../sdlc/04-Implementation/used-technologies.md).

## Zdroje k skutočným útokom

Overené 6. decembra 2026, zoznam s citátmi je v `docs/talk/SOURCES.md`:

- Brumley a Boneh, [Remote Timing Attacks are Practical](https://www.usenix.org/legacy/event/sec03/tech/brumley/brumley_html/index.html), USENIX Security 2003
- [Free60, Timing Attack](https://free60.org/Timing_Attack/) (komunitná wiki) a [MITRE EMB3D TID-330](https://emb3d.mitre.org/threats/TID-330), Xbox 360
- [Keyczar advisory](https://groups.google.com/g/keyczar-discuss/c/VXHsoJSLKhM), máj 2009
- [openid-security](https://lists.openid.net/pipermail/openid-security/2010-July/001160.html), júl 2010
- [Meltdown](https://meltdownattack.com/meltdown.pdf), [Spectre](https://meltdownattack.com/spectre.pdf), [GoFetch](https://www.usenix.org/conference/usenixsecurity24/presentation/chen-boru)

**Navigation:** [⬆️ Up](../index.md) · [🏠 Home](../../index.md)
