import type { RevisionDay } from '../types'
import { safeLocalStorage, saveLocalStorage, generateId } from './storage'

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
  return safeLocalStorage<CCSemester[]>(SEMESTERS_KEY, [
    { id: 's1', name: 'Semestre 1' },
    { id: 's2', name: 'Semestre 2' }
  ])
}

export function addCCSemester(name: string): string {
  const sems = getCCSemesters()
  const id = generateId('sem_')
  sems.push({ id, name })
  saveLocalStorage(SEMESTERS_KEY, sems)
  return id
}

export function deleteCCSemester(id: string) {
  let sems = getCCSemesters()
  sems = sems.filter(s => s.id !== id)
  saveLocalStorage(SEMESTERS_KEY, sems)

  const data = safeLocalStorage<Record<string, Record<number, Partial<RevisionDay>>>>(STORAGE_KEY, {})
  delete data['cc-' + id]
  saveLocalStorage(STORAGE_KEY, data)
}

export function getSNWeeks(semId: string): SNWeek[] {
  const data = safeLocalStorage<SNWeek[] | null>(SN_WEEKS_KEY_PREFIX + semId, null)
  if (data) return data

  if (semId === 's1') {
    return [
      { id: 'w1', title: '🚀 SEMAINE 1 — Démarrage' },
      { id: 'w2', title: '⚡ SEMAINE 2 — Finalisation' },
      { id: 'w3', title: '🏁 SEMAINE 3 — Révisions finales' }
    ]
  }

  return [
    { id: 'w1', title: '🚀 SEMAINE 1' }
  ]
}

export function addSNWeek(semId: string): void {
  const weeks = getSNWeeks(semId)
  const nextNum = weeks.length + 1
  const id = generateId('w')
  weeks.push({ id, title: `✨ SEMAINE ${nextNum}` })
  saveLocalStorage(SN_WEEKS_KEY_PREFIX + semId, weeks)
}

export function deleteSNWeek(semId: string, weekId: string): void {
  let weeks = getSNWeeks(semId)
  weeks = weeks.filter(w => w.id !== weekId)
  saveLocalStorage(SN_WEEKS_KEY_PREFIX + semId, weeks)

  const data = safeLocalStorage<Record<string, Record<number, Partial<RevisionDay>>>>(STORAGE_KEY, {})
  const listId = semId === 's1' && (weekId === 'w1' || weekId === 'w2' || weekId === 'w3')
    ? `sn-${weekId}`
    : `sn-${weekId}-${semId}`
  delete data[listId]
  saveLocalStorage(STORAGE_KEY, data)
}

export function getCustomRevisions(listId: string): Record<number, Partial<RevisionDay>> {
  const all = safeLocalStorage<Record<string, Record<number, Partial<RevisionDay>>>>(STORAGE_KEY, {})
  return all[listId] || {}
}

export function saveCustomRevision(listId: string, dayIndex: number, patch: Partial<RevisionDay>) {
  const all = safeLocalStorage<Record<string, Record<number, Partial<RevisionDay>>>>(STORAGE_KEY, {})
  if (!all[listId]) {
    all[listId] = {}
  }

  const existing = all[listId][dayIndex] || {}
  all[listId][dayIndex] = { ...existing, ...patch }

  saveLocalStorage(STORAGE_KEY, all)
}

// ─── Jours supplémentaires ────────────────────────────────────────────────────
const EXTRA_DAYS_KEY = 'planning_extra_days'

export function getExtraDays(listId: string): RevisionDay[] {
  const all = safeLocalStorage<Record<string, RevisionDay[]>>(EXTRA_DAYS_KEY, {})
  return all[listId] || []
}

export function addExtraDay(listId: string, day: RevisionDay): void {
  const all = safeLocalStorage<Record<string, RevisionDay[]>>(EXTRA_DAYS_KEY, {})
  if (!all[listId]) all[listId] = []
  all[listId].push(day)
  saveLocalStorage(EXTRA_DAYS_KEY, all)
}

export function deleteExtraDay(listId: string, extraIndex: number): void {
  const all = safeLocalStorage<Record<string, RevisionDay[]>>(EXTRA_DAYS_KEY, {})
  if (!all[listId]) return
  all[listId].splice(extraIndex, 1)
  saveLocalStorage(EXTRA_DAYS_KEY, all)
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
