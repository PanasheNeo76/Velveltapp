import { useMemo, useState } from 'react';
import { Check, CheckCircle2, Lock, Play, Sparkles, Volume2 } from 'lucide-react';
import {
  DISTRICTS,
  PLAYABLE_DISTRICTS,
  REGIONS,
  TOTAL_DISTRICTS,
  getRegionMeta,
} from '../data/gameConfig';
import type { PlayerSave, RegionKey } from '../types';
import { speakFrench, unlockAudioEngine, vibrate } from '../utils/audio';
import { RegionFlag } from './RegionFlag';

interface MapTabProps {
  save: PlayerSave;
  onSelectDistrict: (districtNumber: number, autoStart: boolean) => void;
  onSelectTheme: (region: RegionKey) => void;
}

type MapFilter = 'all' | 'playable' | RegionKey;

export function MapTab({ save, onSelectDistrict, onSelectTheme }: MapTabProps) {
  const [filter, setFilter] = useState<MapFilter>('all');
  const [lockedNotice, setLockedNotice] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const selectedRegionInfo =
    filter !== 'all' && filter !== 'playable' ? getRegionMeta(filter) : null;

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

  const handleRegionChip = (id: MapFilter) => {
    setFilter(id);
    setLockedNotice(null);
    if (id !== 'all' && id !== 'playable') {
      onSelectTheme(id);
      vibrate(14, save.settings.hapticsEnabled);
    }
  };

  return (
    <div className="relative flex h-full flex-col overflow-hidden">
      {/* Dynamic subtle ambient glow when focused on a country */}
      {selectedRegionInfo && (
        <div
          className={`pointer-events-none absolute inset-0 opacity-75 transition-opacity duration-300 ${selectedRegionInfo.ambientGlow}`}
        />
      )}

      {/* Header */}
      <div className="relative z-10 px-4 pt-2.5 pb-2">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="font-display text-2xl font-bold text-zinc-50">
            World Vault Tour
          </h2>
          <span className="font-mono text-xs text-zinc-400 tabular-nums">
            {save.clearedDistricts.length}/{TOTAL_DISTRICTS}
          </span>
        </div>

        {/* Region Filter Strip with Crisp Vector Flags */}
        <div className="mt-2.5 flex gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          <button
            type="button"
            onClick={() => handleRegionChip('all')}
            className={`min-h-[34px] shrink-0 rounded-xl px-3 text-xs font-semibold whitespace-nowrap active:scale-95 transition-transform ${
              filter === 'all'
                ? 'bg-amber-400 text-zinc-950'
                : 'bg-zinc-900 text-zinc-300 border border-zinc-800'
            }`}
          >
            All 200
          </button>
          <button
            type="button"
            onClick={() => handleRegionChip('playable')}
            className={`min-h-[34px] shrink-0 rounded-xl px-3 text-xs font-semibold whitespace-nowrap active:scale-95 transition-transform ${
              filter === 'playable'
                ? 'bg-amber-400 text-zinc-950'
                : 'bg-zinc-900 text-zinc-300 border border-zinc-800'
            }`}
          >
            Active ({PLAYABLE_DISTRICTS})
          </button>
          {REGIONS.map((r) => {
            const active = filter === r.key;
            return (
              <button
                key={r.key}
                type="button"
                onClick={() => handleRegionChip(r.key)}
                className={`inline-flex min-h-[34px] shrink-0 items-center gap-1.5 rounded-xl px-2.5 text-xs font-semibold whitespace-nowrap active:scale-95 transition-transform ${
                  active
                    ? 'bg-zinc-50 text-zinc-950 shadow-sm'
                    : 'bg-zinc-900 text-zinc-200 border border-zinc-800'
                }`}
              >
                <RegionFlag region={r.key} size="xs" />
                <span>{r.label}</span>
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
      <div className="relative z-10 flex-1 overflow-y-auto no-scrollbar px-4 pb-5 space-y-5">
        {visibleRegions.map((region) => {
          const items = districtsByRegion[region.key];
          if (items.length === 0) return null;

          const clearedInRegion = DISTRICTS.filter(
            (d) =>
              d.regionKey === region.key &&
              save.clearedDistricts.includes(d.number),
          ).length;
          const totalInRegion = region.rangeEnd - region.rangeStart + 1;
          const isFocused = filter === region.key;
          const isThemeActive = save.activeThemeRegion === region.key;
          const imgBroken = Boolean(failedImages[region.key]);

          return (
            <section key={region.key} className="space-y-2.5">
              {/* Illustrated Region Banner Card */}
              <div
                className={`relative overflow-hidden rounded-3xl border ${region.accentBorder} bg-zinc-900`}
              >
                {/* Background Illustration + Measured Contrast Scrim */}
                <div className={`relative ${isFocused ? 'h-40' : 'h-28'} w-full overflow-hidden`}>
                  {!imgBroken ? (
                    <img
                      src={region.image}
                      alt={`${region.label} syndicate skyline`}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [region.key]: true }))
                      }
                      className="h-full w-full object-cover object-center"
                    />
                  ) : (
                    <div className={`h-full w-full ${region.ambientGlow} bg-zinc-900`} />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/65 to-zinc-950/20" />

                  {/* Top overlay row */}
                  <div className="absolute inset-x-3 top-2.5 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 rounded-lg bg-zinc-950/75 px-2 py-1 backdrop-blur-sm border border-white/10">
                      <RegionFlag region={region.key} size="sm" />
                      <span className="font-mono text-[10.5px] font-bold text-zinc-100 tabular-nums">
                        #{region.rangeStart}–{region.rangeEnd}
                      </span>
                    </div>
                    <span className="rounded-lg bg-zinc-950/75 px-2 py-1 font-mono text-[10.5px] font-semibold text-zinc-200 tabular-nums backdrop-blur-sm border border-white/10">
                      {clearedInRegion}/{totalInRegion} cleared
                    </span>
                  </div>

                  {/* Bottom title overlay */}
                  <div className="absolute inset-x-3.5 bottom-2.5 flex items-end justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="font-display text-2xl font-bold leading-none text-zinc-50 drop-shadow-sm">
                        {region.label}
                      </h3>
                      <p className={`mt-1 text-xs font-medium ${region.accentText} truncate`}>
                        {region.tagline}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        onSelectTheme(region.key);
                        vibrate(14, save.settings.hapticsEnabled);
                      }}
                      className={`inline-flex min-h-[34px] shrink-0 items-center gap-1 rounded-xl px-2.5 text-[11px] font-bold active:scale-95 transition-transform whitespace-nowrap ${
                        isThemeActive
                          ? 'bg-zinc-950/85 text-amber-300 border border-amber-400/50'
                          : 'bg-amber-400 text-zinc-950'
                      }`}
                    >
                      {isThemeActive ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>Active Look</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="h-3.5 w-3.5" />
                          <span>Set Look</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Lore & Beginner French Snippet Drawer */}
                <div className="space-y-2 border-t border-white/10 bg-zinc-950/90 px-3.5 py-2.5">
                  <p className="text-[11.5px] leading-relaxed text-zinc-300">
                    {region.lore}
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      unlockAudioEngine();
                      speakFrench(region.snippet.fr, true);
                      vibrate(12, save.settings.hapticsEnabled);
                    }}
                    className={`flex w-full items-start justify-between gap-2 rounded-2xl border ${region.accentBorder} ${region.accentBg} px-3 py-2 text-left active:scale-[0.98] transition-transform`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold text-zinc-50">
                          “{region.snippet.fr}”
                        </span>
                        <span className="text-[11px] text-zinc-300">
                          — {region.snippet.en}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[10.5px] text-zinc-300/90 leading-snug">
                        {region.snippet.note}
                      </p>
                    </div>
                    <Volume2 className={`mt-0.5 h-4 w-4 shrink-0 ${region.accentText}`} />
                  </button>
                </div>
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
                          onSelectTheme(region.key);
                          onSelectDistrict(d.number, true);
                        }}
                        className={`flex min-h-[90px] flex-col justify-between rounded-2xl border p-3 text-left active:scale-95 transition-transform ${
                          isSelected
                            ? `border-amber-400 bg-gradient-to-b from-amber-500/20 to-zinc-900`
                            : isCleared
                              ? 'border-emerald-500/50 bg-emerald-950/35'
                              : `${region.accentBorder} ${region.accentBg}`
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <div className="flex items-center gap-1.5">
                            <RegionFlag region={d.regionKey} size="xs" />
                            <span className="font-mono text-xs font-bold text-amber-300 tabular-nums">
                              #{d.number}
                            </span>
                          </div>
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
                          <div className="mt-0.5 text-[11px] text-zinc-300 truncate">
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
                          `${d.region} #${d.number} · ${d.name} (${d.city}) — ${
                            d.lore ?? 'Unlock by appending new words to frenchWords.json.'
                          }`,
                        )
                      }
                      className="flex min-h-[72px] flex-col justify-between rounded-2xl border border-zinc-800/80 bg-zinc-900/45 p-2.5 text-left opacity-80 active:scale-95 transition-transform"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <RegionFlag region={d.regionKey} size="xs" />
                          <span className="font-mono text-[11px] font-semibold text-zinc-400 tabular-nums">
                            #{d.number}
                          </span>
                        </div>
                        <Lock className="h-3.5 w-3.5 text-zinc-600" />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-zinc-200 truncate">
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
