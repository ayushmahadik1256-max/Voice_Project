import { execSync } from 'node:child_process'
import { db } from '../db'

const schema = 'server/prisma/schema.prisma'
let bootstrapPromise: Promise<void> | null = null

async function ensureDatabase() {
  if (process.env.NODE_ENV === 'production' && process.env.AUTO_DB_BOOTSTRAP !== '1') return
  if (!process.env.DATABASE_URL) {
    console.warn('DATABASE_URL is not set — API will start, but database routes will fail until it is configured.')
    return
  }
  try {
    await db().ward.findFirst()
    return
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    if (!/does not exist|relation|table/i.test(message)) throw error
  }
  console.log('Database schema missing — applying init migration and seeding demo data…')
  execSync(`npx prisma migrate deploy --schema "${schema}"`, { stdio: 'inherit', env: process.env })
  execSync('npx tsx server/prisma/seed.ts', { stdio: 'inherit', env: process.env })
}

/** Idempotent, concurrency-safe dev bootstrap. Production should run db:setup explicitly. */
export function bootstrapDatabase(): Promise<void> {
  if (!bootstrapPromise) {
    bootstrapPromise = ensureDatabase().catch((error) => {
      bootstrapPromise = null
      throw error
    })
  }
  return bootstrapPromise
}
