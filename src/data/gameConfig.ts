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
    image: '/src/assets/images/region_france_1798735702663.jpg',
    rangeStart: 1,
    rangeEnd: 40,
    tagline: 'Rainy cafés & Haussmann vaults',
    lore: 'Every heist begins under the neon awnings of the 9th. Boss Henri keeps his ledger behind espresso steam and iron shutters.',
    snippet: {
      fr: 'Où est l’argent ?',
      en: 'Where is the money?',
      note: 'l’argent (m.) drops the vowel in "le" before a vowel sound.',
    },
    accentText: 'text-emerald-300',
    accentBorder: 'border-emerald-400/40',
    accentBg: 'bg-emerald-500/12',
    buttonGradient: 'from-amber-400 via-yellow-400 to-emerald-400',
    tileStyle: 'border-emerald-500/40 bg-gradient-to-b from-emerald-950/70 to-zinc-900/95',
    ambientGlow: 'bg-[radial-gradient(circle_at_50%_10%,rgba(16,185,129,0.22),transparent_48%),radial-gradient(circle_at_85%_85%,rgba(245,158,11,0.12),transparent_45%)]',
    badgeBg: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/35',
  },
  {
    key: 'morocco',
    label: 'Morocco',
    flag: '🇲🇦',
    image: '/src/assets/images/region_morocco_1798735703010.jpg',
    rangeStart: 41,
    rangeEnd: 75,
    tagline: 'Medina rooftops & brass lanterns',
    lore: 'Past the Atlas dusk, whispers travel faster than scooters through Marrakech alleys. Mint tea hides every deal.',
    snippet: {
      fr: 'Doucement, mon ami.',
      en: 'Easy / slowly, my friend.',
      note: 'Add "-ment" to many French adjectives to form adverbs.',
    },
    accentText: 'text-amber-300',
    accentBorder: 'border-amber-400/45',
    accentBg: 'bg-amber-500/12',
    buttonGradient: 'from-amber-400 via-orange-400 to-rose-400',
    tileStyle: 'border-amber-500/40 bg-gradient-to-b from-amber-950/65 to-stone-950/95',
    ambientGlow: 'bg-[radial-gradient(circle_at_50%_10%,rgba(245,158,11,0.24),transparent_48%),radial-gradient(circle_at_85%_85%,rgba(225,29,72,0.15),transparent_45%)]',
    badgeBg: 'bg-amber-500/20 text-amber-200 border-amber-400/35',
  },
  {
    key: 'algeria',
    label: 'Algeria',
    flag: '🇩🇿',
    image: '/src/assets/images/region_algeria_1798735717251.jpg',
    rangeStart: 76,
    rangeEnd: 110,
    tagline: 'Casbah stairs & harbor blue hour',
    lore: 'Whitewashed steps descend from the upper Casbah straight to the bay. Every green lantern marks a safe house.',
    snippet: {
      fr: 'C’est une clé secrète.',
      en: 'It is a secret key.',
      note: 'une clé (f.) uses "une", and adjectives match the feminine form.',
    },
    accentText: 'text-teal-300',
    accentBorder: 'border-teal-400/45',
    accentBg: 'bg-teal-500/12',
    buttonGradient: 'from-emerald-400 via-teal-400 to-cyan-300',
    tileStyle: 'border-teal-500/40 bg-gradient-to-b from-teal-950/70 to-slate-950/95',
    ambientGlow: 'bg-[radial-gradient(circle_at_50%_10%,rgba(20,184,166,0.24),transparent_48%),radial-gradient(circle_at_80%_80%,rgba(59,130,246,0.16),transparent_45%)]',
    badgeBg: 'bg-teal-500/20 text-teal-200 border-teal-400/35',
  },
  {
    key: 'congo',
    label: 'Congo',
    flag: '🇨🇩',
    image: '/src/assets/images/region_congo_1798735728333.jpg',
    rangeStart: 111,
    rangeEnd: 145,
    tagline: 'Riverfront neon & rumba nights',
    lore: 'Across the wide Congo River, Kinshasa and Brazzaville pulse with gold skyline lights and electric late-night music.',
    snippet: {
      fr: 'On avance ensemble.',
      en: 'We move forward together.',
      note: '"On" is everyday spoken French for "we" — super common everywhere!',
    },
    accentText: 'text-cyan-300',
    accentBorder: 'border-cyan-400/45',
    accentBg: 'bg-cyan-500/12',
    buttonGradient: 'from-yellow-400 via-amber-400 to-cyan-400',
    tileStyle: 'border-cyan-500/40 bg-gradient-to-b from-sky-950/70 to-zinc-950/95',
    ambientGlow: 'bg-[radial-gradient(circle_at_50%_10%,rgba(34,211,238,0.22),transparent_48%),radial-gradient(circle_at_85%_80%,rgba(250,204,21,0.16),transparent_45%)]',
    badgeBg: 'bg-cyan-500/20 text-cyan-200 border-cyan-400/35',
  },
  {
    key: 'haiti',
    label: 'Haiti',
    flag: '🇭🇹',
    image: '/src/assets/images/region_haiti_1798735739789.jpg',
    rangeStart: 146,
    rangeEnd: 175,
    tagline: 'Coral bays & gingerbread villas',
    lore: 'From Jacmel balconies to Port-au-Prince hills, ocean breezes carry whispered routes across the Caribbean night.',
    snippet: {
      fr: 'Bonne chance ce soir.',
      en: 'Good luck tonight.',
      note: 'chance (f.) takes "bonne" instead of masculine "bon".',
    },
    accentText: 'text-pink-300',
    accentBorder: 'border-pink-400/45',
    accentBg: 'bg-pink-500/12',
    buttonGradient: 'from-pink-400 via-rose-400 to-amber-300',
    tileStyle: 'border-pink-500/40 bg-gradient-to-b from-fuchsia-950/60 to-indigo-950/95',
    ambientGlow: 'bg-[radial-gradient(circle_at_50%_10%,rgba(236,72,153,0.22),transparent_48%),radial-gradient(circle_at_85%_85%,rgba(99,102,241,0.18),transparent_45%)]',
    badgeBg: 'bg-pink-500/20 text-pink-200 border-pink-400/35',
  },
  {
    key: 'riviera',
    label: 'Riviera',
    flag: '🇲🇨',
    image: '/src/assets/images/region_riviera_1798735751156.jpg',
    rangeStart: 176,
    rangeEnd: 200,
    tagline: 'Cliffside casinos & yacht harbors',
    lore: 'The final chapter gleams over Port Hercule. Silk suits, champagne vaults, and the biggest score on the Mediterranean.',
    snippet: {
      fr: 'Tout ou rien.',
      en: 'All or nothing.',
      note: 'Short high-stakes idioms like this are heard in every casino film.',
    },
    accentText: 'text-amber-200',
    accentBorder: 'border-amber-300/50',
    accentBg: 'bg-amber-400/12',
    buttonGradient: 'from-amber-300 via-yellow-300 to-sky-300',
    tileStyle: 'border-amber-300/40 bg-gradient-to-b from-slate-900/85 to-blue-950/90',
    ambientGlow: 'bg-[radial-gradient(circle_at_50%_10%,rgba(251,191,36,0.22),transparent_48%),radial-gradient(circle_at_85%_80%,rgba(56,189,248,0.18),transparent_45%)]',
    badgeBg: 'bg-amber-400/20 text-amber-100 border-amber-300/45',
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

const FEATURED_DISTRICTS: Record<
  number,
  { name: string; city: string; lore?: string; tip?: string }
> = {
  1: {
    name: 'Rue Diner',
    city: 'Paris · 9e',
    lore: 'Rain hits the glass awning as the espresso machine hisses—your first dead-drop in Paris.',
    tip: 'un café (m.) = a coffee · l’eau (f.) = water',
  },
  2: {
    name: 'Montmartre Night',
    city: 'Paris · 18e',
    lore: 'Climb the stone stairs above Pigalle where Velvet Cartel scouts trade keys for gold.',
    tip: 'le coffre (m.) = vault · la montre (f.) = watch',
  },
  3: {
    name: 'Seine Syndicate',
    city: 'Paris · 4e',
    lore: 'Lanterns shiver across the riverbanks—speed verbs keep you ahead of the sirens.',
    tip: 'Verbs ending in -er, -ir, -re show the action form ("to ...").',
  },
  40: {
    name: 'Vieux-Port Express',
    city: 'Marseille',
    lore: 'Last train south before crossing the Mediterranean to Morocco.',
  },
  41: {
    name: 'Twin Towers Club',
    city: 'Casablanca',
    lore: 'Ocean fog rolls into Maarif where new allies guard North African ledgers.',
  },
  42: {
    name: 'Jemaa el-Fna Velvet',
    city: 'Marrakech',
    lore: 'Warm spice smoke masks the drop behind carved cedar doors.',
  },
  75: { name: 'Blue Gate Exit', city: 'Chefchaouen' },
  76: {
    name: 'Casbah Upper Door',
    city: 'Algiers',
    lore: 'Steep white stairways echo with footsteps overlooking the bay.',
  },
  77: { name: 'Front de Mer Gold', city: 'Oran' },
  110: { name: 'Suspension Bridge', city: 'Constantine' },
  111: {
    name: 'Gombe Neon Tower',
    city: 'Kinshasa',
    lore: 'Skyline glass mirrors the river as brass music drifts up from street lounges.',
  },
  112: { name: 'Poto-Poto Lounge', city: 'Brazzaville' },
  145: { name: 'Congo River Pier', city: 'Matadi' },
  146: {
    name: 'Pétion-Ville Rooftop',
    city: 'Port-au-Prince',
    lore: 'Lanterns sway over hill terraces with the Caribbean glowing below.',
  },
  147: { name: 'Citadelle Gate', city: 'Cap-Haïtien' },
  175: { name: 'Jacmel Harbor Vault', city: 'Jacmel' },
  176: {
    name: 'Promenade Night',
    city: 'Nice',
    lore: 'Back on the Mediterranean—the stakes double on every promenade block.',
  },
  177: { name: 'La Croisette Suite', city: 'Cannes' },
  199: { name: 'Casino de Monaco', city: 'Monte-Carlo' },
  200: {
    name: 'Côte d’Azur Island',
    city: 'Grand Finale',
    lore: 'All six nations unlocked. The master syndicate vault rests right here.',
  },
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
        lore: featured.lore,
        tip: featured.tip,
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

// 68 collectible flex trophies across all 6 Francophone syndicate regions (+50 new!)
export const FLEX_ITEMS: FlexItem[] = [
  // FRANCE (12)
  { id: 'cigar', name: 'Gold Lighter', emoji: '🔥', cost: 1200, origin: 'France' },
  { id: 'croissant', name: 'Gilded Croissant', emoji: '🥐', cost: 1800, origin: 'France' },
  { id: 'beret', name: 'Velvet Beret', emoji: '🎩', cost: 2400, origin: 'France' },
  { id: 'cafe_cup', name: 'Noir Espresso', emoji: '☕', cost: 3100, origin: 'France' },
  { id: 'champagne', name: 'Vintage Brut', emoji: '🍾', cost: 4200, origin: 'France' },
  { id: 'baguette', name: 'Midnight Loaf', emoji: '🥖', cost: 5200, origin: 'France' },
  { id: 'violin', name: 'Seine Violin', emoji: '🎻', cost: 7400, origin: 'France' },
  { id: 'palette', name: 'Montmartre Brush', emoji: '🎨', cost: 9200, origin: 'France' },
  { id: 'eiffel', name: 'Iron Mini Tower', emoji: '🗼', cost: 13500, origin: 'France' },
  { id: 'perfume', name: 'Parisian Vial', emoji: '🧴', cost: 17500, origin: 'France' },
  { id: 'fleur', name: 'Fleur Emblem', emoji: '⚜️', cost: 24000, origin: 'France' },
  { id: 'cloche', name: 'Bistro Silver', emoji: '🍽️', cost: 31000, origin: 'France' },

  // MOROCCO (12)
  { id: 'lantern', name: 'Medina Lantern', emoji: '🏮', cost: 6800, origin: 'Morocco' },
  { id: 'teapot', name: 'Silver Tea Set', emoji: '🫖', cost: 9500, origin: 'Morocco' },
  { id: 'carpet', name: 'Atlas Rug', emoji: '🧵', cost: 14000, origin: 'Morocco' },
  { id: 'citrus', name: 'Saffron Orange', emoji: '🍊', cost: 16500, origin: 'Morocco' },
  { id: 'camel', name: 'Sahara Charm', emoji: '🐪', cost: 21000, origin: 'Morocco' },
  { id: 'drum', name: 'Bazaar Drum', emoji: '🪘', cost: 26500, origin: 'Morocco' },
  { id: 'spices', name: 'Riad Spice Jar', emoji: '🫙', cost: 33000, origin: 'Morocco' },
  { id: 'mosaic', name: 'Zellige Tile', emoji: '💠', cost: 42000, origin: 'Morocco' },
  { id: 'tagine', name: 'Brass Tagine', emoji: '🍲', cost: 54000, origin: 'Morocco' },
  { id: 'slipper', name: 'Royal Babouche', emoji: '🥿', cost: 66000, origin: 'Morocco' },
  { id: 'camel_gold', name: 'Oasis Emblem', emoji: '🏜️', cost: 82000, origin: 'Morocco' },
  { id: 'star_ruby', name: 'Fès Star Stone', emoji: '⭐', cost: 105000, origin: 'Morocco' },

  // ALGERIA (11)
  { id: 'compass', name: 'Desert Compass', emoji: '🧭', cost: 20000, origin: 'Algeria' },
  { id: 'crescent', name: 'Emerald Pin', emoji: '🌙', cost: 28000, origin: 'Algeria' },
  { id: 'dates', name: 'Golden Dates', emoji: '🌴', cost: 34000, origin: 'Algeria' },
  { id: 'door_key', name: 'Casbah Latch', emoji: '🔑', cost: 44000, origin: 'Algeria' },
  { id: 'arch', name: 'Oran Archway', emoji: '🏛️', cost: 56000, origin: 'Algeria' },
  { id: 'scarf', name: 'Kabyle Silk', emoji: '🧣', cost: 70000, origin: 'Algeria' },
  { id: 'guitar', name: 'Raï Acoustic', emoji: '🎸', cost: 86000, origin: 'Algeria' },
  { id: 'anchor_dz', name: 'Harbor Anchor', emoji: '⚓', cost: 108000, origin: 'Algeria' },
  { id: 'fennec', name: 'Fennec Token', emoji: '🦊', cost: 132000, origin: 'Algeria' },
  { id: 'gem_dz', name: 'Sahara Emerald', emoji: '❇️', cost: 162000, origin: 'Algeria' },
  { id: 'telescope', name: 'Starlight Glass', emoji: '🔭', cost: 195000, origin: 'Algeria' },

  // CONGO (11)
  { id: 'vinyl', name: 'Rumba Gold LP', emoji: '💿', cost: 38000, origin: 'Congo' },
  { id: 'sax', name: 'Brass Horn', emoji: '🎷', cost: 52000, origin: 'Congo' },
  { id: 'lion', name: 'Congo Crest', emoji: '🦁', cost: 72000, origin: 'Congo' },
  { id: 'mic', name: 'Matongé Mic', emoji: '🎙️', cost: 88000, origin: 'Congo' },
  { id: 'sunglasses', name: 'Sapeur Shades', emoji: '🕶️', cost: 112000, origin: 'Congo' },
  { id: 'loafer', name: 'Velvet Loafers', emoji: '👞', cost: 138000, origin: 'Congo' },
  { id: 'drum_cg', name: 'River Tam-Tam', emoji: '🥁', cost: 168000, origin: 'Congo' },
  { id: 'gorilla', name: 'Virunga Statue', emoji: '🦍', cost: 205000, origin: 'Congo' },
  { id: 'bolt', name: 'Neon Current', emoji: '⚡', cost: 245000, origin: 'Congo' },
  { id: 'tie', name: 'Silk Pocket', emoji: '👔', cost: 295000, origin: 'Congo' },
  { id: 'gold_star', name: 'Kinshasa Star', emoji: '🌟', cost: 350000, origin: 'Congo' },

  // HAITI (11)
  { id: 'mask', name: 'Carnival Mask', emoji: '🎭', cost: 95000, origin: 'Haiti' },
  { id: 'pearl', name: 'Jacmel Pearl', emoji: '🦪', cost: 125000, origin: 'Haiti' },
  { id: 'hibiscus', name: 'Island Bloom', emoji: '🌺', cost: 148000, origin: 'Haiti' },
  { id: 'mango', name: 'Amber Mango', emoji: '🥭', cost: 176000, origin: 'Haiti' },
  { id: 'conch', name: 'Bay Conch', emoji: '🐚', cost: 210000, origin: 'Haiti' },
  { id: 'sailboat', name: 'Trade Sloop', emoji: '⛵', cost: 255000, origin: 'Haiti' },
  { id: 'trumpet', name: 'Kompa Horn', emoji: '🎺', cost: 298000, origin: 'Haiti' },
  { id: 'parrot', name: 'Coral Macaw', emoji: '🦜', cost: 345000, origin: 'Haiti' },
  { id: 'sunset', name: 'Horizon Canvas', emoji: '🌅', cost: 398000, origin: 'Haiti' },
  { id: 'fort', name: 'Citadelle Seal', emoji: '🏰', cost: 455000, origin: 'Haiti' },
  { id: 'trident', name: 'Harbor Crest', emoji: '🔱', cost: 520000, origin: 'Haiti' },

  // RIVIERA (11)
  { id: 'diamond', name: 'Blue Diamond', emoji: '💎', cost: 165000, origin: 'Riviera' },
  { id: 'car', name: 'Coupe Noir', emoji: '🏎️', cost: 225000, origin: 'Riviera' },
  { id: 'yacht', name: 'Superyacht', emoji: '🛥️', cost: 310000, origin: 'Riviera' },
  { id: 'crown', name: 'Cartel Crown', emoji: '👑', cost: 400000, origin: 'Riviera' },
  { id: 'key', name: 'Monaco Key', emoji: '🗝️', cost: 500000, origin: 'Riviera' },
  { id: 'chip', name: 'High Roller Chip', emoji: '🎰', cost: 610000, origin: 'Riviera' },
  { id: 'watch_rv', name: 'Tourbillon Gold', emoji: '⌚', cost: 720000, origin: 'Riviera' },
  { id: 'chopper', name: 'Bay Helicopter', emoji: '🚁', cost: 840000, origin: 'Riviera' },
  { id: 'trophy', name: 'Grand Prix Cup', emoji: '🏆', cost: 960000, origin: 'Riviera' },
  { id: 'island', name: 'Private Atoll', emoji: '🏝️', cost: 1080000, origin: 'Riviera' },
  { id: 'ring_rv', name: 'Azure Signet', emoji: '💍', cost: 1200000, origin: 'Riviera' },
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
