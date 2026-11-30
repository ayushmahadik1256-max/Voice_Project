import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Activity, AlertTriangle, ArrowRight, ArrowUpRight, AudioLines, BarChart3,
  CheckCircle2, ClipboardCheck, Clock3, Mic2, Plus, ScanSearch, SquarePen, Ticket,
} from 'lucide-react'
import { KpiCard, Meter, PageHeader, StatusBadge, Stagger } from '../components/ui'
import { api } from '../lib/api'
import type { Complaint, Status, Stats } from '../types'

const pipeline: { status: Status; tone: 'orange' | 'blue' | 'red' | 'teal' }[] = [
  { status: 'OPEN', tone: 'orange' },
  { status: 'ASSIGNED', tone: 'blue' },
  { status: 'IN_PROGRESS', tone: 'orange' },
  { status: 'ESCALATED', tone: 'red' },
  { status: 'RESOLVED', tone: 'teal' },
]

const actions = [
  { to: '/report', label: 'File a complaint', hint: 'Speak in Hindi, Marathi or English', icon: SquarePen },
  { to: '/track', label: 'Track a ticket', hint: 'Search by ID or phone number', icon: ScanSearch },
  { to: '/dashboard/public', label: 'Ward analytics', hint: 'See how the pilot is performing', icon: BarChart3 },
  { to: '/dashboard/officer', label: 'Officer queue', hint: 'Review and update live tickets', icon: ClipboardCheck },
]

function greeting() {
  const h = new Date().getHours()
  return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'
}

