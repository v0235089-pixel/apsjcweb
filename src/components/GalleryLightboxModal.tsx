import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Maximize2,
  Minimize2,
  Play,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { OFFICIAL_LOGO_URL, type GalleryCardItem } from '../data/schoolData';

interface GalleryLightboxModalProps {
  items: GalleryCardItem[];
  activeIndex: number | null;
  onChangeIndex: (idx: number) => void;
  onClose: () => void;
}

function HighResGalleryArtwork({ item }: { item: GalleryCardItem }) {
  if (item.id === 'g-campus') {
    return (
      <svg
        viewBox="0 0 960 540"
        className="h-full w-full max-w-[920px]"
        fill="none"
        aria-hidden="true"
      >
        <rect x="110" y="130" width="740" height="310" rx="14" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.55)" strokeWidth="2" />
        {[185, 250, 315].map((y) => (
          <g key={y}>
            <rect x="160" y={y} width="640" height="36" rx="6" fill="rgba(255,255,255,0.16)" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />
            {[240, 360, 480, 600, 720].map((x) => (
              <line key={x} x1={x} y1={y} x2={x} y2={y + 36} stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
            ))}
          </g>
        ))}
        <rect x="410" y="368" width="140" height="72" rx="6" fill="#F97316" fillOpacity="0.85" stroke="#FFFFFF" strokeWidth="2" />
        <line x1="70" y1="440" x2="890" y2="440" stroke="rgba(255,255,255,0.7)" strokeWidth="3" strokeLinecap="round" />
        <circle cx="780" cy="86" r="34" fill="#FACC15" fillOpacity="0.85" />
      </svg>
    );
  }

  if (item.id === 'g-classrooms') {
    return (
      <svg
        viewBox="0 0 960 540"
        className="h-full w-full max-w-[920px]"
        fill="none"
        aria-hidden="true"
      >
        <rect x="160" y="88" width="640" height="270" rx="18" fill="rgba(255,255,255,0.14)" stroke="#FFFFFF" strokeWidth="2.5" />
        <path d="M250 280 L360 185 L470 245 L610 148 L720 218" stroke="#FDE047" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="360" cy="185" r="9" fill="#FFFFFF" />
        <circle cx="610" cy="148" r="9" fill="#FFFFFF" />
        {[210, 355, 500, 645].map((x) => (
          <rect key={x} x={x} y="400" width="105" height="32" rx="8" fill="rgba(255,255,255,0.22)" stroke="rgba(255,255,255,0.65)" strokeWidth="2" />
        ))}
      </svg>
    );
  }

  if (item.id === 'g-events' || item.id === 'g-celebrations') {
    return (
      <div className="flex flex-col items-center justify-center gap-6 text-center">
        <div className="flex h-28 w-28 items-center justify-center rounded-full border-2 border-white/60 bg-white/15 shadow-2xl">
          <Play className="ml-1.5 h-12 w-12 text-[#FDE047]" aria-hidden="true" />
        </div>
        <div className="space-y-2">
          <p className="font-mono-num text-xs font-bold tracking-[0.2em] text-[#FEF08A] uppercase">
            Official School Channel Highlight
          </p>
          <p className="font-display text-3xl font-extrabold text-white sm:text-4xl">
            {item.title}
          </p>
        </div>
      </div>
    );
  }

  if (item.id === 'g-sports') {
    return (
      <svg
        viewBox="0 0 960 540"
        className="h-full w-full max-w-[920px]"
        fill="none"
        aria-hidden="true"
      >
        <rect x="110" y="92" width="740" height="356" rx="22" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.72)" strokeWidth="3" />
        <line x1="480" y1="92" x2="480" y2="448" stroke="#FFFFFF" strokeWidth="3" />
        <circle cx="480" cy="270" r="82" stroke="#FDE047" strokeWidth="4" />
        <circle cx="480" cy="270" r="14" fill="#FFFFFF" />
        <rect x="110" y="182" width="96" height="176" stroke="rgba(255,255,255,0.6)" strokeWidth="2.5" />
        <rect x="754" y="182" width="96" height="176" stroke="rgba(255,255,255,0.6)" strokeWidth="2.5" />
      </svg>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center gap-6">
      <div className="rounded-full bg-white p-3 shadow-2xl ring-8 ring-white/20">
        <img
          src={OFFICIAL_LOGO_URL}
          alt="Official Aryan Public School & Junior College Logo"
          width={224}
          height={224}
          loading="lazy"
          decoding="async"
          className="h-44 w-44 rounded-full object-cover sm:h-56 sm:w-56"
        />
      </div>
      <p className="font-display text-2xl font-bold text-white sm:text-3xl">
        The Way Of Revolution
      </p>
    </div>
  );
}

