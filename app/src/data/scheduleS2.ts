import type { S2Row } from '../types'

export const SCHEDULE_S2_HEADERS = ['⏰ Heure', '☀️ Lundi', '🌟 Mardi', '💚 Mercredi', '💖 Jeudi', '🎉 Vendredi', '🏖️ Samedi', '🌙 Dimanche']

export const SCHEDULE_S2: S2Row[] = [
  {
    heure: '07h00 - 09h55',
    jours: [
      [],
      [],
      [{ label:'INF 122', detail:'07h00 - 09h55', type:'cours-magistral' }],
      [],
      [],
      [],
      [],
    ],
  },
  {
    heure: '10h05 - 12h55',
    jours: [
      [],
      [{ label:'INF 132', detail:'10h05 - 12h55', type:'cours-magistral' }],
      [],
      [],
      [],
      [],
      [],
    ],
  },
  {
    heure: '13h00 - 15h55',
    jours: [
      [],
      [{ label:'INF 142', detail:'13h05 - 15h55', type:'cours-magistral' }],
      [{ label:'TDS INF 122', detail:'13h00 - 15h30', type:'td-cell' }],
      [],
      [],
      [],
      [],
    ],
  },
  {
    heure: '16h05 - 18h55',
    jours: [
      [{ label:'INF 112', detail:'16h05 - 18h55', type:'cours-magistral' }],
      [{ label:'TDS INF 132', detail:'16h00 - 18h30', type:'td-cell' }],
      [{ label:'TDS INF 112', detail:'16h00 - 18h30', type:'td-cell' }],
      [{ label:'TDS MAT 112', detail:'16h00 - 18h30', type:'td-cell' }],
      [{ label:'MAT 112', detail:'16h00 - 18h55', type:'cours-magistral' }],
      [{ label:'ENG GP3', detail:'16h05 - 18h55', type:'td-cell' }],
      [{ label:'PPE', detail:'16h05 - 18h55', type:'ppe' }],
    ],
  },
]
