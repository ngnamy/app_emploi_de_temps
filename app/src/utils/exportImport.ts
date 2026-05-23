import { safeLocalStorage, saveLocalStorage, removeLocalStorage } from './storage'

// ─── Export / Import user data ────────────────────────────────────────────────

const STORAGE_KEYS = [
  'planning_custom_events',
  'planning_custom_rows',
  'planning_custom_revisions',
  'planning_extra_days',
  'planning_grades',
  'planning_cc_semesters',
  'planning_completed_sessions',
  'planning_theme',
  'planning_pomodoro_stats',
]

function getAllKeys(): string[] {
  const keys = [...STORAGE_KEYS]
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i)
    if (k && k.startsWith('sn_weeks_')) keys.push(k)
  }
  return [...new Set(keys)]
}

export interface ExportData {
  version: number
  exportedAt: string
  appName: string
  data: Record<string, unknown>
}

export function exportAllData(): ExportData {
  const data: Record<string, unknown> = {}
  for (const key of getAllKeys()) {
    const raw = localStorage.getItem(key)
    if (raw) {
      try { data[key] = JSON.parse(raw) } catch { data[key] = raw }
    }
  }
  return {
    version: 1,
    exportedAt: new Date().toISOString(),
    appName: 'Planning Études',
    data,
  }
}

export function downloadExport(): void {
  const payload = exportAllData()
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `planning-etudes-backup-${new Date().toISOString().split('T')[0]}.json`
  a.click()
  URL.revokeObjectURL(url)
}

export function importData(json: string): { success: boolean; error?: string } {
  try {
    const payload: ExportData = JSON.parse(json)
    if (!payload.data || typeof payload.data !== 'object') {
      return { success: false, error: 'Format de fichier invalide' }
    }
    for (const key of getAllKeys()) {
      removeLocalStorage(key)
    }
    for (const [key, value] of Object.entries(payload.data)) {
      saveLocalStorage(key, typeof value === 'string' ? value : value)
    }
    return { success: true }
  } catch (e) {
    console.error('Import failed:', e)
    return { success: false, error: `Erreur de parsing: ${e}` }
  }
}

export function triggerImport(onComplete: (result: { success: boolean; error?: string }) => void): void {
  const input = document.createElement('input')
  input.type = 'file'
  input.accept = '.json'
  input.onchange = () => {
    const file = input.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      const result = importData(reader.result as string)
      onComplete(result)
    }
    reader.onerror = () => {
      console.error('File read error:', reader.error)
      onComplete({ success: false, error: 'Erreur de lecture du fichier' })
    }
    reader.readAsText(file)
  }
  input.click()
}
