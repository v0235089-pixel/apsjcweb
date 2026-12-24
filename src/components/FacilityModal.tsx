import { ExternalLink, MessageCircle, X } from 'lucide-react';
import { useEffect } from 'react';
import { SCHOOL_INFO, WHATSAPP_URL, type FacilityItem } from '../data/schoolData';
import { FacilityPlate } from './FacilityPlate';

interface FacilityModalProps {
  facility: FacilityItem | null;
  onClose: () => void;
}

export function FacilityModal({ facility, onClose }: FacilityModalProps) {
  useEffect(() => {
    if (!facility) return;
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
  }, [facility, onClose]);

  if (!facility) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="facility-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-[660px] overflow-y-auto rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-52 w-full sm:h-60">
          <FacilityPlate variant={facility.schematic} accent={facility.accent} />
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#0F172A] shadow-md transition-transform hover:scale-105"
            aria-label="Close facility details"
          >
            <X className="h-4 w-4" />
          </button>
          <span className="absolute bottom-4 left-6 rounded-full bg-white/20 px-3 py-1 font-mono-num text-[11px] font-semibold tracking-[0.14em] text-white backdrop-blur-sm">
            {facility.index} · {facility.category.toUpperCase()}
          </span>
        </div>

        <div className="space-y-5 p-6 sm:p-8">
          <div>
            <h3
              id="facility-modal-title"
              className="font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl"
            >
              {facility.title}
            </h3>
            <p className="mt-2.5 text-[15px] leading-relaxed text-[#475569]">
              {facility.description}
            </p>
            {facility.availabilityNote && (
              <p className="mt-3 text-xs font-medium text-[#6D28D9]">
                {facility.availabilityNote}
              </p>
            )}
          </div>

          <div className="grid gap-2.5 border-t border-slate-100 pt-5 sm:grid-cols-2">
            {facility.details.map((detail) => (
              <div key={detail} className="flex items-start gap-2.5 text-sm text-[#1E293B]">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1D4ED8]" aria-hidden="true" />
                <span>{detail}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
            <a
              href={SCHOOL_INFO.references.ezyschoolingPhotos}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] hover:underline"
            >
              <span>View Verified Campus Photos</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Enquire on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
