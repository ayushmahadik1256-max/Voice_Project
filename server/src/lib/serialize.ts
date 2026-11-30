/**
 * Maps Prisma rows to the flat shape the web app expects.
 * Keeping this in one place stops nested relations from leaking into the UI.
 */
export function serializeComplaint(row: any): any {
  if (!row) return row
  const { ward, department, user, ...rest } = row
  return {
    ...rest,
    wardName: ward?.name ?? undefined,
    departmentName: department?.name ?? undefined,
    phone: user?.phone ?? row.phone ?? undefined,
    updates: Array.isArray(row.updates)
      ? row.updates.map((update: any) => ({
          id: update.id,
          status: update.status,
          note: update.note,
          actor: update.actor,
          createdAt: update.createdAt,
        }))
      : [],
  }
}

export function serializeComplaints(rows: any[]): any[] {
  return rows.map(serializeComplaint)
}
