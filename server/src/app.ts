import express from 'express'
import cors from 'cors'
import { complaints } from './routes/complaints'
import { voice } from './routes/voice'
import { reference } from './routes/reference'
import { stats } from './routes/stats'

export function createApp() {
  const app = express()
  app.use(cors())
  app.use(express.json({ limit: '1mb' }))

  app.get('/api/health', (_req, res) => res.json({ ok: true, service: 'shikayat-suno' }))
  app.use('/api/complaints', complaints)
  app.use('/api/voice', voice)
  app.use('/api/reference', reference)
  app.use('/api/stats', stats)

  app.use((_req, res) => res.status(404).json({ error: 'Not found' }))
  app.use((err: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
    console.error(err)
    const message = err instanceof Error ? err.message : 'Unexpected error'
    const missingDb = /generated|@prisma\/client|PrismaClient/i.test(message)
    res.status(missingDb ? 503 : 500).json({
      error: missingDb ? 'Database client is not generated. Run: npm run prisma:generate && npm run prisma:migrate' : message,
    })
  })
  return app
}
