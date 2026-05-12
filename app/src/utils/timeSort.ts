/**
 * Convertit une chaîne heure en minutes depuis minuit.
 * Accepte : "03h00", "03h00 - 05h00", "03:00", "03:00 - 05:00"
 * Retourne l'heure de début en minutes, ou Infinity si non parsable.
 */
export function heureToMinutes(heure: string): number {
  // Prend la partie avant " - " si présent
  const part = heure.split('-')[0].trim()
  const m = part.match(/(\d{1,2})[h:](\d{2})/i)
  if (!m) return Infinity
  return parseInt(m[1], 10) * 60 + parseInt(m[2], 10)
}
