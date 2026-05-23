// ─── Pomodoro Timer Component ─────────────────────────────────────────────────

const POMODORO_STATS_KEY = 'planning_pomodoro_stats'

interface PomodoroStats {
  totalSessions: number
  todaySessions: number
  lastDate: string
}

function getStats(): PomodoroStats {
  try {
    const data = localStorage.getItem(POMODORO_STATS_KEY)
    if (data) {
      const stats = JSON.parse(data)
      const today = new Date().toISOString().split('T')[0]
      if (stats.lastDate !== today) {
        stats.todaySessions = 0
        stats.lastDate = today
        localStorage.setItem(POMODORO_STATS_KEY, JSON.stringify(stats))
      }
      return stats
    }
  } catch {}
  return { totalSessions: 0, todaySessions: 0, lastDate: new Date().toISOString().split('T')[0] }
}

export function incrementPomodoroStats(): void {
  const stats = getStats()
  stats.totalSessions++
  stats.todaySessions++
  stats.lastDate = new Date().toISOString().split('T')[0]
  localStorage.setItem(POMODORO_STATS_KEY, JSON.stringify(stats))
}

export function renderPomodoroTimer(): string {
  const stats = getStats()

  return `
  <div class="pomodoro-container">
    <!-- Timer Card -->
    <div class="pomodoro-card">
      <div class="pomodoro-timer-display">
        <svg class="pomodoro-ring" viewBox="0 0 200 200" id="pomodoro-ring-svg">
          <circle cx="100" cy="100" r="90" fill="none" stroke="var(--pomo-track)" stroke-width="8"/>
          <circle cx="100" cy="100" r="90" fill="none" stroke="var(--pomo-progress)" stroke-width="8"
                  stroke-dasharray="565.49" stroke-dashoffset="0" stroke-linecap="round"
                  transform="rotate(-90 100 100)" id="pomo-progress-circle"/>
        </svg>
        <div class="pomodoro-time" id="pomo-time">25:00</div>
        <div class="pomodoro-phase" id="pomo-phase">🍅 Travail</div>
      </div>

      <!-- Controls -->
      <div class="pomodoro-controls">
        <button id="pomo-start-btn" class="pomo-btn pomo-btn-primary">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
          <span>Démarrer</span>
        </button>
        <button id="pomo-pause-btn" class="pomo-btn pomo-btn-secondary" style="display:none">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
          <span>Pause</span>
        </button>
        <button id="pomo-reset-btn" class="pomo-btn pomo-btn-ghost">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
          <span>Reset</span>
        </button>
      </div>

      <!-- Mode Selector -->
      <div class="pomodoro-modes">
        <button class="pomo-mode active" data-pomo-mode="work" data-duration="25">🍅 Travail (25min)</button>
        <button class="pomo-mode" data-pomo-mode="short" data-duration="5">☕ Pause courte (5min)</button>
        <button class="pomo-mode" data-pomo-mode="long" data-duration="15">🌴 Pause longue (15min)</button>
      </div>
    </div>

    <!-- Stats -->
    <div class="pomodoro-stats-grid">
      <div class="pomo-stat-card">
        <div class="pomo-stat-icon">🍅</div>
        <div class="pomo-stat-value" id="pomo-today-count">${stats.todaySessions}</div>
        <div class="pomo-stat-label">Aujourd'hui</div>
      </div>
      <div class="pomo-stat-card">
        <div class="pomo-stat-icon">🏆</div>
        <div class="pomo-stat-value" id="pomo-total-count">${stats.totalSessions}</div>
        <div class="pomo-stat-label">Total</div>
      </div>
      <div class="pomo-stat-card">
        <div class="pomo-stat-icon">⏱️</div>
        <div class="pomo-stat-value">${Math.round(stats.totalSessions * 25 / 60)}h</div>
        <div class="pomo-stat-label">Temps total</div>
      </div>
      <div class="pomo-stat-card">
        <div class="pomo-stat-icon">🔥</div>
        <div class="pomo-stat-value">${stats.todaySessions >= 4 ? '💪' : stats.todaySessions >= 2 ? '🙂' : '😴'}</div>
        <div class="pomo-stat-label">Streak</div>
      </div>
    </div>

    <!-- How it works -->
    <div class="pomodoro-info-card">
      <h3>📖 Comment fonctionne la méthode Pomodoro ?</h3>
      <div class="pomo-steps">
        <div class="pomo-step">
          <span class="pomo-step-num">1</span>
          <span>Choisis une tâche à accomplir</span>
        </div>
        <div class="pomo-step">
          <span class="pomo-step-num">2</span>
          <span>Lance le timer de <strong>25 minutes</strong></span>
        </div>
        <div class="pomo-step">
          <span class="pomo-step-num">3</span>
          <span>Travaille sans interruption jusqu'à la sonnerie</span>
        </div>
        <div class="pomo-step">
          <span class="pomo-step-num">4</span>
          <span>Prends une <strong>pause de 5 min</strong> (ou 15 après 4 sessions)</span>
        </div>
      </div>
    </div>
  </div>`
}
