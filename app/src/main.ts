import './features.css'
import './style.css'
import type { RouteId } from './types'
import { ROUTES } from './router/routes'
import { renderPage, getPageTitle, triggerPDF, setActiveCcTab } from './router/render'
import { renderEventModal } from './components/EventModal'
import { renderRevisionModal, sessionItemHTML } from './components/RevisionModal'
import { saveCustomEvent, deleteCustomEvent, getEventsForSlot, updateCustomEvent } from './utils/customEvents'
import { saveCustomRow, deleteCustomRow } from './utils/customRows'
import { saveCustomRevision, addCCSemester, deleteCCSemester, addSNWeek, deleteSNWeek, addExtraDay, deleteExtraDay } from './utils/customRevisions'
import { getGrades, saveGrades } from './utils/grades'
import { initTheme, toggleTheme, getTheme } from './utils/theme'
import { triggerImport, downloadExport } from './utils/exportImport'
import { showToast } from './utils/toast'
import { toggleSessionCompleted } from './utils/completedSessions'
import { incrementPomodoroStats } from './components/PomodoroTimer'
import { generateId } from './utils/storage'

// ─── State ────────────────────────────────────────────────────────────────────
let currentRoute: RouteId = (location.hash.slice(1) as RouteId) || 'dashboard'
let sidebarOpen = false

// ─── DOM refs ─────────────────────────────────────────────────────────────────
const appEl           = document.getElementById('app')!
const pageTitle       = document.getElementById('page-title')!
const pageSubtitle    = document.getElementById('page-subtitle')!
const pageContent     = document.getElementById('page-content')!
const pdfBtn          = document.getElementById('pdf-btn')!
const menuToggle      = document.getElementById('menu-toggle')!
const sidebar         = document.getElementById('sidebar')!
const sidebarOverlay  = document.getElementById('sidebar-overlay')!

// ─── Sidebar nav ──────────────────────────────────────────────────────────────
function buildSidebar(): void {
  const nav = document.getElementById('sidebar-nav')!
  const groups: Record<string, typeof ROUTES> = {}
  ROUTES.forEach(r => { (groups[r.group] ??= []).push(r) })

  const groupLabels: Record<string, string> = {
    accueil: 'Accueil',
    semestres: 'Semestres',
    cc: 'Contrôle Continu',
    sn: 'Session Normale',
    outils: 'Outils',
  }

  nav.innerHTML = Object.entries(groups).map(([g, routes]) => `
    <div class="nav-section">
      <div class="nav-section-title">${groupLabels[g]}</div>
      ${routes.map(r => `
        <a href="#${r.id}" data-route="${r.id}" class="nav-link ${r.id === currentRoute ? 'active' : ''}">
          <span class="text-base">${r.icon}</span>
          <span>${r.label}</span>
        </a>`).join('')}
    </div>
  `).join('')
}

// ─── Sidebar management ───────────────────────────────────────────────────────
function openSidebar(): void {
  sidebarOpen = true
  sidebar.classList.add('open')
  sidebarOverlay.classList.add('visible')
}

function closeSidebar(): void {
  sidebarOpen = false
  sidebar.classList.remove('open')
  sidebarOverlay.classList.remove('visible')
}

function toggleSidebar(): void {
  if (sidebarOpen) {
    closeSidebar()
  } else {
    openSidebar()
  }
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

    // Re-initialize Pomodoro timer logic if needed after content is rendered
    if (routeId === 'pomodoro') {
      initPomodoro()
    }
  }, 120)

  // Update active nav link
  document.querySelectorAll('.nav-link').forEach(el => {
    const isActive = el.getAttribute('data-route') === routeId
    el.classList.toggle('active', isActive)
  })

  // Close sidebar on mobile
  closeSidebar()
}

// ─── Pomodoro Logic ───────────────────────────────────────────────────────────
let pomoInterval: number | null = null
let pomoTimeLeft = 25 * 60
let pomoTotalTime = 25 * 60
let pomoIsRunning = false

