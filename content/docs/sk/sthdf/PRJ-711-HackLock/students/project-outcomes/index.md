---
# 🧩 Versioning – systém dopĺňa automaticky
fm_version: "1.0.1"

# Dátum buildu – generuje skript
fm_build: "2026-10-26T08:23:37.290191+00:00"

# Poznámka k verzii – voliteľné
fm_version_comment: ""


# 🆔 IDENTITY --------------------------------------------------------

# ID generuje CLI / skript

# Unikátne UUID – generuje skript
guid: "d50badaf-ced3-4075-865b-e304399890b4"


# 🧭 CONTEXT ---------------------------------------------------------

# DAO / doména (knife, sdlc, q12, 7ds...) dopĺňa skript
dao: "sthdf"

# Názov zápisu – dopĺňa používateľ
title: "Project Outcomes"

# Krátky popis – dopĺňa používateľ (voliteľné)
description: "Čo tím HackLock reálne dodal: stav, výstupy podľa V-modelu a porovnanie s plánom"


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
modified: "2026-10-26 09:23"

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

# 📦 Project Outcomes

Repozitár projektu: [github.com/shot0071/brake-password](https://github.com/shot0071/brake-password)

## 🔖 Stav projektu
HackLock funguje na reálnej doske. Na slabom firmvéri zistíme PIN `1379` z času odpovede, jednu cifru po druhej. Na zabezpečenom firmvéri trvá odpoveď pri každom pokuse rovnako dlho, takže útok nič nezíska.

Čo funguje:
- Klávesnica 4x4, servo SG90 zdvihne veko a červená LED sa rozsvieti pri zlom PIN.
- Obe verzie kontroly PIN sú v jednom programe. Za chodu ich prepíname klávesom `A` (slabá) a `B` (zabezpečená). Klávesom `C` nastavíme nový kód.
- Kryt je vytlačený a zámok je v ňom zložený a nastavený.
- Skripty na meranie a útok, emulátor, živý dashboard pre projektor a interaktívna 3D stránka.

Čo ešte nie je hotové:
- Bzučiak nie je osadený.
- Režim s počítadlom taktov procesora a detektor človek proti automatu (ML, úroveň A) zatiaľ existujú len v pláne.
- Zabezpečená verzia nebráni hrubej sile. Počet pokusov nie je obmedzený, takže všetkých 10 000 PIN sa dá vyskúšať.

## 🧩 Výstupy podľa SDLC / V-modelu
1. **Business požiadavky.** Vzdelávací zámok, na ktorom si študent odmeria a opraví časový postranný kanál. Požiadavky R1 až R8 sú v diagrame požiadaviek, rozsah projektu je v `docs/scope.md`.
2. **Top Level Architecture.** Notebook s Pythonom a ESP32 spojené cez USB sériovú linku. Diagram komponentov je v `projects/sdlc/03-Design`.
3. **Solution Architecture.** ESP32 DevKit, klávesnica, servo na GPIO 18, červená LED na GPIO 21 a kryt. Diagram nasadenia a diagram tried firmvéru sú tiež v `03-Design`.
4. **Analysis.** Namerali sme medián času odpovede pre 0 až 4 správne cifry (20 vzoriek na kandidáta). Rozbor je v `measurements/RESULTS.md`.
5. **Design.** Parametrický kryt v OpenSCAD (175 × 105 × 80 mm, servo na osi pántu), ktorý sme vytlačili, model v Enterprise Architect a zapojenie v `docs/WIRING.md`.
6. **Implementation.** Firmvér `firmware/hacklock/hacklock.ino`, nástroje `tools/attack`, emulátor `tools/emulator`, dashboard `tools/show` a 3D stránka `tools/web3d`.
7. **Verification & Testing.** Samotest na emulátore a merania na reálnej doske. Výsledky sú nižšie.
8. **Operation.** Postup od nahratia firmvéru po útok je v `docs/USAGE.md`. Na prezentáciu slúži dashboard `tools/show`.

## 🏆 Finálny produkt

![Zámok zapojený na nepájivom poli](../../projects/sdlc/04-Implementation/img/breadboard.jpg)

Zámok zapojený na nepájivom poli: ESP32, klávesnica, servo a červená LED.

### Meranie na reálnej doske
Medián času odpovede v mikrosekundách podľa počtu správnych cifier na začiatku:

| správne cifry | slabý firmvér | zabezpečený firmvér |
|---:|---:|---:|
| 0 | 2 921 | 10 788 |
| 1 | 4 066 | 10 793 |
| 2 | 5 928 | 10 377 |
| 3 | 7 062 | 10 345 |
| 4 (celý PIN) | 39 189 | 38 888 |

Slabý firmvér rastie po schodoch, približne o 1,1 až 1,9 ms na každú správnu cifru. Zabezpečený je pri 0 až 3 cifrách rovný. Skok pri štyroch cifrách je rovnaký pri oboch a pravdepodobne ho spôsobuje otvorenie zámku (servo, LED), nie porovnávanie PIN.

![Čas odpovede podľa počtu správnych cifier](../../projects/sdlc/05-Testing/img/board-leak.png)

Skript `attack.py recover` našiel na slabom firmvéri PIN `1379` a overil ho príkazom `TRY 1379`. V ukážke s reálnou doskou útok na zabezpečený režim PIN nenašiel.

### Interaktívna 3D stránka
Stránka v `tools/web3d` ukazuje krabičku v 3D, na klávesnici sa dá zadať PIN, servo otvorí veko a simulovaný útok sa dá spustiť na oboch firmvéroch. Má aj kurz s kapitolami a otázkami. Časy a fyzika na nej sú simulácia a je to na stránke vyznačené.

![3D stránka HackLock](img/web-viewer.png)

Spustenie: `python3 -m http.server -d tools/web3d/site 8000` a potom `http://localhost:8000`.

### Čestná poznámka
Slabý firmvér po každej správnej cifre zámerne počká 1,5 ms (`LEAK_US`). Skutočný rozdiel pri skorom ukončení porovnania je na ESP32 rádovo desiatky nanosekúnd, čo je hlboko pod šumom USB. Bez tohto predĺženia by sa útok cez USB nedal ukázať.

## 🧭 Porovnanie s Project Summary
Kritériá úspechu z `docs/scope.md`:

| Kritérium | Stav | Dôkaz |
|---|---|---|
| Rozdiel času medzi správnou a nesprávnou cifrou je merateľný a opakovateľný | splnené | tabuľka vyššie |
| Nástroj nájde 4-ciferný PIN oveľa rýchlejšie ako hrubá sila | splnené | najviac 40 meraní namiesto 10 000 PIN, `recover` našiel `1379` |
| Na zabezpečenom firmvéri rozdiel zmizne a nástroj zlyhá | splnené | zabezpečené časy sú rovné, útok PIN nenašiel |
| Cudzí človek postaví zámok len z repozitára | čiastočne | README, `USAGE.md` a `WIRING.md` existujú, ešte to nikto mimo tímu nevyskúšal |

Výstupy z plánu:

| Výstup | Stav |
|---|---|
| Funkčný hardvér | hotovo, aj s vytlačeným krytom |
| Obe verzie firmvéru v repozitári | hotovo |
| Emulátor, merací nástroj, ukážkové dáta a grafy | hotovo |
| Dokumentácia | README, USAGE, WIRING, diagramy a model EA sú hotové, 7Ds sa dopĺňa |
| Ukážka na živo | na prezentácii, na doske a v 3D stránke |
| Pitch (5 až 7 min) a finálna prezentácia (10 až 12 min) | v príprave |

Nad rámec plánu pribudli živý dashboard pre projektor, interaktívna 3D stránka s kurzom, prepínanie režimov za chodu a zmena kódu na klávesnici.

## Navigácia
- [↩️ Späť](../index.md)
