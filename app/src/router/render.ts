import type { RouteId } from '../types'
import { renderScheduleTable } from '../components/ScheduleTable'
import { renderScheduleS2Table } from '../components/ScheduleS2Table'
import { renderExamCards } from '../components/ExamCards'
import { renderRevisionCards, renderWeekTitle } from '../components/RevisionCards'
import { renderTipsBlock } from '../components/WeekCCCards'
import type { RevisionDay } from '../types'
import { renderTechniqueCards } from '../components/TechniqueCards'
import { renderGradeSimulator } from '../components/GradeSimulator'
import { renderDashboard } from '../components/Dashboard'
import { renderPomodoroTimer } from '../components/PomodoroTimer'
import { SCHEDULE_S1_CSV, SCHEDULE_S1_HEADERS } from '../data/scheduleS1'
import { SCHEDULE_S2, SCHEDULE_S2_HEADERS } from '../data/scheduleS2'
import { SCHEDULE_S2_REVISION_CSV, SCHEDULE_S2_REVISION_HEADERS } from '../data/scheduleS2Revision'
import { EXAMS } from '../data/exams'
import { REVISION_CC, REVISION_CC_S2 } from '../data/revisionCC'
import { WEEK_CC } from '../data/weekCC'
import { REVISION_SN_WEEK1, REVISION_SN_WEEK2, REVISION_SN_WEEK3 } from '../data/revisionSN'
import { TECHNIQUES } from '../data/techniques'
import { exportPDF } from '../utils/pdf'
import { getCCSemesters, getSNWeeks, getExtraDays } from '../utils/customRevisions'
import { renderRevisionSN } from '../components/RevisionSNBuilder'

export let activeCcTab = 's1'
export function setActiveCcTab(tab: string) { activeCcTab = tab }

const PAGE_TITLES: Record<RouteId, { title: string; subtitle: string }> = {
  'dashboard':           { title: '🏠 Tableau de bord', subtitle: 'Vue d\'ensemble • Planning Études' },
  'schedule-s1':         { title: 'Emploi du temps de révision', subtitle: 'Planning hebdomadaire • Semestre 1' },
  'schedule-s2':         { title: 'Emploi du temps', subtitle: 'Filière INFO L1 • Semestre 2 • 2025-2026' },
  'revision-s2':         { title: 'Révision Semestre 2', subtitle: 'Planning hebdomadaire • GP1 par UE' },
  'controle-continu':    { title: '📝 Contrôle Continu', subtitle: 'Planning des examens • Décembre 2025' },
  'revision-cc':         { title: '📖 Planning de Révision CC', subtitle: 'Préparation intensive • 24 Nov – 1er Déc 2025' },
  'revision-semaine-cc': { title: '⚡ Révisions Semaine CC', subtitle: 'Révisions de dernière minute • 1–4 Décembre 2025' },
  'revision-sn':         { title: '🎯 Révision Session Normale', subtitle: 'Préparation intensive • Février 2026 • 3 semaines' },
  'techniques':          { title: "🧠 Techniques d'étude efficaces", subtitle: 'Méthodes scientifiquement prouvées' },
  'simulateur':          { title: '🧮 Simulateur de Moyenne', subtitle: 'Calcul universitaire automatique et personnalisé' },
  'pomodoro':            { title: '🍅 Timer Pomodoro', subtitle: 'Technique de productivité • 25 min de focus intense' },
}