function initPomodoro() {
  const startBtn = document.getElementById('pomo-start-btn')
  const pauseBtn = document.getElementById('pomo-pause-btn')
  const resetBtn = document.getElementById('pomo-reset-btn')
  const modeBtns = document.querySelectorAll('.pomo-mode')

  if (!startBtn) return // Not on pomodoro page

  // Clear any existing interval
  if (pomoInterval) clearInterval(pomoInterval)
  pomoIsRunning = false
  updatePomoDisplay()

  startBtn.addEventListener('click', () => {
    if (!pomoIsRunning) {
      pomoIsRunning = true
      startBtn.style.display = 'none'
      pauseBtn!.style.display = 'flex'
      
      pomoInterval = window.setInterval(() => {
        pomoTimeLeft--
        updatePomoDisplay()
        
        if (pomoTimeLeft <= 0) {
          clearInterval(pomoInterval!)
          pomoIsRunning = false
          startBtn.style.display = 'flex'
          pauseBtn!.style.display = 'none'
          
          // Play sound
          const audio = new Audio('https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3')
          audio.play().catch(e => console.log('Audio play failed', e))
          
          // Show notification
          if (Notification.permission === 'granted') {
            new Notification('Pomodoro terminé !', { body: 'Il est temps de changer d\'activité.' })
          }
          showToast('Session terminée ! 🎉', 'success')
          
          // Increment stats if it was a work session
          const activeMode = document.querySelector('.pomo-mode.active')?.getAttribute('data-pomo-mode')
          if (activeMode === 'work') {
            incrementPomodoroStats()
            pageContent.innerHTML = renderPage(currentRoute)
            initPomodoro() // Re-bind
          }
        }
      }, 1000)
    }
  })

  pauseBtn!.addEventListener('click', () => {
    pomoIsRunning = false
    clearInterval(pomoInterval!)
    startBtn.style.display = 'flex'
    pauseBtn!.style.display = 'none'
  })

  resetBtn!.addEventListener('click', () => {
    pomoIsRunning = false
    clearInterval(pomoInterval!)
    pomoTimeLeft = pomoTotalTime
    updatePomoDisplay()
    startBtn.style.display = 'flex'
    pauseBtn!.style.display = 'none'
  })

  modeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      modeBtns.forEach(b => b.classList.remove('active'))
      btn.classList.add('active')
      const mins = parseInt(btn.getAttribute('data-duration')!, 10)
      pomoTotalTime = mins * 60
      pomoTimeLeft = pomoTotalTime
      
      const phaseEl = document.getElementById('pomo-phase')!
      const mode = btn.getAttribute('data-pomo-mode')
      if (mode === 'work') {
        phaseEl.innerHTML = '🍅 Travail'
        phaseEl.style.background = 'var(--pomo-bg)'
        phaseEl.style.color = 'var(--pomo-text)'
        document.documentElement.style.setProperty('--pomo-progress', 'var(--pomo-progress)')
      } else {
        phaseEl.innerHTML = mode === 'short' ? '☕ Pause courte' : '🌴 Pause longue'
        phaseEl.style.background = 'var(--pomo-success-bg)'
        phaseEl.style.color = 'var(--pomo-success)'
        document.documentElement.style.setProperty('--pomo-progress', 'var(--pomo-success)')
      }
      
      if (pomoIsRunning) {
        pomoIsRunning = false
        clearInterval(pomoInterval!)
        startBtn.style.display = 'flex'
        pauseBtn!.style.display = 'none'
      }
      updatePomoDisplay()
    })
  })
}

