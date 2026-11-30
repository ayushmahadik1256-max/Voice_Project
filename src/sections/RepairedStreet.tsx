import { motion } from 'framer-motion'
import { CheckCircle2, PartyPopper } from 'lucide-react'
import Aarav from '../components/Aarav'
import MagneticButton from '../components/MagneticButton'

export default function RepairedStreet() {
  return (
    <section className="section relative overflow-hidden bg-gradient-to-b from-orange-haze to-orange-wash">
      <div className="container-x grid items-center gap-10 lg:grid-cols-2">
        <motion.div
          className="relative h-[54vh] min-h-[400px] lg:h-[76vh]"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
        >
          <div className="absolute bottom-0 left-1/2 h-full w-[74%] -translate-x-1/2"><Aarav pose="celebrate" /></div>
        </motion.div>
        <div>
          <span className="eyebrow"><PartyPopper className="h-3.5 w-3.5" /> 05 · The point of it all</span>
          <h2 className="h2 story-ink mt-6">The street is fixed. <span className="text-gradient">Everyone can see it.</span></h2>
          <p className="muted story-ink-soft mt-5 max-w-lg">Lights switch on across the ward. The ticket closes. The resident gets a message in the language they spoke — and the next person walking that road doesn't have to report it again.</p>
          <div className="mt-8 flex flex-wrap gap-2">
            <span className="chip !border-[#A84300]/20 !bg-[#A84300]/10 !text-[#7A2E00]"><CheckCircle2 className="h-4 w-4" /> Verified fix</span>
            <span className="chip">Resident notified · English</span>
            <span className="chip">Public dashboard updated</span>
          </div>
          <div className="mt-9"><MagneticButton to="/dashboard/public">See the ward dashboard</MagneticButton></div>
        </div>
      </div>
    </section>
  )
}