export function renderPage(routeId: RouteId): string {
  switch (routeId) {
    case 'dashboard':
      return renderDashboard()

    case 'schedule-s1':
      return renderScheduleTable(SCHEDULE_S1_CSV, SCHEDULE_S1_HEADERS, routeId)

    case 'schedule-s2':
      return renderScheduleS2Table(SCHEDULE_S2, SCHEDULE_S2_HEADERS)

    case 'revision-s2':
      return renderScheduleTable(SCHEDULE_S2_REVISION_CSV, SCHEDULE_S2_REVISION_HEADERS, routeId)

    case 'controle-continu':
      return `<div class="flex flex-col gap-3 sm:gap-4 p-3 sm:p-4 md:p-6">${renderExamCards(EXAMS)}</div>`

    case 'revision-cc':
      const sems = getCCSemesters()
      if (sems.length > 0 && !sems.find(s => s.id === activeCcTab)) {
        activeCcTab = sems[0].id
      }
      
      const activeSem = sems.find(s => s.id === activeCcTab)
      const S2_BASE = REVISION_CC_S2 // Template pour les nouveaux semestres

      const tabsHtml = sems.map(s => {
        const isActive = s.id === activeCcTab
        return `<button class="tab px-4 sm:px-6 py-2 ${isActive ? 'bg-primary text-primary-content font-bold shadow-md rounded-lg' : 'font-medium text-base-content/60 hover:text-base-content'} cc-tab-btn transition-all duration-200" data-sem="${s.id}">${s.name}</button>`
      }).join('')

      return `<div class="flex flex-col gap-3 sm:gap-4 p-3 sm:p-4 md:p-6">
        <div class="flex flex-wrap items-center justify-center gap-2 mb-2">
          <div class="tabs tabs-boxed bg-base-200 p-1 rounded-xl shadow-sm border border-base-300">
            ${tabsHtml}
            <button class="tab px-3 py-2 font-bold text-primary hover:bg-base-300 rounded-lg transition-all" id="add-cc-semester-btn" title="Ajouter un semestre">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>
            </button>
          </div>
        </div>

        ${activeSem ? `
        <div class="animate-fade-in flex flex-col gap-3 sm:gap-4 relative group">
          <div class="flex items-center justify-center gap-3">
             <div class="flex-grow max-w-[40px] opacity-0"></div> <!-- Placeholder pour centrer le titre -->
             ${renderWeekTitle(`📘 ${activeSem.name}`, 'bg-gradient-to-r from-blue-600 to-indigo-800 flex-grow max-w-sm w-full')}
             <button class="btn btn-circle btn-sm btn-ghost text-red-500 opacity-0 group-hover:opacity-100 transition-opacity delete-cc-semester-btn bg-red-100/50 hover:bg-red-200" data-id="${activeSem.id}" title="Supprimer ce semestre">
               <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
             </button>
          </div>
          ${renderRevisionCards('cc-' + activeSem.id, activeSem.id === 's1' ? REVISION_CC : S2_BASE)}
        </div>` : `<div class="text-center py-10 opacity-50">Aucun semestre disponible. Cliquez sur + pour en créer un.</div>`}
      </div>`

    case 'revision-semaine-cc': {
      const sems = getCCSemesters()
      if (sems.length > 0 && !sems.find(s => s.id === activeCcTab)) {
        activeCcTab = sems[0].id
      }
      
      const activeSem = sems.find(s => s.id === activeCcTab)
      
      // Template for generic empty Semaine CC
      const Generic_Week: RevisionDay[] = [
        { jour: 'Lundi', date: '', focus: 'Examens', priority: 'Moyen', sessions: [] },
        { jour: 'Mardi', date: '', focus: 'Examens', priority: 'Moyen', sessions: [] },
        { jour: 'Mercredi', date: '', focus: 'Examens', priority: 'Moyen', sessions: [] },
        { jour: 'Jeudi', date: '', focus: 'Examens', priority: 'Moyen', sessions: [] },
      ]

      const tabsHtml = sems.map(s => {
        const isActive = s.id === activeCcTab
        return `<button class="tab px-4 sm:px-6 py-2 ${isActive ? 'bg-primary text-primary-content font-bold shadow-md rounded-lg' : 'font-medium text-base-content/60 hover:text-base-content'} cc-tab-btn transition-all duration-200" data-sem="${s.id}">${s.name}</button>`
      }).join('')

      return `<div class="flex flex-col gap-3 sm:gap-4 p-3 sm:p-4 md:p-6">
        <div class="flex flex-wrap items-center justify-center gap-2 mb-2">
          <div class="tabs tabs-boxed bg-base-200 p-1 rounded-xl shadow-sm border border-base-300">
            ${tabsHtml}
            <button class="tab px-3 py-2 font-bold text-primary hover:bg-base-300 rounded-lg transition-all" id="add-cc-semester-btn" title="Ajouter un semestre">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>
            </button>
          </div>
        </div>

        ${activeSem ? `
        <div class="animate-fade-in flex flex-col gap-3 sm:gap-4 relative group">
           <div class="flex items-center justify-center gap-3">
              <div class="flex-grow max-w-[40px] opacity-0"></div> <!-- Placeholder pour centrer le titre -->
              ${renderWeekTitle(`⚡ Semaine CC • ${activeSem.name}`, 'bg-gradient-to-r from-teal-500 to-emerald-700 flex-grow max-w-sm w-full')}
              <button class="btn btn-circle btn-sm btn-ghost text-red-500 opacity-0 group-hover:opacity-100 transition-opacity delete-cc-semester-btn bg-red-100/50 hover:bg-red-200" data-id="${activeSem.id}" title="Supprimer ce semestre">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
              </button>
           </div>
           ${renderRevisionCards('weekcc-' + activeSem.id, activeSem.id === 's1' ? WEEK_CC : Generic_Week)}
        </div>` : `<div class="text-center py-10 opacity-50">Aucun semestre disponible. Cliquez sur + pour en créer un.</div>`}
        
        ${renderTipsBlock()}
      </div>`
    }

    case 'revision-sn': {
      const sems = getCCSemesters()
      if (sems.length > 0 && !sems.find(s => s.id === activeCcTab)) {
        activeCcTab = sems[0].id
      }
      const activeSem = sems.find(s => s.id === activeCcTab)
      if (!activeSem) return `
        <div class="flex flex-col items-center justify-center py-20 gap-4 text-base-content/40">
          <div class="text-6xl">📚</div>
          <div class="text-xl font-bold">Aucun semestre</div>
          <div class="text-sm">Clique sur + pour créer un semestre</div>
        </div>`

      const snWeeks = getSNWeeks(activeSem.id)

      const tabsHtml = sems.map(s => {
        const isActive = s.id === activeCcTab
        return `<button class="tab px-4 sm:px-6 py-2 ${isActive ? 'bg-primary text-primary-content font-bold shadow-md rounded-lg' : 'font-medium text-base-content/60 hover:text-base-content'} cc-tab-btn transition-all duration-200" data-sem="${s.id}">${s.name}</button>`
      }).join('')

      const getBaseData = (weekId: string) => {
        if (activeSem.id === 's1') {
          if (weekId === 'w1') return REVISION_SN_WEEK1
          if (weekId === 'w2') return REVISION_SN_WEEK2
          if (weekId === 'w3') return REVISION_SN_WEEK3
        }
        return []
      }

      const getListId = (weekId: string) =>
        activeSem.id === 's1' && ['w1','w2','w3'].includes(weekId)
          ? `sn-${weekId}`
          : `sn-${weekId}-${activeSem.id}`

      return `
      <div class="flex flex-col gap-4 p-3 sm:p-4 md:p-6">
        <!-- Onglets semestres -->
        <div class="flex flex-wrap items-center justify-center gap-2">
          <div class="tabs tabs-boxed bg-base-200 p-1 rounded-xl shadow-sm border border-base-300">
            ${tabsHtml}
            <button class="tab px-3 py-2 font-bold text-primary hover:bg-base-300 rounded-lg transition-all" id="add-cc-semester-btn" title="Nouveau semestre">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>
            </button>
          </div>
        </div>

        <!-- Contenu -->
        ${renderRevisionSN(activeSem.id, activeSem.name, snWeeks, getBaseData, getListId)}

        <!-- Stats -->
        <div class="card bg-white shadow-sm ring-1 ring-base-content/5 rounded-2xl mt-4">
          <div class="card-body p-5">
            <h3 class="font-bold text-base mb-3 text-gray-700">📊 Statistiques</h3>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
              ${[
                [String(snWeeks.length), 'Semaines'],
                [String(snWeeks.reduce((acc, w) => {
                  const listId = activeSem.id === 's1' && ['w1','w2','w3'].includes(w.id) ? `sn-${w.id}` : `sn-${w.id}-${activeSem.id}`
                  const base = getBaseData(w.id).length
                  return acc + base + (getExtraDays(listId)?.length ?? 0)
                }, 0)), 'Jours planifiés'],
                ['3', 'Sessions/jour'],
                ['∞', 'Possibilités'],
              ].map(([v, l]) => `
                <div class="bg-base-100 border border-base-200 rounded-xl p-3 text-center">
                  <div class="text-xl font-bold text-primary">${v}</div>
                  <div class="text-xs text-base-content/50 mt-0.5">${l}</div>
                </div>`).join('')}
            </div>
          </div>
        </div>
      </div>`
    }

    case 'techniques':
      return `<div class="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 p-3 sm:p-4 md:p-6">${renderTechniqueCards(TECHNIQUES)}</div>`

    case 'simulateur':
      return renderGradeSimulator()

    case 'pomodoro':
      return renderPomodoroTimer()
  }
}

export function getPageTitle(routeId: RouteId) {
  return PAGE_TITLES[routeId]
}

export async function triggerPDF(routeId: RouteId, container: HTMLElement): Promise<void> {
  const isLandscape = routeId === 'schedule-s1' || routeId === 'schedule-s2' || routeId === 'revision-s2'
  await exportPDF(container, routeId, isLandscape ? 'landscape' : 'portrait')
}
