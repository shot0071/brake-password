---
# 🧩 Versioning – systém dopĺňa automaticky
fm_version: "1.0.1"

# Dátum buildu – generuje skript
fm_build: "2026-10-26T08:23:37.308025+00:00"

# Poznámka k verzii – voliteľné
fm_version_comment: ""


# 🆔 IDENTITY --------------------------------------------------------

# ID generuje CLI / skript

# Unikátne UUID – generuje skript
guid: "93c0e02c-3c59-4fd5-9d33-165c95c63d8b"


# 🧭 CONTEXT ---------------------------------------------------------

# DAO / doména (knife, sdlc, q12, 7ds...) dopĺňa skript
dao: "sthdf"

# Názov zápisu – dopĺňa používateľ
title: "change log"

# Krátky popis – dopĺňa používateľ (voliteľné)
description: "Zmeny v repozitári HackLock podľa dátumu, z histórie gitu."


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
tags: ["sdlc", "change-management", "changelog"]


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

# 📝 Change Log

Podľa `git log` na vetve `feature/template`, zoskupené podľa dňa.

| Dátum | Kto | Čo sa zmenilo |
|---|---|---|
| 28. 9. 2026 | Mykola | Založil repozitár. |
| 19. 10. 2026 | Nazar, Mykola | Prvý firmvér pre Wokwi (slabá aj zabezpečená kontrola), README a rozsah projektu, odhad ceny. |
| 26. 10. 2026 | Viktor | Prechod na šablónu kurzu, vygenerované sekcie kurzu, prvé diagramy. |
| 31. 10. 2026 | Viktor | Diagramy z Enterprise Architect na stránkach požiadaviek a architektúry, priečinok projektu premenovaný na PRJ-711-HackLock. |
| 2. 11. 2026 | Nazar | Firmvér, emulátor, nástroje na meranie, súbory pre Wokwi a dokumentácia. |
| 7. 11. 2026 | Nazar | Parameter `--secret` pre meranie zabezpečeného režimu. |
| 16. 11. 2026 | Nazar, Viktor | Merania na doske a `selftest.py`, riadok `RESULT` vo firmvéri, `live.py` a `monitor.py`, firmvér predvolene v slabom režime. Fotka zapojenia a výsledky na stránke. |
| 23. 11. 2026 | Nazar | Režim sa prepína za behu klávesmi `A` a `B` alebo príkazmi `MODE VULN` a `MODE SAFE`, `attack.py` dostal `--mode`. |
| 2. 12. 2026 | Viktor | Krabička a modely dielov v OpenSCAD, 3D stránka, logo, postup na GitHub Pages, 3D stránka upravená na prepínač režimu. |
| 3. 12. 2026 | Nazar | Nastavenie nového kódu klávesom `C`, príkaz `PROBE`, dashboard `tools/show` s kartami Live keypad a Human vs machine. |
| 6. 12. 2026 | Viktor | 3D stránka a README pre `PROBE` a nový kód, model v Enterprise Architect, prezentácia v 3D stránke, overené zdroje, stránky Project Outcomes a prezentácií. |

**Navigation:** [⬆️ Up](./index.md) · [🏠 Home](../index.md)
