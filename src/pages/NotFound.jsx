import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Compass, Home, Mail } from 'lucide-react'
import { RevealBlock, SplitHeading } from '../components/Motion'
import Footer from '../components/Footer'

export default function NotFound() {
  return (
    <div>
      <section className="relative pt-16 sm:pt-24 pb-20 sm:pb-28 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div
          className="orb w-[30rem] h-[30rem] -top-24 left-1/2 -translate-x-1/2 bg-[#1f4fd1]/14 dark:bg-[#3b82f6]/20"
          aria-hidden="true"
        />
        <div
          className="orb w-[20rem] h-[20rem] bottom-10 right-8 bg-[#c2410c]/10 dark:bg-[#f97316]/16"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-2xl mx-auto text-center">
          <RevealBlock immediate className="glass-card rounded-[2.25rem] p-8 sm:p-14">
            <div className="inline-flex items-center justify-center rounded-2xl bg-white px-4 py-2.5 shadow-sm border border-black/6 dark:border-white/15 mb-7">
              <img
                src="/assets/logo-full.webp"
                alt="GS Web IT"
                className="h-12 sm:h-14 w-auto object-contain"
              />
            </div>

            <div className="w-12 h-12 rounded-2xl bg-[#1f4fd1]/10 dark:bg-[#3b82f6]/20 text-[#1f4fd1] dark:text-[#60a5fa] flex items-center justify-center mx-auto mb-5">
              <Compass className="w-6 h-6" />
            </div>

            <p className="text-[clamp(4rem,10vw,6.5rem)] font-bold leading-none tracking-[-0.05em] text-[#1f4fd1] dark:text-[#60a5fa]">
              404
            </p>

            <SplitHeading
              as="h1"
              immediate
              delay={0.1}
              className="mt-3 text-2xl sm:text-4xl font-semibold tracking-tight text-[#1d1d1f] dark:text-white"
            >
              Page not found
            </SplitHeading>

            <p className="mt-4 text-sm sm:text-base text-[#6e6e73] dark:text-zinc-400 max-w-md mx-auto leading-relaxed">
              The page you're looking for may have been moved, renamed, or no longer exists.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/"
                className="btn-sheen inline-flex items-center gap-2 rounded-full bg-[#1d1d1f] dark:bg-white hover:bg-[#1f4fd1] dark:hover:bg-[#3b82f6] text-white dark:text-[#111114] dark:hover:text-white px-6 py-3 text-sm font-semibold shadow-lg transition-all duration-300"
              >
                <Home className="w-4 h-4" />
                Back to Home
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/20 text-[#1d1d1f] dark:text-white px-6 py-3 text-sm font-semibold transition-colors"
              >
                <Mail className="w-4 h-4" />
                Contact Us
              </Link>
            </div>

            <button
              type="button"
              onClick={() => window.history.back()}
              className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-[#6e6e73] dark:text-zinc-400 hover:text-[#1d1d1f] dark:hover:text-white transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Go back to previous page
            </button>
          </RevealBlock>
        </div>
      </section>

      <Footer />
    </div>
  )
}
