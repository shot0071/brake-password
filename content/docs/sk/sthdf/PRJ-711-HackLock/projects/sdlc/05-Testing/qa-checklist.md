---
# 🧩 Versioning – systém dopĺňa automaticky
fm_version: "1.0.1"

# Dátum buildu – generuje skript
fm_build: "2026-10-26T08:23:37.318844+00:00"

# Poznámka k verzii – voliteľné
fm_version_comment: ""


# 🆔 IDENTITY --------------------------------------------------------

# ID generuje CLI / skript

# Unikátne UUID – generuje skript
guid: "aa211d8c-26dc-48c9-a2b1-69212948bd75"


# 🧭 CONTEXT ---------------------------------------------------------

# DAO / doména (knife, sdlc, q12, 7ds...) dopĺňa skript
dao: "sthdf"

# Názov zápisu – dopĺňa používateľ
title: "qa checklist"

# Krátky popis – dopĺňa používateľ (voliteľné)
description: "Kontrolný zoznam z plánu projektu a stav každej položky."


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
tags: ["sdlc", "testing", "qa"]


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

# ✅ QA Checklist

Body 0 až 9 sú z plánu projektu (`docs/hacklock-context.md`, časť 5), kritériá úspechu z `docs/scope.md`. Stav je podľa toho, čo je v repozitári.

## Plán zámku

| # | Bod | Stav | Dôkaz alebo čo chýba |
|---|---|---|---|
| 0 | Blink na ESP32 | bez záznamu | v repozitári nie je |
| 1 | Klávesnica vypíše všetkých 16 kláves | hotové | test `sketch_nov08a`, rozloženie prepísané vo firmvéri |
| 2 | Výstupy fungujú | čiastočne | servo a červená LED áno, bzučiak nie je zapojený |
| 3 | Logika zámku | hotové | `1379` otvorí, zlý PIN dostane `NO` |
| 4 | Sériový protokol | hotové | `TRY`, `PROBE`, `MODE`, `RESET` |
| 5 | Únik viditeľný (histogramy pre 0 a 3 správne cifry oddelené o viac ako 3σ) | čiastočne | schody namerané na doske, histogramy s 3σ sme nerobili |
| 6 | Útok nájde PIN 5-krát z 5 | čiastočne | na doske je zaznamenaný 1 úspešný beh (`measurements/run-recover.log`), na emulátore prešiel každý beh, ktorý sme spustili |
| 7 | Obrana funguje | čiastočne | na doske je čas rovný, útok na zabezpečený režim na doske nie je zaznamenaný, na emulátore útok zlyhá |
| 8 | Krabička | hotové | vytlačená, zámok je v nej zložený, model v OpenSCAD |
| 9 | Strojové učenie s presnosťou nad 90 % | nehotové | len plán |

## Kritériá úspechu

| Kritérium | Stav |
|---|---|
| Rozdiel v čase medzi správnou a nesprávnou cifrou je merateľný a opakovateľný | splnené, 1,1 až 1,9 ms na cifru na doske |
| Nástroj nájde PIN omnoho rýchlejšie ako hrubá sila | splnené, 600 meraní (40 rôznych pokusov po 15) namiesto až 10 000 kombinácií |
| V zabezpečenom režime ten istý nástroj zlyhá | na emulátore splnené, na doske namerané rovné časy, samotný beh útoku chýba |
| Niekto mimo tímu postaví súpravu len podľa repozitára | neoverené |

**Navigation:** [⬆️ Up](./index.md) · [🏠 Home](../index.md)
