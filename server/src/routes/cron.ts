import { Router } from 'express'
import type { NextFunction, Request, Response } from 'express'
import { escalateOverdue } from '../lib/escalation'

export const cron = Router()

async function run(_req: Request, res: Response, next: NextFunction) {
  const secret = process.env.CRON_SECRET
  if (!secret) return res.status(503).json({ error: 'CRON_SECRET is not configured' })
  if (_req.header('authorization') !== `Bearer ${secret}`) return res.status(401).json({ error: 'Unauthorized' })
  try {
    const escalated = await escalateOverdue()
    res.json({ escalated })
  } catch (error) {
    next(error)
  }
}

// Vercel Cron sends GET. POST is kept for manual runs from a terminal.
cron.get('/escalate', run)
cron.post('/escalate', run)
