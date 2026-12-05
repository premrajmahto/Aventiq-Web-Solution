import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import SectionHeader from './SectionHeader';

import clientElena from '../assets/client-elena.jpg';
import clientMarcus from '../assets/client-marcus.jpg';
import clientSophia from '../assets/client-sophia.jpg';

const TESTIMONIALS = [
  {
    id: 'amrita',
    name: 'Amrita Rao',
    role: 'Founder & CEO',
    business: 'Kinetix Financial',
    photo: clientElena,
    rating: 5,
    metric: '+168% Demo Conversions',
    quote:
      'Aventiq completely transformed how enterprise buyers perceive our platform. Within 60 days of launching our new React web experience and technical SEO roadmap, inbound demo bookings more than tripled.',
  },
  {
    id: 'mukesh',
    name: 'Mukesh Khanna',
    role: 'Director of Brand & Growth',
    business: 'Sonora Acoustics',
    photo: clientMarcus,
    rating: 5,
    metric: '4.6x Blended ROAS',
    quote:
      'Rarely do you find a creative agency that obsesses equally over visual craft and acquisition math. Their storefront redesign and Meta & Google Ads scaling took our quarterly revenue to an all-time high.',
  },
  {
    id: 'sophia',
    name: 'Sophia Chen',
    role: 'VP of Marketing',
    business: 'Verve Cloud Systems',
    photo: clientSophia,
    rating: 5,
    metric: '+315% Organic Traffic',
    quote:
      'From discovery through launch, communication was transparent and ahead of schedule. Our Core Web Vitals hit 99/100 and organic search is now our most predictable acquisition channel.',
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [paused]);

  const prevSlide = () => {
    setActive((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const nextSlide = () => {
    setActive((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const current = TESTIMONIALS[active];

  return (
    <section id="testimonials" className="relative bg-[#0B1020]/60 py-24 lg:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Client Voices"
          title="Trusted by High-Growth"
          highlight="Founders & Teams."
          description="Real partnerships, measurable lift, and enduring digital products built alongside ambitious brands."
        />

        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="glass-panel relative mt-14 overflow-hidden rounded-3xl p-7 sm:p-12"
        >
          <Quote className="pointer-events-none absolute top-8 right-8 h-16 w-16 text-white/[0.04]" />

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col gap-8 md:flex-row md:items-center"
            >
              {/* Client Photo */}
              <div className="flex shrink-0 flex-col items-center md:items-start">
                <div className="relative h-24 w-24 overflow-hidden rounded-2xl border border-[#22D3EE]/40 p-1 sm:h-28 sm:w-28">
                  <img
                    src={current.photo}
                    alt={current.name}
                    className="h-full w-full rounded-xl object-cover"
                  />
                </div>
                <span className="mt-3 rounded-full border border-[#22D3EE]/30 bg-[#22D3EE]/10 px-3 py-1 font-mono text-[11px] font-medium text-[#22D3EE]">
                  {current.metric}
                </span>
              </div>

              {/* Feedback & Rating */}
              <div className="flex-1 text-center md:text-left">
                <div className="mb-4 flex items-center justify-center gap-1 md:justify-start">
                  {Array.from({ length: current.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-4 w-4 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>

                <blockquote className="font-display text-lg leading-relaxed font-medium text-white sm:text-xl lg:text-2xl">
                  &ldquo;{current.quote}&rdquo;
                </blockquote>

                <div className="mt-6">
                  <p className="font-display text-base font-bold text-white">
                    {current.name}
                  </p>
                  <p className="text-sm text-[#A1A1AA]">
                    {current.role} at{' '}
                    <span className="text-[#22D3EE]">{current.business}</span>
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Slider Controls */}
          <div className="mt-10 flex items-center justify-between border-t border-white/[0.08] pt-6">
            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActive(idx)}
                  aria-label={`View testimonial from ${item.name}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === active
                      ? 'w-8 bg-gradient-to-r from-[#22D3EE] to-[#4563FF]'
                      : 'w-2 bg-white/20 hover:bg-white/40'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous testimonial"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition hover:border-[#22D3EE]/60 hover:bg-[#4563FF]/25 cursor-pointer"
              >
                <ChevronLeft className="h-4.5 w-4.5" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next testimonial"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition hover:border-[#22D3EE]/60 hover:bg-[#4563FF]/25 cursor-pointer"
              >
                <ChevronRight className="h-4.5 w-4.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
