import { Trash2, Calendar, CheckCircle2 } from 'lucide-react';
import { CATEGORIES } from '../../constants/categories';
import './TaskItem.css';

export default function TaskItem({ task, onToggleStatus, onDeleteTask }) {
  const category = CATEGORIES.find(c => c.id === task.category) || CATEGORIES[0];
  const isCompleted = task.status === 'completed';

  return (
    <div className={`task-item ${isCompleted ? 'completed' : ''}`}>
      <div className="task-left">
        <button 
          className={`checkbox-btn ${isCompleted ? 'checked' : ''}`}
          onClick={() => onToggleStatus(task.id)}
        >
          {isCompleted && <CheckCircle2 size={14} strokeWidth={3} />}
        </button>
        
        <div className="task-content">
          <span className="task-title">{task.title}</span>
          <div className="task-meta">
            <span className="category-badge" style={{ '--badge-color': category.color }}>
              {category.label}
            </span>
            {task.dueDate && (
              <span className="due-date-badge">
                <Calendar size={12} />
                {new Date(task.dueDate).toLocaleDateString()}
              </span>
            )}
          </div>
        </div>
      </div>
      
      <div className="task-actions">
        <button 
          className="delete-btn"
          onClick={() => onDeleteTask(task.id)}
          title="Delete Target"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
}