import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, AudioLines } from 'lucide-react'
import clsx from 'clsx'
import { useLang } from '../lib/i18n'
import LanguageToggle from './LanguageToggle'
import MagneticButton from './MagneticButton'

const primary = [
  { to: '/', key: 'nav.home' },
  { to: '/how-it-works', key: 'nav.how' },
  { to: '/report', key: 'nav.report' },
  { to: '/track', key: 'nav.track' },
  { to: '/complaints', key: 'nav.complaints' },
]
const more = [
  { to: '/dashboard/public', key: 'nav.public' },
  { to: '/dashboard/officer', key: 'nav.officer' },
  { to: '/admin', key: 'nav.admin' },
  { to: '/about', key: 'nav.about' },
]

export default function Navbar() {
  const { t } = useLang()
  const [open, setOpen] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => { setOpen(false); setMoreOpen(false) }, [location.pathname])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={clsx('fixed inset-x-0 top-0 z-50 transition-all duration-300', scrolled ? 'bg-white/85 shadow-[0_8px_30px_-20px_rgba(15,42,74,.4)] backdrop-blur-xl' : 'bg-white/60 backdrop-blur-md')}>
      <nav className="container-x flex h-[72px] items-center justify-between gap-4" aria-label="Main navigation">
        <Link to="/" className="flex shrink-0 items-center gap-2.5" aria-label="Shikayat Suno home">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-orange to-orange-light text-white shadow-glow"><AudioLines className="h-5 w-5" /></span>
          <span className="font-display text-[17px] font-extrabold tracking-tight text-ink sm:text-lg">Shikayat <span className="text-orange">Suno</span></span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {primary.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} className={({ isActive }) => clsx('rounded-full px-3.5 py-2 text-[13px] font-semibold transition-colors', isActive ? 'bg-orange/10 text-orange' : 'text-ink/65 hover:bg-ink/5 hover:text-ink')}>
              {t(l.key)}
            </NavLink>
          ))}
          <div className="relative">
            <button onClick={() => setMoreOpen((v) => !v)} className="rounded-full px-3.5 py-2 text-[13px] font-semibold text-ink/65 transition-colors hover:bg-ink/5 hover:text-ink" aria-expanded={moreOpen}>
              More ▾
            </button>
            <AnimatePresence>
              {moreOpen && (
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} className="glass absolute right-0 mt-2 w-56 p-2 shadow-soft">
                  {more.map((l) => <NavLink key={l.to} to={l.to} className="block rounded-2xl px-4 py-2.5 text-sm font-semibold text-ink/70 hover:bg-orange/10 hover:text-orange">{t(l.key)}</NavLink>)}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block"><LanguageToggle compact /></div>
          <MagneticButton to="/report" className="hidden !min-h-[44px] !px-5 !py-2 sm:inline-flex"> 🚀 <span className="hidden xl:inline">{t('nav.reportCta')}</span><span className="xl:hidden">{t('nav.report')}</span></MagneticButton>
          <button className="grid h-11 w-11 place-items-center rounded-2xl border border-ink/10 text-ink lg:hidden" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu" aria-expanded={open}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-ink/5 bg-white/95 backdrop-blur-xl lg:hidden">
            <div className="container-x grid gap-1 py-5">
              {[...primary, ...more].map((l) => <NavLink key={l.to} to={l.to} className={({ isActive }) => clsx('rounded-2xl px-4 py-3 font-semibold', isActive ? 'bg-orange/10 text-orange' : 'text-ink/70')}>{t(l.key)}</NavLink>)}
              <div className="pt-3 sm:hidden"><LanguageToggle /></div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
