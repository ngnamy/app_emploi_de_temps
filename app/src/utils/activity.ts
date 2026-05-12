export type ActivityClass = 'revision' | 'cours' | 'pause' | 'repas' | 'sommeil' | 'trajet' | 'libre'

export function getActivityClass(activity: string): ActivityClass {
  const a = activity.toLowerCase()
  if (a.includes('cours') || a.includes('cm :') || a.includes('td :')) return 'cours'
  if (a.includes('révision')) return 'revision'
  if (a.includes('pause')) return 'pause'
  if (a.includes('déjeuner') || a.includes('dîner') || a.includes('petit-déjeuner')) return 'repas'
  if (a.includes('sommeil')) return 'sommeil'
  if (a.includes('trajet')) return 'trajet'
  if (a.includes('libre') || a.includes('sport') || a.includes('loisirs') || a.includes('sociale') || a.includes('détente')) return 'libre'
  return 'revision'
}

export const ACTIVITY_STYLES: Record<ActivityClass | 'none', string> = {
  revision:  'bg-amber-100 text-amber-800 border border-amber-200',
  cours:     'bg-blue-100 text-blue-800 border border-blue-200',
  pause:     'bg-base-300/60 text-base-content/50 border border-base-content/10 italic',
  repas:     'bg-emerald-100 text-emerald-800 border border-emerald-200',
  sommeil:   'bg-indigo-100 text-indigo-800 border border-indigo-200',
  trajet:    'bg-yellow-100 text-yellow-800 border border-yellow-200',
  libre:     'bg-pink-100 text-pink-800 border border-pink-200',
  none:      'bg-transparent opacity-50 text-center',
}

export const ACTIVITY_EMOJI: Record<ActivityClass, string> = {
  revision: '📚', cours: '🎓', pause: '☕', repas: '🍽️',
  sommeil: '😴', trajet: '🚌', libre: '🎮',
}

export const DAY_EMOJIS: Record<string, string> = {
  Lundi: '☀️', Mardi: '🌟', Mercredi: '💚',
  Jeudi: '💖', Vendredi: '🎉', Samedi: '🏖️', Dimanche: '🌙',
}

export const SESSION_ICONS: Record<string, string> = {
  matin: '☀️', 'apres-midi': '🌤️', soir: '🌙',
  exam: '⚠️', revision: '📚',
}

export const DAY_BORDER: Record<string, string> = {
  Lundi:    'border-l-amber-400',
  Mardi:    'border-l-blue-400',
  Mercredi: 'border-l-emerald-400',
  Jeudi:    'border-l-pink-400',
  Vendredi: 'border-l-violet-400',
  Samedi:   'border-l-orange-400',
  Dimanche: 'border-l-red-400',
}
