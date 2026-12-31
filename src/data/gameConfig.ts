import type {
  CharmDef,
  DistrictMeta,
  FlexItem,
  HideoutTier,
  RegionInfo,
  RegionKey,
} from '../types';

export const TOTAL_DISTRICTS = 200;
export const TOTAL_WORD_SLOTS = 4000;
export const PLAYABLE_DISTRICTS = 3;

export const REGIONS: RegionInfo[] = [
  {
    key: 'france',
    label: 'France',
    flag: '🇫🇷',
    rangeStart: 1,
    rangeEnd: 40,
    tagline: 'Paris alleys to Lyon vaults',
    accentText: 'text-cyan-300',
    accentBorder: 'border-cyan-400/35',
    accentBg: 'bg-cyan-500/10',
  },
  {
    key: 'morocco',
    label: 'Morocco',
    flag: '🇲🇦',
    rangeStart: 41,
    rangeEnd: 75,
    tagline: 'Medina rooftops & night souks',
    accentText: 'text-amber-300',
    accentBorder: 'border-amber-400/35',
    accentBg: 'bg-amber-500/10',
  },
  {
    key: 'algeria',
    label: 'Algeria',
    flag: '🇩🇿',
    rangeStart: 76,
    rangeEnd: 110,
    tagline: 'Casbah stairs to desert ports',
    accentText: 'text-emerald-300',
    accentBorder: 'border-emerald-400/35',
    accentBg: 'bg-emerald-500/10',
  },
  {
    key: 'congo',
    label: 'Congo',
    flag: '🇨🇩',
    rangeStart: 111,
    rangeEnd: 145,
    tagline: 'Riverfront neon & brass nights',
    accentText: 'text-yellow-300',
    accentBorder: 'border-yellow-400/35',
    accentBg: 'bg-yellow-500/10',
  },
  {
    key: 'haiti',
    label: 'Haiti',
    flag: '🇭🇹',
    rangeStart: 146,
    rangeEnd: 175,
    tagline: 'Harbor lights & hill villas',
    accentText: 'text-pink-300',
    accentBorder: 'border-pink-400/35',
    accentBg: 'bg-pink-500/10',
  },
  {
    key: 'riviera',
    label: 'Riviera',
    flag: '🇲🇨',
    rangeStart: 176,
    rangeEnd: 200,
    tagline: 'Superyachts & Monte-Carlo finale',
    accentText: 'text-amber-200',
    accentBorder: 'border-amber-300/45',
    accentBg: 'bg-amber-400/10',
  },
];

const REGION_CITIES: Record<RegionKey, string[]> = {
  france: [
    'Paris', 'Lyon', 'Marseille', 'Bordeaux', 'Lille', 'Toulouse', 'Strasbourg', 'Nantes',
    'Montpellier', 'Rennes', 'Dijon', 'Reims', 'Avignon', 'Rouen', 'Grenoble', 'Annecy',
    'Tours', 'Versailles', 'Biarritz', 'Toulon',
  ],
  morocco: [
    'Casablanca', 'Marrakech', 'Rabat', 'Fès', 'Tangier', 'Chefchaouen', 'Essaouira', 'Agadir',
    'Meknès', 'Ouarzazate', 'Tétouan', 'Oujda', 'Ifrane', 'Asilah', 'El Jadida', 'Kenitra',
    'Nador', 'Dakhla',
  ],
  algeria: [
    'Algiers', 'Oran', 'Constantine', 'Annaba', 'Tlemcen', 'Béjaïa', 'Ghardaïa', 'Tizi Ouzou',
    'Sétif', 'Blida', 'Skikda', 'Tipaza', 'Batna', 'Timimoun', 'Tamanrasset', 'Mostaganem',
    'Jijel', 'Djanet',
  ],
  congo: [
    'Kinshasa', 'Brazzaville', 'Lubumbashi', 'Goma', 'Pointe-Noire', 'Bukavu', 'Kisangani',
    'Matadi', 'Kolwezi', 'Kananga', 'Mbuji-Mayi', 'Dolisie', 'Nkayi', 'Boma', 'Likasi',
    'Kikwit', 'Mbandaka', 'Oyo',
  ],
  haiti: [
    'Port-au-Prince', 'Cap-Haïtien', 'Jacmel', 'Les Cayes', 'Gonaïves', 'Jérémie',
    'Saint-Marc', 'Léogâne', 'Hinche', 'Port-de-Paix', 'Petit-Goâve', 'Fort-Liberté',
    'Mirebalais', 'Kenscoff', 'Pétion-Ville', 'Île-à-Vache',
  ],
  riviera: [
    'Nice', 'Cannes', 'Antibes', 'Saint-Tropez', 'Menton', 'Monaco', 'Monte-Carlo', 'Èze',
    'Villefranche', 'Cap-Ferrat', 'Grasse', 'Juan-les-Pins', 'Beaulieu', 'Cap d’Antibes',
    'Ramatuelle', 'Roquebrune', 'Saint-Raphaël', 'Cassis',
  ],
};

