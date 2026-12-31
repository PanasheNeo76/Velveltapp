import { useMemo, useState } from 'react';
import { Volume2 } from 'lucide-react';
import frenchWordsRaw from '../data/frenchWords.json';
import { TOTAL_WORD_SLOTS } from '../data/gameConfig';
import type { FrenchWord, PlayerSave } from '../types';
import { speakFrench, unlockAudioEngine, vibrate } from '../utils/audio';
import { GenderChip } from './GenderChip';

const WORDS = frenchWordsRaw as FrenchWord[];

interface CardsTabProps {
  save: PlayerSave;
}

type CardFilter = 'all' | 'rats' | 'mythic' | 'm' | 'f';

function getTier(hits: number): {
  label: string;
  key: 'grey' | 'bronze' | 'emerald' | 'mythic';
} {
  if (hits >= 7) return { label: 'Mythic', key: 'mythic' };
  if (hits >= 5) return { label: 'Emerald', key: 'emerald' };
  if (hits >= 3) return { label: 'Bronze', key: 'bronze' };
  return { label: 'Grey', key: 'grey' };
}

export function CardsTab({ save }: CardsTabProps) {
  const [filter, setFilter] = useState<CardFilter>('all');

  const masteredCount = useMemo(
    () => WORDS.filter((w) => (save.wordStats[w.id]?.hits ?? 0) >= 5).length,
    [save.wordStats],
  );
  const mythicCount = useMemo(
    () => WORDS.filter((w) => (save.wordStats[w.id]?.hits ?? 0) >= 7).length,
    [save.wordStats],
  );

  const filteredWords = useMemo(() => {
    return WORDS.filter((w) => {
      const hits = save.wordStats[w.id]?.hits ?? 0;
      if (filter === 'rats') return save.missedWords.includes(w.id);
      if (filter === 'mythic') return hits >= 7;
      if (filter === 'm') return w.gender === 'm';
      if (filter === 'f') return w.gender === 'f';
      return true;
    });
  }, [filter, save.missedWords, save.wordStats]);

  const progressPct = Math.min(100, (WORDS.length / TOTAL_WORD_SLOTS) * 100);

  return (
    <div className="flex h-full flex-col overflow-hidden">
      <div className="px-4 pt-2.5 pb-2">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="font-display text-2xl font-bold text-zinc-50">
            Word Cards
          </h2>
          <span className="font-mono text-xs text-zinc-400 tabular-nums">
            {WORDS.length}/{TOTAL_WORD_SLOTS.toLocaleString()}
          </span>
        </div>

        {/* 4,000-slot Progress Bar */}
        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-zinc-900 border border-zinc-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-amber-400 via-emerald-400 to-pink-400"
            style={{ width: `${Math.max(progressPct, 2)}%` }}
          />
        </div>
        <div className="mt-1.5 flex items-center gap-2.5 text-[11px] font-mono text-zinc-400 tabular-nums">
          <span>{masteredCount} Emerald+</span>
          <span>·</span>
          <span>{mythicCount} Mythic</span>
          <span>·</span>
          <span className="text-purple-300">{save.missedWords.length} Rats</span>
        </div>

        {/* Filter Buttons */}
        <div className="mt-2.5 flex gap-1 overflow-x-auto no-scrollbar rounded-xl bg-zinc-900 p-1">
          {([
            ['all', 'All'],
            ['rats', 'Rats'],
            ['mythic', 'Mythic'],
            ['m', 'le / un'],
            ['f', 'la / une'],
          ] as [CardFilter, string][]).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setFilter(id)}
              className={`min-h-[34px] flex-1 rounded-lg px-2 text-[11.5px] font-semibold whitespace-nowrap transition-colors ${
                filter === id ? 'bg-amber-400 text-zinc-950' : 'text-zinc-400'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Scrollable Card Grid */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-4">
        {filteredWords.length === 0 ? (
          <div className="flex h-40 flex-col items-center justify-center text-center text-xs text-zinc-400">
            <p className="font-semibold text-zinc-300">No cards match this filter yet.</p>
            <p className="mt-1">Play Vault Breach rounds to level up cards.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2.5 pt-1">
            {filteredWords.map((word) => {
              const stats = save.wordStats[word.id];
              const hits = stats?.hits ?? 0;
              const isRat = save.missedWords.includes(word.id);
              const tier = getTier(hits);

              const cardContent = (
                <button
                  type="button"
                  onClick={() => {
                    unlockAudioEngine();
                    speakFrench(word.fr, true);
                    vibrate(12, save.settings.hapticsEnabled);
                  }}
                  className={`relative flex min-h-[104px] w-full flex-col justify-between overflow-hidden rounded-2xl p-3 text-left active:scale-95 transition-transform ${
                    tier.key === 'mythic'
                      ? 'bg-zinc-950 mythic-foil-shine'
                      : tier.key === 'emerald'
                        ? 'border-2 border-emerald-400/75 bg-gradient-to-b from-emerald-950/60 to-zinc-950'
                        : tier.key === 'bronze'
                          ? 'border-2 border-amber-600/75 bg-gradient-to-b from-amber-950/45 to-zinc-950'
                          : 'border border-zinc-800 bg-zinc-900/85'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <GenderChip gender={word.gender} compact />
                    <Volume2 className="h-3.5 w-3.5 text-zinc-500 shrink-0" />
                  </div>

                  <div className="mt-1.5">
                    <div className="text-lg font-bold leading-tight text-zinc-50 break-words">
                      {word.fr}
                    </div>
                    <div className="text-xs text-zinc-400 truncate">
                      {word.en}
                    </div>
                  </div>

                  <div className="mt-1.5 flex items-center justify-between text-[10px] font-mono tabular-nums">
                    <span
                      className={
                        tier.key === 'mythic'
                          ? 'text-pink-300 font-bold'
                          : tier.key === 'emerald'
                            ? 'text-emerald-300 font-semibold'
                            : tier.key === 'bronze'
                              ? 'text-amber-400 font-semibold'
                              : 'text-zinc-500'
                      }
                    >
                      {tier.label} · {hits} hits
                    </span>
                    {isRat && <span className="text-purple-300 font-bold">🐀</span>}
                  </div>
                </button>
              );

              if (tier.key === 'mythic') {
                return (
                  <div key={word.id} className="rounded-[18px] mythic-foil">
                    {cardContent}
                  </div>
                );
              }
              return <div key={word.id}>{cardContent}</div>;
            })}
          </div>
        )}
      </div>
    </div>
  );
}
