---
# 🧩 Versioning – systém dopĺňa automaticky
fm_version: "1.0.1"

# Dátum buildu – generuje skript
fm_build: "2026-10-26T08:23:37.291719+00:00"

# Poznámka k verzii – voliteľné
fm_version_comment: ""


# 🆔 IDENTITY --------------------------------------------------------

# ID generuje CLI / skript

# Unikátne UUID – generuje skript
guid: "b955a268-588e-4c64-8627-f967cabacacb"


# 🧭 CONTEXT ---------------------------------------------------------

# DAO / doména (knife, sdlc, q12, 7ds...) dopĺňa skript
dao: "sthdf"

# Názov zápisu – dopĺňa používateľ
title: "Project Summary"

# Krátky popis – dopĺňa používateľ (voliteľné)
description: "Zhrnutie projektu HackLock: tím, motivácia, cieľ, riešenie, plán a riziká"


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
modified: "2026-12-06 17:43"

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

# 📝 Project Summary

## 🔖 Identifikácia
## 1️⃣ Názov projektu
- **Názov projektu:** PRJ-711-HackLock (ST-003, ST-005, ST-028)
- **Stručný popis:** Kódový zámok s klávesnicou na ESP32, na ktorom si študent vyskúša časový útok. Zámok má dva režimy kontroly PIN, slabý a zabezpečený, takže únik sa dá zmerať a potom opraviť na skutočnej doske.

## 2️⃣ Členovia tímu

| ST ID | Meno | Rola v tíme | Kompetencie |
|-------|------|-------------|-------------|
| ST-003 | Nazar Bohach ([devNazarBohach](https://github.com/devNazarBohach)) | Firmvér a bezpečnosť | firmvér pre ESP32, nástroje na meranie a útok |
| ST-028 | Mykola Malesh ([MykolaMalesh](https://github.com/MykolaMalesh)) | Výroba a krabička | návrh krabičky v OpenSCAD |
| ST-005 | Viktor Hutsuliak ([Vtoshik](https://github.com/Vtoshik)) | Dokumentácia, 7Ds, diagramy a 3D stránka | dokumentácia, model v Enterprise Architect, GitHub |

## 3️⃣ Motivácia tímu
Chceli sme postaviť niečo, čoho sa dá dotknúť, nie ďalší projekt, ktorý existuje len ako kód. HackLock spája softvér s hardvérom: firmvér, elektroniku a fyzickú krabičku, takže každý z nás robí to, čo ho baví.

Zaujala nás aj téma. Rozdiel v čase odpovede nikto nevidí, kým ho nezmeria. Na vlastnom zariadení sa dá ukázať, odmerať a opraviť, a to je lepší spôsob učenia ako čítať o ňom v učebnici.

## 4️⃣ Cieľ a pridaná hodnota projektu
- Cieľ: urobiť rozdiel v čase odpovede viditeľným a merateľným a potom ukázať, že oprava ho odstráni.
- Úspech spoznáme podľa toho, že nástroj z času odpovede zistí PIN cifru po cifre v slabom režime a v zabezpečenom režime ho nezistí.
- Pridaná hodnota: študent si útok aj opravu vyskúša na jednom zariadení a vidí ich na vlastné oči.

## 5️⃣ Popis riešenia
HackLock je malá krabička s klávesnicou. Používateľ zadá PIN. Ak je správny, servo otvorí veko. Pri zlom PIN sa rozsvieti červená LED. Zaujímavé je, ako firmvér PIN kontroluje:

- V slabom režime porovnáva zadaný PIN s tajným znak po znaku a skončí pri prvom nesprávnom znaku. Čas odpovede tak závisí od počtu správnych znakov na začiatku.
- V zabezpečenom režime porovná vždy celý PIN a odpovie po pevnom čase, takže čas odpovede nič neprezrádza.

Režim sa prepína za chodu klávesmi `A` a `B`. Notebook meria čas odpovede cez sériovú linku a pri slabom režime z neho zistí PIN. Tá istá chyba v porovnávaní sa v praxi objavila napríklad v Google Keyczar a v knižniciach OpenID.

Rozsah: HackLock je učebná pomôcka. Ukazuje známu triedu zraniteľností na našom vlastnom zariadení a je určený na výuku a samoštúdium.

## 6️⃣ Projektový plán
- Predpokladaný stav v čase prezentácie: funkčný zámok na doske, merania, dokumentácia a 3D stránka.
- Hlavné míľniky:
  - [x] Príprava: rozsah projektu a prvý náčrt v simulácii Wokwi (19. 10.)
  - [x] Implementácia: firmvér a nástroje (2. 11.), prepínanie režimov za chodu (23. 11.)
  - [x] Testovanie: merania na doske a samotest na emulátore (16. 11.)
  - [ ] Prezentácia: pitch aj záverečná prezentácia sú pripravené v 3D stránke

### 📅 Míľniky a výstupy
- Do januára dodáme:
  - [x] funkčný zámok na doske
  - [x] prezentáciu
  - [x] dokumentáciu (README, SDLC, 7Ds, článok KNIFE)

## 7️⃣ Zákazník a hodnoty
- Používateľmi sú študenti a učitelia, ktorí sa učia o bezpečnosti zariadení.
- Dostanú možnosť vidieť, zmerať a opraviť zraniteľnosť na fyzickom zariadení, nie len čítať o nej.

## 8️⃣ Očakávané výstupy
- Dokumentácia: README, návod na zapojenie a použitie, SDLC, 7Ds, KNIFE článok.
- Artefakty: zámok HackLock, firmvér s dvomi režimami, nástroje na meranie a útok, emulátor, 3D stránka a dashboard na ukážku útoku.

## 📚 Kontext
- Článok KNIFE: [Časový útok na porovnanie PIN](../knowledge-contribution/index.md).
- Skutočné prípady, na ktoré sa odvolávame: Brumley a Boneh (2003), Xbox 360 (2007), Google Keyczar (2009), knižnice OpenID (2010), Meltdown a Spectre (2018) a GoFetch (2024). Odkazy sú v `docs/talk/SOURCES.md` v repozitári.

## 🧭 Riziká a závislosti
- Dodanie dielov a rozpočet. Diely sme kupovali sami, jedna súprava vyjde asi na 25 až 30 €.
- Šum na USB. Rozdiel v čase pri skorom ukončení porovnania je na ESP32 omnoho menší než šum, preto je v slabom režime po každej správnej cifre pauza 1,5 ms. Metódu sme najprv overili na emulátore.
- Spolupráca v tíme. Máme jasné roly a zmeny idú cez vetvy v repozitári.
- Závisíme od dosky ESP32, USB spojenia a knižníc Keypad a ESP32Servo.

## 9️⃣ Reflexia a ďalšie kroky
Čo sme sa naučili: ako sa chyba v porovnávaní prejaví v čase odpovede, prečo pri meraní treba veľa opakovaní a medián, a ako sa takýto únik opravuje.

Ako by sa projekt mohol rozvíjať: obmedzenie počtu pokusov, meranie neumelo zväčšeného úniku počítadlom taktov procesora a detektor človeka a automatu.

## Navigácia
- [↩️ Späť](../index.md)
