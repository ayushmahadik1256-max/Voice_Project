import { motion } from 'framer-motion'
import { ArrowDown, Mic2, Play, Sparkles } from 'lucide-react'
import Aarav from '../components/Aarav'
import MagneticButton from '../components/MagneticButton'
import { useLang } from '../lib/i18n'
import { scrollToId, usePrefersReducedMotion } from '../lib/motion'

const words = ['hero.title1', 'hero.title2']

export default function Hero() {
  const { t } = useLang()
  const reduced = usePrefersReducedMotion()

  return (
    <section id="hero" className="relative min-h-[100svh] overflow-hidden bg-gradient-to-br from-orange-bright via-orange to-orange-mid pt-[72px]">
      <div className="pointer-events-none absolute -left-40 top-10 h-[520px] w-[520px] rounded-full bg-orange-deep/20 blob" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-[560px] w-[560px] rounded-full bg-orange-haze/30 blob" />
      <div className="pointer-events-none absolute inset-0 orange-grid opacity-40 [mask-image:linear-gradient(to_bottom,transparent,black_25%,transparent_85%)]" />

      <div className="container-x relative grid min-h-[calc(100svh-72px)] items-center gap-8 py-12 lg:grid-cols-[1.05fr_.95fr] lg:gap-4 lg:py-0">
        <div className="relative z-10">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="eyebrow"><Sparkles className="h-3.5 w-3.5" /> {t('hero.kicker')}</motion.div>

          <h1 className="display story-ink mt-7">
            {words.map((line, li) => (
              <span key={line} className="mask-line">
                {t(line).split(' ').map((word, i) => (
                  <motion.span
                    key={`${line}-${i}`}
                    className="mask-word"
                    initial={reduced ? false : { y: '110%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.85, delay: 0.15 + li * 0.28 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {word}{' '}
                  </motion.span>
                ))}
              </span>
            ))}
          </h1>

          <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65, duration: 0.6 }} className="muted story-ink-soft mt-7 max-w-xl">{t('hero.sub')}</motion.p>

          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.6 }} className="mt-9 flex flex-wrap items-center gap-3">
            <MagneticButton to="/report"><Mic2 className="h-5 w-5" /> {t('hero.tap')}</MagneticButton>
            <MagneticButton variant="ghost" onClick={() => scrollToId('problem')}><Play className="h-4 w-4" /> {t('hero.demo')}</MagneticButton>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }} className="mt-12 flex items-center gap-3 text-xs font-semibold text-[#5A2200]/55">
            <span className="grid h-8 w-8 place-items-center rounded-full border border-[#5A2200]/20"><ArrowDown className="h-4 w-4" /></span>
            {t('hero.scroll')}
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }} className="relative h-[58vh] min-h-[420px] sm:h-[70vh] lg:h-[86vh]">
          <div className="absolute bottom-0 left-1/2 h-full w-[82%] -translate-x-1/2 sm:w-[72%]"><Aarav pose="jump" /></div>
        </motion.div>
      </div>
    </section>
  )
}
