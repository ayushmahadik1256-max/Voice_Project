import { Router } from 'express'
import { db } from '../db'

export const stats = Router()

stats.get('/', async (_req, res, next) => {
  try {
    const [total, resolved, overdue, assigned24h, resolved7d] = await Promise.all([
      db().complaint.count(),
      db().complaint.count({ where: { status: 'RESOLVED' } }),
      db().complaint.count({ where: { status: { not: 'RESOLVED' }, dueAt: { lt: new Date() } } }),
      db().complaint.count({ where: { createdAt: { gte: new Date(Date.now() - 24 * 3600_000) }, status: { not: 'OPEN' } } }),
      db().complaint.count({ where: { status: 'RESOLVED', updatedAt: { gte: new Date(Date.now() - 7 * 24 * 3600_000) } } }),
    ])
    res.json({ total, resolved, overdue, open: total - resolved, assigned24h, resolved7d })
  } catch (e) { next(e) }
})
