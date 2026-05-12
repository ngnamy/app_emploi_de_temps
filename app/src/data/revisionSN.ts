import type { RevisionDay } from '../types'

export const REVISION_SN_WEEK1: RevisionDay[] = [
  { jour:'Jeudi',    date:'6 Février',  focus:'Début intensif - INF 111 & MAT 131',      priority:'🚀 DÉMARRAGE - Examens dans 11 jours',
    sessions:[{ type:'matin', time:'3H00 - 7H00', content:'INF 111 - État des lieux + Révision des concepts de base + Identification des lacunes' }, { type:'apres-midi', time:'14H00 - 18H00', content:'MAT 131 - Diagnostic + Révision des théorèmes fondamentaux + Formules essentielles' }, { type:'soir', time:'19H30 - 21H00', content:'Planification détaillée + Fiches de synthèse + Sommeil 21H-3H' }] },
  { jour:'Vendredi', date:'7 Février',  focus:'Approfondissement INF 111 & MAT 131',      priority:'🔥 INTENSIF - Examens dans 10 jours',
    sessions:[{ type:'matin', time:'3H00 - 7H00', content:'INF 111 - Révision complète des concepts fondamentaux + Exercices types' }, { type:'apres-midi', time:'14H00 - 18H00', content:'MAT 131 - Théorèmes et démonstrations + Applications pratiques + Calculs' }, { type:'soir', time:'19H30 - 21H00', content:'Révision croisée INF 111/MAT 131 + Points critiques + Sommeil 21H-3H' }] },
  { jour:'Samedi',   date:'8 Février',  focus:'Consolidation & Exercices',                priority:'🔥 INTENSIF - Examens dans 9 jours',
    sessions:[{ type:'matin', time:'3H00 - 7H00', content:'MAT 131 - Exercices difficiles + Méthodes de résolution + Calculs complexes' }, { type:'apres-midi', time:'14H00 - 18H00', content:"INF 111 - TD corrigés + Exercices d'application + Cas pratiques" }, { type:'soir', time:'19H30 - 21H00', content:'Synthèse de la semaine + Identification des faiblesses + Sommeil 21H-3H' }] },
  { jour:'Dimanche', date:'9 Février',  focus:'Tests Blancs & Corrections',               priority:'🔥 URGENT - Examens dans 8 jours',
    sessions:[{ type:'matin', time:'3H00 - 7H00', content:'EXAMEN BLANC INF 111 (2h) + EXAMEN BLANC MAT 131 (2h) - Conditions réelles' }, { type:'apres-midi', time:'14H00 - 18H00', content:'Corrections détaillées + Analyse des erreurs + Révision ciblée des lacunes' }, { type:'soir', time:'19H30 - 21H00', content:'Révision intensive des points ratés + Formules + Sommeil 21H-3H' }] },
  { jour:'Lundi',    date:'10 Février', focus:'Perfectionnement INF 111 & MAT 131',       priority:'🔥 URGENT - Examens dans 7 jours',
    sessions:[{ type:'matin', time:'3H00 - 7H00', content:'INF 111 - Révision approfondie + Questions types + Méthodes de résolution' }, { type:'apres-midi', time:'14H00 - 18H00', content:'MAT 131 - Révision approfondie + Formules essentielles + Calculs rapides' }, { type:'soir', time:'19H30 - 21H00', content:'Synthèse finale + Points critiques + Sommeil 21H-3H' }] },
  { jour:'Mardi',    date:'11 Février', focus:'Révision Intensive Finale',                priority:'🔥 URGENT - Examens dans 6 jours',
    sessions:[{ type:'matin', time:'3H00 - 7H00', content:'INF 111 - Révision finale + Exercices types + Points critiques' }, { type:'apres-midi', time:'14H00 - 18H00', content:'MAT 131 - Révision finale + Formules + Méthodes rapides' }, { type:'soir', time:'19H30 - 21H00', content:'Fiches de dernière minute + Début INF 151/131 + Sommeil 21H-3H' }] },
  { jour:'Mercredi', date:'12 Février', focus:'Transition + Début INF 151/131',           priority:'⚡ Examens INF 111/MAT 131 dans 5 jours',
    sessions:[{ type:'matin', time:'3H00 - 7H00', content:'Révision légère INF 111 & MAT 131 + Début INF 151 (concepts de base)' }, { type:'apres-midi', time:'14H00 - 18H00', content:'INF 131 - Révision des concepts fondamentaux + Applications de base' }, { type:'soir', time:'19H30 - 21H00', content:'Synthèse INF 151/131 + Préparation mentale + Sommeil 21H-3H' }] },
]

