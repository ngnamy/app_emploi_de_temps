import './style.css'
import type { RouteId } from './types'
import { ROUTES } from './router/routes'
import { renderPage, getPageTitle, triggerPDF } from './router/render'

// ─── State ────────────────────────────────────────────────────────────────────
let currentRoute: RouteId = (location.hash.slice(1) as RouteId) || 'schedule-s1'

// ─── DOM refs ─────────────────────────────────────────────────────────────────
const appEl        = document.getElementById('app')!
const pageTitle    = document.getElementById('page-title')!
const pageSubtitle = document.getElementById('page-subtitle')!
const pageContent  = document.getElementById('page-content')!
const pdfBtn       = document.getElementById('pdf-btn')!
const drawerToggle = document.getElementById('drawer-toggle') as HTMLInputElement

// ─── Sidebar nav ──────────────────────────────────────────────────────────────
function buildSidebar(): void {
  const nav = document.getElementById('sidebar-nav')!
  const groups: Record<string, typeof ROUTES> = {}
  ROUTES.forEach(r => { (groups[r.group] ??= []).push(r) })

  const groupLabels: Record<string, string> = {
    semestres: 'Semestres',
    cc: 'Contrôle Continu',
    sn: 'Session Normale',
    outils: 'Outils',
  }

  nav.innerHTML = Object.entries(groups).map(([g, routes]) => `
    <li class="menu-title mt-3 first:mt-0"><span class="text-xs uppercase tracking-widest text-base-content/40">${groupLabels[g]}</span></li>
    ${routes.map(r => `
      <li>
        <a href="#${r.id}" data-route="${r.id}"
           class="nav-link flex items-center gap-3 px-3 py-2 text-[13px] transition-colors duration-150
                  ${r.id === currentRoute ? 'bg-[#2271b1] text-white font-semibold' : 'text-[#c3c4c7] hover:text-[#72aee6] hover:bg-white/5'}">
          <span class="text-base opacity-90">${r.icon}</span>
          <span>${r.label}</span>
        </a>
      </li>`).join('')}
  `).join('')
}

// ─── Navigate ─────────────────────────────────────────────────────────────────
function navigate(routeId: RouteId): void {
  currentRoute = routeId
  location.hash = routeId

  // Update title
  const { title, subtitle } = getPageTitle(routeId)
  pageTitle.textContent = title
  pageSubtitle.textContent = subtitle

  // Render content with fade
  pageContent.style.opacity = '0'
  pageContent.style.transform = 'translateY(8px)'
  setTimeout(() => {
    pageContent.innerHTML = renderPage(routeId)
    pageContent.style.transition = 'opacity 0.25s ease, transform 0.25s ease'
    pageContent.style.opacity = '1'
    pageContent.style.transform = 'translateY(0)'
  }, 120)

  // Update active nav link
  document.querySelectorAll('.nav-link').forEach(el => {
    const isActive = el.getAttribute('data-route') === routeId
    el.classList.toggle('bg-[#2271b1]', isActive)
    el.classList.toggle('text-white', isActive)
    el.classList.toggle('font-semibold', isActive)
    el.classList.toggle('text-[#c3c4c7]', !isActive)
    el.classList.toggle('hover:text-[#72aee6]', !isActive)
    el.classList.toggle('hover:bg-white/5', !isActive)
  })

  // Close drawer on mobile
  if (drawerToggle) drawerToggle.checked = false
}

// ─── Events ───────────────────────────────────────────────────────────────────
document.addEventListener('click', e => {
  const link = (e.target as HTMLElement).closest('[data-route]')
  if (link) {
    e.preventDefault()
    navigate(link.getAttribute('data-route') as RouteId)
  }
})

window.addEventListener('hashchange', () => {
  const id = location.hash.slice(1) as RouteId
  if (id && id !== currentRoute) navigate(id)
})

pdfBtn.addEventListener('click', () => triggerPDF(currentRoute, pageContent))

// ─── Init ─────────────────────────────────────────────────────────────────────
appEl.style.display = 'block'
buildSidebar()
navigate(currentRoute)
