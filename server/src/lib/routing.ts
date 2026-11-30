export const departments = [
  { id: 'd1', name: 'Electricity & Streetlights', code: 'ELECTRIC', icon: 'lightbulb' },
  { id: 'd2', name: 'Roads & Potholes', code: 'ROADS', icon: 'road' },
  { id: 'd3', name: 'Sanitation & Waste', code: 'SANITATION', icon: 'trash' },
  { id: 'd4', name: 'Waterworks', code: 'WATER', icon: 'droplet' },
  { id: 'd5', name: 'Drainage', code: 'DRAINAGE', icon: 'waves' },
  { id: 'd6', name: 'Traffic & Transport', code: 'TRAFFIC', icon: 'traffic' },
]

export const categories = [
  { id: 'streetlight', label: 'Streetlight', department: 'ELECTRIC', keywords: ['streetlight', 'light', 'batti', 'diva', 'रोशनी', 'बत्ती', 'दिवा'] },
  { id: 'pothole', label: 'Pothole', department: 'ROADS', keywords: ['pothole', 'road', 'gaddha', 'सड़क', 'गड्ढा', 'रस्ता'] },
  { id: 'garbage', label: 'Garbage', department: 'SANITATION', keywords: ['garbage', 'trash', 'kachra', 'कचरा', 'गंदगी'] },
  { id: 'water', label: 'Water supply', department: 'WATER', keywords: ['water', 'tap', 'paani', 'पानी', 'नल', 'जल'] },
  { id: 'drainage', label: 'Drainage', department: 'DRAINAGE', keywords: ['drain', 'gutter', 'nala', 'नाली', 'गटार'] },
  { id: 'traffic', label: 'Traffic signal', department: 'TRAFFIC', keywords: ['traffic', 'signal', 'ट्रैफिक', 'सिग्नल'] },
  { id: 'park', label: 'Park & trees', department: 'SANITATION', keywords: ['park', 'tree', 'बगीचा', 'पेड़', 'झाड'] },
  { id: 'noise', label: 'Noise', department: 'TRAFFIC', keywords: ['noise', 'शोर', 'आवाज', 'गोंगाट'] },
]

export const emergencyKeywords = ['fire', 'gas', 'आग', 'गैस', 'धुआँ', 'smoke']

export function departmentFor(category: string) {
  const cat = categories.find((c) => c.label.toLowerCase() === category.toLowerCase())
  const code = cat?.department ?? 'SANITATION'
  return departments.find((d) => d.code === code) ?? departments[2]
}

export function parseText(text: string) {
  const t = ` ${text.toLowerCase()} `
  const emergency = emergencyKeywords.some((k) => t.includes(k))
  const category = categories.find((c) => c.keywords.some((k) => t.includes(k.trim())))?.label ?? null
  const location = t.match(/(?:near|at|जवळ|पाशी|के पास)\s([\w\s]{3,40})/i)?.[1]?.trim() ?? null
  const high = ['urgent', 'immediately', 'जल्दी', 'तात्काळ', 'तुरंत'].some((k) => t.includes(k))
  const hits = (category ? 1 : 0) + (location ? 1 : 0) + (high ? 1 : 0)
  return {
    category,
    location,
    urgency: emergency ? null : high ? 'HIGH' : category ? 'MEDIUM' : null,
    confidence: Math.min(0.98, 0.28 + hits * 0.23),
    emergency,
    question: !category
      ? 'Kya samasya hai? Streetlight, sadak, kachra ya paani?'
      : !location
        ? 'Aap kis ward ya street ke paas hain?'
        : null,
  }
}
