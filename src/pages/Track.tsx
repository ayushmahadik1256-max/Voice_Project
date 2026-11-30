import { useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowRight, Check, Clock3, Search, TriangleAlert } from 'lucide-react'
import { EmptyState, PageHeader, StatusBadge } from '../components/ui'
import { api } from '../lib/api'
import { useLang } from '../lib/i18n'
import type { Complaint, Status } from '../types'

const steps: Status[] = ['OPEN', 'ASSIGNED', 'IN_PROGRESS', 'RESOLVED']
const stepIndex: Record<Status, number> = { OPEN: 0, ASSIGNED: 1, IN_PROGRESS: 2, ESCALATED: 2, RESOLVED: 3 }

export default function Track() {
  const { t } = useLang()
  const [params, setParams] = useSearchParams()
  const [query, setQuery] = useState(params.get('q') ?? '')
  const [rows, setRows] = useState<Complaint[]>([])
  const [loading, setLoading] = useState(false)
  const [searched, setSearched] = useState(Boolean(params.get('q')))
  const lastQuery = useRef('')

  const search = async (value: string) => {
    lastQuery.current = value
    if (!value.trim()) return
    setLoading(true)
    setSearched(true)
    setParams({ q: value })
    try {
      const found = /^ss-/i.test(value.trim()) ? [await api.get(value.trim())].filter(Boolean) as Complaint[] : await api.getByPhone(value.trim())
      setRows(found)
    } finally { setLoading(false) }
  }

  useEffect(() => {
    const q = params.get('q')
    if (q && q !== lastQuery.current) { setQuery(q); void search(q) }
    else if (!q) setSearched(false)
  }, [params])

  return (
    <>
      <PageHeader
        eyebrow="Complaint tracking"
        title="Track a ticket"
        description="Enter the ticket ID from your confirmation message, or the phone number you used. No login needed."
        actions={<Link to="/complaints" className="ui-btn-secondary">Browse demo tickets <ArrowRight className="h-4 w-4" /></Link>}
      />

      <section className="ui-panel p-5">
        <form className="flex flex-col gap-3 sm:flex-row" onSubmit={(e) => { e.preventDefault(); void search(query) }}>
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted/60" />
            <input className="ui-input !h-11 !pl-10" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="SS-2026-00482 or 98XXXXXXXX" aria-label="Ticket ID or phone" />
          </div>
          <button className="ui-btn-primary !h-11" type="submit">{t('common.search')} <ArrowRight className="h-4 w-4" /></button>
        </form>
        <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] text-muted">
          <span>Try</span>
          {['SS-2026-00482', '98765'].map((example) => <button key={example} type="button" className="ui-chip hover:border-orange/40 hover:text-orange" onClick={() => { setQuery(example); void search(example) }}>{example}</button>)}
        </div>
      </section>

      {loading && <div className="mt-6 space-y-3">{[0, 1, 2].map((i) => <div key={i} className="h-28 animate-pulse rounded-xl bg-canvas" />)}</div>}

      {!loading && searched && rows.length === 0 && (
        <div className="mt-6"><EmptyState title="Nothing found yet" description="Check the ID, or try the last 6 digits of your phone number. Demo tickets are listed on the All complaints page." action={<Link to="/complaints" className="ui-btn-primary">Browse tickets</Link>} /></div>
      )}

      {!loading && rows.length > 0 && (
        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_280px]">
          {rows.map((c) => {
            const index = stepIndex[c.status]
            return (
              <section key={c.id} className="ui-panel overflow-hidden">
                <div className="ui-panel-head">
                  <div><p className="ui-label">Ticket ID</p><p className="ui-mono text-[15px] font-bold text-ink">{c.id}</p></div>
                  <StatusBadge status={c.status} />
                </div>
                <div className="p-5 sm:p-6">
                  <div><h2 className="text-[17px] font-bold tracking-tight text-ink">{c.category}</h2><p className="mt-1 text-[12px] text-muted">{c.departmentName} · {c.location}</p><p className="mt-3 max-w-2xl text-[13px] leading-6 text-ink/75">{c.description}</p></div>

                  <div className="mt-7 rounded-lg border border-line bg-[#FFF7F0] p-5">
                    <p className="ui-label">Progress</p>
                    <div className="mx-4 mt-4 h-[3px] rounded-full bg-ink/[.08]">
                      <div className="h-full rounded-full bg-orange transition-[width] duration-300 ease-out" style={{ width: `${(index / 3) * 100}%` }} />
                    </div>
                    <div className="relative mt-3 flex justify-between">
                      {steps.map((s, i) => (
                        <div key={s} className="relative z-10 flex flex-1 flex-col items-center">
                          <span className={`grid h-6 w-6 place-items-center rounded-full border-2 ${i <= index ? 'border-orange bg-orange text-white' : 'border-line bg-white text-muted/40'}`}>
                            {i < index ? <Check className="h-3 w-3" /> : <span className="h-1.5 w-1.5 rounded-full bg-current" />}
                          </span>
                          <span className={`mt-2 text-center text-[10px] font-semibold ${i <= index ? 'text-ink' : 'text-muted/60'}`}>{t(`status.${s}`)}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {c.status === 'ESCALATED' && (
                    <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-[12px] font-semibold text-red-700"><TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" /> Escalated to the ward officer — this ticket is overdue.</div>
                  )}

                  <div className="mt-7">
                    <p className="ui-label">Activity · {c.updates.length}</p>
                    <div className="mt-3 space-y-3">
                      {c.updates.slice().reverse().map((u) => (
                        <div key={u.id} className="flex gap-3 rounded-lg border border-line p-3.5">
                          <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-canvas text-muted"><Clock3 className="h-3.5 w-3.5" /></span>
                          <div><p className="text-[12px] font-semibold text-ink">{u.note}</p><p className="mt-1 text-[10px] text-muted">{u.actor} · {new Date(u.createdAt).toLocaleString()}</p></div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            )
          })}

          <aside className="space-y-4">
            <div className="ui-panel p-5">
              <h2 className="ui-panel-title">What happens next</h2>
              <ol className="mt-4 space-y-3 text-[12px] leading-5 text-muted">
                <li className="flex gap-2.5"><span className="font-bold text-orange">1</span> The department reviews the ticket.</li>
                <li className="flex gap-2.5"><span className="font-bold text-orange">2</span> A crew is assigned to the location.</li>
                <li className="flex gap-2.5"><span className="font-bold text-orange">3</span> Status notes appear here as work happens.</li>
                <li className="flex gap-2.5"><span className="font-bold text-orange">4</span> The ticket closes when the fix is verified.</li>
              </ol>
            </div>
            <div className="ui-panel p-5">
              <p className="ui-label">Need help?</p>
              <p className="mt-2 text-[12px] leading-5 text-muted">Emergency? Call 112, 101 or 1906 first. Civic tickets are not for immediate danger.</p>
              <Link to="/how-it-works" className="ui-link mt-3 inline-flex items-center gap-1">How it works <ArrowRight className="h-3 w-3" /></Link>
            </div>
          </aside>
        </div>
      )}
    </>
  )
}
