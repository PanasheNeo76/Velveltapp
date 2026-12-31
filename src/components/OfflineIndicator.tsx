import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      className="pointer-events-none fixed left-1/2 top-14 z-50 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full bg-zinc-900/95 border border-amber-400/50 px-3 py-1 text-[11px] font-semibold text-amber-300 shadow-lg backdrop-blur-md"
      role="status"
      aria-live="polite"
    >
      <WifiOff className="h-3.5 w-3.5 shrink-0" />
      <span>Offline mode · Cached deck active</span>
    </div>
  );
}
