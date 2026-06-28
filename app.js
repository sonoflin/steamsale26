const games = [
  {
    id: 2956680, title: "LORT", players: 8, cap: "1–8 players", capNote: "true co-op", mode: "CO-OP", price: 9.74, original: 14.99, discount: 35,
    review: 77, reviews: 4103, fit: 96, session: "quick", genre: "Action roguelite", vibes: ["Roguelite", "Low setup"],
    why: "Eight real co-op slots, snappy runs, absurd power stacking, and almost no homework before the fun starts.",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2956680/fe35f7df77eec6a5432a3ff25d5f2bff49d25f7c/header.jpg", badge: "BEST NEW PICK"
  },
  {
    id: 880940, title: "Pummel Party", players: 8, cap: "4–8 players", capNote: "online or local", mode: "PARTY", price: 8.99, original: 14.99, discount: 40,
    review: 89, reviews: 57275, fit: 99, session: "quick", genre: "Party", vibes: ["Chaos", "Controllers"],
    why: "The closest PC gets to a vicious Mario Party night. Board games, minigames, and seven people laughing at one unlucky soul.",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/880940/header.jpg", badge: "LAN ESSENTIAL"
  },
  {
    id: 602960, title: "Barotrauma", players: 16, cap: "Up to 16", capNote: "co-op crew", mode: "CO-OP", price: 17.49, original: 34.99, discount: 50,
    review: 94, reviews: 87460, fit: 95, session: "deep", genre: "Submarine sim", vibes: ["Roles", "Betrayal"],
    why: "Seven is the sweet spot: enough people to staff a submarine, and just enough ambiguity for spectacular blame.",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/602960/header.jpg", badge: "BEST STORIES"
  },
  {
    id: 892970, title: "Valheim", players: 10, cap: "1–10 players", capNote: "dedicated ready", mode: "CO-OP", price: 9.99, original: 19.99, discount: 50,
    review: 94, reviews: 536109, fit: 95, session: "deep", genre: "Survival", vibes: ["Build", "Explore"],
    why: "A proven all-day anchor: clear group goals, painless joining, great low-key moments, and bosses that make seven people matter.",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/892970/de0bdcf6c008c508a79d8e75eb91fc67f4bebd5d/header.jpg", badge: "BEST DEEP DIVE", setup: "Server recommended"
  },
  {
    id: 1621690, title: "Core Keeper", players: 8, cap: "2–8 players", capNote: "drop-in co-op", mode: "CO-OP", price: 13.99, original: 19.99, discount: 30,
    review: 93, reviews: 65115, fit: 94, session: "deep", genre: "Mining sandbox", vibes: ["Build", "Bosses"],
    why: "Terraria energy with cleaner onboarding. Everyone can mine, farm, automate, decorate, or quietly wander toward a boss.",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1621690/header.jpg"
  },
  {
    id: 1203620, title: "Enshrouded", players: 16, cap: "Up to 16", capNote: "co-op server", mode: "CO-OP", price: 23.99, original: 29.99, discount: 20,
    review: 86, reviews: 102796, fit: 88, session: "deep", genre: "Survival RPG", vibes: ["Build", "Adventure"],
    why: "The high-spec, high-ambition option: generous 16-player support, excellent building, and enough questing for a full weekend.",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1203620/af8b9194eac08ec4c5de9b193b88dab6b4013c1b/header_alt_assets_1.jpg"
  },
  {
    id: 477160, title: "Human Fall Flat", players: 8, cap: "Up to 8", capNote: "online co-op", mode: "CO-OP", price: 5.99, original: 19.99, discount: 70,
    review: 95, reviews: 224972, fit: 96, session: "quick", genre: "Physics puzzle", vibes: ["Slapstick", "Low stakes"],
    why: "A perfect late-night reset. The puzzles are excuses; the actual game is watching six friends fail to lift a plank.",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/477160/61fc37ab66cdda1119ec6b56c2c06c9ad0179842/header.jpg"
  },
  {
    id: 431240, title: "Golf With Your Friends", players: 12, cap: "Up to 12", capNote: "simultaneous", mode: "PARTY", price: 1.49, original: 14.99, discount: 90,
    review: 87, reviews: 74196, fit: 98, session: "quick", genre: "Mini golf", vibes: ["Warm-up", "Cheap"],
    why: "The best arrival-window game on the board. Twelve slots, simultaneous turns, instant comprehension, absurdly cheap.",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/431240/header.jpg", badge: "BEST $1.49"
  },
  {
    id: 945360, title: "Among Us", players: 15, cap: "4–15 players", capNote: "online / local Wi-Fi", mode: "SOCIAL", price: 2.99, original: 4.99, discount: 40,
    review: 92, reviews: 735554, fit: 91, session: "quick", genre: "Social deduction", vibes: ["Deception", "Fast"],
    why: "Still a superb seven-person accusation engine. Best used as a 45-minute change of pace, not the whole evening.",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/945360/header.jpg"
  },
  {
    id: 108600, title: "Project Zomboid", players: 16, cap: "16-player default*", capNote: "server configurable", mode: "SERVER CFG", modeClass: "config", price: 13.39, original: 19.99, discount: 33,
    review: 94, reviews: 455873, fit: 87, session: "deep", genre: "Zombie survival", vibes: ["Hardcore", "Persistent"],
    why: "Brilliant if your crew enjoys planning and failure. Give one friend server duty and expect the first hour to be gloriously grim.",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/108600/header.jpg", setup: "Dedicated server"
  },
  {
    id: 251570, title: "7 Days to Die", players: 8, cap: "Up to 8", capNote: "LAN co-op", mode: "CO-OP", price: 24.74, original: 44.99, discount: 45,
    review: 87, reviews: 401337, fit: 86, session: "deep", genre: "Zombie survival", vibes: ["Craft", "Defense"],
    why: "A complete seven-player survival arc in miniature: loot, fortify, then discover your fort was not remotely adequate.",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/251570/header.jpg", lan: true, setup: "Host world first"
  },
  {
    id: 1326470, title: "Sons Of The Forest", players: 8, cap: "Up to 8", capNote: "online co-op", mode: "CO-OP", price: 8.99, original: 29.99, discount: 70,
    review: 88, reviews: 310276, fit: 94, session: "deep", genre: "Survival horror", vibes: ["Horror", "Build"],
    why: "A startling amount of production value for nine dollars. Seven builders turn a grim survival game into chaotic glamping.",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1326470/header.jpg", badge: "AAA-SCALE VALUE"
  },
  {
    id: 242760, title: "The Forest", players: 8, cap: "Up to 8", capNote: "online co-op", mode: "CO-OP", price: 4.39, original: 19.99, discount: 78,
    review: 96, reviews: 675002, fit: 95, session: "deep", genre: "Survival horror", vibes: ["Horror", "Bargain"],
    why: "Older, leaner, and an exceptional bargain. It gets scary fast and the full campaign actually fits a committed LAN weekend.",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/242760/header.jpg"
  },
  {
    id: 1604030, title: "V Rising", players: 40, cap: "40-player server*", capNote: "set clan size to 7", mode: "SERVER CFG", modeClass: "config", price: 15.74, original: 34.99, discount: 55,
    review: 89, reviews: 135184, fit: 88, session: "deep", genre: "Action survival", vibes: ["Bosses", "Base build"],
    why: "Excellent combat and progression for a serious group. On a private PvE server, raise ClanSize so all seven share a clan.",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1604030/be49834ab147ad22ba17005fb847c93917d18b97/header.jpg", lan: true, setup: "Edit ClanSize"
  },
  {
    id: 322330, title: "Don't Starve Together", players: 64, cap: "6 default · 64 max*", capNote: "set MaxPlayers to 7", mode: "SERVER CFG", modeClass: "config", price: 1.49, original: 14.99, discount: 90,
    review: 95, reviews: 535879, fit: 93, session: "deep", genre: "Survival", vibes: ["Hard", "Cheapest"],
    why: "An almost comical amount of game for $1.49. One tiny server setting gets the seventh chair in; difficulty does the rest.",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/322330/da5d1bc20a2b35fe987c68047ba96a7f3d25c982/header_alt_assets_50.jpg", setup: "Set MaxPlayers=7"
  },
  {
    id: 413150, title: "Stardew Valley", players: 8, cap: "Up to 8", capNote: "online co-op", mode: "CO-OP", price: 8.99, original: 14.99, discount: 40,
    review: 98, reviews: 1016535, fit: 90, session: "deep", genre: "Farming RPG", vibes: ["Cozy", "Long haul"],
    why: "The gentlest possible all-day option. Eight-player PC farms are official now, and every personality can find a job.",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/413150/header.jpg"
  },
  {
    id: 105600, title: "Terraria", players: 8, cap: "8+ recommended", capNote: "dedicated server", mode: "CO-OP", price: 4.99, original: 9.99, discount: 50,
    review: 97, reviews: 1531479, fit: 94, session: "deep", genre: "Sandbox adventure", vibes: ["Explore", "Bosses"],
    why: "A near-bottomless co-op classic that runs on almost anything. Start a fresh expert world and let seven specialties emerge.",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/105600/header.jpg", setup: "Server recommended"
  },
  {
    id: 563560, title: "Alien Swarm: Reactive Drop", players: 8, cap: "Up to 8", capNote: "tactical co-op", mode: "CO-OP", price: 0, original: 0, discount: 0,
    review: 95, reviews: 23625, fit: 97, session: "quick", genre: "Top-down shooter", vibes: ["Free", "Tactical"],
    why: "The zero-dollar sleeper hit: eight-player campaigns, distinct classes, workshop missions, and proper friendly-fire panic.",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/563560/header.jpg", badge: "BEST FREE CO-OP"
  },
  {
    id: 550, title: "Left 4 Dead 2", players: 8, cap: "8 in Versus*", capNote: "4v3 works", mode: "VS MODE", modeClass: "versus", price: 1.99, original: 9.99, discount: 80,
    review: 98, reviews: 1040334, fit: 96, session: "quick", genre: "Co-op shooter", vibes: ["Classic", "4v3"],
    why: "Campaign co-op stops at four, but seven fit perfectly into private Versus. Still one of the best asymmetrical team games ever made.",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/550/header.jpg"
  },
  {
    id: 813780, title: "Age of Empires II: Definitive Edition", players: 8, cap: "Up to 8", capNote: "FFA or teams", mode: "STRATEGY", price: 12.24, original: 34.99, discount: 65,
    review: 95, reviews: 179694, fit: 91, session: "deep", genre: "RTS", vibes: ["Teams", "Classic"],
    why: "A real eight-slot strategy staple. Use 3v4 teams and a treaty timer if skill levels are wildly uneven.",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/813780/header.jpg", lan: true
  },
  {
    id: 289070, title: "Sid Meier's Civilization VI", players: 12, cap: "Up to 12 on PC*", capNote: "map dependent · LAN", mode: "STRATEGY", price: 5.99, original: 59.99, discount: 90,
    review: 86, reviews: 375323, fit: 83, session: "deep", genre: "4X strategy", vibes: ["Diplomacy", "All day"],
    why: "The deepest discount here and a great seven-player diplomacy machine—if everyone sincerely means it when they say 'one more turn.'",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/289070/header.jpg", lan: true
  },
  {
    id: 286160, title: "Tabletop Simulator", players: 10, cap: "Up to 10", capNote: "workshop games", mode: "SANDBOX", price: 9.99, original: 19.99, discount: 50,
    review: 96, reviews: 73428, fit: 90, session: "quick", genre: "Board game sandbox", vibes: ["Workshop", "Flexible"],
    why: "The emergency everything-machine. Pre-subscribe to two workshop games so nobody spends LAN time browsing a digital shelf.",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/286160/header.jpg", setup: "Preload workshop"
  },
  {
    id: 228380, title: "Wreckfest", players: 24, cap: "Up to 24", capNote: "racing / derby", mode: "RACING", price: 2.99, original: 29.99, discount: 90,
    review: 88, reviews: 40310, fit: 97, session: "quick", genre: "Racing", vibes: ["Derby", "Controller"],
    why: "Three dollars buys the best one-hour palate cleanser on this list. Private derbies turn race skill into an optional extra.",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/228380/header.jpg", badge: "BEST RACING DEAL"
  },
  {
    id: 572220, title: "MageQuit", players: 10, cap: "1–10 players", capNote: "local or online", mode: "ARENA", price: 5.99, original: 14.99, discount: 60,
    review: 94, reviews: 1421, fit: 92, session: "quick", genre: "Wizard brawler", vibes: ["Hidden gem", "Arena"],
    why: "A proper LAN deep cut: readable rounds, weird spell combos, ten slots, and just enough mastery for instant rivalries.",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/572220/header.jpg", badge: "HIDDEN GEM"
  },
  {
    id: 1048660, title: "Knight Squad 2", players: 8, cap: "Up to 8", capNote: "arena modes", mode: "ARENA", price: 3.74, original: 14.99, discount: 75,
    review: 93, reviews: 222, fit: 91, session: "quick", genre: "Arcade arena", vibes: ["Fast", "Accessible"],
    why: "Tiny review count, enormous room energy. Two-minute modes, bots if someone gets food, and no onboarding speech required.",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1048660/header.jpg"
  },
  {
    id: 1260320, title: "Party Animals", players: 8, cap: "Up to 8", capNote: "online matches", mode: "PARTY", price: 11.99, original: 19.99, discount: 40,
    review: 80, reviews: 77576, fit: 89, session: "quick", genre: "Physics brawler", vibes: ["Slapstick", "Teams"],
    why: "Gorgeous, immediate physics comedy. Internet is required and matchmaking can be fussy, but the room payoff is real.",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1260320/header.jpg", setup: "Internet required"
  },
  {
    id: 2920570, title: "Dale & Dawson Stationery Supplies", players: 22, cap: "Up to 22", capNote: "social deduction", mode: "SOCIAL", price: 3.19, original: 7.99, discount: 60,
    review: 92, reviews: 8843, fit: 92, session: "quick", genre: "Social deduction", vibes: ["Roleplay", "Comedy"],
    why: "Seven is enough to make the office politics sing. Great voices and committed bits matter more than mechanical skill.",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2920570/header.jpg"
  },
  {
    id: 1782210, title: "Crab Game", players: 40, cap: "Up to 40", capNote: "party survival", mode: "PARTY", price: 0, original: 0, discount: 0,
    review: 91, reviews: 151343, fit: 89, session: "quick", genre: "Party", vibes: ["Free", "Disposable"],
    why: "Free, quick, and proudly ridiculous. It is the perfect install-while-we-wait backup, especially with a private lobby.",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1782210/header.jpg"
  },
  {
    id: 700330, title: "SCP: Secret Laboratory", players: 25, cap: "7+ private server*", capNote: "limit configurable", mode: "SERVER CFG", modeClass: "config", price: 0, original: 0, discount: 0,
    review: 91, reviews: 231516, fit: 86, session: "quick", genre: "Horror FPS", vibes: ["Free", "Roles"],
    why: "A chaotic free horror sandbox for groups that enjoy improvisation. Better once someone learns how to host a private server.",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/700330/19e84a7d25dc97d4ebf6358bbf8a5081330deaea/header.jpg", setup: "Private server"
  },
  {
    id: 2211170, title: "Unrailed 2: Back on Track", players: 8, cap: "8 in Versus*", capNote: "co-op is 4", mode: "VS MODE", modeClass: "versus", price: 13.99, original: 19.99, discount: 30,
    review: 88, reviews: 1926, fit: 84, session: "quick", genre: "Co-op builder", vibes: ["Teams", "New release"],
    why: "Its excellent co-op is capped at four, but the new 8-player versus mode supports a full 4v3 room showdown.",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2211170/e13148cadb42b138b5edce3e475045d4870ec263/header_alt_assets_6.jpg"
  },
  {
    id: 3241660, title: "R.E.P.O.", players: 6, cap: "Up to 6", capNote: "split 3 + 4", mode: "SPLIT SQUADS", modeClass: "versus", price: 6.49, original: 9.99, discount: 35,
    review: 96, reviews: 404915, fit: 91, session: "quick", genre: "Co-op horror", vibes: ["Horror", "Physics"],
    why: "One chair short, but too good to omit. Run two teams and compare extraction totals; swapping one spectator works surprisingly well.",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3241660/a12c92856b71315da885924ea5e1d5290c8025b8/header_alt_assets_2.jpg", badge: "BEST 6-PLAYER"
  },
  {
    id: 427410, title: "Abiotic Factor", players: 6, cap: "Up to 6", capNote: "split 3 + 4", mode: "SPLIT SQUADS", modeClass: "versus", price: 27.99, original: 34.99, discount: 20,
    review: 96, reviews: 56316, fit: 84, session: "deep", genre: "Survival crafting", vibes: ["Science", "Campaign"],
    why: "Excellent but expensive and one seat short. Best if somebody already owns it or your crew is happy to run parallel facilities.",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/427410/502a2f8680203a0dda18a46ba7f732ff737d54b7/header_alt_assets_6.jpg"
  },
  {
    id: 232090, title: "Killing Floor 2", players: 6, cap: "Up to 6 co-op", capNote: "12-player versus", mode: "SPLIT SQUADS", modeClass: "versus", price: 2.99, original: 29.99, discount: 90,
    review: 88, reviews: 128961, fit: 88, session: "quick", genre: "Horde shooter", vibes: ["Horde", "Cheap"],
    why: "Six-player survival is the headline; 12-player Versus Survival can technically seat everyone if your group wants monsters too.",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/232090/header.jpg"
  },
  {
    id: 548430, title: "Deep Rock Galactic", players: 4, cap: "Up to 4", capNote: "split 3 + 4", mode: "SPLIT SQUADS", modeClass: "versus", price: 8.99, original: 29.99, discount: 70,
    review: 97, reviews: 377214, fit: 90, session: "quick", genre: "Co-op shooter", vibes: ["Missions", "Teams"],
    why: "Worth the split because missions are self-contained and both squads can race assignments. Seven copies cost less than two full-price games.",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/548430/37b58a6c4816ee60b0ca97cb6724d6e904c58c41/header.jpg"
  },
  {
    id: 553850, title: "HELLDIVERS 2", players: 4, cap: "Up to 4", capNote: "split 3 + 4", mode: "SPLIT SQUADS", modeClass: "versus", price: 29.99, original: 39.99, discount: 25,
    review: 75, reviews: 1147925, fit: 78, session: "quick", genre: "Co-op shooter", vibes: ["Spectacle", "Premium"],
    why: "Fantastic room energy, but the priciest split-squad choice here. Buy only if the crew already wants it beyond this weekend.",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/553850/f11c258b04a5e3e7771c1bab60f324ebf6c6c6fb/header.jpg"
  },
  {
    id: 1599600, title: "PlateUp!", players: 4, cap: "Up to 4", capNote: "split 3 + 4", mode: "SPLIT SQUADS", modeClass: "versus", price: 5.99, original: 19.99, discount: 70,
    review: 95, reviews: 26537, fit: 88, session: "quick", genre: "Kitchen roguelite", vibes: ["Cozy chaos", "Teams"],
    why: "Two restaurants, one scoring rule, and seven people shouting about onions. A neat parallel-team tournament at this price.",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1599600/eb8fa3ad44fb5b4e4de4ef402101a55063797958/header.jpg"
  }
];

