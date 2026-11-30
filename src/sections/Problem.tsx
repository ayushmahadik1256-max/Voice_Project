import { useLayoutEffect, useRef } from 'react'
import { Lightbulb, Trash2, TriangleAlert } from 'lucide-react'
import Aarav from '../components/Aarav'
import Reveal from '../components/Reveal'
import { gsap, usePrefersReducedMotion } from '../lib/motion'

export default function Problem() {
  const section = useRef<HTMLElement>(null)
  const reduced = usePrefersReducedMotion()

  useLayoutEffect(() => {
    if (reduced || !section.current) return
    const mm = gsap.matchMedia()
    mm.add('(min-width: 768px)', () => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: section.current, start: 'top top', end: '+=200%', scrub: 0.7, pin: true, anticipatePin: 1, invalidateOnRefresh: true } })
      tl.to('.problem-dim', { opacity: 0.78, duration: 0.8, ease: 'none' }, 0)
      tl.fromTo('.problem-step-a', { opacity: 0, y: 56 }, { opacity: 1, y: 0, duration: 0.9, ease: 'power2.out' }, 0.15)
      tl.to('.problem-step-a', { opacity: 0, y: -40, duration: 0.6, ease: 'power2.in' }, 1.0)
      tl.fromTo('.problem-step-b', { opacity: 0, y: 56 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, 1.45)
      tl.to('.problem-dim', { opacity: 0.12, duration: 0.8, ease: 'none' }, 2.1)
      tl.to('.problem-lamp', { opacity: 1, textShadow: '0 0 40px #FFB020', duration: 0.8, ease: 'none' }, 2.2)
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
            <div className={`problem-step-a relative mb-10 ${reduced ? '' : 'md:absolute md:inset-0 md:mb-0'}`}>
              <h2 className="h2 story-ink">A broken streetlight isn't just a light.</h2>
              <p className="muted story-ink-soft mt-5 max-w-lg">It is the walk home with your kids. The shop that shuts early. The road nobody reports because filling a form feels like another job.</p>
            </div>
            <div className={`problem-step-b relative ${reduced ? '' : 'md:absolute md:inset-0 md:opacity-0'}`}>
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
        <div className="relative h-[52vh] min-h-[420px] md:h-[74vh]">
          <div className="absolute inset-0 grid grid-cols-2 gap-3 overflow-hidden rounded-4xl">
            <figure className="relative overflow-hidden rounded-4xl border border-[#A84300]/15 shadow-soft">
              <img src="/story/street-light.jpg" alt="A real street light beside a road" loading="lazy" decoding="async" className="h-full w-full object-cover object-center" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#6E2600]/45 via-transparent to-orange-haze/20" />
              <figcaption className="absolute bottom-3 left-3 rounded-full bg-[#FFF0E2]/90 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#7A2E00]">Streetlight</figcaption>
            </figure>
            <figure className="relative overflow-hidden rounded-4xl border border-[#A84300]/15 shadow-soft">
              <img src="/story/dustbin.jpg" alt="An overflowing street dustbin" loading="lazy" decoding="async" className="h-full w-full object-cover object-center" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#6E2600]/45 via-transparent to-orange-haze/20" />
              <figcaption className="absolute bottom-3 left-3 rounded-full bg-[#FFF0E2]/90 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#7A2E00]">Dustbin</figcaption>
            </figure>
          </div>
          <div className="absolute bottom-0 left-1/2 h-[94%] w-[68%] -translate-x-1/2"><Aarav pose="point" /></div>
          <div className="problem-lamp absolute right-[8%] top-[10%] z-10 opacity-40"><Lightbulb className="h-10 w-10 text-orange-deep" /></div>
        </div>
      </div>
    </section>
  )
}
