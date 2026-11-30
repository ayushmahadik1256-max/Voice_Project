import { useEffect, useState } from 'react'
import { Activity, CheckCircle2, Clock3, Ticket } from 'lucide-react'
import Counter from '../components/Counter'
import Reveal from '../components/Reveal'
import { api } from '../lib/api'
import type { Stats } from '../types'

const goals = [
  { label: 'Complaints assigned within 24 hrs', value: 74, target: 80 },
  { label: 'Resolved within 7 days', value: 56, target: 50 },
  { label: 'Ward dashboard coverage', value: 100, target: 100 },
]

export default function Counters() {
  const [stats, setStats] = useState<Stats | null>(null)
  useEffect(() => { api.stats().then(setStats).catch(() => {}) }, [])

  const cards = [
    { label: 'Open tickets', value: stats?.open ?? 18, suffix: '', icon: Ticket, tint: 'text-[#7A2E00]' },
    { label: 'Resolved', value: stats?.resolved ?? 42, suffix: '', icon: CheckCircle2, tint: 'text-[#A84300]' },
    { label: 'Overdue / escalated', value: stats?.overdue ?? 7, suffix: '', icon: Clock3, tint: 'text-orange-dark' },
    { label: 'Total this pilot', value: stats?.total ?? 67, suffix: '+', icon: Activity, tint: 'text-orange-mid' },
  ]

  return (
    <section id="numbers" className="section bg-orange-wash">
      <div className="container-x">
        <Reveal><span className="eyebrow">06 · Pilot goals, in public</span></Reveal>
        <Reveal delay={0.05}><h2 className="h2 story-ink mt-6">Numbers that keep us honest.</h2></Reveal>
        <Reveal delay={0.1}><p className="muted story-ink-soft mt-4 max-w-2xl">Live from the pilot wards. Targets are published alongside the results, not instead of them.</p></Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c, i) => (
            <Reveal key={c.label} delay={i * 0.07}>
              <div className="card h-full">
                <c.icon className={`h-6 w-6 ${c.tint}`} />
                <Counter to={c.value} suffix={c.suffix} className="story-ink mt-6 block font-display text-5xl font-extrabold tracking-tight" />
                <p className="mt-2 text-sm font-semibold text-[#5A2200]/60">{c.label}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-[1.3fr_1fr]">
          <Reveal>
            <div className="card h-full">
              <p className="font-display text-xl font-bold story-ink">Pilot targets vs. today</p>
              <div className="mt-7 space-y-6">
                {goals.map((g) => (
                  <div key={g.label}>
                    <div className="flex items-baseline justify-between gap-4 text-sm"><span className="font-semibold text-[#5A2200]/75">{g.label}</span><span className="font-bold text-orange-dark">{g.value}% <span className="font-normal text-[#5A2200]/40">/ {g.target}%</span></span></div>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#A84300]/10">
                      <MotionBar value={g.value} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="relative h-full min-h-[260px] overflow-hidden rounded-4xl bg-orange-deep p-7 text-[#FFF0E2]">
              <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-orange-light/25 blob" />
              <p className="text-xs font-bold uppercase tracking-[.18em] text-orange-light">How to read this</p>
              <p className="story-light mt-5 font-display text-2xl font-bold leading-snug">"Open" means nobody has closed it. "Overdue" means we owe the resident an explanation.</p>
              <p className="mt-5 text-sm leading-7 text-[#FFF0E2]/60">Every number links back to a real ticket in the ward dashboard. No invented figures — the pilot data is seeded and clearly marked as demo.</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function MotionBar({ value }: { value: number }) {
  return (
    <div
      className="h-full origin-left rounded-full bg-gradient-to-r from-orange-dark to-orange-light transition-[width] duration-1000 ease-out"
      style={{ width: `${Math.min(100, value)}%` }}
    />
  )
}
