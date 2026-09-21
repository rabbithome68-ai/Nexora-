import { Sparkles, CheckCircle2, Flame, Volume2, VolumeX } from 'lucide-react';
import { CATEGORIES } from '../constants/categories';

export default function Header({
  totalTasks,
  completedTasks,
  progressPercent,
  streak,
  streakActiveToday,
  tasks = [],
  soundEnabled,
  onToggleSound,
}) {
  const daysOfWeek = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  const todayDayIndex = new Date().getDay();

  return (
    <header className="brand-header">
      <div className="brand-top-row">
        <div className="brand-title">
          <div className="logo-box">
            <Sparkles size={20} className="logo-icon" />
          </div>
          <div className="title-text-group">
            <div className="title-row">
              <h1>Nexora</h1>
              <span className="pro-badge">PRO</span>
            </div>
            <p className="subtitle">Execute targets with cadence and precision</p>
          </div>
        </div>

        <div className="header-right-actions">
          <button
            onClick={onToggleSound}
            className={`sound-toggle-btn ${soundEnabled ? 'active' : ''}`}
            title={soundEnabled ? 'Mute audio feedback' : 'Enable audio feedback'}
          >
            {soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
          </button>

          {/* Interactive Weekly Heatmap Streak Card */}
          <div className={`streak-matrix-card ${streakActiveToday ? 'streak-lit' : ''}`}>
            <div className="streak-stat-left">
              <Flame size={20} className={`flame-icon ${streakActiveToday ? 'flame-animated' : ''}`} />
              <div className="streak-numbers">
                <strong>{streak}</strong>
                <span>Day</span>
              </div>
            </div>

            <div className="heatmap-grid-wrapper">
              <span className="heatmap-label">{streak} Day Streak</span>
              <div className="heatmap-dots">
                {daysOfWeek.map((day, idx) => {
                  const isToday = idx === todayDayIndex;
                  const isPast = idx < todayDayIndex;
                  const isDone = isToday ? streakActiveToday : isPast && streak > 0;

                  return (
                    <div key={idx} className="heatmap-col">
                      <div
                        className={`heatmap-dot ${isDone ? 'dot-active' : ''} ${isToday ? 'dot-today' : ''}`}
                      ></div>
                      <span className="heatmap-day-label">{day}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Sprint Progress Card */}
      <div className="progress-card">
        <div className="progress-info">
          <span className="progress-label">
            <CheckCircle2 size={15} /> Sprint Completion
          </span>
          <strong>
            {progressPercent}% <span className="task-tally">({completedTasks}/{totalTasks})</span>
          </strong>
        </div>

        <div className="progress-bar-bg">
          <div
            className="progress-bar-fill"
            style={{ width: `${progressPercent}%` }}
          ></div>
        </div>

        {/* Breakdown bars per category */}
        <div className="sprint-targets-breakdown">
          <span className="breakdown-title">Sprint Targets</span>
          <div className="breakdown-grid">
            {CATEGORIES.map((cat) => {
              const totalInCat = tasks.filter((t) => t.category === cat.id).length;
              const completedInCat = tasks.filter((t) => t.category === cat.id && t.completed).length;
              const catPercent = totalInCat > 0 ? Math.round((completedInCat / totalInCat) * 100) : 0;

              return (
                <div key={cat.id} className="cat-progress-row">
                  <span className="cat-row-label">{cat.label}</span>
                  <div className="cat-bar-bg">
                    <div 
                      className="cat-bar-fill" 
                      style={{ 
                        width: `${catPercent}%`, 
                        backgroundColor: cat.color,
                        boxShadow: `0 0 10px ${cat.color}66`
                      }}
                    ></div>
                  </div>
                  <span className="cat-row-count">{completedInCat}/{totalInCat}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
}