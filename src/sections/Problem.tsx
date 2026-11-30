import { useLayoutEffect, useRef } from 'react'
import { Lightbulb, Trash2, TriangleAlert } from 'lucide-react'
import Aarav from '../components/Aarav'
import VisibleScene3D from '../components/VisibleScene3D'
import Reveal from '../components/Reveal'
import { gsap, usePrefersReducedMotion } from '../lib/motion'

export default function Problem() {
  const section = useRef<HTMLElement>(null)
  const reduced = usePrefersReducedMotion()

  useLayoutEffect(() => {
    if (reduced || !section.current) return
    const mm = gsap.matchMedia()
    mm.add('(min-width: 768px)', () => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: section.current, start: 'top top', end: '+=180%', scrub: 1, pin: true, anticipatePin: 1 } })
      tl.to('.problem-dim', { opacity: 0.82, duration: 1 }, 0)
      tl.fromTo('.problem-step-a', { opacity: 0, y: 70 }, { opacity: 1, y: 0, duration: 1 }, 0.15)
      tl.fromTo('.problem-step-b', { opacity: 0, y: 70 }, { opacity: 1, y: 0, duration: 1 }, 1.05)
      tl.to('.problem-dim', { opacity: 0.12, duration: 0.9 }, 2)
      tl.to('.problem-lamp', { opacity: 1, textShadow: '0 0 40px #FFB020', duration: 0.9 }, 2.1)
    })
    return () => mm.revert()
  }, [reduced])

  return (
    <section ref={section} id="problem" className="relative flex min-h-[100svh] items-center overflow-hidden bg-gradient-to-b from-orange-haze to-orange-wash py-24">
      <div className="problem-dim pointer-events-none absolute inset-0 bg-orange-deep opacity-0" />
      <div className="container-x relative grid items-center gap-10 md:grid-cols-2">
        <div className="relative z-10">
          <Reveal><span className="eyebrow !bg-[#A84300]/10 !text-[#7A2E00]">01 · The problem</span></Reveal>
          <div className="relative mt-8 md:min-h-[320px]">
            <div className="problem-step-a relative mb-10 md:absolute md:inset-0 md:mb-0">
              <h2 className="h2 story-ink">A broken streetlight isn't just a light.</h2>
              <p className="muted story-ink-soft mt-5 max-w-lg">It is the walk home with your kids. The shop that shuts early. The road nobody reports because filling a form feels like another job.</p>
            </div>
            <div className="problem-step-b relative md:absolute md:inset-0 md:opacity-0">
              <h2 className="h2 story-ink">So people stay quiet — and the ward never knows.</h2>
              <p className="muted story-ink-soft mt-5 max-w-lg">Most complaints never reach a department. The ones that do arrive without a location, a category or an owner. Our pilot fixes that in one spoken sentence.</p>
              <div className="mt-6 flex flex-wrap gap-2">
                <span className="chip"><TriangleAlert className="h-4 w-4 text-orange-dark" /> No routing</span>
                <span className="chip"><Trash2 className="h-4 w-4 text-orange-dark" /> No ownership</span>
                <span className="chip"><Lightbulb className="h-4 w-4 text-orange-dark" /> No feedback</span>
              </div>
            </div>
          </div>
        </div>
        <div className="relative h-[48vh] min-h-[380px] md:h-[70vh]">
          <VisibleScene3D variant="problem" />
          <div className="absolute bottom-0 left-1/2 h-[82%] w-[56%] -translate-x-1/2"><Aarav pose="point" /></div>
          <div className="problem-lamp absolute right-[8%] top-[10%] opacity-40"><Lightbulb className="h-10 w-10 text-orange-deep" /></div>
        </div>
      </div>
    </section>
  )
}
