---
# 🧩 Versioning – systém dopĺňa automaticky
fm_version: "1.0.1"

# Dátum buildu – generuje skript
fm_build: "2026-10-26T08:23:37.291221+00:00"

# Poznámka k verzii – voliteľné
fm_version_comment: ""


# 🆔 IDENTITY --------------------------------------------------------

# ID generuje CLI / skript

# Unikátne UUID – generuje skript
guid: "62492117-66f6-49ec-a319-8db2cda31a25"


# 🧭 CONTEXT ---------------------------------------------------------

# DAO / doména (knife, sdlc, q12, 7ds...) dopĺňa skript
dao: "sthdf"

# Názov zápisu – dopĺňa používateľ
title: "Ako zmerať časový únik na ESP32 krok za krokom"

# Krátky popis – dopĺňa používateľ (voliteľné)
description: "Praktický postup na zámku HackLock: zapojenie, firmvér, meranie času odpovede cez USB, obnovenie PIN, graf so schodmi a to isté na emulátore."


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
category: "IT"

# Typ dokumentu (guide, case, tutorial...) – používateľ (voliteľné)
type: "tutorial"

# Priorita (low/medium/high) – voliteľné
priority: ""

# Tagy – odporúča sa 2–6 tagov.
# Typy tagov:
#   - rámce: knife, 7ds, sdlc, q12
#   - účel: tutorial, guide, pattern, case-study
#   - téma: git, backup, ai, communication
#   - úroveň: beginner, intermediate, advanced
tags: ["knife", "tutorial", "esp32", "timing-attack", "measurement", "intermediate"]


# 🌍 LOCALIZATION -----------------------------------------------------

# Jazyk dokumentu – doplní skript podľa štruktúry
locale: "sk"


# 🕒 LIFECYCLE --------------------------------------------------------

# Dátum vytvorenia – generuje skript
created: "2026-10-26 09:23"

# Dátum poslednej úpravy – dopĺňa človek
modified: "2026-12-06 18:00"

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

# 📚 Knowledge Contribution

## 🔖 Názov a stručný popis

**Ako zmerať časový únik na ESP32 krok za krokom**

Praktický postup na našom zámku HackLock: zapojenie, nahratie firmvéru, meranie času odpovede cez USB, obnovenie PIN z času a graf so schodmi. Na konci je ten istý postup na emulátore, ak dosku nemáš. Všetky príkazy sme spustili a výpisy sú skutočné.

Prečo vôbec časový útok funguje, vysvetľuje Viktorov osobný článok „Časový útok na porovnanie PIN: ako funguje a ako ho zastaviť“. Tu ide len o to, ako ho zmerať.

## 🎯 Čo rieši (účel, cieľ)

Medzi „zámok blikne“ a „máme graf, z ktorého je vidieť únik“ je veľa malých krokov a každý sa dá pokaziť: zlý port, otvorený Serial Monitor, doska sa po pripojení reštartuje do iného režimu, servo rozhodí meranie. Tento návod ich prejde v poradí, v akom sme na ne narazili my.

Výsledkom sú dve veci:

1. **PIN `1379` obnovený len z času odpovede** v slabom režime a neúspešný útok v zabezpečenom režime.
2. **Graf so schodmi** z vlastných nameraných dát, ktorý môžeš porovnať s naším.

## 🧩 Ako to rieši (princíp)

Notebook posiela doske cez USB riadok `PROBE 1379` a meria čas od odoslania po prijatie odpovede. Každý pokus zopakuje a vezme medián.

1. **`recover`** hľadá PIN po cifrách. Na prvú pozíciu skúsi 0 až 9, zvyšok doplní nulami a nechá si cifru s najpomalšou odpoveďou. Potom ide na ďalšiu pozíciu.
2. **`measure`** zbiera dáta pre graf. Pre 0, 1, 2, 3 a 4 správne cifry na začiatku poskladá pokus (správny začiatok, jedna zlá cifra, zvyšok nuly) a každý zmeria veľakrát. Výsledok uloží do CSV.
3. **`plot.py`** z CSV nakreslí medián času pre každý počet správnych cifier.

## 🧪 Ako to použiť (aplikácia)

**Krok za krokom:**

