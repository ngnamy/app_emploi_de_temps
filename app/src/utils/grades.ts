export interface GradeEntry {
  id: string
  semester: 'S1' | 'S2'
  name: string
  credits: number
  cc: number | null
  tp: number | null
  sn: number | null
}

const STORAGE_KEY = 'planning_grades'

// Initial default grades to show users how it works
const DEFAULT_GRADES: GradeEntry[] = [
  { id: 'def1', semester: 'S1', name: 'INF 111', credits: 6, cc: null, tp: null, sn: null },
  { id: 'def2', semester: 'S1', name: 'INF 121', credits: 5, cc: null, tp: null, sn: null },
  { id: 'def3', semester: 'S2', name: 'INF 112', credits: 6, cc: null, tp: null, sn: null },
  { id: 'def4', semester: 'S2', name: 'INF 122', credits: 5, cc: null, tp: null, sn: null },
]

export function getGrades(): GradeEntry[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    if (!data) {
      // Initialize with defaults if empty
      saveGrades(DEFAULT_GRADES)
      return DEFAULT_GRADES
    }
    return JSON.parse(data)
  } catch { 
    return [] 
  }
}

export function saveGrades(grades: GradeEntry[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(grades))
}

export function calculateUE(g: GradeEntry): number | null {
  if (g.cc === null && g.sn === null && g.tp === null) return null
  const cc = g.cc || 0
  const sn = g.sn || 0
  if (g.tp !== null) {
    return (cc * 0.2) + (g.tp * 0.1) + (sn * 0.7)
  }
  return (cc * 0.3) + (sn * 0.7)
}
