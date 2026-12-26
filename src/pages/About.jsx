import React from 'react'
import { Link } from 'react-router-dom'
import { Sparkles, Target, Zap, MapPin, Mail, Phone, ArrowRight } from 'lucide-react'
import { SITE_INFO } from '../data/siteData'
import { SplitHeading, RevealBlock, StaggerGrid, TiltGlassCard } from '../components/Motion'
import CTA from '../components/CTA'
import Footer from '../components/Footer'

const PRINCIPLES = [
  {
    icon: Sparkles,
    title: 'Clarity over clutter',
    text: 'Inspired by timeless product design, every pixel earns its place with generous breathing room and sharp hierarchy.',
  },
  {
    icon: Zap,
    title: 'Performance first',
    text: 'Clean code and lightweight assets so your website loads fast on every phone, tablet, and desktop screen.',
  },
  {
    icon: Target,
    title: 'Direct partnership',
    text: 'Work directly with the builders who design, code, and care about your final launch outcome.',
  },
]

export default function About() {
  return (
    <div>
      {/* Hero */}
      <section className="relative pt-16 sm:pt-24 pb-12 px-4 sm:px-6 lg:px-8 text-center overflow-hidden">
        <div className="orb w-[28rem] h-[28rem] -top-24 left-1/2 -translate-x-1/2 bg-[#1f4fd1]/12 dark:bg-[#3b82f6]/18" aria-hidden="true" />
        <div className="relative z-10 max-w-4xl mx-auto">
          <RevealBlock immediate delay={0.05}>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1f4fd1] dark:text-[#60a5fa] mb-4">
              About GS Web IT
            </p>
          </RevealBlock>
          <SplitHeading
            as="h1"
            immediate
            delay={0.12}
            className="text-[clamp(2.5rem,5.5vw,4.5rem)] font-semibold leading-[1.05] tracking-[-0.035em]"
          >
            Know more about us
          </SplitHeading>
          <RevealBlock immediate delay={0.25}>
            <p className="mt-5 text-lg text-[#6e6e73] dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed">
              An independent web development and digital services studio obsessed with calm design, speed, and real craftsmanship.
            </p>
          </RevealBlock>
        </div>
      </section>

      {/* Founders Section — Gopal (Left) & Suyash Arya (Right) */}
      <section className="px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <RevealBlock>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1f4fd1] dark:text-[#60a5fa] mb-2">
                Meet the Founders
              </p>
            </RevealBlock>
            <SplitHeading
              as="h2"
              className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#1d1d1f] dark:text-white leading-[1.08]"
            >
              The minds behind {SITE_INFO.brand}
            </SplitHeading>
          </div>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
            {/* Left Side — Gopal */}
            <TiltGlassCard className="anim-card rounded-[2.25rem] p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="relative rounded-[1.75rem] overflow-hidden bg-[radial-gradient(ellipse_at_50%_28%,#e3ebf7_0%,#bdd0ea_54%,#93aecf_100%)] dark:bg-[radial-gradient(ellipse_at_50%_28%,#304466_0%,#1c273c_58%,#0f1623_100%)] aspect-[4/5] shadow-[0_22px_45px_-18px_rgba(15,23,42,0.38)] border border-black/10 dark:border-white/15 pt-5 px-3 flex items-end justify-center">
                  <img
                    src="/assets/img/gopal.png"
                    alt="Gopal — Co-Founder, GS Web IT"
                    className="w-full h-full object-contain object-bottom drop-shadow-[0_18px_28px_rgba(15,23,42,0.36)]"
                  />
                  <div className="absolute inset-0 shadow-[inset_0_0_38px_rgba(15,23,42,0.16)] pointer-events-none" />
                  <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/55 via-black/15 to-transparent pointer-events-none" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/18 backdrop-blur-md border border-white/25 text-white text-[11px] font-semibold">
                      Co-Founder
                    </span>
                    <span className="text-[11px] font-medium text-white/85">
                      {SITE_INFO.brand}
                    </span>
                  </div>
                </div>

                <div className="mt-6">
                  <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#1d1d1f] dark:text-white">
                    Gopal
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#6e6e73] dark:text-zinc-400">
                    Co-Founder at {SITE_INFO.brand}
                  </p>
                  <p className="mt-3 text-sm sm:text-base text-[#424245] dark:text-zinc-300 leading-relaxed">
                    Building clean, scalable, and high-performing web experiences with a focus on quality, speed, and lasting client partnerships.
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-black/8 dark:border-white/10">
                <Link
                  to="/contact"
                  state={{ selectedSubject: 'Project Inquiry — With Gopal' }}
                  className="btn-sheen w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#1d1d1f] dark:bg-white hover:bg-[#1f4fd1] dark:hover:bg-[#3b82f6] text-white dark:text-[#111114] dark:hover:text-white px-6 py-3 text-sm font-semibold shadow-lg transition-all duration-300 hover:-translate-y-0.5"
                >
                  Connect with Gopal
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </TiltGlassCard>

            {/* Right Side — Suyash Arya */}
            <TiltGlassCard className="anim-card rounded-[2.25rem] p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="relative rounded-[1.75rem] overflow-hidden bg-[radial-gradient(ellipse_at_50%_28%,#f5ebe4_0%,#e2cdc2_54%,#c8aba0_100%)] dark:bg-[radial-gradient(ellipse_at_50%_28%,#4c3b3d_0%,#2b2023_58%,#161013_100%)] aspect-[4/5] shadow-[0_22px_45px_-18px_rgba(45,28,22,0.38)] border border-black/10 dark:border-white/15 pt-5 px-3 flex items-end justify-center">
                  <img
                    src="/assets/img/suyash-arya.png"
                    alt="Suyash Arya — Co-Founder, GS Web IT"
                    className="w-full h-full object-contain object-bottom drop-shadow-[0_18px_28px_rgba(45,28,22,0.36)]"
                  />
                  <div className="absolute inset-0 shadow-[inset_0_0_38px_rgba(45,28,22,0.16)] pointer-events-none" />
                  <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/55 via-black/15 to-transparent pointer-events-none" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/18 backdrop-blur-md border border-white/25 text-white text-[11px] font-semibold">
                      Co-Founder
                    </span>
                    <span className="text-[11px] font-medium text-white/85">
                      {SITE_INFO.brand}
                    </span>
                  </div>
                </div>

                <div className="mt-6">
                  <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#1d1d1f] dark:text-white">
                    Suyash Arya
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#6e6e73] dark:text-zinc-400">
                    Co-Founder &amp; Builder at {SITE_INFO.brand}
                  </p>
                  <p className="mt-3 text-sm sm:text-base text-[#424245] dark:text-zinc-300 leading-relaxed">
                    Leading design, development, and client delivery at {SITE_INFO.brand}—focused on crafting fast, clean, and modern digital experiences.
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-black/8 dark:border-white/10">
                <Link
                  to="/contact"
                  state={{ selectedSubject: 'Project Inquiry — With Suyash Arya' }}
                  className="btn-sheen w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#1d1d1f] dark:bg-white hover:bg-[#1f4fd1] dark:hover:bg-[#3b82f6] text-white dark:text-[#111114] dark:hover:text-white px-6 py-3 text-sm font-semibold shadow-lg transition-all duration-300 hover:-translate-y-0.5"
                >
                  Connect with Suyash
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </TiltGlassCard>
          </StaggerGrid>

          {/* Shared Studio Details Strip */}
          <RevealBlock className="mt-6 glass-card rounded-2xl px-6 py-4 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-sm">
            <div className="flex items-center gap-2 text-[#1d1d1f] dark:text-zinc-200">
              <MapPin className="w-4 h-4 text-[#1f4fd1] dark:text-[#60a5fa] shrink-0" />
              <span>{SITE_INFO.location}</span>
            </div>
            <a
              href={`mailto:${SITE_INFO.displayEmail}`}
              className="flex items-center gap-2 text-[#1d1d1f] dark:text-zinc-200 hover:text-[#1f4fd1] dark:hover:text-[#60a5fa] transition-colors"
            >
              <Mail className="w-4 h-4 text-[#1f4fd1] dark:text-[#60a5fa] shrink-0" />
              <span>{SITE_INFO.displayEmail}</span>
            </a>
            {SITE_INFO.phones?.map((phone) => (
              <a
                key={phone}
                href={`tel:${phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-2 text-[#1d1d1f] dark:text-zinc-200 hover:text-[#1f4fd1] dark:hover:text-[#60a5fa] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#1f4fd1] dark:text-[#60a5fa] shrink-0" />
                <span>{phone}</span>
              </a>
            ))}
            {SITE_INFO.instagram && (
              <a
                href={SITE_INFO.instagram}
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-[#1f4fd1] dark:text-[#60a5fa] hover:underline"
              >
                Instagram
              </a>
            )}
          </RevealBlock>
        </div>
      </section>

      {/* Story Section — Clean Narrative Placeholder */}
      <section className="px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="max-w-4xl mx-auto">
          <RevealBlock className="glass-card rounded-[2.25rem] p-8 sm:p-14">
            <div className="inline-flex items-center justify-center rounded-2xl bg-white px-4 py-2.5 shadow-sm border border-black/6 dark:border-white/15 mb-6">
              <img
                src="/assets/logo-full.webp"
                alt="GS Web IT — Web Development Solutions"
                className="h-12 sm:h-14 w-auto object-contain"
              />
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#c2410c] dark:text-[#fb923c] mb-3">
              Our Origin
            </p>
            <SplitHeading
              as="h2"
              className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#1d1d1f] dark:text-white"
            >
              The story of how we found it
            </SplitHeading>

            {/* Replace the paragraphs below with your exact founder's story */}
            <div className="mt-7 space-y-5 text-base sm:text-lg text-[#424245] dark:text-zinc-300 leading-relaxed border-l-2 border-[#1f4fd1]/35 dark:border-[#60a5fa]/45 pl-6">
              <p>
                [Insert Opening Paragraph — Share the moment, curiosity, or challenge that sparked the idea for GS Web IT and why you decided to build websites differently.]
              </p>
              <p>
                [Insert Turning Point — Describe the early projects, late nights, lessons learned, and how your vision evolved into a full web development and digital services agency.]
              </p>
              <p>
                [Insert Today &amp; Vision — Close with what drives GS Web IT today and how you help brands grow with clean design, speed, and genuine dedication.]
              </p>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* Principles */}
      <section className="px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="max-w-6xl mx-auto">
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PRINCIPLES.map((item) => {
              const Icon = item.icon
              return (
                <TiltGlassCard key={item.title} className="anim-card rounded-[1.75rem] p-7">
                  <div className="w-11 h-11 rounded-2xl bg-[#1f4fd1]/10 dark:bg-[#3b82f6]/20 text-[#1f4fd1] dark:text-[#60a5fa] flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-semibold tracking-tight text-[#1d1d1f] dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#6e6e73] dark:text-zinc-400 leading-relaxed">
                    {item.text}
                  </p>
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
