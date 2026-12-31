import type { RegionKey } from '../types';

interface RegionFlagProps {
  region: RegionKey;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<RegionFlagProps['size']>, string> = {
  xs: 'h-3 w-[18px] rounded-[2px]',
  sm: 'h-3.5 w-[21px] rounded-[3px]',
  md: 'h-5 w-[30px] rounded-[4px]',
  lg: 'h-7 w-[42px] rounded-[5px]',
};

export function RegionFlag({ region, size = 'sm', className = '' }: RegionFlagProps) {
  const base = `inline-block shrink-0 overflow-hidden shadow-sm ring-1 ring-white/20 ${SIZE_CLASSES[size]} ${className}`;

  if (region === 'france') {
    return (
      <svg viewBox="0 0 30 20" className={base} aria-label="France flag" role="img">
        <rect width="10" height="20" x="0" y="0" fill="#1D4ED8" />
        <rect width="10" height="20" x="10" y="0" fill="#F8FAFC" />
        <rect width="10" height="20" x="20" y="0" fill="#DC2626" />
      </svg>
    );
  }

  if (region === 'morocco') {
    return (
      <svg viewBox="0 0 30 20" className={base} aria-label="Morocco flag" role="img">
        <rect width="30" height="20" fill="#C1272D" />
        <polygon
          points="15,4.2 16.3,8.2 20.5,8.2 17.1,10.7 18.4,14.8 15,12.3 11.6,14.8 12.9,10.7 9.5,8.2 13.7,8.2"
          fill="none"
          stroke="#006233"
          strokeWidth="1.25"
          strokeLinejoin="miter"
        />
      </svg>
    );
  }

  if (region === 'algeria') {
    return (
      <svg viewBox="0 0 30 20" className={base} aria-label="Algeria flag" role="img">
        <rect width="15" height="20" x="0" y="0" fill="#006233" />
        <rect width="15" height="20" x="15" y="0" fill="#F8FAFC" />
        <circle cx="15" cy="10" r="5" fill="#D21034" />
        <circle cx="16.4" cy="10" r="4" fill="#F8FAFC" />
        <path
          d="M15.6 10 a4 4 0 0 0 -1.2 -3.6"
          fill="none"
        />
        {/* Crisp star offset slightly right inside crescent */}
        <clipPath id="alg-left">
          <rect x="0" y="0" width="15" height="20" />
        </clipPath>
        <circle cx="16.4" cy="10" r="4" fill="#006233" clipPath="url(#alg-left)" />
        <polygon
          points="16.9,7.6 17.5,9.3 19.3,9.3 17.8,10.3 18.4,12 16.9,10.9 15.4,12 16,10.3 14.5,9.3 16.3,9.3"
          fill="#D21034"
        />
      </svg>
    );
  }

  if (region === 'congo') {
    return (
      <svg viewBox="0 0 30 20" className={base} aria-label="Congo flag" role="img">
        <rect width="30" height="20" fill="#007FFF" />
        <polygon points="0,20 0,15.2 24.8,0 30,0 30,4.8 5.2,20" fill="#F7D618" />
        <polygon points="0,20 0,16.6 26.6,0 30,0 30,3.4 3.4,20" fill="#CE1021" />
        <polygon
          points="5.8,2.2 6.7,5 9.6,5 7.2,6.7 8.1,9.5 5.8,7.8 3.5,9.5 4.4,6.7 2,5 4.9,5"
          fill="#F7D618"
        />
      </svg>
    );
  }

  if (region === 'haiti') {
    return (
      <svg viewBox="0 0 30 20" className={base} aria-label="Haiti flag" role="img">
        <rect width="30" height="10" x="0" y="0" fill="#00209F" />
        <rect width="30" height="10" x="0" y="10" fill="#D21034" />
        <rect x="11.5" y="7" width="7" height="6" rx="0.6" fill="#F8FAFC" />
        <rect x="12.5" y="11" width="5" height="1.3" fill="#006A4E" />
        <line x1="15" y1="7.8" x2="15" y2="11.2" stroke="#854D0E" strokeWidth="0.9" />
        <circle cx="15" cy="8.2" r="1.2" fill="#059669" />
      </svg>
    );
  }

  // Riviera / Monaco
  return (
    <svg viewBox="0 0 30 20" className={base} aria-label="Riviera Monaco flag" role="img">
      <rect width="30" height="10" x="0" y="0" fill="#CE1126" />
      <rect width="30" height="10" x="0" y="10" fill="#F8FAFC" />
    </svg>
  );
}
