import { ChevronDown, Menu, MessageCircle, X } from 'lucide-react';
import { memo, useEffect, useRef, useState } from 'react';
import { OFFICIAL_LOGO_URL, SCHOOL_INFO, WHATSAPP_URL } from '../data/schoolData';

interface NavSubItem {
  label: string;
  href: string;
}

interface NavGroup {
  label: string;
  href: string;
  items?: NavSubItem[];
}

const NAV_GROUPS: NavGroup[] = [
  { label: 'Home', href: '#home' },
  {
    label: 'About',
    href: '#about',
    items: [
      { label: 'Our School', href: '#about' },
      { label: 'Vision & Mission', href: '#about' },
      { label: 'Our Philosophy', href: '#about' },
      { label: 'Why Choose APSJC?', href: '#about' },
    ],
  },
  {
    label: 'Academics',
    href: '#academics',
    items: [
      { label: 'Pre-Primary', href: '#academics' },
      { label: 'Primary & Secondary', href: '#academics' },
      { label: 'Junior College', href: '#academics' },
      { label: 'Teaching Methodology', href: '#academics' },
      { label: 'Academic Activities', href: '#academics' },
    ],
  },
  {
    label: 'Innovation',
    href: '#innovation',
    items: [
      { label: 'Smart Classrooms', href: '#innovation' },
      { label: 'AI & Computer Learning', href: '#innovation' },
      { label: 'Robotics & Space Science', href: '#innovation' },
      { label: 'Abacus & Vedic Maths', href: '#innovation' },
    ],
  },
  {
    label: 'Campus',
    href: '#facilities',
    items: [
      { label: 'Campus & Facilities', href: '#facilities' },
      { label: '3D Virtual Tour', href: '#virtual-tour' },
      { label: 'Student Life', href: '#student-life' },
      { label: 'Success Stories', href: '#stories' },
      { label: 'Our Gallery', href: '#gallery' },
    ],
  },
  {
    label: 'Admissions',
    href: '#admissions',
    items: [
      { label: 'Admission Process', href: '#admissions' },
      { label: 'Fee Estimator', href: '#fees' },
      { label: 'Enquiry Form', href: '#admissions' },
      { label: 'Parents Corner', href: '#parents-corner' },
      { label: 'Parent FAQs', href: '#faq' },
      { label: 'Contact Us', href: '#contact' },
    ],
  },
];

export const Navbar = memo(function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        ref={navRef}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-[#1D4ED8]/10 bg-white/95 shadow-[0_12px_32px_-20px_rgba(29,78,216,0.3)] backdrop-blur-md'
            : 'border-b border-white/60 bg-white/75 backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex h-[74px] max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
          {/* Official flat logo */}
          <a
            href="#home"
            className="flex shrink-0 items-center gap-2.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
            aria-label={`${SCHOOL_INFO.fullName} — Home`}
          >
            <img
              src={OFFICIAL_LOGO_URL}
              alt="APSJC Official Logo"
              width={44}
              height={44}
              decoding="async"
              fetchPriority="high"
              className="h-11 w-11 rounded-full border border-[#521E4F]/20 bg-white object-cover shadow-sm"
            />
            <span className="font-display text-lg font-extrabold tracking-tight text-[#1E3A8A]">
              {SCHOOL_INFO.shortName}
            </span>
          </a>

          {/* Desktop Navigation with Dropdown Menus */}
          <nav className="hidden items-center gap-2 lg:flex" aria-label="Primary navigation">
            {NAV_GROUPS.map((group) => {
              const isOpen = openDropdown === group.label;
              if (!group.items) {
                return (
                  <a
                    key={group.label}
                    href={group.href}
                    className="whitespace-nowrap rounded-full px-3.5 py-2 text-[13.5px] font-semibold text-[#334155] transition-colors hover:bg-[#EFF6FF] hover:text-[#1D4ED8]"
                  >
                    {group.label}
                  </a>
                );
              }
              return (
                <div
                  key={group.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(group.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    onClick={() => setOpenDropdown(isOpen ? null : group.label)}
                    className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-3.5 py-2 text-[13.5px] font-semibold transition-colors ${
                      isOpen
                        ? 'bg-[#EFF6FF] text-[#1D4ED8]'
                        : 'text-[#334155] hover:bg-[#EFF6FF] hover:text-[#1D4ED8]'
                    }`}
                    aria-expanded={isOpen}
                  >
                    <span>{group.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div className="absolute left-0 top-full z-50 w-56 pt-2">
                      <div className="overflow-hidden rounded-2xl border border-[#1D4ED8]/12 bg-white/95 p-2 shadow-[0_22px_50px_-18px_rgba(29,78,216,0.28)] backdrop-blur-xl">
                        {group.items.map((item) => (
                          <a
                            key={item.label}
                            href={item.href}
                            onClick={() => setOpenDropdown(null)}
                            className="block rounded-xl px-3.5 py-2.5 text-[13px] font-medium text-[#334155] transition-colors hover:bg-[#EFF6FF] hover:text-[#1D4ED8]"
                          >
                            {item.label}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Right WhatsApp CTA & Mobile Menu Toggle */}
          <div className="flex shrink-0 items-center gap-2.5">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-[13px] font-semibold sm:inline-flex"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp Enquiry</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#1D4ED8]/20 bg-white text-[#1E3A8A] shadow-sm transition-colors hover:border-[#1D4ED8] lg:hidden"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer with expandable dropdown categories */}
      <div
        className={`fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-gradient-to-br from-[#FFFFFF] via-[#EFF6FF] to-[#FFF7ED] px-6 pb-8 pt-24 transition-all duration-300 lg:hidden ${
          mobileOpen
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none -translate-y-4 opacity-0'
        }`}
        aria-hidden={!mobileOpen}
      >
        <nav className="divide-y divide-[#1D4ED8]/10 border-y border-[#1D4ED8]/10" aria-label="Mobile navigation">
          {NAV_GROUPS.map((group) => {
            const expanded = mobileExpanded === group.label;
            if (!group.items) {
              return (
                <a
                  key={group.label}
                  href={group.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-4 font-display text-lg font-bold text-[#0F172A]"
                >
                  {group.label}
                </a>
              );
            }
            return (
              <div key={group.label} className="py-1">
                <button
                  type="button"
                  onClick={() => setMobileExpanded(expanded ? null : group.label)}
                  className="flex w-full items-center justify-between py-3 font-display text-lg font-bold text-[#0F172A]"
                  aria-expanded={expanded}
                >
                  <span>{group.label}</span>
                  <ChevronDown
                    className={`h-4.5 w-4.5 text-[#1D4ED8] transition-transform ${expanded ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>
                {expanded && (
                  <div className="space-y-1 pb-3 pl-3">
                    {group.items.map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="block rounded-lg px-2 py-2 text-sm font-medium text-[#475569] hover:bg-white/70 hover:text-[#1D4ED8]"
                      >
                        {item.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="mt-6 space-y-3">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            className="btn-whatsapp flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-bold"
          >
            <MessageCircle className="h-4.5 w-4.5" aria-hidden="true" />
            <span>Enquire on WhatsApp</span>
          </a>
          <p className="text-center text-xs font-medium text-[#475569]">
            {SCHOOL_INFO.fullName} · {SCHOOL_INFO.locationShort}
          </p>
        </div>
      </div>
    </>
  );
});
