const HERO_SLUGS = [
  "abaddon", "alchemist", "ancient_apparition", "antimage", "arc_warden", "axe",
  "bane", "batrider", "beastmaster", "bloodseeker", "bounty_hunter", "brewmaster",
  "bristleback", "broodmother", "centaur", "chaos_knight", "chen", "clinkz",
  "clockwerk", "crystal_maiden", "dark_seer", "dark_willow", "dawnbreaker", "dazzle",
  "death_prophet", "disruptor", "doom", "dragon_knight", "drow_ranger", "earth_spirit",
  "earthshaker", "elder_titan", "ember_spirit", "enchantress", "enigma", "faceless_void",
  "grimstroke", "gyrocopter", "hoodwink", "huskar", "invoker", "io", "jakiro",
  "juggernaut", "keeper_of_the_light", "kez", "kunkka", "largo", "legion_commander",
  "leshrac", "lich", "life_stealer", "lina", "lion", "lone_druid", "luna", "lycan",
  "magnus", "marci", "mars", "medusa", "meepo", "mirana", "monkey_king", "morphling",
  "muerta", "naga_siren", "nature_prophet", "necrophos", "night_stalker", "nyx_assassin",
  "ogre_magi", "omniknight", "oracle", "outworld_destroyer", "pangolier",
  "phantom_assassin", "phantom_lancer", "phoenix", "primal_beast", "puck", "pudge",
  "pugna", "queenofpain", "razor", "riki", "ringmaster", "rubick", "sand_king",
  "shadow_demon", "shadow_fiend", "shadow_shaman", "silencer", "skywrath_mage",
  "slardar", "slark", "snapfire", "sniper", "spectre", "spirit_breaker",
  "storm_spirit", "sven", "techies", "templar_assassin", "terrorblade", "tidehunter",
  "timbersaw", "tinker", "tiny", "treant", "troll_warlord", "tusk", "underlord",
  "undying", "ursa", "vengefulspirit", "venomancer", "viper", "visage", "void_spirit",
  "warlock", "weaver", "windranger", "winter_wyvern", "witch_doctor", "wraith_king", "zeus"
];

const NAME_OVERRIDES = {
  antimage: "Anti-Mage",
  keeper_of_the_light: "Keeper of the Light",
  life_stealer: "Lifestealer",
  nature_prophet: "Nature's Prophet",
  outworld_destroyer: "Outworld Destroyer",
  queenofpain: "Queen of Pain",
  sand_king: "Sand King",
  shadow_fiend: "Shadow Fiend",
  vengefulspirit: "Vengeful Spirit",
  wraith_king: "Wraith King"
};

const ATTRIBUTE_GROUPS = [
  {
    id: "strength",
    label: "Strength",
    icon: "🔴",
    heroes: [
      "alchemist", "axe", "bristleback", "centaur", "chaos_knight", "clockwerk",
      "dawnbreaker", "doom", "dragon_knight", "earth_spirit", "earthshaker",
      "elder_titan", "huskar", "kunkka", "largo", "legion_commander", "life_stealer",
      "lycan", "mars", "night_stalker", "ogre_magi", "omniknight", "phoenix",
      "primal_beast", "pudge", "slardar", "spirit_breaker", "sven", "tidehunter",
      "timbersaw", "tiny", "treant", "tusk", "underlord", "undying", "wraith_king"
    ]
  },
  {
    id: "agility",
    label: "Agility",
    icon: "🟢",
    heroes: [
      "antimage", "bloodseeker", "bounty_hunter", "broodmother", "clinkz",
      "drow_ranger", "ember_spirit", "faceless_void", "gyrocopter", "hoodwink",
      "juggernaut", "kez", "lone_druid", "luna", "medusa", "meepo", "mirana",
      "monkey_king", "morphling", "naga_siren", "phantom_assassin", "phantom_lancer",
      "razor", "riki", "shadow_fiend", "slark", "sniper", "spectre",
      "templar_assassin", "terrorblade", "troll_warlord", "ursa", "vengefulspirit",
      "viper", "weaver"
    ]
  },
  {
    id: "intelligence",
    label: "Intelligence",
    icon: "🔵",
    heroes: [
      "ancient_apparition", "chen", "crystal_maiden", "dark_seer", "dark_willow",
      "disruptor", "enchantress", "grimstroke", "invoker", "jakiro",
      "keeper_of_the_light", "leshrac", "lich", "lina", "lion", "muerta",
      "necrophos", "oracle", "outworld_destroyer", "puck", "pugna", "queenofpain",
      "ringmaster", "rubick", "shadow_demon", "shadow_shaman", "silencer",
      "skywrath_mage", "storm_spirit", "tinker", "warlock", "winter_wyvern",
      "witch_doctor", "zeus"
    ]
  },
  {
    id: "universal",
    label: "Universal",
    icon: "🟣",
    heroes: [
      "abaddon", "arc_warden", "bane", "batrider", "beastmaster", "brewmaster",
      "dazzle", "death_prophet", "enigma", "io", "magnus", "marci",
      "nature_prophet", "nyx_assassin", "pangolier", "sand_king", "snapfire",
      "techies", "venomancer", "visage", "void_spirit", "windranger"
    ]
  }
];

const ATTRIBUTE_BY_HERO = ATTRIBUTE_GROUPS.reduce((acc, group) => {
  group.heroes.forEach((slug) => {
    acc[slug] = group.id;
  });
  return acc;
}, {});

const TEAM_META = {
  radiant: { label: "Radiant" },
  dire: { label: "Dire" }
};

const WORD_CLOUD_COLORS = [
  "#b9ff4b",
  "#ff5a79",
  "#35e0ff",
  "#d46bff",
  "#ffd84d",
  "#4dff9a",
  "#ff8c42",
  "#6ea8ff",
  "#ff6bd6",
  "#7ef5c8"
];

const WORD_CLOUD_SLOTS = [
  { left: "50%", top: "6%", size: 30, rot: -2 },
  { left: "50%", top: "93%", size: 28, rot: 2 },
  { left: "18%", top: "7%", size: 25, rot: -6 },
  { left: "82%", top: "7%", size: 26, rot: 5 },
  { left: "18%", top: "92%", size: 24, rot: 4 },
  { left: "82%", top: "92%", size: 25, rot: -5 },
  { left: "6%", top: "28%", size: 22, rot: -10 },
  { left: "94%", top: "30%", size: 23, rot: 9 },
  { left: "6%", top: "50%", size: 22, rot: 6 },
  { left: "94%", top: "52%", size: 22, rot: -6 },
  { left: "6%", top: "72%", size: 23, rot: -8 },
  { left: "94%", top: "74%", size: 21, rot: 8 },
  { left: "34%", top: "13%", size: 22, rot: -4 },
  { left: "66%", top: "86%", size: 22, rot: 4 }
];

const BATMAN_RADIO_TRACKS = [
  { title: "Batman Theme #1", src: "./sounds/radio/theme1.mp4" },
  { title: "Batman Theme #2", src: "./sounds/radio/theme2.mp4" },
  { title: "Batman Theme #3", src: "./sounds/radio/theme3.mp4" },
  { title: "Batman Theme #4", src: "./sounds/radio/theme4.mp4" }
];

const ACHIEVEMENTS = [
  {
    id: "jonta",
    icon: "🕵️",
    title: "Шпион Джонта",
    desc: "Знайдено доброго друга команди Playerki",
    hint: "Подвійний агент якийсь ховається в тіні"
  },
  {
    id: "dolkipopki",
    icon: "🗑️",
    title: "Предатель",
    desc: "Знайдено предателя і любителя команди Type Shi",
    hint: "Олицетворение предательства и ничтожности"
  },
  {
    id: "evlscrm_fish",
    icon: "🐟",
    title: "я хочу в вєтмо",
    desc: "Знайдено рибку ветмо",
    hint: "я хочу в вєтмо"
  },
  {
    id: "abrikos_trophy",
    icon: "🏆",
    title: "Победа",
    desc: "Знайдено победний клич",
    hint: "Чемпіони"
  },
  {
    id: "ataraxia_misplay",
    icon: "⚡",
    title: "Misplay After Misplay",
    desc: "Знайдено фразу Владислава Дуняка &lt;3",
    hint: "33"
  }
];

const TOURNAMENT_CLIPS = [
  { id: 1, src: "./1.mp4", zoom: 1, players: ["fancul", "gibson", "ataraxia", "mevar", "hon"] },
  { id: 2, src: "./2.mp4", zoom: 1.28, players: ["fancul", "gibson", "ataraxia", "mevar", "hon"] },
  { id: 3, src: "./3.mp4", zoom: 1, players: ["fancul", "gibson", "ataraxia", "mevar", "hon"] },
  { id: 4, src: "./4.mp4", zoom: 1.28, players: ["fancul", "evlscrm", "ataraxia", "mevar", "abrikos"] }
];

