import { db } from '../db'

/** Escalates every unresolved complaint whose due time has passed. */
export async function escalateOverdue(prisma: any = db()) {
  const overdue = await prisma.complaint.findMany({
    where: {
      status: { in: ['OPEN', 'ASSIGNED', 'IN_PROGRESS'] },
      dueAt: { lt: new Date() },
      escalatedAt: null,
    },
  })
  for (const c of overdue) {
    await prisma.complaint.update({
      where: { id: c.id },
      data: {
        status: 'ESCALATED',
        escalatedAt: new Date(),
        updates: {
          create: { status: 'ESCALATED', note: 'Deadline passed. Automatically escalated to the ward officer.', actor: 'System' },
        },
      },
    })
  }
  return overdue.length
}