export const REVISION_SN_WEEK2: RevisionDay[] = [
  { jour:'Jeudi',    date:'13 Février', focus:'Repos Relatif + Préparation Mentale',      priority:'🧘 Examens dans 4 jours',
    sessions:[{ type:'matin', time:'3H00 - 6H00', content:'Révision très légère INF 111 & MAT 131 - Fiches uniquement' }, { type:'apres-midi', time:'14H00 - 16H00', content:'Préparation matériel + Organisation + Détente' }, { type:'soir', time:'19H00 - 21H00', content:'Repos complet + Préparation mentale + Sommeil 21H-3H' }] },
  { jour:'Vendredi', date:'14 Février', focus:'Jour J-3 - Révision Minimale',             priority:'🎯 EXAMENS DANS 3 JOURS',
    sessions:[{ type:'matin', time:'3H00 - 5H00', content:'Révision ultra-rapide : Fiches INF 111 & MAT 131 uniquement' }, { type:'apres-midi', time:'14H00 - 15H00', content:'Dernière relecture des formules essentielles' }, { type:'soir', time:'19H00 - 21H00', content:'Repos total + Préparation mentale + Sommeil 21H-3H' }] },
  { jour:'Samedi',   date:'15 Février', focus:'Jour J-2 - Repos et Préparation',          priority:'🧘 EXAMENS APRÈS-DEMAIN',
    sessions:[{ type:'matin', time:'3H00 - 4H00', content:'Révision ultra-légère - Fiches essentielles uniquement' }, { type:'apres-midi', time:'14H00 - 15H00', content:'Préparation matériel + Vérification calculatrice' }, { type:'soir', time:'19H00 - 21H00', content:'Repos complet + Détente + Sommeil 21H-3H' }] },
  { jour:'Dimanche', date:'16 Février', focus:'Jour J-1 - Repos Total',                   priority:'🎯 EXAMENS DEMAIN',
    sessions:[{ type:'matin', time:'3H00 - 4H00', content:'Révision ultra-rapide : Formules clés uniquement' }, { type:'apres-midi', time:'14H00 - 15H00', content:'Préparation mentale + Visualisation positive' }, { type:'soir', time:'19H00 - 21H00', content:'Repos total + Coucher tôt + Sommeil 21H-3H' }] },
  { jour:'Lundi',    date:'17 Février', focus:'🎯 JOUR J - INF 111 & MAT 131',            priority:'🔥 EXAMENS AUJOURD\'HUI',
    sessions:[{ type:'matin', time:'3H00 - 7H30', content:'Révision ultra-rapide + Préparation mentale + Petit-déjeuner + Trajet' }, { type:'apres-midi', time:'8H00 - 10H00', content:'🎯 EXAMEN MAT 131' }, { type:'soir', time:'10H15 - 12H15', content:'🎯 EXAMEN INF 111' }] },
  { jour:'Mardi',    date:'18 Février', focus:'Début INF 151 & INF 131',                  priority:'🔄 Transition - Examens dans 5 jours',
    sessions:[{ type:'matin', time:'3H00 - 7H00', content:'INF 151 - Révision complète des concepts + TD + Exercices types' }, { type:'apres-midi', time:'14H00 - 18H00', content:'INF 131 - Concepts avancés + Applications + Projets/TP' }, { type:'soir', time:'19H30 - 21H00', content:'Synthèse INF 151 & INF 131 + Sommeil 21H-3H' }] },
  { jour:'Mercredi', date:'19 Février', focus:'Approfondissement INF 151 & INF 131',      priority:'⚡ Examens dans 4 jours',
    sessions:[{ type:'matin', time:'3H00 - 7H00', content:'INF 131 - Exercices difficiles + Cas complexes + Applications avancées' }, { type:'apres-midi', time:'14H00 - 18H00', content:'INF 151 - Approfondissement + TD corrigés + Points critiques' }, { type:'soir', time:'19H30 - 21H00', content:'Révision croisée + Points faibles + Sommeil 21H-3H' }] },
]

