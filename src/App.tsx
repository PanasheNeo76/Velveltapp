import { useEffect, useState } from 'react';
import {
  Crown,
  Layers,
  Map,
  Sparkles,
  Swords,
  Vibrate,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { registerSW } from 'virtual:pwa-register';
import { CardsTab } from './components/CardsTab';
import { CharmsTab } from './components/CharmsTab';
import { HideoutTab } from './components/HideoutTab';
import { MapTab } from './components/MapTab';
import { OfflineIndicator } from './components/OfflineIndicator';
import { PlayScreen } from './components/PlayScreen';
import { RegionFlag } from './components/RegionFlag';
import { getRegionMeta } from './data/gameConfig';
import { usePlayerSave } from './hooks/usePlayerSave';
import type { RegionKey, TabId } from './types';
import { initSpeechVoices, unlockAudioEngine } from './utils/audio';
import { initNativeShell, isNativeApp } from './utils/native';

const NAV_ITEMS: { id: TabId; label: string; Icon: typeof Swords }[] = [
  { id: 'play', label: 'Play', Icon: Swords },
  { id: 'map', label: 'Map', Icon: Map },
  { id: 'charms', label: 'Charms', Icon: Sparkles },
  { id: 'cards', label: 'Cards', Icon: Layers },
  { id: 'hideout', label: 'Hideout', Icon: Crown },
];

export default function App() {
  const { save, setSave, resetSave } = usePlayerSave();
  const [activeTab, setActiveTab] = useState<TabId>('play');
  const [startSignal, setStartSignal] = useState(0);

  useEffect(() => {
    initSpeechVoices();
    void initNativeShell();
    if (!isNativeApp()) {
      try {
        registerSW({ immediate: true });
      } catch {
        // Ignore SW registration error on unsupported contexts
      }
    }
  }, []);

  const handleToggleAudio = () => {
    unlockAudioEngine();
    setSave((prev) => {
      const next = !prev.settings.soundEnabled;
      return {
        ...prev,
        settings: {
          ...prev.settings,
          soundEnabled: next,
          speechEnabled: next,
        },
      };
    });
  };

  const handleToggleHaptics = () => {
    setSave((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        hapticsEnabled: !prev.settings.hapticsEnabled,
      },
    }));
  };

  const handleSelectDistrict = (districtNumber: number, autoStart: boolean) => {
    setSave((prev) => ({
      ...prev,
      selectedDistrict: districtNumber,
    }));
    setActiveTab('play');
    if (autoStart) {
      setStartSignal((s) => s + 1);
    }
  };

  const handleSelectTheme = (region: RegionKey) => {
    setSave((prev) => ({
      ...prev,
      activeThemeRegion: region,
    }));
  };

  const activeTheme = getRegionMeta(save.activeThemeRegion ?? 'france');

  return (
    <div className="relative flex h-[100dvh] w-full items-center justify-center bg-zinc-950 overflow-hidden">
      {/* Dynamic Desktop Ambient Backdrop matching the chosen country */}
      <div
        className={`pointer-events-none fixed inset-0 hidden sm:block transition-all duration-500 ${activeTheme.ambientGlow}`}
      />

      <OfflineIndicator />

      {/* Strictly Portrait 9:16 Mobile Frame (edge-to-edge on Android, sleek column on desktop) */}
      <div className="relative flex h-[100dvh] w-full max-w-[460px] flex-col bg-zinc-950 sm:border-x sm:border-zinc-800/80 sm:shadow-2xl overflow-hidden">
        {/* Compact Top Bar (<= 56px) */}
        <header className="safe-pt z-20 flex shrink-0 items-center justify-between gap-2 border-b border-zinc-800/80 bg-zinc-950/95 px-3.5 pb-2 backdrop-blur-md">
          <div className="flex items-center gap-2 min-w-0">
            <RegionFlag region={activeTheme.key} size="sm" />
            <span className="font-display text-base font-bold tracking-tight text-zinc-50 whitespace-nowrap">
              VelvetFR
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="font-mono text-xs font-bold text-amber-400 tabular-nums whitespace-nowrap">
              ${save.coins.toLocaleString()}
            </span>
            {save.diamonds > 0 && (
              <span className="font-mono text-xs font-bold text-cyan-300 tabular-nums whitespace-nowrap">
                💎{save.diamonds}
              </span>
            )}
            <button
              type="button"
              onClick={handleToggleAudio}
              aria-label={save.settings.soundEnabled ? 'Mute audio and voice' : 'Unmute audio and voice'}
              className={`flex h-9 w-9 items-center justify-center rounded-xl border active:scale-95 transition-transform ${
                save.settings.soundEnabled
                  ? 'border-zinc-800 bg-zinc-900 text-emerald-400'
                  : 'border-zinc-800 bg-zinc-900/60 text-zinc-500'
              }`}
            >
              {save.settings.soundEnabled ? (
                <Volume2 className="h-4 w-4" />
              ) : (
                <VolumeX className="h-4 w-4" />
              )}
            </button>
            <button
              type="button"
              onClick={handleToggleHaptics}
              aria-label={save.settings.hapticsEnabled ? 'Disable haptics' : 'Enable haptics'}
              className={`flex h-9 w-9 items-center justify-center rounded-xl border active:scale-95 transition-transform ${
                save.settings.hapticsEnabled
                  ? 'border-zinc-800 bg-zinc-900 text-amber-400'
                  : 'border-zinc-800 bg-zinc-900/60 text-zinc-500'
              }`}
            >
              <Vibrate className="h-4 w-4" />
            </button>
          </div>
        </header>

        {/* Active View Content */}
        <main className="relative flex-1 min-h-0 overflow-hidden">
          {activeTab === 'play' && (
            <PlayScreen
              save={save}
              setSave={setSave}
              onGoToMap={() => setActiveTab('map')}
              startSignal={startSignal}
            />
          )}
          {activeTab === 'map' && (
            <MapTab
              save={save}
              onSelectDistrict={handleSelectDistrict}
              onSelectTheme={handleSelectTheme}
            />
          )}
          {activeTab === 'charms' && (
            <CharmsTab save={save} setSave={setSave} />
          )}
          {activeTab === 'cards' && <CardsTab save={save} />}
          {activeTab === 'hideout' && (
            <HideoutTab
              save={save}
              setSave={setSave}
              onResetSave={resetSave}
            />
          )}
        </main>

        {/* Fixed Bottom Thumb Navigation Bar */}
        <nav
          className="safe-pb z-20 grid shrink-0 grid-cols-5 items-center border-t border-zinc-800/90 bg-zinc-950/95 px-1 pt-1.5 backdrop-blur-md"
          aria-label="Primary navigation"
        >
          {NAV_ITEMS.map(({ id, label, Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id)}
                className={`relative flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl active:scale-95 transition-transform ${
                  active ? 'text-amber-400' : 'text-zinc-500'
                }`}
              >
                <Icon className="h-[20px] w-[20px]" strokeWidth={active ? 2.4 : 1.9} />
                <span className="text-[10px] font-semibold tracking-tight leading-none">
                  {label}
                </span>
                {id === 'cards' && save.missedWords.length > 0 && (
                  <span className="absolute right-2.5 top-1 h-2 w-2 rounded-full bg-purple-400" />
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