const SQUAD_PLAYERS = [
  {
    id: "fancul",
    name: "fancul",
    role: "Captain • 180 cm",
    portrait: "./profiles/fancul.jpeg",
    avatarPos: "49.5% 28%",
    bio: "PLAYERKI captain holding the center with twin chainsaw blades.",
    tags: ["180 cm", "Captain", "Chainsaw Man"],
    voiceLine: "./sounds/voices/fancul_voice.wav",
    voiceTitle: "всьо, ми проєбали",
    voiceVolume: 0.90,
    words: ["виграйте лінію", "я поеду?", "ДЕТЕКШИН", "підіді", "мясо", "бот", "без моніка", "вейк ап", "ноу войс", "найкращий", "Чудово!", "кв", "тп фуріона"],
    comicPages: [
      "./comics/fancul/fancul_1.jpeg",
      "./comics/fancul/fancul_2.jpeg",
      "./comics/fancul/fancul_3.jpeg",
      "./comics/fancul/fancul_4.jpeg"
    ]
  },
  {
    id: "ataraxia",
    name: "ataraxia",
    role: "Core • 178 cm • 18 y.o.",
    portrait: "./profiles/ataraxia.jpeg",
    avatarPos: "34.5% 38%",
    bio: "Dual climbing ice axes and Nysa ink — built for the climb.",
    tags: ["178 cm", "18 y.o.", "Nysa"],
    voiceLine: "./sounds/voices/ataraxia_voice.mp4",
    voiceTitle: "Nice, no light",
    voiceVolume: 0.70,
    words: ["ЇБАТИ ЇБАТИ ГІБСОН", "misplay after misplay", "не внятно говориш", "працюємо", "я поеду?", "го рош", "лагає", "по 33", "Nysa", "мясо", "у мене"],
    comicPages: [
      "./comics/ataraxia/ataraxia_1.jpeg",
      "./comics/ataraxia/ataraxia_2.jpeg",
      "./comics/ataraxia/ataraxia_3.jpeg",
      "./comics/ataraxia/ataraxia_4.jpeg",
      "./comics/ataraxia/ataraxia_5.jpeg",
      "./comics/ataraxia/ataraxia_6.jpeg"
    ],
    comicHotspots: {
      5: [
        {
          viewBox: "0 0 2688 1512",
          points: "1458,909 1572,925 1586,902 1610,880 1645,863 1690,852 1740,847 1790,847 1845,854 1895,869 1936,892 1964,922 1978,956 1976,994 1958,1028 1926,1055 1880,1074 1825,1084 1765,1087 1700,1082 1645,1069 1604,1048 1578,1020 1565,986 1564,956",
          sound: "./sounds/misplay.mp4",
          volume: 1.0,
          achievementId: "ataraxia_misplay",
          ariaLabel: "Play Misplay after misplay voice line"
        }
      ]
    }
  },
  {
    id: "gibson",
    name: "gibson",
    role: "Core • 193 cm",
    portrait: "./profiles/gibson.jpeg",
    avatarPos: "63.5% 30%",
    bio: "Tallest player in the squad. Over-ear headphones on, Dendi voodoo doll on the belt.",
    tags: ["193 cm", "Dendi Doll", "Headphones"],
    voiceLine: "./sounds/voices/gibson_voice.wav",
    voiceTitle: "Паузу, паузу!",
    voiceVolume: 0.90,
    words: ["владік забери його від мене", "малой, ти стакаєш?", "бізнес кол", "gl next", "з хрестом", "на нахуй", "братику", "хедсет", "їбати", "підар", "паузу", "у мене"],
    comicPages: [
      "./comics/gibson/gibson_1.jpeg",
      "./comics/gibson/gibson_2.jpeg",
      "./comics/gibson/gibson_3.jpeg",
      "./comics/gibson/gibson_4.jpeg",
      "./comics/gibson/gibson_5.jpeg",
      "./comics/gibson/gibson_6.jpeg"
    ]
  },
  {
    id: "mevar",
    name: "mevar",
    role: "Support • 176 cm • 16 y.o.",
    portrait: "./profiles/mevar.jpeg",
    avatarPos: "23% 56%",
    bio: "Bloody meat hook ready in the shadows.",
    tags: ["176 cm", "16 y.o.", "Pudge Hook"],
    voiceLine: "./sounds/voices/mevar_voice.wav",
    voiceTitle: "да я ебал",
    voiceVolume: 0.90,
    words: ["я думаю нужно купить mantle of intelligence", "он всеми хуками попал", "мевар крейзі", "Я школьник", "го напишем", "(кашель)", "мопс", "322"],
    comicPages: [
      "./comics/mevar/mevar_1.jpeg",
      "./comics/mevar/mevar_2.jpeg",
      "./comics/mevar/mevar_3.jpeg",
      "./comics/mevar/mevar_4.jpeg",
      "./comics/mevar/mevar_5.jpeg"
    ]
  },
  {
    id: "abrikos",
    name: "abrikos",
    role: "Last Roster • 178 cm • 19 y.o.",
    portrait: "./profiles/abrikos.jpeg",
    avatarPos: "75.5% 56%",
    bio: "Chilling on the rooftop block with a fresh apricot in hand.",
    tags: ["178 cm", "19 y.o.", "Apricot"],
    voiceMuted: true,
    voiceLine: "./sounds/voices/abrikos_voice.mp3",
    voiceVolume: 0.85,
    words: ["молодці хлоці", "запізнюсь", "чемпіон", "Agusha", "дякую", "кеп", "оке"],
    comicPages: [
      "./comics/abrikos/abrikos_1.jpeg",
      "./comics/abrikos/abrikos_2.jpeg",
      "./comics/abrikos/abrikos_3.jpeg",
      "./comics/abrikos/abrikos_4.jpeg"
    ],
    comicHotspots: {
      3: [
        {
          viewBox: "0 0 2688 1512",
          points: "1984,668 2008,656 2056,650 2105,656 2129,668 2128,684 2142,676 2156,668 2175,670 2178,686 2172,718 2153,750 2120,776 2118,792 2106,796 2096,786 2082,806 2072,818 2076,826 2072,844 2086,858 2106,866 2116,914 2115,926 2096,936 2056,940 2016,936 1997,926 1996,914 2006,866 2026,858 2040,844 2036,826 2040,818 2030,806 2016,786 2006,796 1994,792 1992,776 1959,750 1940,718 1934,686 1937,670 1956,668 1970,676 1984,684",
          sound: "./sounds/win.wav",
          volume: 0.90,
          achievementId: "abrikos_trophy",
          ariaLabel: "Play Victory Trophy sound"
        }
      ]
    }
  },
  {
    id: "hon",
    name: "Hon",
    role: "3× Champion 🏆 • 178 cm • 18 y.o.",
    portrait: "./profiles/hon.jpeg",
    avatarPos: "14% 37%",
    bio: "3-time tournament winner. Wheel of Wonder on his back, sleeping wolf in his arms.",
    tags: ["178 cm", "18 y.o.", "3× Champion", "Ringmaster"],
    voiceLine: "./sounds/voices/hon_voice.wav",
    voiceTitle: "ДА НАЖМИ СМОК ПИКОФНИ ГЕРОЯ!",
    voiceVolume: 0.90,
    words: ["Wanna share tango with me?", "могу на бейне", "анус мірани", "не достаю", "тімбер 5", "маладец", "парні", "тяжело", "рост", "папа"],
    comicPages: [
      "./comics/hon/hon_1.jpeg",
      "./comics/hon/hon_2.jpeg",
      "./comics/hon/hon_3.jpeg",
      "./comics/hon/hon_4.jpeg",
      "./comics/hon/hon_5.jpeg",
      "./comics/hon/hon_6.jpeg"
    ]
  },
  {
    id: "evlscrm",
    name: "evlscrm",
    role: "Stand-in • 172 cm • 15 y.o.",
    portrait: "./profiles/evlscrm.jpeg",
    avatarPos: "88% 45%",
    bio: "Glasses, school backpack, and a tiny aquarium with the legendary piranha.",
    tags: ["172 cm", "15 y.o.", "Piranha"],
    voiceLine: "./sounds/voices/yegorogod_voice.mp4",
    voiceTitle: "Єгорогод прайм",
    voiceVolume: 0.50,
    words: ["я хочу в вєтмо", "gege animals", "for marchik", "ЄГОРОГОД", "йди нафіг", "ШООО?", "чому?", "бабка", "67"],
    comicPages: [
      "./comics/evlscrm/evil_1.jpeg",
      "./comics/evlscrm/evil_2.jpeg",
      "./comics/evlscrm/evil_3.jpeg",
      "./comics/evlscrm/evil_4.jpeg",
      "./comics/evlscrm/evil_5.jpeg"
    ],
    secretHotspot: {
      viewBox: "0 0 1664 2496",
      points: "1202,232 1214,220 1250,208 1310,202 1370,201 1435,204 1482,212 1497,225 1495,238 1489,246 1520,275 1548,312 1567,358 1577,406 1574,455 1559,502 1532,542 1496,574 1485,579 1410,584 1330,588 1235,592 1218,576 1184,544 1156,502 1139,455 1132,406 1140,356 1158,310 1184,272 1212,248 1202,238",
      sound: "./sounds/vetmo.mp4",
      volume: 1.0,
      achievementId: "evlscrm_fish",
      ariaLabel: "Play Vetmo fishbowl sound"
    }
  }
];

const BASE_SEQUENCE = [
  { kind: "ban", team: "dire" },
  { kind: "ban", team: "dire" },
  { kind: "ban", team: "radiant" },
  { kind: "ban", team: "radiant" },
  { kind: "ban", team: "dire" },
  { kind: "ban", team: "radiant" },
  { kind: "ban", team: "radiant" },
  { kind: "pick", team: "dire" },
  { kind: "pick", team: "radiant" },
  { kind: "ban", team: "dire" },
  { kind: "ban", team: "dire" },
  { kind: "ban", team: "radiant" },
  { kind: "pick", team: "radiant" },
  { kind: "pick", team: "dire" },
  { kind: "pick", team: "dire" },
  { kind: "pick", team: "radiant" },
  { kind: "pick", team: "radiant" },
  { kind: "pick", team: "dire" },
  { kind: "ban", team: "dire" },
  { kind: "ban", team: "radiant" },
  { kind: "ban", team: "dire" },
  { kind: "ban", team: "radiant" },
  { kind: "pick", team: "dire" },
  { kind: "pick", team: "radiant" }
];

const HEROES = HERO_SLUGS.map((slug) => ({
  slug,
  name: NAME_OVERRIDES[slug] || toTitleCase(slug.replaceAll("_", " ")),
  image: `./heroes_images/${slug}.png`,
  attribute: ATTRIBUTE_BY_HERO[slug] || "universal"
}));

const DOM = {
  brandHomeBtn: document.querySelector("#brandHomeBtn"),
  topbarTabs: document.querySelector(".tabs"),
  draftsTabBtn: document.querySelector("#draftsTabBtn"),
  draftsView: document.querySelector("#draftsView"),
  homeView: document.querySelector("#homeView"),
  profilesGrid: document.querySelector("#profilesGrid"),
  moonVideoTrigger: document.querySelector("#moonVideoTrigger"),
  videoModal: document.querySelector("#videoModal"),
  clipTitle: document.querySelector("#clipTitle"),
  clipPrevBtn: document.querySelector("#clipPrevBtn"),
  clipNextBtn: document.querySelector("#clipNextBtn"),
  clipCloseBtn: document.querySelector("#clipCloseBtn"),
  clipVideo: document.querySelector("#clipVideo"),
  clipPlayBtn: document.querySelector("#clipPlayBtn"),
  clipVolume: document.querySelector("#clipVolume"),
  clipPlayers: document.querySelector("#clipPlayers"),
  smokeTransition: document.querySelector("#smokeTransition"),
  smokeCanvas: document.querySelector("#smokeCanvas"),
  comicModal: document.querySelector("#comicModal"),
  comicTitle: document.querySelector("#comicTitle"),
  comicCloseBtn: document.querySelector("#comicCloseBtn"),
  comicFrame: document.querySelector("#comicFrame"),
  comicPageImg: document.querySelector("#comicPageImg"),
  comicHotspotMap: document.querySelector("#comicHotspotMap"),
  comicEmpty: document.querySelector("#comicEmpty"),
  comicPrevBtn: document.querySelector("#comicPrevBtn"),
  comicNextBtn: document.querySelector("#comicNextBtn"),
  comicPagesList: document.querySelector("#comicPagesList"),
  batmanRadio: document.querySelector("#batmanRadio"),
  radioTrackTitle: document.querySelector("#radioTrackTitle"),
  radioToggleBtn: document.querySelector("#radioToggleBtn"),
  radioNextBtn: document.querySelector("#radioNextBtn"),
  radioVolume: document.querySelector("#radioVolume"),
  radioSeek: document.querySelector("#radioSeek"),
  radioPlayer: document.querySelector("#radioPlayer"),
  voiceLinePlayer: document.querySelector("#voiceLinePlayer"),
  achToggleBtn: document.querySelector("#achToggleBtn"),
  achCount: document.querySelector("#achCount"),
  achPanel: document.querySelector("#achPanel"),
  achList: document.querySelector("#achList"),
  achResetBtn: document.querySelector("#achResetBtn"),
  achToastStack: document.querySelector("#achToastStack"),
  fsHint: document.querySelector("#fsHint"),
  currentActionLabel: document.querySelector("#currentActionLabel"),
  currentActionHint: document.querySelector("#currentActionHint"),
  mainClock: document.querySelector("#mainClock"),
  clockModeLabel: document.querySelector("#clockModeLabel"),
  radiantReserve: document.querySelector("#radiantReserve"),
  direReserve: document.querySelector("#direReserve"),
  pauseBtn: document.querySelector("#pauseBtn"),
  undoBtn: document.querySelector("#undoBtn"),
  resetBtn: document.querySelector("#resetBtn"),
  heroGroups: document.querySelector("#heroGroups"),
  draftLadder: document.querySelector("#draftLadder"),
  confirmName: document.querySelector("#confirmName"),
  confirmAction: document.querySelector("#confirmAction"),
  confirmActionBtn: document.querySelector("#confirmActionBtn"),
  searchOverlay: document.querySelector("#searchOverlay"),
  searchOverlayText: document.querySelector("#searchOverlayText")
};