const sharedPicksParam = new URLSearchParams(window.location.search).get("picks");
const validGameIds = new Set(games.map(game => game.id));

function loadInitialShortlist() {
  if (sharedPicksParam !== null) {
    return sharedPicksParam.split(",").map(Number).filter(id => validGameIds.has(id));
  }
  try {
    return JSON.parse(localStorage.getItem("lobby-seven-shortlist") || "[]").map(Number).filter(id => validGameIds.has(id));
  } catch {
    return [];
  }
}

const state = {
  filter: "full",
  crewSize: 7,
  experience: "all",
  budget: "all",
  search: "",
  sort: "fit",
  limit: 12,
  shortlist: new Set(loadInitialShortlist())
};

if (sharedPicksParam !== null) {
  localStorage.setItem("lobby-seven-shortlist", JSON.stringify([...state.shortlist]));
}

const grid = document.querySelector("#game-grid");
const resultCount = document.querySelector("#result-count");
const loadMore = document.querySelector("#load-more");
const loadMoreCount = document.querySelector("#load-more-count");
const emptyState = document.querySelector("#empty-state");
const searchInput = document.querySelector("#game-search");
const sortInput = document.querySelector("#sort-games");
const experienceInput = document.querySelector("#experience-filter");
const budgetInput = document.querySelector("#budget-filter");
const filterDescription = document.querySelector("#filter-description");
const toast = document.querySelector("#toast");
const pickerDialog = document.querySelector("#picker-dialog");
let toastTimer;
let currentPick = null;

