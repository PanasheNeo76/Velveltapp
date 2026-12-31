import { useEffect, useState } from 'react';
import type { PlayerSave } from '../types';

const STORAGE_KEY = 'velvet_cartel_french_save_v1';

export const DEFAULT_SAVE: PlayerSave = {
  coins: 0,
  diamonds: 0,
  charmShards: 0,
  bestScore: 0,
  totalHits: 0,
  totalHeists: 0,
  selectedDistrict: 1,
  unlockedDistricts: 3,
  clearedDistricts: [],
  wordStats: {},
  missedWords: [],
  charms: {
    espresso: false,
    velvetGloves: false,
    loadedDice: false,
    goldTooth: false,
    silverWatch: false,
    snitchMagnet: false,
    silkSuit: false,
    diamondRing: false,
  },
  hideoutTier: 0,
  ownedFlex: [],
  activeThemeRegion: 'france',
  settings: {
    soundEnabled: true,
    speechEnabled: true,
    hapticsEnabled: true,
  },
};

function loadSave(): PlayerSave {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SAVE;
    const parsed = JSON.parse(raw) as Partial<PlayerSave>;
    return {
      ...DEFAULT_SAVE,
      ...parsed,
      charms: {
        ...DEFAULT_SAVE.charms,
        ...(parsed.charms ?? {}),
      },
      settings: {
        ...DEFAULT_SAVE.settings,
        ...(parsed.settings ?? {}),
      },
      wordStats: parsed.wordStats ?? {},
      missedWords: Array.isArray(parsed.missedWords) ? parsed.missedWords : [],
      clearedDistricts: Array.isArray(parsed.clearedDistricts) ? parsed.clearedDistricts : [],
      ownedFlex: Array.isArray(parsed.ownedFlex) ? parsed.ownedFlex : [],
    };
  } catch {
    return DEFAULT_SAVE;
  }
}

export function usePlayerSave() {
  const [save, setSave] = useState<PlayerSave>(loadSave);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(save));
    } catch {
      // Ignore quota errors on restricted contexts
    }
  }, [save]);

  const resetSave = () => {
    setSave(DEFAULT_SAVE);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return { save, setSave, resetSave };
}
