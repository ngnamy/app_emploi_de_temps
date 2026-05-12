import { getGrades, calculateUE } from '../utils/grades'

export function renderGradeSimulator(): string {
  const grades = getGrades()
  const s1 = grades.filter(g => g.semester === 'S1')
  const s2 = grades.filter(g => g.semester === 'S2')

  function renderTable(semester: 'S1' | 'S2', list: typeof grades) {
    let totalCredits = 0
    let totalPoints = 0

    const rows = list.map(g => {
      totalCredits += (g.credits || 0)
      const ueAvg = calculateUE(g)
      if (ueAvg !== null && g.credits) {
        totalPoints += ueAvg * g.credits
      }

      return `
      <tr class="hover:bg-gray-50 transition-colors border-b border-gray-100">
        <td class="px-2 py-2">
          <input type="text" class="px-2 py-1.5 border border-gray-300 rounded text-sm w-[110px] sm:w-[140px] focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white font-semibold ue-input" data-field="name" data-id="${g.id}" value="${g.name}" placeholder="Ex: INF 111" />
        </td>
        <td class="px-1 py-2 text-center">
          <input type="number" min="1" max="30" class="px-1 py-1.5 border border-gray-300 rounded text-sm w-12 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-center ue-input" data-field="credits" data-id="${g.id}" value="${g.credits}" />
        </td>
        <td class="px-1 py-2 text-center">
          <input type="number" min="0" max="20" step="0.5" class="px-1 py-1.5 border border-gray-300 rounded text-sm w-16 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-center ue-input" data-field="cc" data-id="${g.id}" value="${g.cc !== null ? g.cc : ''}" placeholder="/20" />
        </td>
        <td class="px-1 py-2 text-center">
          <input type="number" min="0" max="20" step="0.5" class="px-1 py-1.5 border border-gray-300 rounded text-sm w-16 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-center ue-input" data-field="tp" data-id="${g.id}" value="${g.tp !== null ? g.tp : ''}" placeholder="-" />
        </td>
        <td class="px-1 py-2 text-center">
          <input type="number" min="0" max="20" step="0.5" class="px-1 py-1.5 border border-gray-300 rounded text-sm w-16 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-center ue-input" data-field="sn" data-id="${g.id}" value="${g.sn !== null ? g.sn : ''}" placeholder="/20" />
        </td>
        <td class="px-2 py-2 text-center font-bold text-blue-700 bg-blue-50/30">
          ${ueAvg !== null ? ueAvg.toFixed(2) : '--'}
        </td>
        <td class="px-2 py-2 text-center">
          <button class="p-1.5 text-red-400 hover:bg-red-50 hover:text-red-600 rounded transition-colors ue-del-btn" data-id="${g.id}" title="Supprimer">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/></svg>
          </button>
        </td>
      </tr>`
    }).join('')

    const semAvg = totalCredits > 0 && list.some(g => calculateUE(g) !== null) 
      ? (totalPoints / totalCredits).toFixed(2) 
      : '--'

    return `
    <div class="card bg-white border border-gray-200 shadow-sm rounded-xl overflow-hidden mb-6">
      <div class="bg-gray-50 border-b border-gray-200 px-4 py-3 flex justify-between items-center h-14">
        <h3 class="font-bold text-gray-800 text-lg">Semestre ${semester.replace('S','')}</h3>
        <button class="px-3 py-1.5 bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-lg text-sm font-semibold transition-colors shadow-sm add-ue-btn flex items-center gap-1" data-sem="${semester}">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>
          Ajouter
        </button>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-left text-sm whitespace-nowrap">
          <thead class="bg-white text-gray-500 font-semibold border-b border-gray-200">
            <tr>
              <th class="px-2 py-3 pl-4">UE (Nom)</th>
              <th class="px-1 py-3 text-center w-16">Crédits</th>
              <th class="px-1 py-3 text-center w-20">CC <span class="text-[10px] font-normal opacity-70 block -mt-1">30% ou 20%</span></th>
              <th class="px-1 py-3 text-center w-20">TP <span class="text-[10px] font-normal opacity-70 block -mt-1">10% (opt)</span></th>
              <th class="px-1 py-3 text-center w-20">SN <span class="text-[10px] font-normal opacity-70 block -mt-1">70%</span></th>
              <th class="px-2 py-3 text-center bg-blue-50/20 w-24">Moyenne</th>
              <th class="px-2 py-3 w-12"></th>
            </tr>
          </thead>
          <tbody>
            ${rows || `<tr><td colspan="7" class="text-center py-6 text-gray-400 font-medium">Aucune matière. Cliquez sur "Ajouter".</td></tr>`}
          </tbody>
          <tfoot class="bg-blue-50 border-t border-blue-100">
            <tr>
              <td colspan="5" class="px-4 py-3 text-right font-bold text-blue-900 border-r border-blue-100/50">Moyenne du ${semester} :</td>
              <td class="px-2 py-3 text-center font-bold text-lg text-blue-700">${semAvg}</td>
              <td></td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>`
  }

  return `
  <div class="flex flex-col gap-4 p-2 sm:p-4 md:p-6 w-full max-w-[1000px] mx-auto">
    <div class="bg-blue-50 border-l-4 border-blue-500 text-blue-800 p-4 rounded-lg mb-2 shadow-sm">
      <h3 class="font-bold mb-1 text-sm sm:text-base">ℹ️ Moteur de calcul (Uy1 INFO)</h3>
      <p class="text-xs sm:text-sm opacity-90 leading-relaxed">Entrez vos notes sur 20. Si la cellule <strong>TP</strong> est remplie, la formule <code>20% CC + 10% TP + 70% SN</code> s'applique.<br/>Si elle est laissée vide, la formule classique <code>30% CC + 70% SN</code> est utilisée.<br/>La sauvegarde est automatique en quittant un champ.</p>
    </div>
    
    ${renderTable('S1', s1)}
    ${renderTable('S2', s2)}
  </div>
  `
}