export const REVISION_SN_WEEK3: RevisionDay[] = [
  { jour:'Jeudi',    date:'20 Février', focus:'Tests Blancs INF 151 & INF 131',           priority:'🔥 Examens dans 3 jours',
    sessions:[{ type:'matin', time:'3H00 - 7H00', content:'EXAMEN BLANC INF 131 (2h) + EXAMEN BLANC INF 151 (2h)' }, { type:'apres-midi', time:'14H00 - 18H00', content:'Corrections détaillées + Analyse erreurs + Révision ciblée' }, { type:'soir', time:'19H30 - 21H00', content:'Révision intensive des lacunes + Sommeil 21H-3H' }] },
  { jour:'Vendredi', date:'21 Février', focus:'Finalisation INF 151 & INF 131',           priority:'🔥 Examens dans 2 jours',
    sessions:[{ type:'matin', time:'3H00 - 7H00', content:'INF 151 - Révision finale + Questions types + Méthodes' }, { type:'apres-midi', time:'14H00 - 18H00', content:'INF 131 - Révision finale + Applications + Projets' }, { type:'soir', time:'19H30 - 21H00', content:'Fiches finales + Début INF 121 + Sommeil 21H-3H' }] },
  { jour:'Samedi',   date:'22 Février', focus:'Repos + Début INF 121',                    priority:'🧘 Examens demain',
    sessions:[{ type:'matin', time:'3H00 - 6H00', content:'Révision légère INF 151 & INF 131 - Fiches uniquement' }, { type:'apres-midi', time:'14H00 - 16H00', content:'Préparation matériel + INF 121 (concepts de base)' }, { type:'soir', time:'19H00 - 21H00', content:'Repos + Préparation mentale + Sommeil 21H-3H' }] },
  { jour:'Dimanche', date:'23 Février', focus:'🎯 JOUR J - INF 131 & INF 151',            priority:'🔥 EXAMENS AUJOURD\'HUI',
    sessions:[{ type:'matin', time:'3H00 - 7H30', content:'Révision ultra-rapide + Préparation + Trajet' }, { type:'apres-midi', time:'8H00 - 10H00', content:'🎯 EXAMEN INF 131' }, { type:'soir', time:'10H15 - 12H15', content:'🎯 EXAMEN INF 151' }] },
  { jour:'Lundi',    date:'24 Février', focus:'INF 121 - Préparation intensive',          priority:'🔥 EXAMEN DEMAIN',
    sessions:[{ type:'matin', time:'3H00 - 7H00', content:'INF 121 - Révision complète + Concepts fondamentaux + Exercices types' }, { type:'apres-midi', time:'14H00 - 18H00', content:'INF 121 - TD corrigés + Applications pratiques + Points critiques' }, { type:'soir', time:'19H30 - 21H00', content:'Révision finale INF 121 + Fiches + Sommeil 21H-3H' }] },
  { jour:'Mardi',    date:'25 Février', focus:'🎯 JOUR J - INF 121',                      priority:'🔥 EXAMEN AUJOURD\'HUI',
    sessions:[{ type:'matin', time:'3H00 - 11H30', content:'Révision ultra-rapide INF 121 + Préparation mentale + Trajet' }, { type:'apres-midi', time:'12H30 - 14H30', content:'🎯 EXAMEN INF 121' }, { type:'soir', time:'15H00 - 21H00', content:'🎉 FÉLICITATIONS ! Session Normale terminée - Repos bien mérité' }] },
]
