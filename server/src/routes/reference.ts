import { Router } from 'express'
import { db } from '../db'
import { categories, departments } from '../lib/routing'

export const reference = Router()

reference.get('/', async (_req, res, next) => {
  try {
    const [wards, deptRows] = await Promise.all([db().ward.findMany({ orderBy: { number: 'asc' } }), db().department.findMany()])
    res.json({
      wards: wards.length ? wards : Array.from({ length: 10 }, (_, i) => ({ id: `w${i + 1}`, name: `Ward ${i + 1}`, number: i + 1 })),
      departments: deptRows.length
        ? deptRows.map((d: any) => ({ ...d, icon: d.icon ?? 'building' }))
        : departments,
      categories,
    })
  } catch (e) { next(e) }
})
