---
# 🧩 Versioning – systém dopĺňa automaticky
fm_version: "1.0.1"

# Dátum buildu – generuje skript
fm_build: "2026-10-26T08:23:37.310230+00:00"

# Poznámka k verzii – voliteľné
fm_version_comment: ""


# 🆔 IDENTITY --------------------------------------------------------

# ID generuje CLI / skript

# Unikátne UUID – generuje skript
guid: "1e2ca197-e9e3-4ca9-8658-ba1fef98e5ed"


# 🧭 CONTEXT ---------------------------------------------------------

# DAO / doména (knife, sdlc, q12, 7ds...) dopĺňa skript
dao: "sthdf"

# Názov zápisu – dopĺňa používateľ
title: "release procedure"

# Krátky popis – dopĺňa používateľ (voliteľné)
description: "Ako pracujeme s vetvami, ako zverejníme 3D stránku a ako sa vrátime k predošlej verzii."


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
tags: ["sdlc", "deployment", "git", "release"]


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

# 🚀 Release Procedure

## Vetvy

| Vetva | Na čo |
|---|---|
| `main` | firmvér, nástroje a merania. Mení ju tím firmvéru. Z ostatných vetiev do nej nič nepíšeme. |
| `feature/template` | šablóna kurzu, dokumentácia, 3D stránka a prezentácia. Zmeny z `main` sem pravidelne zlučujeme (`git merge origin/main`). |
| `gh-pages` | len obsah `tools/web3d/site`, pre GitHub Pages |

Verzie neoznačujeme tagmi. Verzia je commit, firmvér a nástroje sa menia spolu v jednom commite (príklad je na stránke [Change Request](../09-ChangeManagement/change-request.md)).

## Zverejnenie 3D stránky

Priečinok `tools/web3d/site` je hotový statický web aj so zostaveným modelom. Z koreňa repozitára, na vetve s 3D stránkou:

```bash
git subtree push --prefix tools/web3d/site origin gh-pages
```

Potom niekto s právami správcu v nastaveniach repozitára (Settings, Pages) zvolí „Deploy from a branch“, vetvu `gh-pages` a priečinok `/ (root)`. Novšiu verziu zverejníme tak, že zmeny commitneme a príkaz spustíme znova.

## Návrat k predošlej verzii

Keď nová verzia 3D stránky nefunguje, vrátime vetvu `gh-pages` na predošlý commit:

```bash
git fetch origin gh-pages
git log --oneline origin/gh-pages
git push --force origin <predošlý-commit>:gh-pages
```

Pri firmvéri stačí nahrať `hacklock.ino` zo staršieho commitu. Kód zámku sa po reštarte aj tak vráti na `1379`.

**Navigation:** [⬆️ Up](./index.md) · [🏠 Home](../index.md)
