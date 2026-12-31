import type { CharmDef, DistrictMeta, FlexItem, HideoutTier } from '../types';

export const TOTAL_DISTRICTS = 200;
export const TOTAL_WORD_SLOTS = 4000;
export const PLAYABLE_DISTRICTS = 3;

const DISTRICT_PREFIXES = [
  'Rue',
  'Place',
  'Quai',
  'Passage',
  'Palais',
  'Galerie',
  'Impasse',
  'Avenue',
  'Pont',
  'Port',
];

const DISTRICT_SUFFIXES = [
  'Montmartre',
  'Pigalle',
  'Marais',
  'Bastille',
  'Saint-Germain',
  'Belleville',
  'Opéra',
  'Châtelet',
  'Vendôme',
  'Lyon',
  'Marseille',
  'Avignon',
  'Aix',
  'Cannes',
  'Nice',
  'Antibes',
  'Monaco',
  'Menton',
  'Saint-Tropez',
  'Riviera',
];

const FEATURED_DISTRICTS: Record<number, { name: string; region: string }> = {
  1: { name: 'Rue Diner', region: 'Paris · 9e' },
  2: { name: 'Montmartre Night', region: 'Paris · 18e' },
  3: { name: 'Seine Syndicate', region: 'Paris · 4e' },
  4: { name: 'Pigalle Neon', region: 'Paris · 9e' },
  5: { name: 'Passage Vendôme', region: 'Paris · 1er' },
  100: { name: 'Palais de Lyon', region: 'Rhône · Halfway' },
  150: { name: 'Vieux-Port Vault', region: 'Marseille' },
  199: { name: 'Casino de Monaco', region: 'Monte-Carlo' },
  200: { name: 'Côte d’Azur Island', region: 'Grand Finale' },
};

export const DISTRICTS: DistrictMeta[] = Array.from({ length: TOTAL_DISTRICTS }, (_, idx) => {
  const number = idx + 1;
  const featured = FEATURED_DISTRICTS[number];
  if (featured) {
    return {
      number,
      name: featured.name,
      region: featured.region,
      playable: number <= PLAYABLE_DISTRICTS,
    };
  }
  const region =
    number <= 60
      ? 'Paris'
      : number <= 105
        ? 'Loire & Lyon'
        : number <= 155
          ? 'Provence'
          : 'Riviera';
  const prefix = DISTRICT_PREFIXES[idx % DISTRICT_PREFIXES.length];
  const suffix = DISTRICT_SUFFIXES[Math.floor(idx / 3) % DISTRICT_SUFFIXES.length];
  return {
    number,
    name: `${prefix} ${suffix}`,
    region,
    playable: number <= PLAYABLE_DISTRICTS,
  };
});

export const CHARM_DEFS: CharmDef[] = [
  {
    id: 'espresso',
    name: 'Café Espresso',
    emoji: '☕',
    effect: '+0.5s extra fuse on every match',
    cost: 450,
    accent: 'from-amber-500/20 to-orange-500/10 border-amber-400/40',
  },
  {
    id: 'loadedDice',
    name: 'Loaded Dice',
    emoji: '🎲',
    effect: '20% chance for double cash payout',
    cost: 750,
    accent: 'from-emerald-500/20 to-teal-500/10 border-emerald-400/40',
  },
  {
    id: 'goldTooth',
    name: 'Gold Tooth',
    emoji: '🦷',
    effect: '1 free miss per round keeps streak alive',
    cost: 1100,
    accent: 'from-yellow-500/20 to-amber-500/10 border-yellow-300/40',
  },
  {
    id: 'snitchMagnet',
    name: 'Snitch Magnet',
    emoji: '🧲',
    effect: '2x extra cash payout on Rat bounties',
    cost: 1500,
    accent: 'from-purple-500/20 to-fuchsia-500/10 border-purple-400/40',
  },
];

export const HIDEOUT_TIERS: HideoutTier[] = [
  {
    id: 0,
    name: 'Alley Garage',
    location: '18e Arrondissement',
    emoji: '🏚️',
    cost: 0,
    bonusText: 'Starter turf',
  },
  {
    id: 1,
    name: 'Montmartre Bistro',
    location: 'Rue des Martyrs',
    emoji: '🥐',
    cost: 900,
    bonusText: '+10% vault cash',
  },
  {
    id: 2,
    name: 'Neon Casino',
    location: 'Boulevard de Clichy',
    emoji: '🎰',
    cost: 2400,
    bonusText: '+20% vault cash',
  },
  {
    id: 3,
    name: 'Monaco Yacht',
    location: 'Port Hercule',
    emoji: '🛥️',
    cost: 5500,
    bonusText: '+35% vault cash',
  },
  {
    id: 4,
    name: 'Golden Island',
    location: 'Côte d’Azur',
    emoji: '🏝️',
    cost: 12000,
    bonusText: '+50% vault cash',
  },
];

export const FLEX_ITEMS: FlexItem[] = [
  { id: 'cigar', name: 'Gold Lighter', emoji: '🔥', cost: 250 },
  { id: 'champagne', name: 'Vintage Brut', emoji: '🍾', cost: 500 },
  { id: 'diamond', name: 'Blue Diamond', emoji: '💎', cost: 900 },
  { id: 'crown', name: 'Cartel Crown', emoji: '👑', cost: 1600 },
  { id: 'car', name: 'Coupe Noir', emoji: '🏎️', cost: 2500 },
  { id: 'key', name: 'Riviera Key', emoji: '🗝️', cost: 3800 },
];

export const BOSS_LINES = {
  idle: [
    'Boss Henri: Ready to crack a coffre? Pick your district.',
    'Boss Henri: My argent is locked tight. Don’t keep me waiting.',
    'Boss Henri: Speed wins Paris. Tap fast, speak crisp.',
  ],
  hit: [
    'Boss Henri: Magnifique! Keep cracking that coffre!',
    'Boss Henri: Smooth hands. More argent on the table!',
    'Boss Henri: Parfait! The crew is watching you run.',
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
