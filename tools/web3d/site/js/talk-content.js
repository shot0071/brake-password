// HackLock talk: all text of the deck, in Slovak (default) and English.
// Real-world claims come only from docs/talk/SOURCES.md. Project numbers come from
// measurements/RESULTS.md, js/timing.js and the firmware. Writing rules: short sentences,
// no semicolons, no em dashes, no invented numbers. Simple inline HTML is allowed.
//
// SLIDES: order of the full talk. pitch: also in the pitch path. steps: number of click states.

export const SLIDES = [
  { key: "title",    pitch: true,  steps: 1 },
  { key: "audience", pitch: true,  steps: 4 },
  { key: "value",    pitch: true,  steps: 3 },
  { key: "model",    pitch: true,  steps: 4 },
  { key: "agenda",   pitch: false, steps: 1 },
  { key: "hook",     pitch: true,  steps: 3 },
  { key: "zoom",     pitch: true,  steps: 4 },
  { key: "loop",     pitch: false, steps: 5 },
  { key: "fix",      pitch: false, steps: 4 },
  { key: "timeline", pitch: true,  steps: 6 },
  { key: "family",   pitch: false, steps: 3 },
  { key: "lock",     pitch: true,  steps: 1 },
  { key: "live",     pitch: true,  steps: 1 },
  { key: "attack",   pitch: true,  steps: 2 },
  { key: "measured", pitch: false, steps: 2 },
  { key: "limits",   pitch: false, steps: 3 },
  { key: "team",     pitch: true,  steps: 2 },
  { key: "sources",  pitch: true,  steps: 1 },
];

// Incidents for the timeline. rel: same bug, same idea, same family (SOURCES.md wording rules).
export const INCIDENTS = [
  { year: 2003, rel: "idea", links: [["USENIX Security 2003", "https://www.usenix.org/legacy/event/sec03/tech/brumley/brumley_html/index.html"], ["Stanford PDF", "https://crypto.stanford.edu/~dabo/papers/ssl-timing.pdf"]] },
  { year: 2007, rel: "bug", links: [["Free60, Timing Attack", "https://free60.org/Timing_Attack/"], ["MITRE EMB3D TID-330", "https://emb3d.mitre.org/threats/TID-330"]] },
  { year: 2009, rel: "bug", links: [["keyczar-discuss", "https://groups.google.com/g/keyczar-discuss/c/VXHsoJSLKhM"], ["Coda Hale", "https://codahale.com/a-lesson-in-timing-attacks"]] },
  { year: 2010, rel: "bug", links: [["openid-security, 07/2010", "https://lists.openid.net/pipermail/openid-security/2010-July/001160.html"]] },
  { year: 2018, rel: "family", links: [["Meltdown", "https://meltdownattack.com/meltdown.pdf"], ["Spectre", "https://meltdownattack.com/spectre.pdf"], ["Wikipedia", "https://www.wikipedia.org/wiki/Rogue_Data_Cache_Load"]] },
  { year: 2024, rel: "family", links: [["USENIX Security 2024", "https://www.usenix.org/conference/usenixsecurity24/presentation/chen-boru"], ["Schneier", "https://www.schneier.com/blog/archives/2024/03/hardware-vulnerability-in-apples-m-series-chips.html"]] },
];

export const TEAM = [
  ["Nazar Bohach", "ST-003"], ["Mykola Malesh", "ST-028"], ["Viktor Hutsuliak", "ST-005"],
];

