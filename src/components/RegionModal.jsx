import React, { useRef } from 'react'
import { Globe, X } from 'lucide-react'
import { useCurrency } from '../context/CurrencyContext'
import CountryCurrencyPicker from './CountryCurrencyPicker'
import { gsap, useGSAP } from '../lib/gsap'

export default function RegionModal() {
  const { showModal, setShowModal, region } = useCurrency()
  const overlayRef = useRef(null)
  const cardRef = useRef(null)

  useGSAP(
    () => {
      if (!showModal) return
      gsap.fromTo(
        overlayRef.current,
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: 0.3, ease: 'power2.out' }
      )
      gsap.fromTo(
        cardRef.current,
        { autoAlpha: 0, y: 24, scale: 0.95 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 0.45, ease: 'gsApple' }
      )
    },
    { dependencies: [showModal] }
  )

  if (!showModal) return null

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="region-modal-title"
      className="fixed inset-0 z-[180] flex items-end sm:items-center justify-center p-4 bg-black/35 backdrop-blur-md"
      onClick={(e) => {
        if (e.target === overlayRef.current) setShowModal(false)
      }}
    >
      <div
        ref={cardRef}
        className="w-full max-w-md rounded-3xl p-6 sm:p-7 bg-white/82 dark:bg-[#18181d]/90 backdrop-blur-2xl border border-white/80 dark:border-white/12 shadow-2xl relative"
      >
        <button
          type="button"
          onClick={() => setShowModal(false)}
          aria-label="Close region selector"
          className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/20 text-[#1d1d1f] dark:text-white transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="w-11 h-11 rounded-2xl bg-[#1f4fd1]/10 dark:bg-[#3b82f6]/20 text-[#1f4fd1] dark:text-[#60a5fa] flex items-center justify-center mb-4">
          <Globe className="w-5 h-5" />
        </div>

        <h3 id="region-modal-title" className="text-xl font-semibold tracking-tight text-[#1d1d1f] dark:text-white">
          Select your country &amp; currency
        </h3>
        <p className="text-sm text-[#6e6e73] dark:text-zinc-400 mt-1.5 leading-relaxed">
          All pricing updates instantly — India shows <strong>INR (₹)</strong>, Europe shows <strong>EUR (€)</strong>, and international shows <strong>USD ($)</strong>.
        </p>

        {/* Single glassmorphic country + flag + currency dropdown */}
        <div className="mt-5">
          <CountryCurrencyPicker variant="modal" />
        </div>

        <button
          type="button"
          onClick={() => setShowModal(false)}
          className="btn-sheen mt-5 w-full rounded-full bg-[#1d1d1f] dark:bg-white hover:bg-[#1f4fd1] dark:hover:bg-[#3b82f6] text-white dark:text-[#111114] dark:hover:text-white py-3 text-sm font-semibold transition-colors cursor-pointer"
        >
          Continue with {region.symbol} {region.currency}
        </button>

        <p className="text-[11px] text-[#6e6e73] dark:text-zinc-400 text-center mt-3">
          Saved automatically. Switch anytime from the top bar.
        </p>
      </div>
    </div>
  )
}
