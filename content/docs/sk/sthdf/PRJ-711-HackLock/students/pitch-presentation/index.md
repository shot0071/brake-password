---
# 🧩 Versioning – systém dopĺňa automaticky
fm_version: "1.0.1"

# Dátum buildu – generuje skript
fm_build: "2026-10-26T08:23:37.292756+00:00"

# Poznámka k verzii – voliteľné
fm_version_comment: ""


# 🆔 IDENTITY --------------------------------------------------------

# ID generuje CLI / skript

# Unikátne UUID – generuje skript
guid: "9e6d6f4f-d3ec-4cb5-a74e-9978a7c0f4cb"


# 🧭 CONTEXT ---------------------------------------------------------

# DAO / doména (knife, sdlc, q12, 7ds...) dopĺňa skript
dao: "sthdf"

# Názov zápisu – dopĺňa používateľ
title: "pitch presentation"

# Krátky popis – dopĺňa používateľ (voliteľné)
description: "Pitch HackLocku: problém, riešenie, tím a výzva na 5 až 7 minút, s prezentáciou priamo v 3D stránke"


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

# 🎤 Pitch Presentation

Pitch pre predmet Systémové myslenie v IT (SMVIT). Prezentácia beží priamo v našej 3D stránke, takže slajdy, model zámku, klávesnica aj útok sú na jednom mieste. Pitch je skrátená cesta tej istej prezentácie.

## 1. Problém
- Kontrola PIN, ktorá skončí pri prvej nesprávnej cifre, prezradí časom odpovede, koľko cifier sedí. Tomu sa hovorí časový útok alebo útok cez čas odpovede. Je to postranný kanál.
- Nie je to len školský príklad. Rovnakú chybu mali Google Keyczar v roku 2009 a knižnice OpenID v roku 2010. Zdroje sú v `docs/talk/SOURCES.md`.

## 2. Riešenie
- HackLock je zámok s ESP32, klávesnicou a servom. Klávesom `A` zapneme slabý režim, klávesom `B` zabezpečený.
- Notebook meria čas odpovede cez USB a zo slabého režimu zistí PIN `1379` cifru po cifre. V zabezpečenom režime útok zlyhá.

## 3. Hodnota
- Študent si útok aj opravu vyskúša na jednom zariadení a vidí to na vlastné oči, nie len vo vzorci.
- Učiteľ má hotovú hodinu: zámok, 3D stránku s kurzom a prezentáciu.

## 4. Biznis model
- Súprava pre školské laboratórium: doska, klávesnica, servo, krabička a kurz. Diely stoja asi 25 až 30 € na kus podľa rozpočtu v README.

## 5. Tím
| Člen | Rola |
|---|---|
| Nazar Bohach | firmvér a bezpečnosť |
| Mykola Malesh | výroba a krabička |
| Viktor Hutsuliak | dokumentácia, diagramy a 3D stránka |

## 6. Call to action
- Kód, návod na zapojenie a model krabičky sú v repozitári. Radi odpovieme na otázky.

## 🛠️ Štruktúra pitchu
Cesta „Pitch" v prezentácii má 9 slajdov. Časy sú plán, nie stopky. Čísla slajdov sú poradie v celej prezentácii.

| # | Slajd | Čas |
|---:|---|---:|
| 1 | HackLock: čo to je, predmet a tím | 0:20 |
| 3 | Dva pokusy. Dvakrát NIE. | 0:35 |
| 4 | Kde sa PIN vlastne kontroluje? | 0:40 |
| 7 | Stalo sa to aj mimo školy | 0:40 |
| 9 | Toto je HackLock | 0:20 |
| 10 | Vyskúšajte si to (živá klávesnica) | 0:50 |
| 11 | 40 pokusov namiesto 10 000 (útok, potom B a útok znova) | 1:20 |
| 14 | Kto sme a čo ďalej | 0:30 |
| 15 | Zdroje | 0:05 |
| | **Spolu** | **5:20** |

## ⏱️ Časovanie
- Plán je 5 minút 20 sekúnd, rezerva do 7 minút.
- 2 až 3 minúty na otázky.

## 📊 Podklady
- Prezentácia: z koreňa repozitára spustite `python3 -m http.server -d tools/web3d/site 8000` a otvorte `http://localhost:8000/#/talk`. Dá sa otvoriť aj tlačidlom Present v hornej lište.
- Jazyk sa prepína tlačidlom EN alebo SK. Predvolená je slovenčina.
- Kláves `P` prepína medzi pitchom a celou prezentáciou. Celú obrazovku zapne kláves F11 v prehliadači.
- PDF: v prehliadači Tlačiť a Uložiť ako PDF. Každý slajd vyjde na jednu stranu.
- Ukážka so skutočnou doskou: `cd tools/show` a `python server.py --target serial:COM3:115200 --port 8001`.

## 🧭 Tipy
- Jedna hlavná myšlienka na slajd.
- Živé slajdy 9 až 11 sú simulácia podľa firmvéru. Na skutočnú dosku prepnite na `tools/show`.

## Navigácia
- [↩️ Späť](../index.md)