const filterCopy = {
  full: crew => `Fits ${crew} players in one supported mode`,
  all: () => "Crew-size requirement ignored",
  quick: crew => `Quick rounds that fit ${crew}`,
  campaign: crew => `Deep dives that fit ${crew}`,
  easy: crew => `Easy-start games that fit ${crew}`,
  lan: crew => `Native LAN games that fit ${crew}`,
  split: crew => `Two-squad options for a crew of ${crew}`
};

const experienceLabels = {
  all: "",
  coop: "Co-op adventure",
  party: "Party & chaos",
  survival: "Survival & building",
  shooter: "Shooters",
  strategy: "Strategy",
  social: "Social deduction",
  racing: "Racing"
};

const budgetLabels = {
  all: "",
  free: "Free only",
  5: "Under $5",
  10: "Under $10",
  15: "Under $15",
  25: "Under $25"
};

const money = value => value === 0 ? "FREE" : `$${value.toFixed(2)}`;
const compact = value => Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(value);

function getFilteredGames() {
  const needle = state.search.trim().toLowerCase();
  let filtered = games.filter(game => {
    const fitsCrew = game.players >= state.crewSize;
    const filterMatch = {
      full: fitsCrew,
      all: true,
      quick: fitsCrew && game.session === "quick",
      campaign: fitsCrew && game.session === "deep",
      easy: fitsCrew && !game.setup,
      lan: fitsCrew && Boolean(game.lan),
      split: game.players < state.crewSize && game.players >= Math.ceil(state.crewSize / 2)
    }[state.filter];

    if (!filterMatch) return false;
    if (!matchesExperience(game, state.experience)) return false;
    if (!matchesBudget(game, state.budget)) return false;
    if (!needle) return true;
    return [game.title, game.genre, game.why, game.mode, ...(game.vibes || [])].join(" ").toLowerCase().includes(needle);
  });

  filtered.sort((a, b) => {
    if (state.sort === "price") return a.price - b.price || b.fit - a.fit;
    if (state.sort === "discount") return b.discount - a.discount || b.fit - a.fit;
    if (state.sort === "reviews") return b.review - a.review || b.reviews - a.reviews;
    if (state.sort === "capacity") return b.players - a.players || b.fit - a.fit;
    return b.fit - a.fit || b.review - a.review;
  });

  return filtered;
}

