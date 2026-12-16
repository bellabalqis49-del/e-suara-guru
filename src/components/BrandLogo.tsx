import React, { useId } from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showSlogan?: boolean;
  variant?: 'light' | 'dark';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  showSlogan = false,
  variant = 'dark',
}) => {
  const uid = useId().replace(/:/g, '');
  const gradId = `esuara-bg-grad-${uid}`;

  const iconDimensions =
    size === 'sm' ? 'w-9 h-9' : size === 'lg' ? 'w-14 h-14' : 'w-11 h-11';
  const titleSize =
    size === 'sm'
      ? 'text-base'
      : size === 'lg'
        ? 'text-2xl sm:text-3xl'
        : 'text-lg';
  const sloganSize = size === 'lg' ? 'text-sm' : 'text-xs';

  const titleColor = variant === 'light' ? 'text-white' : 'text-[#54218C]';
  const sloganColor =
    variant === 'light' ? 'text-purple-100' : 'text-slate-500';

  return (
    <div className="inline-flex items-center gap-3 select-none">
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconDimensions} shrink-0`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id={gradId}
            x1="6"
            y1="6"
            x2="58"
            y2="58"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#54218C" />
            <stop offset="100%" stopColor="#7B3FC6" />
          </linearGradient>
        </defs>

        {/* Rounded badge frame */}
        <rect
          x="2"
          y="2"
          width="60"
          height="60"
          rx="16"
          fill={`url(#${gradId})`}
          stroke={variant === 'light' ? 'rgba(255,255,255,0.35)' : 'none'}
          strokeWidth={variant === 'light' ? '2' : '0'}
        />

        {/* Graduation cap crown at top */}
        <path
          d="M32 10L48 16.5L32 23L16 16.5L32 10Z"
          fill="#FFFFFF"
          fillOpacity="0.95"
        />
        <path
          d="M45 18V24.5"
          stroke="#EDE3FA"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="45" cy="25.5" r="1.5" fill="#EDE3FA" />

        {/* Sound waves left & right */}
        <path
          d="M17.5 29.5C15.5 32.5 15.5 36.5 17.5 39.5"
          stroke="#EDE3FA"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M13 26.5C10 31.2 10 37.8 13 42.5"
          stroke="#EDE3FA"
          strokeOpacity="0.65"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M46.5 29.5C48.5 32.5 48.5 36.5 46.5 39.5"
          stroke="#EDE3FA"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M51 26.5C54 31.2 54 37.8 51 42.5"
          stroke="#EDE3FA"
          strokeOpacity="0.65"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {/* Central Microphone capsule */}
        <rect x="27" y="25" width="10" height="15" rx="5" fill="#FFFFFF" />
        <path
          d="M23.5 34.5C23.5 39.1944 27.3056 43 32 43C36.6944 43 40.5 39.1944 40.5 34.5"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M32 43V47"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
        />

        {/* Open Book pages at base */}
        <path
          d="M19 52.5C23 49.5 28 49.5 32 52C36 49.5 41 49.5 45 52.5"
          stroke="#EDE3FA"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <div className="min-w-0">
        <div
          className={`font-display font-extrabold tracking-tight leading-tight whitespace-nowrap ${titleSize} ${titleColor}`}
        >
          e-SUARA GURU
        </div>
        {showSlogan && (
          <p className={`mt-0.5 leading-snug ${sloganSize} ${sloganColor}`}>
            Suara Guru, Refleksi Bermakna.
          </p>
        )}
      </div>
    </div>
  );
};
