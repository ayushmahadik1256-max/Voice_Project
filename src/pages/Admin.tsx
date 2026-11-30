import { useEffect, useState } from 'react'
import { Building2, GitBranch, MapPin, Users } from 'lucide-react'
import { PageHeader } from '../components/ui'
import { api } from '../lib/api'
import { categories } from '../data/demo'
import type { Department, Ward } from '../types'

type Tab = 'departments' | 'wards' | 'users' | 'routing'
const tabs: { id: Tab; label: string; icon: typeof Building2 }[] = [
  { id: 'departments', label: 'Departments', icon: Building2 },
  { id: 'wards', label: 'Wards', icon: MapPin },
  { id: 'users', label: 'Users', icon: Users },
  { id: 'routing', label: 'Routing rules', icon: GitBranch },
]

const users = [
  { name: 'Aarav Mehta', phone: '98•••••101', role: 'RESIDENT', ward: 'Ward 04' },
  { name: 'Sunita Rao', phone: '98•••••238', role: 'RESIDENT', ward: 'Ward 01' },
  { name: 'Officer Kulkarni', phone: '98•••••482', role: 'OFFICER', ward: 'Ward 04' },
  { name: 'Ward admin', phone: '98•••••900', role: 'ADMIN', ward: 'All wards' },
]

export default function Admin() {
  const [tab, setTab] = useState<Tab>('departments')
  const [departments, setDepartments] = useState<Department[]>([])
  const [wardRows, setWardRows] = useState<Ward[]>([])
  useEffect(() => { void api.reference().then((r) => { setDepartments(r.departments); setWardRows(r.wards) }) }, [])

  return (
    <>
      <PageHeader
        eyebrow="Settings"
        title="Administration"
        description="Departments, wards, users and the keyword rules that route each complaint to the right team."
      />

      <section className="ui-panel overflow-hidden">
        <div className="ui-panel-head">
          <div className="ui-segment" role="group" aria-label="Reference data section">
            {tabs.map((t) => <button key={t.id} type="button" aria-pressed={tab === t.id} onClick={() => setTab(t.id)} className="inline-flex items-center gap-1.5"><t.icon className="h-3.5 w-3.5" />{t.label}</button>)}
          </div>
          <span className="text-[11px] text-muted">Read-only · demo</span>
        </div>
        <div className="ui-table-wrap">
          <table className="ui-table !min-w-[560px]">
            <thead>
              <tr>
                {tab === 'departments' && <><th>Department</th><th>Code</th><th>ID</th></>}
                {tab === 'wards' && <><th>Ward</th><th>Number</th><th>Pilot</th></>}
                {tab === 'users' && <><th>Name</th><th>Phone</th><th>Role</th><th>Ward</th></>}
                {tab === 'routing' && <><th>Category</th><th>Department code</th><th>Trigger words</th></>}
              </tr>
            </thead>
            <tbody>
              {tab === 'departments' && departments.map((d) => <tr key={d.id}><td className="font-semibold text-ink">{d.name}</td><td><span className="ui-chip !text-orange">{d.code}</span></td><td className="ui-mono text-muted">{d.id}</td></tr>)}
              {tab === 'wards' && wardRows.map((w) => <tr key={w.id}><td className="font-semibold text-ink">{w.name}</td><td className="text-muted">Ward {w.number}</td><td className="font-semibold text-teal">Active</td></tr>)}
              {tab === 'users' && users.map((u) => <tr key={u.phone}><td className="font-semibold text-ink">{u.name}</td><td className="text-muted">{u.phone}</td><td><span className="ui-chip !text-orange">{u.role}</span></td><td className="text-muted">{u.ward}</td></tr>)}
              {tab === 'routing' && categories.map((c) => <tr key={c.id}><td className="font-semibold text-ink">{c.label}</td><td><span className="ui-chip !text-orange">{c.department}</span></td><td className="text-[12px] text-muted">{c.keywords.slice(0, 5).join(' · ')}</td></tr>)}
            </tbody>
          </table>
        </div>
        <div className="border-t border-line px-5 py-3 text-[11px] text-muted">This view reads the same reference data the API uses. Writes are configured in the Prisma schema and seed script.</div>
      </section>
    </>
  )
}