function matchesExperience(game, experience) {
  if (experience === "all") return true;
  const genre = game.genre.toLowerCase();
  const mode = game.mode.toLowerCase();
  const vibes = game.vibes.join(" ").toLowerCase();
  if (experience === "coop") return mode.includes("co-op") || genre.includes("co-op") || genre.includes("adventure") || (mode.includes("server") && !genre.includes("social"));
  if (experience === "party") return mode.includes("party") || mode.includes("arena") || genre.includes("golf") || vibes.includes("chaos") || vibes.includes("slapstick");
  if (experience === "survival") return genre.includes("survival") || genre.includes("sandbox") || genre.includes("farming");
  if (experience === "shooter") return genre.includes("shooter") || genre.includes("fps");
  if (experience === "strategy") return genre.includes("strategy") || genre.includes("rts") || genre.includes("4x");
  if (experience === "social") return genre.includes("social") || mode.includes("social") || vibes.includes("deception");
  if (experience === "racing") return genre.includes("racing");
  return true;
}

function matchesBudget(game, budget) {
  if (budget === "all") return true;
  if (budget === "free") return game.price === 0;
  return game.price < Number(budget);
}

function seats(game) {
  const hot = Math.min(game.players, 7);
  return Array.from({ length: 7 }, (_, index) => `<i class="${index < hot ? "hot" : ""}"></i>`).join("");
}