export const SOURCES = [
  ["Brumley, Boneh. Remote Timing Attacks are Practical. USENIX Security 2003", "https://www.usenix.org/legacy/event/sec03/tech/brumley/brumley_html/index.html"],
  ["Free60. Timing Attack (Xbox 360, komunitná wiki / community wiki)", "https://free60.org/Timing_Attack/"],
  ["MITRE EMB3D. TID-330", "https://emb3d.mitre.org/threats/TID-330"],
  ["Keyczar advisory, keyczar-discuss, máj / May 2009", "https://groups.google.com/g/keyczar-discuss/c/VXHsoJSLKhM"],
  ["Coda Hale. A lesson in timing attacks", "https://codahale.com/a-lesson-in-timing-attacks"],
  ["openid-security mailing list, júl / July 2010", "https://lists.openid.net/pipermail/openid-security/2010-July/001160.html"],
  ["Lipp et al. Meltdown", "https://meltdownattack.com/meltdown.pdf"],
  ["Kocher et al. Spectre Attacks", "https://meltdownattack.com/spectre.pdf"],
  ["Wikipedia. Meltdown (Rogue Data Cache Load)", "https://www.wikipedia.org/wiki/Rogue_Data_Cache_Load"],
  ["Chen et al. GoFetch. USENIX Security 2024", "https://www.usenix.org/conference/usenixsecurity24/presentation/chen-boru"],
  ["Schneier on Security. Hardware vulnerability in Apple's M-series chips", "https://www.schneier.com/blog/archives/2024/03/hardware-vulnerability-in-apples-m-series-chips.html"],
];

