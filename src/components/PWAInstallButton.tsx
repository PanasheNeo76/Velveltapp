import { useState } from 'react';
import { Download, Share2, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { isNativeApp } from '../utils/native';

interface PWAInstallButtonProps {
  compact?: boolean;
}

export function PWAInstallButton({ compact = false }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isNativeApp()) {
    return (
      <div className="inline-flex w-full min-h-[44px] items-center justify-center rounded-2xl border border-emerald-500/35 bg-emerald-950/30 px-4 text-xs font-semibold text-emerald-300">
        Running as Android Native App
      </div>
    );
  }

  if (isInstalled) {
    return (
      <span className="text-xs font-medium text-emerald-400">
        Installed as App
      </span>
    );
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={() => void install()}
        className={
          compact
            ? 'inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-3 py-2 text-xs font-bold text-zinc-950 active:scale-95 transition-transform whitespace-nowrap shrink-0'
            : 'inline-flex w-full min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-amber-400 px-4 py-3 text-sm font-bold text-zinc-950 active:scale-95 transition-transform'
        }
      >
        <Download className="h-4 w-4 shrink-0" />
        <span>Install App</span>
      </button>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setShowGuide(true)}
        className={
          compact
            ? 'inline-flex items-center gap-1.5 rounded-xl bg-zinc-800 px-3 py-2 text-xs font-semibold text-amber-300 border border-amber-400/30 active:scale-95 transition-transform whitespace-nowrap shrink-0'
            : 'inline-flex w-full min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-zinc-900 border border-amber-400/40 px-4 py-3 text-sm font-semibold text-amber-300 active:scale-95 transition-transform'
        }
      >
        {isIOS ? <Share2 className="h-4 w-4 shrink-0" /> : <Download className="h-4 w-4 shrink-0" />}
        <span>{isIOS ? 'Install on iOS' : 'Add to Home Screen'}</span>
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-4 backdrop-blur-sm sm:items-center"
          role="dialog"
          aria-modal="true"
          aria-label="Install Velvet Cartel"
        >
          <div className="w-full max-w-sm rounded-3xl border border-zinc-800 bg-zinc-950 p-5 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-xl font-bold text-zinc-50">
                  {isIOS ? 'Install on iPhone' : 'Install on Android'}
                </h3>
                <p className="mt-1 text-xs text-zinc-400">
                  Full-screen offline play with zero browser bar.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-900 text-zinc-300 active:scale-95 transition-transform"
                aria-label="Close install guide"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {isIOS ? (
              <ol className="mt-4 space-y-2.5 text-sm text-zinc-200">
                <li>1. Tap the <strong className="text-amber-300">Share</strong> button in Safari.</li>
                <li>2. Scroll down and tap <strong className="text-amber-300">Add to Home Screen</strong>.</li>
                <li>3. Launch <strong className="text-amber-300">VelvetFR</strong> from your home screen.</li>
              </ol>
            ) : (
              <ol className="mt-4 space-y-2.5 text-sm text-zinc-200">
                <li>1. Open Chrome menu (<strong className="text-amber-300">⋮</strong>) on your phone.</li>
                <li>2. Tap <strong className="text-amber-300">Add to Home screen</strong> or <strong className="text-amber-300">Install app</strong>.</li>
                <li>3. Play offline in airplane mode anytime.</li>
              </ol>
            )}

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="mt-5 w-full min-h-[48px] rounded-2xl bg-amber-400 text-sm font-bold text-zinc-950 active:scale-95 transition-transform"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </>
  );
}
