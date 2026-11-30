import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
let instance: any = null

/**
 * Lazy, untyped Prisma client. Running `npm run prisma:generate` swaps the
 * generated client in; until then the app can still boot and report a clear
 * error when a database route is actually called.
 */
export function db(): any {
  if (!instance) {
    const mod = require('@prisma/client')
    instance = new mod.PrismaClient()
  }
  return instance
}

export async function disconnect() {
  await instance?.$disconnect?.()
  instance = null
}
