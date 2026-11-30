import { useEffect, useRef } from 'react'
import { useIsMobile, usePrefersReducedMotion } from '../lib/motion'

export default function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null)
  const mobile = useIsMobile()
  const reduced = usePrefersReducedMotion()
  useEffect(() => {
    if (mobile || reduced) return
    const move = (e: PointerEvent) => {
      if (!ref.current) return
      ref.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [mobile, reduced])
  if (mobile || reduced) return null
  return <div id="cursor-glow" ref={ref} aria-hidden="true" />
}
