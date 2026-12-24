import { memo } from 'react';
import type { FacilityItem } from '../data/schoolData';

const GRADIENT_MAP: Record<FacilityItem['accent'], string> = {
  royal: 'from-[#1D4ED8] via-[#2563EB] to-[#0EA5E9]',
  sky: 'from-[#0284C7] via-[#0EA5E9] to-[#38BDF8]',
  orange: 'from-[#EA580C] via-[#F97316] to-[#FBBF24]',
  yellow: 'from-[#CA8A04] via-[#EAB308] to-[#FDE047]',
  purple: 'from-[#521E4F] via-[#6D28D9] to-[#A855F7]',
  emerald: 'from-[#059669] via-[#10B981] to-[#38BDF8]',
};

/**
 * Colourful architectural visual plates crafted for each APSJC facility.
 * Zero broken external hotlinks and crisp geometric clarity.
 */
export const FacilityPlate = memo(function FacilityPlate({
  variant,
  accent,
}: {
  variant: FacilityItem['schematic'];
  accent: FacilityItem['accent'];
}) {
  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br ${GRADIENT_MAP[accent]}`}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 20% 20%, rgba(255,255,255,0.28) 0%, transparent 55%), radial-gradient(circle at 85% 85%, rgba(255,255,255,0.16) 0%, transparent 50%)',
        }}
      />

      {variant === 'smart' && (
        <svg viewBox="0 0 320 180" className="relative h-full w-full max-w-[260px]" fill="none" aria-hidden="true">
          <rect x="40" y="28" width="240" height="106" rx="10" fill="rgba(255,255,255,0.18)" stroke="rgba(255,255,255,0.85)" strokeWidth="2" />
          <path d="M78 96 L118 64 L162 86 L206 52 L242 78" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="118" cy="64" r="5" fill="#FACC15" />
          <circle cx="206" cy="52" r="5" fill="#FACC15" />
          <line x1="78" y1="152" x2="242" y2="152" stroke="rgba(255,255,255,0.75)" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )}

      {variant === 'science' && (
        <svg viewBox="0 0 260 200" className="relative h-full w-full max-w-[220px]" fill="none" aria-hidden="true">
          <ellipse cx="130" cy="100" rx="82" ry="30" stroke="rgba(255,255,255,0.85)" strokeWidth="2" transform="rotate(-28 130 100)" />
          <ellipse cx="130" cy="100" rx="82" ry="30" stroke="rgba(255,255,255,0.65)" strokeWidth="2" transform="rotate(28 130 100)" />
          <ellipse cx="130" cy="100" rx="82" ry="30" stroke="rgba(255,255,255,0.45)" strokeWidth="1.6" transform="rotate(90 130 100)" />
          <circle cx="130" cy="100" r="14" fill="#FACC15" />
          <circle cx="196" cy="68" r="6" fill="#FFFFFF" />
          <circle cx="66" cy="132" r="6" fill="#FFFFFF" />
        </svg>
      )}

      {variant === 'computer' && (
        <svg viewBox="0 0 260 180" className="relative h-full w-full max-w-[220px]" fill="none" aria-hidden="true">
          <rect x="64" y="34" width="132" height="90" rx="10" fill="rgba(255,255,255,0.18)" stroke="#FFFFFF" strokeWidth="2" />
          <rect x="92" y="54" width="76" height="50" rx="5" stroke="#FACC15" strokeWidth="2" />
          <circle cx="130" cy="79" r="9" fill="#FFFFFF" />
          <path d="M110 144 H150" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
          <line x1="130" y1="124" x2="130" y2="144" stroke="#FFFFFF" strokeWidth="2.5" />
        </svg>
      )}

      {variant === 'library' && (
        <svg viewBox="0 0 260 180" className="relative h-full w-full max-w-[220px]" fill="none" aria-hidden="true">
          <path d="M130 56 C106 42 74 42 52 54 V136 C74 124 106 124 130 138 C154 124 186 124 208 136 V54 C186 42 154 42 130 56 Z" fill="rgba(255,255,255,0.25)" stroke="#FFFFFF" strokeWidth="2.2" />
          <line x1="130" y1="56" x2="130" y2="138" stroke="#FFFFFF" strokeWidth="2.2" />
          <line x1="72" y1="78" x2="112" y2="78" stroke="rgba(255,255,255,0.78)" strokeWidth="2" strokeLinecap="round" />
          <line x1="72" y1="96" x2="112" y2="96" stroke="rgba(255,255,255,0.78)" strokeWidth="2" strokeLinecap="round" />
          <line x1="148" y1="78" x2="188" y2="78" stroke="rgba(255,255,255,0.78)" strokeWidth="2" strokeLinecap="round" />
          <line x1="148" y1="96" x2="188" y2="96" stroke="rgba(255,255,255,0.78)" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )}

      {variant === 'sports' && (
        <svg viewBox="0 0 280 180" className="relative h-full w-full max-w-[240px]" fill="none" aria-hidden="true">
          <rect x="34" y="28" width="212" height="124" rx="10" fill="rgba(255,255,255,0.16)" stroke="#FFFFFF" strokeWidth="2" />
          <line x1="140" y1="28" x2="140" y2="152" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="140" cy="90" r="28" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="140" cy="90" r="6" fill="#FACC15" />
          <rect x="34" y="60" width="32" height="60" stroke="rgba(255,255,255,0.78)" strokeWidth="2" />
          <rect x="214" y="60" width="32" height="60" stroke="rgba(255,255,255,0.78)" strokeWidth="2" />
        </svg>
      )}

      {variant === 'robotics' && (
        <svg viewBox="0 0 260 180" className="relative h-full w-full max-w-[220px]" fill="none" aria-hidden="true">
          <polygon points="130,28 188,62 188,122 130,154 72,122 72,62" fill="rgba(255,255,255,0.16)" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="130" cy="90" r="24" stroke="#FACC15" strokeWidth="2.5" />
          <circle cx="130" cy="90" r="8" fill="#FFFFFF" />
          <circle cx="130" cy="28" r="5" fill="#FACC15" />
          <circle cx="188" cy="122" r="5" fill="#FFFFFF" />
          <circle cx="72" cy="122" r="5" fill="#FFFFFF" />
        </svg>
      )}

      {variant === 'arts' && (
        <svg viewBox="0 0 260 180" className="relative h-full w-full max-w-[220px]" fill="none" aria-hidden="true">
          <circle cx="110" cy="90" r="46" fill="rgba(250,204,21,0.3)" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="152" cy="90" r="46" fill="rgba(56,189,248,0.28)" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="131" cy="64" r="32" fill="rgba(249,115,22,0.28)" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="131" cy="90" r="8" fill="#FFFFFF" />
        </svg>
      )}
    </div>
  );
});
