import type { RevisionDay } from '../types'

export const WEEK_CC: RevisionDay[] = [
  { 
    jour: 'Lundi', date: '1er Déc.', focus: 'INF 111', priority: 'Examen de Lundi',
    sessions: [
      { type: 'exam', time: '15H00 - 17H00', content: 'Examen INF 111' },
      { type: 'revision', time: 'Soir', content: 'Révision INF 151 (CC mercredi)' }
    ]
  },
  { 
    jour: 'Mardi', date: '2 Déc.', focus: 'Préparation', priority: 'Révision intensive',
    sessions: [
      { type: 'revision', time: 'Matin & Aprem', content: 'Révision INF 151 et MAT 131' }
    ]
  },
  { 
    jour: 'Mercredi', date: '3 Déc.', focus: 'INF 151', priority: 'Examen de Mercredi',
    sessions: [
      { type: 'exam', time: '07H30 - 09H30', content: 'Examen INF 151' },
      { type: 'revision', time: '14H00 - 17H00', content: 'Révision MAT 131' }
    ]
  },
  { 
    jour: 'Jeudi', date: '4 Déc.', focus: 'MAT 131 / INF 131', priority: '⚠️ 2 Examens',
    sessions: [
      { type: 'revision', time: 'Avant 9H30', content: 'Révision finale MAT 131' },
      { type: 'exam', time: '10H00 - 12H00', content: 'Examen MAT 131' },
      { type: 'exam', time: '12H30 - 14H30', content: 'Examen INF 131' }
    ]
  }
]
