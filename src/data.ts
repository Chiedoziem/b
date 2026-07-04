export type Storefront = 'steam' | 'epic' | 'gog' | 'amazon' | 'itch';

export interface Game {
  id: string;
  title: string;
  cover: string;
  art?: string;
  store: Storefront;
  owned?: boolean;
  lastPlayed?: string;
  playtimeHours?: number;
  price?: number;
  originalPrice?: number;
  discountPct?: number;
  cheapestStore?: Storefront;
  console?: string;
  year?: number;
  genre?: string;
  isRetro?: boolean;
  isIndie?: boolean;
  developer?: string;
}

export interface MediaApp {
  id: string;
  title: string;
  cover: string;
  kind: 'streaming' | 'youtube' | 'plex';
}

const STEAM = 'https://cdn.cloudflare.steamstatic.com/steam/apps';

const covers = {
  eldenRing:    `${STEAM}/1245620/library_600x900.jpg`,
  cyberpunk:    `${STEAM}/1091500/library_600x900.jpg`,
  godOfWar:     `${STEAM}/1593500/library_600x900.jpg`,
  rdr2:         `${STEAM}/1174180/library_600x900.jpg`,
  witcher3:     `${STEAM}/292030/library_600x900.jpg`,
  gtaV:         `${STEAM}/271590/library_600x900.jpg`,
  baldursGate3: `${STEAM}/1086940/library_600x900.jpg`,
  stardew:      `${STEAM}/413150/library_600x900.jpg`,
  hollowKnight: `${STEAM}/367520/library_600x900.jpg`,
  celeste:      `${STEAM}/504230/library_600x900.jpg`,
  amongUs:      `${STEAM}/945360/library_600x900.jpg`,
  zelda:        `https://upload.wikimedia.org/wikipedia/en/5/57/The_Legend_of_Zelda_Ocarina_of_Time.jpg`,
};

const heroArt = {
  eldenRing:    `${STEAM}/1245620/library_hero.jpg`,
  cyberpunk:    `${STEAM}/1091500/library_hero.jpg`,
  godOfWar:     `${STEAM}/1593500/library_hero.jpg`,
  rdr2:         `${STEAM}/1174180/library_hero.jpg`,
  witcher3:     `${STEAM}/292030/library_hero.jpg`,
  gtaV:         `${STEAM}/271590/library_hero.jpg`,
  baldursGate3: `${STEAM}/1086940/library_hero.jpg`,
  stardew:      `${STEAM}/413150/library_hero.jpg`,
  hollowKnight: `${STEAM}/367520/library_hero.jpg`,
  celeste:      `${STEAM}/504230/library_hero.jpg`,
  amongUs:      `${STEAM}/945360/library_hero.jpg`,
};

export const jumpBackIn: Game = {
  id: 'jbi',
  title: 'Elden Ring',
  cover: covers.eldenRing,
  art: heroArt.eldenRing,
  lastPlayed: new Date(Date.now() - 1000 * 60 * 42).toISOString(),
  playtimeHours: 84.3,
  store: 'steam',
};

export const recentGames: Game[] = [
  { id: 'r1', title: 'Cyberpunk 2077',        cover: covers.cyberpunk,    art: heroArt.cyberpunk,    store: 'steam', lastPlayed: new Date(Date.now() - 86400000 * 1).toISOString(),  playtimeHours: 52.6 },
  { id: 'r2', title: 'God of War',            cover: covers.godOfWar,     art: heroArt.godOfWar,     store: 'epic',  lastPlayed: new Date(Date.now() - 86400000 * 2).toISOString(),  playtimeHours: 31.2 },
  { id: 'r3', title: 'Red Dead Redemption 2', cover: covers.rdr2,         art: heroArt.rdr2,         store: 'steam', lastPlayed: new Date(Date.now() - 86400000 * 3).toISOString(),  playtimeHours: 120.7 },
  { id: 'r4', title: 'The Witcher 3',         cover: covers.witcher3,     art: heroArt.witcher3,     store: 'gog',   lastPlayed: new Date(Date.now() - 86400000 * 5).toISOString(),  playtimeHours: 200.4 },
  { id: 'r5', title: 'GTA V',                 cover: covers.gtaV,         art: heroArt.gtaV,         store: 'steam', lastPlayed: new Date(Date.now() - 86400000 * 7).toISOString(),  playtimeHours: 88.0 },
  { id: 'r6', title: "Baldur's Gate 3",       cover: covers.baldursGate3, art: heroArt.baldursGate3, store: 'steam', lastPlayed: new Date(Date.now() - 86400000 * 9).toISOString(),  playtimeHours: 44.5 },
  { id: 'r7', title: 'Stardew Valley',        cover: covers.stardew,      art: heroArt.stardew,      store: 'steam', lastPlayed: new Date(Date.now() - 86400000 * 12).toISOString(), playtimeHours: 163.0 },
];

