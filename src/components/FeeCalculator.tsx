import { Bus, Calculator, Check, Info, MessageCircle, Sparkles } from 'lucide-react';
import { memo, useMemo, useState } from 'react';
import { SCHOOL_INFO } from '../data/schoolData';

type BillingMode = 'annual' | 'two-terms' | 'three-terms';

interface GradeFeeOption {
  id: string;
  label: string;
  range: string;
  annualBase: number;
  note: string;
}

const GRADE_FEE_OPTIONS: GradeFeeOption[] = [
  {
    id: 'pre-primary',
    label: 'Pre-Primary',
    range: 'Nursery · LKG · UKG',
    annualBase: 38004,
    note: 'Anchored to lower bound of public Ezyschooling listing (~₹38,004/yr).',
  },
  {
    id: 'primary',
    label: 'Primary',
    range: 'Classes 1 to 5',
    annualBase: 41004,
    note: 'Interpolated midpoint within public Ezyschooling range (₹38,004–₹44,004/yr).',
  },
  {
    id: 'secondary',
    label: 'Secondary',
    range: 'Classes 6 to 10',
    annualBase: 44004,
    note: 'Anchored to upper bound of public Ezyschooling listing (~₹44,004/yr).',
  },
  {
    id: 'jr-college',
    label: 'Junior College',
    range: 'Science · Commerce · Arts',
    annualBase: 44004,
    note: 'Placeholder benchmark only — verify exact stream fees directly with Admissions.',
  },
];

const TRANSPORT_OPTIONS = [
  { id: 'none', label: 'No Transport Required', subtitle: 'Parent drop-off / walk', annualFee: 0 },
  { id: 'near', label: 'Nearby Route (2–4 km)', subtitle: 'Narhe & Bhumkar Chowk vicinity', annualFee: 9600 },
  { id: 'mid', label: 'Standard Route (4–8 km)', subtitle: 'Surrounding Pune localities', annualFee: 14400 },
  { id: 'extended', label: 'Extended Route (8+ km)', subtitle: 'Confirm pickup availability', annualFee: 19200 },
];

const ACTIVITY_OPTIONS = [
  { id: 'abacus', label: 'Abacus & Vedic Maths', detail: 'Mental agility & speed math', annualFee: 3600 },
  { id: 'olympiad', label: 'Olympiad & Scholarship Prep', detail: 'Competitive exam practice', annualFee: 3000 },
  { id: 'arts', label: 'Music, Dance & Art Club', detail: 'Creative stage & studio sessions', annualFee: 4200 },
  { id: 'sports', label: 'Sports & Athletics Coaching', detail: 'Guided outdoor games & drills', annualFee: 3600 },
];

