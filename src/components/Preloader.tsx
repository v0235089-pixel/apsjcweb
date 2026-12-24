import { memo, useEffect, useState } from 'react';
import { OFFICIAL_LOGO_URL, SCHOOL_INFO } from '../data/schoolData';

interface PreloaderProps {
  onComplete: () => void;
  reducedMotion: boolean;
}

export const Preloader = memo(function Preloader({ onComplete, reducedMotion }: PreloaderProps) {
  const [progress, setProgress] = useState(reducedMotion ? 100 : 0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      onComplete();
      return;
    }

    let rafId = 0;
    const duration = 1150;
    const start = performance.now();

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        window.setTimeout(() => {
          setLeaving(true);
          window.setTimeout(onComplete, 420);
        }, 140);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete, reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-gradient-to-br from-[#FFFFFF] via-[#EFF6FF] to-[#F5F3FF] transition-opacity duration-500 ${
        leaving ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
      aria-hidden={leaving}
    >
      <div className="flex flex-col items-center gap-5 px-6 text-center">
        <div className="relative rounded-full bg-white p-2 shadow-xl shadow-[#1D4ED8]/15 ring-2 ring-[#F97316]/30">
          <img
            src={OFFICIAL_LOGO_URL}
            alt="Aryan Public School & Junior College official logo"
            width={96}
            height={96}
            decoding="async"
            fetchPriority="high"
            className="h-24 w-24 rounded-full object-cover"
          />
        </div>

        <div className="space-y-1">
          <p className="font-display text-lg font-bold tracking-tight text-[#1E3A8A]">
            {SCHOOL_INFO.fullName}
          </p>
          <p className="text-xs font-medium tracking-[0.14em] text-[#521E4F] uppercase">
            {SCHOOL_INFO.motto}
          </p>
        </div>

        <div className="h-1.5 w-52 overflow-hidden rounded-full bg-[#1D4ED8]/12">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#1D4ED8] via-[#0EA5E9] to-[#F97316] transition-[width] duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="font-mono-num text-xs font-medium text-[#1D4ED8]">{progress}%</span>
      </div>
    </div>
  );
});
