import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import { SplitText } from 'gsap/SplitText'
import { CustomEase } from 'gsap/CustomEase'
import { Flip } from 'gsap/Flip'

gsap.registerPlugin(
  useGSAP,
  ScrollTrigger,
  ScrollToPlugin,
  SplitText,
  CustomEase,
  Flip
)

// Signature Apple-inspired deceleration & spring eases
CustomEase.create('gsApple', '0.22, 1, 0.36, 1')
CustomEase.create('gsAppleInOut', '0.65, 0, 0.35, 1')

gsap.defaults({
  duration: 0.78,
  ease: 'gsApple',
})

export { gsap, useGSAP, ScrollTrigger, ScrollToPlugin, SplitText, CustomEase, Flip }
