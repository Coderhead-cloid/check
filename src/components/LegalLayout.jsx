import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { SplitHeading, RevealBlock } from './Motion'
import Footer from './Footer'
import { SITE_INFO } from '../data/siteData'

export default function LegalLayout({
  eyebrow,
  title,
  subtitle,
  lastUpdated = 'December 23, 2026',
  sections,
}) {
  return (
    <div>
      <section className="relative pt-14 sm:pt-20 pb-10 px-4 sm:px-6 lg:px-8 text-center overflow-hidden">
        <div
          className="orb w-[26rem] h-[26rem] -top-24 left-1/2 -translate-x-1/2 bg-[#1f4fd1]/12 dark:bg-[#3b82f6]/18"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-3xl mx-auto">
          <RevealBlock immediate delay={0.04}>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6e6e73] dark:text-zinc-400 hover:text-[#1f4fd1] dark:hover:text-[#60a5fa] transition-colors mb-5"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Home
            </Link>
          </RevealBlock>
          <RevealBlock immediate delay={0.08}>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1f4fd1] dark:text-[#60a5fa] mb-3">
              {eyebrow}
            </p>
          </RevealBlock>
          <SplitHeading
            as="h1"
            immediate
            delay={0.14}
            className="text-[clamp(2.2rem,5vw,3.75rem)] font-semibold leading-[1.06] tracking-[-0.035em]"
          >
            {title}
          </SplitHeading>
          <RevealBlock immediate delay={0.22}>
            <p className="mt-4 text-base sm:text-lg text-[#6e6e73] dark:text-zinc-400 leading-relaxed">
              {subtitle}
            </p>
            <p className="mt-3 text-xs font-medium text-[#6e6e73] dark:text-zinc-500">
              Last updated: {lastUpdated}
            </p>
          </RevealBlock>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 pb-20 sm:pb-24">
        <div className="max-w-4xl mx-auto">
          <RevealBlock className="glass-card rounded-[2rem] p-7 sm:p-12 space-y-9">
            {sections.map((section, idx) => (
              <div
                key={section.heading}
                className={
                  idx > 0
                    ? 'pt-8 border-t border-black/8 dark:border-white/10'
                    : ''
                }
              >
                <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#1d1d1f] dark:text-white">
                  {section.heading}
                </h2>
                {section.paragraphs?.map((text, pIdx) => (
                  <p
                    key={pIdx}
                    className="mt-3 text-sm sm:text-[15px] text-[#424245] dark:text-zinc-300 leading-relaxed"
                  >
                    {text}
                  </p>
                ))}
                {section.list && (
                  <ul className="mt-3 space-y-2 list-disc list-inside text-sm sm:text-[15px] text-[#424245] dark:text-zinc-300 leading-relaxed">
                    {section.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}

            <div className="pt-8 border-t border-black/8 dark:border-white/10 text-sm text-[#6e6e73] dark:text-zinc-400">
              Questions about this policy? Contact{' '}
              <a
                href={`mailto:${SITE_INFO.displayEmail}`}
                className="font-semibold text-[#1f4fd1] dark:text-[#60a5fa] hover:underline"
              >
                {SITE_INFO.displayEmail}
              </a>{' '}
              or visit our{' '}
              <Link
                to="/contact"
                className="font-semibold text-[#1f4fd1] dark:text-[#60a5fa] hover:underline"
              >
                Contact page
              </Link>
              .
            </div>
          </RevealBlock>
        </div>
      </section>

      <Footer />
    </div>
  )
}
