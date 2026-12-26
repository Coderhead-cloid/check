import React, { useEffect, useState } from 'react'
import { ChevronDown, Languages } from 'lucide-react'

const SCRIPT_ID = 'google-translate-script'
const WIDGET_ID = 'google_translate_element'

export const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिन्दी (Hindi)' },
  { code: 'es', label: 'Español' },
  { code: 'fr', label: 'Français' },
  { code: 'de', label: 'Deutsch' },
  { code: 'it', label: 'Italiano' },
  { code: 'pt', label: 'Português' },
  { code: 'ar', label: 'العربية' },
  { code: 'ja', label: '日本語' },
  { code: 'zh-CN', label: '中文 (简体)' },
]

const VALID_CODES = new Set(LANGUAGES.map((l) => l.code))

function readSavedLanguage() {
  if (typeof document === 'undefined') return ''
  const match = document.cookie
    .split(';')
    .map((c) => c.trim())
    .find((c) => c.startsWith('googtrans='))
  if (!match) return ''
  const raw = decodeURIComponent(match.slice('googtrans='.length))
  const parts = raw.split('/').filter(Boolean)
  const target = parts[parts.length - 1]
  return target && VALID_CODES.has(target) ? target : ''
}

function writeGoogleTransCookie(code) {
  if (typeof document === 'undefined') return
  const host = window.location.hostname
  const isLocal =
    host === 'localhost' || host === '127.0.0.1' || /^\d+\.\d+\.\d+\.\d+$/.test(host)

  if (!code || code === 'en') {
    const past = 'expires=Thu, 01 Jan 1970 00:00:00 UTC'
    document.cookie = `googtrans=; ${past}; path=/`
    if (!isLocal) {
      document.cookie = `googtrans=; ${past}; path=/; domain=${host}`
      document.cookie = `googtrans=; ${past}; path=/; domain=.${host}`
    }
    return
  }

  document.cookie = `googtrans=/en/${code}; path=/; SameSite=Lax`
  if (!isLocal) {
    document.cookie = `googtrans=/en/${code}; path=/; domain=${host}; SameSite=Lax`
  }
}

let currentLanguage = readSavedLanguage()
let retryTimer = null
const listeners = new Set()

function notifyListeners(code) {
  currentLanguage = code
  listeners.forEach((fn) => fn(code))
}

function dispatchToGoogleWidget(code) {
  const combo = document.querySelector(`#${WIDGET_ID} select.goog-te-combo`)
  if (!combo) return false

  const target = !code || code === 'en' ? 'en' : code
  const hasOption = Array.from(combo.options).some((opt) => opt.value === target)
  const nextValue = hasOption ? target : ''

  if (combo.value !== nextValue) {
    combo.value = nextValue
  }
  combo.dispatchEvent(new Event('change', { bubbles: true }))
  return true
}

function applyLanguage(code) {
  const normalized = code && VALID_CODES.has(code) ? code : ''
  notifyListeners(normalized)
  writeGoogleTransCookie(normalized)

  if (retryTimer) {
    clearInterval(retryTimer)
    retryTimer = null
  }

  if (dispatchToGoogleWidget(normalized)) return

  // If Google Translate script is still loading, retry briefly once ready
  let attempts = 0
  retryTimer = setInterval(() => {
    attempts += 1
    if (dispatchToGoogleWidget(normalized) || attempts >= 24) {
      clearInterval(retryTimer)
      retryTimer = null
    }
  }, 250)
}

function initGoogleWidget() {
  const host = document.getElementById(WIDGET_ID)
  if (!host || host.childNodes.length > 0) return
  if (!window.google?.translate?.TranslateElement) return

  try {
    new window.google.translate.TranslateElement(
      {
        pageLanguage: 'en',
        autoDisplay: false,
        includedLanguages: LANGUAGES.map((l) => l.code).join(','),
      },
      WIDGET_ID
    )
  } catch {
    // Gracefully skip if translate script is unavailable/blocked
  }
}

