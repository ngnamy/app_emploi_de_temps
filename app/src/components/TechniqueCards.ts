import type { Technique } from '../types'

const COLORS = [
  'from-blue-900/40 to-violet-900/40 border-blue-700/30',
  'from-emerald-900/40 to-teal-900/40 border-emerald-700/30',
  'from-amber-900/40 to-orange-900/40 border-amber-700/30',
  'from-pink-900/40 to-rose-900/40 border-pink-700/30',
]

export function renderTechniqueCards(techniques: Technique[]): string {
  return techniques.map((t, i) => `
    <div class="card bg-gradient-to-br ${COLORS[i % COLORS.length]} border shadow-lg hover:-translate-y-1 transition-transform duration-200 rounded-lg"
         style="animation: fadeSlideIn 0.4s ease ${i * 0.1}s both">
      <div class="card-body p-4 sm:p-6">
        <div class="flex items-center gap-3 sm:gap-4 mb-4">
          <div class="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-primary flex items-center justify-center text-primary-content font-bold text-lg sm:text-xl flex-shrink-0">
            ${t.numero}
          </div>
          <h3 class="card-title text-lg sm:text-xl line-clamp-2">${t.nom}</h3>
        </div>
        <div class="bg-orange-50 border-l-4 border-orange-400 rounded-lg p-3 sm:p-4 mb-3">
          <div class="text-xs font-bold uppercase tracking-wider text-orange-400 mb-2">💡 Principe</div>
          <p class="text-xs sm:text-sm leading-relaxed">${t.principe}</p>
        </div>
        <div class="bg-blue-50 border-l-4 border-blue-400 rounded-lg p-3 sm:p-4">
          <div class="text-xs font-bold uppercase tracking-wider text-blue-400 mb-2">🎯 Application Clé</div>
          <p class="text-xs sm:text-sm leading-relaxed">${t.application}</p>
        </div>
      </div>
    </div>`).join('')
}
