import { memo, useState } from 'react';
import { ArtworkTheme } from '../types/media';

interface ArtworkCoverProps {
  src?: string;
  alt: string;
  theme: ArtworkTheme;
  titleAr: string;
  titleRomaji: string;
  className?: string;
  aspect?: 'poster' | 'banner';
  priority?: boolean;
}

const THEME_PALETTES: Record<
  ArtworkTheme,
  { bg1: string; bg2: string; accent: string; accent2: string; motif: 'blade' | 'eclipse' | 'mask' | 'gears' | 'shrine' }
> = {
  crimson_blade: { bg1: '#150B10', bg2: '#07080C', accent: '#E11D48', accent2: '#F59E0B', motif: 'blade' },
  abyss_citadel: { bg1: '#12131E', bg2: '#07080C', accent: '#F59E0B', accent2: '#9CA3AF', motif: 'shrine' },
  noir_rain: { bg1: '#131015', bg2: '#07080C', accent: '#E11D48', accent2: '#CBD5E1', motif: 'shrine' },
  silent_shrine: { bg1: '#10151D', bg2: '#07080C', accent: '#F59E0B', accent2: '#E2E8F0', motif: 'shrine' },
  astral_waltz: { bg1: '#141118', bg2: '#07080C', accent: '#F59E0B', accent2: '#94A3B8', motif: 'gears' },
  iron_lotus: { bg1: '#190D10', bg2: '#07080C', accent: '#FF2E54', accent2: '#F59E0B', motif: 'blade' },
  silver_blade: { bg1: '#12151C', bg2: '#07080C', accent: '#E2E8F0', accent2: '#E11D48', motif: 'blade' },
  eclipse_archive: { bg1: '#12101B', bg2: '#07080C', accent: '#E11D48', accent2: '#F59E0B', motif: 'eclipse' },
  porcelain_mask: { bg1: '#17151A', bg2: '#07080C', accent: '#F4F4F6', accent2: '#E11D48', motif: 'mask' },
  sakura_clockwork: { bg1: '#181216', bg2: '#07080C', accent: '#F59E0B', accent2: '#E11D48', motif: 'gears' },
};

