import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, Code2, Palette, Layers, TrendingUp, ShieldCheck } from 'lucide-react'
import { SERVICES } from '../data/siteData'
import { SplitHeading, RevealBlock, StaggerGrid, TiltGlassCard } from '../components/Motion'
import CTA from '../components/CTA'
import Footer from '../components/Footer'

const ICONS = {
  'web-development': Code2,
  'web-design': Palette,
  wordpress: Layers,
  'digital-marketing': TrendingUp,
  support: ShieldCheck,
}

export default function Services() {
  return (
    <div>
      {/* Hero */}
      <section className="relative pt-16 sm:pt-24 pb-12 px-4 sm:px-6 lg:px-8 text-center overflow-hidden">
        <div className="orb w-[28rem] h-[28rem] -top-24 left-1/2 -translate-x-1/2 bg-[#1f4fd1]/12 dark:bg-[#3b82f6]/18" aria-hidden="true" />
        <div className="relative z-10 max-w-4xl mx-auto">
          <RevealBlock immediate delay={0.05}>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1f4fd1] dark:text-[#60a5fa] mb-4">
              Our Expertise
            </p>
          </RevealBlock>
          <SplitHeading
            as="h1"
            immediate
            delay={0.12}
            className="text-[clamp(2.5rem,5.5vw,4.5rem)] font-semibold leading-[1.05] tracking-[-0.035em]"
          >
            Know more about our services
          </SplitHeading>
          <RevealBlock immediate delay={0.25}>
            <p className="mt-5 text-lg text-[#6e6e73] dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed">
              Every service is crafted with Apple-level precision—clean code, calm visual hierarchy, smooth GSAP animations, and measurable business clarity.
            </p>
          </RevealBlock>
        </div>
      </section>

      {/* Apple-Style Card Grid */}
      <section className="px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="max-w-7xl mx-auto">
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((svc, idx) => {
              const Icon = ICONS[svc.id] || Code2
              return (
                <TiltGlassCard
                  key={svc.id}
                  className={`anim-card rounded-[2rem] overflow-hidden flex flex-col group ${
                    idx === 0 ? 'md:col-span-2 lg:col-span-2' : ''
                  }`}
                >
                  <div className="relative aspect-[16/9] overflow-hidden bg-slate-100 dark:bg-zinc-900">
                    <img
                      src={svc.image}
                      alt={svc.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/85 dark:bg-black/65 backdrop-blur-md text-[11px] font-semibold text-[#1d1d1f] dark:text-white shadow-sm border border-transparent dark:border-white/15">
                      {svc.tag}
                    </span>
                  </div>

                  <div className="p-7 sm:p-8 flex flex-col flex-1">
                    <div className="w-11 h-11 rounded-2xl bg-[#1f4fd1]/10 dark:bg-[#3b82f6]/20 text-[#1f4fd1] dark:text-[#60a5fa] flex items-center justify-center mb-5">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h2 className="text-2xl font-semibold tracking-tight text-[#1d1d1f] dark:text-white">
                      {svc.title}
                    </h2>
                    <p className="mt-3 text-sm sm:text-base text-[#6e6e73] dark:text-zinc-400 leading-relaxed">
                      {svc.description}
                    </p>
                    <ul className="mt-5 space-y-2.5 text-sm text-[#1d1d1f] dark:text-zinc-200">
                      {svc.features.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-[#1f4fd1] dark:text-[#60a5fa] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <Link
                      to="/contact"
                      state={{ selectedSubject: `Service Inquiry — ${svc.title}` }}
                      className="mt-auto pt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1f4fd1] dark:text-[#60a5fa] hover:gap-2.5 transition-all"
                    >
                      Inquire about {svc.title}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </TiltGlassCard>
              )
            })}
          </StaggerGrid>
        </div>
      </section>

      <CTA />
      <Footer />
    </div>
  )
}
