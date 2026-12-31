import { useMemo, useState } from 'react';
import { Check, Lock, Smartphone, Vibrate, Volume2, VolumeX } from 'lucide-react';
import { FLEX_ITEMS, HIDEOUT_TIERS, REGIONS } from '../data/gameConfig';
import type { PlayerSave } from '../types';
import { playBuyClick, vibrate } from '../utils/audio';
import { PWAInstallButton } from './PWAInstallButton';
import { RegionFlag } from './RegionFlag';

interface HideoutTabProps {
  save: PlayerSave;
  setSave: React.Dispatch<React.SetStateAction<PlayerSave>>;
  onResetSave: () => void;
}

export function HideoutTab({ save, setSave, onResetSave }: HideoutTabProps) {
  const [confirmReset, setConfirmReset] = useState(false);
  const [flexFilter, setFlexFilter] = useState<string>('all');

  const currentTier = HIDEOUT_TIERS[save.hideoutTier] ?? HIDEOUT_TIERS[0];

  const visibleFlex = useMemo(() => {
    if (flexFilter === 'all') return FLEX_ITEMS;
    if (flexFilter === 'owned') {
      return FLEX_ITEMS.filter((item) => save.ownedFlex.includes(item.id));
    }
    return FLEX_ITEMS.filter((item) => item.origin.toLowerCase() === flexFilter);
  }, [flexFilter, save.ownedFlex]);

  const upgradeTier = (tierId: number, cost: number) => {
    if (tierId !== save.hideoutTier + 1 || save.coins < cost) return;
    playBuyClick(save.settings.soundEnabled);
    vibrate([25, 25, 50], save.settings.hapticsEnabled);
    setSave((prev) => ({
      ...prev,
      coins: prev.coins - cost,
      hideoutTier: tierId,
    }));
  };

  const buyFlex = (id: string, cost: number) => {
    if (save.ownedFlex.includes(id) || save.coins < cost) return;
    playBuyClick(save.settings.soundEnabled);
    vibrate(25, save.settings.hapticsEnabled);
    setSave((prev) => ({
      ...prev,
      coins: prev.coins - cost,
      ownedFlex: [...prev.ownedFlex, id],
    }));
  };

  return (
    <div className="flex h-full flex-col overflow-y-auto no-scrollbar px-4 pt-2.5 pb-6 space-y-5">
      {/* Empire Header */}
      <div>
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="font-display text-2xl font-bold text-zinc-50">
            Empire Hideout
          </h2>
          <span className="font-mono text-xs text-amber-400 tabular-nums">
            Tier {save.hideoutTier + 1}/{HIDEOUT_TIERS.length}
          </span>
        </div>

        <div className="mt-3 rounded-3xl border border-amber-400/35 bg-gradient-to-br from-amber-500/15 via-zinc-900 to-zinc-950 p-4">
          <div className="flex items-center gap-3.5">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-zinc-950/75 text-3xl border border-zinc-800">
              {currentTier.emoji}
            </div>
            <div>
              <div className="font-display text-xl font-bold text-zinc-50">
                {currentTier.name}
              </div>
              <div className="text-xs text-zinc-400">
                {currentTier.location} ·{' '}
                <span className="text-emerald-400 font-semibold">
                  {currentTier.bonusText}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Empire Tier Upgrades */}
      <section className="space-y-2">
        <h3 className="text-xs font-bold tracking-wider text-zinc-400">
          TURF UPGRADES
        </h3>
        <div className="space-y-2">
          {HIDEOUT_TIERS.map((tier) => {
            const owned = save.hideoutTier >= tier.id;
            const isNext = tier.id === save.hideoutTier + 1;
            const canAfford = save.coins >= tier.cost;

            return (
              <div
                key={tier.id}
                className={`flex items-center justify-between gap-3 rounded-2xl border px-3.5 py-3 ${
                  owned
                    ? 'border-emerald-500/40 bg-emerald-950/25'
                    : isNext
                      ? 'border-amber-400/45 bg-zinc-900'
                      : 'border-zinc-800/80 bg-zinc-900/45 opacity-65'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-2xl shrink-0">{tier.emoji}</span>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-zinc-100 truncate">
                      {tier.name}
                    </div>
                    <div className="text-[11px] text-zinc-400">
                      {tier.bonusText}
                    </div>
                  </div>
                </div>

                {owned ? (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-400 shrink-0">
                    <Check className="h-4 w-4" /> Owned
                  </span>
                ) : isNext ? (
                  <button
                    type="button"
                    disabled={!canAfford}
                    onClick={() => upgradeTier(tier.id, tier.cost)}
                    className={`min-h-[40px] rounded-xl px-3 font-mono text-xs font-bold tabular-nums active:scale-95 transition-transform shrink-0 ${
                      canAfford
                        ? 'bg-amber-400 text-zinc-950'
                        : 'bg-zinc-800 text-zinc-500'
                    }`}
                  >
                    ${tier.cost.toLocaleString()}
                  </button>
                ) : (
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-500 tabular-nums shrink-0">
                    <Lock className="h-3 w-3" /> ${tier.cost.toLocaleString()}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Emoji Flex Trophies (68 items with region filter!) */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold tracking-wider text-zinc-400">
            FLEX TROPHIES
          </h3>
          <span className="font-mono text-[11px] text-amber-400 tabular-nums">
            {save.ownedFlex.length}/{FLEX_ITEMS.length}
          </span>
        </div>

        <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          <button
            type="button"
            onClick={() => setFlexFilter('all')}
            className={`min-h-[32px] shrink-0 rounded-xl px-2.5 text-[11px] font-semibold whitespace-nowrap active:scale-95 ${
              flexFilter === 'all'
                ? 'bg-amber-400 text-zinc-950'
                : 'bg-zinc-900 text-zinc-300 border border-zinc-800'
            }`}
          >
            All ({FLEX_ITEMS.length})
          </button>
          <button
            type="button"
            onClick={() => setFlexFilter('owned')}
            className={`min-h-[32px] shrink-0 rounded-xl px-2.5 text-[11px] font-semibold whitespace-nowrap active:scale-95 ${
              flexFilter === 'owned'
                ? 'bg-emerald-400 text-zinc-950'
                : 'bg-zinc-900 text-zinc-300 border border-zinc-800'
            }`}
          >
            Owned ({save.ownedFlex.length})
          </button>
          {REGIONS.map((r) => (
            <button
              key={r.key}
              type="button"
              onClick={() => setFlexFilter(r.key)}
              className={`inline-flex min-h-[32px] shrink-0 items-center gap-1.5 rounded-xl px-2.5 text-[11px] font-semibold whitespace-nowrap active:scale-95 ${
                flexFilter === r.key
                  ? 'bg-zinc-50 text-zinc-950'
                  : 'bg-zinc-900 text-zinc-300 border border-zinc-800'
              }`}
            >
              <RegionFlag region={r.key} size="xs" />
              <span>{r.label}</span>
            </button>
          ))}
        </div>

        {visibleFlex.length === 0 ? (
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 py-6 text-center text-xs text-zinc-400">
            No trophies owned yet. Crack vaults to start collecting!
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-2">
            {visibleFlex.map((item) => {
              const owned = save.ownedFlex.includes(item.id);
              const canAfford = save.coins >= item.cost;

              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={owned || !canAfford}
                  onClick={() => buyFlex(item.id, item.cost)}
                  className={`flex min-h-[96px] flex-col items-center justify-center rounded-2xl border p-2 text-center active:scale-95 transition-transform ${
                    owned
                      ? 'border-amber-400/55 bg-amber-500/12'
                      : canAfford
                        ? 'border-zinc-700 bg-zinc-900'
                        : 'border-zinc-800 bg-zinc-900/50 opacity-65'
                  }`}
                >
                  <span className="text-2xl leading-none">{item.emoji}</span>
                  <span className="mt-1.5 text-[10.5px] font-semibold text-zinc-100 leading-tight line-clamp-1">
                    {item.name}
                  </span>
                  <span className="mt-0.5 text-[9.5px] text-zinc-500">
                    {item.origin}
                  </span>
                  <span
                    className={`mt-0.5 font-mono text-[10px] font-bold tabular-nums ${
                      owned ? 'text-emerald-400' : 'text-amber-300'
                    }`}
                  >
                    {owned ? 'Owned' : `$${item.cost.toLocaleString()}`}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Audio, Speech, Haptics Controls */}
      <section className="space-y-2">
        <h3 className="text-xs font-bold tracking-wider text-zinc-400">
          PHONE CONTROLS
        </h3>
        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() =>
              setSave((prev) => ({
                ...prev,
                settings: {
                  ...prev.settings,
                  soundEnabled: !prev.settings.soundEnabled,
                },
              }))
            }
            className={`flex min-h-[54px] flex-col items-center justify-center rounded-2xl border text-[11px] font-semibold active:scale-95 transition-transform ${
              save.settings.soundEnabled
                ? 'border-emerald-500/50 bg-emerald-950/30 text-emerald-300'
                : 'border-zinc-800 bg-zinc-900 text-zinc-500'
            }`}
          >
            {save.settings.soundEnabled ? (
              <Volume2 className="h-4 w-4 mb-0.5" />
            ) : (
              <VolumeX className="h-4 w-4 mb-0.5" />
            )}
            <span>FX Audio</span>
          </button>

          <button
            type="button"
            onClick={() =>
              setSave((prev) => ({
                ...prev,
                settings: {
                  ...prev.settings,
                  speechEnabled: !prev.settings.speechEnabled,
                },
              }))
            }
            className={`flex min-h-[54px] flex-col items-center justify-center rounded-2xl border text-[11px] font-semibold active:scale-95 transition-transform ${
              save.settings.speechEnabled
                ? 'border-cyan-500/50 bg-cyan-950/30 text-cyan-300'
                : 'border-zinc-800 bg-zinc-900 text-zinc-500'
            }`}
          >
            <span className="font-mono text-xs font-bold leading-none mb-1">
              FR
            </span>
            <span>fr-FR Voice</span>
          </button>

          <button
            type="button"
            onClick={() =>
              setSave((prev) => ({
                ...prev,
                settings: {
                  ...prev.settings,
                  hapticsEnabled: !prev.settings.hapticsEnabled,
                },
              }))
            }
            className={`flex min-h-[54px] flex-col items-center justify-center rounded-2xl border text-[11px] font-semibold active:scale-95 transition-transform ${
              save.settings.hapticsEnabled
                ? 'border-amber-500/50 bg-amber-950/30 text-amber-300'
                : 'border-zinc-800 bg-zinc-900 text-zinc-500'
            }`}
          >
            <Vibrate className="h-4 w-4 mb-0.5" />
            <span>Haptics</span>
          </button>
        </div>
      </section>

      {/* Android Install & Reset */}
      <section className="space-y-2.5 pt-1">
        <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-zinc-400">
          <Smartphone className="h-3.5 w-3.5" />
          <span>INSTALL ON ANDROID</span>
        </div>
        <PWAInstallButton />

        <div className="pt-2">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="w-full min-h-[44px] rounded-xl text-xs font-semibold text-zinc-500 active:scale-95 transition-transform"
            >
              Reset Local Save
            </button>
          ) : (
            <div className="flex items-center gap-2 rounded-2xl border border-rose-500/40 bg-rose-950/30 p-2.5">
              <span className="flex-1 text-xs text-rose-200 pl-1">
                Clear all progress?
              </span>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="min-h-[38px] rounded-lg bg-zinc-800 px-3 text-xs font-semibold text-zinc-200 active:scale-95"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetSave();
                  setConfirmReset(false);
                }}
                className="min-h-[38px] rounded-lg bg-rose-500 px-3 text-xs font-bold text-white active:scale-95"
              >
                Reset
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
