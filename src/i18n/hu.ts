import type { Texts } from './types';

/** Hungarian. Visitors are addressed formally (Ön). */
export const hu: Texts = {
  name: 'Dámics Márk',
  metaDescription:
    'Szabadúszó full stack fejlesztő. Webes alkalmazásokat, asztali programokat és rendszerek közötti kapcsolatokat készítek.',
  pages: {
    home: { name: 'főoldal', title: 'Dámics Márk, szabadúszó full stack fejlesztő', hint: 'A help parancs minden parancsot felsorol.' },
    projects: { name: 'projektek', title: 'Projektek', hint: 'Próbálja ki: open logic vagy open devscribe.' },
    logic: { name: 'logic', title: 'Logic', hint: 'Tovább: open devscribe. Vissza: cd ..' },
    devscribe: { name: 'devscribe', title: 'DevScribe', hint: 'Tovább: open logic. Vissza: cd ..' },
    experience: { name: 'tapasztalat', title: 'Tapasztalat', hint: 'A kapcsolat paranccsal írhat nekem.' },
    about: { name: 'rólam', title: 'Rólam', hint: 'A cv parancs megnyitja az önéletrajzomat.' },
    contact: { name: 'kapcsolat', title: 'Kapcsolat', hint: 'A mail paranccsal írhat nekem.' },
  },

  ui: {
    open: 'Megnyitás',
    close: 'Bezárás',
    home: 'Főoldal',
    siteMenu: 'Oldalak',
    language: 'Nyelv',
    light: 'Világos',
    dark: 'Sötét',
    available: 'Jelenleg elérhető',
    startProject: 'Projekt indítása',
    // The CV itself is only available in English.
    downloadCv: 'Önéletrajz (angol)',
    viewOnGithub: 'Megnézem a GitHubon',
    latestRelease: 'Legújabb kiadás letöltése',
    askAboutProject: 'Kérdésem van róla',
    openProject: (name) => `${name} megnyitása`,
    copy: 'Másolás',
    copied: 'Másolva',
    copyFailed: 'Jelölje ki a szöveget a másoláshoz',
  },

  loading: {
    label: 'Betöltés',
    command: 'open markdamics',
    skip: 'Kihagyás',
    steps: ['ébredés', 'projektek betöltése', 'készségek betöltése', 'mindjárt kész', 'kész'],
  },

  commandBar: {
    label: 'Írjon be egy parancsot',
    placeholder: 'írjon be egy parancsot',
    help: (pages) => `Oldalak: ${pages}. Továbbá: build, status, theme, en, hu, cv, mail, github, ls, cd ..`,
    theme: { light: 'Világos téma bekapcsolva.', dark: 'Sötét téma bekapcsolva.' },
    language: 'Az oldal nyelve mostantól magyar.',
    available: 'Jelenleg tudok új projektet vállalni.',
    booked: 'Jelenleg nem tudok új projektet vállalni.',
    buildElsewhere: 'A build a főoldalon fut. Írja be: főoldal.',
    building: 'Épülnek a rétegek.',
    alreadyHome: 'Már a főoldalon van.',
    alreadyIn: (page) => `Már ezen az oldalon van: ${page}.`,
    opening: (name) => `Megnyitás: ${name}.`,
    unknown: (command) => `Ismeretlen parancs: ${command}. A help parancs minden parancsot felsorol.`,
  },

  hero: {
    title: 'Szoftver, amely az Ön munkájához igazodik.',
    text: 'Márk vagyok, szabadúszó full stack fejlesztő. Webes alkalmazásokat és asztali programokat készítek, és összekapcsolom a meglévő rendszereket. Ön közvetlenül azzal beszél, aki a kódot írja.',
    seeWork: 'Munkáim',
    factsLabel: 'Eddigi munkám',
    facts: [
      'Több mint 5 év szakmai tapasztalat',
      'Két saját, nyílt forráskódú termék',
      'Telefonos, CRM-, chat- és call center rendszerek',
      'Tapasztalat több ezer aktív felhasználót kiszolgáló platformokkal',
    ],
  },
  animation: {
    alt: 'Egy alkalmazás három rétegének animációja: a felület, a logika és az adatok. Egy kattintás végighalad rajtuk, majd frissül a képernyőn lévő diagram.',
    data: 'Az adatok',
    logic: 'A logika',
    screens: 'A felület',
  },
  home: {
    projects: {
      command: 'ls projektek',
      title: 'Amit eddig építettem.',
      text: 'Két termék, amelyet én terveztem, írtam és adtam ki.',
    },
    experience: {
      command: 'cat tapasztalat',
      title: 'Céges tapasztalat.',
      text: 'Közel öt évig dolgoztam céges környezetben, ahol ügyfélszolgálati ügyfeleknek és cégeknek fejlesztettem szoftvert.',
    },
    services: { path: 'szolgáltatások', command: 'ls szolgáltatások', title: 'Miben segíthetek?' },
    price: {
      title: 'Minden projekt egyedi árat kap.',
      text: 'Minden projekt más, ezért nincs árlista. Írja meg, mire van szüksége, és kidolgozok egy árat az Ön projektjére.',
      action: 'Árajánlatot kérek',
    },
    about: {
      command: 'whoami',
      title: 'Közvetlenül velem dolgozik.',
      text: 'Közel öt évig fejlesztettem nagy platformokat a Geomantnál, és ma is készítek olyan eszközöket, amelyeket nap mint nap használok. Az olyan szoftvereket szeretem, amelyek megkönnyítik az emberek mindennapjait.',
      more: 'Bővebben rólam',
    },
  },

  portraitAlt: 'Dámics Márk sötétkék ingben egy tetőteraszon, mögötte a város',
  services: [
    { title: 'Webes alkalmazások', text: 'Olyan eszköz, amelyet a csapata vagy az ügyfelei böngészőben nyitnak meg.', tech: 'React · TypeScript · Java · Spring Boot' },
    { title: 'Összekapcsolt rendszerek', text: 'Az ügyféladatok, a telefonrendszer és az adatbázis ugyanazokkal az adatokkal dolgozik.', tech: 'API-k · Kafka · Salesforce · Avaya' },
    { title: 'Asztali programok', text: 'Gyors alkalmazás egy olyan feladatra, amelyet a csapata minden nap elvégez.', tech: 'Rust · JavaFX' },
    { title: 'Biztonságosabb kiadások', text: 'Automatikus tesztelés és kiadás a már meglévő szoftveréhez.', tech: 'Docker · Linux · CI/CD · Azure' },
    { title: 'Régi rendszerek megújítása', text: 'Frissítem a jól bevált szoftverét, korszerű technológiára költöztetem, vagy összekötöm az újabb eszközeivel.', tech: 'Java · Spring Boot · PostgreSQL · MSSQL · Docker' }
  ],
  process: {
    path: 'folyamat',
    command: 'cat folyamat',
    title: 'Így dolgozom.',
    steps: [
      { title: '1. Beszélgetés', text: 'Ön a saját szavaival leírja a problémát. Én kérdezek, és őszintén megmondom, tudok-e segíteni.' },
      { title: '2. Tervezés', text: 'Írásban megkapja, mi készül el, mikorra és mennyiért.' },
      { title: '3. Fejlesztés', text: 'Hamar és rendszeresen lát működő szoftvert, így menet közben is változtathat.' },
      { title: '4. Átadás', text: 'Megkapja a kódot, a dokumentációt és egy működő kiadást.' },
    ],
  },

  projectsPage: {
    command: 'ls projektek',
    title: 'Saját projektjeim.',
    text: 'Két nyílt forráskódú eszköz, amelyet én tervezek, írok és tartok karban. Mindkettőnek saját oldala van.',
    source: 'Mindkettő forráskódja itt található:',
  },
  projectPage: {
    open: 'open',
    overview: { command: 'cat áttekintés', title: 'Röviden.' },
    features: { command: 'ls funkciók', title: 'Mit tud?' },
    screenshots: { command: 'ls képernyőképek', title: 'További képek.' },
  },
  projects: {
    logic: {
      desc: 'Log elemző, amely valós időben keres a logokban, csoportosítja őket és riaszt.',
      lede: 'Könnyű log elemző. Vegye fel a log forrásait, keressen bennük, és kapjon riasztást, ha valami megváltozik.',
      hero: { image: 'logicStream', alt: 'A Logic log folyama: kereshető táblázat a log sorok szintjével, fájljával és üzenetével' },
      story: [
        { title: 'A probléma', text: 'Ha egy szoftver elromlik, az ok valahol több ezer log sor között van, gyakran több gépen szétszórva.' },
        { title: 'Az én részem', text: 'A teljes termék: az ötlet, a tervezés, a kereső, a felület és az asztali változat.' },
        { title: 'Az eredmény', text: 'Egyetlen hely a logok követésére, keresésére és csoportosítására, riasztással, ha valami megváltozik.' },
      ],
      overview: [
        ['Típus', 'Full stack webalkalmazás, linuxos asztali változattal'],
        ['Backend', 'Java, Spring Boot, beágyazott H2 és Apache Lucene'],
        ['Frontend', 'TypeScript és React'],
        ['Futtatás', 'Egyetlen konténer, külső szolgáltatások nélkül'],
        ['Licenc', 'MIT'],
      ],
      features: [
        { title: 'Élő log folyam', text: 'Az új sorok azonnal megjelennek, helyi fájlból, SFTP-ről, HTTP-n vagy feltöltésből.' },
        { title: 'Keresés három nyelven', text: 'Lekérdezés Lucene, SPL vagy LogQL nyelven. Az összesítések oszlopdiagramon jelennek meg.' },
        { title: 'Minták', text: 'A hasonló üzenetek sablonokba kerülnek, így egy gyakori sor nem takarja el a többit.' },
        { title: 'Riasztások', text: 'A szabályok küszöbértéket, rendellenességet vagy új mintát figyelnek, és aláírt webhookot is hívhatnak.' },
        { title: 'Kitakarás', text: 'Az érzékeny szöveg már a gyorsítótárazás, az indexelés és a megjelenítés előtt rejtetté válik.' },
        { title: 'Audit log', text: 'A források és szabályok minden módosítása bekerül a logba, amely utólag nem szerkeszthető.' },
      ],
      samples: [
        { code: 'logicQuery', command: 'query', title: 'Egy kérdés, háromféleképpen.', label: 'Időtúllépést említő hibák' },
        { code: 'logicRun', command: 'run', title: 'Próbálja ki.', label: 'Docker', note: 'A Logic ezután a localhost:8080 címen nyílik meg.' },
      ],
      screenshots: [
        { image: 'logicDashboard', alt: 'A Logic irányítópultja a források aktivitásával és a legutóbbi hibákkal', caption: 'Irányítópult' },
        { image: 'logicSources', alt: 'A Logic forráskezelője négy csatlakoztatott log forrással', caption: 'Források' },
      ],
    },
    devscribe: {
      desc: 'Könnyű, billentyűzetről is jól kezelhető kódszerkesztő, teljes egészében Rust nyelven.',
      lede: 'Könnyű, billentyűzetről is jól kezelhető kódszerkesztő, teljes egészében Rust nyelven. Kicsi és gyors, mégis elég a napi munkához.',
      hero: { image: 'devscribeEditor', alt: 'A DevScribe szerkesztő egy megnyitott Rust fájllal és mellette a fájlkezelővel' },
      story: [
        { title: 'A probléma', text: 'A kódszerkesztők nehézkessé váltak. Olyat akartam, amely kicsi marad, mégis elég a napi munkához.' },
        { title: 'Az én részem', text: 'A teljes termék: a felület, a szövegmotor, a kódelemzés, a git és az AI-asszisztens.' },
        { title: 'Az eredmény', text: 'Kiadott szerkesztő Linuxra, csomagokkal a nagyobb disztribúciókhoz és külön jegyzetalkalmazással.' },
      ],
      overview: [
        ['Típus', 'Natív asztali szerkesztő, külön Markdown-jegyzetalkalmazással'],
        ['Nyelv', 'Rust'],
        ['Felület', 'iced, a szövegterület vászonra rajzolva'],
        ['Kódelemzés', 'tree-sitter és nyelvi kiszolgálók LSP-n keresztül'],
        ['Platform', 'Linux, x86_64 és ARM64'],
        ['Licenc', 'MIT'],
      ],
      features: [
        { title: 'Szerkesztés', text: 'Lapok, osztott nézet, kódvázlat, valamint keresés és csere.' },
        { title: 'Nyelvi támogatás', text: 'Hibajelzés, kiegészítés, ugrás a definícióra és átnevezés. A nyelvi kiszolgálók maguktól települnek.' },
        { title: 'Git és keresés', text: 'Eltérések, commitok, fájltörténet és összefésülési ütközések, kereséssel a teljes projektben.' },
        { title: 'AI-segítség', text: 'Beszélgetés a Claude vagy a GitHub Copilot modelljeivel, és minden javasolt módosítás előzetes ellenőrzése.' },
        { title: 'Alapból biztonságos', text: 'A nem mentett munka összeomlás után is megmarad, és bezáráskor a program rákérdez, mielőtt elvetné.' },
        { title: 'DevScribe Notes', text: 'Letisztult Markdown-alkalmazás élő előnézettel, wikilinkekkel és jegyzetmappával.' },
      ],
      samples: [
        { code: 'devscribeRun', command: 'run', title: 'Fordítás forráskódból.', label: 'Rust 1.96 vagy újabb szükséges' },
      ],
      screenshots: [
        { image: 'devscribeAi', alt: 'A DevScribe AI-panelje engedélyt kér egy fájl szerkesztéséhez', caption: 'AI-segítség' },
        { image: 'devscribeNotes', alt: 'A DevScribe Notes a Markdown-forrással és mellette az előnézettel', caption: 'DevScribe Notes, osztott nézet' },
      ],
    },
  },

  experience: {
    command: 'cat tapasztalat',
    title: 'Céges tapasztalat.',
    text: 'Közel öt évig dolgoztam a Geomantnál, ahol olyan csapatoknak fejlesztettem szoftvert, amelyek telefonon, chaten és CRM-ben tartják a kapcsolatot az ügyfelekkel.',
    areas: {
      command: 'ls területek',
      title: 'Amin dolgoztam.',
      items: [
        { title: 'Telefónia', text: 'Telefonrendszerek összekötése azokkal az eszközökkel, amelyeket a csapat már használ.', tech: 'Avaya · Cisco' },
        { title: 'CRM', text: 'Ügyféladatok és hibajegyek, amelyek minden hívással együtt frissülnek.', tech: 'Salesforce · ServiceNow' },
        { title: 'Chatalkalmazások', text: 'Élő ügyfélchat, hogy telefonálás nélkül is elérhető legyen az ügyfélszolgálat.', tech: 'Websockets · React · Java' },
        { title: 'Call center megoldások', text: 'Szoftver, amelyre a call center csapatai egész nap támaszkodnak.', tech: 'Microservices · PostgreSQL · MSSQL' },
      ],
    },
    architecture: { command: 'cat architektúra', title: 'Így áll össze.' },
    overview: {
      command: 'cat áttekintés',
      title: 'Röviden.',
      rows: [
        ['Cég', 'Geomant'],
        ['Munkakör', 'Full stack fejlesztő'],
        ['Időszak', '2021. szept. – 2026. jún.'],
        ['Telefónia', 'Avaya · Cisco'],
        ['CRM', 'Salesforce · ServiceNow'],
        ['Technológia', 'Java · React · PostgreSQL · MSSQL'],
        ['Kiadás', 'CI/CD folyamatok Azure-ban'],
        ['Méret', 'Több ezer aktív felhasználót kiszolgáló platformok'],
      ],
    },
    earlier: { command: 'cat korábban', title: 'Előtte.' },
    jobs: [
      {
        period: '2021. szept. – 2026. jún.',
        title: 'Full stack fejlesztő, Geomant',
        text: 'CRM- és telefonrendszereket (többek között Avaya, Salesforce és ServiceNow) összekötő mikroszolgáltatásokat terveztem és telepítettem több ezer aktív felhasználót kiszolgáló platformokon. Java, React, PostgreSQL és MSSQL használatával fejlesztettem új funkciókat, és karbantartottam az Azure-ban futó CI/CD folyamatokat.',
      },
      {
        period: '2021. máj. – szept.',
        title: 'Webalkalmazás-projekt',
        text: 'Full stack webalkalmazást készítettem Java, JavaScript és MSSQL használatával.',
      },
    ],
  },
  diagram: {
    label: 'Így kapcsolódnak össze a rendszerek: az ügyféladatok, a hívások és a chat egy szolgáltatásban találkoznak',
    records: 'Ügyféladatok',
    tickets: 'Hibajegyek',
    calls: 'Hívások',
    chat: 'Ügyfélchat',
    messages: 'Üzenetek',
    center: 'Az általam épített szolgáltatások',
    centerNote: 'Összhangban tartják a két oldalt',
  },

  about: {
    command: 'whoami',
    title: 'Márk vagyok.',
    text: 'Full stack fejlesztő, több mint 5 év tapasztalattal a szoftverek tervezésében, fejlesztésében és telepítésében. Szeretek olyan szoftvert készíteni, amely segíti az embereket a mindennapokban, és folyamatosan adok ki kisebb eszközöket, amelyeket magam is használok.',
    experience: { command: 'cat tapasztalat', title: 'Tapasztalat.' },
    experienceLink: 'Mit építettem a Geomantnál?',
    skills: {
      command: 'tree készségek',
      title: 'Amivel dolgozom.',
      rows: [
        ['nyelvek/', 'Java · TypeScript · JavaScript · Rust · Shell Script'],
        ['keretrendszerek/', 'Spring Boot · JavaFX · React'],
        ['rendszerek/', 'Mikroszolgáltatások · Websockets · API-k · Kafka'],
        ['adatok/', 'PostgreSQL · MSSQL'],
        ['kiadás/', 'Linux · Docker · DevOps · CI/CD · AI-eszközök'],
      ],
    },
    education: {
      command: 'cat tanulmányok',
      title: 'Tanulmányok és nyelvek.',
      rows: [
        ['2018 óta', 'Informatikai alapképzés (BSc), várható befejezés: 2027'],
        ['Nyelvek', ['Magyar, anyanyelv', 'Angol, B2']],
      ],
    },
  },

  contact: {
    command: 'mail márk',
    title: 'Meséljen a projektjéről.',
    text: 'Néhány mondat is elég. Minden üzenetet én magam olvasok el.',
    hiring: 'Csapatba keres fejlesztőt?',
    hiringLink: 'Tapasztalatom és önéletrajzom',
    links: { command: 'ls linkek', title: 'Máshol.' },
  },
  form: {
    name: 'Név',
    email: 'E-mail-cím',
    project: 'Mire van szüksége?',
    placeholder: 'Mi a probléma, kinek készül, és mikorra kell',
    send: 'Küldés',
    sending: 'Küldés folyamatban',
    note: 'Az üzenetet a Web3Forms továbbítja a postafiókomba.',
    sent: 'Köszönöm! Az üzenet elküldve.',
    failed: (email) => `Az üzenetet nem sikerült elküldeni. Kérem, írjon ide: ${email}.`,
    subject: (name) => `Új projekt: ${name}`,
  },
};
