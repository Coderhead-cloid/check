import React from 'react'
import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin } from 'lucide-react'
import { LEGAL_LINKS, NAV_LINKS, SERVICES, SITE_INFO } from '../data/siteData'
import { useCurrency } from '../context/CurrencyContext'

export default function Footer() {
  const { region, setShowModal } = useCurrency()

  return (
    <footer className="border-t border-black/8 dark:border-white/10 bg-white/60 dark:bg-[#111115]/75 backdrop-blur-xl mt-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-14">
        {/* Top Mobile/Compact Layout (< lg): 2 concise blocks + inline meta */}
        <div className="lg:hidden space-y-6">
          {/* Block 1: Brand + Region */}
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-2 min-w-0">
              <Link
                to="/"
                className="inline-flex items-center justify-center rounded-xl bg-white px-2.5 py-1.5 shadow-sm border border-black/6 dark:border-white/15"
                aria-label="GS Web IT home"
              >
                <img
                  src="/assets/logo-full.webp"
                  alt="GS Web IT — Web Development Solutions"
                  className="h-8 w-auto object-contain"
                />
              </Link>
              <p className="text-xs text-[#6e6e73] dark:text-zinc-400 leading-relaxed max-w-[26ch]">
                Fast, refined websites crafted to convert and scale.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowModal(true)}
              className="shrink-0 inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1.5 rounded-full bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/20 text-[#1d1d1f] dark:text-zinc-100 transition-colors cursor-pointer"
            >
              {region.symbol} {region.currency}
            </button>
          </div>

          {/* Block 2: Compact 2-Column Links (Pages | Services) */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-5 pt-5 border-t border-black/8 dark:border-white/10">
            <div>
              <h4 className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#1d1d1f] dark:text-white mb-2.5">
                Pages
              </h4>
              <ul className="space-y-1.5">
                {NAV_LINKS.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-[13px] text-[#6e6e73] dark:text-zinc-400 hover:text-[#1d1d1f] dark:hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#1d1d1f] dark:text-white mb-2.5">
                Services
              </h4>
              <ul className="space-y-1.5">
                {SERVICES.map((svc) => (
                  <li key={svc.id}>
                    <Link
                      to="/services"
                      className="text-[13px] text-[#6e6e73] dark:text-zinc-400 hover:text-[#1d1d1f] dark:hover:text-white transition-colors"
                    >
                      {svc.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Compact Contact Strip */}
          <div className="pt-4 border-t border-black/8 dark:border-white/10 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#6e6e73] dark:text-zinc-400">
            <a
              href={`mailto:${SITE_INFO.displayEmail}`}
              className="inline-flex items-center gap-1.5 hover:text-[#1d1d1f] dark:hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#1f4fd1] dark:text-[#60a5fa]" />
              {SITE_INFO.displayEmail}
            </a>
            <a
              href={`tel:${SITE_INFO.phones[0].replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-1.5 hover:text-[#1d1d1f] dark:hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#1f4fd1] dark:text-[#60a5fa]" />
              {SITE_INFO.phones[0]}
            </a>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#c2410c] dark:text-[#fb923c]" />
              {SITE_INFO.location}
            </span>
          </div>

          {/* Inline Legal + Copyright */}
          <div className="pt-4 border-t border-black/8 dark:border-white/10 space-y-2.5 text-[11px] text-[#6e6e73] dark:text-zinc-400">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
              {LEGAL_LINKS.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="hover:text-[#1d1d1f] dark:hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="flex items-center justify-between gap-2">
              <span>© 2026 {SITE_INFO.brand}. All rights reserved.</span>
              <a
                href={SITE_INFO.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium hover:text-[#1d1d1f] dark:hover:text-white transition-colors shrink-0"
              >
                @gswebit
              </a>
            </div>
          </div>
        </div>

        {/* Desktop Layout (lg+): Balanced 5-Column Apple-Style Footer */}
        <div className="hidden lg:block">
          <div className="grid grid-cols-12 gap-10">
            {/* Brand */}
            <div className="space-y-4 col-span-3">
              <Link
                to="/"
                className="inline-flex items-center justify-center rounded-2xl bg-white px-3.5 py-2 shadow-sm border border-black/6 dark:border-white/15 hover:scale-[1.02] transition-transform"
                aria-label="GS Web IT home"
              >
                <img
                  src="/assets/logo-full.webp"
                  alt="GS Web IT — Web Development Solutions"
                  className="h-12 w-auto object-contain"
                />
              </Link>
              <p className="text-sm text-[#6e6e73] dark:text-zinc-400 leading-relaxed max-w-xs">
                Modern web development and digital services agency crafting refined, fast, conversion-focused digital experiences.
              </p>
              <button
                type="button"
                onClick={() => setShowModal(true)}
                className="inline-flex items-center gap-2 text-xs font-medium px-3 py-1.5 rounded-full bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/20 text-[#1d1d1f] dark:text-zinc-100 transition-colors cursor-pointer"
              >
                Region: {region.label} ({region.symbol} {region.currency})
              </button>
            </div>

            {/* Navigation */}
            <div className="col-span-2">
              <h4 className="text-xs font-semibold uppercase tracking-[0.1em] text-[#1d1d1f] dark:text-white mb-4">
                Pages
              </h4>
              <ul className="space-y-2.5">
                {NAV_LINKS.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-sm text-[#6e6e73] dark:text-zinc-400 hover:text-[#1d1d1f] dark:hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="col-span-2">
              <h4 className="text-xs font-semibold uppercase tracking-[0.1em] text-[#1d1d1f] dark:text-white mb-4">
                Services
              </h4>
              <ul className="space-y-2.5">
                {SERVICES.map((svc) => (
                  <li key={svc.id}>
                    <Link
                      to="/services"
                      className="text-sm text-[#6e6e73] dark:text-zinc-400 hover:text-[#1d1d1f] dark:hover:text-white transition-colors"
                    >
                      {svc.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div className="col-span-2">
              <h4 className="text-xs font-semibold uppercase tracking-[0.1em] text-[#1d1d1f] dark:text-white mb-4">
                Legal
              </h4>
              <ul className="space-y-2.5">
                {LEGAL_LINKS.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-sm text-[#6e6e73] dark:text-zinc-400 hover:text-[#1d1d1f] dark:hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="col-span-3">
              <h4 className="text-xs font-semibold uppercase tracking-[0.1em] text-[#1d1d1f] dark:text-white mb-4">
                Contact
              </h4>
              <ul className="space-y-3 text-sm text-[#6e6e73] dark:text-zinc-400">
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#1f4fd1] dark:text-[#60a5fa] shrink-0" />
                  <a
                    href={`mailto:${SITE_INFO.displayEmail}`}
                    className="hover:text-[#1d1d1f] dark:hover:text-white transition-colors"
                  >
                    {SITE_INFO.displayEmail}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-[#1f4fd1] dark:text-[#60a5fa] shrink-0 mt-0.5" />
                  <span>{SITE_INFO.phones.join(' · ')}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-[#c2410c] dark:text-[#fb923c] shrink-0" />
                  <span>{SITE_INFO.location}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-black/8 dark:border-white/10 flex items-center justify-between gap-3 text-xs text-[#6e6e73] dark:text-zinc-400">
            <span>© 2026 {SITE_INFO.brand}. All rights reserved.</span>
            <a
              href={SITE_INFO.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1d1d1f] dark:hover:text-white transition-colors"
            >
              Instagram @gswebit
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
