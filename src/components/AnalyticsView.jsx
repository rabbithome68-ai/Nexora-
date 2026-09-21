 import { BarChart3, PieChart, Zap, CheckCircle, Clock } from 'lucide-react';
import { CATEGORIES } from '../constants/categories';

export default function AnalyticsView({ tasks = [], streak = 0 }) {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending = total - completed;
  const rate = total > 0 ? Math.round((completed / total) * 100) : 0;

  const priorityCounts = {
    high: tasks.filter((t) => t.priority === 'high').length,
    medium: tasks.filter((t) => t.priority === 'medium').length,
    low: tasks.filter((t) => t.priority === 'low').length,
  };

  return (
    <div className="analytics-container">
      <div className="analytics-header">
        <h2>Sprint Insights & Velocity</h2>
        <p>Real-time telemetry and target completion analysis</p>
      </div>

      <div className="metrics-grid">
        <div className="metric-box">
          <div className="metric-top">
            <span>Completion Rate</span>
            <Zap size={16} className="metric-icon cyan" />
          </div>
          <h3>{rate}%</h3>
          <p>{completed} of {total} targets finalized</p>
        </div>

        <div className="metric-box">
          <div className="metric-top">
            <span>Consistency Streak</span>
            <Clock size={16} className="metric-icon amber" />
          </div>
          <h3>{streak} Days</h3>
          <p>Consecutive cadence score</p>
        </div>

        <div className="metric-box">
          <div className="metric-top">
            <span>Pending Backlog</span>
            <CheckCircle size={16} className="metric-icon rose" />
          </div>
          <h3>{pending}</h3>
          <p>Unfinished execution units</p>
        </div>
      </div>

      <div className="analytics-section">
        <h3><PieChart size={16} /> Category Saturation</h3>
        <div className="cat-bars-stack">
          {CATEGORIES.map((cat) => {
            const catTasks = tasks.filter((t) => t.category === cat.id);
            const catDone = catTasks.filter((t) => t.completed).length;
            const pct = catTasks.length > 0 ? Math.round((catDone / catTasks.length) * 100) : 0;

            return (
              <div key={cat.id} className="cat-bar-item">
                <div className="cat-bar-info">
                  <span style={{ color: cat.color }}>{cat.label}</span>
                  <span>{catDone}/{catTasks.length} ({pct}%)</span>
                </div>
                <div className="cat-track">
                  <div
                    className="cat-fill"
                    style={{
                      width: `${pct}%`,
                      backgroundColor: cat.color,
                      boxShadow: `0 0 10px ${cat.color}66`,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="analytics-section">
        <h3><BarChart3 size={16} /> Priority Concentration</h3>
        <div className="priority-pills">
          <div className="priority-pill high">
            <span>HIGH</span>
            <strong>{priorityCounts.high}</strong>
          </div>
          <div className="priority-pill medium">
            <span>MEDIUM</span>
            <strong>{priorityCounts.medium}</strong>
          </div>
          <div className="priority-pill low">
            <span>LOW</span>
            <strong>{priorityCounts.low}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}