let lastTick = performance.now();
let currentView = "home";
let currentClipIdx = 0;
let smokeRafId = null;
let searchQuery = "";
let searchOverlayVisible = false;
let searchOverlayTimer = null;
let state = createInitialState();

setup();

function setup() {
  renderProfiles();
  bindEvents();
  setView("home");
  render();
  startTicker();
}

function createInitialState() {
  const sequence = BASE_SEQUENCE.map((step, index) => ({
    ...step,
    baseTime: 16,
    number: index + 1
  }));

  return {
    sequence,
    actions: [],
    reserve: { radiant: 130, dire: 130 },
    currentIndex: 0,
    mainTimeRemaining: sequence[0].baseTime,
    started: false,
    running: false,
    selectedHero: null,
    history: []
  };
}

function bindEvents() {
  DOM.brandHomeBtn.addEventListener("click", () => {
    if (currentView === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    setView("home");
  });
  DOM.draftsTabBtn.addEventListener("click", () => {
    setView("drafts");
  });

  document.querySelectorAll(".batman-zone[data-player]").forEach((zone) => {
    const goToProfile = () => {
      scrollToPlayerProfile(zone.dataset.player);
    };
    zone.addEventListener("click", goToProfile);
    zone.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        goToProfile();
      }
    });
  });

  document.querySelectorAll("[data-achievement]").forEach((zone) => {
    zone.addEventListener("click", () => {
      unlockAchievement(zone.dataset.achievement);
    });
  });

  if (DOM.achToggleBtn && DOM.achPanel) {
    DOM.achToggleBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      const willOpen = DOM.achPanel.hidden;
      DOM.achPanel.hidden = !willOpen;
      DOM.achToggleBtn.setAttribute("aria-expanded", String(willOpen));
    });
    document.addEventListener("click", (event) => {
      if (!DOM.achPanel.hidden && !DOM.achPanel.contains(event.target) && event.target !== DOM.achToggleBtn) {
        DOM.achPanel.hidden = true;
        DOM.achToggleBtn.setAttribute("aria-expanded", "false");
      }
    });
  }
  if (DOM.achResetBtn) {
    DOM.achResetBtn.addEventListener("click", resetAchievements);
  }

  window.addEventListener("mousemove", (event) => {
    if (currentView !== "home") {
      return;
    }
    const nearTop = event.clientY <= 92;
    document.body.classList.toggle("header-visible", nearTop);
  });

  document.addEventListener("mouseleave", () => {
    if (currentView === "home") {
      document.body.classList.remove("header-visible");
    }
  });

  if (DOM.moonVideoTrigger) {
    DOM.moonVideoTrigger.addEventListener("click", () => openRandomClipWithSmoke());
    DOM.moonVideoTrigger.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openRandomClipWithSmoke();
      }
    });
  }

  DOM.clipPrevBtn.addEventListener("click", () => stepClip(-1));
  DOM.clipNextBtn.addEventListener("click", () => stepClip(1));
  DOM.clipCloseBtn.addEventListener("click", closeVideoModal);
  DOM.videoModal.addEventListener("click", (event) => {
    if (event.target === DOM.videoModal) {
      closeVideoModal();
    }
  });
  DOM.clipPlayBtn.addEventListener("click", toggleClipPlayback);
  DOM.clipVideo.addEventListener("click", toggleClipPlayback);
  DOM.clipVideo.addEventListener("play", () => { DOM.clipPlayBtn.textContent = "Pause"; });
  DOM.clipVideo.addEventListener("pause", () => { DOM.clipPlayBtn.textContent = "Play"; });
  DOM.clipVolume.addEventListener("input", () => {
    DOM.clipVideo.volume = Number(DOM.clipVolume.value);
  });
  window.addEventListener("keydown", (event) => {
    if (DOM.videoModal.classList.contains("video-modal--open")) {
      if (event.key === "Escape") closeVideoModal();
      if (event.key === "ArrowLeft") stepClip(-1);
      if (event.key === "ArrowRight") stepClip(1);
    }
    if (DOM.comicModal.classList.contains("comic-modal--open")) {
      if (event.key === "Escape") closeComicModal();
      if (event.key === "ArrowLeft") stepComicPage(-1);
      if (event.key === "ArrowRight") stepComicPage(1);
    }
  });

  DOM.comicCloseBtn.addEventListener("click", closeComicModal);
  if (DOM.radioToggleBtn) {
    DOM.radioToggleBtn.addEventListener("click", toggleBatmanRadio);
  }
  if (DOM.radioNextBtn) {
    DOM.radioNextBtn.addEventListener("click", () => nextBatmanRadioTrack(true));
  }
  if (DOM.radioVolume) {
    DOM.radioVolume.addEventListener("input", syncBatmanRadioVolume);
  }
  if (DOM.radioSeek) {
    DOM.radioSeek.addEventListener("pointerdown", () => { radioIsSeeking = true; });
    DOM.radioSeek.addEventListener("input", handleRadioSeekInput);
    DOM.radioSeek.addEventListener("change", () => {
      handleRadioSeekInput();
      radioIsSeeking = false;
    });
    window.addEventListener("pointerup", () => { radioIsSeeking = false; });
  }
  DOM.comicModal.addEventListener("click", (event) => {
    if (event.target === DOM.comicModal) closeComicModal();
  });
  DOM.comicPrevBtn.addEventListener("click", () => stepComicPage(-1));
  DOM.comicNextBtn.addEventListener("click", () => stepComicPage(1));
  DOM.comicPageImg.addEventListener("click", (event) => {
    const rect = DOM.comicPageImg.getBoundingClientRect();
    const clickX = event.clientX - rect.left;
    stepComicPage(clickX >= rect.width / 2 ? 1 : -1);
  });

  DOM.pauseBtn.addEventListener("click", () => {
    toggleDraftRunning();
    DOM.pauseBtn.blur();
  });

  DOM.undoBtn.addEventListener("click", undoLastAction);
  DOM.resetBtn.addEventListener("click", resetDraft);

  DOM.confirmActionBtn.addEventListener("click", () => {
    const currentStep = getCurrentStep();
    const board = deriveBoard();

    if (!state.started || !currentStep || !state.selectedHero || board.statusByHero.has(state.selectedHero)) {
      return;
    }

    resolveAction({
      heroSlug: state.selectedHero,
      automated: false
    });
  });

  window.addEventListener("keydown", handleGlobalSearchKeydown);
}

function setView(view) {
  currentView = view;
  const isHome = view === "home";
  document.documentElement.classList.toggle("is-home", isHome);
  document.body.classList.toggle("is-home", isHome);
  document.body.classList.remove("header-visible");
  DOM.draftsTabBtn.classList.toggle("tab--active", !isHome);
  DOM.homeView.setAttribute("aria-hidden", String(!isHome));
  if (DOM.batmanRadio) {
    if (!isHome && DOM.topbarTabs && DOM.draftsTabBtn) {
      DOM.topbarTabs.insertBefore(DOM.batmanRadio, DOM.draftsTabBtn);
      DOM.batmanRadio.classList.add("batman-radio--in-header");
    } else if (isHome && DOM.batmanRadio.parentElement !== document.body) {
      document.body.insertBefore(DOM.batmanRadio, DOM.achToastStack || null);
      DOM.batmanRadio.classList.remove("batman-radio--in-header");
    }
  }
  if (!isHome) {
    stopVoiceLine();
    closeVideoModal();
    closeComicModal();
  }
  window.scrollTo(0, 0);
  if (isHome) {
    clearSearch(true);
  }
}

const SMOKE_FRAME_COUNT = 36;
const smokeFrames = Array.from({ length: SMOKE_FRAME_COUNT }, (_, i) => {
  const img = new Image();
  img.src = `./smoke_frames/f${String(i).padStart(2, "0")}.png`;
  return img;
});

const smokeBurstCanvas = document.createElement("canvas");
const smokePopAudio = new Audio("./sounds/smoke_pop.mp3");
smokePopAudio.preload = "auto";
smokePopAudio.volume = 0.78;

const nextPageAudio = new Audio("./sounds/next_page.mp3");
nextPageAudio.preload = "auto";
nextPageAudio.volume = 0.75;

function playNextPageSound() {
  try {
    nextPageAudio.currentTime = 0;
    nextPageAudio.play().catch(() => {});
  } catch {
    // Ignore playback errors
  }
}

let smokeAudioCtx = null;

function playSmokeWhoosh(durationMs) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!smokeAudioCtx) smokeAudioCtx = new AudioCtx();
    if (smokeAudioCtx.state === "suspended") smokeAudioCtx.resume();

    const now = smokeAudioCtx.currentTime;
    const dur = durationMs / 1000;
    const sampleRate = smokeAudioCtx.sampleRate;
    const length = Math.floor(sampleRate * dur);
    const buffer = smokeAudioCtx.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);

    // Soft pink-ish noise for airy billowing smoke texture
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.950 * b2 + white * 0.048;
      data[i] = (b0 + b1 + b2 + white * 0.08) * 1.4;
    }

    const src = smokeAudioCtx.createBufferSource();
    src.buffer = buffer;

    const filter = smokeAudioCtx.createBiquadFilter();
    filter.type = "bandpass";
    filter.Q.setValueAtTime(1.1, now);
    filter.frequency.setValueAtTime(190, now);
    filter.frequency.exponentialRampToValueAtTime(860, now + dur * 0.78);
    filter.frequency.exponentialRampToValueAtTime(420, now + dur);

    const gain = smokeAudioCtx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.28, now + dur * 0.65);
    gain.gain.exponentialRampToValueAtTime(0.01, now + dur);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(smokeAudioCtx.destination);

    src.start(now);
    src.stop(now + dur);
  } catch {
    // Ignore audio errors if browser blocks autoplay
  }
}

