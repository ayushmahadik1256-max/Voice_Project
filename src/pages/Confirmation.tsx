import { useEffect, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Building2, CalendarClock, Check, Volume2 } from 'lucide-react'
import { useSpeak } from '../lib/speech'
import { api } from '../lib/api'
import { useLang } from '../lib/i18n'
import { usePrefersReducedMotion } from '../lib/motion'
import type { Complaint } from '../types'

export default function Confirmation() {
  const { id } = useParams()
  const location = useLocation()
  const { t, lang } = useLang()
  const speak = useSpeak()
  const reduced = usePrefersReducedMotion()
  const [complaint, setComplaint] = useState<Complaint | null>((location.state as { complaint?: Complaint } | null)?.complaint ?? null)

  useEffect(() => {
    if (!complaint && id) api.get(id).then((c) => setComplaint(c)).catch(() => {})
  }, [complaint, id])

  const reply = `Shikayat darj ho gayi. Ticket number ${complaint?.id ?? id}. Isse ${complaint?.departmentName ?? 'sanan sambandhit vibhag'} ko bhej diya gaya hai.`

  return (
    <div className="mx-auto max-w-2xl">
      <div className="ui-panel p-7 text-center sm:p-10">
        <motion.div initial={reduced ? false : { scale: 0.94, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: reduced ? 0.15 : 0.4, ease: [0.23, 1, 0.32, 1] }} className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-teal/15 text-teal">
          <Check className="h-7 w-7" />
        </motion.div>
        <p className="mt-5 text-[10px] font-bold uppercase tracking-[.16em] text-teal">Ticket created</p>
        <h1 className="mt-2 text-[26px] font-bold tracking-[-.035em] text-ink">Humne sun liya.</h1>
        <p className="mx-auto mt-2 max-w-md text-[13px] leading-6 text-muted">Your complaint is now a trackable ticket, routed to the department that can fix it.</p>

        <div className="mt-7 rounded-xl border border-line bg-[#FFF7F0] p-5 text-left">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-5">
            <div><p className="ui-label">Ticket ID</p><p className="ui-mono text-[17px] font-bold text-ink">{complaint?.id ?? id}</p></div>
            <span className="ui-badge ui-badge-OPEN">Just received</span>
          </div>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div className="flex gap-3"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-orange/10 text-orange"><Building2 className="h-4 w-4" /></span><div><p className="ui-label">Department</p><p className="text-[12px] font-bold text-ink">{complaint?.departmentName ?? 'Routing…'}</p></div></div>
            <div className="flex gap-3"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-teal/10 text-teal"><CalendarClock className="h-4 w-4" /></span><div><p className="ui-label">Expected timeline</p><p className="text-[12px] font-bold text-ink">{complaint?.urgency === 'HIGH' ? 'Action within 24 hours' : 'Action within 72 hours'}</p></div></div>
          </div>
          <div className="mt-5 rounded-lg border border-line bg-white p-4">
            <p className="ui-label">What happens now</p>
            <ol className="mt-2 grid gap-2 text-[11px] font-semibold text-muted sm:grid-cols-3"><li>1 · Officer reviews</li><li>2 · Crew visits the spot</li><li>3 · You get an update</li></ol>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          <Link to={`/track?q=${complaint?.id ?? id ?? ''}`} className="ui-btn-primary">Track this ticket <ArrowRight className="h-4 w-4" /></Link>
          <button type="button" className="ui-btn-secondary" onClick={() => speak(reply, lang)}><Volume2 className="h-4 w-4" /> Read aloud</button>
          <Link to="/report" className="ui-btn-ghost">{t('nav.report')}</Link>
        </div>
        <p className="mt-5 text-[10px] text-muted">Demo ticket · {t('hero.kicker')}</p>
      </div>
    </div>
  )
}
