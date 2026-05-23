export function generateId(prefix = ''): string {
  return prefix + Date.now().toString(36) + Math.random().toString(36).slice(2, 7)
}

export function safeLocalStorage<T>(key: string, fallback: T): T {
  try {
    const data = localStorage.getItem(key)
    return data ? JSON.parse(data) : fallback
  } catch (e) {
    console.warn(`Failed to read localStorage[${key}]:`, e)
    return fallback
  }
}

export function saveLocalStorage(key: string, value: unknown): boolean {
  try {
    localStorage.setItem(key, typeof value === 'string' ? value : JSON.stringify(value))
    return true
  } catch (e) {
    console.error(`Failed to save localStorage[${key}]:`, e)
    return false
  }
}

export function removeLocalStorage(key: string): boolean {
  try {
    localStorage.removeItem(key)
    return true
  } catch (e) {
    console.error(`Failed to remove localStorage[${key}]:`, e)
    return false
  }
}
