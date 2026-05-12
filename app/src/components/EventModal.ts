export function renderEventModal(): string {
  return `
<dialog id="event_modal" class="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 m-0 p-6 rounded-xl shadow-2xl bg-white w-[92%] max-w-sm border-0 outline-none backdrop:bg-black/40 backdrop:backdrop-blur-sm z-[9999]">
  <div class="flex flex-col gap-4">
    <div class="flex items-center justify-between">
      <h3 id="modal-title" class="font-bold text-xl text-gray-800">Ajouter un évènement</h3>
      <button type="button" onclick="document.getElementById('event_modal').close()" class="text-gray-400 hover:text-gray-600 transition-colors">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
      </button>
    </div>

    <!-- Info cellule existante -->
    <div id="cell-info" class="hidden rounded-lg bg-gray-50 border border-gray-200 px-3 py-2 text-sm text-gray-600">
      <span class="font-semibold text-gray-700">Contenu actuel :</span>
      <span id="cell-info-text" class="ml-1"></span>
    </div>

    <form id="event-form" class="flex flex-col gap-4">
      <input type="hidden" id="event-day" />
      <input type="hidden" id="event-time" />
      <input type="hidden" id="event-schedule" />
      <input type="hidden" id="event-id" />

      <div class="flex flex-col gap-1.5">
        <label class="text-sm font-medium text-gray-700">Titre <span class="text-red-500">*</span></label>
        <input type="text" id="event-label"
          placeholder="ex: Projet Perso"
          class="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full bg-white text-gray-900"
          required />
      </div>

      <div class="flex flex-col gap-1.5">
        <label class="text-sm font-medium text-gray-700">Détail <span class="text-gray-400 font-normal">(lieu, salle…)</span></label>
        <input type="text" id="event-detail"
          placeholder="ex: Bibliothèque, Salle R10…"
          class="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full bg-white text-gray-900" />
      </div>

      <div class="flex flex-col gap-1.5">
        <label class="text-sm font-medium text-gray-700">Type</label>
        <select id="event-type" class="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full bg-white text-gray-900">
          <option value="cours-magistral">🎓 Cours Magistral (Bleu)</option>
          <option value="td-cell">📝 TD / TDS (Vert)</option>
          <option value="optionnel">⭐ Optionnel (Jaune)</option>
          <option value="virtuel">💻 Virtuel (Violet)</option>
          <option value="ppe">🎯 Spécial / PPE (Rose)</option>
        </select>
      </div>

      <div class="flex justify-end gap-3 mt-2 pt-4 border-t border-gray-100">
        <button type="button"
          class="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium transition-colors"
          onclick="document.getElementById('event_modal').close()">
          Annuler
        </button>
        <button type="submit"
          class="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors shadow-sm">
          Enregistrer
        </button>
      </div>
    </form>
  </div>
</dialog>

<!-- Modal ajout intervalle horaire -->
<dialog id="row_modal" class="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 m-0 p-6 rounded-xl shadow-2xl bg-white w-[92%] max-w-sm border-0 outline-none backdrop:bg-black/40 backdrop:backdrop-blur-sm z-[9999]">
  <div class="flex flex-col gap-4">
    <div class="flex items-center justify-between">
      <h3 class="font-bold text-xl text-gray-800">Nouvel intervalle horaire</h3>
      <button type="button" onclick="document.getElementById('row_modal').close()" class="text-gray-400 hover:text-gray-600 transition-colors">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
      </button>
    </div>

    <form id="row-form" class="flex flex-col gap-4">
      <input type="hidden" id="row-schedule" />

      <div class="flex gap-3">
        <div class="flex flex-col gap-1.5 flex-1">
          <label class="text-sm font-medium text-gray-700">Début <span class="text-red-500">*</span></label>
          <input type="time" id="row-start"
            class="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full bg-white text-gray-900"
            required />
        </div>
        <div class="flex flex-col gap-1.5 flex-1">
          <label class="text-sm font-medium text-gray-700">Fin <span class="text-red-500">*</span></label>
          <input type="time" id="row-end"
            class="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full bg-white text-gray-900"
            required />
        </div>
      </div>

      <p class="text-xs text-gray-400">L'intervalle sera ajouté en bas du tableau. Clique ensuite sur les cases pour y ajouter des activités.</p>

      <div class="flex justify-end gap-3 pt-4 border-t border-gray-100">
        <button type="button"
          class="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium transition-colors"
          onclick="document.getElementById('row_modal').close()">
          Annuler
        </button>
        <button type="submit"
          class="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors shadow-sm">
          Ajouter
        </button>
      </div>
    </form>
  </div>
</dialog>
`
}
