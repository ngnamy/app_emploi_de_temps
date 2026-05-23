import type { S2Row, S2Cell } from '../types'
import type { CustomEvent } from '../utils/customEvents'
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

const ROUTE_ID = 'schedule-s2'

type S2Slot   = { kind: 's2';     heure: string; row: S2Row }
type CustSlot = { kind: 'custom'; heure: string; cr: CustomRow }
type Slot = S2Slot | CustSlot

function isCustomEvent(item: S2Cell | CustomEvent): item is CustomEvent {
  return 'id' in item
}

function renderS2Cell(cells: S2Row['jours'][number], dayIndex: number, timeIndex: number): string {
  const customEvents = getEventsForSlot(ROUTE_ID, dayIndex, timeIndex)
  const allItems = [...(cells || []), ...customEvents]

  const firstCell = cells?.[0]
  const csvContent = firstCell ? encodeURIComponent(firstCell.label) : ''
  const csvDetail  = firstCell ? encodeURIComponent(firstCell.detail) : ''
  const csvType    = firstCell ? encodeURIComponent(firstCell.type) : ''

  if (allItems.length === 0) {
    return `<td class="opacity-20 text-center text-xs px-1 py-1 cursor-pointer hover:bg-base-200 transition-colors" data-day="${dayIndex}" data-time="${timeIndex}" data-schedule="${ROUTE_ID}" data-csv-content="" data-csv-type="">—</td>`
  }

  const items = allItems.map(c => `
    <div class="rounded px-1.5 py-1 mb-1 last:mb-0 text-xs ${TYPE_STYLES[c.type] ?? ''} relative group">
      <div class="font-semibold text-xs sm:text-sm">${TYPE_ICONS[c.type] ?? '📌'} ${c.label}</div>
      ${c.detail ? `<div class="opacity-70 text-[10px] sm:text-[11px]">${c.detail}</div>` : ''}
      ${isCustomEvent(c) ? `
        <button class="absolute top-0 right-0 p-1 bg-white/50 rounded-full opacity-0 group-hover:opacity-100 text-red-500 hover:bg-red-100 transition-all delete-event-btn" data-id="${c.id}">
          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
        </button>
      ` : ''}
    </div>`).join('')

  return `<td class="align-top px-1 py-1 min-w-[7rem] sm:min-w-[9rem] cursor-pointer hover:bg-base-200 transition-colors" data-day="${dayIndex}" data-time="${timeIndex}" data-schedule="${ROUTE_ID}" data-csv-content="${csvContent}" data-csv-detail="${csvDetail}" data-csv-type="${csvType}">${items}</td>`
}

function renderCustomCell(dayIndex: number, timeIndex: number): string {
  const customEvents = getEventsForSlot(ROUTE_ID, dayIndex, timeIndex)
  if (customEvents.length === 0) {
    return `<td class="opacity-20 text-center text-xs px-1 py-1 cursor-pointer hover:bg-base-200 transition-colors" data-day="${dayIndex}" data-time="${timeIndex}" data-schedule="${ROUTE_ID}" data-csv-content="" data-csv-type="">—</td>`
  }
  const items = customEvents.map(c => `
    <div class="rounded px-1.5 py-1 mb-1 last:mb-0 text-xs ${TYPE_STYLES[c.type] ?? ''} relative group">
      <div class="font-semibold text-xs">${TYPE_ICONS[c.type] ?? '📌'} ${c.label}</div>
      ${c.detail ? `<div class="opacity-70 text-[10px]">${c.detail}</div>` : ''}
      <button class="absolute top-0 right-0 p-1 bg-white/50 rounded-full opacity-0 group-hover:opacity-100 text-red-500 hover:bg-red-100 transition-all delete-event-btn" data-id="${c.id}">
        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
      </button>
    </div>`).join('')
  return `<td class="align-top px-1 py-1 min-w-[7rem] sm:min-w-[9rem] cursor-pointer hover:bg-base-200 transition-colors" data-day="${dayIndex}" data-time="${timeIndex}" data-schedule="${ROUTE_ID}" data-csv-content="" data-csv-type="">${items}</td>`
}

export function renderScheduleS2Table(rows: S2Row[], headers: string[]): string {
  const customRows = getCustomRows(ROUTE_ID)

  // Fusionner lignes S2 et lignes custom, trier par heure de début
  const allSlots: Slot[] = [
    ...rows.map(r  => ({ kind: 's2'     as const, heure: r.heure,  row: r })),
    ...customRows.map(cr => ({ kind: 'custom' as const, heure: cr.heure, cr })),
  ].sort((a, b) => heureToMinutes(a.heure) - heureToMinutes(b.heure))

  const thead = `<thead><tr class="sticky top-0 z-10">
    ${headers.map((h, i) => `<th class="${i === 0 ? 'w-20 sm:w-28' : 'min-w-[7rem] sm:min-w-[9rem]'} text-xs uppercase tracking-wider bg-base-200 text-base-content/70 text-center px-1 py-2">${h}</th>`).join('')}
  </tr></thead>`

  const tbody = allSlots.map((slot, timeIndex) => {
    if (slot.kind === 's2') {
      return `<tr>
        <td class="text-center text-xs font-semibold text-base-content/50 whitespace-nowrap px-1 py-2">${slot.row.heure}</td>
        ${slot.row.jours.map((cells, dayIndex) => renderS2Cell(cells, dayIndex, timeIndex)).join('')}
      </tr>`
    }
    // custom row
    const dayCells = Array.from({ length: headers.length - 1 }, (_, dayIndex) =>
      renderCustomCell(dayIndex, timeIndex)
    ).join('')
    return `<tr class="border-l-2 border-primary/50">
      <td class="text-center text-xs font-semibold text-primary whitespace-nowrap px-1 py-2 relative group">
        ${slot.cr.heure}
        <button class="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white rounded-full text-[10px] opacity-0 group-hover:opacity-100 transition-all delete-row-btn flex items-center justify-center" data-row-id="${slot.cr.id}">×</button>
      </td>
      ${dayCells}
    </tr>`
  }).join('')

  const legend = `
    <div class="flex flex-wrap gap-2 sm:gap-3 px-2 sm:px-4 py-3 border-t border-base-300 text-xs">
      ${Object.entries(TYPE_STYLES).map(([k, v]) => `
        <span class="flex items-center gap-1 px-2 py-1 rounded text-xs ${v}">
          ${TYPE_ICONS[k]} ${k.replace('-', ' ')}
        </span>`).join('')}
    </div>`

  return `<div class="overflow-x-auto w-full px-2 sm:px-4 py-4">
    <table class="table table-xs border-separate border-spacing-1">
      ${thead}
      <tbody>${tbody}</tbody>
    </table>
    ${legend}
    <button id="add-row-btn" data-schedule="${ROUTE_ID}"
      class="mt-3 flex items-center gap-2 px-4 py-2 rounded-lg border-2 border-dashed border-base-content/20 text-base-content/50 hover:border-primary hover:text-primary transition-all text-sm font-medium w-full justify-center">
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
      Ajouter un intervalle horaire
    </button>
  </div>`
}
