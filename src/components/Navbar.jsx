import React, { useRef, useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { NAV_LINKS } from '../data/siteData'
import CountryCurrencyPicker from './CountryCurrencyPicker'
import GoogleTranslate, { GoogleTranslateEngine } from './GoogleTranslate'
import ThemeToggle from './ThemeToggle'
import { gsap, useGSAP } from '../lib/gsap'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const navRef = useRef(null)

  useGSAP(
    () => {
      gsap.from(navRef.current, {
        y: -28,
        autoAlpha: 0,
        duration: 0.75,
        ease: 'gsApple',
      })
    },
    { scope: navRef }
  )

  return (
    <header className="sticky top-0 z-[120] px-3 sm:px-6 pt-3 pb-2 pointer-events-none">
      {/* Single persistent Google Translate engine shared by desktop & mobile pickers */}
      <GoogleTranslateEngine />

      <div
        ref={navRef}
        className="glass-nav pointer-events-auto max-w-7xl mx-auto rounded-full px-3 sm:px-4 xl:px-5 h-14 flex items-center justify-between gap-2 sm:gap-3"
      >
        {/* Brand */}
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="flex items-center gap-2.5 shrink-0 group"
        >
          <img
            src="/assets/mark.webp"
            alt="GS Web IT"
            width={30}
            height={30}
            className="w-7.5 h-7.5 rounded-full object-contain bg-white border border-black/8 dark:border-white/20 transition-transform duration-300 group-hover:scale-105"
          />
          <span className="font-semibold tracking-tight text-[15px] text-[#1d1d1f] dark:text-white">
            <span className="text-[#1f4fd1] dark:text-[#60a5fa]">GS</span> Web{' '}
            <span className="text-[#c2410c] dark:text-[#fb923c]">IT</span>
          </span>
        </Link>

        {/* Desktop 6 exact links */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-0.5 xl:gap-1"
        >
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `px-2.5 xl:px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-all duration-200 whitespace-nowrap ${
                  isActive
                    ? 'bg-[#1d1d1f] text-white dark:bg-white dark:text-[#111114] shadow-sm'
                    : 'text-[#424245] dark:text-zinc-300 hover:text-[#1d1d1f] dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Right Controls: Country/Currency Picker + Google Translate + Theme Toggle */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <CountryCurrencyPicker variant="navbar" />

          <div className="hidden md:flex items-center gap-1.5 pl-2 border-l border-black/10 dark:border-white/15">
            <GoogleTranslate variant="navbar" />
            <ThemeToggle variant="navbar" />
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="lg:hidden w-9 h-9 rounded-full flex items-center justify-center bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/20 text-[#1d1d1f] dark:text-white transition-colors cursor-pointer"
          >
            {menuOpen ? <X className="w-4.5 h-4.5" /> : <Menu className="w-4.5 h-4.5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="lg:hidden pointer-events-auto max-w-7xl mx-auto mt-2 glass-nav rounded-3xl p-4 shadow-xl">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `px-4 py-2.5 rounded-2xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#1d1d1f] text-white dark:bg-white dark:text-[#111114]'
                      : 'text-[#1d1d1f] dark:text-zinc-100 hover:bg-black/5 dark:hover:bg-white/10'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
          <div className="md:hidden mt-3 pt-3 border-t border-black/8 dark:border-white/10 flex flex-col gap-3 px-1">
            <div className="flex flex-col gap-2">
              <span className="px-2 text-xs font-medium text-[#6e6e73] dark:text-zinc-400">
                Appearance
              </span>
              <ThemeToggle variant="drawer" />
            </div>
            <div className="flex flex-col gap-2">
              <span className="px-2 text-xs font-medium text-[#6e6e73] dark:text-zinc-400">
                Language
              </span>
              <GoogleTranslate
                variant="drawer"
                onLanguageChange={() => setMenuOpen(false)}
              />
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