function playSmokePopSound() {
  try {
    smokePopAudio.currentTime = 0;
    smokePopAudio.play().catch(() => {});
  } catch {
    // Ignore playback errors
  }
}

function playSmokeTransition(onPeak) {
  if (smokeRafId) {
    window.cancelAnimationFrame(smokeRafId);
    smokeRafId = null;
  }

  const canvas = DOM.smokeCanvas;
  const ctx = canvas.getContext("2d");
  const burstCtx = smokeBurstCanvas.getContext("2d");

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const cw = Math.round(vw * dpr);
  const ch = Math.round(vh * dpr);

  [canvas, smokeBurstCanvas].forEach((c) => {
    if (c.width !== cw || c.height !== ch) {
      c.width = cw;
      c.height = ch;
    }
  });

  DOM.smokeTransition.classList.add("smoke-transition--active");
  DOM.smokeTransition.setAttribute("aria-hidden", "false");

  const FILL_MS = 1160;
  const BLAST_MS = 360;
  const DURATION = FILL_MS + BLAST_MS;
  const diag = Math.hypot(cw, ch);
  let peakFired = false;
  const startTime = performance.now();

  playSmokeWhoosh(FILL_MS);

  // Pre-generate sharp anime radial speed rays for the shockwave reveal
  const rays = Array.from({ length: 24 }, (_, i) => ({
    angle: (i / 24) * Math.PI * 2 + (Math.random() - 0.5) * 0.14,
    width: (5 + Math.random() * 11) * dpr,
    reach: diag * (0.45 + Math.random() * 0.25)
  }));

  const easeOutCubic = (x) => 1 - Math.pow(1 - x, 3);
  const easeOutQuart = (x) => 1 - Math.pow(1 - x, 4);

  function drawHdFrame(targetCtx, frameIdx, zoom = 1) {
    const clamped = Math.max(0, Math.min(SMOKE_FRAME_COUNT - 1, frameIdx));
    const img = smokeFrames[clamped];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    targetCtx.save();
    targetCtx.imageSmoothingEnabled = true;
    targetCtx.imageSmoothingQuality = "high";
    if (zoom !== 1) {
      const dw = cw * zoom;
      const dh = ch * zoom;
      targetCtx.drawImage(img, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
    } else {
      targetCtx.drawImage(img, 0, 0, cw, ch);
    }
    targetCtx.restore();
  }

  function frame(now) {
    const elapsed = now - startTime;

    if (!peakFired && elapsed >= FILL_MS) {
      peakFired = true;
      playSmokePopSound();
      if (onPeak) onPeak();
    }

    ctx.clearRect(0, 0, cw, ch);

    if (elapsed < FILL_MS) {
      // 1. Fill phase: billowing HD purple smoke fills 100% of screen (frames 0 -> 35)
      const fPos = (elapsed / FILL_MS) * (SMOKE_FRAME_COUNT - 1);
      drawHdFrame(ctx, Math.round(fPos), 1);
    } else if (elapsed < DURATION) {
      // 2. Instant anime shockwave blast reveal (no hang delay!)
      const ft = (elapsed - FILL_MS) / BLAST_MS;
      const blastEase = easeOutCubic(ft);
      const waveRadius = blastEase * diag * 0.62;
      const smokeZoom = 1 + easeOutQuart(ft) * 0.26;
      const smokeAlpha = Math.max(0, 1 - Math.pow(ft, 1.8));

      // Draw zoomed HD smoke onto offscreen canvas and blow a crisp circular shockwave through its center
      burstCtx.save();
      burstCtx.globalCompositeOperation = "source-over";
      burstCtx.clearRect(0, 0, cw, ch);
      const revFrame = Math.round((1 - ft * 0.55) * (SMOKE_FRAME_COUNT - 1));
      drawHdFrame(burstCtx, revFrame, smokeZoom);

      burstCtx.globalCompositeOperation = "destination-out";
      const cutGrad = burstCtx.createRadialGradient(
        cw / 2, ch / 2, Math.max(0, waveRadius * 0.72),
        cw / 2, ch / 2, Math.max(1, waveRadius)
      );
      cutGrad.addColorStop(0, "rgba(0,0,0,1)");
      cutGrad.addColorStop(0.75, "rgba(0,0,0,0.92)");
      cutGrad.addColorStop(1, "rgba(0,0,0,0)");
      burstCtx.fillStyle = cutGrad;
      burstCtx.beginPath();
      burstCtx.arc(cw / 2, ch / 2, waveRadius, 0, Math.PI * 2);
      burstCtx.fill();
      burstCtx.restore();

      if (smokeAlpha > 0.01) {
        ctx.save();
        ctx.globalAlpha = smokeAlpha;
        ctx.drawImage(smokeBurstCanvas, 0, 0);
        ctx.restore();
      }

      // Crisp bright anime shockwave rings (outer violet + inner pure white flash ring)
      const ringAlpha = Math.max(0, 1 - ft * 1.15);
      if (ringAlpha > 0.01) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(cw / 2, ch / 2, waveRadius * 0.94, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(155, 78, 255, ${(ringAlpha * 0.95).toFixed(3)})`;
        ctx.lineWidth = Math.max(2, (34 * (1 - ft)) * dpr);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(cw / 2, ch / 2, waveRadius * 0.90, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 248, 255, ${ringAlpha.toFixed(3)})`;
        ctx.lineWidth = Math.max(1.5, (14 * (1 - ft)) * dpr);
        ctx.stroke();
        ctx.restore();
      }

      // Sharp radial anime speed lines bursting outward with the shockwave
      const rayAlpha = Math.max(0, 1 - ft * 1.35);
      if (rayAlpha > 0.01) {
        ctx.save();
        ctx.globalAlpha = rayAlpha;
        for (let i = 0; i < rays.length; i++) {
          const r = rays[i];
          const head = Math.min(r.reach, waveRadius * 1.32);
          const tail = waveRadius * 0.68;
          if (head <= tail + 4) continue;
          const cos = Math.cos(r.angle);
          const sin = Math.sin(r.angle);
          const hw = r.width * (1 - ft * 0.7);
          const px = -sin * hw;
          const py = cos * hw;

          ctx.beginPath();
          ctx.moveTo(cw / 2 + cos * head, ch / 2 + sin * head);
          ctx.lineTo(cw / 2 + cos * tail + px, ch / 2 + sin * tail + py);
          ctx.lineTo(cw / 2 + cos * tail - px, ch / 2 + sin * tail - py);
          ctx.closePath();
          ctx.fillStyle = i % 2 === 0 ? "#ffffff" : "#b97aff";
          ctx.fill();
        }
        ctx.restore();
      }

      // Quick initial center flash burst (first ~140ms)
      if (ft < 0.36) {
        const flashAlpha = (1 - ft / 0.36) * 0.78;
        ctx.save();
        const fGrad = ctx.createRadialGradient(cw / 2, ch / 2, 0, cw / 2, ch / 2, diag * 0.55);
        fGrad.addColorStop(0, `rgba(255, 250, 255, ${flashAlpha.toFixed(3)})`);
        fGrad.addColorStop(0.45, `rgba(195, 130, 255, ${(flashAlpha * 0.65).toFixed(3)})`);
        fGrad.addColorStop(1, "rgba(120, 45, 230, 0)");
        ctx.fillStyle = fGrad;
        ctx.fillRect(0, 0, cw, ch);
        ctx.restore();
      }
    }

    if (elapsed < DURATION) {
      smokeRafId = window.requestAnimationFrame(frame);
    } else {
      smokeRafId = null;
      ctx.clearRect(0, 0, cw, ch);
      DOM.smokeTransition.classList.remove("smoke-transition--active");
      DOM.smokeTransition.setAttribute("aria-hidden", "true");
    }
  }

  smokeRafId = window.requestAnimationFrame(frame);
}

function openRandomClipWithSmoke() {
  stopVoiceLine();
  pauseRadioForVideo();
  playSmokeTransition(() => openClipByIndex(currentClipIdx, 1000));
}

let clipPlayTimer = null;

function stepClip(delta) {
  const nextIdx = (currentClipIdx + delta + TOURNAMENT_CLIPS.length) % TOURNAMENT_CLIPS.length;
  openClipByIndex(nextIdx, 0);
}

function openClipByIndex(index, playDelayMs = 0) {
  currentClipIdx = ((index % TOURNAMENT_CLIPS.length) + TOURNAMENT_CLIPS.length) % TOURNAMENT_CLIPS.length;
  const clip = TOURNAMENT_CLIPS[currentClipIdx];

  DOM.clipTitle.textContent = `TOURNAMENT CLIP #${clip.id} (${currentClipIdx + 1}/${TOURNAMENT_CLIPS.length})`;
  DOM.clipVideo.src = clip.src;
  DOM.clipVideo.style.transform = clip.zoom && clip.zoom !== 1 ? `scale(${clip.zoom})` : "";
  DOM.clipVideo.volume = Number(DOM.clipVolume.value);
  DOM.clipPlayBtn.textContent = "Pause";

  DOM.clipPlayers.innerHTML = "";
  clip.players.forEach((playerId) => {
    const player = SQUAD_PLAYERS.find((entry) => entry.id === playerId);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "video-player-tag";
    btn.textContent = player ? player.name : playerId;
    btn.addEventListener("click", () => {
      closeVideoModal();
      scrollToPlayerProfile(playerId);
    });
    DOM.clipPlayers.appendChild(btn);
  });

  DOM.videoModal.classList.add("video-modal--open");
  DOM.videoModal.setAttribute("aria-hidden", "false");

  if (clipPlayTimer) {
    window.clearTimeout(clipPlayTimer);
    clipPlayTimer = null;
  }
  DOM.clipVideo.pause();
  DOM.clipPlayBtn.textContent = "Play";

  const startPlayback = () => {
    clipPlayTimer = null;
    if (!DOM.videoModal.classList.contains("video-modal--open")) return;
    DOM.clipVideo.play().catch(() => {
      DOM.clipPlayBtn.textContent = "Play";
    });
  };

  if (playDelayMs > 0) {
    clipPlayTimer = window.setTimeout(startPlayback, playDelayMs);
  } else {
    startPlayback();
  }
}

function toggleClipPlayback() {
  if (DOM.clipVideo.paused) {
    DOM.clipVideo.play().catch(() => {});
  } else {
    DOM.clipVideo.pause();
  }
}

function closeVideoModal() {
  if (clipPlayTimer) {
    window.clearTimeout(clipPlayTimer);
    clipPlayTimer = null;
  }
  DOM.clipVideo.pause();
  DOM.videoModal.classList.remove("video-modal--open");
  DOM.videoModal.setAttribute("aria-hidden", "true");
  resumeRadioAfterVideo();
}

let activeProfileTimer = null;
let activeVoiceBtn = null;
let activeVoiceMedia = null;
const voiceMediaCache = new Map();

function getOrCreateVoiceMedia(src) {
  if (!src) return null;
  const cached = voiceMediaCache.get(src);
  if (cached) return cached;
  const isMp4 = /\.mp4(\?|$)/i.test(src);
  const el = isMp4 ? document.createElement("video") : new Audio();
  el.preload = "auto";
  if (isMp4) {
    el.playsInline = true;
    el.className = "sr-only";
    document.body.appendChild(el);
  }
  el.src = src;
  voiceMediaCache.set(src, el);
  return el;
}

function preloadVoiceLines() {
  const urls = new Set();
  SQUAD_PLAYERS.forEach((p) => {
    if (p.voiceLine) urls.add(p.voiceLine);
    if (p.secretHotspot?.sound) urls.add(p.secretHotspot.sound);
    if (p.comicHotspots) {
      Object.values(p.comicHotspots).forEach((list) => {
        list.forEach((spot) => { if (spot.sound) urls.add(spot.sound); });
      });
    }
  });
  urls.forEach((url) => {
    const el = getOrCreateVoiceMedia(url);
    if (el) el.load();
  });
}

function stopVoiceLine() {
  if (activeVoiceMedia) {
    activeVoiceMedia.pause();
    activeVoiceMedia.currentTime = 0;
    activeVoiceMedia.onended = null;
    activeVoiceMedia = null;
  }
  if (DOM.voiceLinePlayer) {
    DOM.voiceLinePlayer.pause();
    DOM.voiceLinePlayer.currentTime = 0;
  }
  if (activeVoiceBtn) {
    activeVoiceBtn.classList.remove("voiceline-btn--playing", "profile-hotspot--playing", "comic-hotspot--playing");
    activeVoiceBtn = null;
  }
  setRadioDucked(false);
}

function playVoiceLine(src, btn, volume = 0.84) {
  if (!src) return;
  const media = getOrCreateVoiceMedia(src) || DOM.voiceLinePlayer;
  if (!media) return;
  const wasSamePlaying = activeVoiceBtn === btn && activeVoiceMedia === media && !media.paused;
  stopVoiceLine();
  if (wasSamePlaying) return;

  activeVoiceBtn = btn;
  activeVoiceMedia = media;
  if (btn.classList.contains("profile-hotspot")) {
    btn.classList.add("profile-hotspot--playing");
  } else if (btn.classList.contains("comic-hotspot")) {
    btn.classList.add("comic-hotspot--playing");
  } else {
    btn.classList.add("voiceline-btn--playing");
  }
  setRadioDucked(true);
  if (media === DOM.voiceLinePlayer) {
    media.src = src;
  } else {
    try { media.currentTime = 0; } catch {}
  }
  media.volume = Math.max(0, Math.min(1, Number(volume) || 0.84));
  media.onended = () => stopVoiceLine();
  media.play().catch(() => stopVoiceLine());
}

window.setTimeout(preloadVoiceLines, 800);

function renderProfiles() {
  DOM.profilesGrid.innerHTML = "";

  const shieldIcon = `
    <svg class="voiceline-box__badge" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2L4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3z"/>
    </svg>
  `;
  const speakerIcon = `
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
    </svg>
  `;
  const mutedIcon = `
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>
    </svg>
  `;

  SQUAD_PLAYERS.forEach((player, index) => {
    const screen = document.createElement("section");
    screen.id = `profile-${player.id}`;
    screen.className = "profile-screen";

    const prevPlayer = SQUAD_PLAYERS[index - 1] || null;
    const nextPlayer = SQUAD_PLAYERS[index + 1] || null;

    const wordsMarkup = (player.words || [])
      .map((word, wordIndex) => {
        const slot = WORD_CLOUD_SLOTS[wordIndex % WORD_CLOUD_SLOTS.length];
        const color = WORD_CLOUD_COLORS[(wordIndex + index * 3) % WORD_CLOUD_COLORS.length];
        const size = word.length > 22 ? Math.max(18, slot.size - 7) : slot.size;
        return `<span class="profile-word" style="left:${slot.left};top:${slot.top};font-size:${size}px;color:${color};--rot:${slot.rot}deg;">${word}</span>`;
      })
      .join("");

    const visualStyle = player.portrait
      ? `background-image: url('${player.portrait}'); background-size: cover; background-position: center top;`
      : `background-position: ${player.avatarPos};`;

    const hotspotMarkup = player.secretHotspot
      ? `
        <svg class="profile-hotspot-map" viewBox="${player.secretHotspot.viewBox}" preserveAspectRatio="xMidYMin slice">
          <g class="profile-hotspot" data-secret-sound="${player.secretHotspot.sound}" data-secret-volume="${player.secretHotspot.volume ?? 1}" tabindex="0" role="button" aria-label="${player.secretHotspot.ariaLabel || "Play secret sound"}">
            <polygon class="profile-hotspot__shape" points="${player.secretHotspot.points}" />
          </g>
        </svg>
      `
      : "";

    const voiceMarkup = player.voiceMuted
      ? `
        <div class="voiceline-box">
          <div class="voiceline-box__head">${shieldIcon}<span>PLAYERKI TALENT LINE</span></div>
          <button class="voiceline-btn voiceline-btn--muted" type="button" ${player.voiceLine ? `data-voice="${player.voiceLine}" data-volume="${player.voiceVolume ?? 0.85}"` : "disabled"}>
            <span class="voiceline-btn__icon">${mutedIcon}</span>
            <span class="voiceline-btn__all">MUTED</span>
          </button>
        </div>
      `
      : `
        <div class="voiceline-box">
          <div class="voiceline-box__head">${shieldIcon}<span>PLAYERKI TALENT LINE</span></div>
          <button class="voiceline-btn" type="button" data-voice="${player.voiceLine || ""}" data-volume="${player.voiceVolume ?? 0.84}">
            <span class="voiceline-btn__icon">${speakerIcon}</span>
            <span><span class="voiceline-btn__all">${player.name}</span> <span class="voiceline-btn__line">— ${player.voiceTitle || "Voice Line"}</span></span>
          </button>
        </div>
      `;

    screen.innerHTML = `
      <div class="profile-words" aria-hidden="true">${wordsMarkup}</div>
      <article class="profile-card">
        <div class="profile-card__visual" style="${visualStyle}">
          ${hotspotMarkup}
          <span class="profile-card__index">#0${index + 1}</span>
        </div>
        <div class="profile-card__content">
          <div class="profile-card__main">
            <h2 class="profile-card__name">${player.name}</h2>
            <button class="profile-story-btn" type="button" data-story="${player.id}">Player Story</button>
            ${voiceMarkup}
          </div>
          <div class="profile-card__nav">
            <button class="profile-nav-btn" type="button" data-nav-prev ${prevPlayer ? "" : "disabled"}>↑ Вверх</button>
            <button class="profile-nav-btn" type="button" data-nav-next ${nextPlayer ? "" : "disabled"}>↓ Вниз</button>
            <button class="profile-nav-btn profile-nav-btn--top" type="button" data-jump-top>Мейн логово</button>
          </div>
        </div>
      </article>
    `;

    const storyBtn = screen.querySelector("[data-story]");
    storyBtn.addEventListener("pointerenter", () => preloadComicPages(player), { once: true });
    storyBtn.addEventListener("click", () => {
      stopVoiceLine();
      openComicWithSmoke(player.id);
    });

    const secretHotspotEl = screen.querySelector("[data-secret-sound]");
    if (secretHotspotEl) {
      const triggerSecretSound = () => {
        playVoiceLine(secretHotspotEl.dataset.secretSound, secretHotspotEl, secretHotspotEl.dataset.secretVolume);
        if (player.secretHotspot?.achievementId) {
          unlockAchievement(player.secretHotspot.achievementId);
        }
      };
      secretHotspotEl.addEventListener("click", triggerSecretSound);
      secretHotspotEl.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          triggerSecretSound();
        }
      });
    }

    const voiceBtn = screen.querySelector("[data-voice]");
    if (voiceBtn) {
      voiceBtn.addEventListener("click", () => {
        playVoiceLine(voiceBtn.dataset.voice, voiceBtn, voiceBtn.dataset.volume);
      });
    }

    const prevBtn = screen.querySelector("[data-nav-prev]");
    if (prevBtn && prevPlayer) {
      prevBtn.addEventListener("click", () => {
        scrollToPlayerProfile(prevPlayer.id);
      });
    }

    const nextBtn = screen.querySelector("[data-nav-next]");
    if (nextBtn && nextPlayer) {
      nextBtn.addEventListener("click", () => {
        scrollToPlayerProfile(nextPlayer.id);
      });
    }

    screen.querySelector("[data-jump-top]").addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    DOM.profilesGrid.appendChild(screen);
  });
}

