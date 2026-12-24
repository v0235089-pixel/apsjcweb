import { Check, Copy, MessageCircle, X } from 'lucide-react';
import { type FormEvent, useEffect, useState } from 'react';
import { SCHOOL_INFO, WHATSAPP_URL } from '../data/schoolData';

export interface SavedEnquiry {
  reference: string;
  parentName: string;
  studentName: string;
  grade: string;
  phone: string;
  message: string;
}

const STORAGE_KEY = 'apsjc_admission_enquiries_v2';

const GRADE_OPTIONS = [
  'Nursery / LKG / UKG (Pre-Primary)',
  'Primary School (Classes 1–5)',
  'Secondary School (Classes 6–10)',
  'Junior College — Science',
  'Junior College — Commerce',
  'Junior College — Arts',
];

interface AdmissionModalProps {
  open: boolean;
  initialGrade?: string;
  onClose: () => void;
}

export function AdmissionModal({ open, initialGrade, onClose }: AdmissionModalProps) {
  const [parentName, setParentName] = useState('');
  const [studentName, setStudentName] = useState('');
  const [phone, setPhone] = useState('');
  const [grade, setGrade] = useState(initialGrade || GRADE_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<SavedEnquiry | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialGrade) setGrade(initialGrade);
  }, [initialGrade]);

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

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    const pName = parentName.trim();
    const sName = studentName.trim();
    const cleanPhone = phone.replace(/[^\d+]/g, '');

    if (pName.length < 2) {
      setError('Please enter the parent or guardian name.');
      return;
    }
    if (sName.length < 2) {
      setError('Please enter the student name.');
      return;
    }
    if (!/^\+?[\d]{10,13}$/.test(cleanPhone)) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }

    const record: SavedEnquiry = {
      reference: `APSJC-${Math.floor(100000 + Math.random() * 900000)}`,
      parentName: pName,
      studentName: sName,
      grade,
      phone: cleanPhone,
      message: message.trim(),
    };

    try {
      const existing = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]');
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify([record, ...existing].slice(0, 5)));
    } catch {
      // Ignore storage errors
    }

    setSubmitted(record);
    setParentName('');
    setStudentName('');
    setPhone('');
    setMessage('');
  };

  const handleCopy = () => {
    if (!submitted) return;
    navigator.clipboard?.writeText(submitted.reference).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const directWhatsApp = submitted
    ? `https://wa.me/919922238466?text=${encodeURIComponent(
        `Hello APSJC! Admission Enquiry (${submitted.reference})\nParent: ${submitted.parentName}\nStudent: ${submitted.studentName}\nProgramme: ${submitted.grade}\nPhone: ${submitted.phone}${submitted.message ? `\nNote: ${submitted.message}` : ''}`,
      )}`
    : WHATSAPP_URL;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admission-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-[560px] overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <p className="font-mono-num text-[11px] font-semibold tracking-[0.14em] text-[#F97316] uppercase">
              Admissions · Narhe, Pune
            </p>
            <h2
              id="admission-modal-title"
              className="mt-1 font-display text-2xl font-bold tracking-tight text-[#1E3A8A]"
            >
              Admission Enquiry
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition-colors hover:bg-slate-50"
            aria-label="Close modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {submitted ? (
          <div className="space-y-5 py-6">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
              <Check className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-xl font-bold text-[#0F172A]">
                Enquiry note saved
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                Thank you, {submitted.parentName}. Tap below to send these details straight to
                APSJC Admissions on WhatsApp for the fastest response.
              </p>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">
                  Reference ID
                </p>
                <p className="font-mono-num text-sm font-semibold text-[#1E3A8A]">
                  {submitted.reference}
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={directWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Send on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => setSubmitted(null)}
                className="rounded-full border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                New Enquiry
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 pt-5" noValidate>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-slate-700">Parent / Guardian Name</span>
                <input
                  type="text"
                  required
                  value={parentName}
                  onChange={(e) => setParentName(e.target.value)}
                  placeholder="Full name"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
                />
              </label>
              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-slate-700">Student Name</span>
                <input
                  type="text"
                  required
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="Student name"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
                />
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-slate-700">Phone Number</span>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98XXXXXXXX"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
                />
              </label>
              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-slate-700">Programme</span>
                <select
                  value={grade}
                  onChange={(e) => setGrade(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
                >
                  {GRADE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-slate-700">Notes (Optional)</span>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Preferred campus visit timing or questions..."
                className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
              />
            </label>

            {error && (
              <p className="rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-700" role="alert">
                {error}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
              <span className="text-xs text-slate-500">
                Or chat directly: {SCHOOL_INFO.phonePrimary}
              </span>
              <button
                type="submit"
                className="btn-royal rounded-full px-6 py-2.5 text-sm font-semibold"
              >
                Save &amp; Continue
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
