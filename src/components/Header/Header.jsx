import { CheckCircle2, Flame, Volume2, VolumeX, Search } from 'lucide-react';
import { CATEGORIES } from '../../constants/categories'; 
import './Header.css';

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
  const pendingTasks = totalTasks - completedTasks;

  return (
    <header className="enterprise-header">
      {/* Top Utility Bar */}
      <div className="top-utility-bar">
        <div className="global-search-fake">
          <Search size={16} />
          <span>Search workspace... (Press Ctrl+K)</span>
        </div>

        <div className="header-actions">
          <button
            onClick={onToggleSound}
            className={`sound-toggle-btn ${soundEnabled ? 'active' : ''}`}
            title={soundEnabled ? 'Mute audio feedback' : 'Enable audio'}
          >
            {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
          </button>

          <div className={`streak-pill ${streakActiveToday ? 'streak-lit' : ''}`}>
            <Flame size={16} className={streakActiveToday ? 'flame-animated' : ''} />
            <span>{streak} Day Streak</span>
          </div>
        </div>
      </div>

      {/* Horizontal Metrics Deck */}
      <div className="metrics-deck">
        <div className="metric-card wide-card">
          <div className="metric-header">
            <h3>Project Statistics</h3>
            <span>Last 7 Days</span>
          </div>
          <div className="stat-grid">
            <div className="stat-item">
              <div className="stat-icon blue"><CheckCircle2 size={16} /></div>
              <div className="stat-data">
                <strong>{totalTasks}</strong>
                <span>Total Targets</span>
              </div>
            </div>
            <div className="stat-item">
              <div className="stat-icon green"><CheckCircle2 size={16} /></div>
              <div className="stat-data">
                <strong>{completedTasks}</strong>
                <span>Completed</span>
              </div>
            </div>
            <div className="stat-item">
              <div className="stat-icon orange"><Flame size={16} /></div>
              <div className="stat-data">
                <strong>{pendingTasks}</strong>
                <span>Pending</span>
              </div>
            </div>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <h3>Sprint Completion</h3>
            <strong>{progressPercent}%</strong>
          </div>
          <div className="progress-bar-bg wide">
            <div
              className="progress-bar-fill"
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>
          <div className="cat-mini-breakdown">
            {CATEGORIES.slice(0, 3).map(cat => {
              const catTotal = tasks.filter(t => t.category === cat.id).length;
              return (
                <span key={cat.id} style={{ color: cat.color }}>
                  • {cat.label}: {catTotal}
                </span>
              )
            })}
          </div>
        </div>
      </div>
    </header>
  );
}