let activeComicPlayer = null;
let activeComicPage = 0;

// Batman Radio (site-wide ambient player using hidden <video> for reliable .mp4 audio)
const radioAudio = DOM.radioPlayer || new Audio();
radioAudio.preload = "auto";
let radioTrackIdx = Math.floor(Math.random() * BATMAN_RADIO_TRACKS.length);
let radioIsPlaying = false;
let radioPausedByVideo = false;
let radioDucked = false;
let radioSkipCount = 0;
let radioLoadToken = 0;
let radioIsSeeking = false;
let radioUserStopped = false;

const RADIO_MASTER_GAIN = 0.5;

function syncBatmanRadioVolume() {
  const base = (DOM.radioVolume ? Number(DOM.radioVolume.value) : 0.16) * RADIO_MASTER_GAIN;
  radioAudio.volume = Math.max(0, Math.min(1, radioDucked ? base * 0.25 : base));
}

function setRadioDucked(duck) {
  radioDucked = duck;
  syncBatmanRadioVolume();
}

function updateRadioSeekUi(ratio = 0) {
  if (!DOM.radioSeek) return;
  const clamped = Math.max(0, Math.min(1, Number.isFinite(ratio) ? ratio : 0));
  DOM.radioSeek.value = String(Math.round(clamped * 1000));
  DOM.radioSeek.style.setProperty("--seek-pct", `${(clamped * 100).toFixed(2)}%`);
}

function handleRadioSeekInput() {
  if (!DOM.radioSeek) return;
  const ratio = Number(DOM.radioSeek.value) / 1000;
  DOM.radioSeek.style.setProperty("--seek-pct", `${(ratio * 100).toFixed(2)}%`);
  if (Number.isFinite(radioAudio.duration) && radioAudio.duration > 0) {
    radioAudio.currentTime = ratio * radioAudio.duration;
  }
}

function updateBatmanRadioUi(customTitle = null) {
  const track = BATMAN_RADIO_TRACKS[radioTrackIdx];
  if (DOM.radioTrackTitle) {
    DOM.radioTrackTitle.textContent = customTitle || (track ? track.title : "No tracks");
  }
  if (DOM.radioToggleBtn) {
    DOM.radioToggleBtn.textContent = radioIsPlaying ? "⏸" : "▶";
  }
  if (DOM.batmanRadio) {
    DOM.batmanRadio.classList.toggle("batman-radio--playing", radioIsPlaying);
  }
}