const REGION_SPOT_PREFIX: Record<RegionKey, string[]> = {
  france: ['Rue', 'Quai', 'Passage', 'Place', 'Galerie'],
  morocco: ['Medina', 'Bab', 'Riad', 'Souk', 'Corniche'],
  algeria: ['Casbah', 'Front de Mer', 'Place', 'Boulevard', 'Citadelle'],
  congo: ['Avenue', 'Rond-Point', 'Port', 'Terrasse', 'Quartier'],
  haiti: ['Baie', 'Champ', 'Morne', 'Marché', 'Marina'],
  riviera: ['Promenade', 'Croisette', 'Port Hercule', 'Palais', 'Villa'],
};

const FEATURED_DISTRICTS: Record<number, { name: string; city: string }> = {
  1: { name: 'Rue Diner', city: 'Paris · 9e' },
  2: { name: 'Montmartre Night', city: 'Paris · 18e' },
  3: { name: 'Seine Syndicate', city: 'Paris · 4e' },
  40: { name: 'Vieux-Port Express', city: 'Marseille' },
  41: { name: 'Twin Towers Club', city: 'Casablanca' },
  42: { name: 'Jemaa el-Fna Velvet', city: 'Marrakech' },
  75: { name: 'Blue Gate Exit', city: 'Chefchaouen' },
  76: { name: 'Casbah Upper Door', city: 'Algiers' },
  77: { name: 'Front de Mer Gold', city: 'Oran' },
  110: { name: 'Suspension Bridge', city: 'Constantine' },
  111: { name: 'Gombe Neon Tower', city: 'Kinshasa' },
  112: { name: 'Poto-Poto Lounge', city: 'Brazzaville' },
  145: { name: 'Congo River Pier', city: 'Matadi' },
  146: { name: 'Pétion-Ville Rooftop', city: 'Port-au-Prince' },
  147: { name: 'Citadelle Gate', city: 'Cap-Haïtien' },
  175: { name: 'Jacmel Harbor Vault', city: 'Jacmel' },
  176: { name: 'Promenade Night', city: 'Nice' },
  177: { name: 'La Croisette Suite', city: 'Cannes' },
  199: { name: 'Casino de Monaco', city: 'Monte-Carlo' },
  200: { name: 'Côte d’Azur Island', city: 'Grand Finale' },
};

function getRegionForDistrict(num: number): RegionInfo {
  return (
    REGIONS.find((r) => num >= r.rangeStart && num <= r.rangeEnd) ?? REGIONS[0]
  );
}

export const DISTRICTS: DistrictMeta[] = Array.from(
  { length: TOTAL_DISTRICTS },
  (_, idx) => {
    const number = idx + 1;
    const region = getRegionForDistrict(number);
    const localIdx = number - region.rangeStart;
    const cities = REGION_CITIES[region.key];
    const prefixes = REGION_SPOT_PREFIX[region.key];
    const featured = FEATURED_DISTRICTS[number];

    if (featured) {
      return {
        number,
        name: featured.name,
        city: featured.city,
        region: region.label,
        regionKey: region.key,
        flag: region.flag,
        playable: number <= PLAYABLE_DISTRICTS,
      };
    }

    const city = cities[localIdx % cities.length];
    const prefix = prefixes[Math.floor(localIdx / 2) % prefixes.length];

    return {
      number,
      name: `${prefix} ${city}`,
      city,
      region: region.label,
      regionKey: region.key,
      flag: region.flag,
      playable: number <= PLAYABLE_DISTRICTS,
    };
  },
);

