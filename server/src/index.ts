import 'dotenv/config'
import { createApp } from './app'
import { escalateOverdue } from './lib/escalation'
import { bootstrapDatabase } from './lib/bootstrap'
import { disconnect } from './db'

const port = Number(process.env.PORT ?? 4000)

async function main() {
  await bootstrapDatabase()

  const app = createApp()
  const server = app.listen(port, () => {
    console.log(`Shikayat Suno API on http://localhost:${port}`)
  })

  // Overdue escalation job. For production, call the exported function from a
  // cron/scheduled task instead of relying on this in-process interval.
  const timer = setInterval(() => {
    escalateOverdue().then((n) => { if (n) console.log(`Escalated ${n} overdue ticket(s)`) }).catch((e) => console.error('Escalation job failed:', e))
  }, 5 * 60_000)
  timer.unref()

  function shutdown() {
    clearInterval(timer)
    server.close(async () => { await disconnect(); process.exit(0) })
  }
  process.on('SIGINT', shutdown)
  process.on('SIGTERM', shutdown)
}

main().catch((error) => {
  console.error('Failed to start API:', error)
  process.exit(1)
})
