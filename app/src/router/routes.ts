import type { Route } from '../types'

export const ROUTES: Route[] = [
  { id: 'dashboard',            label: 'Tableau de bord',    icon: '🏠', group: 'accueil' },
  { id: 'schedule-s1',         label: 'Révision S1',       icon: '📅', group: 'semestres' },
  { id: 'schedule-s2',         label: 'Emploi S2',         icon: '🗓️', group: 'semestres' },
  { id: 'revision-s2',         label: 'Révision S2',       icon: '📖', group: 'semestres' },
  { id: 'controle-continu',    label: 'Contrôle Continu',  icon: '✅', group: 'cc' },
  { id: 'revision-cc',         label: 'Révision CC',       icon: '📚', group: 'cc' },
  { id: 'revision-semaine-cc', label: 'Semaine CC',        icon: '⚡', group: 'cc' },
  { id: 'revision-sn',         label: 'Révision SN',       icon: '🎯', group: 'sn' },
  { id: 'techniques',          label: "Techniques d'étude", icon: '🧠', group: 'outils' },
  { id: 'simulateur',          label: 'Simulateur Moyenne', icon: '🧮', group: 'outils' },
  { id: 'pomodoro',            label: 'Timer Pomodoro',    icon: '🍅', group: 'outils' },
]