function handleRadioTrackFailure(token) {
  if (token !== radioLoadToken || !radioIsPlaying) return;
  radioLoadToken += 1;
  radioSkipCount += 1;
  if (radioSkipCount < BATMAN_RADIO_TRACKS.length) {
    loadAndPlayRadioTrack(radioTrackIdx + 1);
  } else {
    radioSkipCount = 0;
    radioIsPlaying = false;
    radioAudio.pause();
    radioAudio.removeAttribute("src");
    updateRadioSeekUi(0);
    updateBatmanRadioUi("No audio tracks");
  }
}

function loadAndPlayRadioTrack(index, isAutoStart = false) {
  if (!BATMAN_RADIO_TRACKS.length) return;
  radioTrackIdx = ((index % BATMAN_RADIO_TRACKS.length) + BATMAN_RADIO_TRACKS.length) % BATMAN_RADIO_TRACKS.length;
  const track = BATMAN_RADIO_TRACKS[radioTrackIdx];
  const token = ++radioLoadToken;
  radioIsPlaying = true;
  updateRadioSeekUi(0);
  updateBatmanRadioUi();
  syncBatmanRadioVolume();
  radioAudio.src = track.src;
  radioAudio.currentTime = 0;
  radioAudio.play().then(() => {
    if (token === radioLoadToken) {
      radioSkipCount = 0;
    }
  }).catch((err) => {
    if (isAutoStart && err && err.name === "NotAllowedError") {
      // Browser blocked unmuted autoplay before first gesture — wait for first click/key
      radioIsPlaying = false;
      updateBatmanRadioUi();
      armRadioAutoStartOnGesture();
      return;
    }
    handleRadioTrackFailure(token);
  });
}

let radioGestureArmed = false;
function armRadioAutoStartOnGesture() {
  if (radioGestureArmed || radioUserStopped) return;
  radioGestureArmed = true;
  const startOnGesture = (event) => {
    cleanup();
    if (radioUserStopped || radioIsPlaying) return;
    if (event.target && DOM.batmanRadio && DOM.batmanRadio.contains(event.target)) return;
    if (DOM.videoModal && DOM.videoModal.classList.contains("video-modal--open")) return;
    radioSkipCount = 0;
    if (radioAudio.getAttribute("src")) {
      radioIsPlaying = true;
      syncBatmanRadioVolume();
      updateBatmanRadioUi();
      radioAudio.play().catch(() => loadAndPlayRadioTrack(radioTrackIdx));
    } else {
      loadAndPlayRadioTrack(radioTrackIdx);
    }
  };
  const cleanup = () => {
    radioGestureArmed = false;
    window.removeEventListener("pointerdown", startOnGesture);
    window.removeEventListener("keydown", startOnGesture);
  };
  window.addEventListener("pointerdown", startOnGesture, { once: true });
  window.addEventListener("keydown", startOnGesture, { once: true });
}

function toggleBatmanRadio() {
  radioPausedByVideo = false;
  if (radioIsPlaying) {
    radioUserStopped = true;
    radioLoadToken += 1;
    radioAudio.pause();
    radioIsPlaying = false;
    updateBatmanRadioUi();
    return;
  }
  radioUserStopped = false;
  if (radioAudio.getAttribute("src") && radioAudio.readyState >= 2) {
    radioIsPlaying = true;
    syncBatmanRadioVolume();
    radioAudio.play().catch(() => {
      radioSkipCount = 0;
      loadAndPlayRadioTrack(radioTrackIdx);
    });
    updateBatmanRadioUi();
  } else {
    radioSkipCount = 0;
    loadAndPlayRadioTrack(radioTrackIdx);
  }
}

function nextBatmanRadioTrack(autoPlay = true) {
  radioPausedByVideo = false;
  radioUserStopped = false;
  radioSkipCount = 0;
  const nextIdx = (radioTrackIdx + 1) % BATMAN_RADIO_TRACKS.length;
  if (autoPlay || radioIsPlaying) {
    loadAndPlayRadioTrack(nextIdx);
  } else {
    radioTrackIdx = nextIdx;
    updateRadioSeekUi(0);
    updateBatmanRadioUi();
  }
}

function pauseRadioForVideo() {
  if (radioIsPlaying && !radioAudio.paused) {
    radioAudio.pause();
    radioPausedByVideo = true;
    radioIsPlaying = false;
    updateBatmanRadioUi();
  }
}

function resumeRadioAfterVideo() {
  if (radioPausedByVideo) {
    radioPausedByVideo = false;
    radioIsPlaying = true;
    syncBatmanRadioVolume();
    radioAudio.play().catch(() => {});
    updateBatmanRadioUi();
  }
}

radioAudio.addEventListener("timeupdate", () => {
  if (radioIsSeeking) return;
  if (Number.isFinite(radioAudio.duration) && radioAudio.duration > 0) {
    updateRadioSeekUi(radioAudio.currentTime / radioAudio.duration);
  }
});
radioAudio.addEventListener("ended", () => {
  if (radioIsPlaying) {
    nextBatmanRadioTrack(true);
  }
});
updateBatmanRadioUi();
loadAndPlayRadioTrack(radioTrackIdx, true);

// ---------- Secret Achievements System ----------
const ACH_STORAGE_KEY = "playerki_achievements_v1";
const unlockedAchievements = loadUnlockedAchievements();

function loadUnlockedAchievements() {
  try {
    const raw = window.localStorage.getItem(ACH_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(parsed) ? parsed : []);
  } catch {
    return new Set();
  }
}

function saveUnlockedAchievements() {
  try {
    window.localStorage.setItem(ACH_STORAGE_KEY, JSON.stringify([...unlockedAchievements]));
  } catch {
    // Ignore storage errors on restricted origins
  }
}

function playAchievementChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!smokeAudioCtx) smokeAudioCtx = new AudioCtx();
    if (smokeAudioCtx.state === "suspended") smokeAudioCtx.resume();

    const now = smokeAudioCtx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, i) => {
      const osc = smokeAudioCtx.createOscillator();
      const gain = smokeAudioCtx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now + i * 0.075);
      gain.gain.setValueAtTime(0.0001, now + i * 0.075);
      gain.gain.linearRampToValueAtTime(0.11, now + i * 0.075 + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.075 + 0.42);
      osc.connect(gain);
      gain.connect(smokeAudioCtx.destination);
      osc.start(now + i * 0.075);
      osc.stop(now + i * 0.075 + 0.45);
    });
  } catch {
    // Ignore audio errors
  }
}

function renderAchievementsHud() {
  if (DOM.achCount) {
    DOM.achCount.textContent = `${unlockedAchievements.size}/${ACHIEVEMENTS.length}`;
  }
  if (!DOM.achList) return;
  DOM.achList.innerHTML = ACHIEVEMENTS.map((ach) => {
    const done = unlockedAchievements.has(ach.id);
    return `
      <div class="ach-item${done ? " ach-item--unlocked" : ""}">
        <div class="ach-item__icon">${done ? ach.icon : "🔒"}</div>
        <div class="ach-item__text">
          <span class="ach-item__title">${done ? ach.title : "???"}</span>
          <span class="ach-item__desc">${done ? ach.desc : ach.hint}</span>
        </div>
      </div>
    `;
  }).join("");
}

function showAchievementToast(ach) {
  if (!DOM.achToastStack) return;
  const toast = document.createElement("div");
  toast.className = "ach-toast";
  toast.innerHTML = `
    <div class="ach-toast__icon">${ach.icon}</div>
    <div class="ach-toast__body">
      <span class="ach-toast__kicker">НАЙДЕНО ПАСХАЛОК · ${unlockedAchievements.size}/${ACHIEVEMENTS.length}</span>
      <span class="ach-toast__title">${ach.title}</span>
      <span class="ach-toast__desc">${ach.desc}</span>
    </div>
  `;
  DOM.achToastStack.appendChild(toast);
  window.requestAnimationFrame(() => {
    toast.classList.add("ach-toast--visible");
  });

  window.setTimeout(() => {
    toast.classList.remove("ach-toast--visible");
    toast.classList.add("ach-toast--leaving");
    window.setTimeout(() => toast.remove(), 320);
  }, 4200);
}

function unlockAchievement(id) {
  const ach = ACHIEVEMENTS.find((item) => item.id === id);
  if (!ach || unlockedAchievements.has(id)) return;
  unlockedAchievements.add(id);
  saveUnlockedAchievements();
  renderAchievementsHud();
  playAchievementChime();
  showAchievementToast(ach);
}

function resetAchievements() {
  unlockedAchievements.clear();
  saveUnlockedAchievements();
  renderAchievementsHud();
}

renderAchievementsHud();

function showFullscreenStartupHint() {
  if (!DOM.fsHint) return;
  const alreadyFullscreen = Boolean(document.fullscreenElement) ||
    (window.innerHeight >= screen.height - 2 && window.innerWidth >= screen.width - 2);
  if (alreadyFullscreen) {
    DOM.fsHint.remove();
    return;
  }

  let dismissed = false;
  const hideHint = () => {
    if (dismissed || !DOM.fsHint) return;
    dismissed = true;
    DOM.fsHint.classList.remove("fs-hint--visible");
    window.setTimeout(() => {
      if (DOM.fsHint) DOM.fsHint.remove();
    }, 850);
  };

  window.requestAnimationFrame(() => {
    if (DOM.fsHint && !dismissed) {
      DOM.fsHint.classList.add("fs-hint--visible");
    }
  });

  window.setTimeout(hideHint, 6000);
  window.addEventListener("keydown", (event) => {
    if (event.key === "F11") hideHint();
  }, { once: true });
  document.addEventListener("fullscreenchange", hideHint, { once: true });
}

showFullscreenStartupHint();

const comicImageCache = new Map();
let comicRenderToken = 0;

function ensureComicImageLoaded(url) {
  if (!url) return Promise.resolve();
  const cached = comicImageCache.get(url);
  if (cached) return cached.promise;

  const img = new Image();
  img.decoding = "async";
  const entry = { img, loaded: false, promise: null };
  entry.promise = new Promise((resolve) => {
    const finish = () => {
      if (typeof img.decode === "function") {
        img.decode().catch(() => {}).finally(() => {
          entry.loaded = true;
          resolve(img);
        });
      } else {
        entry.loaded = true;
        resolve(img);
      }
    };
    img.onload = finish;
    img.onerror = () => {
      entry.loaded = true;
      resolve(img);
    };
    img.src = url;
    if (img.complete && img.naturalWidth > 0) {
      finish();
    }
  });
  comicImageCache.set(url, entry);
  return entry.promise;
}

function preloadComicPages(player) {
  const pages = player?.comicPages || [];
  pages.forEach((url) => ensureComicImageLoaded(url));
}

