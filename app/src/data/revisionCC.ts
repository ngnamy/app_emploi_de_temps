import type { RevisionDay } from '../types'

export const REVISION_CC: RevisionDay[] = [
  { jour:'Lundi',    date:'24 Nov.', focus:'INF 111 (CC le 1er Déc.)', priority:'INF 111 (CC le 1er Déc.)',
    sessions:[{ type:'matin', time:'8H00 - 12H00', content:'INF 111 (Théorie & Rappels)' }, { type:'apres-midi', time:'14H00 - 17H00', content:'MAT 131 (Concepts clés et Formules)' }, { type:'soir', time:'19H00 - 21H00', content:'Pause/Révision libre' }] },
  { jour:'Mardi',    date:'25 Nov.', focus:'INF 111', priority:'INF 111',
    sessions:[{ type:'matin', time:'8H00 - 12H00', content:'INF 151 (Exercices/TD)' }, { type:'apres-midi', time:'14H00 - 17H00', content:'INF 131 (Théorie de base et Applications)' }, { type:'soir', time:'19H00 - 21H00', content:'INF 111 (Sujets type CC)' }] },
  { jour:'Mercredi', date:'26 Nov.', focus:'INF 111', priority:'INF 111',
    sessions:[{ type:'matin', time:'8H00 - 12H00', content:'INF 111 (Sujets de pratique)' }, { type:'apres-midi', time:'14H00 - 17H00', content:'MAT 131 (Réalisation de TD non corrigés)' }, { type:'soir', time:'19H00 - 21H00', content:'INF 151 (Rappels rapides des définitions)' }] },
  { jour:'Jeudi',    date:'27 Nov.', focus:'MAT 131', priority:'MAT 131',
    sessions:[{ type:'matin', time:'8H00 - 12H00', content:'INF 131 (Approfondissement des notions)' }, { type:'apres-midi', time:'14H00 - 17H00', content:'INF 111 (Révision des zones faibles)' }, { type:'soir', time:'19H00 - 21H00', content:'MAT 131 (Rappels de théorèmes et méthodes)' }] },
  { jour:'Vendredi', date:'28 Nov.', focus:'MAT 131', priority:'MAT 131',
    sessions:[{ type:'matin', time:'8H00 - 12H00', content:'INF 151 (Révision générale)' }, { type:'apres-midi', time:'14H00 - 17H00', content:'MAT 131 (Révision générale/Formules)' }, { type:'soir', time:'19H00 - 21H00', content:'Préparation et organisation (matériel)' }] },
  { jour:'Samedi',   date:'29 Nov.', focus:'INF 111', priority:'INF 111',
    sessions:[{ type:'matin', time:'8H00 - 12H00', content:'Simuler INF 111 (Examen blanc de 2h)' }, { type:'apres-midi', time:'14H00 - 17H00', content:'Correction et identification des erreurs' }, { type:'soir', time:'19H00 - 21H00', content:'INF 131 (Rappels)' }] },
  { jour:'Dimanche', date:'30 Nov.', focus:'INF 111', priority:'INF 111',
    sessions:[{ type:'matin', time:'8H00 - 12H00', content:'Repos & Révision ULTRA-RAPIDE' }, { type:'apres-midi', time:'14H00 - 17H00', content:'Repos & Révision ULTRA-RAPIDE' }, { type:'soir', time:'19H00 - 21H00', content:'Dernière relecture INF 111' }] },
]

export const REVISION_CC_S2: RevisionDay[] = [
  { jour: 'Lundi', date: '--/--', focus: 'À définir', priority: 'À définir',
    sessions: [
      { type: 'matin', time: '8H00 - 12H00', content: '...' },
      { type: 'apres-midi', time: '14H00 - 17H00', content: '...' },
      { type: 'soir', time: '19H00 - 21H00', content: '...' }
    ] },
  { jour: 'Mardi', date: '--/--', focus: 'À définir', priority: 'À définir',
    sessions: [
      { type: 'matin', time: '8H00 - 12H00', content: '...' },
      { type: 'apres-midi', time: '14H00 - 17H00', content: '...' },
      { type: 'soir', time: '19H00 - 21H00', content: '...' }
    ] },
  { jour: 'Mercredi', date: '--/--', focus: 'À définir', priority: 'À définir',
    sessions: [
      { type: 'matin', time: '8H00 - 12H00', content: '...' },
      { type: 'apres-midi', time: '14H00 - 17H00', content: '...' },
      { type: 'soir', time: '19H00 - 21H00', content: '...' }
    ] },
  { jour: 'Jeudi', date: '--/--', focus: 'À définir', priority: 'À définir',
    sessions: [
      { type: 'matin', time: '8H00 - 12H00', content: '...' },
      { type: 'apres-midi', time: '14H00 - 17H00', content: '...' },
      { type: 'soir', time: '19H00 - 21H00', content: '...' }
    ] },
  { jour: 'Vendredi', date: '--/--', focus: 'À définir', priority: 'À définir',
    sessions: [
      { type: 'matin', time: '8H00 - 12H00', content: '...' },
      { type: 'apres-midi', time: '14H00 - 17H00', content: '...' },
      { type: 'soir', time: '19H00 - 21H00', content: '...' }
    ] },
  { jour: 'Samedi', date: '--/--', focus: 'À définir', priority: 'À définir',
    sessions: [
      { type: 'matin', time: '8H00 - 12H00', content: '...' },
      { type: 'apres-midi', time: '14H00 - 17H00', content: '...' },
      { type: 'soir', time: '19H00 - 21H00', content: '...' }
    ] },
  { jour: 'Dimanche', date: '--/--', focus: 'À définir', priority: 'À définir',
    sessions: [
      { type: 'matin', time: '8H00 - 12H00', content: '...' },
      { type: 'apres-midi', time: '14H00 - 17H00', content: '...' },
      { type: 'soir', time: '19H00 - 21H00', content: '...' }
    ] },
]
