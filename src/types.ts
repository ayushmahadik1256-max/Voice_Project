export type Status = 'OPEN' | 'ASSIGNED' | 'IN_PROGRESS' | 'ESCALATED' | 'RESOLVED'
export type Urgency = 'LOW' | 'MEDIUM' | 'HIGH' | 'EMERGENCY'
export type Role = 'RESIDENT' | 'OFFICER' | 'ADMIN'

export interface Ward {
  id: string
  name: string
  number: number
}

export interface Department {
  id: string
  name: string
  code: string
  icon: string
}

export interface ComplaintUpdate {
  id: string
  status: Status
  note: string
  actor: string
  createdAt: string
}

export interface Complaint {
  id: string
  category: string
  description: string
  location: string
  wardId: string
  wardName?: string
  departmentId: string
  departmentName?: string
  urgency: Urgency
  status: Status
  latitude?: number | null
  longitude?: number | null
  createdAt: string
  updatedAt: string
  dueAt?: string | null
  escalatedAt?: string | null
  phone?: string
  updates: ComplaintUpdate[]
}

export interface Stats {
  open: number
  resolved: number
  overdue: number
  assigned24h: number
  resolved7d: number
  total: number
}

export interface ParsedVoice {
  category: string | null
  location: string | null
  urgency: Urgency | null
  confidence: number
  emergency: boolean
  question: string | null
}
