import { Check, ExternalLink, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { type FormEvent, memo, useState } from 'react';
import {
  GOOGLE_MAPS_DIRECTIONS_URL,
  GOOGLE_MAPS_EMBED_URL,
  SCHOOL_INFO,
  WHATSAPP_URL,
} from '../data/schoolData';

export const ContactSection = memo(function ContactSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('General Enquiry');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    const cleanName = name.trim();
    const cleanPhone = phone.replace(/[^\d+]/g, '');
    const cleanEmail = email.trim();
    const cleanMsg = message.trim();

    if (cleanName.length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^\+?[\d]{10,13}$/.test(cleanPhone)) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }
    if (cleanEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (cleanMsg.length < 5) {
      setError('Please write a brief message so the office can assist you.');
      return;
    }

    setSent(true);
  };

  const whatsappFollowup = `https://wa.me/919922238466?text=${encodeURIComponent(
    `Hello APSJC! (${topic})\nName: ${name}\nPhone: ${phone}\n${email ? `Email: ${email}\n` : ''}Message: ${message}`,
  )}`;

  return (
    <section
      id="contact"
      className="section-cv relative overflow-hidden bg-gradient-to-b from-[#FFFFFF] via-[#F4F8FF] to-[#EEF4FF] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="section-reveal max-w-[680px]">
          <p className="font-mono-num text-xs font-bold tracking-[0.18em] text-[#1D4ED8] uppercase">
            Contact Us
          </p>
          <h2 className="mt-3 font-display text-[clamp(2.1rem,4vw,3.3rem)] font-extrabold leading-[1.08] tracking-[-0.025em] text-[#0F172A]">
            Visit or Connect With APSJC.
          </h2>
          <p className="mt-3 text-[15.5px] leading-relaxed text-[#475569]">
            Reach our Narhe campus office directly by phone, email, WhatsApp, or send a validated
            message below.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left: Contact details & interactive Google Map */}
          <div className="section-reveal flex flex-col gap-6 lg:col-span-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#1D4ED8]/12 bg-white p-5 shadow-sm">
                <MapPin className="h-5 w-5 text-[#F97316]" aria-hidden="true" />
                <h3 className="mt-3 font-display text-sm font-bold text-[#0F172A]">
                  School Address
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                  {SCHOOL_INFO.addressLine1}
                  <br />
                  {SCHOOL_INFO.addressLine2}
                  <br />
                  {SCHOOL_INFO.addressLine3}
                </p>
              </div>

              <div className="rounded-2xl border border-[#1D4ED8]/12 bg-white p-5 shadow-sm">
                <Phone className="h-5 w-5 text-[#1D4ED8]" aria-hidden="true" />
                <h3 className="mt-3 font-display text-sm font-bold text-[#0F172A]">
                  Phone &amp; Email
                </h3>
                <div className="mt-1.5 space-y-1 text-xs text-[#475569]">
                  <a
                    href={`tel:${SCHOOL_INFO.phonePrimary.replace(/\s+/g, '')}`}
                    className="block font-mono-num font-semibold text-[#1E3A8A] hover:underline"
                  >
                    {SCHOOL_INFO.phonePrimary}
                  </a>
                  <a
                    href={`tel:${SCHOOL_INFO.phoneSecondary.replace(/\s+/g, '')}`}
                    className="block font-mono-num font-medium hover:text-[#1D4ED8]"
                  >
                    {SCHOOL_INFO.phoneSecondary}
                  </a>
                  <a
                    href={`mailto:${SCHOOL_INFO.email}`}
                    className="flex items-center gap-1.5 break-all pt-1 hover:text-[#1D4ED8]"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0 text-[#6D28D9]" aria-hidden="true" />
                    <span>{SCHOOL_INFO.email}</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-[#1D4ED8]/15 bg-white shadow-[0_18px_40px_-24px_rgba(29,78,216,0.22)]">
              <div className="relative h-[280px] w-full sm:h-[310px]">
                <iframe
                  title="Aryan Public School & Junior College, Narhe, Pune Location Map"
                  src={GOOGLE_MAPS_EMBED_URL}
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-5 py-3.5">
                <span className="text-xs font-medium text-[#475569]">
                  {SCHOOL_INFO.addressLine1}, Narhe, Pune
                </span>
                <a
                  href={GOOGLE_MAPS_DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1D4ED8] hover:underline"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right: Validated Contact Message Form */}
          <div className="section-reveal lg:col-span-6">
            <div className="rounded-3xl border border-[#1D4ED8]/12 bg-white p-7 shadow-[0_20px_50px_-28px_rgba(29,78,216,0.22)] sm:p-9">
              <h3 className="font-display text-xl font-bold text-[#0F172A]">
                Send a Message
              </h3>
              <p className="mt-1.5 text-sm text-[#64748B]">
                Office hours: {SCHOOL_INFO.timings} ({SCHOOL_INFO.officeHours}).
              </p>

              {sent ? (
                <div className="space-y-5 py-8">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    <Check className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-display text-xl font-bold text-[#0F172A]">
                      Message ready to send
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                      Thank you, {name}. Send this message directly to our Admissions Office on
                      WhatsApp for an immediate reply.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={whatsappFollowup}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-whatsapp inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Send via WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSent(false);
                        setName('');
                        setPhone('');
                        setEmail('');
                        setMessage('');
                      }}
                      className="rounded-full border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      Write Another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block space-y-1.5">
                      <span className="text-xs font-semibold text-slate-700">Full Name</span>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
                      />
                    </label>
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
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block space-y-1.5">
                      <span className="text-xs font-semibold text-slate-700">Email (Optional)</span>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
                      />
                    </label>
                    <label className="block space-y-1.5">
                      <span className="text-xs font-semibold text-slate-700">Topic</span>
                      <select
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
                      >
                        <option>General Enquiry</option>
                        <option>Admissions &amp; Campus Visit</option>
                        <option>Junior College Streams</option>
                        <option>School Transport &amp; Timings</option>
                        <option>Parent Support</option>
                      </select>
                    </label>
                  </div>

                  <label className="block space-y-1.5">
                    <span className="text-xs font-semibold text-slate-700">Message</span>
                    <textarea
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="How can our team help you?"
                      className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
                    />
                  </label>

                  {error && (
                    <p
                      className="rounded-lg bg-red-50 px-3.5 py-2 text-xs font-medium text-red-700"
                      role="alert"
                    >
                      {error}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="submit"
                      className="btn-royal inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Submit Message</span>
                    </button>

                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-whatsapp inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>WhatsApp Direct</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});
