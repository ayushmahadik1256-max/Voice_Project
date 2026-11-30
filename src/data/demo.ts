import type { Complaint, Department, Status, Urgency, Ward } from '../types'

export const wards: Ward[] = [
  { id: 'w1', name: 'Ashok Nagar', number: 1 },
  { id: 'w2', name: 'Santacruz West', number: 2 },
  { id: 'w3', name: 'Dadar Central', number: 3 },
  { id: 'w4', name: 'Bandra East', number: 4 },
  { id: 'w5', name: 'Andheri West', number: 5 },
  { id: 'w6', name: 'Ghatkopar', number: 6 },
  { id: 'w7', name: 'Kurla', number: 7 },
  { id: 'w8', name: 'Malad', number: 8 },
  { id: 'w9', name: 'Chembur', number: 9 },
  { id: 'w10', name: 'Borivali', number: 10 },
]

export const departments: Department[] = [
  { id: 'd1', name: 'Electricity & Streetlights', code: 'ELECTRIC', icon: 'lightbulb' },
  { id: 'd2', name: 'Roads & Potholes', code: 'ROADS', icon: 'road' },
  { id: 'd3', name: 'Sanitation & Waste', code: 'SANITATION', icon: 'trash' },
  { id: 'd4', name: 'Waterworks', code: 'WATER', icon: 'droplet' },
  { id: 'd5', name: 'Drainage', code: 'DRAINAGE', icon: 'waves' },
  { id: 'd6', name: 'Traffic & Transport', code: 'TRAFFIC', icon: 'traffic' },
]

export const categories = [
  { id: 'streetlight', label: 'Streetlight', department: 'ELECTRIC', keywords: ['streetlight', 'light', 'ladki', 'batti', 'diva', 'रोशनी', 'बत्ती', 'दिवा', 'स्ट्रीट लाइट'] },
  { id: 'pothole', label: 'Pothole', department: 'ROADS', keywords: ['pothole', 'road', 'gaddha', ' Sadak', 'सड़क', 'गड्ढा', 'रस्ता'] },
  { id: 'garbage', label: 'Garbage', department: 'SANITATION', keywords: ['garbage', 'trash', 'kachra', ' कचरा', 'गंदगी', 'डस्टबिन'] },
  { id: 'water', label: 'Water supply', department: 'WATER', keywords: ['water', 'tap', 'paani', 'पानी', 'नल', 'जल'] },
  { id: 'drainage', label: 'Drainage', department: 'DRAINAGE', keywords: ['drain', 'gutter', 'nala', 'नाली', 'गटार', 'ड्रेन'] },
  { id: 'traffic', label: 'Traffic signal', department: 'TRAFFIC', keywords: ['traffic', 'signal', 'ट्रैफिक', 'सिग्नल'] },
  { id: 'park', label: 'Park & trees', department: 'SANITATION', keywords: ['park', 'tree', 'बगीचा', 'पेड़', 'झाड'] },
  { id: 'noise', label: 'Noise', department: 'TRAFFIC', keywords: ['noise', 'शोर', 'आवाज', 'गोंगाट'] },
]

export const emergencyKeywords = ['fire', 'gas', 'आग', 'गैस', 'धुआँ', 'smoke', ' leaking']

const statuses: Status[] = ['OPEN', 'ASSIGNED', 'IN_PROGRESS', 'ESCALATED', 'RESOLVED', 'RESOLVED', 'IN_PROGRESS', 'ASSIGNED']
const urgencies: Urgency[] = ['LOW', 'MEDIUM', 'HIGH', 'MEDIUM', 'LOW', 'HIGH', 'MEDIUM', 'LOW']
const streets = ['Main Road', 'Station Road', 'Market Street', 'School Lane', 'Hospital Road', 'Lake View', 'Bus Stand', 'Temple Street']

function pad(n: number, len = 5) {
  return String(n).padStart(len, '0')
}

export function makeDemoComplaints(): Complaint[] {
  const now = Date.now()
  return Array.from({ length: 30 }, (_, i) => {
    const cat = categories[i % categories.length]
    const ward = wards[i % wards.length]
    const dept = departments.find((d) => d.code === cat.department)!
    const status = statuses[i % statuses.length]
    const created = now - (i * 11 + 2) * 3600_000
    const urgency = urgencies[i % urgencies.length]
    return {
      id: `SS-2026-${pad(482 - i)}`,
      category: cat.label,
      description: `${cat.label} near ${streets[i % streets.length]}, ${ward.name}`,
      location: `${streets[i % streets.length]}, ${ward.name}`,
      wardId: ward.id,
      wardName: ward.name,
      departmentId: dept.id,
      departmentName: dept.name,
      urgency,
      status,
      latitude: 19.07 + (i % 10) * 0.008,
      longitude: 72.87 + (i % 7) * 0.009,
      createdAt: new Date(created).toISOString(),
      updatedAt: new Date(created + 3600_000).toISOString(),
      dueAt: new Date(created + (urgency === 'HIGH' ? 24 : 72) * 3600_000).toISOString(),
      escalatedAt: status === 'ESCALATED' ? new Date(created + 48 * 3600_000).toISOString() : null,
      phone: `98${pad(10000000 + i * 137, 8)}`,
      updates: [
        { id: `u${i}a`, status: 'OPEN' as Status, note: 'Complaint received from voice call', actor: 'Resident', createdAt: new Date(created).toISOString() },
        ...(status !== 'OPEN' ? [{ id: `u${i}b`, status: 'ASSIGNED' as Status, note: `Routed to ${dept.name}`, actor: 'System', createdAt: new Date(created + 3600_000).toISOString() }] : []),
      ],
    }
  })
}

export const demoStats = {
  open: 18,
  resolved: 42,
  overdue: 7,
  total: 67,
  assigned24h: 74,
  resolved7d: 56,
}