function gameCard(game) {
  const saved = state.shortlist.has(game.id);
  const groupTotal = game.price * 7;
  const tags = [
    ...game.vibes.slice(0, 2).map(v => `<span class="tag">${v}</span>`),
    game.lan ? `<span class="tag lan">Native LAN</span>` : "",
    game.setup ? `<span class="tag setup">${game.setup}</span>` : ""
  ].join("");

  return `
    <article class="game-card" data-game-id="${game.id}">
      <div class="card-art">
        <img src="${game.image}" alt="${game.title} Steam artwork" loading="lazy" />
        ${game.badge ? `<span class="rank-badge">${game.badge}</span>` : ""}
        <span class="mode-badge ${game.modeClass || ""}">${game.mode}</span>
      </div>
      <div class="card-body">
        <div class="card-title-line">
          <h3 title="${game.title}">${game.title}</h3>
          <button class="heart-btn ${saved ? "saved" : ""}" type="button" data-shortlist="${game.id}" aria-label="${saved ? "Remove" : "Add"} ${game.title} ${saved ? "from" : "to"} shortlist" aria-pressed="${saved}">${saved ? "♥" : "♡"}</button>
        </div>
        <div class="meta-row"><span>${game.genre}</span><i></i><span class="review-score">${game.review}% positive</span><span>${compact(game.reviews)} reviews</span></div>
        <p class="card-why">${game.why}</p>
        <div class="tag-row">${tags}</div>
        <div class="card-cap-line">
          <div class="capacity"><span class="capacity-icon" aria-hidden="true">${seats(game)}</span><span><strong>${game.cap}</strong><small>${game.capNote}</small></span></div>
          <div class="fit-score"><span>${game.fit}</span><small>LAN<br />FIT</small></div>
        </div>
        <div class="card-price-line">
          <div class="price-box">
            <strong class="${game.price === 0 ? "free" : ""}">${money(game.price)}</strong>
            ${game.original > game.price ? `<s>$${game.original.toFixed(2)}</s>` : ""}
            <small>${game.price === 0 ? "$0 for the whole crew" : `${money(groupTotal)} for all 7`}</small>
          </div>
          ${game.discount ? `<span class="discount-pill">−${game.discount}%</span>` : ""}
          <a class="steam-link" href="https://store.steampowered.com/app/${game.id}/" target="_blank" rel="noreferrer" aria-label="View ${game.title} on Steam">Steam</a>
        </div>
      </div>
    </article>`;
}