/**
 * Mount ONCE persistently (e.g. inside Navbar) so there is never a duplicate
 * #google_translate_element ID across desktop and mobile views.
 */
export function GoogleTranslateEngine() {
  useEffect(() => {
    if (window.google?.translate?.TranslateElement) {
      initGoogleWidget()
      return
    }

    window.googleTranslateElementInit = () => {
      initGoogleWidget()
    }

    if (!document.getElementById(SCRIPT_ID)) {
      const script = document.createElement('script')
      script.id = SCRIPT_ID
      script.src =
        'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit'
      script.async = true
      document.body.appendChild(script)
    }
  }, [])

  return (
    <div
      id={WIDGET_ID}
      aria-hidden="true"
      className="fixed -left-[9999px] top-0 w-px h-px overflow-hidden opacity-0 pointer-events-none"
    />
  )
}

/**
 * Responsive Apple-glass language selector synced to the single hidden
 * Google Translate instance. Works seamlessly across desktop, tablet, and
 * mobile hamburger drawer without duplicate DOM IDs.
 */
export default function GoogleTranslate({
  variant = 'navbar',
  onLanguageChange,
}) {
  const [selected, setSelected] = useState(currentLanguage)

  useEffect(() => {
    const handleUpdate = (code) => setSelected(code)
    listeners.add(handleUpdate)
    setSelected(currentLanguage)
    return () => {
      listeners.delete(handleUpdate)
    }
  }, [])

  const isDrawer = variant === 'drawer'

  const handleChange = (e) => {
    const nextCode = e.target.value
    applyLanguage(nextCode)
    onLanguageChange?.(nextCode)
  }

  return (
    <div
      translate="no"
      className={`notranslate relative flex items-center ${
        isDrawer ? 'w-full' : 'inline-flex shrink-0'
      }`}
      title="Select language"
    >
      <Languages
        className={`pointer-events-none absolute z-10 text-[#6e6e73] dark:text-zinc-400 shrink-0 ${
          isDrawer ? 'left-3.5 w-4 h-4' : 'left-2.5 w-3.5 h-3.5'
        }`}
        aria-hidden="true"
      />
      <select
        value={selected}
        onChange={handleChange}
        aria-label="Select language"
        className={`appearance-none cursor-pointer outline-none font-medium text-[#1d1d1f] dark:text-zinc-100 transition-all truncate ${
          isDrawer
            ? 'w-full rounded-2xl bg-white/80 dark:bg-white/10 hover:bg-white dark:hover:bg-white/15 border border-black/10 dark:border-white/15 focus:border-[#1f4fd1]/50 dark:focus:border-[#60a5fa]/60 focus:ring-2 focus:ring-[#1f4fd1]/15 pl-10 pr-9 py-2.5 text-sm shadow-sm'
            : 'rounded-full bg-white/75 dark:bg-white/10 backdrop-blur-md hover:bg-white/95 dark:hover:bg-white/15 border border-black/10 dark:border-white/15 hover:border-[#1f4fd1]/40 dark:hover:border-[#60a5fa]/50 focus:border-[#1f4fd1]/55 focus:ring-2 focus:ring-[#1f4fd1]/15 pl-7.5 pr-7 py-1.5 text-[12px] w-auto max-w-[168px]'
        }`}
      >
        <option value="" className="bg-white dark:bg-[#18181d] text-[#1d1d1f] dark:text-zinc-100">
          Select Language
        </option>
        {LANGUAGES.map((lang) => (
          <option
            key={lang.code}
            value={lang.code}
            className="bg-white dark:bg-[#18181d] text-[#1d1d1f] dark:text-zinc-100"
          >
            {lang.label}
          </option>
        ))}
      </select>
      <ChevronDown
        className={`pointer-events-none absolute z-10 text-[#6e6e73] dark:text-zinc-400 shrink-0 ${
          isDrawer ? 'right-3.5 w-4 h-4' : 'right-2.5 w-3.5 h-3.5'
        }`}
        aria-hidden="true"
      />
    </div>
  )
}
