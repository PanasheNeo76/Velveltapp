export type Gender = 'm' | 'f' | 'n';

export interface FrenchWord {
  id: number;
  en: string;
  fr: string;
  gender: Gender;
  district: number;
}

export interface WordProgress {
  hits: number;
  fastHits: number;
  misses: number;
}

export type CharmId =
  | 'espresso'
  | 'velvetGloves'
  | 'loadedDice'
  | 'goldTooth'
  | 'silverWatch'
  | 'snitchMagnet'
  | 'silkSuit'
  | 'diamondRing';

export interface CharmDef {
  id: CharmId;
  name: string;
  emoji: string;
  effect: string;
  cost: number;
  accent: string;
}

export interface HideoutTier {
  id: number;
  name: string;
  location: string;
  emoji: string;
  cost: number;
  bonusText: string;
  bonusMult: number;
}

export interface FlexItem {
  id: string;
  name: string;
  emoji: string;
  cost: number;
  origin: string;
}

export type TabId = 'play' | 'map' | 'charms' | 'cards' | 'hideout';

export interface GameSettings {
  soundEnabled: boolean;
  speechEnabled: boolean;
  hapticsEnabled: boolean;
}

export interface PlayerSave {
  coins: number;
  diamonds: number;
  charmShards: number;
  bestScore: number;
  totalHits: number;
  totalHeists: number;
  selectedDistrict: number;
  unlockedDistricts: number;
  clearedDistricts: number[];
  wordStats: Record<number, WordProgress>;
  missedWords: number[];
  charms: Record<CharmId, boolean>;
  hideoutTier: number;
  ownedFlex: string[];
  activeThemeRegion: RegionKey;
  settings: GameSettings;
}

export type RegionKey = 'france' | 'morocco' | 'algeria' | 'congo' | 'haiti' | 'riviera';

export interface RegionSnippet {
  fr: string;
  en: string;
  note: string;
}

export interface RegionInfo {
  key: RegionKey;
  label: string;
  flag: string;
  image: string;
  rangeStart: number;
  rangeEnd: number;
  tagline: string;
  lore: string;
  snippet: RegionSnippet;
  accentText: string;
  accentBorder: string;
  accentBg: string;
  buttonGradient: string;
  tileStyle: string;
  ambientGlow: string;
  badgeBg: string;
}

export interface DistrictMeta {
  number: number;
  name: string;
  city: string;
  region: string;
  regionKey: RegionKey;
  flag: string;
  playable: boolean;
  lore?: string;
  tip?: string;
}

export type RoundPhase = 'IDLE' | 'PLAYING' | 'SAFE_PICK' | 'ROUND_OVER';

export interface SafeReward {
  kind: 'coins' | 'diamonds' | 'shards';
  amount: number;
  label: string;
  emoji: string;
}

export interface FloatingPopup {
  id: number;
  text: string;
  sub?: string;
  color: 'gold' | 'emerald' | 'purple' | 'rose' | 'cyan';
  x: number;
  y: number;
}