function renderGames() {
  const filtered = getFilteredGames();
  const visible = filtered.slice(0, state.limit);
  grid.innerHTML = visible.map(gameCard).join("");
  resultCount.textContent = filtered.length;
  const activeDetails = [
    filterCopy[state.filter](state.crewSize),
    experienceLabels[state.experience],
    budgetLabels[state.budget],
    state.search ? `Matching “${state.search}”` : ""
  ].filter(Boolean);
  filterDescription.textContent = activeDetails.join(" · ");
  document.querySelector("#fit-filter-label").textContent = `Fits all ${state.crewSize}`;
  document.querySelector("#catalog-subtitle").textContent = `Tune the board for ${state.crewSize} players, budget, and the room's mood.`;
  emptyState.hidden = filtered.length !== 0;
  grid.hidden = filtered.length === 0;

  const remaining = filtered.length - visible.length;
  loadMore.hidden = remaining <= 0;
  loadMoreCount.textContent = remaining > 0 ? `+${remaining}` : "";
  bindShortlistButtons(grid);
}

function persistShortlist() {
  localStorage.setItem("lobby-seven-shortlist", JSON.stringify([...state.shortlist]));
}

function toggleShortlist(id, showMessage = true) {
  const game = games.find(item => item.id === id);
  if (!game) return;
  const wasSaved = state.shortlist.has(id);
  if (wasSaved) state.shortlist.delete(id);
  else state.shortlist.add(id);
  persistShortlist();
  updateShortlistCounts();
  renderGames();
  renderShortlist();
  if (showMessage) showToast(wasSaved ? "Removed from shortlist" : `${game.title} added`);
}

function bindShortlistButtons(root) {
  root.querySelectorAll("[data-shortlist]").forEach(button => {
    button.addEventListener("click", () => toggleShortlist(Number(button.dataset.shortlist)));
  });
}

