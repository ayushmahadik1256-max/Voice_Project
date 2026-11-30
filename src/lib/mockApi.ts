import { categories, departments, demoStats, emergencyKeywords, makeDemoComplaints, wards } from '../data/demo'
import type { Complaint, ParsedVoice, Stats, Status, Urgency } from '../types'

const KEY = 'ss:complaints:v1'
const wait = (ms = 180) => new Promise((r) => setTimeout(r, ms))

function read(): Complaint[] {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return JSON.parse(raw) as Complaint[]
  } catch { /* fall through to seed */ }
  const seeded = makeDemoComplaints()
  localStorage.setItem(KEY, JSON.stringify(seeded))
  return seeded
}

function write(rows: Complaint[]) {
  localStorage.setItem(KEY, JSON.stringify(rows))
}

export function parseVoiceText(text: string): ParsedVoice {
  const t = ` ${text.toLowerCase()} `
  const emergency = emergencyKeywords.some((k) => t.includes(k.toLowerCase()))
  const cat = categories.find((c) => c.keywords.some((k) => t.includes(k.toLowerCase().trim())))
  const ward = wards.find((w) => t.includes(w.name.toLowerCase()))
  const location = ward?.name ?? (t.match(/(?:near|at|जवळ|पाशी|के पास)\s([\w\s]{3,40})/i)?.[1]?.trim() ?? null)
  const high = ['urgent', ' immediately', 'जल्दी', 'तात्काळ', 'तुरंत', 'emergency'].some((k) => t.includes(k))
  const low = ['कभी कभी', 'sometimes', 'thoda', 'थोड़ा'].some((k) => t.includes(k))
  const urgency: Urgency | null = emergency ? 'EMERGENCY' : high ? 'HIGH' : low ? 'LOW' : cat ? 'MEDIUM' : null
  const hits = (cat ? 1 : 0) + (location ? 1 : 0) + (urgency ? 1 : 0)
  return {
    category: cat?.label ?? null,
    location,
    urgency: emergency ? null : urgency,
    confidence: Math.min(0.98, 0.28 + hits * 0.23),
    emergency,
    question: !cat
      ? 'Kya samasya hai? Streetlight, sadak, kachra ya paani? / क्या समस्या है?'
      : !location
        ? 'Aap kis ward ya street ke paas hain? / आप किस वार्ड में हैं?'
        : null,
  }
}

function coordsFor(location: string) {
  const ward = wards.find((w) => location.toLowerCase().includes(w.name.toLowerCase()))
  const i = ward ? ward.number : 1
  return { latitude: 19.07 + i * 0.008, longitude: 72.87 + i * 0.009 }
}

function route(category: string | null) {
  const c = categories.find((x) => x.label === category)
  return departments.find((d) => d.code === (c?.department ?? 'SANITATION')) ?? departments[2]
}

function nextId(rows: Complaint[]) {
  const max = rows.reduce((m, r) => Math.max(m, Number(r.id.split('-').pop()) || 0), 482)
  return `SS-2026-${String(max + 1).padStart(5, '0')}`
}

export const mockApi = {
  async reference() {
    await wait(80)
    return { wards, departments, categories }
  },
  async list(filters?: { status?: string; wardId?: string; q?: string }) {
    await wait()
    let rows = read()
    if (filters?.status && filters.status !== 'ALL') rows = rows.filter((r) => r.status === filters.status)
    if (filters?.wardId && filters.wardId !== 'ALL') rows = rows.filter((r) => r.wardId === filters.wardId)
    if (filters?.q) {
      const q = filters.q.toLowerCase()
      rows = rows.filter((r) => [r.id, r.location, r.category, r.phone ?? ''].some((v) => v.toLowerCase().includes(q)))
    }
    return rows
  },
  async get(id: string) {
    await wait()
    return read().find((r) => r.id.toLowerCase() === id.toLowerCase()) ?? null
  },
  async getByPhone(phone: string) {
    await wait()
    return read().filter((r) => (r.phone ?? '').includes(phone.slice(-6)))
  },
  async parse(text: string) {
    await wait(100)
    return parseVoiceText(text)
  },
  async create(input: { description: string; category: string; location: string; urgency: Urgency; phone?: string; latitude?: number; longitude?: number }) {
    await wait(260)
    const rows = read()
    const { latitude, longitude } = { latitude: input.latitude ?? coordsFor(input.location).latitude, longitude: input.longitude ?? coordsFor(input.location).longitude }
    const duplicate = rows.find((r) =>
      r.category === input.category &&
      r.status !== 'RESOLVED' &&
      Math.abs((r.latitude ?? 0) - latitude) < 0.0012 &&
      Math.abs((r.longitude ?? 0) - longitude) < 0.0012,
    )
    if (duplicate) return { duplicate: true as const, existing: duplicate, complaint: null }
    const dept = route(input.category)
    const ward = wards.find((w) => input.location.toLowerCase().includes(w.name.toLowerCase())) ?? wards[0]
    const now = new Date().toISOString()
    const complaint: Complaint = {
      id: nextId(rows),
      category: input.category,
      description: input.description,
      location: input.location,
      wardId: ward.id,
      wardName: ward.name,
      departmentId: dept.id,
      departmentName: dept.name,
      urgency: input.urgency,
      status: 'OPEN',
      latitude,
      longitude,
      createdAt: now,
      updatedAt: now,
      dueAt: new Date(Date.now() + (input.urgency === 'HIGH' ? 24 : 72) * 3600_000).toISOString(),
      escalatedAt: null,
      phone: input.phone,
      updates: [{ id: `u-${Date.now()}`, status: 'OPEN', note: 'Complaint recorded from voice', actor: 'Resident', createdAt: now }],
    }
    write([complaint, ...rows])
    return { duplicate: false as const, existing: null, complaint }
  },
  async update(id: string, status: Status, note: string, actor = 'Ward officer') {
    await wait()
    const rows = read()
    const row = rows.find((r) => r.id === id)
    if (!row) return null
    row.status = status
    row.updatedAt = new Date().toISOString()
    row.updates.push({ id: `u-${Date.now()}`, status, note, actor, createdAt: row.updatedAt })
    write(rows)
    return row
  },
  async stats(): Promise<Stats> {
    await wait(80)
    const rows = read()
    const resolved = rows.filter((r) => r.status === 'RESOLVED').length
    const overdue = rows.filter((r) => r.status !== 'RESOLVED' && r.dueAt && new Date(r.dueAt) < new Date()).length
    return { ...demoStats, total: rows.length, resolved, overdue, open: rows.length - resolved }
  },
}
