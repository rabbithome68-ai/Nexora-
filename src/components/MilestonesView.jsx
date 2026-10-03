import { useState } from 'react';
import { Flag, Plus, Calendar, CheckCircle2, User } from 'lucide-react';

export default function MilestonesView({ milestones = [], onAddMilestone, onToggleMilestone, tasks = [] }) {
  const [title, setTitle] = useState('');
  const [owner, setOwner] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !endDate) return;

    onAddMilestone({
      title: title.trim(),
      owner: owner.trim() || 'Lead Engineer',
      startDate: startDate || new Date().toISOString().split('T')[0],
      endDate,
    });

    setTitle('');
    setOwner('');
    setStartDate('');
    setEndDate('');
  };

  return (
    <div className="milestones-container">
      <div className="analytics-header">
        <h2>Project Milestones</h2>
        <p>Key delivery checkpoints, deadlines, and ownership</p>
      </div>

      <form onSubmit={handleSubmit} className="milestone-form">
        <input
          type="text"
          placeholder="Milestone title (e.g. Beta API Deployment)..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="main-input"
        />
        <div className="form-controls">
          <div className="control-field">
            <label>Owner</label>
            <input
              type="text"
              placeholder="Assignee name"
              value={owner}
              onChange={(e) => setOwner(e.target.value)}
              className="custom-select"
            />
          </div>
          <div className="control-field">
            <label>Start Date</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="date-input"
            />
          </div>
          <div className="control-field">
            <label>End Date</label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="date-input"
            />
          </div>
          <button type="submit" className="add-task-btn">
            <Plus size={16} /> Add Milestone
          </button>
        </div>
      </form>

      <div className="milestones-list">
        {milestones.length === 0 ? (
          <p className="palette-empty">No milestones defined yet. Create your first timeline checkpoint above.</p>
        ) : (
          milestones.map((m) => (
            <div key={m.id} className={`milestone-card ${m.completed ? 'milestone-done' : ''}`}>
              <div className="milestone-top">
                <div className="milestone-title-group">
                  <button
                    onClick={() => onToggleMilestone(m.id)}
                    className={`custom-checkbox-btn ${m.completed ? 'checked' : ''}`}
                  >
                    {m.completed && <CheckCircle2 size={14} />}
                  </button>
                  <h3 className={m.completed ? 'task-done-title' : ''}>{m.title}</h3>
                </div>
                <span className="milestone-owner">
                  <User size={13} /> {m.owner}
                </span>
              </div>

              <div className="milestone-dates">
                <Calendar size={13} />
                <span>{m.startDate} — {m.endDate}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}