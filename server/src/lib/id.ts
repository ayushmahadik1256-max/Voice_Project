export async function nextTicketId(prisma: any) {
  const year = new Date().getFullYear()
  const counter = await prisma.ticketCounter.upsert({
    where: { year },
    create: { year, value: 482 },
    update: { value: { increment: 1 } },
  })
  return `SS-${year}-${String(counter.value).padStart(5, '0')}`
}
