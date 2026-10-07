import { useState } from "react";
import { Layers, CheckCircle2, Clock, Eye, AlertCircle, Trash2 } from "lucide-react";
import { CATEGORIES } from "../../constants/categories";
import './KanbanView.css';

export default function KanbanView({ tasks, onToggleStatus, onDeleteTask }) {
  // Categorize tasks based on status
  const pendingTasks = tasks.filter(t => t.status !== 'completed');
  const completedTasks = tasks.filter(t => t.status === 'completed');

  const getCategoryColor = (catId) => {
    const cat = CATEGORIES.find(c => c.id === catId);
    return cat ? cat.color : '#8493a8';
  };

  const getCategoryLabel = (catId) => {
    const cat = CATEGORIES.find(c => c.id === catId);
    return cat ? cat.label : 'General';
  };

  // Reusable Card Component for Premium Look
  const TaskCard = ({ task }) => (
    <div className={`kanban-card ${task.status === 'completed' ? 'card-completed' : ''}`}>
      <div className="kanban-card-header">
        <span 
          className="kanban-badge" 
          style={{ '--badge-color': getCategoryColor(task.category) }}
        >
          {getCategoryLabel(task.category)}
        </span>
        <button 
          className="kanban-action-btn delete" 
          onClick={() => onDeleteTask(task.id)}
          title="Delete Target"
        >
          <Trash2 size={14} />
        </button>
      </div>
      
      <h4 className="kanban-card-title">{task.title}</h4>
      
      <div className="kanban-card-footer">
        <div className="kanban-date">
          <Clock size={13} />
          <span>{task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No deadline'}</span>
        </div>
        
        <button 
          className={`kanban-status-btn ${task.status === 'completed' ? 'done' : 'pending'}`}
          onClick={() => onToggleStatus(task.id)}
          title={task.status === 'completed' ? "Mark as Pending" : "Mark as Done"}
        >
          {task.status === 'completed' ? <CheckCircle2 size={14} /> : <AlertCircle size={14} />}
          <span>{task.status === 'completed' ? 'Done' : 'Pending'}</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="kanban-board-container">
      {/* Column 1: Active Targets */}
      <div className="kanban-column">
        <div className="kanban-column-header border-blue">
          <div className="column-title">
            <Layers size={18} className="icon-blue" />
            <h3>Active Targets</h3>
            <span className="task-count blue-count">{pendingTasks.length}</span>
          </div>
        </div>
        
        <div className="kanban-column-body">
          {pendingTasks.length > 0 ? (
            pendingTasks.map(task => <TaskCard key={task.id} task={task} />)
          ) : (
            <div className="empty-column">
              <Eye size={28} className="empty-icon" />
              <p>No active targets right now.</p>
            </div>
          )}
        </div>
      </div>

      {/* Column 2: Completed */}
      <div className="kanban-column">
        <div className="kanban-column-header border-green">
          <div className="column-title">
            <CheckCircle2 size={18} className="icon-green" />
            <h3>Completed</h3>
            <span className="task-count green-count">{completedTasks.length}</span>
          </div>
        </div>
        
        <div className="kanban-column-body">
          {completedTasks.length > 0 ? (
            completedTasks.map(task => <TaskCard key={task.id} task={task} />)
          ) : (
            <div className="empty-column">
              <CheckCircle2 size={28} className="empty-icon green-icon" />
              <p>Completed targets will appear here.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}