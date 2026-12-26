import React, { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'

export default function ScrollProgress() {
  const barRef = useRef(null)

  useGSAP(() => {
    const bar = barRef.current
    if (!bar) return
    gsap.to(bar, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        start: 0,
        end: 'max',
        scrub: 0.15,
      },
    })
  })

  return (
    <div
      ref={barRef}
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[3px] z-[200] origin-left pointer-events-none"
      style={{
        transform: 'scaleX(0)',
        background: 'linear-gradient(90deg, #1f4fd1 0%, #60a5fa 45%, #c2410c 100%)',
      }}
    />
  )
}
