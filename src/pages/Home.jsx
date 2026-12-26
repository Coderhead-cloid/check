import React, { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Check,
  Sparkles,
  Snowflake,
  Code2,
  Palette,
  Layers,
  TrendingUp,
  ShieldCheck,
} from 'lucide-react'
import { SERVICES, PRICING_PLANS } from '../data/siteData'
import { useCurrency } from '../context/CurrencyContext'
import {
  SplitHeading,
  FlipSwitchText,
  RevealBlock,
  StaggerGrid,
  TiltGlassCard,
} from '../components/Motion'
import CTA from '../components/CTA'
import Footer from '../components/Footer'
import { gsap, useGSAP } from '../lib/gsap'

const SERVICE_ICONS = {
  'web-development': Code2,
  'web-design': Palette,
  wordpress: Layers,
  'digital-marketing': TrendingUp,
  support: ShieldCheck,
}

export default function Home() {
  const { region } = useCurrency()
  const heroRef = useRef(null)
  const [selectedOptions, setSelectedOptions] = useState({
    basic: 'design-dev',
    standard: 'design-dev',
  })

  const featuredService = SERVICES[0]
  const otherServices = SERVICES.slice(1)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.to('.hero-float', {
          y: -10,
          duration: 3.2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          stagger: 0.4,
        })
      })
      return () => mm.revert()
    },
    { scope: heroRef }
  )

  return (
    <div>
      {/* 1. Apple-Inspired Hero Section */}
      <section ref={heroRef} className="relative pt-14 sm:pt-20 lg:pt-24 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="orb w-[34rem] h-[34rem] -top-28 left-1/2 -translate-x-1/2 bg-[#1f4fd1]/14 dark:bg-[#3b82f6]/20" aria-hidden="true" />
        <div className="orb w-[22rem] h-[22rem] top-24 right-4 bg-[#c2410c]/10 dark:bg-[#f97316]/16" aria-hidden="true" />

        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <SplitHeading
            as="h1"
            immediate
            delay={0.12}
            className="text-[clamp(2.65rem,6vw,5.25rem)] font-semibold leading-[1.03] tracking-[-0.04em] text-[#1d1d1f] dark:text-[#f5f5f7] max-w-5xl mx-auto"
          >
            Crafting digital experiences that feel{' '}
            <FlipSwitchText
              words={['effortless.', 'iconic.', 'ultra-fast.', 'built to grow.']}
              className="text-[#1f4fd1] dark:text-[#60a5fa] border-b-[3px] border-[#1f4fd1]/35 dark:border-[#60a5fa]/45"
              hold={2.3}
              initialDelay={1.8}
            />
          </SplitHeading>

          <RevealBlock immediate delay={0.28}>
            <p className="mt-6 text-lg sm:text-xl text-[#6e6e73] dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed font-normal">
              Apple-inspired design clarity, frosted glass aesthetics, and high-speed engineering built to turn visitors into lasting customers.
            </p>
          </RevealBlock>

          <RevealBlock immediate delay={0.38} className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              to="/contact"
              className="btn-sheen inline-flex items-center gap-2 rounded-full bg-[#1d1d1f] dark:bg-white hover:bg-[#1f4fd1] dark:hover:bg-[#3b82f6] text-white dark:text-[#111114] dark:hover:text-white px-7 py-3.5 text-sm font-semibold shadow-lg transition-all duration-300 hover:-translate-y-0.5"
            >
              Start a project
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/templates"
              className="inline-flex items-center gap-2 rounded-full glass-card px-7 py-3.5 text-sm font-semibold text-[#1d1d1f] dark:text-white"
            >
              Explore templates
            </Link>
          </RevealBlock>

          {/* Subtle Apple-style hero showcase panel */}
          <RevealBlock immediate delay={0.48} className="mt-14 sm:mt-16 max-w-5xl mx-auto">
            <div className="glass-card rounded-[2rem] p-3 sm:p-4 relative">
              <div className="relative rounded-[1.5rem] overflow-hidden aspect-[16/9] sm:aspect-[21/10] bg-[#0f172a]">
                <img
                  src="/assets/img/hero-home.webp"
                  alt="GS Web IT modern design and development workspace"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-4 text-left">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.14em] text-white/75 font-semibold">
                      Precision Engineering
                    </p>
                    <p className="text-lg sm:text-2xl font-semibold text-white tracking-tight">
                      Designed for speed. Built to last.
                    </p>
                  </div>
                  <div className="flex gap-2.5">
                    <span className="hero-float px-3.5 py-2 rounded-2xl bg-white/18 backdrop-blur-xl border border-white/25 text-white text-xs font-semibold">
                      &lt; 1.5s Load
                    </span>
                    <span className="hero-float px-3.5 py-2 rounded-2xl bg-white/18 backdrop-blur-xl border border-white/25 text-white text-xs font-semibold">
                      100% Responsive
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* 2. Services Section — 50% / 50% Bento Grid */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-12">
            <div>
              <RevealBlock>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1f4fd1] dark:text-[#60a5fa] mb-3">
                  Services
                </p>
              </RevealBlock>
              <SplitHeading
                as="h2"
                className="text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.08]"
              >
                Everything you need to stand out online.
              </SplitHeading>
            </div>
            <RevealBlock>
              <Link
                to="/services"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1f4fd1] dark:text-[#60a5fa] hover:text-[#163ba3] dark:hover:text-blue-300 transition-colors"
              >
                View all services
                <ArrowRight className="w-4 h-4" />
              </Link>
            </RevealBlock>
          </div>

          <StaggerGrid className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-6 items-stretch">
            {/* Left 50%: 1 Large Featured Card for Website Development */}
            <TiltGlassCard className="anim-card rounded-[2rem] p-7 sm:p-9 flex flex-col justify-between overflow-hidden group min-h-[26rem] lg:min-h-[34rem]">
              <div>
                <div className="flex items-center justify-between gap-3 mb-6">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1f4fd1]/10 dark:bg-[#3b82f6]/20 text-[#1f4fd1] dark:text-[#60a5fa] text-xs font-semibold">
                    <Code2 className="w-3.5 h-3.5" />
                    {featuredService.tag}
                  </span>
                </div>
                <h3 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#1d1d1f] dark:text-white">
                  {featuredService.title}
                </h3>
                <p className="mt-4 text-base text-[#6e6e73] dark:text-zinc-400 leading-relaxed max-w-lg">
                  {featuredService.description}
                </p>
                <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#1d1d1f] dark:text-zinc-200">
                  {featuredService.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#1f4fd1] dark:text-[#60a5fa] shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 relative rounded-2xl overflow-hidden aspect-[16/9] border border-black/6 dark:border-white/10">
                <img
                  src={featuredService.image}
                  alt={featuredService.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </TiltGlassCard>

            {/* Right 50%: 4 Smaller Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-6">
              {otherServices.map((svc) => {
                const Icon = SERVICE_ICONS[svc.id] || Sparkles
                return (
                  <TiltGlassCard
                    key={svc.id}
                    className="anim-card rounded-[1.75rem] p-6 sm:p-7 flex flex-col justify-between group"
                  >
                    <div>
                      <div className="w-11 h-11 rounded-2xl bg-[#1f4fd1]/10 dark:bg-[#3b82f6]/20 text-[#1f4fd1] dark:text-[#60a5fa] flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="text-xl font-semibold tracking-tight text-[#1d1d1f] dark:text-white">
                        {svc.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-[#6e6e73] dark:text-zinc-400 leading-relaxed">
                        {svc.short}
                      </p>
                    </div>
                    <Link
                      to="/services"
                      className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1f4fd1] dark:text-[#60a5fa] group-hover:gap-2.5 transition-all"
                    >
                      Learn more
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </TiltGlassCard>
                )
              })}
            </div>
          </StaggerGrid>
        </div>
      </section>

      {/* 3. Our Pricing — 3-Card Winter Sale Grid (Basic, Standard, Custom) */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
            <RevealBlock className="mb-4">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-red-500/10 dark:bg-red-500/20 text-red-600 dark:text-red-400 border border-red-500/20 text-xs font-semibold uppercase tracking-[0.12em]">
                <Snowflake className="w-3.5 h-3.5" />
                Winter Sale Live
              </span>
            </RevealBlock>
            <SplitHeading
              as="h2"
              className="text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.08]"
            >
              Our Pricing
            </SplitHeading>
            <RevealBlock>
              <p className="mt-4 text-base sm:text-lg text-[#6e6e73] dark:text-zinc-400 leading-relaxed">
                Straightforward Winter Sale pricing—pick Web Design only or Web Design + Development inside your plan.
              </p>
            </RevealBlock>
          </div>

          <StaggerGrid className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch max-w-6xl mx-auto">
            {PRICING_PLANS.map((plan) => {
              const isCustom = plan.id === 'custom'
              const isFeatured = plan.highlight
              const hasOptions = Array.isArray(plan.options) && plan.options.length > 0
              const activeOptionId = selectedOptions[plan.id] || plan.defaultOption
              const activeOption = hasOptions
                ? plan.options.find((opt) => opt.id === activeOptionId) || plan.options[0]
                : null

              const priceInfo = hasOptions
                ? activeOption.prices[region.currency] || activeOption.prices.USD
                : null
              const displayedPrice = hasOptions
                ? priceInfo.sale
                : plan.prices[region.currency] || plan.prices.USD
              const specs = hasOptions ? activeOption.specs : plan.specs
              const specsHeading = hasOptions ? activeOption.specsHeading : plan.specsHeading

              const topBadge = hasOptions
                ? isFeatured
                  ? `${plan.badge} • ${activeOption.discount}`
                  : activeOption.discount
                : plan.badge

              const subjectValue = hasOptions
                ? `${plan.name} — ${activeOption.label} (${displayedPrice}, Winter Sale)`
                : `${plan.name} (${displayedPrice} Pricing)`

              return (
                <div
                  key={plan.id}
                  className={`anim-card relative rounded-2xl p-6 sm:p-7 flex flex-col transition-all duration-300 hover:-translate-y-1 ${
                    isFeatured
                      ? 'bg-gradient-to-b from-[#2f1c6a] via-[#170f2f] to-[#0d0a1a] text-white border border-[#673de6]/45 shadow-2xl shadow-[#2f1c6a]/30'
                      : 'bg-white dark:bg-[#141418] text-[#1d1d1f] dark:text-white border border-[#dad9e2] dark:border-white/12 shadow-[0_6px_28px_-14px_rgba(15,23,42,0.12)]'
                  }`}
                >
                  {/* Top-Right Pill Badge */}
                  <div className="flex justify-end mb-3 min-h-[1.625rem]">
                    {topBadge && (
                      <span
                        className={`inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-semibold tracking-tight ${
                          isFeatured
                            ? 'bg-[#673de6]/30 text-[#d7c8ff] border border-[#8c6dff]/30'
                            : 'bg-[#ebe4ff] dark:bg-[#673de6]/20 text-[#5b32d6] dark:text-[#c7b3ff]'
                        }`}
                      >
                        {topBadge}
                      </span>
                    )}
                  </div>

                  {/* Plan Name & Subtitle */}
                  <div>
                    <h3
                      className={`text-xl font-bold tracking-tight leading-snug ${
                        isFeatured ? 'text-white' : 'text-[#1d1d1f] dark:text-white'
                      }`}
                    >
                      {plan.name}
                    </h3>
                    <p
                      className={`text-[13px] mt-1 leading-relaxed min-h-[2.6rem] ${
                        isFeatured ? 'text-white/80' : 'text-[#4f4e5c] dark:text-zinc-400'
                      }`}
                    >
                      {plan.subtitle}
                    </p>
                  </div>

                  {/* Price Stack (Slashed Original in Red Above Big Bold Sale Price) */}
                  <div className="mt-5 min-h-[4.25rem] flex flex-col justify-end">
                    {hasOptions ? (
                      <span
                        className={`text-sm font-medium line-through decoration-red-500 decoration-2 leading-none mb-1.5 ${
                          isFeatured ? 'text-white/60' : 'text-[#6d6d7a] dark:text-zinc-400'
                        }`}
                      >
                        {priceInfo.original}
                      </span>
                    ) : (
                      <span
                        className={`text-sm font-medium leading-none mb-1.5 ${
                          isFeatured ? 'text-white/60' : 'text-[#6d6d7a] dark:text-zinc-400'
                        }`}
                      >
                        {plan.priceNote}
                      </span>
                    )}
                    <div className="flex items-baseline gap-1.5">
                      <span
                        className={`text-[2.35rem] font-bold tracking-tight leading-none ${
                          isFeatured ? 'text-white' : 'text-[#1d1d1f] dark:text-white'
                        }`}
                      >
                        {displayedPrice}
                      </span>
                      {!isCustom && (
                        <span
                          className={`text-sm font-medium ${
                            isFeatured ? 'text-white/70' : 'text-[#6d6d7a] dark:text-zinc-400'
                          }`}
                        >
                          /project
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Compact Radio Selector (Web Design vs Web Design + Dev) */}
                  {hasOptions ? (
                    <div
                      role="radiogroup"
                      aria-label={`${plan.name} package options`}
                      className={`mt-4 grid grid-cols-2 gap-1.5 p-1 rounded-lg border ${
                        isFeatured
                          ? 'bg-white/[0.06] border-white/15'
                          : 'bg-[#f4f3f9] dark:bg-white/[0.04] border-[#e2e0ec] dark:border-white/10'
                      }`}
                    >
                      {plan.options.map((opt) => {
                        const isSelected = opt.id === activeOption.id
                        return (
                          <label
                            key={opt.id}
                            className={`flex items-center justify-center gap-1.5 rounded-md px-2 py-2 text-[11.5px] font-semibold cursor-pointer transition-all duration-200 select-none ${
                              isSelected
                                ? isFeatured
                                  ? 'bg-[#673de6] text-white shadow-sm'
                                  : 'bg-white dark:bg-[#22222a] text-[#1d1d1f] dark:text-white shadow-sm border border-black/8 dark:border-white/10'
                                : isFeatured
                                  ? 'text-white/70 hover:text-white'
                                  : 'text-[#5b5a69] dark:text-zinc-400 hover:text-[#1d1d1f] dark:hover:text-white'
                            }`}
                          >
                            <input
                              type="radio"
                              name={`pricing-${plan.id}`}
                              value={opt.id}
                              checked={isSelected}
                              onChange={() =>
                                setSelectedOptions((prev) => ({
                                  ...prev,
                                  [plan.id]: opt.id,
                                }))
                              }
                              className="sr-only"
                            />
                            <span
                              className={`w-3.5 h-3.5 rounded-full border-[1.5px] flex items-center justify-center shrink-0 ${
                                isSelected
                                  ? isFeatured
                                    ? 'border-white'
                                    : 'border-[#673de6] dark:border-[#a78bfa]'
                                  : isFeatured
                                    ? 'border-white/45'
                                    : 'border-[#8d8c9a] dark:border-zinc-500'
                              }`}
                            >
                              {isSelected && (
                                <span
                                  className={`w-1.5 h-1.5 rounded-full ${
                                    isFeatured ? 'bg-white' : 'bg-[#673de6] dark:bg-[#a78bfa]'
                                  }`}
                                />
                              )}
                            </span>
                            <span className="truncate">
                              {opt.id === 'design' ? 'Design Only' : 'Design + Dev'}
                            </span>
                          </label>
                        )
                      })}
                    </div>
                  ) : (
                    <div className="mt-4 h-[42px] flex items-center">
                      <span
                        className={`text-[12px] font-medium px-2.5 py-1 rounded-md border ${
                          isFeatured
                            ? 'text-white/75 border-white/15 bg-white/[0.05]'
                            : 'text-[#5b5a69] dark:text-zinc-400 border-[#e2e0ec] dark:border-white/10 bg-[#f4f3f9] dark:bg-white/[0.04]'
                        }`}
                      >
                        Full Custom Architecture &amp; Quote
                      </span>
                    </div>
                  )}

                  {/* Full-Width Hostinger-Style CTA Button */}
                  <Link
                    to="/contact"
                    state={{ selectedSubject: subjectValue }}
                    className={`mt-5 w-full inline-flex items-center justify-center rounded-lg py-3 px-4 text-sm font-semibold transition-all duration-200 ${
                      isFeatured
                        ? 'bg-[#673de6] hover:bg-[#572fd1] text-white shadow-lg shadow-[#673de6]/30'
                        : 'bg-white dark:bg-transparent hover:bg-[#1d1d1f] dark:hover:bg-white text-[#1d1d1f] dark:text-white hover:text-white dark:hover:text-[#111114] border-[1.5px] border-[#1d1d1f] dark:border-white/70'
                    }`}
                  >
                    {plan.ctaLabel}
                  </Link>

                  {/* Subtle Caption Under Button */}
                  <p
                    className={`mt-3 text-[12px] leading-relaxed min-h-[2.25rem] ${
                      isFeatured ? 'text-white/60' : 'text-[#6d6d7a] dark:text-zinc-400'
                    }`}
                  >
                    {plan.note}
                  </p>

                  {/* Divider & Feature List */}
                  <div
                    className={`mt-6 pt-6 border-t flex-1 ${
                      isFeatured ? 'border-white/12' : 'border-[#e6e5ee] dark:border-white/10'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 mb-4">
                      <span
                        className={`w-6 h-6 rounded-md flex items-center justify-center shrink-0 ${
                          isFeatured
                            ? 'bg-white/10 text-[#d7c8ff]'
                            : 'bg-[#f4f3f9] dark:bg-white/10 text-[#1d1d1f] dark:text-white'
                        }`}
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                      </span>
                      <span
                        className={`text-[13px] font-semibold ${
                          isFeatured ? 'text-white' : 'text-[#1d1d1f] dark:text-white'
                        }`}
                      >
                        {specsHeading}
                      </span>
                    </div>

                    <ul className="space-y-3 text-[13px]">
                      {specs.map((spec) => (
                        <li key={spec} className="flex items-start gap-2.5">
                          <Check
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              isFeatured
                                ? 'text-[#00b090]'
                                : 'text-[#1d1d1f] dark:text-[#60a5fa]'
                            }`}
                          />
                          <span
                            className={`leading-snug ${
                              isFeatured ? 'text-white/90' : 'text-[#2f2e3a] dark:text-zinc-300'
                            }`}
                          >
                            {spec}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* 4. Global CTA + 5. Global Footer */}
      <CTA />
      <Footer />
    </div>
  )
}
