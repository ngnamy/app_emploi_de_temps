

export function renderTipsBlock(): string {
  const tips = [
    ['⏰', 'Gestion du temps', 'Réviser entre les examens'],
    ['🎯', 'Priorisation', "Focus lendemain"],
    ['💪', 'Énergie', "Bien dormir"],
    ['📝', 'Matériel', 'Préparer la veille'],
  ]
  return `<div class="card bg-white border border-[#c3c4c7] shadow-sm mt-4 rounded-lg">
    <div class="card-body p-4 sm:p-5">
      <h3 class="card-title text-base sm:text-lg mb-4 text-[#1d2327]">💡 Conseils semaine d'examen</h3>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3">
        ${tips.map(([icon, title, desc]) => `
          <div class="bg-[#f0f0f1] border border-[#c3c4c7] rounded-lg p-3 sm:p-4 text-center">
            <div class="text-2xl sm:text-3xl mb-2">${icon}</div>
            <div class="font-bold text-xs sm:text-[13px] mb-1 text-[#1d2327]">${title}</div>
            <div class="text-[10px] sm:text-[11px] text-[#3c434a]">${desc}</div>
          </div>`).join('')}
      </div>
    </div>
  </div>`
}