export function getRegionMeta(key: RegionKey): RegionInfo {
  return REGIONS.find((r) => r.key === key) ?? REGIONS[0];
}

export const CHARM_DEFS: CharmDef[] = [
  {
    id: 'espresso',
    name: 'Café Espresso',
    emoji: '☕',
    effect: '+0.5s extra fuse on every match',
    cost: 2500,
    accent: 'from-amber-500/20 to-orange-500/10 border-amber-400/40',
  },
  {
    id: 'velvetGloves',
    name: 'Velvet Gloves',
    emoji: '🧤',
    effect: '+25% cash on every cracked vault',
    cost: 6500,
    accent: 'from-cyan-500/20 to-sky-500/10 border-cyan-400/40',
  },
  {
    id: 'loadedDice',
    name: 'Loaded Dice',
    emoji: '🎲',
    effect: '20% chance for double cash payout',
    cost: 14000,
    accent: 'from-emerald-500/20 to-teal-500/10 border-emerald-400/40',
  },
  {
    id: 'goldTooth',
    name: 'Gold Tooth',
    emoji: '🦷',
    effect: '1 free miss per round keeps streak alive',
    cost: 25000,
    accent: 'from-yellow-500/20 to-amber-500/10 border-yellow-300/40',
  },
  {
    id: 'silverWatch',
    name: 'Casbah Chrono',
    emoji: '⌚',
    effect: '+1.5s longer Fever Mode freeze',
    cost: 42000,
    accent: 'from-pink-500/20 to-rose-500/10 border-pink-400/40',
  },
  {
    id: 'snitchMagnet',
    name: 'Snitch Magnet',
    emoji: '🧲',
    effect: '2x extra cash payout on Rat bounties',
    cost: 65000,
    accent: 'from-purple-500/20 to-fuchsia-500/10 border-purple-400/40',
  },
  {
    id: 'silkSuit',
    name: 'Silk Suit',
    emoji: '🤵',
    effect: '+8s starting fuse on every heist',
    cost: 90000,
    accent: 'from-indigo-500/20 to-blue-500/10 border-indigo-400/40',
  },
  {
    id: 'diamondRing',
    name: 'Riviera Signet',
    emoji: '💍',
    effect: 'Start every heist already at x2 multiplier',
    cost: 125000,
    accent: 'from-amber-400/25 to-emerald-500/15 border-amber-300/55',
  },
];

export const HIDEOUT_TIERS: HideoutTier[] = [
  {
    id: 0,
    name: 'Alley Garage',
    location: 'Paris · France',
    emoji: '🏚️',
    cost: 0,
    bonusText: 'Starter turf',
    bonusMult: 1,
  },
  {
    id: 1,
    name: 'Montmartre Bistro',
    location: 'Paris · France',
    emoji: '🥐',
    cost: 4500,
    bonusText: '+10% vault cash',
    bonusMult: 1.1,
  },
  {
    id: 2,
    name: 'Marrakech Riad',
    location: 'Medina · Morocco',
    emoji: '🕌',
    cost: 14000,
    bonusText: '+18% vault cash',
    bonusMult: 1.18,
  },
  {
    id: 3,
    name: 'Casablanca Lounge',
    location: 'Maarif · Morocco',
    emoji: '🫖',
    cost: 35000,
    bonusText: '+28% vault cash',
    bonusMult: 1.28,
  },
  {
    id: 4,
    name: 'Casbah Club',
    location: 'Algiers · Algeria',
    emoji: '🌙',
    cost: 85000,
    bonusText: '+40% vault cash',
    bonusMult: 1.4,
  },
  {
    id: 5,
    name: 'Kinshasa Penthouse',
    location: 'Gombe · Congo',
    emoji: '🌆',
    cost: 190000,
    bonusText: '+55% vault cash',
    bonusMult: 1.55,
  },
  {
    id: 6,
    name: 'Pétion-Ville Villa',
    location: 'Port-au-Prince · Haiti',
    emoji: '🌴',
    cost: 420000,
    bonusText: '+75% vault cash',
    bonusMult: 1.75,
  },
  {
    id: 7,
    name: 'Golden Island',
    location: 'Monaco · Riviera',
    emoji: '🏝️',
    cost: 1000000,
    bonusText: '+100% vault cash',
    bonusMult: 2,
  },
];