export const allGames: Game[] = [
  { id: 'a1', title: 'Elden Ring',            cover: covers.eldenRing,    art: heroArt.eldenRing,    store: 'steam', owned: true, price: 39.99, originalPrice: 59.99, discountPct: 33, cheapestStore: 'steam', playtimeHours: 84.3, lastPlayed: new Date(Date.now() - 1000 * 60 * 42).toISOString() },
  { id: 'a2', title: 'Cyberpunk 2077',        cover: covers.cyberpunk,    art: heroArt.cyberpunk,    store: 'epic',  owned: true, price: 19.99, originalPrice: 59.99, discountPct: 67, cheapestStore: 'epic', playtimeHours: 52.6, lastPlayed: new Date(Date.now() - 86400000 * 1).toISOString() },
  { id: 'a3', title: 'God of War',            cover: covers.godOfWar,     art: heroArt.godOfWar,     store: 'steam', owned: true, price: 29.99, originalPrice: 49.99, discountPct: 40, cheapestStore: 'steam', playtimeHours: 31.2, lastPlayed: new Date(Date.now() - 86400000 * 2).toISOString() },
  { id: 'a4', title: 'Red Dead Redemption 2', cover: covers.rdr2,         art: heroArt.rdr2,         store: 'steam', owned: true, price: 29.99, originalPrice: 59.99, discountPct: 50, cheapestStore: 'steam', playtimeHours: 120.7, lastPlayed: new Date(Date.now() - 86400000 * 3).toISOString() },
  { id: 'a5', title: 'The Witcher 3',         cover: covers.witcher3,     art: heroArt.witcher3,     store: 'gog',   owned: true, price: 9.99,  originalPrice: 39.99, discountPct: 75, cheapestStore: 'gog', playtimeHours: 200.4, lastPlayed: new Date(Date.now() - 86400000 * 5).toISOString() },
  { id: 'a6', title: 'GTA V',                 cover: covers.gtaV,         art: heroArt.gtaV,         store: 'steam', owned: true, price: 14.99, originalPrice: 29.99, discountPct: 50, cheapestStore: 'steam', playtimeHours: 88.0, lastPlayed: new Date(Date.now() - 86400000 * 7).toISOString() },
  { id: 'a7', title: "Baldur's Gate 3",       cover: covers.baldursGate3, art: heroArt.baldursGate3, store: 'steam', owned: true, price: 59.99, originalPrice: 59.99, discountPct: 0,  cheapestStore: 'steam', playtimeHours: 44.5, lastPlayed: new Date(Date.now() - 86400000 * 9).toISOString() },
  { id: 'a8', title: 'Stardew Valley',        cover: covers.stardew,      art: heroArt.stardew,      store: 'steam', owned: true, price: 14.99, originalPrice: 14.99, discountPct: 0,  cheapestStore: 'steam', playtimeHours: 163.0, lastPlayed: new Date(Date.now() - 86400000 * 12).toISOString() },
];

