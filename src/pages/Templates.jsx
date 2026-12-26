import React, { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Check,
  ExternalLink,
  Eye,
  Loader2,
  Monitor,
  Smartphone,
  Tablet,
  X,
} from 'lucide-react'
import { TEMPLATES } from '../data/siteData'
import { SplitHeading, RevealBlock, TiltGlassCard } from '../components/Motion'
import CTA from '../components/CTA'
import Footer from '../components/Footer'

const VIEWPORTS = [
  { id: 'desktop', label: 'Desktop', icon: Monitor, width: '100%' },
  { id: 'tablet', label: 'Tablet', icon: Tablet, width: '768px' },
  { id: 'mobile', label: 'Mobile', icon: Smartphone, width: '390px' },
]

function TemplateMockupCover({ tpl }) {
  const [bg, ink, accent] = tpl.palette || ['#1d1d1f', '#ffffff', '#1f4fd1']
  const { label, title, sub } = tpl.mockup || {}

  return (
    <div
      className="relative w-full h-full flex flex-col justify-between p-5 select-none overflow-hidden"
      style={{ backgroundColor: bg, color: ink }}
    >
      <div
        className="absolute -right-10 -top-10 w-36 h-36 rounded-full opacity-25 blur-2xl"
        style={{ backgroundColor: accent }}
        aria-hidden="true"
      />
      <div
        className="relative z-10 flex items-center justify-between"
      >
        <span
          className="text-[10px] font-bold uppercase tracking-[0.18em] px-2.5 py-1 rounded-full"
          style={{
            backgroundColor: `${accent}22`,
            color: accent,
            border: `1px solid ${accent}44`,
          }}
        >
          {label}
        </span>
      </div>

      <div className="relative z-10">
        <p className="text-2xl sm:text-[1.7rem] font-semibold leading-tight tracking-tight">
          {title}
        </p>
        <p className="mt-1 text-xs opacity-75">{sub}</p>
      </div>
    </div>
  )
}

/**
 * Renders a real scaled live iframe thumbnail of each template inside a 16:10
 * card header, with the static image / palette cover shown cleanly until loaded.
 */