export const FLEX_ITEMS: FlexItem[] = [
  { id: 'cigar', name: 'Gold Lighter', emoji: '🔥', cost: 1200, origin: 'France' },
  { id: 'beret', name: 'Velvet Beret', emoji: '🎩', cost: 2400, origin: 'France' },
  { id: 'champagne', name: 'Vintage Brut', emoji: '🍾', cost: 4200, origin: 'France' },
  { id: 'lantern', name: 'Medina Lantern', emoji: '🏮', cost: 6800, origin: 'Morocco' },
  { id: 'teapot', name: 'Silver Tea Set', emoji: '🫖', cost: 9500, origin: 'Morocco' },
  { id: 'carpet', name: 'Atlas Rug', emoji: '🧵', cost: 14000, origin: 'Morocco' },
  { id: 'compass', name: 'Desert Compass', emoji: '🧭', cost: 20000, origin: 'Algeria' },
  { id: 'crescent', name: 'Emerald Pin', emoji: '🌙', cost: 28000, origin: 'Algeria' },
  { id: 'vinyl', name: 'Rumba Gold LP', emoji: '💿', cost: 38000, origin: 'Congo' },
  { id: 'sax', name: 'Brass Horn', emoji: '🎷', cost: 52000, origin: 'Congo' },
  { id: 'lion', name: 'Congo Crest', emoji: '🦁', cost: 72000, origin: 'Congo' },
  { id: 'mask', name: 'Carnival Mask', emoji: '🎭', cost: 95000, origin: 'Haiti' },
  { id: 'pearl', name: 'Jacmel Pearl', emoji: '🦪', cost: 125000, origin: 'Haiti' },
  { id: 'diamond', name: 'Blue Diamond', emoji: '💎', cost: 165000, origin: 'Riviera' },
  { id: 'car', name: 'Coupe Noir', emoji: '🏎️', cost: 225000, origin: 'Riviera' },
  { id: 'yacht', name: 'Superyacht', emoji: '🛥️', cost: 310000, origin: 'Riviera' },
  { id: 'crown', name: 'Cartel Crown', emoji: '👑', cost: 400000, origin: 'Riviera' },
  { id: 'key', name: 'Monaco Key', emoji: '🗝️', cost: 500000, origin: 'Riviera' },
];

export const BOSS_LINES = {
  idle: [
    'Boss Henri: Ready to crack a coffre? Six nations await.',
    'Boss Henri: Paris to Morocco, Congo to Haiti — my argent moves fast.',
    'Boss Henri: Clear France first, then we fly south to the Riviera.',
  ],
  hit: [
    'Boss Henri: Magnifique! Keep cracking that coffre!',
    'Boss Henri: Smooth hands. More argent from Casablanca to Nice!',
    'Boss Henri: Parfait! Even Algiers heard that streak.',
  ],
  miss: [
    'Boss Henri: Sacré bleu! That rat slipped past us!',
    'Boss Henri: Focus! Wrong tile costs us precious temps!',
    'Boss Henri: Watch the gender badge — le or la!',
  ],
  fever: [
    'Boss Henri: FEVER! Fuse frozen — raid the whole banque!',
    'Boss Henri: Incroyable! Triple cash while the lights burn!',
  ],
  ratHit: [
    'Boss Henri: Got the voleur! 5X bounty paid in full!',
    'Boss Henri: Snitch silenced. Sweet revenge argent!',
  ],
  ratSpawn: [
    'Boss Henri: A rat in the vault! Smash that voleur for 5X!',
  ],
  lowTime: [
    'Boss Henri: Vite! Under ten seconds on the fuse!',
  ],
  cleared: [
    'Boss Henri: Bravo! Crack one safe and take your cut.',
  ],
};

export function pickBossLine(category: keyof typeof BOSS_LINES): string {
  const pool = BOSS_LINES[category];
  return pool[Math.floor(Math.random() * pool.length)];
}