export function GalleryLightboxModal({
  items,
  activeIndex,
  onChangeIndex,
  onClose,
}: GalleryLightboxModalProps) {
  const [zoomed, setZoomed] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const isOpen = activeIndex !== null && items.length > 0;
  const current = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    setZoomed(false);
  }, [activeIndex]);

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onChangeIndex((activeIndex - 1 + items.length) % items.length);
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, activeIndex, items.length, onChangeIndex, onClose]);

  if (!isOpen || !current || activeIndex === null) return null;

  const goPrev = () => onChangeIndex((activeIndex - 1 + items.length) % items.length);
  const goNext = () => onChangeIndex((activeIndex + 1) % items.length);

  return (
    <div
      className="fixed inset-0 z-[95] flex flex-col justify-between bg-slate-950/95 p-4 text-white backdrop-blur-md sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onClick={onClose}
    >
      {/* Top Bar */}
      <div
        className="mx-auto flex w-full max-w-[1360px] items-center justify-between gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3">
          <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold tracking-[0.14em] text-[#FDE047] uppercase">
            {current.category}
          </span>
          <span className="font-mono-num text-xs text-white/75">
            {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setZoomed((z) => !z)}
            className="inline-flex h-10 items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 text-xs font-semibold text-white transition-colors hover:bg-white/20"
            aria-label={zoomed ? 'Reset zoom' : 'Zoom image'}
          >
            {zoomed ? (
              <>
                <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Fit</span>
              </>
            ) : (
              <>
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Zoom</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/25"
            aria-label="Close lightbox"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Main High-Resolution Stage */}
      <div
        className="relative mx-auto my-4 flex w-full max-w-[1360px] flex-1 items-center justify-center overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchStartX.current;
          if (dx > 50) goPrev();
          if (dx < -50) goNext();
          touchStartX.current = null;
        }}
      >
        {items.length > 1 && (
          <button
            type="button"
            onClick={goPrev}
            className="absolute left-2 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-slate-900/75 text-white transition-colors hover:bg-white hover:text-[#0F172A] sm:left-4 sm:h-12 sm:w-12"
            aria-label="Previous gallery item"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
        )}

        <div
          className={`flex h-full max-h-[62vh] w-full max-w-[1060px] items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br ${current.gradient} p-8 shadow-2xl transition-transform duration-300 sm:p-12 ${
            zoomed ? 'scale-125 cursor-zoom-out' : 'scale-100 cursor-zoom-in'
          }`}
          onClick={() => setZoomed((z) => !z)}
        >
          <HighResGalleryArtwork item={current} />
        </div>

        {items.length > 1 && (
          <button
            type="button"
            onClick={goNext}
            className="absolute right-2 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-slate-900/75 text-white transition-colors hover:bg-white hover:text-[#0F172A] sm:right-4 sm:h-12 sm:w-12"
            aria-label="Next gallery item"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Caption & Thumbnail Strip */}
      <div
        className="mx-auto flex w-full max-w-[1360px] flex-col gap-4 border-t border-white/15 pt-4 lg:flex-row lg:items-center lg:justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="max-w-[680px]">
          <h3 id="lightbox-title" className="font-display text-lg font-bold text-white sm:text-xl">
            {current.title}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-300 sm:text-sm">
            {current.description}
          </p>
          <a
            href={current.archiveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-[#FDE047] hover:underline"
          >
            <span>{current.archiveLabel}</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Thumbnail Strip */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {items.map((item, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onChangeIndex(idx)}
                aria-label={`Select ${item.title}`}
                className={`flex h-12 w-20 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${item.gradient} text-[10px] font-bold text-white transition-all ${
                  active
                    ? 'ring-2 ring-[#FDE047] opacity-100'
                    : 'opacity-55 hover:opacity-90'
                }`}
              >
                <span className="truncate px-1.5">{item.category}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
