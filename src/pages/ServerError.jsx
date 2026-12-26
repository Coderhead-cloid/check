import React from 'react'
import { Link } from 'react-router-dom'
import { AlertTriangle, Home, Mail, RefreshCw } from 'lucide-react'
import { RevealBlock, SplitHeading } from '../components/Motion'
import Footer from '../components/Footer'
import { SITE_INFO } from '../data/siteData'

export default function ServerError({ standalone = false, onReset }) {
  const handleRetry = () => {
    if (onReset) {
      onReset()
      return
    }
    window.location.reload()
  }

  const card = (
    <div className="glass-card rounded-[2.25rem] p-8 sm:p-14 text-center">
      <div className="inline-flex items-center justify-center rounded-2xl bg-white px-4 py-2.5 shadow-sm border border-black/6 dark:border-white/15 mb-7">
        <img
          src="/assets/logo-full.webp"
          alt="GS Web IT"
          className="h-12 sm:h-14 w-auto object-contain"
        />
      </div>

      <div className="w-12 h-12 rounded-2xl bg-[#c2410c]/10 dark:bg-[#f97316]/20 text-[#c2410c] dark:text-[#fb923c] flex items-center justify-center mx-auto mb-5">
        <AlertTriangle className="w-6 h-6" />
      </div>

      <p className="text-[clamp(4rem,10vw,6.5rem)] font-bold leading-none tracking-[-0.05em] text-[#c2410c] dark:text-[#fb923c]">
        500
      </p>

      {standalone ? (
        <h1 className="mt-3 text-2xl sm:text-4xl font-semibold tracking-tight text-[#1d1d1f] dark:text-white">
          Something went wrong
        </h1>
      ) : (
        <SplitHeading
          as="h1"
          immediate
          delay={0.1}
          className="mt-3 text-2xl sm:text-4xl font-semibold tracking-tight text-[#1d1d1f] dark:text-white"
        >
          Something went wrong
        </SplitHeading>
      )}

      <p className="mt-4 text-sm sm:text-base text-[#6e6e73] dark:text-zinc-400 max-w-md mx-auto leading-relaxed">
        An unexpected error occurred on our side. Please try refreshing the page, or reach out if the issue keeps happening.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={handleRetry}
          className="btn-sheen inline-flex items-center gap-2 rounded-full bg-[#1d1d1f] dark:bg-white hover:bg-[#c2410c] dark:hover:bg-[#fb923c] text-white dark:text-[#111114] dark:hover:text-white px-6 py-3 text-sm font-semibold shadow-lg transition-all duration-300 cursor-pointer"
        >
          <RefreshCw className="w-4 h-4" />
          Reload Page
        </button>

        {standalone ? (
          <a
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/20 text-[#1d1d1f] dark:text-white px-6 py-3 text-sm font-semibold transition-colors"
          >
            <Home className="w-4 h-4" />
            Back to Home
          </a>
        ) : (
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/20 text-[#1d1d1f] dark:text-white px-6 py-3 text-sm font-semibold transition-colors"
          >
            <Home className="w-4 h-4" />
            Back to Home
          </Link>
        )}
      </div>

      <p className="mt-6 text-xs text-[#6e6e73] dark:text-zinc-400">
        Need help?{' '}
        <a
          href={`mailto:${SITE_INFO.displayEmail}`}
          className="inline-flex items-center gap-1 font-semibold text-[#1f4fd1] dark:text-[#60a5fa] hover:underline"
        >
          <Mail className="w-3.5 h-3.5" />
          {SITE_INFO.displayEmail}
        </a>
      </p>
    </div>
  )

  return (
    <div className={standalone ? 'min-h-screen flex items-center justify-center px-4 py-12' : ''}>
      <section className="relative w-full pt-16 sm:pt-24 pb-20 sm:pb-28 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div
          className="orb w-[30rem] h-[30rem] -top-24 left-1/2 -translate-x-1/2 bg-[#c2410c]/14 dark:bg-[#f97316]/20"
          aria-hidden="true"
        />
        <div
          className="orb w-[20rem] h-[20rem] bottom-10 left-8 bg-[#1f4fd1]/10 dark:bg-[#3b82f6]/16"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-2xl mx-auto">
          {standalone ? card : <RevealBlock immediate>{card}</RevealBlock>}
        </div>
      </section>

      {!standalone && <Footer />}
    </div>
  )
}
