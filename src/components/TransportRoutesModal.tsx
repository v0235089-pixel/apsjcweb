import { Bus, Clock, MapPin, MessageCircle, Navigation, X } from 'lucide-react';
import { memo, useEffect, useState } from 'react';
import {
  GOOGLE_MAPS_DIRECTIONS_URL,
  SCHOOL_INFO,
  TRANSPORT_ZONES,
} from '../data/schoolData';

interface TransportRoutesModalProps {
  open: boolean;
  onClose: () => void;
}

export const TransportRoutesModal = memo(function TransportRoutesModal({
  open,
  onClose,
}: TransportRoutesModalProps) {
  const [locality, setLocality] = useState('');

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const trimmed = locality.trim();
  const whatsappRouteUrl = `https://wa.me/919922238466?text=${encodeURIComponent(
    trimmed
      ? `Hello APSJC! I would like to check school bus transport route availability and pickup timings for my locality: ${trimmed}.`
      : 'Hello APSJC! Please share the official school bus transport routes, pickup points, and timings near Narhe, Pune.',
  )}`;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="transport-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-[680px] overflow-y-auto rounded-3xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header banner */}
        <div className="relative overflow-hidden bg-gradient-to-br from-[#0284C7] via-[#1D4ED8] to-[#521E4F] px-6 py-7 text-white sm:px-8">
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#0F172A] shadow-md transition-transform hover:scale-105"
            aria-label="Close transport routes"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>

          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/25">
              <Bus className="h-5.5 w-5.5 text-[#FDE047]" aria-hidden="true" />
            </div>
            <div>
              <p className="font-mono-num text-[11px] font-bold tracking-[0.16em] text-[#FDE047] uppercase">
                School Bus Transport
              </p>
              <h3
                id="transport-modal-title"
                className="font-display text-2xl font-bold leading-tight sm:text-[1.75rem]"
              >
                Transport Routes &amp; Pickup Zones
              </h3>
            </div>
          </div>

          <p className="mt-3 max-w-[520px] text-sm leading-relaxed text-white/85">
            Organized school bus services connect {SCHOOL_INFO.shortName} near Bhumkar Nagar Chowk
            with surrounding Narhe and nearby Pune localities.
          </p>
        </div>

        {/* Route zones */}
        <div className="space-y-5 p-6 sm:p-8">
          <div className="space-y-3">
            {TRANSPORT_ZONES.map((zone) => (
              <div
                key={zone.id}
                className="rounded-2xl border border-[#1D4ED8]/12 bg-[#F8FBFF] p-4 sm:p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-display text-sm font-bold text-[#1E3A8A] sm:text-base">
                    {zone.label}
                  </h4>
                  <span className="font-mono-num rounded-full bg-[#EFF6FF] px-3 py-0.5 text-[11px] font-bold text-[#0284C7]">
                    {zone.distance}
                  </span>
                </div>
                <p className="mt-1.5 flex items-start gap-2 text-sm text-[#334155]">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]" aria-hidden="true" />
                  <span>{zone.area}</span>
                </p>
                <p className="mt-1.5 flex items-center gap-2 text-xs text-[#64748B]">
                  <Clock className="h-3.5 w-3.5 shrink-0 text-[#6D28D9]" aria-hidden="true" />
                  <span>{zone.timingNote}</span>
                </p>
              </div>
            ))}
          </div>

          {/* Check your locality input */}
          <div className="rounded-2xl border border-[#0EA5E9]/25 bg-[#F0F9FF] p-4 sm:p-5">
            <label htmlFor="transport-locality" className="block text-xs font-bold text-[#0C4A6E]">
              Check pickup availability for your area
            </label>
            <div className="mt-2.5 flex flex-col gap-3 sm:flex-row">
              <input
                id="transport-locality"
                type="text"
                value={locality}
                onChange={(e) => setLocality(e.target.value)}
                placeholder="Enter your area or landmark (e.g., Narhe Gaon, Ambegaon)"
                className="flex-1 rounded-xl border border-[#0284C7]/20 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#0284C7] focus:outline-none"
              />
              <a
                href={whatsappRouteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl px-5 py-2.5 text-xs font-bold"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Check on WhatsApp</span>
              </a>
            </div>
            <p className="mt-2.5 text-[11px] leading-relaxed text-[#475569]">
              Exact bus numbers, stops, pickup timings, and seat availability are confirmed directly
              by the {SCHOOL_INFO.shortName} Transport &amp; Admissions Office ({SCHOOL_INFO.phonePrimary}).
            </p>
          </div>

          {/* Bottom actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
            <a
              href={GOOGLE_MAPS_DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1D4ED8] hover:underline"
            >
              <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Campus Location on Google Maps</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
});
