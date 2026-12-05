import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  Globe,
  Layers,
  Sparkles,
  TrendingUp,
  Zap,
} from 'lucide-react';

export default function Hero() {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 82;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen overflow-hidden pt-28 pb-20 lg:pt-36 lg:pb-28"
    >
      {/* Ambient Background Layers */}
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-70" />
      <motion.div
        animate={{
          scale: [1, 1.12, 1],
          opacity: [0.35, 0.5, 0.35],
        }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-32 left-1/4 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[#4563FF]/25 blur-[130px]"
      />
      <motion.div
        animate={{
          scale: [1.08, 0.96, 1.08],
          opacity: [0.25, 0.4, 0.25],
        }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-1/4 right-0 h-[460px] w-[460px] rounded-full bg-[#A855F7]/20 blur-[140px]"
      />
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-[320px] w-[640px] -translate-x-1/2 rounded-full bg-[#22D3EE]/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Editorial Copy & CTAs */}
          <div className="lg:col-span-6">
            {/* Trust Indicator */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 backdrop-blur-md"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#22D3EE]/15 text-[#22D3EE]">
                <Sparkles className="h-3 w-3" />
              </span>
              <span className="text-xs font-medium tracking-wide text-white/90 sm:text-sm">
                Creative Solutions. Measurable Growth.
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.6rem] lg:leading-[1.08]"
            >
              Transforming Ideas Into{' '}
              <span className="text-gradient">Powerful Digital Experiences.</span>
            </motion.h1>

            {/* Supporting Copy */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.2 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg"
            >
              We build stunning websites and result-driven digital marketing strategies
              that help businesses grow, attract customers, and dominate online.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.3 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="btn-primary-glow inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white cursor-pointer sm:text-base"
              >
                Start Your Project
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('portfolio')}
                className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:border-[#22D3EE]/50 hover:bg-white/[0.08] cursor-pointer sm:text-base"
              >
                Explore Our Work
                <ArrowUpRight className="h-4 w-4 text-[#22D3EE] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </motion.div>

            {/* Micro Proof Bar */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.42 }}
              className="mt-11 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/[0.08] pt-7"
            >
              {[
                { label: 'Conversion-Focused UX', icon: Zap },
                { label: '99/100 Speed Standards', icon: Globe },
                { label: 'Full-Funnel Growth', icon: TrendingUp },
              ].map(({ label, icon: Icon }) => (
                <div key={label} className="flex items-center gap-2 text-xs text-[#A1A1AA] sm:text-sm">
                  <Icon className="h-4 w-4 text-[#22D3EE]" />
                  <span>{label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: 3D-Inspired Visual Composition & Floating UI Mockups */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-6"
          >
            {/* Outer Orbital Ring */}
            <div className="pointer-events-none absolute -inset-6 rounded-[2.5rem] border border-white/[0.05] bg-gradient-to-br from-[#4563FF]/10 via-transparent to-[#A855F7]/10 blur-2xl" />

            <div className="relative mx-auto max-w-xl">
              {/* Primary Browser / Agency Growth Dashboard Mockup */}
              <div className="glass-panel relative overflow-hidden rounded-3xl p-5 shadow-[0_30px_90px_rgba(0,0,0,0.65)] sm:p-6">
                {/* Browser Top Chrome */}
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                    <span className="ml-3 rounded-md bg-white/[0.05] px-2.5 py-0.5 font-mono text-[11px] text-[#A1A1AA]">
                      aventiq.solution/growth-engine
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    LIVE CAMPAIGN
                  </span>
                </div>

                {/* Inner Dashboard Grid */}
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/[0.07] bg-[#080B16]/75 p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-[#A1A1AA]">
                        Organic & Paid Revenue
                      </span>
                      <BarChart3 className="h-4 w-4 text-[#22D3EE]" />
                    </div>
                    <div className="mt-2 flex items-baseline gap-2">
                      <span className="font-display text-2xl font-bold text-white">
                        Rs 184,920
                      </span>
                      <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[11px] font-medium text-emerald-300">
                        +142%
                      </span>
                    </div>
                    {/* Animated Sparkline Bars */}
                    <div className="mt-4 flex h-16 items-end gap-1.5">
                      {[34, 48, 42, 65, 58, 78, 72, 92, 88, 100].map((h, i) => (
                        <motion.div
                          key={i}
                          initial={{ height: 0 }}
                          animate={{ height: `${h}%` }}
                          transition={{ duration: 0.7, delay: 0.45 + i * 0.05 }}
                          className={`flex-1 rounded-t-md ${
                            i >= 8
                              ? 'bg-gradient-to-t from-[#4563FF] to-[#22D3EE]'
                              : 'bg-white/12'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Brand Experience Preview Card */}
                  <div className="flex flex-col justify-between rounded-2xl border border-white/[0.07] bg-gradient-to-br from-[#101729] to-[#080B16] p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-[#A1A1AA]">
                        Web Performance
                      </span>
                      <Layers className="h-4 w-4 text-[#A855F7]" />
                    </div>

                    <div className="my-3 flex items-center gap-4">
                      <div className="relative flex h-16 w-16 shrink-0 items-center justify-center">
                        <svg className="h-16 w-16 -rotate-90" viewBox="0 0 36 36">
                          <circle
                            cx="18"
                            cy="18"
                            r="15.5"
                            fill="none"
                            stroke="rgba(255,255,255,0.08)"
                            strokeWidth="3"
                          />
                          <motion.circle
                            cx="18"
                            cy="18"
                            r="15.5"
                            fill="none"
                            stroke="url(#scoreGrad)"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeDasharray="97.4"
                            initial={{ strokeDashoffset: 97.4 }}
                            animate={{ strokeDashoffset: 3 }}
                            transition={{ duration: 1.2, delay: 0.5 }}
                          />
                          <defs>
                            <linearGradient id="scoreGrad" x1="0" y1="0" x2="1" y2="1">
                              <stop offset="0%" stopColor="#22D3EE" />
                              <stop offset="100%" stopColor="#4563FF" />
                            </linearGradient>
                          </defs>
                        </svg>
                        <span className="absolute font-display text-base font-bold text-white">
                          99
                        </span>
                      </div>

                      <div className="space-y-1.5 text-xs">
                        <div className="flex items-center gap-1.5 text-white">
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#22D3EE]" />
                          <span>SEO Ready Architecture</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-[#A1A1AA]">
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#4563FF]" />
                          <span>Sub-0.8s First Paint</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-white/[0.06] pt-2.5 text-[11px] text-[#A1A1AA]">
                      <span>Conversion Rate</span>
                      <span className="font-mono font-semibold text-[#22D3EE]">4.86% Avg</span>
                    </div>
                  </div>
                </div>

                {/* Bottom Campaign Pipeline Row */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/[0.07] bg-[#080B16]/70 px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-2">
                      {['#4563FF', '#22D3EE', '#A855F7'].map((color, idx) => (
                        <div
                          key={idx}
                          style={{ backgroundColor: color }}
                          className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#080B16] text-[10px] font-bold text-white"
                        >
                          {['UX', 'SEO', 'ADS'][idx]}
                        </div>
                      ))}
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-white">
                        Full-Stack Launch & Growth Pod
                      </p>
                      <p className="text-[11px] text-[#A1A1AA]">
                        Design + Engineering + Paid Media synced
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full border border-[#4563FF]/35 bg-[#4563FF]/15 px-3 py-1 font-mono text-[11px] text-[#22D3EE]">
                    3.8x Avg ROAS
                  </span>
                </div>
              </div>

              {/* Floating UI Card — Top Right */}
              <motion.div
                animate={{ y: [-6, 6, -6] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                className="glass-panel absolute -top-6 -right-3 hidden rounded-2xl px-4 py-3 shadow-2xl sm:block lg:-right-6"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#22D3EE]/20 to-[#4563FF]/25 text-[#22D3EE]">
                    <TrendingUp className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <p className="text-[11px] text-[#A1A1AA]">Qualified Leads</p>
                    <p className="font-display text-sm font-bold text-white">
                      +312% <span className="font-normal text-[#22D3EE]">QoQ</span>
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Floating UI Card — Bottom Left */}
              <motion.div
                animate={{ y: [6, -6, 6] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="glass-panel absolute -bottom-6 -left-3 hidden rounded-2xl px-4 py-3 shadow-2xl sm:block lg:-left-6"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#A855F7]/25 to-[#4563FF]/25 text-[#A855F7]">
                    <Sparkles className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <p className="text-[11px] text-[#A1A1AA]">3D & Motion UI</p>
                    <p className="font-display text-sm font-bold text-white">
                      Bespoke Agency Craft
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
