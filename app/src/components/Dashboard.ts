// ─── Dashboard Component ──────────────────────────────────────────────────────
import { getGrades, calculateUE } from '../utils/grades'
import { getCompletedSessions } from '../utils/completedSessions'
import { EXAMS, examCountdown } from '../data/exams'
import { TECHNIQUES } from '../data/techniques'

function getGreeting(): string {
  const hour = new Date().getHours()
  if (hour < 5) return '🌙 Bonne nuit'
  if (hour < 12) return '☀️ Bonjour'
  if (hour < 18) return '🌤️ Bon après-midi'
  return '🌙 Bonsoir'
}

function getMotivationalQuote(): { text: string; author: string } {
  const quotes = [
    { text: "Le succès, c'est d'aller d'échec en échec sans perdre son enthousiasme.", author: 'Winston Churchill' },
    { text: "La discipline est le pont entre les objectifs et l'accomplissement.", author: 'Jim Rohn' },
    { text: "Il n'y a pas de raccourci vers un endroit qui en vaut la peine.", author: 'Beverly Sills' },
    { text: "La persévérance n'est pas une longue course ; c'est plusieurs petites courses l'une après l'autre.", author: 'Walter Elliot' },
    { text: "L'éducation est l'arme la plus puissante pour changer le monde.", author: 'Nelson Mandela' },
    { text: "Chaque expert a un jour été un débutant.", author: 'Helen Hayes' },
    { text: "Le secret du succès est de commencer.", author: 'Mark Twain' },
    { text: "N'attends pas d'être prêt. Commence maintenant.", author: 'Proverbe africain' },
  ]
  const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000)
  return quotes[dayOfYear % quotes.length]
}

export function renderDashboard(): string {
  const greeting = getGreeting()
  const quote = getMotivationalQuote()
  const grades = getGrades()
  const completedSet = getCompletedSessions()
  const completedCount = completedSet.size

  // Calculate averages
  const s1 = grades.filter(g => g.semester === 'S1')
  const s2 = grades.filter(g => g.semester === 'S2')

  function calcAvg(list: typeof grades): string {
    let totalCredits = 0, totalPoints = 0
    list.forEach(g => {
      const avg = calculateUE(g)
      if (avg !== null && g.credits) {
        totalCredits += g.credits
        totalPoints += avg * g.credits
      }
    })
    return totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : '--'
  }

  const s1Avg = calcAvg(s1)
  const s2Avg = calcAvg(s2)

  // Next exam
  const upcomingExams = EXAMS.filter(e => examCountdown(e) !== null)
  const nextExam = upcomingExams[0]
  const nextExamCountdown = nextExam ? examCountdown(nextExam) : null

  // Random tip
  const tip = TECHNIQUES[Math.floor(Math.random() * TECHNIQUES.length)]

  // Current time info
  const now = new Date()
  const dateStr = now.toLocaleDateString('fr-FR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })

  return `
  <div class="dashboard-container">
    <!-- Hero Section -->
    <div class="dashboard-hero">
      <div class="hero-content">
        <h2 class="hero-greeting">${greeting}, étudiant(e) ! 👋</h2>
        <p class="hero-date">${dateStr}</p>
        <div class="hero-quote">
          <span class="quote-icon">💬</span>
          <div>
            <p class="quote-text">"${quote.text}"</p>
            <p class="quote-author">— ${quote.author}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Stats Grid -->
    <div class="dashboard-stats">
      <div class="stat-card stat-blue">
        <div class="stat-icon">📊</div>
        <div class="stat-value">${s1Avg}</div>
        <div class="stat-label">Moyenne S1</div>
      </div>
      <div class="stat-card stat-purple">
        <div class="stat-icon">📈</div>
        <div class="stat-value">${s2Avg}</div>
        <div class="stat-label">Moyenne S2</div>
      </div>
      <div class="stat-card stat-green">
        <div class="stat-icon">✅</div>
        <div class="stat-value">${completedCount}</div>
        <div class="stat-label">Sessions faites</div>
      </div>
      <div class="stat-card stat-orange">
        <div class="stat-icon">📚</div>
        <div class="stat-value">${grades.length}</div>
        <div class="stat-label">UE enregistrées</div>
      </div>
    </div>

    <!-- Two column layout -->
    <div class="dashboard-grid">
      <!-- Left: Next Exam -->
      <div class="dashboard-card">
        <div class="dashboard-card-header">
          <h3>⏰ Prochain examen</h3>
        </div>
        <div class="dashboard-card-body">
          ${nextExam ? `
            <div class="next-exam-info">
              <div class="exam-badge">${nextExam.ue}</div>
              <div class="exam-date-big">📅 ${nextExam.date}</div>
              <div class="exam-time">🕐 ${nextExam.heure}</div>
              <div class="exam-location">🏫 ${nextExam.salles}</div>
              ${nextExamCountdown ? `
                <div class="exam-countdown">
                  <span class="countdown-number">${nextExamCountdown.days}</span>
                  <span class="countdown-label">jour(s)</span>
                  <span class="countdown-number">${nextExamCountdown.hours}</span>
                  <span class="countdown-label">heure(s)</span>
                </div>
              ` : ''}
            </div>
          ` : `
            <div class="empty-state">
              <span class="empty-icon">🎉</span>
              <p>Aucun examen programmé</p>
            </div>
          `}
        </div>
      </div>

      <!-- Right: Quick Tip -->
      <div class="dashboard-card">
        <div class="dashboard-card-header">
          <h3>🧠 Conseil du jour</h3>
        </div>
        <div class="dashboard-card-body">
          ${tip ? `
            <div class="tip-content">
              <div class="tip-number">${tip.numero}</div>
              <h4 class="tip-name">${tip.nom}</h4>
              <p class="tip-principle">${tip.principe}</p>
              <div class="tip-action">
                <span class="tip-action-label">🎯 Application :</span>
                <p>${tip.application}</p>
              </div>
            </div>
          ` : ''}
        </div>
      </div>
    </div>

    <!-- Quick Navigation -->
    <div class="dashboard-card">
      <div class="dashboard-card-header">
        <h3>🚀 Accès rapide</h3>
      </div>
      <div class="dashboard-card-body">
        <div class="quick-nav-grid">
          <a href="#schedule-s1" data-route="schedule-s1" class="quick-nav-item qn-blue">
            <span class="qn-icon">📅</span>
            <span class="qn-label">Révision S1</span>
          </a>
          <a href="#schedule-s2" data-route="schedule-s2" class="quick-nav-item qn-green">
            <span class="qn-icon">🗓️</span>
            <span class="qn-label">Emploi S2</span>
          </a>
          <a href="#revision-cc" data-route="revision-cc" class="quick-nav-item qn-purple">
            <span class="qn-icon">📚</span>
            <span class="qn-label">Révision CC</span>
          </a>
          <a href="#revision-sn" data-route="revision-sn" class="quick-nav-item qn-red">
            <span class="qn-icon">🎯</span>
            <span class="qn-label">Révision SN</span>
          </a>
          <a href="#simulateur" data-route="simulateur" class="quick-nav-item qn-orange">
            <span class="qn-icon">🧮</span>
            <span class="qn-label">Simulateur</span>
          </a>
          <a href="#pomodoro" data-route="pomodoro" class="quick-nav-item qn-teal">
            <span class="qn-icon">🍅</span>
            <span class="qn-label">Pomodoro</span>
          </a>
        </div>
      </div>
    </div>
  </div>`
}