function openComicWithSmoke(playerId) {
  const player = SQUAD_PLAYERS.find((entry) => entry.id === playerId);
  if (player) preloadComicPages(player);
  playSmokeTransition(() => openComicModal(playerId));
}

function openComicModal(playerId) {
  const player = SQUAD_PLAYERS.find((entry) => entry.id === playerId);
  if (!player) return;

  activeComicPlayer = player;
  activeComicPage = 0;
  preloadComicPages(player);

  DOM.comicTitle.textContent = `${player.name.toUpperCase()} — STORY`;
  renderComicPage(0);
  DOM.comicModal.classList.add("comic-modal--open");
  DOM.comicModal.setAttribute("aria-hidden", "false");
}

function closeComicModal() {
  comicRenderToken += 1;
  stopVoiceLine();
  DOM.comicModal.classList.remove("comic-modal--open");
  DOM.comicModal.setAttribute("aria-hidden", "true");
}

function renderComicHotspots() {
  if (!DOM.comicHotspotMap) return;
  DOM.comicHotspotMap.innerHTML = "";
  const pageNum = activeComicPage + 1;
  const spots = activeComicPlayer?.comicHotspots?.[pageNum] || [];
  if (!spots.length) {
    DOM.comicHotspotMap.removeAttribute("viewBox");
    return;
  }
  DOM.comicHotspotMap.setAttribute("viewBox", spots[0].viewBox || "0 0 2688 1512");
  spots.forEach((spot) => {
    const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
    g.setAttribute("class", "comic-hotspot");
    g.setAttribute("tabindex", "0");
    g.setAttribute("role", "button");
    g.setAttribute("aria-label", spot.ariaLabel || "Play comic voice line");

    const poly = document.createElementNS("http://www.w3.org/2000/svg", "polygon");
    poly.setAttribute("class", "comic-hotspot__shape");
    poly.setAttribute("points", spot.points);
    g.appendChild(poly);

    const trigger = (event) => {
      event.stopPropagation();
      playVoiceLine(spot.sound, g, spot.volume ?? 1.0);
      if (spot.achievementId) {
        unlockAchievement(spot.achievementId);
      }
    };
    g.addEventListener("click", trigger);
    g.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        trigger(event);
      }
    });
    DOM.comicHotspotMap.appendChild(g);
  });
}

function stepComicPage(delta) {
  if (!activeComicPlayer) return;
  const pages = activeComicPlayer.comicPages || [];
  if (!pages.length) return;
  const next = activeComicPage + delta;
  if (next < 0 || next >= pages.length) return;
  stopVoiceLine();
  activeComicPage = next;
  renderComicPage(delta > 0 ? 1 : -1);
}

function renderComicPage(direction = 0) {
  const pages = activeComicPlayer?.comicPages || [];
  DOM.comicPagesList.innerHTML = "";
  const token = ++comicRenderToken;

  if (!pages.length) {
    if (DOM.comicFrame) {
      DOM.comicFrame.hidden = true;
      DOM.comicFrame.classList.remove("comic-reader__frame--loading");
    }
    DOM.comicPageImg.hidden = true;
    DOM.comicPageImg.removeAttribute("src");
    if (DOM.comicHotspotMap) DOM.comicHotspotMap.innerHTML = "";
    DOM.comicEmpty.hidden = false;
    DOM.comicPrevBtn.disabled = true;
    DOM.comicNextBtn.disabled = true;
    return;
  }

  DOM.comicEmpty.hidden = true;
  DOM.comicPrevBtn.disabled = activeComicPage === 0;
  DOM.comicNextBtn.disabled = activeComicPage >= pages.length - 1;

  pages.forEach((_, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `comic-page-btn${idx === activeComicPage ? " comic-page-btn--active" : ""}`;
    btn.textContent = String(idx + 1);
    btn.addEventListener("click", () => {
      if (idx === activeComicPage) return;
      stopVoiceLine();
      const dir = idx > activeComicPage ? 1 : -1;
      activeComicPage = idx;
      renderComicPage(dir);
    });
    DOM.comicPagesList.appendChild(btn);
  });

  const targetUrl = pages[activeComicPage];
  const cached = comicImageCache.get(targetUrl);

  const commitPage = () => {
    if (token !== comicRenderToken) return;
    if (DOM.comicFrame) {
      DOM.comicFrame.hidden = false;
      DOM.comicFrame.classList.remove("comic-reader__frame--loading", "comic-reader__img--next", "comic-reader__img--prev");
    }
    DOM.comicPageImg.hidden = false;
    DOM.comicPageImg.src = targetUrl;
    renderComicHotspots();
    if (direction !== 0 && DOM.comicFrame) {
      playNextPageSound();
      void DOM.comicFrame.offsetWidth;
      DOM.comicFrame.classList.add(direction > 0 ? "comic-reader__img--next" : "comic-reader__img--prev");
    }
  };

  if (cached && cached.loaded) {
    commitPage();
  } else {
    if (DOM.comicFrame) {
      DOM.comicFrame.hidden = false;
      DOM.comicFrame.classList.add("comic-reader__frame--loading");
    }
    ensureComicImageLoaded(targetUrl).then(commitPage);
  }
}

function scrollToPlayerProfile(playerId) {
  const screen = document.querySelector(`#profile-${playerId}`);
  if (!screen) {
    return;
  }

  document.querySelectorAll(".profile-screen--active").forEach((el) => {
    el.classList.remove("profile-screen--active");
  });

  screen.classList.add("profile-screen--active");
  screen.scrollIntoView({ behavior: "smooth", block: "start" });

  if (activeProfileTimer) {
    window.clearTimeout(activeProfileTimer);
  }
  activeProfileTimer = window.setTimeout(() => {
    screen.classList.remove("profile-screen--active");
    activeProfileTimer = null;
  }, 2200);
}

function toggleDraftRunning() {
  if (!getCurrentStep()) {
    return;
  }
  if (!state.started) {
    state.started = true;
    state.running = true;
  } else {
    state.running = !state.running;
  }
  lastTick = performance.now();
  renderActionSummary();
  renderControls();
}

