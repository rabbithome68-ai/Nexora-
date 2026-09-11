export default function Header({ totalTasks, completedTasks, progressPercent }) {
  return (
    <header className="brand-header">
      <div className="brand-title">
        <h1>Nexora</h1>
        <span className="pro-badge">PRO</span>
      </div>
      <p className="subtitle">Execute tasks with precision and cadence</p>

      <div className="progress-card">
        <div className="progress-info">
          <span>Overall Completion</span>
          <strong>{progressPercent}% ({completedTasks}/{totalTasks})</strong>
        </div>
        <div className="progress-bar-bg">
          <div
            className="progress-bar-fill"
            style={{ width: `${progressPercent}%` }}
          ></div>
        </div>
      </div>
    </header>
  );
}