function TemplateLiveThumbnail({ tpl }) {
  const boxRef = useRef(null)
  const [scale, setScale] = useState(0.32)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const el = boxRef.current
    if (!el) return
    const update = () => {
      const w = el.clientWidth
      if (w > 0) setScale(w / 1280)
    }
    update()
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(update)
      ro.observe(el)
      return () => ro.disconnect()
    }
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  return (
    <div ref={boxRef} className="relative w-full h-full overflow-hidden bg-zinc-100 dark:bg-zinc-900">
      {/* Instant backdrop while iframe renders */}
      {tpl.image ? (
        <img
          src={tpl.image}
          alt={tpl.name}
          loading="lazy"
          className="w-full h-full object-cover"
        />
      ) : (
        <TemplateMockupCover tpl={tpl} />
      )}

      {/* Live scaled preview of the actual template */}
      {!tpl.image && (
        <iframe
          src={tpl.previewUrl}
          title={`${tpl.name} preview thumbnail`}
          tabIndex={-1}
          aria-hidden="true"
          scrolling="no"
          onLoad={() => setLoaded(true)}
          style={{
            width: '1280px',
            height: '800px',
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
          }}
          className={`absolute top-0 left-0 border-0 pointer-events-none transition-opacity duration-500 bg-white ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  )
}

export default function Templates() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [previewTpl, setPreviewTpl] = useState(null)
  const [viewport, setViewport] = useState('desktop')
  const [iframeLoaded, setIframeLoaded] = useState(false)

  const categories = useMemo(() => {
    const unique = Array.from(new Set(TEMPLATES.map((t) => t.category)))
    return ['All', ...unique]
  }, [])

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return TEMPLATES
    return TEMPLATES.filter((t) => t.category === activeCategory)
  }, [activeCategory])

  const openPreview = (tpl) => {
    setViewport('desktop')
    setIframeLoaded(false)
    setPreviewTpl(tpl)
  }

  useEffect(() => {
    if (!previewTpl) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') setPreviewTpl(null)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [previewTpl])

  const activeVp = VIEWPORTS.find((v) => v.id === viewport) || VIEWPORTS[0]

  return (
    <div>
      {/* Hero */}
      <section className="relative pt-16 sm:pt-24 pb-10 px-4 sm:px-6 lg:px-8 text-center overflow-hidden">
        <div className="orb w-[28rem] h-[28rem] -top-20 right-1/4 bg-[#c2410c]/10 dark:bg-[#f97316]/16" aria-hidden="true" />
        <div className="relative z-10 max-w-4xl mx-auto">
          <RevealBlock immediate delay={0.05}>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1f4fd1] dark:text-[#60a5fa] mb-4">
              Ready-to-tailor Foundations
            </p>
          </RevealBlock>
          <SplitHeading
            as="h1"
            immediate
            delay={0.12}
            className="text-[clamp(2.5rem,5.5vw,4.5rem)] font-semibold leading-[1.05] tracking-[-0.035em]"
          >
            Templates built to be customized for you.
          </SplitHeading>
          <RevealBlock immediate delay={0.25}>
            <p className="mt-5 text-lg text-[#6e6e73] dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed">
              Preview any of our real website foundations live across desktop, tablet, and mobile—then we tailor colors, copy, and branding around your business.
            </p>
          </RevealBlock>

          {/* Category Filter Pills */}
          <RevealBlock immediate delay={0.32} className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => {
              const active = cat === activeCategory
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-[#1d1d1f] dark:bg-white text-white dark:text-[#111114] shadow-sm'
                      : 'glass-card text-[#424245] dark:text-zinc-300 hover:text-[#1d1d1f] dark:hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              )
            })}
          </RevealBlock>
        </div>
      </section>

      {/* Template Cards */}
      <section className="px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((tpl) => (
              <TiltGlassCard
                key={tpl.id}
                className="rounded-[2rem] overflow-hidden flex flex-col justify-between group"
              >
                <div>
                  {/* Visual Preview Header */}
                  <button
                    type="button"
                    onClick={() => openPreview(tpl)}
                    aria-label={`Preview ${tpl.name}`}
                    className="relative block w-full aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-zinc-900 text-left cursor-pointer"
                  >
                    <TemplateLiveThumbnail tpl={tpl} />

                    <span className="absolute top-3.5 left-3.5 z-10 px-2.5 py-1 rounded-full bg-white/88 dark:bg-black/65 backdrop-blur-md text-[10px] font-semibold text-[#1d1d1f] dark:text-white border border-black/5 dark:border-white/15">
                      {tpl.badge}
                    </span>

                    <div className="absolute inset-0 z-10 bg-black/0 group-hover:bg-black/35 transition-colors duration-300 flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/95 text-[#1d1d1f] text-xs font-semibold shadow-lg">
                        <Eye className="w-3.5 h-3.5" />
                        Live Preview
                      </span>
                    </div>
                  </button>

                  <div className="p-6 sm:p-7 pb-0">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#c2410c] dark:text-[#fb923c]">
                      {tpl.category}
                    </span>
                    <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#1d1d1f] dark:text-white">
                      {tpl.name}
                    </h2>
                    <p className="mt-3 text-sm text-[#6e6e73] dark:text-zinc-400 leading-relaxed">
                      {tpl.summary}
                    </p>
                    <ul className="mt-5 pt-5 border-t border-black/8 dark:border-white/10 space-y-2 text-xs font-medium text-[#424245] dark:text-zinc-300">
                      {tpl.highlights.map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <Check className="w-3.5 h-3.5 text-[#1f4fd1] dark:text-[#60a5fa] shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="p-6 sm:p-7 pt-6 flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => openPreview(tpl)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/20 text-[#1d1d1f] dark:text-white py-3 px-4 text-xs sm:text-sm font-semibold transition-colors cursor-pointer shrink-0"
                  >
                    <Eye className="w-4 h-4" />
                    Preview
                  </button>
                  <Link
                    to="/contact"
                    state={{ selectedSubject: `Customize Template — ${tpl.name}` }}
                    className="btn-sheen flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#1d1d1f] dark:bg-white hover:bg-[#1f4fd1] dark:hover:bg-[#3b82f6] text-white dark:text-[#111114] dark:hover:text-white py-3 px-4 text-xs sm:text-sm font-semibold transition-all duration-300"
                  >
                    Customize
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </TiltGlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Responsive Live Preview Modal */}
      {previewTpl && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Live preview: ${previewTpl.name}`}
          className="fixed inset-0 z-[200] flex flex-col bg-black/75 backdrop-blur-md p-2 sm:p-5"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPreviewTpl(null)
          }}
        >
          <div className="w-full max-w-7xl mx-auto flex flex-col flex-1 min-h-0 rounded-3xl overflow-hidden bg-white dark:bg-[#111115] border border-white/20 dark:border-white/12 shadow-2xl">
            {/* Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 border-b border-black/8 dark:border-white/10 bg-[#fbfbfd] dark:bg-[#18181d]">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#1d1d1f] dark:text-white truncate">
                  {previewTpl.name}
                </p>
                <p className="text-[11px] text-[#6e6e73] dark:text-zinc-400">
                  {previewTpl.category} · {previewTpl.badge}
                </p>
              </div>

              {/* Viewport Switcher */}
              <div className="hidden md:flex items-center gap-1 p-1 rounded-full bg-black/[0.05] dark:bg-white/[0.08]">
                {VIEWPORTS.map((vp) => {
                  const Icon = vp.icon
                  const active = viewport === vp.id
                  return (
                    <button
                      key={vp.id}
                      type="button"
                      onClick={() => setViewport(vp.id)}
                      aria-label={`${vp.label} view`}
                      aria-pressed={active}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                        active
                          ? 'bg-white dark:bg-[#27272f] text-[#1d1d1f] dark:text-white shadow-sm'
                          : 'text-[#6e6e73] dark:text-zinc-400 hover:text-[#1d1d1f] dark:hover:text-white'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{vp.label}</span>
                    </button>
                  )
                })}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={previewTpl.previewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/20 text-xs font-semibold text-[#1d1d1f] dark:text-white transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Open tab</span>
                </a>
                <Link
                  to="/contact"
                  state={{ selectedSubject: `Customize Template — ${previewTpl.name}` }}
                  onClick={() => setPreviewTpl(null)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#1f4fd1] dark:bg-[#3b82f6] hover:bg-[#163ba3] text-white text-xs font-semibold transition-colors"
                >
                  Customize
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={() => setPreviewTpl(null)}
                  aria-label="Close preview"
                  className="w-8 h-8 rounded-full flex items-center justify-center bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/20 text-[#1d1d1f] dark:text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Iframe Container */}
            <div className="relative flex-1 min-h-[60vh] bg-zinc-200 dark:bg-zinc-950 flex justify-center overflow-auto">
              {!iframeLoaded && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 dark:bg-[#18181d]/90 text-xs font-medium text-[#1d1d1f] dark:text-white shadow-md">
                    <Loader2 className="w-4 h-4 animate-spin text-[#1f4fd1] dark:text-[#60a5fa]" />
                    Loading preview…
                  </div>
                </div>
              )}
              <iframe
                key={previewTpl.id}
                src={previewTpl.previewUrl}
                title={`Preview of ${previewTpl.name}`}
                onLoad={() => setIframeLoaded(true)}
                style={{ width: activeVp.width }}
                className="h-full min-h-[60vh] max-w-full bg-white transition-all duration-300 border-0 shadow-xl"
              />
            </div>
          </div>
        </div>
      )}

      <CTA />
      <Footer />
    </div>
  )
}
