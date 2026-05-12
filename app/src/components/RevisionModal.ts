export function renderRevisionModal(): string {
  return `
<dialog id="revision_modal" class="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 m-0 p-6 rounded-xl shadow-2xl bg-white w-[92%] max-w-[420px] border-0 outline-none backdrop:bg-black/40 backdrop:backdrop-blur-sm z-[9999] max-h-[90vh] overflow-y-auto">
  <div class="flex flex-col gap-4">
    <div class="flex items-center justify-between">
      <h3 class="font-bold text-xl text-gray-800" id="rev-modal-title">Modifier la journée</h3>
      <button type="button" onclick="document.getElementById('revision_modal').close()" class="text-gray-400 hover:text-gray-600 transition-colors">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
      </button>
    </div>

    <form id="revision-form" class="flex flex-col gap-3">
      <input type="hidden" id="rev-list" />
      <input type="hidden" id="rev-day" />
      <!-- "new" = création d'un jour extra, "edit" = édition d'un jour existant -->
      <input type="hidden" id="rev-mode" value="edit" />

      <!-- Champs visibles uniquement en mode création -->
      <div id="rev-new-fields" class="hidden flex flex-col gap-3">
        <div class="flex gap-3">
          <div class="flex flex-col gap-1.5 flex-1">
            <label class="text-sm font-medium text-gray-700">Jour <span class="text-red-500">*</span></label>
            <select id="rev-jour" class="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-gray-900 text-sm">
              <option value="Lundi">☀️ Lundi</option>
              <option value="Mardi">🌟 Mardi</option>
              <option value="Mercredi">💚 Mercredi</option>
              <option value="Jeudi">💖 Jeudi</option>
              <option value="Vendredi">🎉 Vendredi</option>
              <option value="Samedi">🏖️ Samedi</option>
              <option value="Dimanche">🌙 Dimanche</option>
            </select>
          </div>
          <div class="flex flex-col gap-1.5 flex-1">
            <label class="text-sm font-medium text-gray-700">Date</label>
            <input type="text" id="rev-date" class="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-gray-900 text-sm" placeholder="ex: 15 Mars" />
          </div>
        </div>
      </div>

      <div class="flex flex-col gap-1.5">
        <label class="text-sm font-medium text-gray-700">Focus <span class="text-gray-400 font-normal">(Matière / Objectif)</span></label>
        <input type="text" id="rev-focus" class="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full bg-white text-gray-900" placeholder="Ex: INF 111 — Révision intensive" />
      </div>

      <div class="flex flex-col gap-1.5">
        <label class="text-sm font-medium text-gray-700">Priorité / Statut</label>
        <input type="text" id="rev-priority" class="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full bg-white text-gray-900" placeholder="Ex: 🔥 URGENT — Examen dans 3 jours" />
      </div>

      <div class="relative flex items-center py-1 uppercase mt-1">
        <div class="flex-grow border-t border-gray-200"></div>
        <span class="flex-shrink-0 mx-4 text-gray-400 text-xs font-bold tracking-wider">Sessions</span>
        <div class="flex-grow border-t border-gray-200"></div>
      </div>

      <div class="flex flex-col gap-3" id="rev-sessions-container"></div>

      <button type="button" id="btn-add-rev-session"
        class="w-full py-2 border border-dashed border-gray-300 rounded-lg text-sm font-medium text-blue-600 hover:bg-blue-50 hover:border-blue-300 transition-colors flex items-center justify-center gap-2">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>
        Ajouter une tranche horaire
      </button>

      <div class="flex justify-end gap-3 mt-2 pt-4 border-t border-gray-100">
        <button type="button" class="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium transition-colors"
          onclick="document.getElementById('revision_modal').close()">Annuler</button>
        <button type="submit" id="rev-submit-btn"
          class="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors shadow-sm">
          Enregistrer
        </button>
      </div>
    </form>
  </div>
</dialog>`
}

/** Génère le HTML d'une session dans le modal */
export function sessionItemHTML(s: { type?: string; time?: string; content?: string } = {}): string {
  return `
    <div class="rev-session-item flex flex-col gap-2 p-3 bg-gray-50 border border-gray-200 rounded-lg relative group">
      <input type="hidden" class="rev-session-type" value="${s.type ?? 'custom'}" />
      <button type="button" class="absolute top-1 right-1 p-1 text-red-400 hover:bg-red-100 hover:text-red-700 bg-white rounded-md opacity-0 group-hover:opacity-100 transition-opacity remove-rev-session-btn" title="Supprimer">
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
      </button>
      <div class="flex items-center gap-2">
        <label class="text-xs font-bold text-gray-500 w-16">Heure</label>
        <input type="text" class="rev-session-time flex-grow px-2 py-1.5 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white text-gray-900"
          value="${(s.time ?? '').replace(/"/g, '&quot;')}" placeholder="ex: 8H00 - 12H00" />
      </div>
      <div class="flex items-start gap-2">
        <label class="text-xs font-bold text-gray-500 w-16 mt-1.5">Contenu</label>
        <input type="text" class="rev-session-content flex-grow px-2 py-1.5 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white text-gray-900"
          value="${(s.content ?? '').replace(/"/g, '&quot;')}" placeholder="Cours, Exercices..." />
      </div>
    </div>`
}
