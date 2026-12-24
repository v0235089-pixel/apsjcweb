import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  ArrowUpRight,
  Bell,
  BookOpen,
  Bus,
  Calculator,
  CalendarClock,
  Cpu,
  ExternalLink,
  FlaskConical,
  GraduationCap,
  Mail,
  MapPin,
  MessageCircle,
  Monitor,
  Orbit,
  Phone,
  Play,
  Quote,
  Rocket,
  ShieldCheck,
  Sparkles,
  Trophy,
  UserRound,
} from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AdmissionModal } from './components/AdmissionModal';
import { AmbientExperienceCanvas } from './components/AmbientExperienceCanvas';
import { ContactSection } from './components/ContactSection';
import { FacilityModal } from './components/FacilityModal';
import { FacilityPlate } from './components/FacilityPlate';
import { FaqSection } from './components/FaqSection';
import { FeeCalculator } from './components/FeeCalculator';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { GalleryLightboxModal } from './components/GalleryLightboxModal';
import { LogoMedallion3D, type HeroStageMode } from './components/LogoMedallion3D';
import { Navbar } from './components/Navbar';
import { Preloader } from './components/Preloader';
import { StoriesSlider } from './components/StoriesSlider';
import { TransportRoutesModal } from './components/TransportRoutesModal';
import { VirtualTour3D } from './components/VirtualTour3D';
import {
  ABOUT_TABS,
  ACADEMIC_PROGRAMS,
  ADMISSION_STEPS,
  FACILITIES,
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  INNOVATION_ITEMS,
  OFFICIAL_LOGO_URL,
  PARENT_ANNOUNCEMENTS,
  PRINCIPALS_DESK,
  SCHOOL_INFO,
  STUDENT_LIFE_ITEMS,
  WHATSAPP_URL,
  type AboutTabItem,
  type FacilityItem,
  type GalleryCategory,
} from './data/schoolData';

gsap.registerPlugin(ScrollTrigger);

const ACCENT_MAP = {
  royal: {
    bar: 'from-[#1D4ED8] to-[#0EA5E9]',
    iconBg: 'bg-gradient-to-br from-[#1D4ED8] to-[#2563EB]',
    text: 'text-[#1D4ED8]',
    dot: 'bg-[#1D4ED8]',
    ring: 'hover:border-[#1D4ED8]/40',
  },
  sky: {
    bar: 'from-[#0284C7] to-[#38BDF8]',
    iconBg: 'bg-gradient-to-br from-[#0284C7] to-[#38BDF8]',
    text: 'text-[#0284C7]',
    dot: 'bg-[#0EA5E9]',
    ring: 'hover:border-[#0EA5E9]/45',
  },
  orange: {
    bar: 'from-[#EA580C] to-[#F97316]',
    iconBg: 'bg-gradient-to-br from-[#EA580C] to-[#F97316]',
    text: 'text-[#EA580C]',
    dot: 'bg-[#F97316]',
    ring: 'hover:border-[#F97316]/45',
  },
  gold: {
    bar: 'from-[#B45309] to-[#FACC15]',
    iconBg: 'bg-gradient-to-br from-[#D97706] to-[#FACC15]',
    text: 'text-[#B45309]',
    dot: 'bg-[#D97706]',
    ring: 'hover:border-[#D97706]/45',
  },
  purple: {
    bar: 'from-[#521E4F] to-[#7C3AED]',
    iconBg: 'bg-gradient-to-br from-[#521E4F] to-[#7C3AED]',
    text: 'text-[#6D28D9]',
    dot: 'bg-[#7C3AED]',
    ring: 'hover:border-[#7C3AED]/45',
  },
};

function InnovationIcon({ id }: { id: string }) {
  switch (id) {
    case 'smart-class':
      return <Monitor className="h-5 w-5 text-white" aria-hidden="true" />;
    case 'ai-computer':
      return <Cpu className="h-5 w-5 text-white" aria-hidden="true" />;
    case 'robotics':
      return <Rocket className="h-5 w-5 text-white" aria-hidden="true" />;
    case 'space-science':
      return <Orbit className="h-5 w-5 text-white" aria-hidden="true" />;
    case 'experiments':
      return <FlaskConical className="h-5 w-5 text-white" aria-hidden="true" />;
    default:
      return <Calculator className="h-5 w-5 text-white" aria-hidden="true" />;
  }
}

function AcademicIcon({ id }: { id: string }) {
  switch (id) {
    case 'pre-primary':
      return <Sparkles className="h-5 w-5 text-white" aria-hidden="true" />;
    case 'primary':
      return <BookOpen className="h-5 w-5 text-white" aria-hidden="true" />;
    case 'secondary':
      return <FlaskConical className="h-5 w-5 text-white" aria-hidden="true" />;
    case 'junior-college':
      return <GraduationCap className="h-5 w-5 text-white" aria-hidden="true" />;
    case 'methodology':
      return <Monitor className="h-5 w-5 text-white" aria-hidden="true" />;
    default:
      return <Trophy className="h-5 w-5 text-white" aria-hidden="true" />;
  }
}

