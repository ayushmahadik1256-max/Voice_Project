import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowRight, Plus, Search, SlidersHorizontal } from 'lucide-react'
import { Drawer, EmptyState, PageHeader, StatusBadge } from '../components/ui'
import { api } from '../lib/api'
import { wards } from '../data/demo'
import type { Complaint, Status } from '../types'

const filters: { id: Status | 'ALL'; label: string }[] = [
  { id: 'ALL', label: 'All' },
  { id: 'OPEN', label: 'Open' },
  { id: 'ASSIGNED', label: 'Assigned' },
  { id: 'IN_PROGRESS', label: 'In progress' },
  { id: 'ESCALATED', label: 'Escalated' },
  { id: 'RESOLVED', label: 'Resolved' },
]

export default function MyComplaints() {
  const [params] = useSearchParams()
  const initial = (params.get('status') as Status | null) ?? 'ALL'
  const [status, setStatus] = useState<Status | 'ALL'>(filters.some((f) => f.id === initial) ? initial : 'ALL')
  const [ward, setWard] = useState('ALL')
  const [q, setQ] = useState('')
  const [rows, setRows] = useState<Complaint[]>([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState<Complaint | null>(null)

  useEffect(() => {
    let alive = true
    setLoading(true)
    api.list({ status: status === 'ALL' ? undefined : status, wardId: ward === 'ALL' ? undefined : ward, q: q.trim() || undefined })
      .then((list) => { if (alive) { setRows(list); setSelected((s) => s ? list.find((r) => r.id === s.id) ?? null : null) } })
      .catch(() => {})
      .finally(() => { if (alive) setLoading(false) })
    return () => { alive = false }
  }, [status, ward, q])

  return (
    <>
      <PageHeader
        eyebrow="Complaint registry"
        title="All complaints"
        description="Every ticket in the pilot workspace. Filter by state or ward, then open one to see its full history."
        actions={<Link to="/report" className="ui-btn-primary"><Plus className="h-4 w-4" /> New complaint</Link>}
      />

      <section className="ui-panel overflow-hidden">
        <div className="flex flex-wrap items-center gap-3 border-b border-line px-4 py-3.5">
          <div className="ui-segment" role="group" aria-label="Filter by status">
            {filters.map((f) => <button key={f.id} type="button" aria-pressed={status === f.id} onClick={() => setStatus(f.id)}>{f.label}</button>)}
          </div>
          <div className="ml-auto flex flex-wrap items-center gap-2">
            <div className="relative w-full sm:w-[220px]">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted/60" />
              <input className="ui-input !pl-9" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search ID or keyword" aria-label="Search complaints" />
            </div>
            <div className="relative">
              <SlidersHorizontal className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted/60" />
              <select className="ui-input !w-auto !pl-8 !pr-8" value={ward} onChange={(e) => setWard(e.target.value)} aria-label="Filter by ward">
                <option value="ALL">All wards</option>
                {wards.map((w) => <option key={w.id} value={w.id}>Ward {w.number} · {w.name}</option>)}
              </select>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="space-y-3 p-5">{[0, 1, 2, 3, 4].map((i) => <div key={i} className="h-10 animate-pulse rounded-lg bg-canvas" />)}</div>
        ) : rows.length === 0 ? (
          <div className="p-5"><EmptyState title="No tickets in this view" description="Try a different status, ward or search term — or file a new complaint." action={<Link to="/report" className="ui-btn-primary">New complaint</Link>} /></div>
        ) : (
          <div className="ui-table-wrap">
            <table className="ui-table">
              <thead><tr><th>Ticket</th><th>Complaint</th><th>Ward / location</th><th>Status</th><th>Created</th><th /></tr></thead>
              <tbody>
                {rows.map((c) => (
                  <tr key={c.id} data-clickable="true" data-active={selected?.id === c.id} onClick={() => setSelected(c)}>
                    <td><span className="ui-mono text-ink">{c.id}</span></td>
                    <td><p className="font-semibold text-ink">{c.category}</p><p className="mt-0.5 max-w-[280px] truncate text-[11px] text-muted">{c.description}</p></td>
                    <td><p className="text-[12px] text-ink">{c.wardName ?? `Ward ${c.wardId}`}</p><p className="mt-0.5 text-[11px] text-muted">{c.location}</p></td>
                    <td><StatusBadge status={c.status} /></td>
                    <td className="whitespace-nowrap text-[12px] text-muted">{new Date(c.createdAt).toLocaleDateString()}</td>
                    <td className="text-right"><Link to={`/track?q=${c.id}`} className="ui-link inline-flex items-center gap-1" onClick={(e) => e.stopPropagation()}>Track <ArrowRight className="h-3 w-3" /></Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <div className="flex items-center justify-between border-t border-line px-5 py-3 text-[11px] text-muted"><span>{rows.length} ticket{rows.length === 1 ? '' : 's'}</span><span>Seeded demo data</span></div>
      </section>

      <Drawer
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.category ?? 'Ticket'}
        subtitle={selected?.id}
        footer={<Link to={`/track?q=${selected?.id ?? ''}`} className="ui-btn-primary w-full">Open full timeline <ArrowRight className="h-4 w-4" /></Link>}
      >
        {selected && (
          <div className="space-y-5">
            <div className="flex items-center justify-between"><StatusBadge status={selected.status} /><span className="text-[11px] text-muted">{new Date(selected.createdAt).toLocaleString()}</span></div>
            <div><p className="ui-label">Description</p><p className="text-[13px] leading-6 text-ink">{selected.description}</p></div>
            <div className="grid grid-cols-2 gap-4 rounded-lg border border-line bg-[#FFF7F0] p-4">
              <div><p className="ui-label">Department</p><p className="text-[12px] font-semibold text-ink">{selected.departmentName ?? '—'}</p></div>
              <div><p className="ui-label">Urgency</p><p className="text-[12px] font-semibold text-ink">{selected.urgency}</p></div>
              <div><p className="ui-label">Location</p><p className="text-[12px] font-semibold text-ink">{selected.location}</p></div>
              <div><p className="ui-label">Due</p><p className="text-[12px] font-semibold text-ink">{selected.dueAt ? new Date(selected.dueAt).toLocaleDateString() : '—'}</p></div>
            </div>
            <div>
              <p className="ui-label">Updates · {selected.updates.length}</p>
              <div className="space-y-3">
                {selected.updates.slice().reverse().map((u) => (
                  <div key={u.id} className="rounded-lg border border-line p-3">
                    <p className="text-[12px] font-semibold text-ink">{u.note}</p>
                    <p className="mt-1 text-[10px] text-muted">{u.actor} · {new Date(u.createdAt).toLocaleString()}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </Drawer>
    </>
  )
}
