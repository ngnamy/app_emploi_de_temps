import { safeLocalStorage, saveLocalStorage, generateId } from './storage'

export interface CustomEvent {
  id: string
  routeId: string
  dayIndex: number
  timeIndex: number
  label: string
  detail: string
  type: string
}

const STORAGE_KEY = 'planning_custom_events'

export function getCustomEvents(): CustomEvent[] {
  return safeLocalStorage<CustomEvent[]>(STORAGE_KEY, [])
}

export function saveCustomEvent(event: Omit<CustomEvent, 'id'>) {
  const events = getCustomEvents()
  const newEvent: CustomEvent = {
    ...event,
    id: generateId('evt_')
  }
  events.push(newEvent)
  saveLocalStorage(STORAGE_KEY, events)
}

export function updateCustomEvent(id: string, patch: Partial<Omit<CustomEvent, 'id'>>) {
  const events = getCustomEvents()
  const idx = events.findIndex(e => e.id === id)
  if (idx !== -1) {
    events[idx] = { ...events[idx], ...patch }
    saveLocalStorage(STORAGE_KEY, events)
  }
}

export function deleteCustomEvent(id: string) {
  const events = getCustomEvents()
  const filtered = events.filter(e => e.id !== id)
  saveLocalStorage(STORAGE_KEY, filtered)
}

export function getEventsForSlot(routeId: string, dayIndex: number, timeIndex: number): CustomEvent[] {
  const events = getCustomEvents()
  return events.filter(e => e.routeId === routeId && e.dayIndex === dayIndex && e.timeIndex === timeIndex)
}
