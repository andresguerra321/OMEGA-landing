import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { Check, ChevronDown, X } from 'lucide-react';
import {
  EDITORIAL_SPACES,
  LANDING_FAQ,
  PROFILE_ACCESS_NOTES,
  WHATSAPP_MESSAGES,
  formatCop,
  getPlansForProfile,
  whatsappLink,
} from '../../data/catalog';

const PILL_SPRING = { type: 'spring', stiffness: 420, damping: 36, mass: 0.8 };
const EASE_OUT = [0.22, 1, 0.36, 1];

/**
 * Transición numérica suave en COP al alternar entre mensual y anual.
 */
function AnimatedCopPrice({ amount, fallbackLabel, reducedMotion }) {
  const [displayAmount, setDisplayAmount] = useState(amount);
  const prevAmountRef = useRef(amount);

  useEffect(() => {
    const from = prevAmountRef.current;
    prevAmountRef.current = amount;

    if (
      amount === null ||
      from === null ||
      reducedMotion ||
      from === amount ||
      typeof window === 'undefined' ||
      typeof window.requestAnimationFrame !== 'function'
    ) {
      setDisplayAmount(amount);
      return undefined;
    }

    const duration = 260;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now) => {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplayAmount(Math.round(from + (amount - from) * eased));
      if (t < 1) {
        frameId = window.requestAnimationFrame(tick);
      } else {
        setDisplayAmount(amount);
      }
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [amount, reducedMotion]);

  if (displayAmount === null) {
    return <span>{fallbackLabel}</span>;
  }

  return <span className="tabular-nums">{formatCop(displayAmount)}</span>;
}

/**
 * Bloque 6: Planes (Pro destacado / Ultra / Enterprise) + FAQ en acordeón.
 * Borde conic-gradient animado (6 s, único uso) en el plan Pro.
 */
export function PricingSection({ pricingProfile, onChangeProfile }) {
  const [billingCycle, setBillingCycle] = useState('monthly');
  const [openFaq, setOpenFaq] = useState(0);
  const reducedMotion = Boolean(useReducedMotion());
  const gridRef = useRef(null);
  const gridInView = useInView(gridRef, { once: true, amount: 0.15 });

  const plans = getPlansForProfile(pricingProfile, billingCycle);
  const recommendedPlanId = 'PRO';

  return (
    <section
      id="planes"
      className="relative py-12 sm:py-16 px-6 bg-[#05070B] border-t border-white/[0.06] overflow-hidden"
    >
      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="max-w-2xl mb-8">
          <h2 className="font-display text-[32px] sm:text-[40px] lg:text-[64px] font-semibold tracking-[-0.04em] leading-[1.04] text-[#F8FAFC]">
            Planes claros en COP.
          </h2>
          <p className="mt-4 text-[17px] text-[#94A3B8]">
            Elige el plan según tus espacios y volumen mensual.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-start gap-3">
            {/* Filtro por espacio */}
            <div
              role="group"
              aria-label="Filtrar planes por espacio"
              className="omega-debossed inline-flex rounded-2xl p-1"
            >
              {EDITORIAL_SPACES.map((space) => {
                const active = pricingProfile === space.id;
                return (
                  <button
                    key={space.id}
                    type="button"
                    onClick={() => onChangeProfile(space.id)}
                    className={`relative min-h-[44px] rounded-2xl px-4 py-2 text-[14px] font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                      active ? 'text-[#F8FAFC]' : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                    }`}
                  >
                    {active && (
                      <motion.div
                        layoutId="pricing-space-pill"
                        transition={reducedMotion ? { duration: 0 } : PILL_SPRING}
                        className="omega-sculpted absolute inset-0 rounded-2xl"
                      />
                    )}
                    <span className="relative z-10">{space.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Toggle Mensual / Anual */}
            <div
              role="group"
              aria-label="Frecuencia de facturación"
              className="omega-debossed inline-flex rounded-2xl p-1"
            >
              <button
                type="button"
                onClick={() => setBillingCycle('monthly')}
                className={`relative min-h-[44px] rounded-2xl px-4 py-2 text-[14px] font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                  billingCycle === 'monthly'
                    ? 'text-[#F8FAFC]'
                    : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                }`}
              >
                {billingCycle === 'monthly' && (
                  <motion.div
                    layoutId="pricing-cycle-pill"
                    transition={reducedMotion ? { duration: 0 } : PILL_SPRING}
                    className="omega-sculpted absolute inset-0 rounded-2xl"
                  />
                )}
                <span className="relative z-10">Mensual</span>
              </button>

              <button
                type="button"
                onClick={() => setBillingCycle('annual')}
                className={`relative min-h-[44px] rounded-2xl px-4 py-2 text-[14px] font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                  billingCycle === 'annual'
                    ? 'text-[#F8FAFC]'
                    : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                }`}
              >
                {billingCycle === 'annual' && (
                  <motion.div
                    layoutId="pricing-cycle-pill"
                    transition={reducedMotion ? { duration: 0 } : PILL_SPRING}
                    className="omega-sculpted absolute inset-0 rounded-2xl"
                  />
                )}
                <span className="relative z-10">Anual (-17%)</span>
              </button>
            </div>
          </div>

          <p className="mt-4 text-[14px] text-[#94A3B8]">
            {PROFILE_ACCESS_NOTES[pricingProfile]}
          </p>
        </div>

        {/* 3 tarjetas idénticas en radio, borde base y padding */}
        <div
          ref={gridRef}
          key={pricingProfile}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch"
        >
          {plans.map((plan, planIndex) => {
            const isPro = plan.id === 'PRO';
            const isPreselected = plan.id === recommendedPlanId;

            return (
              <article
                key={plan.id}
                data-preselected={isPreselected ? 'true' : 'false'}
                style={{ animationDelay: `${planIndex * 70}ms` }}
                className={`relative rounded-3xl p-6 sm:p-7 flex flex-col bg-[#0B101B] border shadow-[0_24px_64px_-16px_rgba(0,0,0,0.75)] transition-transform duration-300 ease-out motion-safe:hover:-translate-y-1 ${
                  gridInView
                    ? 'motion-safe:animate-[fadeIn_480ms_cubic-bezier(0.22,1,0.36,1)_both]'
                    : 'motion-safe:opacity-0'
                } ${
                  isPreselected && !isPro
                    ? 'border-[#2F6FED]/60'
                    : 'border-white/[0.08] hover:border-[#2F6FED]/40'
                }`}
              >
                {/* Único uso de conic-gradient animado (6 s) en el borde del plan Pro */}
                {isPro && (
                  <div
                    aria-hidden="true"
                    className="omega-orb-ring-mask pointer-events-none absolute inset-0 rounded-3xl overflow-hidden"
                  >
                    <div
                      className="omega-orb-spin absolute -inset-1/2"
                      style={{
                        background:
                          'conic-gradient(from 0deg, transparent 0deg, rgba(47,111,237,0.85) 60deg, rgba(248,250,252,0.4) 95deg, transparent 140deg, transparent 360deg)',
                      }}
                    />
                  </div>
                )}

                <div className="relative z-10 flex flex-col flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-[24px] font-semibold tracking-[-0.03em] text-[#F8FAFC]">
                      {plan.name}
                    </h3>
                    {isPreselected && (
                      <span className="text-[14px] font-medium text-[#2F6FED]">
                        Para tu espacio
                      </span>
                    )}
                  </div>

                  <p className="mt-2 text-[15px] text-[#94A3B8]">
                    {plan.tagline}
                  </p>

                  <div className="mt-4 pb-4 border-b border-white/[0.08]">
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-display text-[40px] font-semibold tracking-[-0.04em] text-[#F8FAFC] tabular-nums">
                        <AnimatedCopPrice
                          amount={plan.numericPrice}
                          fallbackLabel={plan.displayPrice}
                          reducedMotion={reducedMotion}
                        />
                      </span>
                      <span className="text-[15px] text-[#94A3B8]">{plan.unitLabel}</span>
                    </div>
                    <p className="mt-1.5 text-[14px] text-[#94A3B8]">{plan.subtext}</p>
                  </div>

                  <ul className="mt-4 space-y-2.5 flex-1">
                    {plan.features.map((feature, featureIndex) => (
                      <li
                        key={feature.text}
                        style={{ animationDelay: `${planIndex * 70 + 140 + featureIndex * 60}ms` }}
                        className={`flex items-start gap-3 text-[15px] ${
                          gridInView
                            ? 'motion-safe:animate-[fadeIn_420ms_cubic-bezier(0.22,1,0.36,1)_both]'
                            : 'motion-safe:opacity-0'
                        } ${feature.included ? 'text-[#F8FAFC]' : 'text-[#94A3B8]'}`}
                      >
                        {feature.included ? (
                          <Check
                            className="w-4 h-4 text-[#2F6FED] shrink-0 mt-1"
                            strokeWidth={2}
                            aria-hidden="true"
                          />
                        ) : (
                          <X
                            className="w-4 h-4 text-[#94A3B8] shrink-0 mt-1"
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                        )}
                        <span>{feature.text}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={whatsappLink(WHATSAPP_MESSAGES.plan(plan.name))}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Consultar plan ${plan.name}, se abre en una pestaña nueva`}
                    className={`mt-6 inline-flex items-center justify-center w-full min-h-[44px] rounded-2xl px-5 text-[15px] font-medium transition-transform duration-150 active:scale-[0.98] ${
                      isPro
                        ? 'bg-[#2F6FED] hover:bg-[#3B7BF2] text-[#FFFFFF] shadow-[0_0_32px_rgba(47,111,237,0.38),inset_0_1px_0_rgba(255,255,255,0.22)]'
                        : 'bg-white/[0.06] hover:bg-white/[0.1] border border-white/[0.12] text-[#F8FAFC]'
                    }`}
                  >
                    Consultar plan {plan.name}
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* FAQ en acordeón con animación de altura (máx. 4 preguntas) */}
        <div className="mt-12 max-w-3xl">
          <h3 className="font-display text-[24px] sm:text-[40px] font-semibold tracking-[-0.04em] text-[#F8FAFC] mb-6">
            Preguntas frecuentes
          </h3>

          <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {LANDING_FAQ.slice(0, 4).map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full min-h-[56px] py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-display text-[17px] sm:text-[18px] font-medium tracking-[-0.02em] text-[#F8FAFC]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#94A3B8] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#F8FAFC]' : ''
                      }`}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={reducedMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={reducedMotion ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: EASE_OUT }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 text-[16px] text-[#94A3B8] leading-[1.6] max-w-[65ch]">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
