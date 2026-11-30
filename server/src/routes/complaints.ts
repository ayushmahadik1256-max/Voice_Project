import { Router } from 'express'
import { z } from 'zod'
import { db } from '../db'
import { nextTicketId } from '../lib/id'
import { departmentFor } from '../lib/routing'
import { haversineMeters } from '../lib/geo'
import { serializeComplaint, serializeComplaints } from '../lib/serialize'

export const complaints = Router()

const urgency = z.enum(['LOW', 'MEDIUM', 'HIGH', 'EMERGENCY'])
const status = z.enum(['OPEN', 'ASSIGNED', 'IN_PROGRESS', 'ESCALATED', 'RESOLVED'])

const createSchema = z.object({
  description: z.string().min(3),
  category: z.string().min(2),
  location: z.string().min(2),
  urgency: urgency.default('MEDIUM'),
  latitude: z.number().min(-90).max(90).optional(),
  longitude: z.number().min(-180).max(180).optional(),
  phone: z.string().optional(),
  wardId: z.string().optional(),
})

const include = { department: true, ward: true, updates: { orderBy: { createdAt: 'asc' as const } }, user: { select: { name: true, phone: true } } }

complaints.get('/', async (req, res, next) => {
  try {
    const { status: st, wardId, q, phone } = req.query as Record<string, string | undefined>
    const where: any = {}
    if (st && st !== 'ALL') where.status = st
    if (wardId && wardId !== 'ALL') where.wardId = wardId
    if (q) where.OR = [
      { id: { contains: q, mode: 'insensitive' } },
      { category: { contains: q, mode: 'insensitive' } },
      { location: { contains: q, mode: 'insensitive' } },
      { description: { contains: q, mode: 'insensitive' } },
    ]
    if (phone) where.user = { phone: { contains: phone.slice(-6) } }
    const rows = await db().complaint.findMany({ where, include, orderBy: { createdAt: 'desc' }, take: 200 })
    res.json(serializeComplaints(rows))
  } catch (e) { next(e) }
})

complaints.get('/:id', async (req, res, next) => {
  try {
    const row = await db().complaint.findUnique({ where: { id: req.params.id.toUpperCase() }, include })
    if (!row) return res.status(404).json({ error: 'Ticket not found' })
    res.json(serializeComplaint(row))
  } catch (e) { next(e) }
})

complaints.post('/', async (req, res, next) => {
  try {
    const body = createSchema.parse(req.body)
    const dept = departmentFor(body.category)

    // Same category within ~100 m and still open: return the existing ticket.
    if (body.latitude != null && body.longitude != null) {
      const nearby = await db().complaint.findMany({
        where: { category: { equals: body.category, mode: 'insensitive' }, status: { not: 'RESOLVED' } },
        take: 100,
      })
      const duplicate = nearby.find((n: any) =>
        n.latitude != null && n.longitude != null &&
        haversineMeters(body.latitude!, body.longitude!, n.latitude, n.longitude) <= 100,
      )
      if (duplicate) return res.json({ duplicate: true, existing: serializeComplaint(duplicate), complaint: null })
    }

    let ward = body.wardId
      ? await db().ward.findUnique({ where: { id: body.wardId } })
      : null
    if (!ward) {
      const wards = await db().ward.findMany({ orderBy: { number: 'asc' } })
      const lower = body.location.toLowerCase()
      ward = wards.find((w: any) => lower.includes(w.name.toLowerCase())) ?? wards[0] ?? null
    }
    if (!ward) return res.status(400).json({ error: 'No wards configured. Run npm run db:setup.' })

    const user = body.phone ? await db().user.findFirst({ where: { phone: { contains: body.phone.slice(-10) } } }) : null
    const urgentHours = body.urgency === 'HIGH' || body.urgency === 'EMERGENCY' ? 24 : 72
    const id = await nextTicketId(db())
    const row = await db().complaint.create({
      data: {
        id,
        category: body.category,
        description: body.description,
        location: body.location,
        latitude: body.latitude,
        longitude: body.longitude,
        urgency: body.urgency,
        status: 'OPEN',
        departmentId: dept.id,
        wardId: ward.id,
        userId: user?.id,
        dueAt: new Date(Date.now() + urgentHours * 3600_000),
        updates: { create: { status: 'OPEN', note: 'Complaint recorded from voice', actor: 'Resident' } },
      },
      include,
    })
    res.status(201).json({ duplicate: false, existing: null, complaint: serializeComplaint(row) })
  } catch (e) {
    if (e instanceof z.ZodError) return res.status(400).json({ error: 'Invalid complaint', issues: e.issues })
    next(e)
  }
})

complaints.post('/:id/updates', async (req, res, next) => {
  try {
    const body = z.object({ status, note: z.string().min(1), actor: z.string().default('Ward officer') }).parse(req.body)
    const id = req.params.id.toUpperCase()
    const existing = await db().complaint.findUnique({ where: { id } })
    if (!existing) return res.status(404).json({ error: 'Ticket not found' })
    const row = await db().complaint.update({
      where: { id },
      data: {
        status: body.status,
        escalatedAt: body.status === 'ESCALATED' ? new Date() : existing.escalatedAt,
        updates: { create: { status: body.status, note: body.note, actor: body.actor } },
      },
      include,
    })
    res.json(serializeComplaint(row))
  } catch (e) {
    if (e instanceof z.ZodError) return res.status(400).json({ error: 'Invalid update', issues: e.issues })
    next(e)
  }
})

complaints.post('/:id/escalate', async (req, res, next) => {
  try {
    const id = req.params.id.toUpperCase()
    const row = await db().complaint.update({
      where: { id },
      data: {
        status: 'ESCALATED',
        escalatedAt: new Date(),
        updates: { create: { status: 'ESCALATED', note: 'Escalated to ward officer', actor: 'System' } },
      },
      include,
    })
    res.json(serializeComplaint(row))
  } catch (e) { next(e) }
})
