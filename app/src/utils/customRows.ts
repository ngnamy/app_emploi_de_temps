import { safeLocalStorage, saveLocalStorage, generateId } from './storage'

export interface CustomRow {
  id: string
  routeId: string
  heure: string // ex: "19h00 - 20h00"
}

const KEY = 'planning_custom_rows'

export function getCustomRows(routeId: string): CustomRow[] {
  const all = safeLocalStorage<CustomRow[]>(KEY, [])
  return all.filter(r => r.routeId === routeId)
}

export function saveCustomRow(row: Omit<CustomRow, 'id'>): CustomRow {
  const all = getAllCustomRows()
  const newRow: CustomRow = { ...row, id: generateId('row_') }
  all.push(newRow)
  saveLocalStorage(KEY, all)
  return newRow
}

export function deleteCustomRow(id: string): void {
  const all = getAllCustomRows().filter(r => r.id !== id)
  saveLocalStorage(KEY, all)
}

function getAllCustomRows(): CustomRow[] {
  return safeLocalStorage<CustomRow[]>(KEY, [])
}

