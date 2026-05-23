// ─── Routes ───────────────────────────────────────────────────────────────────
export type RouteId =
  | 'dashboard'
  | 'schedule-s1'
  | 'schedule-s2'
  | 'revision-s2'
  | 'controle-continu'
  | 'revision-cc'
  | 'revision-semaine-cc'
  | 'revision-sn'
  | 'techniques'
  | 'simulateur'
  | 'pomodoro'

export interface Route {
  id: RouteId
  label: string
  icon: string
  group: 'accueil' | 'semestres' | 'cc' | 'sn' | 'outils'
}

// ─── Schedule ─────────────────────────────────────────────────────────────────
export type ActivityType = 'cours' | 'revision' | 'pause' | 'repas' | 'sommeil' | 'trajet' | 'libre' | 'td' | 'cm' | 'optionnel' | 'virtuel' | 'ppe'

export interface ScheduleRow {
  heure: string
  jours: string[]
}

export interface S2Cell {
  label: string
  detail: string
  type: 'cours-magistral' | 'td-cell' | 'optionnel' | 'virtuel' | 'ppe'
}

export interface S2Row {
  heure: string
  jours: (S2Cell[] | null)[]
}

// ─── Exams ────────────────────────────────────────────────────────────────────
export interface Exam {
  jour: string
  date: string
  heure: string
  ue: string
  filiere: string
  salles: string
  capacite: string
}

// ─── Revision ─────────────────────────────────────────────────────────────────
export interface RevisionSession {
  type: string
  time: string
  content: string
}

export interface RevisionDay {
  jour: string
  date: string
  focus: string
  priority: string
  sessions: RevisionSession[]
}

// ─── Techniques ───────────────────────────────────────────────────────────────
export interface Technique {
  numero: number
  nom: string
  principe: string
  application: string
}