function updateShortlistCounts() {
  document.querySelector("#nav-shortlist-count").textContent = state.shortlist.size;
  document.querySelector("#mobile-shortlist-count").textContent = state.shortlist.size;
  document.querySelector("#bottom-shortlist-count").textContent = state.shortlist.size;
}

function renderShortlist() {
  const selected = games.filter(game => state.shortlist.has(game.id));
  const perPerson = selected.reduce((sum, game) => sum + game.price, 0);
  const originalPerPerson = selected.reduce((sum, game) => sum + game.original, 0);
  const groupTotal = perPerson * 7;
  const savings = (originalPerPerson - perPerson) * 7;

  document.querySelector("#shortlist-group-total").textContent = `$${groupTotal.toFixed(2)}`;
  document.querySelector("#shortlist-per-person").textContent = `$${perPerson.toFixed(2)} per person`;
  document.querySelector("#shortlist-title-count").textContent = `${selected.length} ${selected.length === 1 ? "game" : "games"}`;
  document.querySelector("#shortlist-savings").textContent = `$${savings.toFixed(2)} saved vs. list`;
  document.querySelector("#shortlist-empty").hidden = selected.length > 0;

  document.querySelector("#shortlist-grid").innerHTML = selected.map(game => `
    <article class="shortlist-row">
      <img src="${game.image}" alt="" />
      <div><b>${game.title}</b><span>${game.cap} · ${money(game.price)} each</span><strong>${money(game.price * 7)} crew total</strong></div>
      <button type="button" data-shortlist="${game.id}" aria-label="Remove ${game.title}">×</button>
    </article>`).join("");
  bindShortlistButtons(document.querySelector("#shortlist-grid"));
}

function showToast(message) {
  clearTimeout(toastTimer);
  toast.querySelector("b").textContent = message;
  toast.classList.add("show");
  toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
}

function rollGame() {
  const pool = getFilteredGames();
  if (!pool.length) {
    showToast("No games match those filters");
    return;
  }
  const alternatives = currentPick && pool.length > 1 ? pool.filter(game => game.id !== currentPick.id) : pool;
  currentPick = alternatives[Math.floor(Math.random() * alternatives.length)];
  renderPicker();
  if (!pickerDialog.open) pickerDialog.showModal();
}

function renderPicker() {
  if (!currentPick) return;
  document.querySelector("#picker-title").textContent = currentPick.title;
  document.querySelector("#picker-why").textContent = currentPick.why;
  document.querySelector("#picker-image").src = currentPick.image;
  document.querySelector("#picker-image").alt = `${currentPick.title} Steam artwork`;
  document.querySelector("#picker-mode").textContent = currentPick.mode;
  document.querySelector("#picker-steam").href = `https://store.steampowered.com/app/${currentPick.id}/`;
  document.querySelector("#picker-facts").innerHTML = `
    <span>${currentPick.cap}</span>
    <span>${money(currentPick.price)} each</span>
    <span>${currentPick.review}% positive</span>
    <span>${currentPick.fit} LAN fit</span>`;
  const saved = state.shortlist.has(currentPick.id);
  const saveButton = document.querySelector("#picker-save");
  saveButton.textContent = saved ? "Already shortlisted ✓" : "Add to shortlist";
  saveButton.disabled = saved;
}

function saveCurrentPick() {
  if (!currentPick || state.shortlist.has(currentPick.id)) return;
  state.shortlist.add(currentPick.id);
  persistShortlist();
  updateShortlistCounts();
  renderGames();
  renderShortlist();
  renderPicker();
  showToast(`${currentPick.title} added`);
}

async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch {
      // Fall through to the selection-based copy for embedded browsers.
    }
  }
  const field = document.createElement("textarea");
  field.value = text;
  field.style.position = "fixed";
  field.style.opacity = "0";
  document.body.appendChild(field);
  field.select();
  document.execCommand("copy");
  field.remove();
}

async function shareShortlist() {
  if (!state.shortlist.size) {
    showToast("Shortlist a game first");
    return;
  }
  const isLocalPreview = ["localhost", "127.0.0.1"].includes(window.location.hostname);
  const url = new URL(isLocalPreview ? "https://sonoflin.github.io/steamsale26/" : window.location.href);
  url.search = "";
  url.hash = "";
  url.searchParams.set("picks", [...state.shortlist].join(","));
  try {
    await copyText(url.toString());
    showToast("Share link copied");
  } catch {
    showToast("Could not copy the link");
  }
}