export default function Overview() {
  const navigate = useNavigate()
  const [rows, setRows] = useState<Complaint[]>([])
  const [stats, setStats] = useState<Stats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let alive = true
    Promise.all([api.list(), api.stats()])
      .then(([list, nextStats]) => { if (alive) { setRows(list); setStats(nextStats) } })
      .catch(() => {})
      .finally(() => { if (alive) setLoading(false) })
    return () => { alive = false }
  }, [])

  const recent = [...rows].sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt)).slice(0, 5)
  const maxStatus = Math.max(1, ...pipeline.map((p) => rows.filter((r) => r.status === p.status).length))

  return (
    <>
      <PageHeader
        eyebrow="Workspace overview"
        title={`${greeting()}, Aarav.`}
        description="A live view of the complaints moving through your ward — from first voice to verified fix."
        actions={
          <>
            <Link to="/track" className="ui-btn-secondary"><ScanSearch className="h-4 w-4" /> Track a ticket</Link>
            <Link to="/report" className="ui-btn-primary"><Plus className="h-4 w-4" /> New complaint</Link>
          </>
        }
      />

      <Stagger className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="Total tickets" value={stats?.total ?? rows.length} hint="Across 10 pilot wards" icon={Ticket} accent="blue" />
        <KpiCard label="Open now" value={stats?.open ?? 0} hint="Awaiting first response" icon={Activity} accent="orange" />
        <KpiCard label="Resolved" value={stats?.resolved ?? 0} hint="Verified and closed" icon={CheckCircle2} accent="teal" />
        <KpiCard label="Overdue" value={stats?.overdue ?? 0} hint="Escalated to ward officer" icon={AlertTriangle} accent="red" />
      </Stagger>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.65fr_1fr]">
        <section className="ui-panel overflow-hidden">
          <div className="ui-panel-head">
            <div><h2 className="ui-panel-title">Recent complaints</h2><p className="mt-1 text-[11px] text-muted">Latest tickets across all wards</p></div>
            <Link to="/complaints" className="ui-link inline-flex items-center gap-1">View all <ArrowRight className="h-3.5 w-3.5" /></Link>
          </div>
          {loading ? (
            <div className="space-y-3 p-5">{[0, 1, 2, 3, 4].map((i) => <div key={i} className="h-10 animate-pulse rounded-lg bg-canvas" />)}</div>
          ) : recent.length === 0 ? (
            <div className="p-5"><p className="py-10 text-center text-[13px] text-muted">No tickets yet. File the first one.</p></div>
          ) : (
            <div className="ui-table-wrap">
              <table className="ui-table !min-w-[560px]">
                <thead><tr><th>Ticket</th><th>Complaint</th><th>Status</th><th>Created</th><th /></tr></thead>
                <tbody>
                  {recent.map((c) => (
                    <tr key={c.id} data-clickable="true" onClick={() => navigate(`/track?q=${c.id}`)}>
                      <td><span className="ui-mono text-ink">{c.id}</span></td>
                      <td><p className="font-semibold text-ink">{c.category}</p><p className="mt-0.5 text-[11px] text-muted">{c.location}</p></td>
                      <td><StatusBadge status={c.status} /></td>
                      <td className="whitespace-nowrap text-[12px] text-muted">{new Date(c.createdAt).toLocaleDateString()}</td>
                      <td className="text-right"><ArrowUpRight className="ml-auto h-4 w-4 text-muted/50" /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <div className="grid gap-6">
          <section className="ui-panel p-5">
            <div className="flex items-center justify-between">
              <div><h2 className="ui-panel-title">Voice intake</h2><p className="mt-1 text-[11px] text-muted">One sentence becomes a routed ticket</p></div>
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-orange/10 text-orange"><AudioLines className="h-4 w-4" /></span>
            </div>
            <div className="mt-5 rounded-lg border border-line bg-[#FFF7F0] p-4">
              <p className="text-[13px] font-medium italic text-ink">“Main road pe streetlight kharab hai…”</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                <span className="ui-chip">Streetlight</span><span className="ui-chip">Ward 04</span><span className="ui-chip !text-orange">High urgency</span>
              </div>
            </div>
            <Link to="/report" className="ui-btn-primary mt-5 w-full"><Mic2 className="h-4 w-4" /> Tap to speak</Link>
            <p className="mt-3 text-center text-[11px] text-muted">Hindi · Marathi · Hinglish</p>
          </section>

          <section className="ui-panel p-5">
            <div className="flex items-center justify-between">
              <h2 className="ui-panel-title">Pipeline health</h2>
              <Link to="/complaints" className="ui-link">Details</Link>
            </div>
            <div className="mt-5 space-y-4">
              {pipeline.map((p) => {
                const count = rows.filter((r) => r.status === p.status).length
                return (
                  <div key={p.status}>
                    <div className="mb-1.5 flex items-center justify-between gap-2"><span className="text-[12px] font-medium text-ink">{p.status.replace('_', ' ').toLowerCase()}</span><span className="ui-num text-[12px] font-bold text-muted">{count}</span></div>
                    <Meter value={(count / maxStatus) * 100} tone={p.tone} />
                  </div>
                )
              })}
            </div>
          </section>
        </div>
      </div>

      <section className="mt-6 ui-panel p-5">
        <h2 className="ui-panel-title">Quick actions</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {actions.map((a) => (
            <Link key={a.to} to={a.to} className="group flex items-center gap-3 rounded-lg border border-line p-4 outline-none transition-[border-color,background-color,transform] duration-150 ease-out hover:border-orange/40 hover:bg-orange/[.03] active:scale-[.99] focus-visible:ring-4 focus-visible:ring-orange/15">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-canvas text-ink transition-colors group-hover:bg-orange/10 group-hover:text-orange"><a.icon className="h-4 w-4" /></span>
              <span className="min-w-0"><span className="block text-[13px] font-bold text-ink">{a.label}</span><span className="block truncate text-[11px] text-muted">{a.hint}</span></span>
              <ArrowRight className="ml-auto h-4 w-4 shrink-0 text-muted/40 transition-transform duration-150 group-hover:translate-x-0.5" />
            </Link>
          ))}
        </div>
      </section>

      <p className="mt-6 flex items-center gap-2 text-[11px] text-muted"><Clock3 className="h-3.5 w-3.5" /> Demo dataset · figures are seeded, not live civic reports.</p>
    </>
  )
}
