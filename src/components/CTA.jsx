import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { RevealBlock, FlipSwitchText, SplitHeading } from './Motion'
import { SITE_INFO } from '../data/siteData'

export default function CTA() {
  return (
    <section className="px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
      <div className="max-w-7xl mx-auto">
        <RevealBlock className="glass-dark relative overflow-hidden rounded-[2rem] sm:rounded-[2.5rem] px-7 py-14 sm:px-14 sm:py-20">
          {/* Ambient glow orbs */}
          <div
            className="orb w-80 h-80 -top-24 -right-16 bg-[#1f4fd1]/45"
            aria-hidden="true"
          />
          <div
            className="orb w-64 h-64 -bottom-24 left-12 bg-[#c2410c]/30"
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-9">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-300 mb-4">
                Start your next project
              </p>
              <SplitHeading
                as="h2"
                className="text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.08] text-white"
              >
                Build something{' '}
                <FlipSwitchText
                  words={['faster.', 'sharper.', 'timeless.', 'unstoppable.']}
                  className="text-amber-400 border-b-2 border-amber-400/50"
                  hold={2.5}
                />
              </SplitHeading>
              <p className="mt-4 text-base sm:text-lg text-white/75 leading-relaxed max-w-xl">
                Partner with GS Web IT for calm, Apple-inspired design, ultra-fast engineering, and transparent pricing tailored to your region.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/contact"
                className="btn-sheen inline-flex items-center gap-2 rounded-full bg-white text-[#1d1d1f] hover:bg-blue-50 px-6 py-3.5 text-sm font-semibold transition-transform duration-300 hover:-translate-y-0.5"
              >
                Start a conversation
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={`mailto:${SITE_INFO.displayEmail}`}
                className="inline-flex items-center rounded-full border border-white/25 bg-white/10 hover:bg-white/18 text-white px-6 py-3.5 text-sm font-medium backdrop-blur-md transition-colors"
              >
                {SITE_INFO.displayEmail}
              </a>
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  )
}
