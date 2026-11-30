import express from 'express'
import cors from 'cors'
import { complaints } from './routes/complaints'
import { voice } from './routes/voice'
import { reference } from './routes/reference'
import { stats } from './routes/stats'
import { cron } from './routes/cron'
import { bootstrapDatabase } from './lib/bootstrap'

export function createApp() {
  const app = express()
  app.use(cors())
  const json = express.json({ limit: '1mb' })
  app.use((req, res, next) => {
    // Vercel pre-parses JSON into req.body; don't try to read the stream twice.
    if (req.body !== undefined) return next()
    json(req, res, next)
  })

  app.get('/api/health', (_req, res) => res.json({ ok: true, service: 'shikayat-suno' }))

  // Self-heal a fresh Neon database on the first data request. The promise is
  // cached, so this only runs once per process.
  app.use(async (_req, _res, next) => {
    try { await bootstrapDatabase(); next() } catch (error) { next(error) }
  })

  app.use('/api/complaints', complaints)
  app.use('/api/voice', voice)
  app.use('/api/reference', reference)
  app.use('/api/stats', stats)
  app.use('/api/cron', cron)

  app.use((_req, res) => res.status(404).json({ error: 'Not found' }))
  app.use((err: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
    console.error(err)
    const message = err instanceof Error ? err.message : 'Unexpected error'
    const missingDb = /generated|@prisma\/client|PrismaClient|DATABASE_URL|Environment variable not found/i.test(message)
    res.status(missingDb ? 503 : 500).json({
      error: missingDb ? 'Database is not ready. Check DATABASE_URL and run prisma migrate deploy (or npm run db:setup locally).' : message,
    })
  })
  return app
}
