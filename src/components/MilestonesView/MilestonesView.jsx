import { useState } from 'react';
import { Flag, CheckCircle2, Circle, Plus, Calendar } from 'lucide-react';
import './MilestonesView.css';

export default function MilestonesView({ milestones = [], onAddMilestone, onToggleMilestone }) {
  const [newTitle, setNewTitle] = useState('');
  const [newDate, setNewDate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    
    if (onAddMilestone) {
      onAddMilestone({
        id: Date.now().toString(),
        title: newTitle.trim(),
        dueDate: newDate,
        completed: false
      });
    }
    
    setNewTitle('');
    setNewDate('');
  };

  return (
    <div className="milestones-container">
      <div className="milestones-header">
        <div>
          <h2>Project Milestones</h2>
          <p>Track major project targets and execution phases</p>
        </div>
      </div>

      {/* Add Milestone Form */}
      <form className="milestone-form" onSubmit={handleSubmit}>
        <input 
          type="text" 
          placeholder="Enter a new milestone (e.g., v1.0 Enterprise Release)..." 
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          className="milestone-input"
        />
        <input 
          type="date" 
          value={newDate}
          onChange={(e) => setNewDate(e.target.value)}
          className="milestone-date-input"
        />
        <button type="submit" className="add-milestone-btn" disabled={!newTitle.trim()}>
          <Plus size={16} />
          <span>Add Milestone</span>
        </button>
      </form>

      {/* Milestones Timeline */}
      <div className="milestones-timeline">
        {milestones.length === 0 ? (
          <div className="empty-milestones">
            <Flag size={32} className="empty-milestone-icon" />
            <p>No milestones created yet. Set your first major checkpoint above.</p>
          </div>
        ) : (
          milestones.map((milestone, index) => (
            <div key={milestone.id || index} className={`milestone-item ${milestone.completed ? 'completed' : ''}`}>
              <div className="milestone-marker">
                <button 
                  className={`milestone-check-btn ${milestone.completed ? 'checked' : ''}`}
                  onClick={() => onToggleMilestone && onToggleMilestone(milestone.id)}
                >
                  {milestone.completed ? <CheckCircle2 size={16} /> : <Circle size={16} />}
                </button>
              </div>
              
              <div className="milestone-content-card">
                <div className="milestone-info">
                  <h4>{milestone.title}</h4>
                  {milestone.dueDate && (
                    <span className="milestone-date">
                      <Calendar size={12} />
                      {new Date(milestone.dueDate).toLocaleDateString()}
                    </span>
                  )}
                </div>
                <span className={`milestone-status-badge ${milestone.completed ? 'done' : 'pending'}`}>
                  {milestone.completed ? 'Achieved' : 'In Progress'}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}