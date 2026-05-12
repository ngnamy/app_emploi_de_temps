import { parseCSV } from '../utils/csv'
import { getActivityClass, ACTIVITY_STYLES, ACTIVITY_EMOJI } from '../utils/activity'
import { getEventsForSlot } from '../utils/customEvents'
import { getCustomRows, type CustomRow } from '../utils/customRows'
import { heureToMinutes } from '../utils/timeSort'

const TYPE_STYLES: Record<string, string> = {
  'cours-magistral': 'bg-blue-100 text-blue-800 border border-blue-200',
  'td-cell':         'bg-emerald-100 text-emerald-800 border border-emerald-200',
  'optionnel':       'bg-amber-100 text-amber-800 border border-amber-200',
  'virtuel':         'bg-violet-100 text-violet-800 border border-violet-200',
  'ppe':             'bg-pink-100 text-pink-800 border border-pink-200',
}
const TYPE_ICONS: Record<string, string> = {
  'cours-magistral': '🎓', 'td-cell': '📝', 'optionnel': '⭐', 'virtuel': '💻', 'ppe': '🎯',
}

// ─── Types internes ───────────────────────────────────────────────────────────
type CsvSlot  = { kind: 'csv';    heure: string; cols: string[] }
type CustomSlot = { kind: 'custom'; heure: string; row: CustomRow }
type Slot = CsvSlot | CustomSlot

export function renderScheduleTable(csvRaw: string, headers: string[], routeId: string): string {
  const { rows } = parseCSV(csvRaw, ',')
  const customRows = getCustomRows(routeId)

  // Fusionner lignes CSV et lignes custom dans un tableau unifié
  const csvSlots: Slot[]    = rows.map(cols => ({ kind: 'csv',    heure: cols[0] ?? '', cols }))
  const customSlots: Slot[] = customRows.map(cr => ({ kind: 'custom', heure: cr.heure, row: cr }))

  // Trier par heure de début
  const allSlots: Slot[] = [...csvSlots, ...customSlots]
    .sort((a, b) => heureToMinutes(a.heure) - heureToMinutes(b.heure))

  const now = new Date()
  const currentMin = now.getHours() * 60 + now.getMinutes()

  const thead = `<thead><tr class="sticky top-0 z-10">
    ${headers.map((h, i) => `<th class="${i === 0 ? 'w-24 sm:w-28 min-w-[6rem]' : 'min-w-[8rem] sm:min-w-[9rem]'} text-xs uppercase tracking-wider bg-base-200 text-base-content/70 whitespace-pre-line text-center px-1 sm:px-2 py-2">${h}</th>`).join('')}
  </tr></thead>`

  const tbody = allSlots.map((slot, timeIndex) => {
    if (slot.kind === 'csv') {
      return renderCsvRow(slot.cols, timeIndex, routeId, currentMin)
    } else {
      return renderCustomRow(slot.row, timeIndex, routeId, headers.length - 1)
    }
  }).join('')

  return `<div class="overflow-x-auto w-full px-2 sm:px-4 py-4">
    <table class="table table-xs border-separate border-spacing-1">
      ${thead}
      <tbody>${tbody}</tbody>
    </table>
    <button id="add-row-btn" data-schedule="${routeId}"
      class="mt-3 flex items-center gap-2 px-4 py-2 rounded-lg border-2 border-dashed border-base-content/20 text-base-content/50 hover:border-primary hover:text-primary transition-all text-sm font-medium w-full justify-center">
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
      Ajouter un intervalle horaire
    </button>
  </div>`
}

