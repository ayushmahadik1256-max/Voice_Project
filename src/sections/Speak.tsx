import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { MapPin, MessageCircle, Zap } from 'lucide-react'
import Aarav from '../components/Aarav'
import Waveform from '../components/Waveform'
import Reveal from '../components/Reveal'
import { useLang } from '../lib/i18n'
import { usePrefersReducedMotion } from '../lib/motion'

const lines = [
  { text: 'The streetlight is not working near Main Road in Ward 4.', lang: 'ENGLISH' },
  { text: 'There is a deep pothole right next to the bus stop.', lang: 'ENGLISH' },
  { text: 'The garbage has not been collected for three days.', lang: 'ENGLISH' },
]

export default function Speak() {
  const reduced = usePrefersReducedMotion()
  const { t } = useLang()
  const [index, setIndex] = useState(0)
  const [typed, setTyped] = useState('')
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => {
    const full = lines[index].text
    if (reduced) { setTyped(full); return }
    let n = 0
    timer.current = window.setInterval(() => {
      n += 1
      setTyped(full.slice(0, n))
      if (n >= full.length) {
        window.clearInterval(timer.current)
        timer.current = window.setTimeout(() => setIndex((i) => (i + 1) % lines.length), 2800)
      }
    }, 52)
    return () => { window.clearInterval(timer.current) }
  }, [index, reduced])

  const done = typed === lines[index].text

  return (
    <section id="speak" className="section relative overflow-hidden bg-gradient-to-b from-orange-haze to-orange-wash">
      <div className="pointer-events-none absolute right-[-10%] top-10 h-96 w-96 rounded-full bg-orange-mid/10 blob" />
      <div className="container-x grid items-center gap-12 lg:grid-cols-2">
        <div>
          <Reveal><span className="eyebrow">02 · One sentence is enough</span></Reveal>
          <Reveal delay={0.06}><h2 className="h2 story-ink mt-6">You speak. <span className="text-gradient">We understand.</span></h2></Reveal>
          <Reveal delay={0.12}><p className="muted story-ink-soft mt-5 max-w-lg">Say it the way you would to a neighbour. In a moment the system pulls out what, where and how urgent.</p></Reveal>

          <Reveal delay={0.18}>
            <div className="mt-10 rounded-4xl border border-[#A84300]/15 bg-orange-wash/80 p-6 shadow-soft sm:p-8">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-orange-dark"><span className="h-2 w-2 animate-pulse rounded-full bg-orange" /> Live transcript</span>
                <span className="rounded-full bg-orange-haze/80 px-3 py-1 text-[11px] font-bold text-[#5A2200]/60">{lines[index].lang}</span>
              </div>
              <Waveform active className="mt-4" />
              <p className="story-ink mt-4 min-h-[72px] font-display text-xl font-semibold leading-snug sm:text-2xl">
                {typed}<span className="ml-0.5 inline-block h-6 w-[3px] animate-pulse bg-orange align-middle" />
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                <AnimatePresence mode="wait">
                  {done && (
                    <motion.div key={index} initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.1 } } }} className="flex flex-wrap gap-2">
                      {[<><MessageCircle className="h-3.5 w-3.5" /> Category: Streetlight</>, <><MapPin className="h-3.5 w-3.5" /> Ward 4 · Main Road</>, <><Zap className="h-3.5 w-3.5" /> Urgency: High</>].map((chip, i) => (
                        <motion.span key={i} variants={{ hidden: { opacity: 0, scale: 0.85 }, show: { opacity: 1, scale: 1 } }} className="chip">{chip}</motion.span>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="relative h-[50vh] min-h-[400px] lg:h-[72vh]">
          <div className="absolute inset-0 grid place-items-center">
            {[0, 1, 2].map((i) => <span key={i} className="absolute h-52 w-52 animate-ring rounded-full border border-orange/25" style={{ animationDelay: `${i * 800}ms` }} />)}
          </div>
          <div className="absolute bottom-0 left-1/2 h-[96%] w-[66%] -translate-x-1/2"><Aarav pose="speak" /></div>
          <div className="absolute bottom-[8%] right-[6%] rounded-2xl bg-orange-haze/90 px-4 py-3 text-xs font-bold text-[#5A2200] shadow-soft">“Got it.” <span className="text-orange-dark">✓</span></div>
          <div className="absolute left-1/2 top-0 -translate-x-1/2 text-center text-[11px] font-bold uppercase tracking-[.2em] text-[#5A2200]/40">{t('hero.kicker')}</div>
        </div>
      </div>
    </section>
  )
}
