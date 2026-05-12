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
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? JSON.parse(data) : []
  } catch (e) {
    console.error('Failed to load custom events', e)
    return []
  }
}

export function saveCustomEvent(event: Omit<CustomEvent, 'id'>) {
  const events = getCustomEvents()
  const newEvent: CustomEvent = {
    ...event,
    id: Date.now().toString() + Math.random().toString(36).substr(2, 5)
  }
  events.push(newEvent)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(events))
}

export function updateCustomEvent(id: string, patch: Partial<Omit<CustomEvent, 'id'>>) {
  const events = getCustomEvents()
  const idx = events.findIndex(e => e.id === id)
  if (idx !== -1) {
    events[idx] = { ...events[idx], ...patch }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(events))
  }
}

export function deleteCustomEvent(id: string) {
  const events = getCustomEvents()
  const filtered = events.filter(e => e.id !== id)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered))
}

export function getEventsForSlot(routeId: string, dayIndex: number, timeIndex: number): CustomEvent[] {
  const events = getCustomEvents()
  return events.filter(e => e.routeId === routeId && e.dayIndex === dayIndex && e.timeIndex === timeIndex)
}
