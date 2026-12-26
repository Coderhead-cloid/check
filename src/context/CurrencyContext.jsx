import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import countriesMap from 'react-country-flag-currency-picker/es/countries-currency'

const STORAGE_KEY = 'gswebit_country_preference'

// Pricing currency rules:
// - India (IN) → INR (₹)
// - Europe (EUR currency countries + EU-area ISO codes) → EUR (€)
// - All other countries → USD ($)
const EUROPEAN_CODES = new Set([
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR',
  'DE', 'GR', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL',
  'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'AD', 'MC', 'SM',
  'VA', 'ME', 'XK', 'NO', 'IS', 'CH', 'GB', 'EU',
])

export function getPricingRegion(countryCode = 'US') {
  const code = String(countryCode || 'US').toUpperCase()
  const entry = countriesMap[code]
  if (code === 'IN') {
    return {
      countryCode: 'IN',
      countryName: entry?.name || 'India',
      label: 'India',
      currency: 'INR',
      symbol: '₹',
      rate: 84,
      locale: 'en-IN',
    }
  }
  if (entry?.currency === 'EUR' || EUROPEAN_CODES.has(code)) {
    return {
      countryCode: code,
      countryName: entry?.name || 'Europe',
      label: entry?.name || 'Europe',
      currency: 'EUR',
      symbol: '€',
      rate: 0.92,
      locale: 'de-DE',
    }
  }
  return {
    countryCode: code,
    countryName: entry?.name || 'United States',
    label: entry?.name || 'International',
    currency: 'USD',
    symbol: '$',
    rate: 1,
    locale: 'en-US',
  }
}

export const COUNTRY_OPTIONS = Object.entries(countriesMap)
  .filter(([code, info]) => info && info.name && code.length === 2)
  .map(([code, info]) => ({
    code,
    name: info.name,
    nativeCurrency: info.currency || 'USD',
    pricing: getPricingRegion(code),
  }))
  .sort((a, b) => {
    // Pin India, US, and top European countries at the very top
    const priority = { IN: 1, US: 2, DE: 3, FR: 4, GB: 5, IT: 6, ES: 7, NL: 8 }
    const pa = priority[a.code] || 99
    const pb = priority[b.code] || 99
    if (pa !== pb) return pa - pb
    return a.name.localeCompare(b.name)
  })

const CurrencyContext = createContext(null)

export function CurrencyProvider({ children }) {
  const [countryCode, setCountryCode] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved && countriesMap[saved] ? saved : 'US'
    } catch {
      return 'US'
    }
  })

  const [showModal, setShowModal] = useState(false)

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (!saved || !countriesMap[saved]) {
        const timer = setTimeout(() => setShowModal(true), 650)
        return () => clearTimeout(timer)
      }
    } catch {
      // ignore storage errors
    }
  }, [])

  const selectCountry = (code) => {
    const upper = String(code || 'US').toUpperCase()
    const valid = countriesMap[upper] ? upper : 'US'
    setCountryCode(valid)
    setShowModal(false)
    try {
      localStorage.setItem(STORAGE_KEY, valid)
    } catch {
      // ignore storage errors
    }
  }

  const region = useMemo(() => getPricingRegion(countryCode), [countryCode])

  const convertFromUsd = (usdAmount) => Math.round(usdAmount * region.rate)

  const formatPrice = (usdAmount) => {
    const value = convertFromUsd(usdAmount)
    return `${region.symbol}${value.toLocaleString(region.locale)}`
  }

  const value = useMemo(
    () => ({
      countryCode,
      regionCode: countryCode,
      region,
      selectCountry,
      selectRegion: selectCountry,
      convertFromUsd,
      formatPrice,
      showModal,
      setShowModal,
    }),
    [countryCode, region, showModal]
  )

  return (
    <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>
  )
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext)
  if (!ctx) throw new Error('useCurrency must be used within CurrencyProvider')
  return ctx
}
