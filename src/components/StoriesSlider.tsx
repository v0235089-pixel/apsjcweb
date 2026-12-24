import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  MessageCircle,
  Pause,
  Play,
  Quote,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { memo, useEffect, useRef, useState } from 'react';
import {
  COMMUNITY_STORIES,
  VERIFIED_RATING_NOTE,
  type CommunityStory,
} from '../data/schoolData';
import { useInViewport } from '../hooks/useInViewport';

const GRADIENT_THEMES: Record<CommunityStory['accent'], string> = {
  royal: 'from-[#172554] via-[#1D4ED8] to-[#0EA5E9]',
  sky: 'from-[#0C4A6E] via-[#0284C7] to-[#38BDF8]',
  orange: 'from-[#7C2D12] via-[#EA580C] to-[#F97316]',
  purple: 'from-[#3B0764] via-[#521E4F] to-[#7C3AED]',
  gold: 'from-[#78350F] via-[#B45309] to-[#EAB308]',
};

export const StoriesSlider = memo(function StoriesSlider() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInViewport(sectionRef, '120px 0px');
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [pausedByHover, setPausedByHover] = useState(false);
  const [tabVisible, setTabVisible] = useState(
    () => (typeof document !== 'undefined' ? !document.hidden : true),
  );
  const touchStartX = useRef<number | null>(null);

  const count = COMMUNITY_STORIES.length;

  useEffect(() => {
    const onVisibility = () => setTabVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  useEffect(() => {
    if (!autoPlay || pausedByHover || !inView || !tabVisible) return;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, 6000);
    return () => window.clearInterval(id);
  }, [autoPlay, pausedByHover, inView, tabVisible, count]);

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + count) % count);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % count);

  const current = COMMUNITY_STORIES[activeIndex];

  return (
    <section
      ref={sectionRef}
      id="stories"
      className="relative overflow-hidden bg-gradient-to-b from-[#FFFFFF] via-[#F4F8FF] to-[#FFFBEB] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Header & Verified Rating Summary */}
        <div className="section-reveal flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[660px]">
            <p className="font-mono-num text-xs font-bold tracking-[0.18em] text-[#6D28D9] uppercase">
              Success Stories &amp; Community Voices
            </p>
            <h2
              className="mt-3 font-display text-[clamp(2.1rem,4vw,3.3rem)] font-extrabold leading-[1.08] tracking-[-0.025em] text-[#0F172A]"
              style={{ textWrap: 'balance' }}
            >
              Voices &amp; Verified Highlights.
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#475569]">
              Reflecting verified public review themes and APSJC&apos;s official programme focus —
              without invented quotes or unverified exam claims.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-4 rounded-2xl border border-[#1D4ED8]/12 bg-white px-5 py-3.5 shadow-sm">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#F59E0B] to-[#F97316] text-white shadow-sm">
              <Star className="h-5 w-5 fill-current" aria-hidden="true" />
            </div>
            <div>
              <p className="font-display text-lg font-extrabold leading-none text-[#0F172A]">
                {VERIFIED_RATING_NOTE.score}
              </p>
              <p className="mt-1 text-[11.5px] font-medium text-[#475569]">
                Listed on {VERIFIED_RATING_NOTE.platforms}
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Slider Viewport */}
        <div
          className="mt-12"
          onMouseEnter={() => setPausedByHover(true)}
          onMouseLeave={() => setPausedByHover(false)}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const delta = e.changedTouches[0].clientX - touchStartX.current;
            if (delta > 50) goPrev();
            if (delta < -50) goNext();
            touchStartX.current = null;
          }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') goPrev();
            if (e.key === 'ArrowRight') goNext();
          }}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="APSJC verified highlights and community stories"
        >
          <div
            className={`relative overflow-hidden rounded-[32px] bg-gradient-to-br ${GRADIENT_THEMES[current.accent]} p-7 text-white shadow-[0_28px_64px_-28px_rgba(29,78,216,0.38)] transition-all duration-500 sm:p-11 lg:p-14`}
          >
            <div className="pointer-events-none absolute -right-16 -top-16 h-60 w-60 rounded-full bg-white/12 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 -left-16 h-64 w-64 rounded-full bg-[#FACC15]/15 blur-3xl" />

            <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-white/20 px-3.5 py-1 text-[11px] font-bold tracking-[0.12em] uppercase backdrop-blur-sm">
                    {current.badge}
                  </span>
                  <span className="font-mono-num text-xs font-semibold text-white/80">
                    {String(activeIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl lg:text-[2.25rem]">
                  {current.title}
                </h3>

                <blockquote className="mt-5 flex items-start gap-3">
                  <Quote className="mt-1 h-6 w-6 shrink-0 text-[#FDE047]" aria-hidden="true" />
                  <p className="text-[15.5px] leading-[1.75] text-white/92 sm:text-[17px]">
                    {current.quote}
                  </p>
                </blockquote>

                <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/20 pt-5 text-xs sm:text-sm">
                  <span className="font-semibold text-[#FEF08A]">{current.attribution}</span>
                  <a
                    href={current.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-white underline underline-offset-4 transition-opacity hover:opacity-80"
                  >
                    {current.id === 'story-share' ? (
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>{current.sourceLabel}</span>
                  </a>
                </div>
              </div>

              <div className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-md lg:col-span-4">
                <p className="font-mono-num text-[11px] font-bold tracking-[0.14em] text-[#FDE047] uppercase">
                  Key Verified Points
                </p>
                <ul className="mt-4 space-y-3">
                  {current.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm font-medium text-white">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FDE047]"
                        aria-hidden="true"
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Controls row */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              {COMMUNITY_STORIES.map((story, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={story.id}
                    type="button"
                    aria-label={`View slide ${idx + 1}: ${story.title}`}
                    aria-current={active}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      active
                        ? 'w-9 bg-[#1D4ED8]'
                        : 'w-2.5 bg-slate-300 hover:bg-[#1D4ED8]/50'
                    }`}
                  />
                );
              })}
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setAutoPlay((v) => !v)}
                className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#1D4ED8]/15 bg-white px-4 text-xs font-semibold text-[#334155] transition-colors hover:border-[#1D4ED8]/40 hover:text-[#1D4ED8]"
                aria-label={autoPlay ? 'Pause slideshow' : 'Play slideshow'}
              >
                {autoPlay ? (
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>{autoPlay ? 'Pause' : 'Play'}</span>
              </button>

              <button
                type="button"
                onClick={goPrev}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#1D4ED8]/15 bg-white text-[#1E3A8A] shadow-sm transition-colors hover:bg-[#EFF6FF]"
                aria-label="Previous story"
              >
                <ChevronLeft className="h-4.5 w-4.5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={goNext}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#1D4ED8]/15 bg-white text-[#1E3A8A] shadow-sm transition-colors hover:bg-[#EFF6FF]"
                aria-label="Next story"
              >
                <ChevronRight className="h-4.5 w-4.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Verification Transparency Note */}
        <div className="mt-7 flex items-start gap-2.5 rounded-2xl border border-[#1D4ED8]/10 bg-white/80 px-5 py-3.5 text-xs leading-relaxed text-[#475569]">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" aria-hidden="true" />
          <p>{VERIFIED_RATING_NOTE.note}</p>
        </div>
      </div>
    </section>
  );
});