function updatePomoDisplay() {
  const timeEl = document.getElementById('pomo-time')
  const circleEl = document.getElementById('pomo-progress-circle')
  if (!timeEl || !circleEl) return

  const mins = Math.floor(pomoTimeLeft / 60)
  const secs = pomoTimeLeft % 60
  timeEl.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`

  // Update ring progress (circumference is ~565.49)
  const progress = pomoTimeLeft / pomoTotalTime
  const dashoffset = 565.49 * (1 - progress)
  circleEl.setAttribute('stroke-dashoffset', dashoffset.toString())
}

// ─── Events & Modal ───────────────────────────────────────────────────────────
document.body.insertAdjacentHTML('beforeend', renderEventModal())
document.body.insertAdjacentHTML('beforeend', renderRevisionModal())

document.getElementById('event-form')?.addEventListener('submit', (e) => {
  e.preventDefault()
  const id       = (document.getElementById('event-id')       as HTMLInputElement).value
  const dayIndex = parseInt((document.getElementById('event-day') as HTMLInputElement).value, 10)
  const timeIndex = parseInt((document.getElementById('event-time') as HTMLInputElement).value, 10)
  const routeId  = (document.getElementById('event-schedule') as HTMLInputElement).value
  const label    = (document.getElementById('event-label')    as HTMLInputElement).value
  const detail   = (document.getElementById('event-detail')   as HTMLInputElement).value
  const type     = (document.getElementById('event-type')     as HTMLSelectElement).value

  if (id) {
    // Modifier l'event existant
    updateCustomEvent(id, { label, detail, type })
  } else {
    // Créer un nouvel event
    saveCustomEvent({ routeId, dayIndex, timeIndex, label, detail, type })
  }

  ;(document.getElementById('event_modal') as HTMLDialogElement).close()
  pageContent.innerHTML = renderPage(currentRoute)
})

document.getElementById('row-form')?.addEventListener('submit', (e) => {
  e.preventDefault()
  const routeId = (document.getElementById('row-schedule') as HTMLInputElement).value
  const start   = (document.getElementById('row-start') as HTMLInputElement).value   // "HH:MM"
  const end     = (document.getElementById('row-end') as HTMLInputElement).value

  if (!start || !end) return

  // Formater en "HHhMM - HHhMM"
  const fmt = (t: string) => t.replace(':', 'h')
  const heure = `${fmt(start)} - ${fmt(end)}`

  saveCustomRow({ routeId, heure })
  ;(document.getElementById('row_modal') as HTMLDialogElement).close()
  pageContent.innerHTML = renderPage(currentRoute)
})

document.getElementById('revision-form')?.addEventListener('submit', (e) => {
  e.preventDefault()
  const listId   = (document.getElementById('rev-list')     as HTMLInputElement).value
  const dayIndex = parseInt((document.getElementById('rev-day') as HTMLInputElement).value, 10)
  const mode     = (document.getElementById('rev-mode')     as HTMLInputElement).value

  const focus    = (document.getElementById('rev-focus')    as HTMLInputElement).value
  const priority = (document.getElementById('rev-priority') as HTMLInputElement).value

  const sessionItems = document.querySelectorAll('.rev-session-item')
  const sessions: { type: string; time: string; content: string }[] = []
  sessionItems.forEach(item => {
    const type    = (item.querySelector('.rev-session-type')    as HTMLInputElement).value
    const time    = (item.querySelector('.rev-session-time')    as HTMLInputElement).value
    const content = (item.querySelector('.rev-session-content') as HTMLInputElement).value
    if (time.trim() || content.trim()) sessions.push({ type, time, content })
  })

  if (mode === 'new') {
    const jour = (document.getElementById('rev-jour') as HTMLSelectElement).value
    const date = (document.getElementById('rev-date') as HTMLInputElement).value
    addExtraDay(listId, { jour, date, focus, priority, sessions })
  } else {
    saveCustomRevision(listId, dayIndex, { focus, priority, sessions })
  }

  ;(document.getElementById('revision_modal') as HTMLDialogElement).close()
  pageContent.innerHTML = renderPage(currentRoute)
})

document.addEventListener('click', e => {
  // Session Checkbox
  const checkbox = (e.target as HTMLElement).closest('.session-checkbox') as HTMLInputElement
  if (checkbox) {
    e.stopPropagation()
    const listId = checkbox.getAttribute('data-list')!
    const dayIdx = parseInt(checkbox.getAttribute('data-day')!, 10)
    const sessionIdx = parseInt(checkbox.getAttribute('data-session')!, 10)
    
    const isCompleted = toggleSessionCompleted(listId, dayIdx, sessionIdx)
    const sessionItem = checkbox.closest('.rev-session-item')
    if (sessionItem) {
      sessionItem.classList.toggle('session-completed', isCompleted)
    }
    
    if (isCompleted) {
      showToast('Session terminée ! Beau travail 💪', 'success')
    }
    return
  }

  const deleteBtn = (e.target as HTMLElement).closest('.delete-event-btn')
  if (deleteBtn) {
    e.stopPropagation()
    deleteCustomEvent(deleteBtn.getAttribute('data-id')!)
    pageContent.innerHTML = renderPage(currentRoute)
    return
  }

  const ccTabBtn = (e.target as HTMLElement).closest('.cc-tab-btn')
  if (ccTabBtn) {
    e.stopPropagation()
    const sem = ccTabBtn.getAttribute('data-sem')
    if (sem) {
      setActiveCcTab(sem)
      pageContent.innerHTML = renderPage(currentRoute)
    }
    return
  }

  const addSemBtn = (e.target as HTMLElement).closest('#add-cc-semester-btn')
  if (addSemBtn) {
    e.stopPropagation()
    const name = prompt('Nom du nouveau semestre :')
    if (name && name.trim().length > 0) {
      const id = addCCSemester(name.trim())
      setActiveCcTab(id)
      pageContent.innerHTML = renderPage(currentRoute)
    }
    return
  }

  const delSemBtn = (e.target as HTMLElement).closest('.delete-cc-semester-btn')
  if (delSemBtn) {
    e.stopPropagation()
    const id = delSemBtn.getAttribute('data-id')!
    if (confirm('Voulez-vous vraiment supprimer ce semestre ? Cela effacera toutes les révisions associées.')) {
      deleteCCSemester(id)
      pageContent.innerHTML = renderPage(currentRoute)
    }
    return
  }

  const addSnWeekBtn = (e.target as HTMLElement).closest('.add-sn-week-btn')
  if (addSnWeekBtn) {
    e.stopPropagation()
    const semId = addSnWeekBtn.getAttribute('data-sem')!
    addSNWeek(semId)
    pageContent.innerHTML = renderPage(currentRoute)
    return
  }

  // Ajouter un jour de révision dans une semaine SN
  const addSnDayBtn = (e.target as HTMLElement).closest('.add-sn-day-btn')
  if (addSnDayBtn) {
    e.stopPropagation()
    const listId = addSnDayBtn.getAttribute('data-list')!
    // Ouvrir le modal en mode création
    ;(document.getElementById('rev-list')  as HTMLInputElement).value = listId
    ;(document.getElementById('rev-day')   as HTMLInputElement).value = '-1'
    ;(document.getElementById('rev-mode')  as HTMLInputElement).value = 'new'
    ;(document.getElementById('rev-focus')    as HTMLInputElement).value = ''
    ;(document.getElementById('rev-priority') as HTMLInputElement).value = ''
    ;(document.getElementById('rev-jour')  as HTMLSelectElement).value = 'Lundi'
    ;(document.getElementById('rev-date')  as HTMLInputElement).value = ''
    document.getElementById('rev-new-fields')!.classList.remove('hidden')
    document.getElementById('rev-new-fields')!.style.display = 'flex'
    document.getElementById('rev-modal-title')!.textContent = 'Ajouter un jour de révision'
    ;(document.getElementById('rev-submit-btn') as HTMLButtonElement).textContent = 'Ajouter'
    // Sessions par défaut : matin, après-midi, soir
    document.getElementById('rev-sessions-container')!.innerHTML = [
      { type: 'matin',       time: '8H00 - 12H00',  content: '' },
      { type: 'apres-midi',  time: '14H00 - 17H00', content: '' },
      { type: 'soir',        time: '19H00 - 21H00', content: '' },
    ].map(s => sessionItemHTML(s)).join('')
    ;(document.getElementById('revision_modal') as HTMLDialogElement).showModal()
    return
  }

  // Supprimer un jour extra
  const deleteExtraDayBtn = (e.target as HTMLElement).closest('.delete-extra-day-btn')
  if (deleteExtraDayBtn) {
    e.stopPropagation()
    const listId     = deleteExtraDayBtn.getAttribute('data-list')!
    const extraIndex = parseInt(deleteExtraDayBtn.getAttribute('data-extra-index')!, 10)
    if (confirm('Supprimer ce jour de révision ?')) {
      deleteExtraDay(listId, extraIndex)
      pageContent.innerHTML = renderPage(currentRoute)
    }
    return
  }

  const delSnWeekBtn = (e.target as HTMLElement).closest('.delete-sn-week-btn')
  if (delSnWeekBtn) {
    e.stopPropagation()
    const semId = delSnWeekBtn.getAttribute('data-sem')!
    const weekId = delSnWeekBtn.getAttribute('data-week')!
    if (confirm('Voulez-vous vraiment supprimer cette semaine de révision ?')) {
      deleteSNWeek(semId, weekId)
      pageContent.innerHTML = renderPage(currentRoute)
    }
    return
  }
  
  const editRevBtn = (e.target as HTMLElement).closest('.edit-revision-btn')
  if (editRevBtn) {
    e.stopPropagation()
    const listId = editRevBtn.getAttribute('data-list')!
    const day    = editRevBtn.getAttribute('data-day')!

    ;(document.getElementById('rev-list')  as HTMLInputElement).value = listId
    ;(document.getElementById('rev-day')   as HTMLInputElement).value = day
    ;(document.getElementById('rev-mode')  as HTMLInputElement).value = 'edit'
    ;(document.getElementById('rev-focus')    as HTMLInputElement).value = decodeURIComponent(editRevBtn.getAttribute('data-focus') ?? '')
    ;(document.getElementById('rev-priority') as HTMLInputElement).value = decodeURIComponent(editRevBtn.getAttribute('data-priority') ?? '')

    // Masquer les champs de création
    const newFields = document.getElementById('rev-new-fields')!
    newFields.classList.add('hidden')
    newFields.style.display = 'none'
    document.getElementById('rev-modal-title')!.textContent = 'Modifier la journée'
    ;(document.getElementById('rev-submit-btn') as HTMLButtonElement).textContent = 'Enregistrer'

    const sessionsRaw = decodeURIComponent(editRevBtn.getAttribute('data-sessions') ?? '[]')
    let sessionsData: { type?: string; time?: string; content?: string }[] = []
    try { sessionsData = JSON.parse(sessionsRaw) } catch {}

    document.getElementById('rev-sessions-container')!.innerHTML =
      sessionsData.map(s => sessionItemHTML(s)).join('')

    ;(document.getElementById('revision_modal') as HTMLDialogElement).showModal()
    return
  }

  const removeSessionBtn = (e.target as HTMLElement).closest('.remove-rev-session-btn')
  if (removeSessionBtn) {
    e.stopPropagation()
    removeSessionBtn.closest('.rev-session-item')?.remove()
    return
  }

  const addSessionBtn = (e.target as HTMLElement).closest('#btn-add-rev-session')
  if (addSessionBtn) {
    e.stopPropagation()
    document.getElementById('rev-sessions-container')!
      .insertAdjacentHTML('beforeend', sessionItemHTML())
    return
  }

  // Supprimer une ligne custom
  const deleteRowBtn = (e.target as HTMLElement).closest('.delete-row-btn')
  if (deleteRowBtn) {
    e.stopPropagation()
    deleteCustomRow(deleteRowBtn.getAttribute('data-row-id')!)
    pageContent.innerHTML = renderPage(currentRoute)
    return
  }

  // Ouvrir modal ajout intervalle
  const addRowBtn = (e.target as HTMLElement).closest('#add-row-btn')
  if (addRowBtn) {
    e.stopPropagation()
    ;(document.getElementById('row-schedule') as HTMLInputElement).value = addRowBtn.getAttribute('data-schedule') ?? currentRoute
    ;(document.getElementById('row-start') as HTMLInputElement).value = ''
    ;(document.getElementById('row-end') as HTMLInputElement).value = ''
    ;(document.getElementById('row_modal') as HTMLDialogElement).showModal()
    return
  }

  const addUeBtn = (e.target as HTMLElement).closest('.add-ue-btn')
  if (addUeBtn) {
    e.stopPropagation()
    const sem = addUeBtn.getAttribute('data-sem') as 'S1' | 'S2'
    const grades = getGrades()
    grades.push({
      id: generateId('ue_'),
      semester: sem,
      name: '',
      credits: 4,
      cc: null, tp: null, sn: null
    })
    saveGrades(grades)
    pageContent.innerHTML = renderPage(currentRoute)
    return
  }

  const delUeBtn = (e.target as HTMLElement).closest('.ue-del-btn')
  if (delUeBtn) {
    e.stopPropagation()
    const id = delUeBtn.getAttribute('data-id')!
    const grades = getGrades()
    saveGrades(grades.filter(g => g.id !== id))
    pageContent.innerHTML = renderPage(currentRoute)
    return
  }

  const cell = (e.target as HTMLElement).closest('[data-schedule]')
  if (cell) {
    const day      = cell.getAttribute('data-day')
    const time     = cell.getAttribute('data-time')
    const schedule = cell.getAttribute('data-schedule')
    if (day && time && schedule) {
      // Récupère le contenu existant de la cellule pour préremplir
      const csvContent = decodeURIComponent(cell.getAttribute('data-csv-content') ?? '')
      const csvDetail  = decodeURIComponent(cell.getAttribute('data-csv-detail') ?? '')
      const csvType    = cell.getAttribute('data-csv-type') ?? ''

      // Champs cachés
      ;(document.getElementById('event-day')      as HTMLInputElement).value = day
      ;(document.getElementById('event-time')     as HTMLInputElement).value = time
      ;(document.getElementById('event-schedule') as HTMLInputElement).value = schedule
      ;(document.getElementById('event-id')       as HTMLInputElement).value = '' // reset

      const labelInput  = document.getElementById('event-label')  as HTMLInputElement
      const detailInput = document.getElementById('event-detail') as HTMLInputElement
      const typeSelect  = document.getElementById('event-type')   as HTMLSelectElement
      const modalTitle  = document.getElementById('modal-title')!
      const cellInfo    = document.getElementById('cell-info')!
      const cellInfoTxt = document.getElementById('cell-info-text')!
      const submitBtn   = document.querySelector('#event-form button[type="submit"]') as HTMLButtonElement

      if (csvContent) {
        // Cellule CSV remplie → préremplir depuis le CSV, pas d'id (création)
        labelInput.value  = csvContent
        detailInput.value = csvDetail
        const decodedType = decodeURIComponent(cell.getAttribute('data-csv-type') ?? '')
        const directTypes = ['cours-magistral','td-cell','optionnel','virtuel','ppe']
        const typeMap: Record<string, string> = {
          cours: 'cours-magistral', revision: 'td-cell', pause: 'td-cell',
          repas: 'td-cell', sommeil: 'td-cell', trajet: 'td-cell', libre: 'td-cell',
        }
        typeSelect.value = directTypes.includes(decodedType) ? decodedType : (typeMap[decodedType] ?? 'td-cell')
        modalTitle.textContent = 'Ajouter à cette case'
        submitBtn.textContent  = 'Ajouter'
        cellInfo.classList.remove('hidden')
        cellInfoTxt.textContent = csvContent
      } else {
        // Pas de contenu CSV → chercher le premier event custom existant
        const existingEvents = getEventsForSlot(schedule, +day, +time)
        const first = existingEvents[0]

        if (first) {
          // Modifier l'event existant
          ;(document.getElementById('event-id') as HTMLInputElement).value = first.id
          labelInput.value  = first.label
          detailInput.value = first.detail
          typeSelect.value  = first.type
          modalTitle.textContent = 'Modifier l\'évènement'
          submitBtn.textContent  = 'Enregistrer les modifications'
          cellInfo.classList.remove('hidden')
          cellInfoTxt.textContent = first.label
        } else {
          // Cellule vraiment vide → création
          labelInput.value  = ''
          detailInput.value = ''
          typeSelect.value  = 'td-cell'
          modalTitle.textContent = 'Ajouter un évènement'
          submitBtn.textContent  = 'Ajouter'
          cellInfo.classList.add('hidden')
        }
      }

      ;(document.getElementById('event_modal') as HTMLDialogElement).showModal()
      // Focus sur le champ titre
      setTimeout(() => labelInput.focus(), 50)
    }
    return
  }

  const link = (e.target as HTMLElement).closest('[data-route]')
  if (link) {
    e.preventDefault()
    navigate(link.getAttribute('data-route') as RouteId)
  }
})

// Grade Simulator specific events (change handles blur/enter saving without breaking focus while typing)
document.addEventListener('change', e => {
  const input = e.target as HTMLInputElement
  if (input.classList.contains('ue-input')) {
    const id = input.getAttribute('data-id')!
    const field = input.getAttribute('data-field')! // name, credits, cc, tp, sn
    
    const grades = getGrades()
    const index = grades.findIndex(g => g.id === id)
    if (index !== -1) {
      if (field === 'name') {
        grades[index].name = input.value
      } else {
        const val = input.value.trim() === '' ? null : parseFloat(input.value)
        grades[index] = { ...grades[index], [field]: val }
      }
      saveGrades(grades)
      pageContent.innerHTML = renderPage(currentRoute)
    }
  }
})

window.addEventListener('hashchange', () => {
  const id = location.hash.slice(1) as RouteId
  if (id && id !== currentRoute) navigate(id)
})

pdfBtn.addEventListener('click', () => triggerPDF(currentRoute, pageContent))

// Menu toggle
menuToggle.addEventListener('click', toggleSidebar)

// Close sidebar when clicking overlay
sidebarOverlay.addEventListener('click', closeSidebar)

// ─── App Globals Initialization ───────────────────────────────────────────────

// Request notification permission for Pomodoro
if ('Notification' in window && Notification.permission === 'default') {
  Notification.requestPermission()
}

// Theme setup
initTheme()
const themeBtn = document.getElementById('theme-toggle-btn')
if (themeBtn) {
  const updateThemeUI = (theme: string) => {
    const icon = document.getElementById('theme-icon')!
    const label = document.getElementById('theme-label')!
    icon.textContent = theme === 'dark' ? '☀️' : '🌙'
    label.textContent = theme === 'dark' ? 'Mode clair' : 'Mode sombre'
  }
  
  updateThemeUI(getTheme())
  
  themeBtn.addEventListener('click', () => {
    const newTheme = toggleTheme()
    updateThemeUI(newTheme)
  })
}

// Export/Import buttons
document.getElementById('export-btn')?.addEventListener('click', () => {
  downloadExport()
  showToast('Données exportées avec succès', 'success')
})

document.getElementById('import-btn')?.addEventListener('click', () => {
  if (confirm("Attention : L'importation écrasera toutes vos données actuelles. Continuer ?")) {
    triggerImport((res) => {
      if (res.success) {
        showToast('Données restaurées ! Rechargement...', 'success')
        setTimeout(() => location.reload(), 1500)
      } else {
        showToast(res.error || "Erreur lors de l'importation", 'error')
      }
    })
  }
})

// ─── Init ─────────────────────────────────────────────────────────────────────
buildSidebar()
navigate(currentRoute)
