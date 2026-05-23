import { safeLocalStorage, saveLocalStorage } from './storage'

const STORAGE_KEY = 'planning_completed_sessions'

export function getCompletedSessions(): Set<string> {
  const data = safeLocalStorage<string[]>(STORAGE_KEY, [])
  return new Set(data)
}

function saveCompletedSessions(set: Set<string>): void {
  saveLocalStorage(STORAGE_KEY, [...set])
}

export function isSessionCompleted(listId: string, dayIndex: number, sessionIndex: number): boolean {
  const key = `${listId}:${dayIndex}:${sessionIndex}`
  return getCompletedSessions().has(key)
}

export function toggleSessionCompleted(listId: string, dayIndex: number, sessionIndex: number): boolean {
  const key = `${listId}:${dayIndex}:${sessionIndex}`
  const set = getCompletedSessions()
  const wasCompleted = set.has(key)
  if (wasCompleted) {
    set.delete(key)
  } else {
    set.add(key)
  }
  saveCompletedSessions(set)
  return !wasCompleted
}

export function getCompletionStats(listId: string, totalDays: number, sessionsPerDay: number[]): { completed: number; total: number } {
  const set = getCompletedSessions()
  let completed = 0
  let total = 0
  for (let d = 0; d < totalDays; d++) {
    const count = sessionsPerDay[d] ?? 0
    total += count
    for (let s = 0; s < count; s++) {
      if (set.has(`${listId}:${d}:${s}`)) completed++
    }
  }
  return { completed, total }
}
