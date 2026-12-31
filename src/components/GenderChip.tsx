import type { Gender } from '../types';

interface GenderChipProps {
  gender: Gender;
  compact?: boolean;
}

export function GenderChip({ gender, compact = false }: GenderChipProps) {
  if (gender === 'n') return null;

  const isMasc = gender === 'm';

  return (
    <span
      className={`inline-flex items-center font-mono font-semibold tracking-tight rounded-md whitespace-nowrap ${
        compact ? 'px-1.5 py-0.5 text-[10px]' : 'px-2 py-0.5 text-[11px]'
      } ${
        isMasc
          ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-400/35'
          : 'bg-pink-500/15 text-pink-300 border border-pink-400/35'
      }`}
    >
      {isMasc ? 'le · un' : 'la · une'}
    </span>
  );
}