export default function App() {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [heroMode, setHeroMode] = useState<HeroStageMode>('logo');
  const [activeAboutId, setActiveAboutId] = useState<AboutTabItem['id']>('school');
  const [galleryFilter, setGalleryFilter] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [selectedFacility, setSelectedFacility] = useState<FacilityItem | null>(null);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryGrade, setEnquiryGrade] = useState<string | undefined>(undefined);
  const [transportOpen, setTransportOpen] = useState(false);

  const pageRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef(0);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const max = Math.max(1, window.innerHeight * 1.15);
        scrollProgressRef.current = Math.min(1, window.scrollY / max);
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [reducedMotion]);

  useEffect(() => {
    if (!loaded || reducedMotion) return;
    ScrollTrigger.config({ ignoreMobileResize: true });
    const ctx = gsap.context(() => {
      gsap.from('.hero-anim', {
        y: 26,
        opacity: 0,
        duration: 0.78,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.utils.toArray<HTMLElement>('.section-reveal').forEach((el) => {
        gsap.from(el, {
          y: 22,
          opacity: 0,
          duration: 0.68,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>('.card-stagger').forEach((group) => {
        const items = group.querySelectorAll('.card-item');
        if (!items.length) return;
        gsap.from(items, {
          y: 18,
          opacity: 0,
          duration: 0.6,
          stagger: 0.05,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: group, start: 'top 88%', once: true },
        });
      });
    }, pageRef);

    return () => ctx.revert();
  }, [loaded, reducedMotion]);

  const activeAbout = ABOUT_TABS.find((t) => t.id === activeAboutId) || ABOUT_TABS[0];
  const filteredGallery =
    galleryFilter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === galleryFilter);

  const openEnquiry = useCallback((grade?: string) => {
    setEnquiryGrade(grade);
    setEnquiryOpen(true);
  }, []);

  return (
    <div ref={pageRef} className="min-h-screen bg-[#F6FAFF] text-[#0F172A]">
      {!loaded && (
        <Preloader reducedMotion={reducedMotion} onComplete={() => setLoaded(true)} />
      )}

      <Navbar />

      <main>
        {/* ================================================================ */}
        {/* 1. HOME — Cinematic Hero with 3D Official APSJC Logo             */}
        {/* ================================================================ */}
        <section
          id="home"
          className="hero-mesh-bg relative flex min-h-screen items-center overflow-hidden pt-[74px]"
        >
          <div className="dot-matrix-light pointer-events-none absolute inset-0 opacity-45" />
          <div className="parallax-orb pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-[#38BDF8]/25 blur-3xl" />
          <div className="parallax-orb pointer-events-none absolute -right-24 bottom-12 h-80 w-80 rounded-full bg-[#F97316]/20 blur-3xl" />

          <div className="relative z-10 mx-auto grid w-full max-w-[1400px] items-center gap-8 px-5 py-12 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-12 lg:py-14">
            <div className="lg:col-span-6">
              <p className="hero-anim font-mono-num text-[11.5px] font-bold tracking-[0.16em] text-[#521E4F] uppercase">
                {SCHOOL_INFO.fullName} · {SCHOOL_INFO.locationShort}
              </p>

              <h1
                className="hero-anim mt-5 font-display text-[clamp(2.75rem,5.6vw,4.9rem)] font-extrabold leading-[1.03] tracking-[-0.03em] text-[#0F172A]"
                style={{ textWrap: 'balance' }}
              >
                Discover. Learn.{' '}
                <span className="text-brand-gradient">Imagine. Achieve.</span>
              </h1>

              <p className="hero-anim mt-5 max-w-[520px] text-[16px] leading-[1.72] text-[#334155]">
                An inspiring international-standard learning environment in Narhe, Pune — from
                Pre-Primary through Junior College — guided by our official motto,{' '}
                <span className="font-semibold text-[#521E4F]">&ldquo;{SCHOOL_INFO.motto}.&rdquo;</span>
              </p>

              <div className="hero-anim mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => openEnquiry()}
                  className="btn-royal inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-7 py-3.5 text-sm font-bold"
                >
                  <span>Admission Enquiry</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-7 py-3.5 text-sm font-bold"
                >
                  <MessageCircle className="h-4.5 w-4.5" aria-hidden="true" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>

              <div className="hero-anim mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#1D4ED8]/12 pt-5 text-xs font-medium text-[#475569]">
                <span>Nursery – Junior College</span>
                <span aria-hidden="true" className="text-[#D97706]">•</span>
                <span>Science · Commerce · Arts</span>
                <span aria-hidden="true" className="text-[#0EA5E9]">•</span>
                <span>{SCHOOL_INFO.timings}</span>
              </div>
            </div>

            <div className="hero-anim relative flex flex-col lg:col-span-6">
              <div className="relative h-[370px] w-full sm:h-[460px] lg:h-[540px]">
                <LogoMedallion3D
                  mode={heroMode}
                  reducedMotion={reducedMotion}
                  scrollProgressRef={scrollProgressRef}
                />
              </div>

              <div className="mt-2 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#1D4ED8]/12 bg-white/90 px-4 py-2.5 shadow-sm">
                <span className="text-[11.5px] font-medium text-[#475569]">
                  {heroMode === 'logo'
                    ? 'Interactive 3D Official APSJC Seal · Tilt to inspect'
                    : 'Interactive 3D Campus Building Representation'}
                </span>
                <div className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#EFF6FF] p-1">
                  <button
                    type="button"
                    onClick={() => setHeroMode('logo')}
                    className={`whitespace-nowrap rounded-full px-3.5 py-1 text-[11.5px] font-semibold transition-all ${
                      heroMode === 'logo'
                        ? 'bg-[#1D4ED8] text-white shadow-sm'
                        : 'text-[#334155] hover:text-[#1D4ED8]'
                    }`}
                  >
                    Official 3D Logo
                  </button>
                  <button
                    type="button"
                    onClick={() => setHeroMode('campus')}
                    className={`whitespace-nowrap rounded-full px-3.5 py-1 text-[11.5px] font-semibold transition-all ${
                      heroMode === 'campus'
                        ? 'bg-[#F97316] text-white shadow-sm'
                        : 'text-[#334155] hover:text-[#F97316]'
                    }`}
                  >
                    3D Campus
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* 2. ABOUT APSJC — Welcome to APSJC (Interactive Category Tabs)    */}
        {/* ================================================================ */}
        <section id="about" className="relative bg-white py-20 sm:py-28">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
            <div className="section-reveal flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <p className="font-mono-num text-xs font-bold tracking-[0.18em] text-[#F97316] uppercase">
                  01 · Welcome to APSJC
                </p>
                <h2 className="mt-3 font-display text-[clamp(2.1rem,4vw,3.4rem)] font-extrabold leading-[1.06] tracking-[-0.025em] text-[#0F172A]">
                  More Than a School. A Place to Grow.
                </h2>
              </div>

              <div className="flex flex-wrap gap-1.5 rounded-full border border-[#1D4ED8]/12 bg-[#F8FBFF] p-1.5">
                {ABOUT_TABS.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveAboutId(tab.id)}
                    className={`whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                      activeAboutId === tab.id
                        ? 'bg-[#1D4ED8] text-white shadow-sm'
                        : 'text-[#475569] hover:text-[#1D4ED8]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-12">
              {/* Official Seal Feature Card */}
              <div className="section-reveal lg:col-span-5">
                <div className="flex h-full flex-col items-center justify-center rounded-3xl bg-gradient-to-br from-[#521E4F] via-[#1E3A8A] to-[#0EA5E9] p-8 text-center text-white shadow-xl sm:p-10">
                  <div className="rounded-full bg-white p-2 shadow-xl ring-4 ring-[#FACC15]/45">
                    <img
                      src={OFFICIAL_LOGO_URL}
                      alt="Official seal of Aryan Public School & Junior College"
                      width={160}
                      height={160}
                      loading="lazy"
                      decoding="async"
                      className="h-36 w-36 rounded-full object-cover sm:h-40 sm:w-40"
                    />
                  </div>
                  <p className="mt-6 font-mono-num text-[11px] font-semibold tracking-[0.2em] text-[#FDE047] uppercase">
                    Official Identity
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold">
                    {SCHOOL_INFO.motto}
                  </h3>
                  <p className="mt-2 max-w-[290px] text-sm leading-relaxed text-white/85">
                    Narhe, Pune · Co-Educational School &amp; Junior College
                  </p>
                </div>
              </div>

              {/* Active About Tab Content */}
              <div className="section-reveal flex flex-col justify-between rounded-3xl border border-[#1D4ED8]/10 bg-[#F8FBFF] p-8 sm:p-10 lg:col-span-7">
                <div>
                  <span className="font-mono-num text-xs font-bold tracking-[0.14em] text-[#D97706] uppercase">
                    {activeAbout.label}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-bold leading-snug text-[#0F172A] sm:text-3xl">
                    {activeAbout.heading}
                  </h3>
                  <div className="mt-4 space-y-3 text-[15.5px] leading-[1.72] text-[#475569]">
                    {activeAbout.body.map((para) => (
                      <p key={para}>{para}</p>
                    ))}
                  </div>

                  <div className="mt-7 grid gap-3 sm:grid-cols-2">
                    {activeAbout.points.map((pt) => (
                      <div
                        key={pt}
                        className="flex items-start gap-2.5 rounded-xl bg-white px-4 py-3 text-sm font-medium text-[#1E293B] shadow-sm"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1D4ED8]" aria-hidden="true" />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200/80 pt-5 text-xs text-slate-500">
                  <span>Official school messages are published through verified office channels.</span>
                  <a
                    href={SCHOOL_INFO.references.officialProfile}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1.5 font-bold text-[#1D4ED8] hover:underline"
                  >
                    <span>Official Profile</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Dedicated Principal's Desk Welcome Note Card */}
            <div className="section-reveal mt-8 overflow-hidden rounded-3xl border border-[#1D4ED8]/12 bg-gradient-to-br from-[#FFFFFF] via-[#F8FBFF] to-[#FFF7ED] p-7 shadow-[0_18px_46px_-26px_rgba(29,78,216,0.22)] sm:p-10">
              <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
                {/* Portrait Placeholder */}
                <div className="flex flex-col items-center lg:col-span-4">
                  <div className="relative flex aspect-[4/5] w-full max-w-[260px] flex-col items-center justify-center overflow-hidden rounded-3xl border-2 border-[#FACC15]/60 bg-gradient-to-br from-[#1E3A8A] via-[#521E4F] to-[#1D4ED8] p-6 text-center text-white shadow-xl">
                    <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#38BDF8]/25 blur-2xl" />
                    <div className="pointer-events-none absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-[#F97316]/25 blur-2xl" />
                    <div className="relative flex h-24 w-24 items-center justify-center rounded-full border-2 border-dashed border-[#FDE047]/80 bg-white/12 shadow-inner">
                      <UserRound className="h-12 w-12 text-[#FEF08A]" strokeWidth={1.6} aria-hidden="true" />
                    </div>
                    <p className="relative mt-5 font-mono-num text-[11px] font-bold tracking-[0.18em] text-[#FDE047] uppercase">
                      {PRINCIPALS_DESK.placeholderLabel}
                    </p>
                    <p className="relative mt-1.5 max-w-[190px] text-xs leading-relaxed text-white/80">
                      {PRINCIPALS_DESK.placeholderHint}
                    </p>
                  </div>
                </div>

                {/* Message from Head of Institution */}
                <div className="flex flex-col justify-between lg:col-span-8">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <p className="font-mono-num text-xs font-bold tracking-[0.18em] text-[#F97316] uppercase">
                        {PRINCIPALS_DESK.eyebrow}
                      </p>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF6FF] px-3 py-1 text-[11px] font-semibold text-[#1D4ED8]">
                        <Quote className="h-3 w-3" aria-hidden="true" />
                        <span>Welcome Note</span>
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-extrabold leading-snug tracking-tight text-[#0F172A] sm:text-3xl">
                      {PRINCIPALS_DESK.heading}
                    </h3>

                    <div className="mt-4 space-y-3.5 text-[15.5px] leading-[1.76] text-[#475569]">
                      {PRINCIPALS_DESK.paragraphs.map((para) => (
                        <p key={para}>{para}</p>
                      ))}
                    </div>

                    <div className="mt-6 border-l-4 border-[#F97316] pl-4">
                      <p className="font-display text-base font-bold text-[#1E3A8A]">
                        {PRINCIPALS_DESK.signOffTitle}
                      </p>
                      <p className="text-xs font-medium text-[#64748B]">
                        {PRINCIPALS_DESK.signOffSubtitle}
                      </p>
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#1D4ED8]/10 pt-5">
                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setTransportOpen(true)}
                        className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-r from-[#0284C7] to-[#1D4ED8] px-5 py-2.5 text-xs font-bold text-white shadow-[0_10px_24px_-10px_rgba(2,132,199,0.55)] transition-transform duration-150 hover:-translate-y-0.5 hover:brightness-105"
                      >
                        <Bus className="h-4 w-4 text-[#FDE047]" aria-hidden="true" />
                        <span>Transport Routes</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => openEnquiry()}
                        className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#1D4ED8]/20 bg-white px-5 py-2.5 text-xs font-bold text-[#1D4ED8] transition-colors hover:bg-[#EFF6FF]"
                      >
                        <span>Admission Enquiry</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    <span className="text-[11.5px] text-slate-500">
                      {PRINCIPALS_DESK.locationNote}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* 3. ACADEMICS — Explore Our Academic World                        */}
        {/* ================================================================ */}
        <section
          id="academics"
          className="bg-gradient-to-b from-[#EFF6FF] via-[#FFFFFF] to-[#F8FBFF] py-20 sm:py-28"
        >
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
            <div className="section-reveal mx-auto max-w-[740px] text-center">
              <p className="font-mono-num text-xs font-bold tracking-[0.18em] text-[#1D4ED8] uppercase">
                02 · Explore Our Academic World
              </p>
              <h2 className="mt-3 font-display text-[clamp(2.1rem,4vw,3.4rem)] font-extrabold leading-[1.06] tracking-[-0.025em] text-[#0F172A]">
                Learning for a Brighter Tomorrow.
              </h2>
              <p className="mt-4 text-[15.5px] leading-relaxed text-[#475569]">
                From early phonics to Junior College streams, structured programmes built for deep
                understanding and steady growth.
              </p>
            </div>

            <div className="card-stagger mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {ACADEMIC_PROGRAMS.map((program) => {
                const st = ACCENT_MAP[program.accent];
                return (
                  <article
                    key={program.id}
                    className={`card-item group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-7 shadow-[0_14px_34px_-22px_rgba(15,23,42,0.2)] transition-all duration-300 hover:-translate-y-1.5 ${st.ring}`}
                  >
                    <div className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${st.bar}`} />

                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div className={`flex h-12 w-12 items-center justify-center rounded-2xl shadow-md transition-transform group-hover:scale-105 ${st.iconBg}`}>
                          <AcademicIcon id={program.id} />
                        </div>
                        <span className={`font-mono-num text-xs font-bold ${st.text}`}>
                          {program.index} · {program.range}
                        </span>
                      </div>

                      <h3 className="mt-5 font-display text-xl font-bold text-[#0F172A]">
                        {program.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                        {program.summary}
                      </p>

                      <ul className="mt-4 space-y-1.5">
                        {program.highlights.map((h) => (
                          <li key={h} className="flex items-center gap-2 text-xs font-semibold text-[#1E293B]">
                            <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${st.dot}`} aria-hidden="true" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 border-t border-slate-100 pt-4">
                      {program.note && (
                        <p className="mb-3 text-[11px] leading-relaxed text-slate-500">
                          {program.note}
                        </p>
                      )}
                      <button
                        type="button"
                        onClick={() => openEnquiry(program.title)}
                        className={`inline-flex items-center gap-1.5 text-xs font-bold hover:underline ${st.text}`}
                      >
                        <span>Enquire about {program.title}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* 4. LEARNING & INNOVATION — Learning Beyond Classrooms            */}
        {/* ================================================================ */}
        <section
          id="innovation"
          className="relative overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#1E3A8A] to-[#521E4F] py-20 text-white sm:py-28"
        >
          <AmbientExperienceCanvas reducedMotion={reducedMotion} />

          <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
            <div className="section-reveal max-w-[740px]">
              <p className="font-mono-num text-xs font-bold tracking-[0.18em] text-[#FDE047] uppercase">
                03 · Learning Beyond Classrooms
              </p>
              <h2 className="mt-3 font-display text-[clamp(2.1rem,4vw,3.4rem)] font-extrabold leading-[1.06] tracking-[-0.025em]">
                Learning &amp; Innovation.
              </h2>
              <p className="mt-4 text-[15.5px] leading-relaxed text-white/80">
                Blending digital smart-board clarity, practical science inquiry, mental math
                enrichment, and modern curiosity across everyday learning.
              </p>
            </div>

            <div className="card-stagger mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {INNOVATION_ITEMS.map((item) => {
                const st = ACCENT_MAP[item.accent];
                return (
                  <article
                    key={item.id}
                    className="card-item group flex flex-col justify-between rounded-3xl border border-white/15 bg-white/12 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#FDE047]/45 hover:bg-white/16"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <div className={`flex h-11 w-11 items-center justify-center rounded-2xl shadow-md ${st.iconBg}`}>
                          <InnovationIcon id={item.id} />
                        </div>
                        <span className="font-mono-num text-[11px] font-semibold tracking-[0.12em] text-[#FDE047]">
                          {item.index} · {item.tag}
                        </span>
                      </div>

                      <h3 className="mt-5 font-display text-xl font-bold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs font-semibold text-[#7DD3FC]">
                        {item.subtitle}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-white/80">
                        {item.description}
                      </p>
                    </div>

                    {item.note && (
                      <p className="mt-5 border-t border-white/12 pt-3 text-[11.5px] text-white/70">
                        {item.note}
                      </p>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* 5. CAMPUS & FACILITIES — Discover Our Facilities                 */}
        {/* ================================================================ */}
        <section id="facilities" className="bg-white py-20 sm:py-28">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
            <div className="section-reveal flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <p className="font-mono-num text-xs font-bold tracking-[0.18em] text-[#0284C7] uppercase">
                  04 · Discover Our Facilities
                </p>
                <h2 className="mt-3 font-display text-[clamp(2.1rem,4vw,3.4rem)] font-extrabold leading-[1.06] tracking-[-0.025em] text-[#0F172A]">
                  Campus &amp; Facilities.
                </h2>
              </div>
              <a
                href={SCHOOL_INFO.references.ezyschoolingPhotos}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#1D4ED8]/20 bg-[#EFF6FF] px-5 py-2.5 text-xs font-bold text-[#1D4ED8] hover:bg-[#DBEAFE]"
              >
                <span>View Authentic Campus Photos</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="card-stagger mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {FACILITIES.map((facility, idx) => (
                <button
                  key={facility.id}
                  type="button"
                  onClick={() => setSelectedFacility(facility)}
                  className={`card-item group flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white text-left shadow-[0_14px_34px_-22px_rgba(15,23,42,0.22)] transition-all duration-300 hover:-translate-y-1.5 ${
                    idx === 0 ? 'lg:col-span-2' : ''
                  }`}
                >
                  <div className="relative h-48 w-full overflow-hidden sm:h-52">
                    <div className="h-full w-full transition-transform duration-500 group-hover:scale-105">
                      <FacilityPlate variant={facility.schematic} accent={facility.accent} />
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between text-[11px] font-bold tracking-[0.14em] text-slate-500 uppercase">
                        <span>{facility.category}</span>
                        <span className="font-mono-num text-[#1D4ED8]">{facility.index}</span>
                      </div>
                      <h3 className="mt-2 font-display text-xl font-bold text-[#0F172A]">
                        {facility.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                        {facility.description}
                      </p>
                    </div>
                    <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#1D4ED8]">
                      <span>Inspect Details</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* 5B. INTERACTIVE 3D VIRTUAL SCHOOL TOUR                           */}
        {/* ================================================================ */}
        <VirtualTour3D />

        {/* ================================================================ */}
        {/* 6. STUDENT LIFE — Life at APSJC                                  */}
        {/* ================================================================ */}
        <section
          id="student-life"
          className="bg-gradient-to-b from-[#FFFBEB] via-[#FFFFFF] to-[#F0F9FF] py-20 sm:py-28"
        >
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
            <div className="section-reveal max-w-[700px]">
              <p className="font-mono-num text-xs font-bold tracking-[0.18em] text-[#F97316] uppercase">
                05 · Life at APSJC
              </p>
              <h2 className="mt-3 font-display text-[clamp(2.1rem,4vw,3.4rem)] font-extrabold leading-[1.06] tracking-[-0.025em] text-[#0F172A]">
                Student Life &amp; Expression.
              </h2>
              <p className="mt-3 text-[15.5px] leading-relaxed text-[#475569]">
                Sports, music, cultural celebrations, competitions, and creative learning build
                confident, joyful learners every day.
              </p>
            </div>

            <div className="card-stagger mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {STUDENT_LIFE_ITEMS.map((item) => {
                const st = ACCENT_MAP[item.accent];
                return (
                  <a
                    key={item.id}
                    href={item.archiveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`card-item group flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 ${st.ring}`}
                  >
                    <div>
                      <div className={`h-1.5 w-14 rounded-full bg-gradient-to-r ${st.bar}`} />
                      <span className={`mt-5 block font-mono-num text-xs font-bold ${st.text}`}>
                        {item.index}
                      </span>
                      <h3 className="mt-1.5 font-display text-xl font-bold text-[#0F172A]">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                        {item.description}
                      </p>
                    </div>
                    <div className={`mt-6 inline-flex items-center gap-1.5 text-xs font-bold ${st.text}`}>
                      <span>{item.archiveLabel}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* 6B. INTERACTIVE SUCCESS STORIES & VERIFIED HIGHLIGHTS SLIDER     */}
        {/* ================================================================ */}
        <StoriesSlider />

        {/* ================================================================ */}
        {/* 7. OUR GALLERY — Interactive Filterable Gallery                  */}
        {/* ================================================================ */}
        <section id="gallery" className="section-cv bg-white py-20 sm:py-28">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
            <div className="section-reveal flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <p className="font-mono-num text-xs font-bold tracking-[0.18em] text-[#6D28D9] uppercase">
                  06 · Our Gallery
                </p>
                <h2 className="mt-3 font-display text-[clamp(2.1rem,4vw,3.4rem)] font-extrabold leading-[1.06] tracking-[-0.025em] text-[#0F172A]">
                  Verified Photos &amp; Event Highlights.
                </h2>
              </div>

              <div className="flex flex-wrap gap-1.5 rounded-full border border-[#1D4ED8]/12 bg-[#F8FBFF] p-1.5">
                {GALLERY_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setGalleryFilter(cat);
                      setLightboxIndex(null);
                    }}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                      galleryFilter === cat
                        ? 'bg-[#1D4ED8] text-white shadow-sm'
                        : 'text-[#475569] hover:text-[#1D4ED8]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredGallery.map((card, idx) => (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className={`group relative flex min-h-[240px] flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br ${card.gradient} p-7 text-left text-white shadow-lg transition-transform duration-300 hover:-translate-y-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span className="rounded-full bg-white/20 px-3 py-1 text-[11px] font-bold tracking-[0.12em] uppercase backdrop-blur-sm">
                      {card.category}
                    </span>
                    {card.isVideo ? (
                      <Play className="h-5 w-5 text-white" aria-hidden="true" />
                    ) : (
                      <ArrowUpRight className="h-5 w-5 text-white" aria-hidden="true" />
                    )}
                  </div>

                  <div>
                    <h3 className="font-display text-2xl font-bold leading-snug">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/90">
                      {card.description}
                    </p>
                    <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#FEF08A]">
                      <span>Open Full-Screen View</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* 8. ADMISSIONS — Process, Enquiry & Direct WhatsApp               */}
        {/* ================================================================ */}
        <section
          id="admissions"
          className="bg-gradient-to-br from-[#EFF6FF] via-[#FFFFFF] to-[#FFF7ED] py-20 sm:py-28"
        >
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
            <div className="section-reveal rounded-[32px] border border-[#1D4ED8]/12 bg-white p-8 shadow-[0_24px_70px_-30px_rgba(29,78,216,0.24)] sm:p-12 lg:p-14">
              <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
                <div>
                  <p className="font-mono-num text-xs font-bold tracking-[0.18em] text-[#F97316] uppercase">
                    07 · Admissions
                  </p>
                  <h2 className="mt-3 font-display text-[clamp(2.1rem,4.2vw,3.5rem)] font-extrabold leading-[1.06] tracking-[-0.025em] text-[#0F172A]">
                    Your Journey Starts Here.
                  </h2>
                  <p className="mt-3 max-w-[560px] text-[15.5px] leading-relaxed text-[#475569]">
                    We keep admission guidance direct and transparent. Connect with our team for
                    verified academic-year dates, stream availability, and campus tours.
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold"
                  >
                    <MessageCircle className="h-4.5 w-4.5" aria-hidden="true" />
                    <span>WhatsApp Enquiry</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => openEnquiry()}
                    className="btn-royal inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold"
                  >
                    <span>Admission Enquiry Form</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {ADMISSION_STEPS.map((st) => (
                  <div
                    key={st.step}
                    className="rounded-2xl border border-[#1D4ED8]/10 bg-[#F8FBFF] p-6"
                  >
                    <span className="font-mono-num text-xs font-bold text-[#F97316]">
                      STEP {st.step}
                    </span>
                    <h3 className="mt-2 font-display text-lg font-bold text-[#1E3A8A]">
                      {st.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#475569]">{st.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* 8B. INTERACTIVE FEE ESTIMATOR                                    */}
        {/* ================================================================ */}
        <FeeCalculator />

        {/* ================================================================ */}
        {/* 9. PARENTS CORNER — Info, Announcements & Notices                */}
        {/* ================================================================ */}
        <section id="parents-corner" className="section-cv bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
            <div className="section-reveal flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono-num text-xs font-bold tracking-[0.18em] text-[#D97706] uppercase">
                  08 · Parents Corner
                </p>
                <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3rem)] font-extrabold leading-[1.08] tracking-[-0.025em] text-[#0F172A]">
                  Parent Information &amp; Notices.
                </h2>
              </div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#1E3A8A]">
                <ShieldCheck className="h-4 w-4 text-[#16A34A]" aria-hidden="true" />
                <span>Verified Office Guidance</span>
              </div>
            </div>

            <div className="card-stagger mt-10 grid gap-6 md:grid-cols-3">
              {PARENT_ANNOUNCEMENTS.map((notice, i) => (
                <article
                  key={notice.title}
                  className="card-item rounded-3xl border border-slate-200/80 bg-[#F8FBFF] p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold tracking-[0.14em] text-[#1D4ED8] uppercase">
                      {notice.category}
                    </span>
                    {i === 1 ? (
                      <CalendarClock className="h-4.5 w-4.5 text-[#F97316]" aria-hidden="true" />
                    ) : (
                      <Bell className="h-4.5 w-4.5 text-[#6D28D9]" aria-hidden="true" />
                    )}
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#0F172A]">
                    {notice.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">{notice.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* 9B. INTERACTIVE PARENT FAQ ACCORDION                             */}
        {/* ================================================================ */}
        <FaqSection />

        {/* ================================================================ */}
        {/* 10. CONTACT US — Address, Map, Validated Form & WhatsApp         */}
        {/* ================================================================ */}
        <ContactSection />
      </main>

      {/* ================================================================== */}
      {/* PREMIUM COLOURFUL FOOTER                                           */}
      {/* ================================================================== */}
      <footer className="relative overflow-hidden bg-gradient-to-br from-[#172554] via-[#1E3A8A] to-[#521E4F] py-16 text-white sm:py-20">
        <div className="pointer-events-none absolute -right-24 top-0 h-64 w-64 rounded-full bg-[#F97316]/20 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-12 h-56 w-56 rounded-full bg-[#38BDF8]/15 blur-3xl" />

        <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3.5">
                <img
                  src={OFFICIAL_LOGO_URL}
                  alt="Official APSJC logo"
                  width={56}
                  height={56}
                  loading="lazy"
                  decoding="async"
                  className="h-14 w-14 rounded-full bg-white p-0.5 object-cover shadow-md"
                />
                <div>
                  <p className="font-display text-lg font-extrabold leading-tight">
                    {SCHOOL_INFO.fullName}
                  </p>
                  <p className="text-xs font-semibold tracking-[0.12em] text-[#FDE047] uppercase">
                    {SCHOOL_INFO.motto}
                  </p>
                </div>
              </div>
              <p className="mt-5 flex items-start gap-2.5 text-sm leading-relaxed text-white/80">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#FACC15]" aria-hidden="true" />
                <span>
                  {SCHOOL_INFO.addressLine1}
                  <br />
                  {SCHOOL_INFO.addressLine2}
                  <br />
                  {SCHOOL_INFO.addressLine3}
                </span>
              </p>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp mt-6 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            <div className="lg:col-span-3">
              <h3 className="text-xs font-bold tracking-[0.16em] text-[#FDE047] uppercase">
                Contact
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-white/85">
                <li>
                  <a href={`tel:${SCHOOL_INFO.phonePrimary.replace(/\s+/g, '')}`} className="inline-flex items-center gap-2.5 hover:text-white">
                    <Phone className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                    <span className="font-mono-num">{SCHOOL_INFO.phonePrimary}</span>
                  </a>
                </li>
                <li>
                  <a href={`tel:${SCHOOL_INFO.phoneSecondary.replace(/\s+/g, '')}`} className="inline-flex items-center gap-2.5 hover:text-white">
                    <Phone className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                    <span className="font-mono-num">{SCHOOL_INFO.phoneSecondary}</span>
                  </a>
                </li>
                <li>
                  <a href={`mailto:${SCHOOL_INFO.email}`} className="inline-flex items-center gap-2.5 break-all hover:text-white">
                    <Mail className="h-4 w-4 shrink-0 text-[#F97316]" aria-hidden="true" />
                    <span>{SCHOOL_INFO.email}</span>
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h3 className="text-xs font-bold tracking-[0.16em] text-[#FDE047] uppercase">
                Categories
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-white/85">
                <li><a href="#home" className="hover:text-white">Home</a></li>
                <li><a href="#about" className="hover:text-white">About APSJC</a></li>
                <li><a href="#academics" className="hover:text-white">Academics</a></li>
                <li><a href="#innovation" className="hover:text-white">Innovation</a></li>
                <li><a href="#facilities" className="hover:text-white">Facilities</a></li>
                <li><a href="#student-life" className="hover:text-white">Student Life</a></li>
                <li><a href="#gallery" className="hover:text-white">Gallery</a></li>
                <li><a href="#parents-corner" className="hover:text-white">Parents Corner</a></li>
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h3 className="text-xs font-bold tracking-[0.16em] text-[#FDE047] uppercase">
                Archives
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/85">
                <li>
                  <a href={SCHOOL_INFO.references.youtubeChannel} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-white">
                    <span>YouTube</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a href={SCHOOL_INFO.references.officialProfile} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-white">
                    <span>School Profile</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a href={SCHOOL_INFO.references.ezyschoolingPhotos} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-white">
                    <span>Photo Gallery</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-2 border-t border-white/15 pt-6 text-xs text-white/70 sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} {SCHOOL_INFO.fullName}. All rights reserved.</p>
            <p>Narhe, Pune, Maharashtra, India</p>
          </div>
        </div>
      </footer>

      <FloatingWhatsApp />
      <GalleryLightboxModal
        items={filteredGallery}
        activeIndex={lightboxIndex}
        onChangeIndex={setLightboxIndex}
        onClose={() => setLightboxIndex(null)}
      />
      <FacilityModal facility={selectedFacility} onClose={() => setSelectedFacility(null)} />
      <TransportRoutesModal open={transportOpen} onClose={() => setTransportOpen(false)} />
      <AdmissionModal open={enquiryOpen} initialGrade={enquiryGrade} onClose={() => setEnquiryOpen(false)} />
    </div>
  );
}
