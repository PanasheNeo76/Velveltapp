import { useMemo, useState } from 'react';
import { CheckCircle2, Lock, Play } from 'lucide-react';
import { DISTRICTS, PLAYABLE_DISTRICTS, TOTAL_DISTRICTS } from '../data/gameConfig';
import type { PlayerSave } from '../types';

interface MapTabProps {
  save: PlayerSave;
  onSelectDistrict: (districtNumber: number, autoStart: boolean) => void;
}

type RegionFilter = 'playable' | 'all' | 'riviera';

export function MapTab({ save, onSelectDistrict }: MapTabProps) {
  const [filter, setFilter] = useState<RegionFilter>('all');
  const [lockedNotice, setLockedNotice] = useState<string | null>(null);

  const visibleDistricts = useMemo(() => {
    if (filter === 'playable') return DISTRICTS.filter((d) => d.playable);
    if (filter === 'riviera') return DISTRICTS.filter((d) => d.number >= 151);
    return DISTRICTS;
  }, [filter]);

  return (
    <div className="flex h-full flex-col overflow-hidden">
      {/* Header */}
      <div className="px-4 pt-2.5 pb-2">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="font-display text-2xl font-bold text-zinc-50">
            Paris to Riviera
          </h2>
          <span className="font-mono text-xs text-zinc-400 tabular-nums">
            {save.clearedDistricts.length}/{TOTAL_DISTRICTS} cleared
          </span>
        </div>
        <p className="mt-0.5 text-xs text-zinc-400">
          Districts 1–{PLAYABLE_DISTRICTS} playable now · Add word batches to unlock up to #{TOTAL_DISTRICTS}.
        </p>

        {/* Segmented Filter */}
        <div className="mt-2.5 grid grid-cols-3 gap-1 rounded-xl bg-zinc-900 p-1">
          {([
            ['all', 'All 200'],
            ['playable', `Active (${PLAYABLE_DISTRICTS})`],
            ['riviera', 'Riviera'],
          ] as [RegionFilter, string][]).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setFilter(id)}
              className={`min-h-[34px] rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                filter === id
                  ? 'bg-amber-400 text-zinc-950'
                  : 'text-zinc-400'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {lockedNotice && (
          <div className="mt-2 rounded-xl border border-amber-400/30 bg-amber-500/10 px-3 py-1.5 text-[11.5px] font-medium text-amber-200">
            {lockedNotice}
          </div>
        )}
      </div>

      {/* Scrollable District Grid */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-4">
        <div className="grid grid-cols-2 gap-2.5 pt-1">
          {visibleDistricts.map((d) => {
            const isSelected = save.selectedDistrict === d.number;
            const isCleared = save.clearedDistricts.includes(d.number);

            if (d.playable) {
              return (
                <button
                  key={d.number}
                  type="button"
                  onClick={() => {
                    setLockedNotice(null);
                    onSelectDistrict(d.number, true);
                  }}
                  className={`flex min-h-[82px] flex-col justify-between rounded-2xl border p-3 text-left active:scale-95 transition-transform ${
                    isSelected
                      ? 'border-amber-400 bg-gradient-to-b from-amber-500/20 to-zinc-900'
                      : isCleared
                        ? 'border-emerald-500/50 bg-emerald-950/35'
                        : 'border-emerald-500/30 bg-zinc-900'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-mono text-xs font-bold text-amber-300 tabular-nums">
                      #{d.number}
                    </span>
                    {isCleared ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                    ) : (
                      <Play className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                    )}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-zinc-50 leading-tight truncate">
                      {d.name}
                    </div>
                    <div className="mt-0.5 text-[11px] text-zinc-400 truncate">
                      {d.region}
                    </div>
                  </div>
                </button>
              );
            }

            return (
              <button
                key={d.number}
                type="button"
                onClick={() =>
                  setLockedNotice(
                    `#${d.number} ${d.name} unlocks when you append words to frenchWords.json.`,
                  )
                }
                className="flex min-h-[70px] flex-col justify-between rounded-2xl border border-zinc-800/80 bg-zinc-900/45 p-2.5 text-left opacity-70 active:scale-95 transition-transform"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold text-zinc-500 tabular-nums">
                    #{d.number}
                  </span>
                  <Lock className="h-3.5 w-3.5 text-zinc-600" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-zinc-400 truncate">
                    {d.name}
                  </div>
                  <div className="text-[10px] text-zinc-600 truncate">
                    {d.region}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
