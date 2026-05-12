export interface CustomRow {
  id: string
  routeId: string
  heure: string // ex: "19h00 - 20h00"
}

const KEY = 'planning_custom_rows'

export function getCustomRows(routeId: string): CustomRow[] {
  try {
    const data = localStorage.getItem(KEY)
    const all: CustomRow[] = data ? JSON.parse(data) : []
    return all.filter(r => r.routeId === routeId)
  } catch { return [] }
}

export function saveCustomRow(row: Omit<CustomRow, 'id'>): CustomRow {
  const all = getAllCustomRows()
  const newRow: CustomRow = { ...row, id: Date.now().toString() + Math.random().toString(36).slice(2, 6) }
  all.push(newRow)
  localStorage.setItem(KEY, JSON.stringify(all))
  return newRow
}

export function deleteCustomRow(id: string): void {
  const all = getAllCustomRows().filter(r => r.id !== id)
  localStorage.setItem(KEY, JSON.stringify(all))
}

function getAllCustomRows(): CustomRow[] {
  try {
    const data = localStorage.getItem(KEY)
    return data ? JSON.parse(data) : []
  } catch { return [] }
}