export const TALK = {
  sk: {
    ui: {
      exit: "Späť na stránku", lang: "EN", langTitle: "Switch to English",
      pathPitch: "Pitch", pathFull: "Celá prezentácia", pathTitle: "Prepnúť medzi pitchom a celou prezentáciou (P)",
      prev: "Späť", next: "Ďalej",
      est: "odhad", meas: "namerané",
      run: "Spustiť útok", pressA: "A, slabý režim", pressB: "B, zabezpečený režim",
      outside: "len v celej",
      modeL: "Režim: slabý (A)", modeH: "Režim: zabezpečený (B)", slide: "Slajd", of: "z",
      printNote: "V živej prezentácii je na tomto mieste interaktívny 3D model a klávesnica.",
    },
    title: {
      title: "HackLock",
      line: "Kódový zámok s ESP32, ktorý prezradí PIN podľa toho, ako dlho odpovedá. Ukážeme aj, ako sme ho opravili.",
      teaser: "Rovnakú chybu mal v roku 2007 Xbox 360 a v roku 2009 knižnica Google Keyczar.",
      course: "Systémové myslenie v IT (SMVIT), FIIT STU, 2026/27",
      roles: ["firmvér a bezpečnosť", "výroba a krabička", "dokumentácia, 7Ds, diagramy a 3D stránka"],
    },
    audience: {
      title: "Pre koho je HackLock",
      lead: "Kyberbezpečnosť, ktorú si môžete chytiť do rúk.",
      segs: [
        ["school", "Stredné školy", "Hodina informatiky alebo krúžok. Žiaci na vlastné oči uvidia, že aj jeden riadok kódu môže prezradiť heslo.", "informatika · krúžky"],
        ["uni", "Univerzity", "Cvičenie z bezpečnosti a vstavaných systémov: meranie, útok, oprava a porovnanie nameraných dát.", "bezpečnosť · embedded"],
        ["self", "Samoukovia a komunity", "Kto sa chce do kyberbezpečnosti dostať legálne. Útočí sa iba na vlastné zariadenie.", "FabLab · hackerspace · kurzy"],
        ["biz", "Firmy", "Krátke školenie pre vývojárov: prečo porovnanie hesla musí trvať vždy rovnako dlho.", "školenia vývojárov"],
      ],
    },
    value: {
      title: "Prečo HackLock",
      nowK: "Dnes",
      now: ["Bezpečnosť sa učí najmä z prezentácií a teórie.", "Skúšať útoky na cudzích systémoch je nelegálne a laboratóriá sú drahé.", "Časový únik je neviditeľný, nikto ho nevidí na vlastné oči."],
      newK: "S HackLockom",
      new: ["Útok aj opravu vidíte naživo za pár minút.", "Diely na súpravu stoja podľa nášho rozpočtu asi 25 až 30&nbsp;€.", "Bezpečné a legálne: útočíte iba na vlastný zámok.", "Kód, návody a emulátor sú otvorené, dá sa začať aj bez dosky."],
      lessonK: "Návrh vyučovacej hodiny (45 min)",
      lesson: [["Zostav", "10 min"], ["Zmeraj", "10 min"], ["Prelom", "10 min"], ["Oprav", "15 min"]],
    },
    model: {
      title: "Ako sa HackLock dostane do tried",
      tiers: [
        ["code", "Otvorený projekt", "zadarmo", "Firmvér, útok, emulátor, 3D výklad a návody na GitHube. Učiteľ môže začať aj bez dosky."],
        ["box", "Súprava", "diely asi 25 – 30&nbsp;€", "ESP32, klávesnica, servo, LED, krabička z 3D tlačiarne a výklad. Pre FabLab alebo školskú dielňu."],
        ["people", "Workshop", "pre triedu alebo firmu", "Prídeme, spolu zostavíme zámok, prelomíme ho a opravíme."],
      ],
      nextK: "Ďalšie lekcie (plán)",
      next: ["limit pokusov proti hrubej sile", "únik cez spotrebu prúdu", "bezpečné uloženie PIN"],
    },
    agenda: {
      title: "Čo vám ukážeme",
      parts: [
        ["Ako zámok kontroluje PIN", "Od tlačidla až po bajty v pamäti."],
        ["Kde sa to stalo naozaj", "Rovnakú chybu mali Xbox 360, Keyczar aj knižnice OpenID."],
        ["Náš zámok naživo", "Útok nájde PIN. Potom stlačíme B a už ho nenájde."],
      ],
    },
    hook: {
      title: "Dva pokusy. Dvakrát NIE.",
      caps: ["Zámok odmietol <code>0000</code> aj <code>1000</code>.", "Ale nie rovnako rýchlo.", "Čo vám prezradila tá milisekunda navyše?"],
      a: "0000", b: "1000", unit: "ms", src: "namerané na našej doske, medián z 20 odpovedí",
    },
    zoom: {
      title: "Kde sa PIN vlastne kontroluje?",
      caps: [
        "Stlačíte 1, 3, 7, 9 a #. Klávesnica pošle cifry po drôtoch do dosky.",
        "Doska ESP32 v našom zámku. Program v nej beží od zapnutia a kontroluje každý zadaný PIN.",
        "Čip. Jeho procesor urobí 240 miliónov taktov za sekundu (240 MHz).",
        "Pamäť. Tajný PIN tu leží ako štyri bajty. Každý bajt má osem bitov.",
      ],
      lab: { kp: "klávesnica", board: "ESP32", chip: "procesor a pamäť", mem: "uložený PIN" },
    },
    loop: {
      title: "Porovnanie bajt po bajte",
      caps: [
        "",
        "Prvý bajt. XOR dá samé nuly, takže sedia. Ide sa ďalej.",
        "Druhý bajt. Opäť nuly. Ide sa ďalej.",
        "Tretí bajt. 5 a 7 sa líšia v jednom bite. Program hneď skončí a povie NIE.",
        "Pokus 0000 skončí už pri prvom bajte. Čím viac cifier sedí, tým dlhšie porovnanie trvá.",
      ],
      stored: "uložený PIN", guess: "váš pokus", xor: "XOR", ticks: "takty procesora", tickNote: "20 taktov na začiatok a 7 na každý porovnaný bajt",
      stop: "koniec, NIE", same: "sedí", cmp1: "1359 skončí po 3. bajte", cmp0: "0000 skončí po 1. bajte",
    },
    fix: {
      title: "Oprava: vždy všetky štyri bajty",
      weak: "Slabá verzia", strong: "Zabezpečená verzia", cyc: "takty procesora",
      weakWhy: "Skončí pri prvej chybe. Čas závisí od toho, koľko cifier sedí.",
      strongWhy: "Porovná vždy všetky štyri bajty. Rozdiely zbiera cez OR a rozhodne až na konci.",
      wait: "Potom počká, kým od začiatku neuplynie 8 ms. Každá odpoveď príde v rovnakom čase.",
      codeWeak: "for (int i = 0; i < PIN_LEN; i++) {\n  if (input[i] != secret[i])\n    return false;     // koniec pri 1. chybe\n  delayMicroseconds(LEAK_US);   // +1500 µs\n}\nreturn true;",
      codeStrong: "volatile uint8_t diff = 0;\nfor (int i = 0; i < PIN_LEN; i++)\n  diff |= input[i] ^ secret[i];   // bez skorého konca\n// potom čaká, kým neuplynie RESP_US = 8000 µs\nreturn diff == 0;",
    },
    timeline: {
      title: "Stalo sa to aj mimo školy",
      caps: ["", "", "", "", "", ""],
      rel: { bug: "tá istá chyba ako v našom zámku", idea: "ten istý princíp, iná matematika", family: "príbuzný útok, iná chyba" },
      rows: ["Čo sa meralo", "Čo uniklo", "Čo nasledovalo"],
      src: "Zdroj",
      items: [
        { t: "Brumley a Boneh, OpenSSL", m: "Ako dlho server OpenSSL odpovedal cez univerzitnú sieť s tromi smerovačmi.", l: "Súkromný 1024-bitový kľúč RSA. Stačilo asi milión otázok a asi dve hodiny.", c: "OpenSSL 0.9.7 malo obranu ako voľbu, ale mod_SSL ju nezapínal." },
        { t: "Xbox 360", m: "Porovnanie 16-bajtového HMAC funkciou memcmp, bajt po bajte.", l: "Konzoly s kernelom 4552 a novším sa dali vrátiť na zraniteľný kernel.", c: "Novšie revízie (Falcon) mali túto časť opravenú. Zdroj je komunitná wiki." },
        { t: "Google Keyczar", m: "Overenie HMAC v Pythone a Jave, ktoré skončilo pri prvom rozdiele.", l: "Čas prezrádzal, koľko bajtov podpisu sedí. Nate Lawson to oznámil 26.&nbsp;mája 2009.", c: "Oprava bola v kóde 28.&nbsp;mája 2009, o dva dni." },
        { t: "Knižnice OpenID", m: "Porovnanie HMAC v knižniciach OpenID.", l: "Podľa Lawsona unikal čas vo všetkých knižniciach, ktoré jeho skupina preverila. Odhadol aspoň 30 známych.", c: "Lawson pripomenul, že rovnakú chybu predtým opravili v Ruby on Rails, Java JCE a Keyczar." },
        { t: "Meltdown a Spectre", m: "Ako dlho trvá prístup k vyrovnávacej pamäti (cache), napríklad metódou Flush+Reload.", l: "Meltdown čítal pamäť jadra systému, ku ktorej program nemal mať prístup.", c: "Intel oznámil, že upraví návrh procesorov, hlavne kvôli Meltdownu a Spectre variantu 2." },
        { t: "GoFetch, Apple M", m: "Prefetcher v čipoch Apple radu M, ktorý môže považovať časť kľúča za adresu.", l: "Kľúče z OpenSSL Diffie-Hellman, Go RSA a dvoch postkvantových schém. Útok potrebuje vlastný kód bežiaci na počítači.", c: "Apple sa to dozvedel 5.&nbsp;decembra 2023. Verejne to vyšlo 20.&nbsp;marca 2024." },
      ],
    },
    family: {
      title: "Rovnaká rodina, iné miesto",
      caps: ["", "", ""],
      left: "Porovnanie, ktoré skončí skôr", leftWhy: "Čas závisí od toho, koľko bajtov sedí. Oprava: porovnávať vždy celé, v rovnakom čase.",
      right: "Čas cez vyrovnávaciu pamäť", rightWhy: "Čas závisí od toho, či sú dáta v cache. Oprava zasahuje až do procesora.",
      mid: "Brumley a Boneh: ten istý princíp v matematike RSA",
      bottom: "Vo všetkých prípadoch prezradil tajomstvo čas. HackLock ukazuje ten najjednoduchší.",
    },
    lock: {
      title: "Toto je HackLock",
      items: ["ESP32 kontroluje PIN a servom otvára veko.", "Notebook posiela pokusy cez USB a meria, ako dlho trvá odpoveď.", "Dva režimy na klávesnici: A je slabý, B je zabezpečený."],
      laptop: "notebook", usb: "USB, 115200 baud",
    },
    live: {
      title: "Vyskúšajte si to",
      hints: ["<code>0000</code> a <code>#</code> rozsvieti červenú LED.", "<code>1379</code> a <code>#</code> otvorí veko.", "<code>C</code>, štyri cifry a <code>#</code> nastaví nový kód."],
    },
    attack: {
      title: "40 pokusov namiesto 10&nbsp;000",
      text: "Pre každú pozíciu skúsi útok cifry 0 až 9, každú 15-krát, a nechá si tú, pri ktorej zámok odpovedal najpomalšie.",
      harden: "Teraz stlačíme B a útok spustíme znova. Zámok porovná vždy celý PIN a odpovie až po 8 ms. Stĺpce sú rovnako vysoké, takže útok môže len hádať.",
      amp: "Rozdiel sme naschvál zväčšili na 1,5 ms na každú správnu cifru, lebo cez USB by sa ten skutočný stratil v šume.",
      sim: "Útok tu beží ako simulácia v prehliadači, rovnako ako náš skript tools/attack/attack.py.",
    },
    measured: {
      title: "Namerané na skutočnej doske",
      caps: ["", ""],
      cols: ["správne cifry", "slabý režim", "zabezpečený režim"], unit: "medián v µs, 20 vzoriek",
      note: "Pri celom PIN skočia oba režimy na asi 39 ms. To spôsobí servo a LED, nie porovnanie PIN.",
      show: "Živá ukážka so skutočnou doskou beží v nástroji tools/show:",
    },
    limits: {
      title: "Čo náš zámok nezvládne",
      caps: ["", "", ""],
      bruteK: "Hrubá sila stále funguje.", brute: "Zabezpečený režim nemá limit pokusov. Všetkých 10&nbsp;000 PIN po asi 10,8 ms je najviac asi 2 minúty.",
      ampK: "Únik sme zväčšili naschvál.", amp: "Bez pauzy 1,5 ms by bol rozdiel desiatky nanosekúnd, hlboko pod šumom USB.",
      keysK: "Klávesy A, B a C môže stlačiť ktokoľvek.", keys: "Kto stojí pri zámku, zmení režim aj kód. Nový kód po reštarte zmizne, lebo je len v RAM.",
    },
    team: {
      title: "Kto sme a čo ďalej",
      caps: ["", ""],
      people: [["Nazar Bohach", "firmvér a bezpečnosť"], ["Mykola Malesh", "výroba a krabička"], ["Viktor Hutsuliak", "dokumentácia, diagramy a 3D stránka"]],
      bizK: "Čo ďalej", biz: "Chceli by sme z HackLocku spraviť súpravu pre školské laboratóriá: doska, klávesnica, servo, krabička a tento výklad. Diely na jednu súpravu stoja podľa nášho rozpočtu asi 25 až 30&nbsp;€.",
      scope: "Útočíme len na vlastné zariadenie. Je to učebná pomôcka.",
    },
    sources: {
      title: "Zdroje",
      text: "Všetko, čo sme povedali o skutočných útokoch, je z týchto zdrojov. Overili sme ich 6.&nbsp;decembra 2026. Zoznam je aj v docs/talk/SOURCES.md.",
    },
  },

  en: {
    ui: {
      exit: "Back to the site", lang: "SK", langTitle: "Prepnúť do slovenčiny",
      pathPitch: "Pitch", pathFull: "Full talk", pathTitle: "Switch between the pitch and the full talk (P)",
      prev: "Back", next: "Next",
      est: "estimate", meas: "measured",
      run: "Run the attack", pressA: "A, weak mode", pressB: "B, hardened mode",
      outside: "full talk only",
      modeL: "Mode: weak (A)", modeH: "Mode: hardened (B)", slide: "Slide", of: "of",
      printNote: "In the live talk this spot holds the interactive 3D model and the keypad.",
    },
    title: {
      title: "HackLock",
      line: "An ESP32 keypad lock that gives away its PIN by how long it takes to answer. We also show how we fixed it.",
      teaser: "The Xbox 360 had the same bug in 2007, and Google's Keyczar library in 2009.",
      course: "Systémové myslenie v IT (SMVIT, Systems thinking in IT), FIIT STU, 2026/27",
      roles: ["firmware and security", "fabrication and the enclosure", "documentation, 7Ds, diagrams and the 3D viewer"],
    },
    audience: {
      title: "Who HackLock is for",
      lead: "Cybersecurity you can hold in your hands.",
      segs: [
        ["school", "Secondary schools", "A computer science lesson or club. Students see with their own eyes that one line of code can give away a password.", "computer science · clubs"],
        ["uni", "Universities", "A security or embedded systems lab: measure, attack, fix and compare the measured data.", "security · embedded"],
        ["self", "Self-learners and communities", "Anyone who wants to get into cybersecurity legally. You only attack your own device.", "FabLab · hackerspace · courses"],
        ["biz", "Companies", "A short training for developers: why a password check must always take the same time.", "developer training"],
      ],
    },
    value: {
      title: "Why HackLock",
      nowK: "Today",
      now: ["Security is taught mostly from slides and theory.", "Trying attacks on other people's systems is illegal, and labs are expensive.", "A timing leak is invisible, nobody sees it with their own eyes."],
      newK: "With HackLock",
      new: ["You see the attack and the fix live in a few minutes.", "By our budget the parts for one kit cost about 25 to 30&nbsp;EUR.", "Safe and legal: you only attack your own lock.", "Code, guides and the emulator are open, you can start without a board."],
      lessonK: "Proposed lesson (45 min)",
      lesson: [["Build", "10 min"], ["Measure", "10 min"], ["Break", "10 min"], ["Fix", "15 min"]],
    },
    model: {
      title: "How HackLock gets into classrooms",
      tiers: [
        ["code", "Open project", "free", "Firmware, attack, emulator, 3D explanation and guides on GitHub. A teacher can start without a board."],
        ["box", "Kit", "parts about 25 – 30&nbsp;EUR", "ESP32, keypad, servo, LEDs, a 3D printed enclosure and the explanation. For a FabLab or a school workshop."],
        ["people", "Workshop", "for a class or a company", "We come, build the lock together, break it and fix it."],
      ],
      nextK: "Next lessons (plan)",
      next: ["an attempt limit against brute force", "a leak through power consumption", "storing the PIN safely"],
    },
    agenda: {
      title: "What we will show you",
      parts: [
        ["How the lock checks a PIN", "From the key press down to the bytes in memory."],
        ["Where it really happened", "The Xbox 360, Keyczar and OpenID libraries had the same bug."],
        ["Our lock, live", "The attack finds the PIN. Then we press B and it no longer can."],
      ],
    },
    hook: {
      title: "Two guesses. Two NOs.",
      caps: ["The lock rejected both <code>0000</code> and <code>1000</code>.", "But not equally fast.", "What did that extra millisecond tell you?"],
      a: "0000", b: "1000", unit: "ms", src: "measured on our board, median of 20 answers",
    },
    zoom: {
      title: "Where is the PIN actually checked?",
      caps: [
        "You press 1, 3, 7, 9 and #. The keypad sends the digits down the wires to the board.",
        "The ESP32 board in our lock. Its program runs from power-on and checks every PIN that is typed.",
        "The chip. Its processor ticks 240 million times a second (240 MHz).",
        "Memory. The secret PIN sits here as four bytes. Each byte has eight bits.",
      ],
      lab: { kp: "keypad", board: "ESP32", chip: "processor and memory", mem: "stored PIN" },
    },
    loop: {
      title: "Compared byte by byte",
      caps: [
        "",
        "Byte one. XOR gives all zeros, so they match. Move on.",
        "Byte two. Zeros again. Move on.",
        "Byte three. 5 and 7 differ in one bit. The program stops at once and says NO.",
        "A guess of 0000 stops at the very first byte. The more digits match, the longer the compare takes.",
      ],
      stored: "stored PIN", guess: "your guess", xor: "XOR", ticks: "CPU cycles", tickNote: "20 cycles to start and 7 for each compared byte",
      stop: "stop, NO", same: "match", cmp1: "1359 stops after byte 3", cmp0: "0000 stops after byte 1",
    },
    fix: {
      title: "The fix: always all four bytes",
      weak: "Weak version", strong: "Hardened version", cyc: "CPU cycles",
      weakWhy: "It stops at the first mistake. Its time depends on how many digits match.",
      strongWhy: "It always compares all four bytes. It collects the differences with OR and decides only at the end.",
      wait: "Then it waits until 8 ms have passed since the start. Every answer arrives at the same time.",
      codeWeak: "for (int i = 0; i < PIN_LEN; i++) {\n  if (input[i] != secret[i])\n    return false;     // stops at the 1st mistake\n  delayMicroseconds(LEAK_US);   // +1500 µs\n}\nreturn true;",
      codeStrong: "volatile uint8_t diff = 0;\nfor (int i = 0; i < PIN_LEN; i++)\n  diff |= input[i] ^ secret[i];   // no early exit\n// then waits until RESP_US = 8000 µs have passed\nreturn diff == 0;",
    },
    timeline: {
      title: "It happened outside the classroom too",
      caps: ["", "", "", "", "", ""],
      rel: { bug: "the same bug as in our lock", idea: "the same principle, different maths", family: "a related attack, a different bug" },
      rows: ["What was timed", "What leaked", "What followed"],
      src: "Source",
      items: [
        { t: "Brumley and Boneh, OpenSSL", m: "How long an OpenSSL server took to answer across a campus network with three routers in between.", l: "A 1024-bit RSA private key, after about a million queries and about two hours.", c: "OpenSSL 0.9.7 had a defence as an option, but mod_SSL did not turn it on." },
        { t: "Xbox 360", m: "A 16-byte HMAC compared with memcmp, byte by byte.", l: "Consoles on kernel 4552 and newer could be downgraded to a vulnerable kernel.", c: "Later revisions (Falcon) had that part patched. The source is a community wiki." },
        { t: "Google Keyczar", m: "HMAC checks in Python and Java that stopped at the first difference.", l: "The timing showed how many bytes of the signature matched. Nate Lawson announced it on 26&nbsp;May 2009.", c: "A fix was committed on 28&nbsp;May 2009, two days later." },
        { t: "OpenID libraries", m: "HMAC compares in OpenID libraries.", l: "According to Lawson, every library his group reviewed leaked timing. He estimated at least 30 known ones.", c: "Lawson pointed out that the same bug had been fixed earlier in Ruby on Rails, Java JCE and Keyczar." },
        { t: "Meltdown and Spectre", m: "How long a cache access takes, for example with Flush+Reload.", l: "Meltdown read kernel memory that the program was not allowed to see.", c: "Intel said it would redesign its processors, mainly for Meltdown and Spectre variant 2." },
        { t: "GoFetch, Apple M", m: "The prefetcher in Apple M-series chips, which can treat part of a key as an address.", l: "Keys from OpenSSL Diffie-Hellman, Go RSA and two post-quantum schemes. The attack needs its own code running on the machine.", c: "Apple was told on 5&nbsp;December 2023. It became public on 20&nbsp;March 2024." },
      ],
    },
    family: {
      title: "Same family, different place",
      caps: ["", "", ""],
      left: "A compare that stops early", leftWhy: "The time depends on how many bytes match. Fix it by always comparing everything, in the same time.",
      right: "Timing through the cache", rightWhy: "The time depends on whether data is in the cache. The fix reaches down into the processor.",
      mid: "Brumley and Boneh: the same principle in RSA arithmetic",
      bottom: "In every case, timing gave the secret away. HackLock shows the simplest one.",
    },
    lock: {
      title: "This is HackLock",
      items: ["An ESP32 checks the PIN and opens the lid with a servo.", "A laptop sends guesses over USB and measures how long each answer takes.", "Two modes on the keypad. A is weak, B is hardened."],
      laptop: "laptop", usb: "USB, 115200 baud",
    },
    live: {
      title: "Try it yourself",
      hints: ["<code>0000</code> and <code>#</code> lights the red LED.", "<code>1379</code> and <code>#</code> opens the lid.", "<code>C</code>, four digits and <code>#</code> sets a new code."],
    },
    attack: {
      title: "40 guesses instead of 10&nbsp;000",
      text: "For each position the attack tries the digits 0 to 9, each 15 times, and keeps the one the lock answered slowest.",
      harden: "Now we press B and run the attack again. The lock always compares the whole PIN and answers only after 8 ms. The bars come out the same height, so the attack can only guess.",
      amp: "We made the difference bigger on purpose, 1.5 ms per correct digit, because over USB the real one would disappear in the noise.",
      sim: "Here the attack runs as a simulation in the browser, the same way as our script tools/attack/attack.py.",
    },
    measured: {
      title: "Measured on the real board",
      caps: ["", ""],
      cols: ["correct digits", "weak mode", "hardened mode"], unit: "median in µs, 20 samples",
      note: "With the full PIN both modes jump to about 39 ms. The servo and the LED cause that, not the PIN compare.",
      show: "The live demo with the real board runs in tools/show:",
    },
    limits: {
      title: "What our lock cannot do",
      caps: ["", "", ""],
      bruteK: "Brute force still works.", brute: "The hardened mode has no attempt limit. All 10&nbsp;000 PINs at about 10.8 ms each take about 2 minutes at most.",
      ampK: "We made the leak bigger on purpose.", amp: "Without the 1.5 ms pause the difference would be tens of nanoseconds, far below the USB noise.",
      keysK: "Anyone can press A, B and C.", keys: "Whoever stands at the lock can change the mode and the code. A new code disappears after a restart, because it lives only in RAM.",
    },
    team: {
      title: "Who we are and what comes next",
      caps: ["", ""],
      people: [["Nazar Bohach", "firmware and security"], ["Mykola Malesh", "fabrication and the enclosure"], ["Viktor Hutsuliak", "documentation, diagrams and the 3D site"]],
      bizK: "What next", biz: "We would like to turn HackLock into a kit for school labs: board, keypad, servo, enclosure and this explanation. By our budget the parts for one kit cost about 25 to 30&nbsp;EUR.",
      scope: "We only attack our own device. It is a teaching aid.",
    },
    sources: {
      title: "Sources",
      text: "Everything we said about real attacks comes from these sources. We checked them on 6&nbsp;December 2026. The list is also in docs/talk/SOURCES.md.",
    },
  },
};
