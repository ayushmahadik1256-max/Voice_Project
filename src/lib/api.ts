import type { Complaint, Department, ParsedVoice, Stats, Status, Ward } from '../types'
import { mockApi } from './mockApi'

const LIVE = import.meta.env.VITE_DATA_MODE === 'live'
const BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:4000'

async function req<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    ...init,
    headers: { 'Content-Type': 'application/json', ...(init?.headers ?? {}) },
  })
  if (!res.ok) throw new Error(`API ${res.status}: ${await res.text()}`)
  return res.json() as Promise<T>
}

type CategoryRef = { id: string; label: string; department: string }
type CreateResult = { duplicate: boolean; existing: Complaint | null; complaint: Complaint | null }

export const api = {
  reference: (): Promise<{ wards: Ward[]; departments: Department[]; categories: CategoryRef[] }> =>
    LIVE ? req('/api/reference') : mockApi.reference(),
  list: (filters: { status?: string; wardId?: string; q?: string } = {}): Promise<Complaint[]> =>
    LIVE ? req(`/api/complaints?${new URLSearchParams(filters as Record<string, string>)}`) : mockApi.list(filters),
  get: (id: string): Promise<Complaint | null> =>
    LIVE ? req(`/api/complaints/${encodeURIComponent(id)}`) : mockApi.get(id),
  getByPhone: (phone: string): Promise<Complaint[]> =>
    LIVE ? req(`/api/complaints?phone=${encodeURIComponent(phone)}`) : mockApi.getByPhone(phone),
  parse: (text: string): Promise<ParsedVoice> =>
    LIVE ? req('/api/voice/parse', { method: 'POST', body: JSON.stringify({ text }) }) : mockApi.parse(text),
  create: (input: { description: string; category: string; location: string; urgency: string; phone?: string; latitude?: number; longitude?: number; wardId?: string }): Promise<CreateResult> =>
    LIVE
      ? req('/api/complaints', { method: 'POST', body: JSON.stringify(input) })
      : mockApi.create(input as Parameters<typeof mockApi.create>[0]),
  update: (id: string, status: string, note: string): Promise<Complaint | null> =>
    LIVE ? req(`/api/complaints/${id}/updates`, { method: 'POST', body: JSON.stringify({ status, note }) }) : mockApi.update(id, status as Status, note),
  stats: (): Promise<Stats> => LIVE ? req('/api/stats') : mockApi.stats(),
}

export const isLive = LIVE