function handleGlobalSearchKeydown(event) {
  if (currentView !== "drafts") {
    return;
  }

  if (event.ctrlKey || event.metaKey || event.altKey) {
    return;
  }

  const target = event.target;
  if (target && ((target.tagName === "INPUT" && target.type !== "range") || target.tagName === "TEXTAREA" || target.isContentEditable)) {
    return;
  }

  if (event.key === "Escape") {
    if (searchQuery) {
      event.preventDefault();
      clearSearch(true);
    }
    return;
  }

  if (event.key === "Backspace" || event.key === "Delete") {
    if (searchQuery) {
      event.preventDefault();
      updateSearchQuery(searchQuery.slice(0, -1));
    }
    return;
  }

  if ((event.code === "Space" || event.key === " ") && !searchQuery) {
    if (
      (DOM.videoModal && DOM.videoModal.classList.contains("video-modal--open")) ||
      (DOM.comicModal && DOM.comicModal.classList.contains("comic-modal--open"))
    ) {
      return;
    }
    event.preventDefault();
    if (!event.repeat) {
      toggleDraftRunning();
    }
    return;
  }

  if (event.key.length === 1 && /^[a-zA-Z0-9 '\-]$/.test(event.key)) {
    event.preventDefault();
    if (searchQuery.length < 24) {
      updateSearchQuery(searchQuery + event.key);
    }
  }
}

function updateSearchQuery(nextQuery) {
  searchQuery = nextQuery;
  if (searchOverlayTimer) {
    window.clearTimeout(searchOverlayTimer);
    searchOverlayTimer = null;
  }

  if (searchQuery) {
    searchOverlayVisible = true;
    searchOverlayTimer = window.setTimeout(() => {
      searchOverlayVisible = false;
      searchOverlayTimer = null;
      renderSearchOverlay();
    }, 1500);
  } else {
    searchOverlayVisible = false;
  }

  renderSearchOverlay();
  renderHeroGroups();
}

function clearSearch(shouldRender = true) {
  const hadQuery = Boolean(searchQuery);
  searchQuery = "";
  searchOverlayVisible = false;
  if (searchOverlayTimer) {
    window.clearTimeout(searchOverlayTimer);
    searchOverlayTimer = null;
  }

  if (shouldRender && hadQuery) {
    renderSearchOverlay();
    renderHeroGroups();
  } else if (!shouldRender) {
    renderSearchOverlay();
  }
}

function normalizeSearch(value) {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

function matchesHeroSearch(hero, query) {
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) {
    return true;
  }

  if (hero.name.toLowerCase().includes(trimmed)) {
    return true;
  }

  const normalizedQuery = normalizeSearch(trimmed);
  if (!normalizedQuery) {
    return true;
  }

  if (normalizeSearch(hero.name).includes(normalizedQuery)) {
    return true;
  }

  const initials = hero.name
    .toLowerCase()
    .split(/[\s-]+/)
    .map((word) => word[0] || "")
    .join("");
  return initials.startsWith(normalizedQuery);
}

function renderSearchOverlay() {
  const active = Boolean(searchQuery.trim()) && searchOverlayVisible;
  if (!active) {
    DOM.searchOverlay.classList.remove("search-overlay--visible");
    DOM.searchOverlay.setAttribute("aria-hidden", "true");
    return;
  }

  DOM.searchOverlayText.textContent = searchQuery.toUpperCase();
  DOM.searchOverlay.classList.add("search-overlay--visible");
  DOM.searchOverlay.setAttribute("aria-hidden", "false");
}

function render() {
  renderActionSummary();
  renderHeroGroups();
  renderDraftLadder();
  renderSelectedHero();
  renderControls();
}

function renderActionSummary() {
  const currentStep = getCurrentStep();
  const isComplete = !currentStep;
  const usingReserve = currentStep && state.mainTimeRemaining <= 0;

  DOM.currentActionLabel.textContent = isComplete
    ? "Draft complete"
    : `${TEAM_META[currentStep.team].label} ${currentStep.kind === "ban" ? "ban" : "pick"}`;

  DOM.currentActionHint.textContent = isComplete
    ? "All 24 actions complete"
    : currentStep.number <= 4
      ? "Opening ban phase"
      : currentStep.kind === "ban"
        ? "Standard ban phase"
        : "Pick phase";

  DOM.mainClock.textContent = isComplete ? "00:00" : formatClock(state.mainTimeRemaining);
  DOM.clockModeLabel.textContent = isComplete
    ? "Completed"
    : !state.started
      ? "Press Start to begin"
      : usingReserve
        ? `${TEAM_META[currentStep.team].label} reserve in use`
        : "Main time";

  DOM.radiantReserve.textContent = formatClock(state.reserve.radiant);
  DOM.direReserve.textContent = formatClock(state.reserve.dire);
  DOM.pauseBtn.textContent = !state.started
    ? "Start"
    : state.running && !isComplete
      ? "Pause"
      : "Resume";
  DOM.pauseBtn.classList.toggle("ghost-button--start", !state.started);
}

function renderHeroGroups() {
  const board = deriveBoard();
  DOM.heroGroups.innerHTML = "";

  ATTRIBUTE_GROUPS.forEach((group) => {
    const section = document.createElement("section");
    section.className = `hero-group hero-group--${group.id}`;

    const header = document.createElement("div");
    header.className = "hero-group__header";
    header.innerHTML = `
      <span class="hero-group__label">${group.label}</span>
    `;

    const grid = document.createElement("div");
    grid.className = "hero-group__grid";

    HEROES
      .filter((hero) => hero.attribute === group.id)
      .sort((a, b) => a.name.localeCompare(b.name))
      .forEach((hero) => {
        grid.appendChild(buildHeroCard(hero, board));
      });

    section.appendChild(header);
    section.appendChild(grid);
    DOM.heroGroups.appendChild(section);
  });
}

function buildHeroCard(hero, board) {
  const currentStep = getCurrentStep();
  const heroState = board.statusByHero.get(hero.slug);
  const statusClass = heroState
    ? heroState.kind === "ban"
      ? "hero-card--banned hero-card--disabled"
      : `hero-card--picked-${heroState.team} hero-card--disabled`
    : "";
  const isSelected = state.selectedHero === hero.slug ? "hero-card--selected" : "";
  const isSearching = Boolean(searchQuery.trim());
  const isMatch = isSearching ? matchesHeroSearch(hero, searchQuery) : false;
  const searchClass = isSearching
    ? isMatch
      ? "hero-card--matched"
      : "hero-card--dimmed"
    : "";
  const card = document.createElement("button");

  card.type = "button";
  card.className = `hero-card ${statusClass} ${searchClass} ${isSelected}`.trim();
  card.setAttribute("aria-label", hero.name);
  card.setAttribute("aria-pressed", String(state.selectedHero === hero.slug));
  card.innerHTML = `
    <div class="hero-card__image-wrap">
      <img class="hero-card__image" src="${hero.image}" alt="${hero.name}">
      ${heroState ? `<span class="hero-card__overlay">${heroState.kind === "ban" ? "Ban" : TEAM_META[heroState.team].label}</span>` : ""}
    </div>
  `;

  if (!currentStep && !heroState) {
    card.classList.add("hero-card--disabled");
  }

  card.addEventListener("click", () => {
    state.selectedHero = hero.slug;
    renderHeroGroups();
    renderSelectedHero();
    renderControls();
  });

  return card;
}

function renderDraftLadder() {
  DOM.draftLadder.innerHTML = "";
  const PITCH = 28;
  const GAP = 3;
  const SLOT_H = { ban: 38, pick: 50 };

  const board = document.createElement("div");
  board.className = "ladder";
  const lanes = {
    radiant: document.createElement("div"),
    dire: document.createElement("div")
  };
  lanes.radiant.className = "ladder-lane ladder-lane--radiant";
  lanes.dire.className = "ladder-lane ladder-lane--dire";
  const numbers = document.createElement("div");
  numbers.className = "ladder-numbers";

  const bottoms = { radiant: 0, dire: 0 };
  const items = state.sequence.map((step, index) => {
    const action = state.actions[index] || null;
    const isCurrent = state.currentIndex === index;
    const centerY = index * PITCH + PITCH / 2;
    const height = SLOT_H[step.kind];
    const top = Math.max(centerY - height / 2, bottoms[step.team] ? bottoms[step.team] + GAP : 0);
    bottoms[step.team] = top + height;
    return { step, index, action, isCurrent, centerY, height, top };
  });

  const total = Math.max(state.sequence.length * PITCH, bottoms.radiant, bottoms.dire);
  const pct = (v) => `${(v / total) * 100}%`;

  items.forEach(({ step, index, action, isCurrent, centerY, height, top }) => {
    const slot = buildDraftSlot({ step, action, isCurrent });
    slot.style.top = pct(top);
    slot.style.height = pct(height);
    lanes[step.team].appendChild(slot);

    const line = document.createElement("span");
    line.className = "ladder-line";
    line.style.top = pct(centerY);
    lanes[step.team].appendChild(line);

    const num = document.createElement("div");
    num.className = `ladder-num${isCurrent ? " ladder-num--current" : ""}`;
    num.style.top = pct(index * PITCH);
    num.style.height = pct(PITCH);
    num.textContent = step.number;
    numbers.appendChild(num);
  });

  [lanes.radiant, numbers, lanes.dire].forEach((el) => {
    board.appendChild(el);
  });
  DOM.draftLadder.appendChild(board);
}
function buildDraftSlot({ step, action, isCurrent }) {
  const slot = document.createElement("div");
  const classes = ["draft-slot", `draft-slot--${step.kind}`];

  if (action?.heroSlug) {
    const hero = HEROES.find((item) => item.slug === action.heroSlug);
    classes.push("draft-slot--filled");
    slot.innerHTML = `<img src="${hero.image}" alt="${hero.name}">`;
  } else if (action?.skipped) {
    classes.push("draft-slot--skip");
    slot.innerHTML = `<span class="draft-slot__x">✕</span>`;
  } else if (isCurrent) {
    classes.push("draft-slot--current");
    slot.innerHTML = `<span class="draft-slot__state">${step.kind === "ban" ? "BAN" : "PICK"}</span>`;
  }

  slot.className = classes.join(" ");
  return slot;
}

function renderSelectedHero() {
  const board = deriveBoard();
  const currentStep = getCurrentStep();
  const hero = HEROES.find((entry) => entry.slug === state.selectedHero);
  const heroState = hero ? board.statusByHero.get(hero.slug) : null;
  const btn = DOM.confirmActionBtn;

  btn.style.backgroundImage = "";
  DOM.confirmAction.className = "draft-confirm__action";

  if (!currentStep) {
    DOM.confirmName.textContent = "DRAFT COMPLETE";
    DOM.confirmAction.textContent = "";
    return;
  }

  if (!hero) {
    DOM.confirmName.textContent = "SELECT A HERO";
    DOM.confirmAction.textContent = currentStep.kind === "ban" ? "BAN" : "PICK";
    DOM.confirmAction.classList.add(`draft-confirm__action--${currentStep.kind}`, "draft-confirm__action--dim");
    return;
  }

  btn.style.backgroundImage = `linear-gradient(90deg, rgba(8, 10, 20, 0.35), rgba(8, 10, 20, 0.7)), url("${hero.image}")`;
  DOM.confirmName.textContent = hero.name.toUpperCase();

  if (heroState) {
    DOM.confirmAction.textContent = heroState.kind === "ban" ? "BANNED" : "PICKED";
    DOM.confirmAction.classList.add("draft-confirm__action--dim");
    return;
  }

  DOM.confirmAction.textContent = currentStep.kind === "ban" ? "BAN" : "PICK";
  DOM.confirmAction.classList.add(`draft-confirm__action--${currentStep.kind}`);
}

function renderControls() {
  const currentStep = getCurrentStep();
  const board = deriveBoard();
  const selectedState = state.selectedHero ? board.statusByHero.get(state.selectedHero) : null;
  const canConfirm = Boolean(state.started && currentStep && state.selectedHero && !selectedState);

  DOM.undoBtn.disabled = state.history.length === 0;
  DOM.confirmActionBtn.disabled = !canConfirm;
}

function deriveBoard() {
  const statusByHero = new Map();

  state.actions.forEach((action, index) => {
    const step = state.sequence[index];
    if (action.heroSlug) {
      statusByHero.set(action.heroSlug, { team: step.team, kind: step.kind });
    }
  });

  return { statusByHero };
}

function resolveAction(actionPayload) {
  const currentStep = getCurrentStep();
  if (!currentStep) {
    return;
  }

  pushHistorySnapshot();
  state.actions = [...state.actions, actionPayload];
  state.currentIndex += 1;
  state.mainTimeRemaining = state.sequence[state.currentIndex]?.baseTime || 0;
  state.selectedHero = actionPayload.heroSlug;
  state.running = state.currentIndex < state.sequence.length;
  lastTick = performance.now();
  clearSearch(false);
  render();
}

function undoLastAction() {
  const snapshot = state.history.pop();
  if (!snapshot) {
    return;
  }

  state.actions = snapshot.actions;
  state.currentIndex = snapshot.currentIndex;
  state.reserve = snapshot.reserve;
  state.mainTimeRemaining = snapshot.mainTimeRemaining;
  state.selectedHero = snapshot.selectedHero;
  state.running = snapshot.running;
  lastTick = performance.now();
  render();
}

function pushHistorySnapshot() {
  state.history.push({
    actions: state.actions.map((action) => ({ ...action })),
    reserve: { ...state.reserve },
    currentIndex: state.currentIndex,
    mainTimeRemaining: state.mainTimeRemaining,
    selectedHero: state.selectedHero,
    running: state.running
  });
}

function getCurrentStep() {
  return state.sequence[state.currentIndex] || null;
}

function getRandomAvailableHero() {
  const board = deriveBoard();
  const available = HEROES.filter((hero) => !board.statusByHero.has(hero.slug));
  if (!available.length) {
    return null;
  }
  return available[Math.floor(Math.random() * available.length)].slug;
}

function handleTimeout() {
  const currentStep = getCurrentStep();
  if (!currentStep) {
    return;
  }

  if (currentStep.kind === "ban") {
    resolveAction({ heroSlug: null, automated: true, skipped: true });
    return;
  }

  const heroSlug = getRandomAvailableHero();
  if (!heroSlug) {
    return;
  }

  resolveAction({ heroSlug, automated: true, random: true });
}

function resetDraft() {
  clearSearch(false);
  state = createInitialState();
  render();
  lastTick = performance.now();
}

function startTicker() {
  window.setInterval(() => {
    const currentStep = getCurrentStep();
    if (!state.started || !state.running || !currentStep) {
      return;
    }

    const now = performance.now();
    let delta = (now - lastTick) / 1000;
    lastTick = now;

    if (state.mainTimeRemaining > 0) {
      const spentMain = Math.min(delta, state.mainTimeRemaining);
      state.mainTimeRemaining -= spentMain;
      delta -= spentMain;
    }

    if (delta > 0) {
      state.reserve[currentStep.team] = Math.max(0, state.reserve[currentStep.team] - delta);
    }

    if (state.mainTimeRemaining <= 0 && state.reserve[currentStep.team] <= 0) {
      state.mainTimeRemaining = 0;
      state.reserve[currentStep.team] = 0;
      handleTimeout();
      return;
    }

    renderActionSummary();
  }, 200);
}

function formatClock(seconds) {
  const safeSeconds = Math.max(0, Math.ceil(seconds));
  const minutes = Math.floor(safeSeconds / 60);
  const remainder = safeSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(remainder).padStart(2, "0")}`;
}

function toTitleCase(value) {
  return value.replace(/\b\w/g, (character) => character.toUpperCase());
}