export const retroGames: Game[] = [
  { id: 'rt1', title: 'Ocarina of Time',      cover: covers.zelda,        store: 'gog', owned: true, isRetro: true, console: 'N64',  year: 1998, genre: 'Adventure', playtimeHours: 12.5 },
  { id: 'rt2', title: 'GTA V (PS3)',          cover: covers.gtaV,         art: heroArt.gtaV,         store: 'gog', owned: true, isRetro: true, console: 'PS3',  year: 2013, genre: 'Open World', playtimeHours: 47.1 },
  { id: 'rt3', title: 'The Witcher 2',        cover: covers.witcher3,     art: heroArt.witcher3,     store: 'gog', owned: true, isRetro: true, console: 'PC',   year: 2011, genre: 'RPG', playtimeHours: 18.4 },
  { id: 'rt4', title: 'Red Dead Redemption',  cover: covers.rdr2,         art: heroArt.rdr2,         store: 'gog', owned: true, isRetro: true, console: 'PS3',  year: 2010, genre: 'Western', playtimeHours: 36.2 },
  { id: 'rt5', title: 'God of War II',        cover: covers.godOfWar,     art: heroArt.godOfWar,     store: 'gog', owned: true, isRetro: true, console: 'PS2',  year: 2007, genre: 'Action', playtimeHours: 22.0 },
  { id: 'rt6', title: 'Stardew Valley',       cover: covers.stardew,      art: heroArt.stardew,      store: 'gog', owned: true, isRetro: true, console: 'PC',   year: 2016, genre: 'Sim', playtimeHours: 63.7 },
];

export const shopDeals: Game[] = [
  { id: 's1', title: 'Cyberpunk 2077',        cover: covers.cyberpunk,    art: heroArt.cyberpunk,    store: 'epic',  developer: 'CD Projekt Red',     price: 19.99, originalPrice: 59.99, discountPct: 67, cheapestStore: 'epic' },
  { id: 's2', title: 'The Witcher 3',         cover: covers.witcher3,     art: heroArt.witcher3,     store: 'gog',   developer: 'CD Projekt Red',     price: 9.99,  originalPrice: 39.99, discountPct: 75, cheapestStore: 'gog' },
  { id: 's3', title: 'God of War',            cover: covers.godOfWar,     art: heroArt.godOfWar,     store: 'steam', developer: 'Santa Monica Studio', price: 29.99, originalPrice: 49.99, discountPct: 40, cheapestStore: 'steam' },
  { id: 's4', title: 'Red Dead Redemption 2', cover: covers.rdr2,         art: heroArt.rdr2,         store: 'steam', developer: 'Rockstar Games',     price: 29.99, originalPrice: 59.99, discountPct: 50, cheapestStore: 'steam' },
  { id: 's5', title: 'Elden Ring',            cover: covers.eldenRing,    art: heroArt.eldenRing,    store: 'steam', developer: 'FromSoftware',       price: 39.99, originalPrice: 59.99, discountPct: 33, cheapestStore: 'steam' },
  { id: 's6', title: "Baldur's Gate 3",       cover: covers.baldursGate3, art: heroArt.baldursGate3, store: 'steam', developer: 'Larian Studios',     price: 47.99, originalPrice: 59.99, discountPct: 20, cheapestStore: 'steam' },
  { id: 's7', title: 'GTA V',                 cover: covers.gtaV,         art: heroArt.gtaV,         store: 'epic',  developer: 'Rockstar Games',     price: 14.99, originalPrice: 29.99, discountPct: 50, cheapestStore: 'epic' },
  { id: 's8', title: 'Hollow Knight',         cover: covers.hollowKnight, art: heroArt.hollowKnight, store: 'gog',   developer: 'Team Cherry',        price: 7.49,  originalPrice: 14.99, discountPct: 50, cheapestStore: 'gog' },
];