// ─── Rendu ligne CSV ──────────────────────────────────────────────────────────
function renderCsvRow(cols: string[], timeIndex: number, routeId: string, currentMin: number): string {
  const timeText = cols[0] ?? ''
  const match = timeText.match(/(\d{2})h(\d{2})\s*-\s*(\d{2})h(\d{2})/i)
  const isCurrent = match
    ? currentMin >= +match[1] * 60 + +match[2] && currentMin < +match[3] * 60 + +match[4]
    : false

  const cells = cols.map((cell, i) => {
    if (i === 0) {
      return `<td class="text-center text-xs font-semibold text-base-content/50 whitespace-nowrap px-1 sm:px-2 py-2 ${isCurrent ? 'text-orange-400' : ''}">${cell}${isCurrent ? ' 🔴' : ''}</td>`
    }
    const dayIndex = i - 1
    const customEvents = getEventsForSlot(routeId, dayIndex, timeIndex)
    let itemsHTML = ''

    const csvActivityClass = cell.trim() ? getActivityClass(cell) : ''
    if (cell.trim()) {
      const cls = getActivityClass(cell)
      const style = ACTIVITY_STYLES[cls] ?? 'bg-base-200 text-base-content'
      const emoji = ACTIVITY_EMOJI[cls] ?? '📝'
      itemsHTML += `<div class="rounded px-1.5 py-2 mb-1 text-xs ${style}"><span class="block text-center font-medium">${emoji}<br/>${cell}</span></div>`
    }

    itemsHTML += customEvents.map(c => `
      <div class="rounded px-1.5 py-1 mb-1 last:mb-0 text-xs ${TYPE_STYLES[c.type] ?? ''} relative group">
        <div class="font-semibold text-xs sm:text-sm text-left">${TYPE_ICONS[c.type] ?? '📌'} ${c.label}</div>
        ${c.detail ? `<div class="opacity-70 text-[10px] sm:text-[11px] text-left">${c.detail}</div>` : ''}
        <button class="absolute top-0 right-0 p-1 bg-white/50 rounded-full opacity-0 group-hover:opacity-100 text-red-500 hover:bg-red-100 transition-all delete-event-btn" data-id="${c.id}">
          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
        </button>
      </div>`).join('')

    const isEmpty = !cell.trim() && customEvents.length === 0
    const csvEncoded = encodeURIComponent(cell.trim())
    const csvTypeEncoded = encodeURIComponent(csvActivityClass)

    if (isEmpty) {
      return `<td class="align-top opacity-20 text-center text-xs px-1 sm:px-2 py-2 min-w-[8rem] cursor-pointer hover:bg-base-200 transition-colors" data-day="${dayIndex}" data-time="${timeIndex}" data-schedule="${routeId}" data-csv-content="" data-csv-type="">—</td>`
    }
    return `<td class="align-top px-1 sm:px-2 py-2 text-xs min-w-[8rem] cursor-pointer hover:bg-base-200 transition-colors" data-day="${dayIndex}" data-time="${timeIndex}" data-schedule="${routeId}" data-csv-content="${csvEncoded}" data-csv-type="${csvTypeEncoded}">${itemsHTML}</td>`
  })

  return `<tr class="transition-all ${isCurrent ? 'ring-2 ring-orange-400 ring-inset' : ''}">${cells.join('')}</tr>`
}

// ─── Rendu ligne custom ───────────────────────────────────────────────────────
function renderCustomRow(cr: CustomRow, timeIndex: number, routeId: string, dayCount: number): string {
  const dayCells = Array.from({ length: dayCount }, (_, dayIndex) => {
    const customEvents = getEventsForSlot(routeId, dayIndex, timeIndex)
    if (customEvents.length === 0) {
      return `<td class="align-top opacity-20 text-center text-xs px-1 sm:px-2 py-2 min-w-[8rem] cursor-pointer hover:bg-base-200 transition-colors" data-day="${dayIndex}" data-time="${timeIndex}" data-schedule="${routeId}" data-csv-content="" data-csv-type="">—</td>`
    }
    const items = customEvents.map(c => `
      <div class="rounded px-1.5 py-1 mb-1 last:mb-0 text-xs ${TYPE_STYLES[c.type] ?? ''} relative group">
        <div class="font-semibold text-xs text-left">${TYPE_ICONS[c.type] ?? '📌'} ${c.label}</div>
        ${c.detail ? `<div class="opacity-70 text-[10px] text-left">${c.detail}</div>` : ''}
        <button class="absolute top-0 right-0 p-1 bg-white/50 rounded-full opacity-0 group-hover:opacity-100 text-red-500 hover:bg-red-100 transition-all delete-event-btn" data-id="${c.id}">
          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
        </button>
      </div>`).join('')
    return `<td class="align-top px-1 sm:px-2 py-2 text-xs min-w-[8rem] cursor-pointer hover:bg-base-200 transition-colors" data-day="${dayIndex}" data-time="${timeIndex}" data-schedule="${routeId}" data-csv-content="" data-csv-type="">${items}</td>`
  }).join('')

  return `<tr class="transition-all border-l-2 border-primary/50">
    <td class="text-center text-xs font-semibold text-primary whitespace-nowrap px-1 sm:px-2 py-2 relative group">
      ${cr.heure}
      <button class="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white rounded-full text-[10px] opacity-0 group-hover:opacity-100 transition-all delete-row-btn flex items-center justify-center" data-row-id="${cr.id}">×</button>
    </td>
    ${dayCells}
  </tr>`
}
