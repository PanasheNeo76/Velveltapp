import { useMemo, useState } from 'react';
import { CheckCircle2, Lock, Play } from 'lucide-react';
import {
  DISTRICTS,
  PLAYABLE_DISTRICTS,
  REGIONS,
  TOTAL_DISTRICTS,
} from '../data/gameConfig';
import type { PlayerSave, RegionKey } from '../types';

interface MapTabProps {
  save: PlayerSave;
  onSelectDistrict: (districtNumber: number, autoStart: boolean) => void;
}

type MapFilter = 'all' | 'playable' | RegionKey;

export function MapTab({ save, onSelectDistrict }: MapTabProps) {
  const [filter, setFilter] = useState<MapFilter>('all');
  const [lockedNotice, setLockedNotice] = useState<string | null>(null);

  const visibleRegions = useMemo(() => {
    if (filter === 'all' || filter === 'playable') return REGIONS;
    return REGIONS.filter((r) => r.key === filter);
  }, [filter]);

  const districtsByRegion = useMemo(() => {
    const grouped: Record<RegionKey, typeof DISTRICTS> = {
      france: [],
      morocco: [],
      algeria: [],
      congo: [],
      haiti: [],
      riviera: [],
    };
    for (const d of DISTRICTS) {
      if (filter === 'playable' && !d.playable) continue;
      grouped[d.regionKey].push(d);
    }
    return grouped;
  }, [filter]);

  const filters: { id: MapFilter; label: string }[] = [
    { id: 'all', label: 'All 200' },
    { id: 'playable', label: `Active (${PLAYABLE_DISTRICTS})` },
    ...REGIONS.map((r) => ({ id: r.key, label: `${r.flag} ${r.label}` })),
  ];

  return (
    <div className="flex h-full flex-col overflow-hidden">
      {/* Header */}
      <div className="px-4 pt-2.5 pb-2">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="font-display text-2xl font-bold text-zinc-50">
            World Vault Tour
          </h2>
          <span className="font-mono text-xs text-zinc-400 tabular-nums">
            {save.clearedDistricts.length}/{TOTAL_DISTRICTS}
          </span>
        </div>
        <p className="mt-0.5 text-[11.5px] text-zinc-400">
          France · Morocco · Algeria · Congo · Haiti · Riviera
        </p>

        {/* Horizontally Scrollable Region Filters */}
        <div className="mt-2.5 flex gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          {filters.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  setFilter(f.id);
                  setLockedNotice(null);
                }}
                className={`min-h-[34px] shrink-0 rounded-xl px-3 text-xs font-semibold whitespace-nowrap active:scale-95 transition-transform ${
                  active
                    ? 'bg-amber-400 text-zinc-950'
                    : 'bg-zinc-900 text-zinc-300 border border-zinc-800'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {lockedNotice && (
          <div className="mt-2 rounded-xl border border-amber-400/35 bg-amber-500/10 px-3 py-1.5 text-[11.5px] font-medium text-amber-200">
            {lockedNotice}
          </div>
        )}
      </div>

      {/* Scrollable Region Sections */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-5 space-y-5">
        {visibleRegions.map((region) => {
          const items = districtsByRegion[region.key];
          if (items.length === 0) return null;

          const clearedInRegion = DISTRICTS.filter(
            (d) =>
              d.regionKey === region.key &&
              save.clearedDistricts.includes(d.number),
          ).length;
          const totalInRegion = region.rangeEnd - region.rangeStart + 1;

          return (
            <section key={region.key} className="space-y-2.5">
              {/* Region Section Header */}
              <div className="flex items-end justify-between border-b border-zinc-800/90 pb-1.5">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-base leading-none">{region.flag}</span>
                    <h3 className={`text-sm font-bold ${region.accentText}`}>
                      {region.label}
                    </h3>
                    <span className="font-mono text-[10.5px] text-zinc-500 tabular-nums">
                      #{region.rangeStart}–{region.rangeEnd}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-zinc-400 truncate">
                    {region.tagline}
                  </p>
                </div>
                <span className="font-mono text-[11px] text-zinc-400 tabular-nums shrink-0">
                  {clearedInRegion}/{totalInRegion}
                </span>
              </div>

              {/* District Node Grid */}
              <div className="grid grid-cols-2 gap-2.5">
                {items.map((d) => {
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
                        className={`flex min-h-[84px] flex-col justify-between rounded-2xl border p-3 text-left active:scale-95 transition-transform ${
                          isSelected
                            ? 'border-amber-400 bg-gradient-to-b from-amber-500/20 to-zinc-900'
                            : isCleared
                              ? 'border-emerald-500/50 bg-emerald-950/35'
                              : `${region.accentBorder} ${region.accentBg}`
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="font-mono text-xs font-bold text-amber-300 tabular-nums">
                            {d.flag} #{d.number}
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
                            {d.city}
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
                          `${d.flag} #${d.number} ${d.name} (${d.city}) unlocks when you append words to frenchWords.json.`,
                        )
                      }
                      className="flex min-h-[72px] flex-col justify-between rounded-2xl border border-zinc-800/80 bg-zinc-900/45 p-2.5 text-left opacity-75 active:scale-95 transition-transform"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[11px] font-semibold text-zinc-500 tabular-nums">
                          #{d.number}
                        </span>
                        <Lock className="h-3.5 w-3.5 text-zinc-600" />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-zinc-300 truncate">
                          {d.name}
                        </div>
                        <div className="text-[10.5px] text-zinc-500 truncate">
                          {d.city}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
