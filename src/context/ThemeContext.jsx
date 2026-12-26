import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'

const STORAGE_KEY = 'gswebit-theme-mode'
const VALID_MODES = new Set(['system', 'light', 'dark'])

const ThemeContext = createContext(null)

function getSystemTheme() {
  if (typeof window === 'undefined' || !window.matchMedia) return 'light'
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function getInitialMode() {
  if (typeof window === 'undefined') return 'system'
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved && VALID_MODES.has(saved)) return saved
  } catch {
    // ignore storage errors
  }
  return 'system'
}

function applyThemeToDOM(resolved) {
  const root = document.documentElement
  const isDark = resolved === 'dark'
  root.classList.toggle('dark', isDark)
  root.setAttribute('data-theme', resolved)
  root.style.colorScheme = resolved

  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) {
    meta.setAttribute('content', isDark ? '#09090b' : '#fbfbfd')
  }
}

export function ThemeProvider({ children }) {
  const [mode, setModeState] = useState(getInitialMode)
  const [systemTheme, setSystemTheme] = useState(getSystemTheme)

  // Listen live for OS / browser color-scheme changes
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return
    const mq = window.matchMedia('(prefers-color-scheme: dark)')

    const handleChange = (e) => {
      setSystemTheme(e.matches ? 'dark' : 'light')
    }

    setSystemTheme(mq.matches ? 'dark' : 'light')

    if (mq.addEventListener) {
      mq.addEventListener('change', handleChange)
      return () => mq.removeEventListener('change', handleChange)
    }
    mq.addListener(handleChange)
    return () => mq.removeListener(handleChange)
  }, [])

  const resolvedTheme = mode === 'system' ? systemTheme : mode

  useEffect(() => {
    applyThemeToDOM(resolvedTheme)
  }, [resolvedTheme])

  const setMode = (nextMode) => {
    const valid = VALID_MODES.has(nextMode) ? nextMode : 'system'
    setModeState(valid)
    try {
      window.localStorage.setItem(STORAGE_KEY, valid)
    } catch {
      // ignore storage errors
    }
  }

  const value = useMemo(
    () => ({
      mode,
      systemTheme,
      resolvedTheme,
      isDark: resolvedTheme === 'dark',
      setMode,
    }),
    [mode, systemTheme, resolvedTheme]
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider')
  return ctx
}
