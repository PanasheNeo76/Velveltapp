import { Check, Lock } from 'lucide-react';
import { CHARM_DEFS } from '../data/gameConfig';
import type { CharmId, PlayerSave } from '../types';
import { playBuyClick, vibrate } from '../utils/audio';

interface CharmsTabProps {
  save: PlayerSave;
  setSave: React.Dispatch<React.SetStateAction<PlayerSave>>;
}

export function CharmsTab({ save, setSave }: CharmsTabProps) {
  const ownedCount = Object.values(save.charms).filter(Boolean).length;

  const buyCharm = (id: CharmId, cost: number) => {
    if (save.charms[id] || save.coins < cost) return;
    playBuyClick(save.settings.soundEnabled);
    vibrate([20, 20, 35], save.settings.hapticsEnabled);
    setSave((prev) => ({
      ...prev,
      coins: prev.coins - cost,
      charms: {
        ...prev.charms,
        [id]: true,
      },
    }));
  };

  return (
    <div className="flex h-full flex-col overflow-hidden">
      <div className="px-4 pt-2.5 pb-3">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="font-display text-2xl font-bold text-zinc-50">
            Balatro Charms
          </h2>
          <span className="font-mono text-xs text-amber-400 tabular-nums">
            {ownedCount}/{CHARM_DEFS.length} active
          </span>
        </div>
        <p className="mt-0.5 text-xs text-zinc-400">
          Permanent passive boosts active in every Vault Breach run.
        </p>

        {/* Compact Shards & Cash Readout */}
        <div className="mt-3 flex items-center gap-3 text-xs font-mono tabular-nums text-zinc-300">
          <span>Cash: <strong className="text-amber-400">${save.coins.toLocaleString()}</strong></span>
          <span className="text-zinc-700">·</span>
          <span>Shards: <strong className="text-pink-300">{save.charmShards}</strong></span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-4 space-y-3">
        {CHARM_DEFS.map((charm) => {
          const owned = save.charms[charm.id];
          const canAfford = save.coins >= charm.cost;

          return (
            <div
              key={charm.id}
              className={`rounded-3xl border bg-gradient-to-br p-4 ${charm.accent} ${
                owned ? 'ring-1 ring-emerald-400/50' : ''
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-zinc-950/70 text-2xl border border-zinc-800/80">
                    {charm.emoji}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base font-bold text-zinc-50 truncate">
                      {charm.name}
                    </h3>
                    <p className="mt-0.5 text-xs text-zinc-300 leading-snug">
                      {charm.effect}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-3.5">
                {owned ? (
                  <div className="inline-flex w-full min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-emerald-500/15 border border-emerald-400/40 text-xs font-bold text-emerald-300">
                    <Check className="h-4 w-4" />
                    <span>Equipped</span>
                  </div>
                ) : (
                  <button
                    type="button"
                    disabled={!canAfford}
                    onClick={() => buyCharm(charm.id, charm.cost)}
                    className={`inline-flex w-full min-h-[48px] items-center justify-center gap-1.5 rounded-xl font-mono text-sm font-bold tabular-nums active:scale-95 transition-transform ${
                      canAfford
                        ? 'bg-amber-400 text-zinc-950 shadow-md shadow-amber-500/20'
                        : 'bg-zinc-900/90 text-zinc-500 border border-zinc-800'
                    }`}
                  >
                    {!canAfford && <Lock className="h-3.5 w-3.5" />}
                    <span>Buy · ${charm.cost.toLocaleString()}</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
