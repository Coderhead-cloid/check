import React, { useRef } from 'react'
import { gsap, useGSAP, SplitText, ScrollTrigger } from '../lib/gsap'

/**
 * Apple-style masked line reveal heading using GSAP SplitText.
 * Automatically honors prefers-reduced-motion and cleans up on unmount.
 */
export function SplitHeading({
  as: Tag = 'h1',
  children,
  className = '',
  delay = 0,
  immediate = false,
}) {
  const ref = useRef(null)

  useGSAP(
    () => {
      const el = ref.current
      if (!el) return
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        SplitText.create(el, {
          type: 'lines,words',
          mask: 'lines',
          ignore: '.flip-slot',
          autoSplit: true,
          onSplit(self) {
            return gsap.from(self.lines, {
              yPercent: 108,
              autoAlpha: 0,
              duration: 0.88,
              delay: immediate ? delay : 0,
              stagger: 0.08,
              ease: 'gsApple',
              ...(immediate
                ? {}
                : {
                    scrollTrigger: {
                      trigger: el,
                      start: 'top 88%',
                      once: true,
                    },
                  }),
            })
          },
        })
      })
      return () => mm.revert()
    },
    { scope: ref }
  )

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  )
}

/**
 * 3D vertical Flip-Switch rotating text animation slot.
 * Zero layout shift: all phrases share the same CSS grid cell.
 */
export function FlipSwitchText({
  words = [],
  className = '',
  hold = 2.0,
  initialDelay = 1.4,
}) {
  const slotRef = useRef(null)

  useGSAP(
    () => {
      const slot = slotRef.current
      if (!slot || words.length < 2) return
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const items = gsap.utils.toArray('.flip-word', slot)
        gsap.killTweensOf(items)

        // Ensure first word ("effortless.") is cleanly visible on frame 0
        gsap.set(items, { autoAlpha: 0, rotationX: -90, yPercent: 55 })
        gsap.set(items[0], { autoAlpha: 1, rotationX: 0, yPercent: 0 })

        // Single clean repeating GSAP timeline cycling through every word
        // and returning smoothly back to the first word ("effortless.") in loop
        const tl = gsap.timeline({ repeat: -1, delay: initialDelay })

        items.forEach((current, i) => {
          const next = items[(i + 1) % items.length]
          tl.to(current, {
            rotationX: 90,
            yPercent: -55,
            autoAlpha: 0,
            duration: 0.45,
            ease: 'power3.in',
          })
            .fromTo(
              next,
              { rotationX: -90, yPercent: 55, autoAlpha: 0 },
              {
                rotationX: 0,
                yPercent: 0,
                autoAlpha: 1,
                duration: 0.58,
                ease: 'back.out(1.4)',
                immediateRender: false,
              },
              '<0.14'
            )
            .to({}, { duration: hold })
        })

        return () => {
          tl.kill()
          gsap.killTweensOf(items)
        }
      })
      return () => mm.revert()
    },
    { scope: slotRef }
  )

  return (
    <span ref={slotRef} className={`flip-slot ${className}`}>
      {words.map((word, i) => (
        <span
          key={word}
          className="flip-word"
          aria-hidden={i === 0 ? undefined : 'true'}
        >
          {word}
        </span>
      ))}
    </span>
  )
}

/**
 * Subtle fade-up text / block reveal tied to ScrollTrigger.
 */
export function RevealBlock({
  children,
  className = '',
  delay = 0,
  y = 26,
  immediate = false,
}) {
  const ref = useRef(null)

  useGSAP(
    () => {
      const el = ref.current
      if (!el) return
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from(el, {
          autoAlpha: 0,
          y,
          duration: 0.78,
          delay: immediate ? delay : 0,
          ease: 'gsApple',
          ...(immediate
            ? {}
            : {
                scrollTrigger: {
                  trigger: el,
                  start: 'top 88%',
                  once: true,
                },
              }),
        })
      })
      return () => mm.revert()
    },
    { scope: ref }
  )

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}

/**
 * Staggered card grid reveal using ScrollTrigger.batch().
 */
export function StaggerGrid({ children, className = '', selector = '.anim-card' }) {
  const ref = useRef(null)

  useGSAP(
    () => {
      const container = ref.current
      if (!container) return
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const cards = gsap.utils.toArray(selector, container)
        if (!cards.length) return
        gsap.set(cards, { autoAlpha: 0, y: 34, scale: 0.97 })
        ScrollTrigger.batch(cards, {
          start: 'top 88%',
          interval: 0.1,
          once: true,
          onEnter: (batch) => {
            gsap.to(batch, {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              stagger: 0.09,
              duration: 0.82,
              ease: 'gsApple',
              overwrite: true,
            })
          },
        })
      })
      return () => mm.revert()
    },
    { scope: ref }
  )

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}

/**
 * Apple-subtle interactive 3D glass card tilt driven by gsap.quickTo().
 */
export function TiltGlassCard({ children, className = '' }) {
  const ref = useRef(null)

  useGSAP(
    () => {
      const el = ref.current
      if (!el) return
      const mm = gsap.matchMedia()
      mm.add('(min-width: 960px) and (prefers-reduced-motion: no-preference)', () => {
        const rxTo = gsap.quickTo(el, 'rotationY', { duration: 0.5, ease: 'power3.out' })
        const ryTo = gsap.quickTo(el, 'rotationX', { duration: 0.5, ease: 'power3.out' })
        const yTo = gsap.quickTo(el, 'y', { duration: 0.4, ease: 'power3.out' })

        const onMove = (e) => {
          const rect = el.getBoundingClientRect()
          const nx = gsap.utils.mapRange(0, rect.width, -1, 1, e.clientX - rect.left)
          const ny = gsap.utils.mapRange(0, rect.height, -1, 1, e.clientY - rect.top)
          rxTo(nx * 4.5)
          ryTo(-ny * 4.5)
          yTo(-4)
        }

        const onLeave = () => {
          rxTo(0)
          ryTo(0)
          yTo(0)
        }

        el.addEventListener('pointermove', onMove)
        el.addEventListener('pointerleave', onLeave)
        return () => {
          el.removeEventListener('pointermove', onMove)
          el.removeEventListener('pointerleave', onLeave)
        }
      })
      return () => mm.revert()
    },
    { scope: ref }
  )

  return (
    <div
      ref={ref}
      style={{ transformStyle: 'preserve-3d', perspective: 1000 }}
      className={`glass-card ${className}`}
    >
      {children}
    </div>
  )
}
