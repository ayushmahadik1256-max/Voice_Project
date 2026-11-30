import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Building2, Check, Ticket as TicketIcon } from 'lucide-react'
import Aarav from '../components/Aarav'
import VisibleScene3D from '../components/VisibleScene3D'
import Reveal from '../components/Reveal'
import MagneticButton from '../components/MagneticButton'
import { usePrefersReducedMotion } from '../lib/motion'

export default function TicketSection() {
  const reduced = usePrefersReducedMotion()
  const [flipped, setFlipped] = useState(false)

  return (
    <section id="ticket" className="section relative overflow-hidden bg-gradient-to-b from-orange-wash to-orange-haze">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2">
        <div>
          <Reveal><span className="eyebrow">03 · A real ticket, instantly</span></Reveal>
          <Reveal delay={0.06}><h2 className="h2 story-ink mt-6">One ID. One owner. <span className="text-gradient">Zero confusion.</span></h2></Reveal>
          <Reveal delay={0.12}><p className="muted story-ink-soft mt-5 max-w-lg">The complaint becomes a trackable ticket, then routes itself to the department that can actually fix it — Electricity, Roads, Sanitation, Waterworks, Drainage or Traffic.</p></Reveal>
          <Reveal delay={0.18}>
            <div className="mt-8 flex flex-wrap items-center gap-3 rounded-4xl border border-[#A84300]/10 bg-orange-wash/80 p-5 shadow-soft">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-orange/10 text-orange-dark"><Building2 className="h-5 w-5" /></span>
              <div className="mr-auto"><p className="text-xs font-bold uppercase tracking-wider text-[#5A2200]/50">Routed to</p><p className="font-bold story-ink">Electricity &amp; Streetlights</p></div>
              <span className="chip !border-[#A84300]/20 !bg-[#A84300]/10 !text-[#7A2E00]"><Check className="h-3.5 w-3.5" /> Auto-assigned</span>
            </div>
          </Reveal>
          <Reveal delay={0.22} className="mt-8"><MagneticButton to="/track">Track a ticket <ArrowRight className="h-4 w-4" /></MagneticButton></Reveal>
        </div>

        <div className="relative h-[56vh] min-h-[430px] lg:h-[76vh]">
          <div className="absolute inset-0"><VisibleScene3D variant="ticket" /></div>
          <div className="absolute bottom-0 left-1/2 h-[88%] w-[60%] -translate-x-1/2"><Aarav pose="ticket" /></div>
          <motion.div
            className="absolute left-1/2 top-[16%] z-10 w-[min(84%,340px)] [perspective:1200px]"
            initial={reduced ? false : { opacity: 0, x: -140, rotate: -8 }}
            whileInView={{ opacity: 1, x: 0, rotate: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            onViewportEnter={() => !reduced && window.setTimeout(() => setFlipped(true), 1100)}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div className="relative aspect-[1.62/1] w-full [transform-style:preserve-3d]" animate={{ rotateY: flipped ? 180 : 0 }} transition={{ duration: 0.9, ease: [0.77, 0, 0.175, 1] }}>
              <div className="absolute inset-0 flex flex-col justify-between rounded-3xl border border-[#A84300]/25 bg-orange-haze/95 p-6 text-[#5A2200] shadow-glow [backface-visibility:hidden]">
                <div className="flex items-center justify-between"><span className="font-display text-lg font-extrabold">Shikayat <span className="text-orange-dark">Suno</span></span><TicketIcon className="h-5 w-5 text-orange-dark" /></div>
                <div className="h-2 w-2/3 rounded-full bg-orange/80" />
                <div className="space-y-2"><div className="h-2 w-1/2 rounded-full bg-[#A84300]/20" /><div className="h-2 w-1/3 rounded-full bg-[#A84300]/12" /></div>
                <p className="text-xs font-bold text-[#5A2200]/50">Flipping to your ticket…</p>
              </div>
              <div className="absolute inset-0 flex flex-col justify-between rounded-3xl bg-gradient-to-br from-orange to-orange-light p-6 text-[#5A2200] shadow-glow [backface-visibility:hidden] [transform:rotateY(180deg)]">
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest"><span>Civic ticket</span><span>Ward 04</span></div>
                <p className="font-mono text-2xl font-extrabold tracking-tight sm:text-3xl">SS-2026-00482</p>
                <div className="flex items-center justify-between text-xs font-semibold"><span>Streetlight · Main Road</span><span className="rounded-full bg-[#6E2600]/25 px-3 py-1">HIGH</span></div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
