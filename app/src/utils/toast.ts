// ─── Toast Notification System ────────────────────────────────────────────────

export type ToastType = 'success' | 'error' | 'info' | 'warning'

const ICONS: Record<ToastType, string> = {
  success: '✅',
  error: '❌',
  info: 'ℹ️',
  warning: '⚠️',
}

let container: HTMLElement | null = null

function getContainer(): HTMLElement {
  if (container && document.body.contains(container)) return container
  container = document.createElement('div')
  container.id = 'toast-container'
  container.style.cssText = `
    position: fixed;
    bottom: 24px;
    right: 24px;
    z-index: 99999;
    display: flex;
    flex-direction: column-reverse;
    gap: 8px;
    pointer-events: none;
    max-width: 360px;
    width: calc(100% - 48px);
  `
  document.body.appendChild(container)
  return container
}

export function showToast(message: string, type: ToastType = 'info', duration = 3000): void {
  const el = document.createElement('div')
  el.className = `toast-item toast-${type}`
  el.style.cssText = `
    pointer-events: auto;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 12px 18px;
    border-radius: 12px;
    font-size: 13px;
    font-weight: 500;
    box-shadow: 0 8px 30px rgba(0,0,0,0.15);
    transform: translateX(120%);
    opacity: 0;
    transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.35s ease;
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    cursor: pointer;
    line-height: 1.4;
  `

  // Colors per type
  const colors: Record<ToastType, string> = {
    success: 'background: rgba(16,185,129,0.95); color: white; border: 1px solid rgba(255,255,255,0.15);',
    error:   'background: rgba(239,68,68,0.95); color: white; border: 1px solid rgba(255,255,255,0.15);',
    info:    'background: rgba(59,130,246,0.95); color: white; border: 1px solid rgba(255,255,255,0.15);',
    warning: 'background: rgba(245,158,11,0.95); color: white; border: 1px solid rgba(255,255,255,0.15);',
  }
  el.style.cssText += colors[type]

  el.innerHTML = `<span style="font-size:18px;flex-shrink:0">${ICONS[type]}</span><span>${message}</span>`

  const c = getContainer()
  c.appendChild(el)

  // Animate in
  requestAnimationFrame(() => {
    el.style.transform = 'translateX(0)'
    el.style.opacity = '1'
  })

  // Click to dismiss
  el.addEventListener('click', () => dismiss(el))

  // Auto dismiss
  setTimeout(() => dismiss(el), duration)
}

function dismiss(el: HTMLElement): void {
  el.style.transform = 'translateX(120%)'
  el.style.opacity = '0'
  setTimeout(() => el.remove(), 400)
}
