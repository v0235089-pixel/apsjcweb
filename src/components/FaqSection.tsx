import { ChevronDown, MessageCircle } from 'lucide-react';
import { memo, useState } from 'react';
import { FAQ_CATEGORIES, FAQ_ITEMS, WHATSAPP_URL, type FaqCategory } from '../data/schoolData';

const BADGE_COLORS: Record<Exclude<FaqCategory, 'All'>, string> = {
  Admissions: 'bg-[#EFF6FF] text-[#1D4ED8]',
  Timings: 'bg-[#FFF7ED] text-[#EA580C]',
  Transport: 'bg-[#F0F9FF] text-[#0284C7]',
  Curriculum: 'bg-[#F5F3FF] text-[#6D28D9]',
};

export const FaqSection = memo(function FaqSection() {
  const [activeCategory, setActiveCategory] = useState<FaqCategory>('All');
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const visibleItems =
    activeCategory === 'All'
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === activeCategory);

  const handleCategoryChange = (cat: FaqCategory) => {
    setActiveCategory(cat);
    const first = cat === 'All' ? FAQ_ITEMS[0] : FAQ_ITEMS.find((i) => i.category === cat);
    setOpenId(first ? first.id : null);
  };

  return (
    <section
      id="faq"
      className="section-cv relative overflow-hidden bg-gradient-to-b from-[#F8FBFF] via-[#FFFFFF] to-[#EFF6FF] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-12">
        <div className="section-reveal flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[600px]">
            <p className="font-mono-num text-xs font-bold tracking-[0.18em] text-[#1D4ED8] uppercase">
              Frequently Asked Questions
            </p>
            <h2
              className="mt-3 font-display text-[clamp(2rem,3.8vw,3.1rem)] font-extrabold leading-[1.08] tracking-[-0.025em] text-[#0F172A]"
              style={{ textWrap: 'balance' }}
            >
              Answers for Parents &amp; Families.
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#475569]">
              Quick, verified answers covering admissions, daily timings, school transport, and
              curriculum pathways at APSJC.
            </p>
          </div>

          <div
            className="flex flex-wrap gap-1.5 rounded-full border border-[#1D4ED8]/12 bg-white p-1.5 shadow-sm"
            role="tablist"
            aria-label="FAQ categories"
          >
            {FAQ_CATEGORIES.map((cat) => {
              const selected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleCategoryChange(cat)}
                  className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    selected
                      ? 'bg-[#1D4ED8] text-white shadow-sm'
                      : 'text-[#475569] hover:text-[#1D4ED8]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 space-y-3.5">
          {visibleItems.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-btn-${item.id}`;

            return (
              <div
                key={item.id}
                className={`overflow-hidden rounded-2xl border bg-white transition-all duration-200 ${
                  isOpen
                    ? 'border-[#1D4ED8]/30 shadow-[0_14px_34px_-22px_rgba(29,78,216,0.28)]'
                    : 'border-slate-200/85 hover:border-[#1D4ED8]/20'
                }`}
              >
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-7"
                >
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3.5">
                    <span
                      className={`inline-flex w-fit shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-bold tracking-[0.06em] ${BADGE_COLORS[item.category]}`}
                    >
                      {item.category}
                    </span>
                    <span className="font-display text-[15.5px] font-bold leading-snug text-[#0F172A] sm:text-[17px]">
                      {item.question}
                    </span>
                  </div>

                  <span
                    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
                      isOpen
                        ? 'rotate-180 border-[#1D4ED8] bg-[#1D4ED8] text-white'
                        : 'border-slate-200 text-[#475569]'
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="border-t border-slate-100 px-5 pb-5 pt-4 text-[14.5px] leading-[1.7] text-[#475569] sm:px-7">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#1D4ED8]/12 bg-white px-6 py-5 shadow-sm sm:flex-row sm:items-center">
          <p className="text-sm font-medium text-[#334155]">
            Still have a question for the APSJC Admissions Desk?
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 text-xs font-bold"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Ask on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
});