function setView(view) {
  document.querySelectorAll("[data-view-panel]").forEach(panel => panel.classList.toggle("active", panel.dataset.viewPanel === view));
  document.querySelectorAll(".nav-item[data-view]").forEach(button => button.classList.toggle("active", button.dataset.view === view));
  document.querySelectorAll(".mobile-bottom-item[data-view]").forEach(button => {
    const isActive = button.dataset.view === view;
    button.classList.toggle("active", isActive);
    if (isActive) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });
  if (view === "shortlist") renderShortlist();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("[data-view]:not([data-view-panel])").forEach(button => {
  button.addEventListener("click", event => {
    event.preventDefault();
    setView(button.dataset.view);
  });
});

document.querySelectorAll(".filter-chip").forEach(button => {
  button.addEventListener("click", () => {
    state.filter = button.dataset.filter;
    state.limit = 12;
    document.querySelectorAll(".filter-chip").forEach(chip => chip.classList.toggle("active", chip === button));
    renderGames();
  });
});

searchInput.addEventListener("input", () => {
  state.search = searchInput.value;
  state.limit = 12;
  renderGames();
});

sortInput.addEventListener("change", () => {
  state.sort = sortInput.value;
  state.limit = 12;
  renderGames();
});

document.querySelectorAll("[data-crew-size]").forEach(button => {
  button.addEventListener("click", () => {
    state.crewSize = Number(button.dataset.crewSize);
    state.filter = "full";
    state.limit = 12;
    document.querySelectorAll("[data-crew-size]").forEach(item => {
      const isActive = item === button;
      item.classList.toggle("active", isActive);
      item.setAttribute("aria-pressed", String(isActive));
    });
    document.querySelectorAll(".filter-chip").forEach(chip => chip.classList.toggle("active", chip.dataset.filter === "full"));
    renderGames();
  });
});

experienceInput.addEventListener("change", () => {
  state.experience = experienceInput.value;
  state.limit = 12;
  renderGames();
});

budgetInput.addEventListener("change", () => {
  state.budget = budgetInput.value;
  state.limit = 12;
  renderGames();
});

document.addEventListener("keydown", event => {
  if (event.key === "/" && document.activeElement !== searchInput && !event.metaKey && !event.ctrlKey) {
    event.preventDefault();
    searchInput.focus();
  }
  if (event.key === "Escape" && document.activeElement === searchInput) {
    searchInput.value = "";
    state.search = "";
    searchInput.blur();
    renderGames();
  }
});

loadMore.addEventListener("click", () => {
  state.limit += 12;
  renderGames();
});

function resetFilters() {
  state.filter = "full";
  state.crewSize = 7;
  state.experience = "all";
  state.budget = "all";
  state.search = "";
  state.sort = "fit";
  state.limit = 12;
  searchInput.value = "";
  sortInput.value = "fit";
  experienceInput.value = "all";
  budgetInput.value = "all";
  document.querySelectorAll("[data-crew-size]").forEach(button => {
    const isActive = button.dataset.crewSize === "7";
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
  document.querySelectorAll(".filter-chip").forEach(chip => chip.classList.toggle("active", chip.dataset.filter === "full"));
  renderGames();
}

document.querySelector("#clear-filters").addEventListener("click", resetFilters);
document.querySelector("#empty-reset").addEventListener("click", resetFilters);
document.querySelector("#jump-to-games").addEventListener("click", () => document.querySelector("#game-catalog").scrollIntoView({ behavior: "smooth" }));

document.querySelector("#clear-shortlist").addEventListener("click", () => {
  state.shortlist.clear();
  persistShortlist();
  updateShortlistCounts();
  renderShortlist();
  renderGames();
});

document.querySelector("#share-shortlist").addEventListener("click", shareShortlist);
document.querySelector("#pick-for-us").addEventListener("click", rollGame);
document.querySelector("#reroll-game").addEventListener("click", rollGame);
document.querySelector("#picker-save").addEventListener("click", saveCurrentPick);
document.querySelector("#close-picker").addEventListener("click", () => pickerDialog.close());
pickerDialog.addEventListener("click", event => {
  const bounds = pickerDialog.getBoundingClientRect();
  const outside = event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom;
  if (outside) pickerDialog.close();
});

document.querySelector("#add-starter-pack").addEventListener("click", () => {
  [431240, 880940, 2956680, 892970, 563560, 700330, 477160, 242760].forEach(id => state.shortlist.add(id));
  persistShortlist();
  updateShortlistCounts();
  renderGames();
  renderShortlist();
  showToast("Starter pack added");
});

const dialog = document.querySelector("#info-dialog");
document.querySelectorAll("#open-methodology, #open-sources").forEach(button => button.addEventListener("click", () => dialog.showModal()));
document.querySelector("#close-dialog").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  const bounds = dialog.getBoundingClientRect();
  const outside = event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom;
  if (outside) dialog.close();
});

document.querySelector("#full-squad-stat").textContent = games.filter(game => game.players >= 7).length;
document.querySelector(".hero-copy > p").textContent = `${games.length} researched games, ranked for one gloriously irresponsible LAN weekend. Real player caps, real sale prices, and the caveats that store pages bury.`;

updateShortlistCounts();
renderGames();
renderShortlist();
if (sharedPicksParam !== null && state.shortlist.size) {
  setTimeout(() => showToast(`${state.shortlist.size} shared picks loaded`), 250);
}
