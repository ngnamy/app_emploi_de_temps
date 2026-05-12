import type { RevisionDay } from '../types'
import { DAY_EMOJIS, DAY_BORDER, SESSION_ICONS } from '../utils/activity'
import { getExtraDays } from '../utils/customRevisions'

const SESSION_STYLES: Record<string, string> = {
  matin:        'bg-amber-50 border-amber-200 text-amber-900',
  'apres-midi': 'bg-blue-50 border-blue-200 text-blue-900',
  soir:         'bg-violet-50 border-violet-200 text-violet-900',
  custom:       'bg-slate-50 border-slate-200 text-slate-900',
}

// ─── Carte d'un jour ──────────────────────────────────────────────────────────
function renderDayCard(day: RevisionDay, listId: string, dayIdx: number, isExtra: boolean): string {
  const border = DAY_BORDER[day.jour] ?? 'border-l-primary'
  const emoji  = DAY_EMOJIS[day.jour] ?? '📅'
  const fill   = border.replace('border-l-', 'bg-')

  const sessionsHTML = day.sessions.length
    ? day.sessions.map(s => {
        const style = SESSION_STYLES[s.type] ?? SESSION_STYLES.custom
        return `<div class="rounded-xl p-3 border ${style} flex flex-col gap-1">
          <div class="text-xs font-bold uppercase tracking-wider opacity-60 flex items-center gap-1">
            ${SESSION_ICONS[s.type] ?? '⏰'} ${s.time}
          </div>
          <div class="text-sm font-medium leading-relaxed">${s.content || '<span class="opacity-30 italic">Vide</span>'}</div>
        </div>`
      }).join('')
    : `<div class="col-span-3 text-center py-4 text-sm text-base-content/30 italic">Aucune session — clique sur ✏️ pour en ajouter</div>`

  const deleteBtn = isExtra
    ? `<button class="absolute top-3 left-3 btn btn-xs btn-error btn-ghost opacity-0 group-hover:opacity-100 transition-opacity delete-extra-day-btn z-10"
               data-list="${listId}" data-extra-index="${dayIdx}" title="Supprimer">🗑️</button>`
    : ''

  return `
    <div class="card bg-white shadow-sm ring-1 ring-base-content/5 hover:shadow-md hover:-translate-y-0.5 transition-all rounded-2xl relative group overflow-hidden">
      <div class="absolute top-0 left-0 w-full h-1 ${fill}"></div>
      ${deleteBtn}
      <button class="absolute top-3 right-3 btn btn-sm btn-ghost bg-base-100/70 hover:bg-base-200 opacity-0 group-hover:opacity-100 transition-opacity edit-revision-btn z-10"
              data-list="${listId}" data-day="${dayIdx}"
              data-focus="${encodeURIComponent(day.focus)}"
              data-priority="${encodeURIComponent(day.priority)}"
              data-sessions="${encodeURIComponent(JSON.stringify(day.sessions))}">
        ✏️ Éditer
      </button>
      <div class="card-body p-4">
        <div class="flex items-center gap-3 mb-3">
          <div class="w-11 h-11 rounded-xl flex items-center justify-center text-2xl bg-base-100 border border-base-200 flex-shrink-0">${emoji}</div>
          <div class="min-w-0 flex-1">
            <div class="flex items-center gap-2 flex-wrap">
              <span class="text-lg font-bold text-gray-800">${day.jour}</span>
              ${day.date ? `<span class="badge badge-ghost badge-sm">${day.date}</span>` : ''}
              ${isExtra ? '<span class="badge badge-primary badge-xs">Nouveau</span>' : ''}
            </div>
            <div class="text-xs text-base-content/50 mt-0.5 truncate">
              <span class="font-semibold">Focus :</span> ${day.focus || '—'}
            </div>
          </div>
          <span class="badge badge-warning badge-outline text-xs flex-shrink-0 max-w-[120px] truncate">${day.priority || '—'}</span>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-2">${sessionsHTML}</div>
      </div>
    </div>`
}

// ─── Rendu d'une semaine ──────────────────────────────────────────────────────
function renderWeek(
  weekId: string, weekTitle: string, semId: string,
  baseDays: RevisionDay[], listId: string,
  wIdx: number
): string {
  const gradients = [
    'from-blue-600 to-indigo-700',
    'from-indigo-600 to-violet-700',
    'from-violet-600 to-purple-700',
    'from-emerald-600 to-teal-700',
    'from-amber-600 to-orange-700',
  ]
  const grad = gradients[wIdx % gradients.length]

  // Fusionner jours de base + jours extra
  const extraDays = getExtraDays(listId)
  const allDays = [...baseDays, ...extraDays]

  const daysHTML = allDays.length
    ? allDays.map((day, i) => renderDayCard(day, listId, i, i >= baseDays.length)).join('')
    : `<div class="col-span-full text-center py-8 text-base-content/30 italic text-sm">
         Aucun jour — clique sur "+ Ajouter un jour" pour commencer
       </div>`

  return `
    <div class="mb-8 relative group/week">
      <!-- Titre semaine -->
      <div class="relative rounded-xl p-4 text-center font-bold text-lg text-white shadow-md bg-gradient-to-r ${grad} mb-4">
        ${weekTitle}
        <button class="absolute -top-2 -right-2 btn btn-circle btn-xs btn-error shadow opacity-0 group-hover/week:opacity-100 transition-opacity delete-sn-week-btn"
                data-sem="${semId}" data-week="${weekId}">
          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
        </button>
      </div>

      <!-- Jours -->
      <div class="flex flex-col gap-3">${daysHTML}</div>

      <!-- Bouton ajouter un jour -->
      <button class="mt-3 w-full py-3 border-2 border-dashed border-primary/30 hover:border-primary rounded-xl text-primary/50 hover:text-primary transition-all text-sm font-medium flex items-center justify-center gap-2 add-sn-day-btn"
              data-list="${listId}">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>
        Ajouter un jour de révision
      </button>
    </div>`
}

// ─── Export principal ─────────────────────────────────────────────────────────
export function renderRevisionSN(
  semId: string,
  semName: string,
  weeks: { id: string; title: string }[],
  getBaseData: (weekId: string) => RevisionDay[],
  getListId: (weekId: string) => string
): string {
  const weeksHTML = weeks.map((week, wIdx) =>
    renderWeek(week.id, week.title, semId, getBaseData(week.id), getListId(week.id), wIdx)
  ).join('')

  return `
    <div class="flex flex-col gap-2">
      <!-- En-tête session -->
      <div class="flex items-center justify-between mb-4 relative group/sem">
        <h2 class="text-xl font-bold text-gray-800">Session Normale — <span class="text-primary">${semName}</span></h2>
        <button class="btn btn-sm btn-ghost text-red-400 hover:bg-red-50 opacity-0 group-hover/sem:opacity-100 transition-opacity delete-cc-semester-btn"
                data-id="${semId}">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
          Supprimer
        </button>
      </div>

      ${weeks.length === 0
        ? `<div class="text-center py-16 text-base-content/30">
             <div class="text-5xl mb-4">📅</div>
             <div class="text-lg font-medium mb-2">Aucune semaine de révision</div>
             <div class="text-sm">Clique sur le bouton ci-dessous pour créer ta première semaine</div>
           </div>`
        : weeksHTML
      }

      <!-- Bouton ajouter une semaine -->
      <button class="btn btn-outline border-dashed border-2 border-primary/30 hover:border-primary text-primary py-6 h-auto gap-2 add-sn-week-btn"
              data-sem="${semId}">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>
        Ajouter une semaine de révision
      </button>
    </div>`
}
