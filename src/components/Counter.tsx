import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger, usePrefersReducedMotion } from '../lib/motion'

export default function Counter({ to, suffix = '', duration = 1.6, className }: { to: number; suffix?: string; duration?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const reduced = usePrefersReducedMotion()
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (reduced) { el.textContent = `${to}${suffix}`; return }
    const obj = { v: 0 }
    const tween = gsap.to(obj, {
      v: to, duration, ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      onUpdate: () => { el.textContent = `${Math.round(obj.v)}${suffix}` },
    })
    ScrollTrigger.refresh()
    return () => { tween.scrollTrigger?.kill(); tween.kill() }
  }, [to, suffix, duration, reduced])
  return <span ref={ref} className={className}>0{suffix}</span>
}
