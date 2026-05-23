import { saveLocalStorage } from './storage'

const THEME_KEY = 'planning_theme'

export type Theme = 'light' | 'dark'

export function getTheme(): Theme {
  const saved = localStorage.getItem(THEME_KEY)
  if (saved === 'dark' || saved === 'light') return saved
  if (window.matchMedia('(prefers-color-scheme: dark)').matches) return 'dark'
  return 'light'
}

export function setTheme(theme: Theme): void {
  saveLocalStorage(THEME_KEY, theme)
  applyTheme(theme)
}

export function toggleTheme(): Theme {
  const current = getTheme()
  const next = current === 'dark' ? 'light' : 'dark'
  setTheme(next)
  return next
}

export function applyTheme(theme: Theme): void {
  document.documentElement.setAttribute('data-theme', theme)
}

export function initTheme(): void {
  applyTheme(getTheme())
}
