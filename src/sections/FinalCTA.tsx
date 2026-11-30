import { ArrowUpRight, Mic2 } from 'lucide-react'
import Aarav from '../components/Aarav'
import MagneticButton from '../components/MagneticButton'
import Reveal from '../components/Reveal'
import { Link } from 'react-router-dom'

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-orange-dark via-orange to-orange-light py-24 text-[#FFF0E2] sm:py-32">
      <div className="pointer-events-none absolute -left-32 top-[-30%] h-[600px] w-[600px] rounded-full bg-orange-haze/15 blob" />
      <div className="pointer-events-none absolute -right-20 bottom-[-40%] h-[500px] w-[500px] rounded-full bg-orange-deep/20 blob" />
      <div className="container-x relative grid items-center gap-10 lg:grid-cols-[1fr_.6fr]">
        <div>
          <Reveal><span className="eyebrow !bg-[#FFF0E2]/20 !text-[#FFF0E2]">Your ward. Your voice.</span></Reveal>
          <Reveal delay={0.05}><h2 className="display story-light mt-6">Make your voice <span className="text-orange-haze">heard.</span></h2></Reveal>
          <Reveal delay={0.1}><p className="mt-6 max-w-xl text-lg leading-relaxed text-[#FFF0E2]/85">One spoken sentence is all it takes. We'll take it from there — and you'll know exactly where it goes.</p></Reveal>
          <Reveal delay={0.15} className="mt-10"><MagneticButton variant="ghost" to="/report" className="!border-none !bg-orange-deep !text-[#FFF0E2] !shadow-[0_18px_45px_-18px_rgba(110,38,0,.7)]"><Mic2 className="h-5 w-5" /> Report a complaint <ArrowUpRight className="h-4 w-4" /></MagneticButton></Reveal>
          <Reveal delay={0.2}><div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-xs font-bold text-[#FFF0E2]/75"><span>✓ No forms</span><span>✓ Speak naturally</span><span>✓ Track by ticket ID</span></div></Reveal>
        </div>
        <div className="relative h-[420px] sm:h-[560px]"><div className="absolute bottom-0 left-1/2 h-full w-[86%] -translate-x-1/2"><Aarav pose="jump" floating={false} /></div></div>
      </div>
      <div className="container-x relative mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-[#FFF0E2]/25 pt-8 text-xs font-semibold text-[#FFF0E2]/70">
        <span>Shikayat Suno · A voice-first civic complaint pilot</span>
        <div className="flex gap-5"><Link className="hover:text-[#FFF0E2]" to="/how-it-works">How it works</Link><Link className="hover:text-[#FFF0E2]" to="/about">About</Link><Link className="hover:text-[#FFF0E2]" to="/dashboard/public">Ward data</Link></div>
      </div>
    </section>
  )
}
