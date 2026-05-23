

export function renderTipsBlock(): string {
  const tips = [
    ['⏰', 'Gestion du temps', 'Réviser entre les examens'],
    ['🎯', 'Priorisation', "Focus lendemain"],
    ['💪', 'Énergie', "Bien dormir"],
    ['📝', 'Matériel', 'Préparer la veille'],
  ]
  return `<div class="card bg-white border shadow-sm mt-4 rounded-lg" style="border-color:var(--border)">
    <div class="card-body p-4 sm:p-5">
      <h3 class="card-title text-base sm:text-lg mb-4" style="color:var(--text-dark)">💡 Conseils semaine d'examen</h3>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3">
        ${tips.map(([icon, title, desc]) => `
          <div class="rounded-lg p-3 sm:p-4 text-center" style="background:var(--bg-white); border:1px solid var(--border)">
            <div class="text-2xl sm:text-3xl mb-2">${icon}</div>
            <div class="font-bold text-xs sm:text-[13px] mb-1" style="color:var(--text-dark)">${title}</div>
            <div class="text-[10px] sm:text-[11px]" style="color:var(--text-muted)">${desc}</div>
          </div>`).join('')}
      </div>
    </div>
  </div>`
}
