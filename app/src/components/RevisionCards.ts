import type { RevisionDay } from '../types'
import { DAY_EMOJIS, DAY_BORDER, SESSION_ICONS } from '../utils/activity'
import { applyCustomRevisions } from '../utils/customRevisions'
import { isSessionCompleted } from '../utils/completedSessions'

const SESSION_STYLES: Record<string, string> = {
  matin:       'bg-amber-500/10 border-amber-500/20 text-amber-900',
  'apres-midi':'bg-blue-500/10 border-blue-500/20 text-blue-900',
  soir:        'bg-violet-500/10 border-violet-500/20 text-violet-900',
  exam:        'bg-error/10 border-error/20 text-error-content',
  revision:    'bg-emerald-500/10 border-emerald-500/20 text-emerald-900',
}

export function renderRevisionCards(listId: string, baseDays: RevisionDay[], startIndex = 0): string {
  const days = applyCustomRevisions(listId, baseDays)
  const baseCount = baseDays.length // les jours au-delà sont des jours extra supprimables

  return days.map((day, i) => {
    const border = DAY_BORDER[day.jour] ?? 'border-l-primary'
    const emoji = DAY_EMOJIS[day.jour] ?? '📅'
    const borderFill = border.replace('border-l-', 'bg-')
    const isExtra = i >= baseCount
    const extraIndex = i - baseCount

    const sessions = day.sessions.map((s, sessionIdx) => {
      const style = SESSION_STYLES[s.type] ?? 'bg-slate-500/10 border-slate-500/20 text-slate-900'
      const isCompleted = isSessionCompleted(listId, i, sessionIdx)
      const completedClass = isCompleted ? 'session-completed' : ''
      const checkedAttr = isCompleted ? 'checked' : ''

      return `
      <div class="rev-session-item rounded-xl p-3 sm:p-4 transition-colors border ${style} hover:bg-opacity-20 flex flex-col gap-1.5 h-full shadow-sm relative ${completedClass}">
        <div class="session-checkbox-wrapper">
          <input type="checkbox" class="session-checkbox" data-list="${listId}" data-day="${i}" data-session="${sessionIdx}" ${checkedAttr} title="Marquer comme fait" />
        </div>
        <div class="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider opacity-60">
          ${SESSION_ICONS[s.type] ?? '⏰'} <span>${s.time}</span>
        </div>
        <div class="session-content text-sm font-medium leading-relaxed pr-6">${s.content}</div>
      </div>`
    }).join('')

    const deleteExtraBtn = isExtra ? `
      <button class="absolute top-3 left-3 btn btn-xs btn-error btn-ghost opacity-0 group-hover:opacity-100 transition-opacity delete-extra-day-btn z-10"
              data-list="${listId}" data-extra-index="${extraIndex}" title="Supprimer ce jour">
        🗑️
      </button>` : ''

    return `
      <div class="card bg-white shadow-[0_4px_24px_rgba(0,0,0,0.04)] ring-1 ring-base-content/5 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] hover:-translate-y-1 hover:ring-primary/20 transition-all duration-300 rounded-2xl relative group overflow-hidden"
           style="animation: fadeSlideIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${(startIndex + i) * 0.05}s both">

        <div class="absolute top-0 left-0 w-full h-1 ${borderFill} opacity-80 transition-opacity group-hover:opacity-100"></div>

        ${deleteExtraBtn}

        <button class="absolute top-3 right-3 btn btn-sm btn-ghost bg-base-100/50 hover:bg-base-200 opacity-0 group-hover:opacity-100 transition-opacity edit-revision-btn z-10 hidden sm:flex rounded-lg shadow-sm"
                data-list="${listId}" data-day="${i}"
                data-focus="${encodeURIComponent(day.focus)}"
                data-priority="${encodeURIComponent(day.priority)}"
                data-sessions="${encodeURIComponent(JSON.stringify(day.sessions))}">
          ✏️ Éditer
        </button>
        <button class="absolute top-2 right-2 btn btn-xs btn-ghost bg-base-100 edit-revision-btn z-10 sm:hidden"
                data-list="${listId}" data-day="${i}"
                data-focus="${encodeURIComponent(day.focus)}"
                data-priority="${encodeURIComponent(day.priority)}"
                data-sessions="${encodeURIComponent(JSON.stringify(day.sessions))}">
          ✏️
        </button>

        <div class="card-body p-4 sm:p-5">
          <div class="flex flex-col sm:flex-row sm:justify-between items-start sm:items-center gap-3 sm:gap-4 mb-4">
            <div class="flex items-center gap-3 min-w-0">
              <div class="w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center text-2xl bg-base-100 shadow-inner flex-shrink-0 border border-base-200">
                ${emoji}
              </div>
              <div class="min-w-0">
                <div class="flex items-center gap-2">
                  <span class="text-lg sm:text-xl font-bold tracking-tight text-gray-800">${day.jour}</span>
                  <span class="text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded-full bg-base-200 text-base-content/60 border border-base-300">${day.date}</span>
                  ${isExtra ? '<span class="badge badge-primary badge-xs">Nouveau</span>' : ''}
                </div>
                <div class="text-sm text-base-content/60 font-medium truncate max-w-[200px] sm:max-w-sm mt-0.5">
                  <span class="opacity-70">Focus:</span> ${day.focus}
                </div>
              </div>
            </div>
            <span class="px-3 py-1 rounded-full text-xs sm:text-sm font-semibold bg-warning/10 text-warning-content border border-warning/20 flex-shrink-0 shadow-sm">${day.priority}</span>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">${sessions}</div>
        </div>
      </div>`
  }).join('')
}

export function renderWeekTitle(text: string, colorClass: string, extraHtml: string = ''): string {
  return `
    <div class="relative group/week my-4">
      <div class="rounded-xl p-4 sm:p-5 text-center font-bold text-lg sm:text-xl text-white shadow-lg ${colorClass}">
        ${text}
      </div>
      ${extraHtml}
    </div>`
}
