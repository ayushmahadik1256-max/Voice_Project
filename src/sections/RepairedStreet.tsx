import { motion } from 'framer-motion'
import { CheckCircle2, PartyPopper } from 'lucide-react'
import Aarav from '../components/Aarav'
import VisibleScene3D from '../components/VisibleScene3D'
import MagneticButton from '../components/MagneticButton'
import { usePrefersReducedMotion } from '../lib/motion'

const confetti = Array.from({ length: 26 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  delay: `${(i % 8) * 0.13}s`,
  color: ['#FF7A1A', '#FFB020', '#FF9A3D', '#6E2600'][i % 4],
  rotate: `${(i * 53) % 360}deg`,
}))

export default function RepairedStreet() {
  const reduced = usePrefersReducedMotion()
  return (
    <section className="section relative overflow-hidden bg-gradient-to-b from-orange-haze to-orange-wash">
      <motion.div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
      >
        {!reduced && confetti.map((c, i) => <span key={i} className="absolute top-[-20px] h-3 w-2 rounded-sm" style={{ left: c.left, background: c.color, transform: `rotate(${c.rotate})`, animation: `confetti 3.2s ${c.delay} ease-in forwards` }} />)}
      </motion.div>
      <div className="container-x grid items-center gap-10 lg:grid-cols-2">
        <motion.div
          className="relative h-[48vh] min-h-[360px] lg:h-[70vh]"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
        >
          <VisibleScene3D variant="repaired" />
          <div className="absolute bottom-0 left-1/2 h-[86%] w-[56%] -translate-x-1/2"><Aarav pose="celebrate" /></div>
          <div className="absolute right-[6%] top-[14%] rounded-2xl bg-orange-haze/85 px-4 py-3 text-xs font-bold text-[#5A2200] shadow-soft backdrop-blur">💡 Lights are back on</div>
        </motion.div>
        <div>
          <span className="eyebrow"><PartyPopper className="h-3.5 w-3.5" /> 05 · The point of it all</span>
          <h2 className="h2 story-ink mt-6">The street is fixed. <span className="text-gradient">Everyone can see it.</span></h2>
          <p className="muted story-ink-soft mt-5 max-w-lg">Lights switch on across the ward. The ticket closes. The resident gets a message in the language they spoke — and the next person walking that road doesn't have to report it again.</p>
          <div className="mt-8 flex flex-wrap gap-2">
            <span className="chip !border-[#A84300]/20 !bg-[#A84300]/10 !text-[#7A2E00]"><CheckCircle2 className="h-4 w-4" /> Verified fix</span>
            <span className="chip">Resident notified · हिंदी</span>
            <span className="chip">Public dashboard updated</span>
          </div>
          <div className="mt-9"><MagneticButton to="/dashboard/public">See the ward dashboard</MagneticButton></div>
        </div>
      </div>
    </section>
  )
}
