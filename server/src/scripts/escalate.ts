import 'dotenv/config'
import { escalateOverdue } from '../lib/escalation'
import { disconnect } from '../db'

escalateOverdue()
  .then((n) => console.log(`Escalated ${n} overdue ticket(s).`))
  .catch((e) => { console.error(e); process.exitCode = 1 })
  .finally(async () => { await disconnect() })
