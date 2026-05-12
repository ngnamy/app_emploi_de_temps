import type { Exam } from '../types'

export const EXAMS: Exam[] = [
  { jour:'Lundi',    date:'1er décembre 2025', heure:'15H00 - 17H00', ue:'INF 111', filiere:'INF', salles:'A1001, A1002, A502, A350, A250, R108, A111, R101, A1, A11', capacite:'1870' },
  { jour:'Mercredi', date:'3 décembre 2025',   heure:'07H30 - 09H30', ue:'PHY 161', filiere:'INF', salles:'A111', capacite:'100' },
  { jour:'Mercredi', date:'3 décembre 2025',   heure:'07H30 - 09H30', ue:'INF 151', filiere:'INF', salles:'A1, A11', capacite:'120' },
  { jour:'Jeudi',    date:'4 décembre 2025',   heure:'12H00 - 14H30', ue:'MAT 131', filiere:'INF', salles:'A1001, A502, A1002, A350, R101, R108, A111, A1, A11', capacite:'1970' },
  { jour:'Jeudi',    date:'4 décembre 2025',   heure:'12H30 - 14H30', ue:'INF 131', filiere:'INF', salles:'A1002, A250, A350, R101, R108, A1, A11', capacite:'770' },
]

const MONTHS: Record<string, number> = {
  janvier:0, février:1, mars:2, avril:3, mai:4, juin:5,
  juillet:6, août:7, septembre:8, octobre:9, novembre:10, décembre:11,
}

export function examCountdown(exam: Exam): { days: number; hours: number } | null {
  const dm = exam.date.match(/(\d+)(?:er)?\s+(\w+)\s+(\d{4})/)
  const tm = exam.heure.match(/(\d{2})H(\d{2})/)
  if (!dm || !tm) return null
  const d = new Date(+dm[3], MONTHS[dm[2].toLowerCase()], +dm[1], +tm[1], +tm[2])
  const diff = d.getTime() - Date.now()
  if (diff <= 0) return null
  return { days: Math.floor(diff / 86400000), hours: Math.floor((diff % 86400000) / 3600000) }
}