function formatInr(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

export const FeeCalculator = memo(function FeeCalculator() {
  const [gradeId, setGradeId] = useState<string>('primary');
  const [transportId, setTransportId] = useState<string>('none');
  const [selectedActivities, setSelectedActivities] = useState<string[]>([]);
  const [billing, setBilling] = useState<BillingMode>('three-terms');
  const [students, setStudents] = useState<number>(1);

  const selectedGrade = GRADE_FEE_OPTIONS.find((g) => g.id === gradeId) || GRADE_FEE_OPTIONS[1];
  const selectedTransport =
    TRANSPORT_OPTIONS.find((t) => t.id === transportId) || TRANSPORT_OPTIONS[0];

  const toggleActivity = (id: string) => {
    setSelectedActivities((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const divisor = billing === 'annual' ? 1 : billing === 'two-terms' ? 2 : 3;
  const billingLabel =
    billing === 'annual'
      ? 'Estimated Annual Total'
      : billing === 'two-terms'
        ? 'Estimated Per Term (2 Terms/Yr)'
        : 'Estimated Per Term (3 Terms/Yr)';

  const breakdown = useMemo(() => {
    const tuitionAnnual = selectedGrade.annualBase * students;
    const transportAnnual = selectedTransport.annualFee * students;
    const activitiesAnnual =
      ACTIVITY_OPTIONS.filter((a) => selectedActivities.includes(a.id)).reduce(
        (sum, a) => sum + a.annualFee,
        0,
      ) * students;
    const totalAnnual = tuitionAnnual + transportAnnual + activitiesAnnual;

    return {
      tuition: tuitionAnnual / divisor,
      transport: transportAnnual / divisor,
      activities: activitiesAnnual / divisor,
      total: totalAnnual / divisor,
      totalAnnual,
    };
  }, [selectedGrade, selectedTransport, selectedActivities, students, divisor]);

  const activityNames = ACTIVITY_OPTIONS.filter((a) => selectedActivities.includes(a.id)).map(
    (a) => a.label,
  );

  const whatsappConfirmUrl = `https://wa.me/919922238466?text=${encodeURIComponent(
    `Hello APSJC! Please share the official fee schedule for:\n• Grade: ${selectedGrade.label} (${selectedGrade.range})\n• Students: ${students}\n• Transport: ${selectedTransport.label}\n• Activities: ${activityNames.length > 0 ? activityNames.join(', ') : 'None selected'}\n• Billing View: ${billing === 'annual' ? 'Annual' : billing === 'two-terms' ? '2 Terms/Yr' : '3 Terms/Yr'}`,
  )}`;

  return (
    <section
      id="fees"
      className="relative overflow-hidden bg-gradient-to-b from-[#FFFFFF] via-[#F4F8FF] to-[#EEF4FF] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="section-reveal flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[660px]">
            <p className="font-mono-num text-xs font-bold tracking-[0.18em] text-[#0284C7] uppercase">
              Interactive Fee Estimator
            </p>
            <h2
              className="mt-3 font-display text-[clamp(2.1rem,4vw,3.2rem)] font-extrabold leading-[1.08] tracking-[-0.025em] text-[#0F172A]"
              style={{ textWrap: 'balance' }}
            >
              Transparent Term Fee Calculator.
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#475569]">
              Select a grade level, optional school bus route, and enrichment activities to view
              an indicative term or annual estimate before confirming exact figures with APSJC.
            </p>
          </div>

          <div
            className="inline-flex shrink-0 flex-wrap items-center gap-1 rounded-full border border-[#1D4ED8]/12 bg-white p-1.5 shadow-sm"
            role="group"
            aria-label="Fee breakdown period"
          >
            {(
              [
                ['three-terms', '3 Terms / Yr'],
                ['two-terms', '2 Terms / Yr'],
                ['annual', 'Annual'],
              ] as Array<[BillingMode, string]>
            ).map(([mode, label]) => (
              <button
                key={mode}
                type="button"
                onClick={() => setBilling(mode)}
                className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  billing === mode
                    ? 'bg-[#1D4ED8] text-white shadow-sm'
                    : 'text-[#475569] hover:text-[#1D4ED8]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid items-start gap-8 lg:grid-cols-12">
          {/* Left Interactive Selection Controls */}
          <div className="space-y-7 lg:col-span-7">
            {/* Step 1: Grade Level */}
            <div className="rounded-3xl border border-[#1D4ED8]/12 bg-white p-6 shadow-sm sm:p-7">
              <div className="flex items-center justify-between gap-4">
                <h3 className="flex items-center gap-2 font-display text-base font-bold text-[#0F172A]">
                  <Calculator className="h-4.5 w-4.5 text-[#1D4ED8]" aria-hidden="true" />
                  <span>1. Select Grade Level</span>
                </h3>
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#334155]">
                  <span>Students:</span>
                  {[1, 2, 3].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setStudents(n)}
                      className={`h-7 w-7 rounded-full font-mono-num text-xs font-bold transition-colors ${
                        students === n
                          ? 'bg-[#F97316] text-white'
                          : 'bg-[#EFF6FF] text-[#1E3A8A] hover:bg-[#DBEAFE]'
                      }`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {GRADE_FEE_OPTIONS.map((opt) => {
                  const active = opt.id === gradeId;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setGradeId(opt.id)}
                      className={`rounded-2xl border p-4 text-left transition-all ${
                        active
                          ? 'border-[#1D4ED8] bg-[#EFF6FF] shadow-sm'
                          : 'border-slate-200 bg-white hover:border-[#1D4ED8]/35'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-display text-sm font-bold text-[#0F172A]">
                            {opt.label}
                          </p>
                          <p className="mt-0.5 text-xs text-[#64748B]">{opt.range}</p>
                        </div>
                        <span className="font-mono-num text-xs font-bold text-[#1D4ED8]">
                          {formatInr(opt.annualBase)}/yr
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
              <p className="mt-3 text-[11.5px] text-slate-500">{selectedGrade.note}</p>
            </div>

            {/* Step 2: Optional Transport */}
            <div className="rounded-3xl border border-[#1D4ED8]/12 bg-white p-6 shadow-sm sm:p-7">
              <h3 className="flex items-center gap-2 font-display text-base font-bold text-[#0F172A]">
                <Bus className="h-4.5 w-4.5 text-[#F97316]" aria-hidden="true" />
                <span>2. Optional School Transport (Indicative)</span>
              </h3>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {TRANSPORT_OPTIONS.map((t) => {
                  const active = t.id === transportId;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTransportId(t.id)}
                      className={`rounded-2xl border p-4 text-left transition-all ${
                        active
                          ? 'border-[#F97316] bg-[#FFF7ED] shadow-sm'
                          : 'border-slate-200 bg-white hover:border-[#F97316]/40'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-display text-sm font-bold text-[#0F172A]">{t.label}</p>
                          <p className="mt-0.5 text-xs text-[#64748B]">{t.subtitle}</p>
                        </div>
                        <span className="font-mono-num shrink-0 text-xs font-bold text-[#EA580C]">
                          {t.annualFee === 0 ? '₹0' : `+${formatInr(t.annualFee)}/yr`}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Optional Activity & Enrichment Packages */}
            <div className="rounded-3xl border border-[#1D4ED8]/12 bg-white p-6 shadow-sm sm:p-7">
              <h3 className="flex items-center gap-2 font-display text-base font-bold text-[#0F172A]">
                <Sparkles className="h-4.5 w-4.5 text-[#6D28D9]" aria-hidden="true" />
                <span>3. Optional Enrichment &amp; Activity Packages (Indicative)</span>
              </h3>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {ACTIVITY_OPTIONS.map((act) => {
                  const checked = selectedActivities.includes(act.id);
                  return (
                    <button
                      key={act.id}
                      type="button"
                      onClick={() => toggleActivity(act.id)}
                      aria-pressed={checked}
                      className={`flex items-start justify-between gap-3 rounded-2xl border p-4 text-left transition-all ${
                        checked
                          ? 'border-[#6D28D9] bg-[#F5F3FF] shadow-sm'
                          : 'border-slate-200 bg-white hover:border-[#6D28D9]/40'
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        <span
                          className={`mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded border transition-colors ${
                            checked
                              ? 'border-[#6D28D9] bg-[#6D28D9] text-white'
                              : 'border-slate-300 bg-white'
                          }`}
                        >
                          {checked && <Check className="h-3 w-3" aria-hidden="true" />}
                        </span>
                        <div>
                          <p className="font-display text-sm font-bold text-[#0F172A]">
                            {act.label}
                          </p>
                          <p className="mt-0.5 text-xs text-[#64748B]">{act.detail}</p>
                        </div>
                      </div>
                      <span className="font-mono-num shrink-0 text-xs font-bold text-[#6D28D9]">
                        +{formatInr(act.annualFee)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Sticky Breakdown Summary */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <div className="overflow-hidden rounded-[30px] bg-gradient-to-br from-[#172554] via-[#1E3A8A] to-[#521E4F] p-7 text-white shadow-[0_26px_60px_-24px_rgba(29,78,216,0.4)] sm:p-9">
              <p className="font-mono-num text-[11px] font-bold tracking-[0.18em] text-[#FDE047] uppercase">
                {billingLabel}
              </p>
              <div className="mt-3 flex items-baseline gap-2">
                <p className="font-mono-num font-display text-[clamp(2.4rem,4.5vw,3.4rem)] font-extrabold leading-none tracking-tight text-white">
                  {formatInr(breakdown.total)}
                </p>
                <span className="text-xs font-medium text-white/75">
                  {billing === 'annual' ? '/ year' : '/ term'}
                </span>
              </div>

              <p className="mt-2 text-xs text-white/80">
                {selectedGrade.label} ({selectedGrade.range}) · {students}{' '}
                {students === 1 ? 'student' : 'students'}
              </p>

              <div className="mt-7 space-y-3 border-y border-white/15 py-5 text-sm">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-white/80">Base Tuition Estimate</span>
                  <span className="font-mono-num font-semibold text-white">
                    {formatInr(breakdown.tuition)}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-white/80">Transport ({selectedTransport.label})</span>
                  <span className="font-mono-num font-semibold text-white">
                    {formatInr(breakdown.transport)}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-white/80">
                    Activities ({selectedActivities.length} selected)
                  </span>
                  <span className="font-mono-num font-semibold text-white">
                    {formatInr(breakdown.activities)}
                  </span>
                </div>
                {billing !== 'annual' && (
                  <div className="flex items-center justify-between gap-4 border-t border-white/10 pt-3 text-xs text-[#FDE047]">
                    <span>Projected Full-Year Estimate</span>
                    <span className="font-mono-num font-bold">
                      {formatInr(breakdown.totalAnnual)}
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-6 flex items-start gap-2.5 rounded-2xl bg-white/10 p-3.5 text-[11.5px] leading-relaxed text-white/85">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#FDE047]" aria-hidden="true" />
                <p>
                  Indicative estimate only. Base tuition reflects the publicly listed Ezyschooling
                  annual range (₹38,004–₹44,004); transport and activity amounts are illustrative
                  placeholders. Confirm official fee circulars with {SCHOOL_INFO.shortName}{' '}
                  Admissions.
                </p>
              </div>

              <a
                href={whatsappConfirmUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp mt-6 flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold"
              >
                <MessageCircle className="h-4.5 w-4.5" aria-hidden="true" />
                <span>Confirm Official Fees on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});
