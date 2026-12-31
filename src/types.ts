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

export type CharmId = 'espresso' | 'loadedDice' | 'goldTooth' | 'snitchMagnet';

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
}

export interface FlexItem {
  id: string;
  name: string;
  emoji: string;
  cost: number;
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
  settings: GameSettings;
}

export interface DistrictMeta {
  number: number;
  name: string;
  region: string;
  playable: boolean;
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
