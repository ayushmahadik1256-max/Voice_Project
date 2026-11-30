import { Link } from 'react-router-dom'
import { AudioLines, Github, HeartPulse, MapPin } from 'lucide-react'
import { useLang } from '../lib/i18n'

export default function Footer() {
  const { t } = useLang()
  return (
    <footer className="relative overflow-hidden bg-orange-deep px-5 pb-10 pt-20 text-[#FFF0E2] sm:px-8">
      <div className="pointer-events-none absolute -right-32 -top-40 h-96 w-96 rounded-full bg-orange-light/25 blob" />
      <div className="container-x relative grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2.5"><span className="grid h-10 w-10 place-items-center rounded-2xl bg-orange text-[#FFF0E2]"><AudioLines className="h-5 w-5" /></span><span className="font-display text-lg font-extrabold">Shikayat <span className="text-orange-light">Suno</span></span></div>
          <p className="mt-5 max-w-sm text-sm leading-7 text-[#FFF0E2]/60">Every voice counts. Built for ward officers and residents who want a city that listens — in the language they speak at home.</p>
          <div className="mt-6 flex gap-3">
            <span className="chip !border-[#FFF0E2]/15 !bg-[#FFF0E2]/5 !text-[#FFF0E2]/75"><MapPin className="h-3.5 w-3.5" /> 10 pilot wards</span>
            <span className="chip !border-[#FFF0E2]/15 !bg-[#FFF0E2]/5 !text-[#FFF0E2]/75"><HeartPulse className="h-3.5 w-3.5" /> Hindi · Marathi · Hinglish</span>
          </div>
        </div>
        {[
          { title: 'For residents', links: [['/', t('nav.home')], ['/report', t('nav.report')], ['/track', t('nav.track')], ['/complaints', t('nav.complaints')]] },
          { title: 'Understand', links: [['/how-it-works', t('nav.how')], ['/about', t('nav.about')], ['/dashboard/public', t('nav.public')]] },
          { title: 'For the ward', links: [['/dashboard/officer', t('nav.officer')], ['/admin', t('nav.admin')], ['/report', 'Emergency guidance']] },
        ].map((col) => (
          <div key={col.title}>
            <p className="mb-5 text-xs font-bold uppercase tracking-[.18em] text-orange-light">{col.title}</p>
            <div className="grid gap-3">{col.links.map(([to, label]) => <Link key={to + label} to={to} className="text-sm text-[#FFF0E2]/65 transition-colors duration-150 hover:text-[#FFF0E2]">{label}</Link>)}</div>
          </div>
        ))}
      </div>
      <div className="container-x mt-16 flex flex-col gap-3 border-t border-[#FFF0E2]/12 pt-6 text-xs text-[#FFF0E2]/45 sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} Shikayat Suno · A civic-tech pilot</span>
        <span className="flex items-center gap-2"><Github className="h-3.5 w-3.5" /> Demo data shown until DATABASE_URL is connected.</span>
      </div>
    </footer>
  )
}