export const indieGames: Game[] = [
  { id: 'i1', title: 'Hollow Knight',  cover: covers.hollowKnight, art: heroArt.hollowKnight, store: 'itch', isIndie: true, price: 14.99, developer: 'Team Cherry' },
  { id: 'i2', title: 'Celeste',        cover: covers.celeste,      art: heroArt.celeste,      store: 'itch', isIndie: true, price: 19.99, developer: 'Maddy Makes Games' },
  { id: 'i3', title: 'Stardew Valley', cover: covers.stardew,      art: heroArt.stardew,      store: 'itch', isIndie: true, price: 14.99, developer: 'ConcernedApe' },
  { id: 'i4', title: 'Among Us',       cover: covers.amongUs,      art: heroArt.amongUs,      store: 'itch', isIndie: true, price: 5.00,  developer: 'Innersloth' },
  { id: 'i5', title: 'Hades',          cover: `${STEAM}/1145360/library_600x900.jpg`, art: `${STEAM}/1145360/library_hero.jpg`, store: 'steam', isIndie: true, price: 12.49, originalPrice: 24.99, discountPct: 50, developer: 'Supergiant Games' },
  { id: 'i6', title: 'Disco Elysium',  cover: `${STEAM}/632470/library_600x900.jpg`,  art: `${STEAM}/632470/library_hero.jpg`,  store: 'steam', isIndie: true, price: 19.99, originalPrice: 39.99, discountPct: 50, developer: 'ZA/UM' },
  { id: 'i7', title: 'Hotline Miami',  cover: `${STEAM}/219150/library_600x900.jpg`,  art: `${STEAM}/219150/library_hero.jpg`,  store: 'gog',   isIndie: true, price: 4.99,  originalPrice: 9.99,  discountPct: 50, developer: 'Dennaton Games' },
  { id: 'i8', title: 'Undertale',      cover: `${STEAM}/391540/library_600x900.jpg`,  art: `${STEAM}/391540/library_hero.jpg`,  store: 'steam', isIndie: true, price: 9.99,  developer: 'Toby Fox' },
  { id: 'i9', title: 'Cuphead',        cover: `${STEAM}/268910/library_600x900.jpg`,  art: `${STEAM}/268910/library_hero.jpg`,  store: 'steam', isIndie: true, price: 14.99, originalPrice: 19.99, discountPct: 25, developer: 'Studio MDHR' },
  { id: 'i10', title: 'Dead Cells',    cover: `${STEAM}/588650/library_600x900.jpg`,  art: `${STEAM}/588650/library_hero.jpg`,  store: 'steam', isIndie: true, price: 12.49, originalPrice: 24.99, discountPct: 50, developer: 'Motion Twin' },
  { id: 'i11', title: 'Slay the Spire',cover: `${STEAM}/646570/library_600x900.jpg`,  art: `${STEAM}/646570/library_hero.jpg`,  store: 'steam', isIndie: true, price: 12.49, originalPrice: 24.99, discountPct: 50, developer: 'Mega Crit' },
  { id: 'i12', title: 'Terraria',      cover: `${STEAM}/105600/library_600x900.jpg`,  art: `${STEAM}/105600/library_hero.jpg`,  store: 'steam', isIndie: true, price: 9.99,  developer: 'Re-Logic' },
];

const WCT = 'https://upload.wikimedia.org/wikipedia/commons/thumb';

export const mediaApps: MediaApp[] = [
  {
    id: 'm1', title: 'Netflix', kind: 'streaming',
    cover: `${WCT}/0/08/Netflix_2015_logo.svg/640px-Netflix_2015_logo.svg.png`,
  },
  {
    id: 'm2', title: 'Prime Video', kind: 'streaming',
    cover: `${WCT}/1/11/Amazon_Prime_Video_logo.svg/640px-Amazon_Prime_Video_logo.svg.png`,
  },
  {
    id: 'm3', title: 'Disney+', kind: 'streaming',
    cover: `${WCT}/3/3e/Disney%2B_logo.svg/640px-Disney%2B_logo.svg.png`,
  },
  {
    id: 'm4', title: 'Plex', kind: 'plex',
    cover: `${WCT}/d/d4/Plex_vector_logo.svg/640px-Plex_vector_logo.svg.png`,
  },
];

export const storeLabel: Record<Storefront, string> = {
  steam: 'Steam',
  epic: 'Epic',
  gog: 'GOG',
  amazon: 'Amazon',
  itch: 'Itch.io',
};
