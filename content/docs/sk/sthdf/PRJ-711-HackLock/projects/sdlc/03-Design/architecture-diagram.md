---
# 🧩 Versioning – systém dopĺňa automaticky
fm_version: "1.0.1"

# Dátum buildu – generuje skript
fm_build: "2026-10-26T08:23:37.315264+00:00"

# Poznámka k verzii – voliteľné
fm_version_comment: ""


# 🆔 IDENTITY --------------------------------------------------------

# ID generuje CLI / skript

# Unikátne UUID – generuje skript
guid: "fc6837a0-5c2c-4cfa-bfb8-47b5d57f4d73"


# 🧭 CONTEXT ---------------------------------------------------------

# DAO / doména (knife, sdlc, q12, 7ds...) dopĺňa skript
dao: "sthdf"

# Názov zápisu – dopĺňa používateľ
title: "architecture diagram"

# Krátky popis – dopĺňa používateľ (voliteľné)
description: "Komponenty, nasadenie, triedy a správanie HackLocku z modelu v Enterprise Architect."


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
tags: ["sdlc", "design", "architecture", "uml"]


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

# 🏗️ Architecture Diagram

Diagramy sú z nášho modelu v Enterprise Architect (`docs/uml/HackLock.qea`). Systém tvorí firmvér na ESP32 a nástroje na notebooku, ktoré cez sériovú linku posielajú pokusy a merajú čas odpovede.

## Komponenty
Na notebooku beží Python 3 s knižnicou pyserial. V modeli sú to komponenty `AttackScript`, `TimingCollector` a `AnalysisAndPlots`, v kóde súbory `tools/attack/attack.py` a `tools/attack/plot.py`. Vo firmvéri sú komponenty `KeypadInput`, `SerialCommandInput`, `PinChecker`, `LockActuator`, `ErrorIndicator` a `AttemptHandler`. `ResponsePadder` pracuje len v zabezpečenom režime. `MlDetector` a `CycleCounter` sú len plánované.

![Komponenty](./img/components.png)

## Nasadenie a zapojenie
Notebook je s doskou ESP32 DevKit spojený káblom USB, sériová linka beží na 115200 baud. K doske je pripojená klávesnica 4x4, servo SG90 na GPIO 18 a červená LED na GPIO 21. Bzučiak nie je zapojený. Všetko je zložené v krabičke vytlačenej podľa návrhu v OpenSCAD.

Tento obrázok sme nakreslili podľa skutočného zapojenia. Model v Enterprise Architect ešte ukazuje aj diely, ktoré na doske nie sú.

![Nasadenie a zapojenie](./img/nasadenie-a-zapojenie.png)

## Triedy firmvéru
Model ukazuje `HackLockController` a rozhranie `PinChecker` s dvoma implementáciami, `VulnerablePinChecker` pre slabý režim a `ConstantTimePinChecker` pre zabezpečený. Je to logický pohľad. V skutočnom firmvéri je to jedna funkcia `checkPin` a premenná `vulnerable`, ktorá vyberá jednu z dvoch vetiev.

![Triedy firmvéru](./img/firmware-classes.png)

## Správanie
### Stavový automat zámku
![Stavový automat zámku](./img/state-machine-lock.png)

### Zadanie PIN na klávesnici
![Sekvencia zadania PINu](./img/sequence-enter-pin.png)

### Spracovanie pokusu
![Aktivita spracovania pokusu](./img/activity-handle-attempt.png)

### Útok na slabý režim
![Sekvencia útoku na slabý režim](./img/sequence-attack-learning.png)

Aktivitu útoku v modeli zatiaľ nezobrazujeme. Píše sa v nej, že útok berie orezaný priemer, ale `tools/attack/attack.py` berie medián. Diagram treba opraviť, je to zapísané v [Improvement Log](../07-Maintenance/improvement-log.md).

### Rovnaký útok na zabezpečený režim
![Sekvencia útoku na zabezpečený režim](./img/sequence-attack-hardened.png)

**Navigation:** [⬆️ Up](./index.md) · [🏠 Home](../index.md)
