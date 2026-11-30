import { useLayoutEffect, useRef } from 'react'
import { AlertTriangle, CheckCircle2, Clock3, UserCheck } from 'lucide-react'
import Reveal from '../components/Reveal'
import { gsap, usePrefersReducedMotion } from '../lib/motion'

const steps = [
  { icon: UserCheck, title: 'Assigned', body: 'Ticket lands with the Electricity team. The officer sees the exact spot, not a vague address.', time: 'Within 24 hours', color: 'text-[#FFD9B8]' },
  { icon: Clock3, title: 'In progress', body: 'The crew marks a visit, adds a note, and the resident gets a status update on the same ticket.', time: 'Day 2–5', color: 'text-orange-light' },
  { icon: AlertTriangle, title: 'Escalated', body: 'If the deadline passes, the ward officer is notified automatically. It cannot quietly disappear.', time: 'Overdue only', color: 'text-orange-bright' },
  { icon: CheckCircle2, title: 'Resolved', body: 'Fixed, verified and closed — with the outcome visible on the public ward dashboard.', time: 'Target: 7 days', color: 'text-[#FFF0E2]' },
]

export default function OfficerAction() {
  const section = useRef<HTMLElement>(null)
  const reduced = usePrefersReducedMotion()

  useLayoutEffect(() => {
    if (reduced || !section.current) return
    const mm = gsap.matchMedia()
    mm.add('(min-width: 768px)', () => {
      const track = section.current!.querySelector<HTMLElement>('.tl-track')
      if (!track) return
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth + 96)
      const tl = gsap.timeline({ scrollTrigger: { trigger: section.current, start: 'top top', end: () => `+=${distance() + 400}`, scrub: 1, pin: true, invalidateOnRefresh: true, anticipatePin: 1 } })
      tl.to(track, { x: () => -distance(), ease: 'none' }, 0)
      tl.fromTo('.tl-progress', { scaleX: 0.06 }, { scaleX: 1, ease: 'none', duration: 1 }, 0)
    })
    return () => mm.revert()
  }, [reduced])

  return (
    <section ref={section} id="officer" className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-gradient-to-br from-orange-dark via-orange to-orange-light py-20 text-[#FFF0E2]">
      <div className="pointer-events-none absolute -left-32 top-[-30%] h-[600px] w-[600px] rounded-full bg-orange-haze/15 blob" />
      <div className="pointer-events-none absolute -right-20 bottom-[-40%] h-[500px] w-[500px] rounded-full bg-orange-deep/20 blob" />
      <div className="container-x">
        <Reveal><span className="eyebrow !bg-[#FFF0E2]/20 !text-[#FFF0E2]">04 · Officer action</span></Reveal>
        <Reveal delay={0.06}><h2 className="h2 story-light mt-6 max-w-3xl">The ticket doesn't stop at a inbox.</h2></Reveal>
        <Reveal delay={0.1}><p className="muted story-light-soft mt-4 max-w-2xl">A single timeline that residents and officers both see. Deadlines are visible. Escalation is automatic.</p></Reveal>
      </div>

      <div className="mt-12 overflow-x-auto px-5 pb-4 sm:px-8 md:overflow-visible md:px-0">
        <div className="tl-track mx-auto flex w-max max-w-none gap-5 px-5 md:gap-7 md:px-[max(2rem,calc((100vw-80rem)/2))]">
          {steps.map((s, i) => (
            <article key={s.title} className="relative w-[78vw] max-w-[340px] shrink-0 rounded-4xl border border-[#FFF0E2]/30 bg-[#FFF0E2]/[.14] p-7 shadow-soft backdrop-blur-lg md:w-[340px]">
              <div className="flex items-center justify-between">
                <span className={`grid h-12 w-12 place-items-center rounded-2xl bg-[#FFF0E2]/10 ${s.color}`}><s.icon className="h-6 w-6" /></span>
                <span className="font-mono text-xs text-[#FFF0E2]/40">0{i + 1}</span>
              </div>
              <h3 className="mt-6 font-display text-2xl font-bold story-light">{s.title}</h3>
              <p className="mt-3 text-sm leading-7 text-[#FFF0E2]/80">{s.body}</p>
              <span className="mt-6 inline-flex rounded-full bg-[#FFF0E2]/10 px-3 py-1.5 text-[11px] font-bold text-[#FFF0E2]/75">{s.time}</span>
            </article>
          ))}
        </div>
      </div>

      <div className="container-x mt-10">
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#FFF0E2]/12"><div className="tl-progress h-full origin-left rounded-full bg-gradient-to-r from-orange-light to-orange-bright" /></div>
        <div className="mt-3 flex items-center justify-between text-[11px] font-bold uppercase tracking-widest text-[#FFF0E2]/40"><span>Reported</span><span>Escalation alert</span><span>Resolved</span></div>
      </div>
    </section>
  )
}