1. **Zapoj dosku.** Presné piny sú v [docs/WIRING.md](https://github.com/shot0071/brake-password/blob/main/docs/WIRING.md). Riadky klávesnice idú na GPIO 13, 14, 27 a 26, stĺpce na 25, 33, 32 a 23. Signál serva ide na GPIO 18 a napájanie serva na 5 V (VIN), nie na 3,3 V. Červená LED ide z GPIO 21 cez odpor 220 Ω.

   ![Zámok zapojený na nepájivom poli: ESP32, klávesnica 4x4, servo SG90 a červená LED](./img/zapojenie-na-nepajivom-poli.jpg)

2. **Nahraj firmvér.** V Arduino IDE nainštaluj dosky **esp32** (Espressif) a knižnice **Keypad** a **ESP32Servo**. Otvor `firmware/hacklock/hacklock.ino`, vyber dosku (napríklad ESP32 Dev Module) a port a daj Upload.
3. **Vyskúšaj zámok rukou.** Otvor Serial Monitor na 115200 baud. Doska vypíše `HackLock ready.` Na klávesnici zadaj `1379` a `#`, servo otvorí veko. Zlý PIN rozsvieti červenú LED na 200 ms.
4. **Zatvor Serial Monitor.** Port môže mať otvorený len jeden program.
5. **Spusti útok a meranie** podľa rýchleho návodu nižšie.

Čo doska počúva:

| Kláves alebo príkaz | Čo spraví |
|---|---|
| 4 cifry a `#` | pokus o otvorenie, `*` vymaže zadanie |
| `A` / `MODE VULN` | slabý režim, porovnanie skončí pri prvej chybe |
| `B` / `MODE SAFE` | zabezpečený režim, porovnanie celého PIN a odpoveď po 8 ms |
| `C`, 4 cifry a `#` | nový kód, platí len do reštartu (je len v RAM) |
| `TRY 1234` | pokus cez USB, pri správnom PIN pohne servom |
| `PROBE 1234` | pokus cez USB s rovnakým časovaním, ale bez serva a LED |
| `RESET` | vráti kód na `1379` |

Po prepnutí režimu doska vypíše `MODE: VULNERABLE` alebo `MODE: HARDENED`.

---

## ⚡ Rýchly návod (Top)

Postav sa do priečinka `tools/attack`. Port `COM3` nahraď svojím (na Linuxe napríklad `/dev/ttyUSB0`).

```bash
cd tools/attack
pip install -r requirements.txt

# 1. obnov PIN z času (slabý režim)
python attack.py --target serial:COM3:115200 recover --length 4 --mode vuln

# 2. zmeraj oba režimy, 20 opakovaní na pokus
python attack.py --target serial:COM3:115200 measure --samples 20 --mode vuln --out moje-slaby.csv
python attack.py --target serial:COM3:115200 measure --samples 20 --mode safe --secret 1379 --out moje-zabezpeceny.csv

# 3. nakresli graf
python plot.py moje-slaby.csv moje-zabezpeceny.csv --labels slaby zabezpeceny --out moje-meranie.png
```

Výsledok: v kroku 1 skončí výpis riadkom `Verification: TRY 1379 -> OK  (correct)` a v kroku 3 vznikne graf so schodmi pre slabý režim a rovnou čiarou pre zabezpečený.

Pri zabezpečenom režime treba PIN zadať cez `--secret`, lebo z času sa už zistiť nedá.

## 📜 Detailný článok

**Prečo `PROBE` a nie `TRY`?** Oba príkazy merajú rovnako, `TRY` však pri správnom PIN otvorí veko servom a pri zlom rozsvieti LED. Pri skenovaní ide do dosky stovky pokusov a pohyb serva by rozhodil merania, ktoré idú hneď po ňom. Preto `recover` aj `measure` posielajú `PROBE`. Jediný `TRY` príde na konci, aby sa nájdený PIN overil naozaj.

**Prečo `--mode`?** Keď program otvorí sériový port, ESP32 sa reštartuje a vždy naštartuje v slabom režime. Ak si predtým stlačil `B`, po pripojení už neplatí. Preto `attack.py` počká 2 sekundy na reštart a hneď pošle `MODE VULN` alebo `MODE SAFE`. Bez `--mode` meriaš vždy slabý režim, aj keď si myslíš opak.

**Ako čítať graf?** Toto sme namerali na našej doske (medián z 20 meraní, `measurements/RESULTS.md`):

| správne cifry | slabý režim | zabezpečený režim |
|---:|---:|---:|
| 0 | 2 921 µs | 10 788 µs |
| 1 | 4 066 µs | 10 793 µs |
| 2 | 5 928 µs | 10 377 µs |
| 3 | 7 062 µs | 10 345 µs |
| 4 (celý PIN) | 39 189 µs | 38 888 µs |

![Namerané na doske: slabý režim (vulnerable) rastie po schodoch, zabezpečený (hardened) je rovný](./img/namerane-na-doske.png)

- **Slabý režim** rastie po schodoch o 1,1 až 1,9 ms. Firmvér po každej správnej cifre čaká 1,5 ms, zvyšok je šum USB.
- **Zabezpečený režim** je rovný okolo 10,4 až 10,8 ms. Je to 8 ms pevnej odpovede a asi 2,4 ms cesta cez USB, ktorá je aj v slabom režime.
- **Pri celom PIN** skočia oba režimy na asi 39 ms. To nie je únik z porovnania. Pri správnom PIN sa pohne servo a zasvieti LED a to podľa nás na chvíľu naruší napájanie alebo USB. V dátach sme to nechali, ale pri čítaní grafu to treba vedieť.

**Prečo je únik naschvál zväčšený?** Bez pauzy 1,5 ms by bol rozdiel medzi pokusmi len desiatky nanosekúnd (náš odhad pre procesor s 240 MHz). Odpoveď cez USB pritom kolíše v desatinách milisekundy, takže by sa rozdiel stratil. `LEAK_US = 1500` je preto vo firmvéri úmyselne, aby sa únik dal ukázať na hodine. Skutočný útok by potreboval omnoho viac opakovaní.

**Bez hardvéru: emulátor.** Emulátor `tools/emulator/emulator.py` hovorí tým istým protokolom, len cez TCP na porte 5555. Režim sa mu nastavuje pri spustení, príkazy `MODE` nepozná.

```bash
cd tools/emulator
python emulator.py --mode vulnerable
```

V druhom termináli:

```bash
cd tools/attack
python attack.py --target tcp:127.0.0.1:5555 recover --length 4
```

U nás to vypísalo:

```text
  position 1: '1'  (  1641.1 us, +1527.7 us over 2nd)   prefix=1
  position 2: '3'  (  3161.9 us, +1473.0 us over 2nd)   prefix=13
  position 3: '7'  (  4729.4 us, +1500.3 us over 2nd)   prefix=137
  position 4: '9'  (  6210.1 us, +1476.8 us over 2nd)   prefix=1379

Recovered PIN candidate: 1379
Verification: TRY 1379 -> OK  (correct)
```

S emulátorom spusteným cez `--mode hardened` ten istý príkaz tipol `9116` a dostal `NO`.

Graf z emulátora je čistejší ako z dosky, lebo chýba USB. Slabý režim začína pri 0,1 ms a stúpa presne o 1,5 ms. Zabezpečený je rovný okolo 8,2 ms.

![Emulátor: schody presne po 1,5 ms a rovná čiara okolo 8,2 ms](./img/emulator-bez-hardveru.png)

**Celý experiment jedným príkazom.** `python selftest.py` v `tools/attack` spustí emulátor v oboch režimoch, overí, že útok v slabom režime PIN nájde a v zabezpečenom nie, a nakreslí graf. U nás skončil riadkom `ALL GOOD - the experiment is crisp.` Pozor, prepíše súbory `measurements/vulnerable.csv`, `measurements/hardened.csv` a `measurements/leak.png`.

**Ručná ukážka.** `live.py --target ...` ti dovolí písať PIN do terminálu a ukáže čas každej odpovede s pruhom. `monitor.py --target serial:COM3:115200` port len číta a ukazuje čas kontroly pre pokusy zadané na fyzickej klávesnici.

## 💡 Tipy a poznámky

- **„Port je obsadený“?** Zatvor Serial Monitor v Arduino IDE. Port môže mať otvorený len jeden program.
- **Výsledky vyzerajú ako zo slabého režimu, aj keď si stlačil `B`?** Otvorenie portu dosku reštartuje. Použi `--mode safe`.
- **Útok raz trafí a raz nie?** Zvýš `--samples`. Viac opakovaní znamená spoľahlivejší medián, ale dlhšie meranie.
- **Doska sa reštartuje, keď sa pohne servo?** Napájaj servo z vlastného 5 V zdroja a spoj zeme dosky a zdroja.
- **Klávesy sú na zlých miestach?** Naša klávesnica má prehodené riadky a stĺpce a firmvér je na to upravený. Pri bežnej klávesnici použi v `keys` obyčajné rozloženie, ako píše komentár vo firmvéri.
- **Neprepíš naše merania.** Do `--out` daj vlastný názov súboru, nie `measurements/board-*.csv`.
- **`pyserial` a `matplotlib`** treba len pre dosku a pre graf. Emulátor a útok cez TCP bežia na čistom Pythone.

## ✅ Hodnota / Zhrnutie

S týmto postupom zmeriaš únik na vlastnej doske asi tak, ako sme ho merali my: zapojiť, nahrať, zatvoriť Serial Monitor, `recover`, `measure` a `plot.py`. Graf so schodmi a rovnou čiarou je potom dôkaz, ktorý sa dá ukázať aj ľuďom, čo kód nečítali. Kto dosku nemá, prejde to isté na emulátore za pár minút.

## 🗂️ Taxonómia KNIFE
- **Kategória:** IT, hardvér
- **Typ:** návod
- **Tagy:** ESP32, časový útok, meranie, Python, HackLock

## 🌍 Referencie
- [docs/USAGE.md](https://github.com/shot0071/brake-password/blob/main/docs/USAGE.md): všetky príkazy pre emulátor aj dosku
- [docs/WIRING.md](https://github.com/shot0071/brake-password/blob/main/docs/WIRING.md): zapojenie a piny
- [measurements/RESULTS.md](https://github.com/shot0071/brake-password/blob/main/measurements/RESULTS.md): naše merania na doske
- [tools/attack/attack.py](https://github.com/shot0071/brake-password/blob/main/tools/attack/attack.py) a [tools/emulator/emulator.py](https://github.com/shot0071/brake-password/blob/main/tools/emulator/emulator.py)
- [firmware/hacklock/hacklock.ino](https://github.com/shot0071/brake-password/blob/main/firmware/hacklock/hacklock.ino)
- Coda Hale: [A lesson in timing attacks](https://codahale.com/a-lesson-in-timing-attacks), príklad tej istej chyby v knižnici Keyczar

## Navigácia
- [↩️ Späť](../index.md)
