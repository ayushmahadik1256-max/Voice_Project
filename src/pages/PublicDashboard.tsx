import { useEffect, useState } from 'react'
import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { AlertTriangle, CheckCircle2, Clock3, Info, Ticket } from 'lucide-react'
import { KpiCard, PageHeader, Stagger } from '../components/ui'
import { api } from '../lib/api'
import { wards } from '../data/demo'
import type { Complaint, Stats } from '../types'

const palette: Record<string, string> = { OPEN: '#FF7A1A', ASSIGNED: '#3B82F6', IN_PROGRESS: '#FFB020', ESCALATED: '#EF4444', RESOLVED: '#14B8A6' }
const tooltipStyle = { borderRadius: 10, border: '1px solid #F0D8C4', fontSize: 12, boxShadow: '0 8px 24px -12px rgba(90,34,0,.3)' }

export default function PublicDashboard() {
  const [rows, setRows] = useState<Complaint[]>([])
  const [stats, setStats] = useState<Stats | null>(null)
  useEffect(() => { void api.list().then(setRows); void api.stats().then(setStats) }, [])

  const byWard = wards.map((w) => ({
    name: `W${w.number}`,
    open: rows.filter((r) => r.wardId === w.id && r.status !== 'RESOLVED').length,
    resolved: rows.filter((r) => r.wardId === w.id && r.status === 'RESOLVED').length,
  }))
  const byStatus = Object.keys(palette).map((s) => ({ name: s, value: rows.filter((r) => r.status === s).length }))

  return (
    <>
      <PageHeader
        eyebrow="Operations · Reporting"
        title="Ward analytics"
        description="Pilot data across 10 wards. Illustrative sample tickets until a live database is connected."
        actions={<span className="ui-chip"><Info className="h-3.5 w-3.5 text-orange" /> Demo dataset</span>}
      />

      <Stagger className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="Total" value={stats?.total ?? rows.length} hint="Tickets in the pilot" icon={Ticket} accent="blue" />
        <KpiCard label="Open" value={stats?.open ?? 0} hint="Awaiting action" icon={Clock3} accent="orange" />
        <KpiCard label="Resolved" value={stats?.resolved ?? 0} hint="Verified fixes" icon={CheckCircle2} accent="teal" />
        <KpiCard label="Overdue" value={stats?.overdue ?? 0} hint="Past the target date" icon={AlertTriangle} accent="red" />
      </Stagger>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <section className="ui-panel">
          <div className="ui-panel-head"><div><h2 className="ui-panel-title">Complaints by ward</h2><p className="mt-1 text-[11px] text-muted">Open versus resolved</p></div><div className="flex gap-3 text-[10px] font-bold text-muted"><span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-orange" />Open</span><span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-teal" />Resolved</span></div></div>
          <div className="h-[290px] w-full p-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={byWard} margin={{ top: 10, right: 8, left: -22, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F0D8C4" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#8A6B57' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#8A6B57' }} axisLine={false} tickLine={false} allowDecimals={false} />
                <Tooltip contentStyle={tooltipStyle} cursor={{ fill: 'rgba(255,122,26,.05)' }} />
                <Bar dataKey="open" name="Open" fill="#FF7A1A" radius={[4, 4, 0, 0]} />
                <Bar dataKey="resolved" name="Resolved" fill="#14B8A6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="ui-panel">
          <div className="ui-panel-head"><h2 className="ui-panel-title">Status split</h2><span className="text-[11px] text-muted">All tickets</span></div>
          <div className="h-[230px] p-4">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={byStatus} dataKey="value" nameKey="name" innerRadius={55} outerRadius={82} paddingAngle={3} stroke="none">
                  {byStatus.map((s) => <Cell key={s.name} fill={palette[s.name]} />)}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 border-t border-line px-4 py-4">
            {Object.entries(palette).map(([k, v]) => <span key={k} className="flex items-center gap-1.5 text-[10px] font-bold text-muted"><span className="h-2 w-2 rounded-full" style={{ background: v }} />{k.replace('_', ' ')}</span>)}
          </div>
        </section>
      </div>

      <section className="ui-panel mt-6 overflow-hidden">
        <div className="ui-panel-head"><div><h2 className="ui-panel-title">Ward snapshot</h2><p className="mt-1 text-[11px] text-muted">Schematic grid — not a geographic survey</p></div></div>
        <div className="grid grid-cols-2 gap-3 p-5 sm:grid-cols-5 lg:grid-cols-10">
          {wards.map((w) => {
            const open = rows.filter((r) => r.wardId === w.id && r.status !== 'RESOLVED').length
            return (
              <div key={w.id} className="rounded-lg border border-line bg-[#FFF7F0] p-3 text-center">
                <p className="ui-num text-[16px] font-bold text-ink">W{w.number}</p>
                <p className="mt-1 text-[10px] font-semibold text-orange">{open} open</p>
              </div>
            )
          })}
        </div>
      </section>
    </>
  )
}
