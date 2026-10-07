import { PieChart, TrendingUp, BarChart2, Activity, Target, CheckCircle2 } from 'lucide-react';
import { CATEGORIES } from '../../constants/categories';
import './AnalyticsView.css';

export default function AnalyticsView({ tasks = [] }) {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.status === 'completed').length;
  const pendingTasks = totalTasks - completedTasks;
  const completionRate = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  return (
    <div className="analytics-container">
      <div className="analytics-header">
        <div>
          <h2>Workspace Analytics</h2>
          <p>Real-time performance metrics and target tracking</p>
        </div>
        <button className="export-btn">Export Report</button>
      </div>

      {/* Top Overview Cards */}
      <div className="metrics-grid">
        <div className="metric-glass-card">
          <div className="metric-icon-wrap bg-blue">
            <Target size={20} className="text-blue" />
          </div>
          <div className="metric-details">
            <span className="metric-label">Total Targets</span>
            <strong className="metric-value">{totalTasks}</strong>
          </div>
        </div>

        <div className="metric-glass-card">
          <div className="metric-icon-wrap bg-green">
            <CheckCircle2 size={20} className="text-green" />
          </div>
          <div className="metric-details">
            <span className="metric-label">Completed</span>
            <strong className="metric-value">{completedTasks}</strong>
          </div>
        </div>

        <div className="metric-glass-card">
          <div className="metric-icon-wrap bg-orange">
            <Activity size={20} className="text-orange" />
          </div>
          <div className="metric-details">
            <span className="metric-label">In Progress</span>
            <strong className="metric-value">{pendingTasks}</strong>
          </div>
        </div>

        <div className="metric-glass-card">
          <div className="metric-icon-wrap bg-purple">
            <TrendingUp size={20} className="text-purple" />
          </div>
          <div className="metric-details">
            <span className="metric-label">Completion Rate</span>
            <strong className="metric-value">{completionRate}%</strong>
          </div>
        </div>
      </div>

      <div className="analytics-bento-grid">
        {/* Progress Ring Widget */}
        <div className="bento-box progress-widget">
          <div className="bento-header">
            <h3>Overall Progress</h3>
            <PieChart size={16} className="text-muted" />
          </div>
          <div className="progress-ring-container">
            <div className="circular-progress" style={{ '--progress': `${completionRate}%` }}>
              <div className="inner-circle">
                <h2>{completionRate}%</h2>
                <span>Done</span>
              </div>
            </div>
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="bento-box category-widget">
          <div className="bento-header">
            <h3>Category Distribution</h3>
            <BarChart2 size={16} className="text-muted" />
          </div>
          <div className="category-stats-list">
            {CATEGORIES.map(cat => {
              const catTasks = tasks.filter(t => t.category === cat.id);
              const catTotal = catTasks.length;
              const catCompleted = catTasks.filter(t => t.status === 'completed').length;
              const catPercent = catTotal === 0 ? 0 : Math.round((catCompleted / catTotal) * 100);

              return (
                <div key={cat.id} className="cat-stat-item">
                  <div className="cat-stat-info">
                    <span className="cat-stat-name" style={{ color: cat.color }}>{cat.label}</span>
                    <span className="cat-stat-count">{catCompleted} / {catTotal}</span>
                  </div>
                  <div className="cat-progress-bg">
                    <div 
                      className="cat-progress-fill" 
                      style={{ 
                        width: `${catPercent}%`,
                        backgroundColor: cat.color,
                        boxShadow: `0 0 10px ${cat.color}80` 
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}