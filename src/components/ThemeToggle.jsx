import React, { useEffect, useRef, useState } from 'react'
import { Check, Monitor, Moon, Sun } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

const OPTIONS = [
  { id: 'system', label: 'Auto', desc: 'System default', icon: Monitor },
  { id: 'light', label: 'Light', desc: 'Always light', icon: Sun },
  { id: 'dark', label: 'Dark', desc: 'Always dark', icon: Moon },
]

export default function ThemeToggle({ variant = 'navbar', onChanged }) {
  const { mode, resolvedTheme, isDark, setMode } = useTheme()
  const [open, setOpen] = useState(false)
  const rootRef = useRef(null)

  useEffect(() => {
    if (!open) return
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
      document.removeEventListener('mousedown', onClickOutside)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const handleSelect = (nextMode) => {
    setMode(nextMode)
    setOpen(false)
    onChanged?.(nextMode)
  }

  if (variant === 'drawer') {
    return (
      <div
        role="group"
        aria-label="Theme preference"
        className="grid grid-cols-3 gap-1 p-1 rounded-2xl bg-black/[0.05] dark:bg-white/[0.07] border border-black/8 dark:border-white/10"
      >
        {OPTIONS.map((opt) => {
          const Icon = opt.icon
          const active = mode === opt.id
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => handleSelect(opt.id)}
              aria-pressed={active}
              className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                active
                  ? 'bg-white dark:bg-[#1f2937] text-[#1d1d1f] dark:text-white shadow-sm'
                  : 'text-[#6e6e73] dark:text-zinc-400 hover:text-[#1d1d1f] dark:hover:text-white'
              }`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span>{opt.label}</span>
            </button>
          )
        })}
      </div>
    )
  }

  const ActiveIcon = isDark ? Moon : Sun
  const ariaLabel = `Theme: ${mode === 'system' ? `Auto (${resolvedTheme})` : mode}`

  return (
    <div ref={rootRef} className="relative inline-flex shrink-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={ariaLabel}
        aria-haspopup="menu"
        aria-expanded={open}
        title={ariaLabel}
        className="relative w-8.5 h-8.5 rounded-full flex items-center justify-center bg-white/75 dark:bg-white/10 backdrop-blur-md border border-black/10 dark:border-white/15 hover:border-[#1f4fd1]/40 dark:hover:border-[#60a5fa]/50 text-[#1d1d1f] dark:text-zinc-100 transition-all cursor-pointer"
      >
        <ActiveIcon className="w-4 h-4" />
        {mode === 'system' && (
          <span
            aria-hidden="true"
            className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#1f4fd1] dark:bg-[#60a5fa] ring-2 ring-white dark:ring-[#18181d]"
          />
        )}
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-full mt-2 w-48 z-[230] rounded-2xl p-1.5 bg-white/92 dark:bg-[#18181d]/92 backdrop-blur-2xl border border-black/8 dark:border-white/12 shadow-2xl"
        >
          {OPTIONS.map((opt) => {
            const Icon = opt.icon
            const active = mode === opt.id
            return (
              <button
                key={opt.id}
                type="button"
                role="menuitemradio"
                aria-checked={active}
                onClick={() => handleSelect(opt.id)}
                className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-left transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#1f4fd1]/10 dark:bg-[#3b82f6]/20 text-[#1d1d1f] dark:text-white'
                    : 'hover:bg-black/[0.04] dark:hover:bg-white/[0.07] text-[#1d1d1f] dark:text-zinc-200'
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      active
                        ? 'text-[#1f4fd1] dark:text-[#60a5fa]'
                        : 'text-[#6e6e73] dark:text-zinc-400'
                    }`}
                  />
                  <span className="flex flex-col leading-tight">
                    <span className="text-xs font-semibold">{opt.label}</span>
                    <span className="text-[10px] text-[#6e6e73] dark:text-zinc-400">
                      {opt.id === 'system'
                        ? `System (${resolvedTheme})`
                        : opt.desc}
                    </span>
                  </span>
                </span>
                {active && (
                  <Check className="w-3.5 h-3.5 text-[#1f4fd1] dark:text-[#60a5fa] shrink-0" />
                )}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
