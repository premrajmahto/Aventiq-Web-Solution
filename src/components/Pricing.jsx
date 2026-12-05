import { motion } from 'framer-motion';
import { ArrowRight, Check, Sparkles } from 'lucide-react';
import SectionHeader from './SectionHeader';

/**
 * Editable pricing configuration — update amounts, billing labels, or features here.
 */
export const PRICING_PLANS = [
  {
    id: 'starter',
    name: 'Starter Plan',
    tagline: 'Ideal for startups and growing local businesses establishing authority.',
    price: 'Rs 12,500',
    billing: 'One-time project',
    popular: false,
    features: [
      'Basic Business Website',
      'Responsive Design',
      '5 Pages',
      'Basic SEO',
      'Contact Form',
    ],
  },
  {
    id: 'professional',
    name: 'Professional Plan',
    tagline: 'Built for scaling brands focused on organic search and lead generation.',
    price: 'Rs 20,999',
    billing: 'One-time project',
    popular: true,
    features: [
      'Advanced Website',
      'Responsive Design',
      '10 Pages',
      'On-Page SEO',
      'Speed Optimization',
      'Social Media Integration',
    ],
  },
  {
    id: 'premium',
    name: 'Premium Plan',
    tagline: 'Full-scale custom engineering, e-commerce, and priority growth support.',
    price: 'Rs 35,500',
    billing: 'Custom scope',
    popular: false,
    features: [
      'Custom Website',
      'Advanced SEO',
      'Premium UI/UX',
      'E-commerce Integration',
      'Performance Optimization',
      'Priority Support',
    ],
  },
];

export default function Pricing({ onSelectPlan }) {
  const handleGetStarted = (planName) => {
    if (onSelectPlan) {
      onSelectPlan(planName);
    }
    const el = document.getElementById('contact');
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 82;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section id="pricing" className="relative py-24 lg:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-[480px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#A855F7]/10 blur-[160px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Transparent Packages"
          title="Flexible Plans Tailored to Your"
          highlight="Growth Stage."
          description="Clear deliverables, zero hidden fees, and enterprise-grade craftsmanship across every tier."
        />

        <div className="mt-16 grid gap-7 lg:grid-cols-3 lg:items-stretch">
          {PRICING_PLANS.map((plan, idx) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.09 }}
              className={`relative flex flex-col justify-between rounded-3xl p-8 transition-all duration-300 ${
                plan.popular
                  ? 'glass-panel border-[#4563FF]/60 shadow-[0_24px_70px_-15px_rgba(69,99,255,0.35)] lg:-translate-y-2'
                  : 'glass-card'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#4563FF] via-[#6D5CFF] to-[#A855F7] px-4 py-1 text-xs font-semibold text-white shadow-lg">
                    <Sparkles className="h-3.5 w-3.5" />
                    Most Popular
                  </span>
                </div>
              )}

              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-2xl font-bold text-white">
                    {plan.name}
                  </h3>
                </div>
                <p className="mt-2.5 min-h-[42px] text-sm leading-relaxed text-[#A1A1AA]">
                  {plan.tagline}
                </p>

                <div className="mt-6 flex items-baseline gap-2 border-b border-white/[0.08] pb-6">
                  <span className="font-display text-4xl font-bold tracking-tight text-white">
                    {plan.price}
                  </span>
                  <span className="text-xs font-medium text-[#A1A1AA]">
                    / {plan.billing}
                  </span>
                </div>

                <ul className="mt-7 space-y-3.5">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-sm text-white/90">
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                          plan.popular
                            ? 'bg-[#22D3EE]/20 text-[#22D3EE]'
                            : 'bg-[#4563FF]/20 text-[#4563FF]'
                        }`}
                      >
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => handleGetStarted(plan.name)}
                className={`mt-9 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition cursor-pointer ${
                  plan.popular
                    ? 'btn-primary-glow text-white'
                    : 'border border-white/15 bg-white/[0.04] text-white hover:border-[#4563FF]/60 hover:bg-[#4563FF]/15'
                }`}
              >
                Get Started
                <ArrowRight className="h-4 w-4" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
