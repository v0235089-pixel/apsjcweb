import { MessageCircle } from 'lucide-react';
import { memo } from 'react';
import { WHATSAPP_URL } from '../data/schoolData';

export const FloatingWhatsApp = memo(function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Enquire about APSJC admissions on WhatsApp"
      className="btn-whatsapp fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full px-4 py-3 text-sm font-semibold sm:bottom-6 sm:right-6 sm:px-5 sm:py-3.5"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline">Enquire on WhatsApp</span>
    </a>
  );
});
