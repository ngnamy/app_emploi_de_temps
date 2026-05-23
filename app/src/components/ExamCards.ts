import type { Exam } from '../types'
import { examCountdown } from '../data/exams'

const DAY_ACCENT: Record<string, string> = {
  Lundi: 'border-l-amber-400', Mercredi: 'border-l-emerald-400', Jeudi: 'border-l-pink-400',
}

export function renderExamCards(exams: Exam[]): string {
  return exams.map((exam, i) => {
    const cd = examCountdown(exam)
    const accent = DAY_ACCENT[exam.jour] ?? 'border-l-primary'
    return `
      <div class="bg-white border border-l-4 ${accent} rounded-lg shadow-sm flex flex-col"
           style="animation: fadeSlideIn 0.4s ease ${i * 0.08}s both; border-color: var(--border);">
        <div class="p-4 sm:p-5">
          <div class="flex flex-col sm:flex-row justify-between items-start gap-3 mb-3">
            <div class="flex-1 min-w-0">
              <div class="badge badge-primary mb-2">${exam.jour}</div>
              <div class="text-base sm:text-lg font-bold">📅 ${exam.date}</div>
              <div class="text-primary font-semibold text-sm mt-1">⏰ ${exam.heure}</div>
            </div>
            <div class="badge badge-warning text-sm sm:text-lg font-bold px-3 py-2 sm:px-4 sm:py-4 flex-shrink-0">${exam.ue}</div>
          </div>
          <div class="divider my-2"></div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 text-xs sm:text-sm">
            <div class="bg-gray-50 border border-gray-200 rounded-md p-3">
              <div class="text-[10px] sm:text-[11px] uppercase tracking-wider text-gray-500 mb-1">🎓 Filière</div>
              <div class="font-semibold text-sm">${exam.filiere}</div>
            </div>
            <div class="bg-gray-50 border border-gray-200 rounded-md p-3">
              <div class="text-[10px] sm:text-[11px] uppercase tracking-wider text-gray-500 mb-1">🏫 Salle(s)</div>
              <div class="font-semibold text-xs leading-relaxed">${exam.salles}</div>
            </div>
            <div class="bg-gray-50 border border-gray-200 rounded-md p-3">
              <div class="text-[10px] sm:text-[11px] uppercase tracking-wider text-gray-500 mb-1">👥 Capacité</div>
              <div class="badge badge-success badge-sm">${exam.capacite} places</div>
            </div>
          </div>
          ${cd ? `<div class="mt-3 text-center badge badge-warning badge-outline w-full py-2 sm:py-3 text-xs sm:text-sm">⏳ Dans ${cd.days} jour(s) et ${cd.hours} heure(s)</div>` : ''}
        </div>
      </div>`
  }).join('')
}
