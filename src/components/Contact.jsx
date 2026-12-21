import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
} from 'lucide-react';
import SectionHeader from './SectionHeader';

const FORM_ENDPOINT = 'https://formsubmit.co/ajax/dizitaleraa@gmail.com';

const SERVICE_OPTIONS = [
  'Website Development',
  'Digital Marketing',
  'SEO Optimization',
  'Social Media Marketing',
  'Meta Ads & Google Ads',
  'Graphic Design & Branding',
  'Starter Plan',
  'Professional Plan',
  'Premium Plan',
];

export default function Contact({ preselectedTopic }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: 'Website Development',
    details: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [honey, setHoney] = useState('');

  useEffect(() => {
    if (preselectedTopic) {
      setFormData((prev) => ({
        ...prev,
        service: preselectedTopic,
      }));
    }
  }, [preselectedTopic]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (honey) return;

    const name = formData.name.trim();
    const email = formData.email.trim();
    const phone = formData.phone.trim();
    const company = formData.company.trim();
    const details = formData.details.trim();

    if (!name || !email || !details) {
      setError('Please fill in your name, email address, and project details.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    setIsSubmitting(true);

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          phone: phone || 'Not provided',
          company: company || 'Not provided',
          service: formData.service,
          message: details,
          _subject: `New Project Inquiry: ${formData.service} - ${name}`,
          _url: window.location.href,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      const data = await response.json().catch(() => null);
      const isSuccess =
        response.ok &&
        data !== null &&
        (data.success === true || data.success === 'true');

      if (!isSuccess) {
        throw new Error(
          data?.message || 'Unable to send inquiry right now. Please try again.'
        );
      }

      setSubmitted(true);
    } catch (err) {
      setError(
        err?.message ||
          'Something went wrong while sending your inquiry. Please try again or reach out via WhatsApp.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({
      name: '',
      email: '',
      phone: '',
      company: '',
      service: preselectedTopic || 'Website Development',
      details: '',
    });
  };

  return (
    <section id="contact" className="relative bg-[#0B1020]/70 py-24 lg:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="pointer-events-none absolute right-0 bottom-0 h-[420px] w-[420px] rounded-full bg-[#4563FF]/15 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Start a Conversation"
          title="Ready to Build Something"
          highlight="Extraordinary?"
          description="Tell us about your brand, timeline, and goals. Our senior strategists respond within 24 hours with an actionable game plan."
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-12">
          {/* Left Column: Direct Contact Channels + Map Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="space-y-6 lg:col-span-5"
          >
            <div className="glass-panel rounded-3xl p-7">
              <h3 className="font-display text-xl font-bold text-white">
                Direct Agency Channels
              </h3>
              <p className="mt-2 text-sm text-[#A1A1AA]">
                Prefer a quick chat? Reach our growth team directly via WhatsApp, email, or phone.
              </p>

              <div className="mt-6 space-y-4">
                <a
                  href="mailto:hello@aventiq.studio"
                  className="flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-[#080B16]/70 p-4 transition hover:border-[#22D3EE]/45"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#22D3EE]/15 text-[#22D3EE]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs text-[#A1A1AA]">Email Address</p>
                    <p className="text-sm font-semibold text-white">aventiqwebsolution@gmail.com</p>
                  </div>
                </a>

                <a
                  href="tel:+91 8239-988-743"
                  className="flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-[#080B16]/70 p-4 transition hover:border-[#4563FF]/45"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#4563FF]/15 text-[#4563FF]">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs text-[#A1A1AA]">Phone Number</p>
                    <p className="text-sm font-semibold text-white">+91 8239-988-743</p>
                  </div>
                </a>

                <div className="flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-[#080B16]/70 p-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#A855F7]/15 text-[#A855F7]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs text-[#A1A1AA]">Business Location</p>
                    <p className="text-sm font-semibold text-white">
                      Road No. 6 , Haider Ali , Kokar , Ranchi , Jhrkahnd , India
                    </p>
                  </div>
                </div>
              </div>

              <a
                href="https://wa.me/+918239988743"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-emerald-500 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_30px_-8px_rgba(16,185,129,0.6)] transition hover:-translate-y-0.5 hover:bg-emerald-400"
              >
                <MessageCircle className="h-4.5 w-4.5" />
                Chat on WhatsApp Instantly
              </a>
            </div>

            {/* Interactive Google Maps Integration Placeholder */}
            <div className="glass-card relative overflow-hidden rounded-3xl p-5">
              <div className="relative h-52 w-full overflow-hidden rounded-2xl border border-white/10 bg-[#070B14]">
                {/* Stylized dark architectural map grid */}
                <div
                  className="absolute inset-0 opacity-40"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, rgba(69,99,255,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(69,99,255,0.22) 1px, transparent 1px)',
                    backgroundSize: '28px 28px',
                  }}
                />
                <svg
                  className="absolute inset-0 h-full w-full opacity-35"
                  viewBox="0 0 400 220"
                  fill="none"
                >
                  <path d="M0 70 L400 105" stroke="#22D3EE" strokeWidth="1.5" strokeDasharray="4 4" />
                  <path d="M120 0 L155 220" stroke="#4563FF" strokeWidth="2" />
                  <path d="M265 0 L240 220" stroke="#A855F7" strokeWidth="1.5" />
                  <path d="M0 155 L400 140" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />
                </svg>

                {/* Location Pin */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div className="relative flex flex-col items-center">
                    <span className="absolute -inset-3 animate-ping rounded-full bg-[#22D3EE]/35" />
                    <div className="relative flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#22D3EE] bg-[#080B16] text-[#22D3EE] shadow-[0_0_25px_rgba(34,211,238,0.6)]">
                      <Navigation className="h-4 w-4" />
                    </div>
                    <span className="mt-2 rounded-full border border-white/15 bg-[#080B16]/90 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                      Aventiq Web Solution HQ • Kokar RNC
                    </span>
                  </div>
                </div>

                {/* Google Maps External Link */}
                <a
                  href="https://maps.app.goo.gl/ZbV5AHHLXVzjEpLt5"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#080B16]/90 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md transition hover:border-[#22D3EE]/60 hover:text-[#22D3EE]"
                >
                  Open Google Maps
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Project Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="glass-panel rounded-3xl p-7 sm:p-10 lg:col-span-7"
          >
            {submitted ? (
              <div className="flex min-h-[430px] flex-col items-center justify-center text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-400/30 bg-emerald-500/15 text-emerald-400">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="mt-6 font-display text-2xl font-bold text-white">
                  Inquiry Received, {formData.name}!
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-[#A1A1AA]">
                  Thank you for reaching out regarding{' '}
                  <span className="font-semibold text-[#22D3EE]">{formData.service}</span>.
                  Our strategy team will review your project brief and reply to{' '}
                  <span className="text-white">{formData.email}</span> within one business day.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-8 rounded-full border border-white/15 bg-white/[0.05] px-6 py-2.5 text-sm font-semibold text-white transition hover:border-[#22D3EE]/50 cursor-pointer"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <input
                  type="text"
                  name="_honey"
                  value={honey}
                  onChange={(e) => setHoney(e.target.value)}
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    Request a Free Strategy Call &amp; Quote
                  </h3>
                  <p className="mt-1.5 text-sm text-[#A1A1AA]">
                    Share your goals below and we&apos;ll prepare a custom roadmap.
                  </p>
                </div>

                {error && (
                  <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
                    {error}
                  </div>
                )}

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="mb-2 block text-xs font-medium uppercase tracking-wider text-[#A1A1AA]">
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Prem Raj"
                      className="w-full rounded-xl border border-white/10 bg-[#080B16]/80 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-[#4563FF] focus:outline-none focus:ring-1 focus:ring-[#4563FF]"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="mb-2 block text-xs font-medium uppercase tracking-wider text-[#A1A1AA]">
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="info@aventiq.com"
                      className="w-full rounded-xl border border-white/10 bg-[#080B16]/80 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-[#4563FF] focus:outline-none focus:ring-1 focus:ring-[#4563FF]"
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-phone" className="mb-2 block text-xs font-medium uppercase tracking-wider text-[#A1A1AA]">
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+19 (823) 998-8743"
                      className="w-full rounded-xl border border-white/10 bg-[#080B16]/80 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-[#4563FF] focus:outline-none focus:ring-1 focus:ring-[#4563FF]"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-company" className="mb-2 block text-xs font-medium uppercase tracking-wider text-[#A1A1AA]">
                      Company Name
                    </label>
                    <input
                      id="contact-company"
                      name="company"
                      type="text"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="Avntiq Solution"
                      className="w-full rounded-xl border border-white/10 bg-[#080B16]/80 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-[#4563FF] focus:outline-none focus:ring-1 focus:ring-[#4563FF]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-service" className="mb-2 block text-xs font-medium uppercase tracking-wider text-[#A1A1AA]">
                    Service Required
                  </label>
                  <select
                    id="contact-service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-white/10 bg-[#080B16] px-4 py-3 text-sm text-white focus:border-[#4563FF] focus:outline-none focus:ring-1 focus:ring-[#4563FF]"
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt} className="bg-[#080B16] text-white">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-details" className="mb-2 block text-xs font-medium uppercase tracking-wider text-[#A1A1AA]">
                    Project Details *
                  </label>
                  <textarea
                    id="contact-details"
                    name="details"
                    rows={4}
                    required
                    value={formData.details}
                    onChange={handleChange}
                    placeholder="Tell us about your project scope, target launch timeline, and key objectives..."
                    className="w-full resize-none rounded-xl border border-white/10 bg-[#080B16]/80 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-[#4563FF] focus:outline-none focus:ring-1 focus:ring-[#4563FF]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary-glow inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-4 text-sm font-semibold text-white cursor-pointer disabled:cursor-not-allowed disabled:opacity-70 sm:text-base"
                >
                  {isSubmitting ? (
                    <>
                      Sending Inquiry...
                      <Loader2 className="h-4 w-4 animate-spin" />
                    </>
                  ) : (
                    <>
                      Send Project Inquiry
                      <Send className="h-4 w-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
