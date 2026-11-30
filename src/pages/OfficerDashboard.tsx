import { useEffect, useState } from 'react'
import { AlertTriangle, ArrowRight, RefreshCw, Search, SlidersHorizontal } from 'lucide-react'
import { KpiCard, PageHeader, StatusBadge, Stagger } from '../components/ui'
import { api } from '../lib/api'
import { wards } from '../data/demo'
import type { Complaint, Stats, Status } from '../types'

const options: Status[] = ['OPEN', 'ASSIGNED', 'IN_PROGRESS', 'ESCALATED', 'RESOLVED']
const filters: { id: Status | 'ALL'; label: string }[] = [
  { id: 'ALL', label: 'All' },
  { id: 'OPEN', label: 'Open' },
  { id: 'ASSIGNED', label: 'Assigned' },
  { id: 'IN_PROGRESS', label: 'In progress' },
  { id: 'ESCALATED', label: 'Escalated' },
  { id: 'RESOLVED', label: 'Resolved' },
]

export default function OfficerDashboard() {
  const [rows, setRows] = useState<Complaint[]>([])
  const [stats, setStats] = useState<Stats | null>(null)
  const [status, setStatus] = useState<Status | 'ALL'>('ALL')
  const [ward, setWard] = useState('ALL')
  const [q, setQ] = useState('')
  const [selected, setSelected] = useState<Complaint | null>(null)
  const [nextStatus, setNextStatus] = useState<Status>('IN_PROGRESS')
  const [note, setNote] = useState('')
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')

  const load = () => Promise.all([api.list({ status: status === 'ALL' ? undefined : status, wardId: ward === 'ALL' ? undefined : ward, q: q.trim() || undefined }), api.stats()])
    .then(([list, nextStats]) => {
      setRows(list)
      setStats(nextStats)
      setSelected((s) => s ? list.find((x) => x.id === s.id) ?? null : null)
    })
    .catch(() => {})

  useEffect(() => { void load() }, [status, ward, q])

  const update = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selected) return
    setBusy(true)
    setMessage('')
    try {
      await api.update(selected.id, nextStatus, note || `Status changed to ${nextStatus}`)
      setNote('')
      setMessage(`Ticket ${selected.id} updated.`)
      await load()
    } catch (err) { setMessage(err instanceof Error ? err.message : 'Update failed.') } finally { setBusy(false) }
  }

  return (
    <>
      <PageHeader
        eyebrow="Operations"
        title="Officer queue"
        description="Overdue tickets are flagged. Select one to update its status — the resident sees the same note on Track."
        actions={<button type="button" className="ui-btn-secondary" onClick={() => void load()}><RefreshCw className="h-4 w-4" /> Refresh</button>}
      />

      <Stagger className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="In queue" value={stats?.open ?? 0} hint="Open and unassigned" icon={AlertTriangle} accent="orange" />
        <KpiCard label="Overdue" value={stats?.overdue ?? 0} hint="Needs escalation" icon={AlertTriangle} accent="red" />
        <KpiCard label="In progress" value={rows.filter((r) => r.status === 'IN_PROGRESS').length} hint="Crew on site" icon={RefreshCw} accent="blue" />
        <KpiCard label="Resolved" value={stats?.resolved ?? 0} hint="Verified and closed" icon={ArrowRight} accent="teal" />
      </Stagger>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <section className="ui-panel overflow-hidden">
          <div className="flex flex-wrap items-center gap-3 border-b border-line px-4 py-3.5">
            <div className="ui-segment" role="group" aria-label="Filter by status">
              {filters.map((f) => <button key={f.id} type="button" aria-pressed={status === f.id} onClick={() => setStatus(f.id)}>{f.label}</button>)}
            </div>
            <div className="ml-auto flex flex-wrap items-center gap-2">
              <div className="relative w-full sm:w-[180px]">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted/60" />
                <input className="ui-input !pl-9" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Find a ticket" aria-label="Find a ticket" />
              </div>
              <div className="relative">
                <SlidersHorizontal className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted/60" />
                <select className="ui-input !w-auto !pl-8 !pr-8" value={ward} onChange={(e) => setWard(e.target.value)} aria-label="Filter by ward">
                  <option value="ALL">All wards</option>
                  {wards.map((w) => <option key={w.id} value={w.id}>Ward {w.number}</option>)}
                </select>
              </div>
            </div>
          </div>
          <div className="ui-table-wrap ui-scroll max-h-[66vh]">
            <table className="ui-table !min-w-[600px]">
              <thead className="sticky top-0 z-10"><tr><th>Ticket</th><th>Complaint</th><th>Status</th><th>Due</th><th /></tr></thead>
              <tbody>
                {rows.map((r) => {
                  const overdue = r.status !== 'RESOLVED' && r.dueAt && new Date(r.dueAt) < new Date()
                  return (
                    <tr key={r.id} data-active={selected?.id === r.id} data-clickable="true" onClick={() => { setSelected(r); setNextStatus(r.status); setMessage('') }}>
                      <td>
                        <span className="ui-mono text-ink">{r.id}</span>
                        {overdue && <span className="mt-1 flex items-center gap-1 text-[10px] font-bold text-red-600"><AlertTriangle className="h-3 w-3" /> Overdue</span>}
                      </td>
                      <td><p className="font-semibold text-ink">{r.category}</p><p className="mt-0.5 text-[11px] text-muted">{r.location}</p></td>
                      <td><StatusBadge status={r.status} /></td>
                      <td className="whitespace-nowrap text-[12px] text-muted">{r.dueAt ? new Date(r.dueAt).toLocaleDateString() : '—'}</td>
                      <td className="text-right"><span className="ui-link">Open</span></td>
                    </tr>
                  )
                })}
                {rows.length === 0 && <tr><td colSpan={5} className="py-14 text-center text-[12px] text-muted">No tickets match this filter.</td></tr>}
              </tbody>
            </table>
          </div>
        </section>

        <aside className="ui-panel h-fit xl:sticky xl:top-24">
          <div className="ui-panel-head"><h2 className="ui-panel-title">Update a ticket</h2><span className="text-[11px] text-muted">Officer actions</span></div>
          {selected ? (
            <form className="space-y-5 p-5" onSubmit={(e) => void update(e)}>
              <div className="rounded-lg border border-line bg-[#FFF7F0] p-4">
                <p className="ui-label">Selected ticket</p>
                <p className="ui-mono font-bold text-ink">{selected.id}</p>
                <p className="mt-1.5 text-[12px] text-muted">{selected.category} · {selected.location}</p>
                <div className="mt-3"><StatusBadge status={selected.status} /></div>
              </div>
              <div>
                <label className="ui-label" htmlFor="officer-status">New status</label>
                <select id="officer-status" className="ui-input" value={nextStatus} onChange={(e) => setNextStatus(e.target.value as Status)}>
                  {options.map((s) => <option key={s} value={s}>{s.replace('_', ' ')}</option>)}
                </select>
              </div>
              <div>
                <label className="ui-label" htmlFor="officer-note">Note to resident</label>
                <textarea id="officer-note" className="ui-textarea min-h-[110px]" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Crew visited the site…" />
              </div>
              <button className="ui-btn-primary w-full" type="submit" disabled={busy}>{busy ? 'Saving…' : <>Save update <ArrowRight className="h-4 w-4" /></>}</button>
              {message && <p className="rounded-lg bg-teal/10 px-4 py-3 text-[12px] font-semibold text-teal">{message}</p>}
              <div>
                <p className="ui-label">Recent activity</p>
                <div className="mt-2 space-y-2">
                  {selected.updates.slice().reverse().slice(0, 3).map((u) => (
                    <div key={u.id} className="rounded-lg border border-line p-3 text-[11px]"><p className="font-semibold text-ink">{u.note}</p><p className="mt-1 text-muted">{u.actor} · {new Date(u.createdAt).toLocaleDateString()}</p></div>
                  ))}
                </div>
              </div>
            </form>
          ) : (
            <div className="px-5 py-14 text-center"><p className="text-[13px] font-semibold text-ink">No ticket selected</p><p className="mx-auto mt-2 max-w-[240px] text-[12px] leading-5 text-muted">Choose a row in the queue to review its details and add an update.</p></div>
          )}
        </aside>
      </div>
    </>
  )
}
