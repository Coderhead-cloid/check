import React, { useEffect, useMemo, useRef, useState } from 'react'
import { ChevronDown, Search, Check } from 'lucide-react'
import { COUNTRY_OPTIONS, useCurrency } from '../context/CurrencyContext'

/**
 * Single searchable glassmorphic Country + Flag + Currency dropdown
 * powered by react-country-flag-currency-picker's dataset & SVG flags.
 * Fully React 19 compatible (no legacy string refs).
 */
export default function CountryCurrencyPicker({
  variant = 'navbar',
  onSelected,
}) {
  const { countryCode, region, selectCountry } = useCurrency()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const rootRef = useRef(null)
  const searchRef = useRef(null)

  const isModal = variant === 'modal'

  useEffect(() => {
    if (!open) return
    const t = setTimeout(() => searchRef.current?.focus(), 40)

    const onClickOutside = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        setOpen(false)
      }
    }
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }

    document.addEventListener('mousedown', onClickOutside)
    document.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(t)
      document.removeEventListener('mousedown', onClickOutside)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return COUNTRY_OPTIONS
    return COUNTRY_OPTIONS.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q) ||
        item.pricing.currency.toLowerCase().includes(q)
    )
  }, [query])

  const handlePick = (code) => {
    selectCountry(code)
    setOpen(false)
    setQuery('')
    onSelected?.(code)
  }

  return (
    <div ref={rootRef} className={`relative ${isModal ? 'w-full' : 'inline-block'}`}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`flex items-center justify-between gap-2 transition-all cursor-pointer ${
          isModal
            ? 'w-full px-4 py-3.5 rounded-2xl bg-white/75 dark:bg-white/10 backdrop-blur-xl border border-black/10 dark:border-white/15 hover:border-[#1f4fd1]/45 dark:hover:border-[#60a5fa]/50 shadow-sm'
            : 'px-2.5 py-1.5 rounded-full bg-white/75 dark:bg-white/10 backdrop-blur-md border border-black/10 dark:border-white/15 hover:border-[#1f4fd1]/40 dark:hover:border-[#60a5fa]/50 text-xs font-medium'
        }`}
      >
        <span className="flex items-center gap-2 min-w-0">
          <img
            src={`/flags/${countryCode.toLowerCase()}.svg`}
            alt={region.countryName}
            width={isModal ? 22 : 17}
            height={isModal ? 16 : 12}
            className="rounded-[3px] object-cover shrink-0 shadow-[0_0_0_1px_rgba(0,0,0,0.08)]"
          />
          {isModal ? (
            <span className="flex flex-col text-left min-w-0">
              <span className="text-sm font-semibold text-[#1d1d1f] dark:text-white truncate">
                {region.countryName}
              </span>
              <span className="text-xs text-[#6e6e73] dark:text-zinc-400">
                Pricing in {region.currency} ({region.symbol})
              </span>
            </span>
          ) : (
            <span className="text-[12px] font-semibold text-[#1d1d1f] dark:text-zinc-100 whitespace-nowrap">
              {countryCode} · {region.symbol} {region.currency}
            </span>
          )}
        </span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-[#6e6e73] dark:text-zinc-400 shrink-0 transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          className={`absolute z-[220] mt-2 rounded-2xl bg-white/92 dark:bg-[#18181d]/95 backdrop-blur-2xl border border-white/80 dark:border-white/12 shadow-2xl overflow-hidden ${
            isModal ? 'left-0 right-0' : 'right-0 w-72'
          }`}
        >
          <div className="p-2.5 border-b border-black/8 dark:border-white/10">
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-black/[0.04] dark:bg-white/[0.08] border border-black/6 dark:border-white/10">
              <Search className="w-3.5 h-3.5 text-[#6e6e73] dark:text-zinc-400 shrink-0" />
              <input
                ref={searchRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search country or currency..."
                className="w-full bg-transparent text-xs text-[#1d1d1f] dark:text-white placeholder:text-[#6e6e73] dark:placeholder:text-zinc-400 outline-none"
              />
            </div>
          </div>

          <div className="max-h-60 overflow-y-auto p-1.5">
            {filtered.length === 0 ? (
              <p className="text-xs text-[#6e6e73] dark:text-zinc-400 text-center py-5">
                No matching countries found.
              </p>
            ) : (
              filtered.map((item) => {
                const active = item.code === countryCode
                return (
                  <button
                    key={item.code}
                    type="button"
                    role="option"
                    aria-selected={active}
                    onClick={() => handlePick(item.code)}
                    className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-left transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#1f4fd1]/10 dark:bg-[#3b82f6]/20 text-[#1d1d1f] dark:text-white'
                        : 'hover:bg-black/[0.04] dark:hover:bg-white/[0.08] text-[#1d1d1f] dark:text-zinc-200'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <img
                        src={`/flags/${item.code.toLowerCase()}.svg`}
                        alt=""
                        loading="lazy"
                        width={20}
                        height={14}
                        className="rounded-[2px] object-cover shrink-0 shadow-[0_0_0_1px_rgba(0,0,0,0.08)]"
                      />
                      <span className="text-xs font-medium truncate">
                        {item.name}
                      </span>
                    </span>
                    <span className="flex items-center gap-1.5 shrink-0">
                      <span className="text-[11px] font-semibold text-[#1f4fd1] dark:text-[#60a5fa]">
                        {item.pricing.symbol} {item.pricing.currency}
                      </span>
                      {active && <Check className="w-3.5 h-3.5 text-[#1f4fd1] dark:text-[#60a5fa]" />}
                    </span>
                  </button>
                )
              })
            )}
          </div>
        </div>
      )}
    </div>
  )
}
