import type { RevisionDay } from '../types'

export interface CCSemester {
  id: string
  name: string
}

const STORAGE_KEY = 'planning_custom_revisions'
const SEMESTERS_KEY = 'planning_cc_semesters'
const SN_WEEKS_KEY_PREFIX = 'sn_weeks_' // sn_weeks_s1, sn_weeks_s2...

export interface SNWeek {
  id: string
  title: string
}

export function getCCSemesters(): CCSemester[] {
  try {
    const data = localStorage.getItem(SEMESTERS_KEY)
    if (data) return JSON.parse(data)
  } catch {}
  // Default values
  return [
    { id: 's1', name: 'Semestre 1' },
    { id: 's2', name: 'Semestre 2' }
  ]
}

export function addCCSemester(name: string): string {
  const sems = getCCSemesters()
  const id = 's' + Date.now().toString(36)
  sems.push({ id, name })
  localStorage.setItem(SEMESTERS_KEY, JSON.stringify(sems))
  return id
}

export function deleteCCSemester(id: string) {
  let sems = getCCSemesters()
  sems = sems.filter(s => s.id !== id)
  localStorage.setItem(SEMESTERS_KEY, JSON.stringify(sems))
  
  // Also clean up any custom revisions tied to this semester
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    if (data) {
      const all = JSON.parse(data)
      delete all['cc-' + id]
      localStorage.setItem(STORAGE_KEY, JSON.stringify(all))
    }
  } catch {}
}

export function getSNWeeks(semId: string): SNWeek[] {
  try {
    const data = localStorage.getItem(SN_WEEKS_KEY_PREFIX + semId)
    if (data) return JSON.parse(data)
  } catch {}
  
  // Default weeks for S1
  if (semId === 's1') {
    return [
      { id: 'w1', title: '🚀 SEMAINE 1 — Démarrage' },
      { id: 'w2', title: '⚡ SEMAINE 2 — Finalisation' },
      { id: 'w3', title: '🏁 SEMAINE 3 — Révisions finales' }
    ]
  }
  
  // Default for new semesters: just 1 week to start
  return [
    { id: 'w1', title: '🚀 SEMAINE 1' }
  ]
}

export function addSNWeek(semId: string): void {
  const weeks = getSNWeeks(semId)
  const nextNum = weeks.length + 1
  const id = 'w' + Date.now().toString(36)
  weeks.push({ id, title: `✨ SEMAINE ${nextNum}` })
  localStorage.setItem(SN_WEEKS_KEY_PREFIX + semId, JSON.stringify(weeks))
}

export function deleteSNWeek(semId: string, weekId: string): void {
  let weeks = getSNWeeks(semId)
  weeks = weeks.filter(w => w.id !== weekId)
  localStorage.setItem(SN_WEEKS_KEY_PREFIX + semId, JSON.stringify(weeks))
  
  // Clean up associated custom revisions
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    if (data) {
      const all = JSON.parse(data)
      const listId = semId === 's1' && (weekId === 'w1' || weekId === 'w2' || weekId === 'w3') 
        ? `sn-${weekId}` 
        : `sn-${weekId}-${semId}`
      delete all[listId]
      localStorage.setItem(STORAGE_KEY, JSON.stringify(all))
    }
  } catch {}
}

export function getCustomRevisions(listId: string): Record<number, Partial<RevisionDay>> {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    const all = data ? JSON.parse(data) : {}
    return all[listId] || {}
  } catch {
    return {}
  }
}

export function saveCustomRevision(listId: string, dayIndex: number, patch: Partial<RevisionDay>) {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    const all = data ? JSON.parse(data) : {}
    if (!all[listId]) all[listId] = {}
    
    const existing = all[listId][dayIndex] || {}
    all[listId][dayIndex] = { ...existing, ...patch }
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(all))
  } catch (e) {
    console.error('Failed to save custom revision', e)
  }
}

// ─── Jours supplémentaires ────────────────────────────────────────────────────
const EXTRA_DAYS_KEY = 'planning_extra_days'

export function getExtraDays(listId: string): RevisionDay[] {
  try {
    const data = localStorage.getItem(EXTRA_DAYS_KEY)
    const all = data ? JSON.parse(data) : {}
    return all[listId] || []
  } catch { return [] }
}

export function addExtraDay(listId: string, day: RevisionDay): void {
  try {
    const data = localStorage.getItem(EXTRA_DAYS_KEY)
    const all = data ? JSON.parse(data) : {}
    if (!all[listId]) all[listId] = []
    all[listId].push(day)
    localStorage.setItem(EXTRA_DAYS_KEY, JSON.stringify(all))
  } catch (e) { console.error('Failed to add extra day', e) }
}

export function deleteExtraDay(listId: string, extraIndex: number): void {
  try {
    const data = localStorage.getItem(EXTRA_DAYS_KEY)
    const all = data ? JSON.parse(data) : {}
    if (!all[listId]) return
    all[listId].splice(extraIndex, 1)
    localStorage.setItem(EXTRA_DAYS_KEY, JSON.stringify(all))
  } catch (e) { console.error('Failed to delete extra day', e) }
}

export function applyCustomRevisions(listId: string, days: RevisionDay[]): RevisionDay[] {
  const customList = getCustomRevisions(listId)
  const base = days.map((day, i) => {
    const custom = customList[i]
    if (!custom) return day
    return { ...day, ...custom, sessions: custom.sessions ?? day.sessions }
  })
  // Ajouter les jours supplémentaires à la fin
  const extra = getExtraDays(listId)
  return [...base, ...extra]
}
