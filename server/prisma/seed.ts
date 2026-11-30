import 'dotenv/config'
import { db, disconnect } from '../src/db'
import { categories, departments } from '../src/lib/routing'

const wardNames = ['Ashok Nagar', 'Santacruz West', 'Dadar Central', 'Bandra East', 'Andheri West', 'Ghatkopar', 'Kurla', 'Malad', 'Chembur', 'Borivali']
const streets = ['Main Road', 'Station Road', 'Market Street', 'School Lane', 'Hospital Road', 'Lake View', 'Bus Stand', 'Temple Street']
const statuses = ['OPEN', 'ASSIGNED', 'IN_PROGRESS', 'ESCALATED', 'RESOLVED', 'RESOLVED', 'IN_PROGRESS', 'ASSIGNED'] as const
const urgencies = ['LOW', 'MEDIUM', 'HIGH', 'MEDIUM', 'LOW', 'HIGH', 'MEDIUM', 'LOW'] as const

async function main() {
  const prisma = db()
  if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is missing. Copy .env.example to .env first.')
  if (!process.env.SKIP_GENERATE_CHECK) {
    // A clear message beats a cryptic Prisma constructor error.
    const probe = prisma.department?.findMany
    if (typeof probe !== 'function') throw new Error('Prisma client is not generated. Run: npm run prisma:generate')
  }

  const deptRows = []
  for (const d of departments) {
    deptRows.push(await prisma.department.upsert({ where: { code: d.code }, create: d, update: { name: d.name, icon: d.icon } }))
  }
  const wardRows = []
  for (let i = 0; i < wardNames.length; i++) {
    wardRows.push(await prisma.ward.upsert({ where: { number: i + 1 }, create: { name: wardNames[i], number: i + 1 }, update: { name: wardNames[i] } }))
  }
  const ruleRows = await prisma.routingRule.findMany()
  for (const rule of ruleRows) await prisma.routingRule.delete({ where: { id: rule.id } })
  for (const c of categories) {
    const dept = deptRows.find((d: any) => d.code === c.department)!
    await prisma.routingRule.create({ data: { category: c.label, keywords: c.keywords, departmentId: dept.id } })
  }

  const users = [
    { name: 'Aarav Mehta', phone: '9810010101', role: 'RESIDENT' },
    { name: 'Sunita Rao', phone: '9810020238', role: 'RESIDENT' },
    { name: 'Officer Kulkarni', phone: '9810048482', role: 'OFFICER' },
    { name: 'Ward admin', phone: '9810090090', role: 'ADMIN' },
  ]
  for (const u of users) await prisma.user.upsert({ where: { phone: u.phone }, create: { ...u, wardId: wardRows[3].id }, update: { name: u.name, role: u.role } })

  await prisma.complaintUpdate.deleteMany()
  await prisma.complaint.deleteMany()
  await prisma.ticketCounter.upsert({ where: { year: 2026 }, create: { year: 2026, value: 482 }, update: { value: 482 } })

  const now = Date.now()
  for (let i = 0; i < 30; i++) {
    const cat = categories[i % categories.length]
    const ward = wardRows[i % wardRows.length]
    const dept = deptRows.find((d: any) => d.code === cat.department)!
    const status = statuses[i % statuses.length]
    const urgency = urgencies[i % urgencies.length]
    const created = new Date(now - (i * 11 + 2) * 3600_000)
    const location = `${streets[i % streets.length]}, ${ward.name}`
    await prisma.complaint.create({
      data: {
        id: `SS-2026-${String(482 - i).padStart(5, '0')}`,
        category: cat.label,
        description: `${cat.label} reported near ${location}`,
        location,
        latitude: 19.07 + (i % 10) * 0.008,
        longitude: 72.87 + (i % 7) * 0.009,
        urgency,
        status,
        departmentId: dept.id,
        wardId: ward.id,
        dueAt: new Date(created.getTime() + (urgency === 'HIGH' ? 24 : 72) * 3600_000),
        escalatedAt: status === 'ESCALATED' ? new Date(created.getTime() + 48 * 3600_000) : null,
        updates: {
          create: [
            { status: 'OPEN', note: 'Complaint received from voice call', actor: 'Resident', createdAt: created },
            ...(status === 'OPEN' ? [] : [{ status: 'ASSIGNED', note: `Routed to ${dept.name}`, actor: 'System', createdAt: new Date(created.getTime() + 3600_000) }]),
          ],
        },
      },
    })
  }
  console.log('Seeded: 6 departments, 10 wards, 4 users, 8 routing rules, 30 complaints.')
}

main().catch((e) => { console.error(e); process.exitCode = 1 }).finally(async () => { await disconnect() })