export const ArtworkCover = memo(function ArtworkCover({
  src,
  alt,
  theme,
  titleAr,
  titleRomaji,
  className = '',
  aspect = 'poster',
  priority = false,
}: ArtworkCoverProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);

  const palette = THEME_PALETTES[theme];
  const shouldShowImg = Boolean(src) && !imgFailed;

  return (
    <div
      className={`relative overflow-hidden bg-[#0F111A] select-none ${
        aspect === 'poster' ? 'aspect-[2/3]' : 'aspect-video'
      } ${className}`}
    >
      {/* Lightweight Shimmer Placeholder while external/local image decodes */}
      {shouldShowImg && !imgLoaded && (
        <div className="absolute inset-0 skeleton-shimmer z-0" aria-hidden="true" />
      )}

      {/* Museum-Grade Editorial SVG Illustration (secondary items + zero-broken-image fallback) */}
      <svg
        viewBox={aspect === 'poster' ? '0 0 300 450' : '0 0 640 360'}
        className="absolute inset-0 w-full h-full object-cover"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`bg-${theme}-${aspect}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={palette.bg1} />
            <stop offset="100%" stopColor={palette.bg2} />
          </linearGradient>
          <radialGradient id={`glow-${theme}-${aspect}`} cx="50%" cy="38%" r="55%">
            <stop offset="0%" stopColor={palette.accent} stopOpacity="0.28" />
            <stop offset="60%" stopColor={palette.accent2} stopOpacity="0.08" />
            <stop offset="100%" stopColor="#07080C" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="100%" height="100%" fill={`url(#bg-${theme}-${aspect})`} />
        <rect width="100%" height="100%" fill={`url(#glow-${theme}-${aspect})`} />

        <rect
          x="14"
          y="14"
          width={aspect === 'poster' ? '272' : '612'}
          height={aspect === 'poster' ? '422' : '332'}
          fill="none"
          stroke="rgba(255,255,255,0.07)"
          strokeWidth="1"
        />

        {palette.motif === 'blade' && (
          <g transform={aspect === 'poster' ? 'translate(150, 195)' : 'translate(320, 165)'}>
            <circle cx="0" cy="0" r="82" fill="none" stroke={palette.accent} strokeOpacity="0.35" strokeWidth="1.2" />
            <circle cx="0" cy="0" r="58" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="0.8" strokeDasharray="4 6" />
            <path d="M -8 105 L 4 -105 L 14 -88 L 4 105 Z" fill={palette.accent2} fillOpacity="0.85" />
            <path d="M -32 52 L 32 52" stroke={palette.accent} strokeWidth="3" strokeLinecap="round" />
            <circle cx="-48" cy="-42" r="4" fill={palette.accent} fillOpacity="0.7" />
            <circle cx="52" cy="24" r="3" fill={palette.accent2} fillOpacity="0.7" />
          </g>
        )}

        {palette.motif === 'eclipse' && (
          <g transform={aspect === 'poster' ? 'translate(150, 190)' : 'translate(320, 165)'}>
            <circle cx="0" cy="0" r="70" fill={palette.accent} fillOpacity="0.22" />
            <circle cx="10" cy="-6" r="64" fill="#07080C" />
            <circle cx="0" cy="0" r="98" fill="none" stroke={palette.accent2} strokeOpacity="0.32" strokeWidth="1" />
            <line x1="-115" y1="0" x2="115" y2="0" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
            <line x1="0" y1="-115" x2="0" y2="115" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
          </g>
        )}

        {palette.motif === 'mask' && (
          <g transform={aspect === 'poster' ? 'translate(150, 192)' : 'translate(320, 165)'}>
            <path
              d="M 0 -75 C 48 -75 62 -25 54 32 C 46 72 22 92 0 96 C -22 92 -46 72 -54 32 C -62 -25 -48 -75 0 -75 Z"
              fill="rgba(244,244,246,0.09)"
              stroke={palette.accent}
              strokeOpacity="0.55"
              strokeWidth="1.5"
            />
            <path d="M -32 -14 Q -18 -24 -6 -12" fill="none" stroke={palette.accent2} strokeWidth="2.5" strokeLinecap="round" />
            <path d="M 6 -12 Q 18 -24 32 -14" fill="none" stroke={palette.accent2} strokeWidth="2.5" strokeLinecap="round" />
            <path d="M -18 42 Q 0 54 18 42" fill="none" stroke={palette.accent2} strokeWidth="2" strokeLinecap="round" />
            <line x1="0" y1="-75" x2="0" y2="96" stroke="rgba(255,255,255,0.1)" strokeDasharray="3 4" />
          </g>
        )}

        {palette.motif === 'gears' && (
          <g transform={aspect === 'poster' ? 'translate(150, 195)' : 'translate(320, 165)'}>
            <circle cx="0" cy="0" r="76" fill="none" stroke={palette.accent} strokeOpacity="0.45" strokeWidth="2" strokeDasharray="10 8" />
            <circle cx="0" cy="0" r="54" fill="none" stroke={palette.accent2} strokeOpacity="0.4" strokeWidth="1.5" />
            <circle cx="0" cy="0" r="22" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" />
            <path d="M 0 -86 L 0 86 M -86 0 L 86 0" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
            <circle cx="46" cy="-46" r="24" fill="none" stroke={palette.accent2} strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="5 5" />
          </g>
        )}

        {palette.motif === 'shrine' && (
          <g transform={aspect === 'poster' ? 'translate(150, 205)' : 'translate(320, 170)'}>
            <path d="M -82 -52 Q 0 -64 82 -52" fill="none" stroke={palette.accent} strokeWidth="5" strokeLinecap="round" />
            <line x1="-64" y1="-34" x2="64" y2="-34" stroke="rgba(255,255,255,0.35)" strokeWidth="3" />
            <line x1="-44" y1="-52" x2="-44" y2="74" stroke="rgba(255,255,255,0.45)" strokeWidth="4" />
            <line x1="44" y1="-52" x2="44" y2="74" stroke="rgba(255,255,255,0.45)" strokeWidth="4" />
            <circle cx="0" cy="-84" r="22" fill={palette.accent2} fillOpacity="0.22" />
          </g>
        )}
      </svg>

      {!shouldShowImg && (
        <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#07080C] via-[#07080C]/85 to-transparent flex flex-col justify-end">
          <span className="text-[11px] font-medium tracking-wide text-[#A1A6B8] line-clamp-1">
            {titleRomaji}
          </span>
          <span className="text-sm font-bold text-white leading-snug line-clamp-2 mt-0.5">
            {titleAr}
          </span>
        </div>
      )}

      {shouldShowImg && (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setImgLoaded(true)}
          onError={() => setImgFailed(true)}
          className={`relative z-10 w-full h-full object-cover transition-opacity duration-300 ease-out ${
            imgLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
});
