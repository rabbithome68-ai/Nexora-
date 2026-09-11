import { CATEGORIES } from '../constants/categories';

export default function TaskItem({
  task,
  onToggle,
  onDelete,
  isEditing,
  editTitle,
  setEditTitle,
  onStartEdit,
  onSaveEdit,
}) {
  const cat = CATEGORIES.find((c) => c.id === task.category) || CATEGORIES[0];

  const isOverdue = (dateStr, completed) => {
    if (!dateStr || completed) return false;
    const today = new Date().toISOString().split('T')[0];
    return dateStr < today;
  };

  const overdue = isOverdue(task.dueDate, task.completed);

  return (
    <li
      className={`task-row ${task.completed ? 'is-completed' : ''} ${
        overdue ? 'is-overdue' : ''
      }`}
    >
      <div className="row-left">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          className="custom-checkbox"
        />

        {isEditing ? (
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && onSaveEdit(task.id)}
            className="edit-input"
            autoFocus
          />
        ) : (
          <div className="task-content">
            <span className="task-title">{task.title}</span>
            <div className="task-meta">
              <span
                className="category-badge"
                style={{
                  backgroundColor: `${cat.color}20`,
                  color: cat.color,
                  border: `1px solid ${cat.color}40`,
                }}
              >
                {cat.label}
              </span>
              <span className={`priority-tag ${task.priority}`}>
                {task.priority}
              </span>
              {task.dueDate && (
                <span className={`due-tag ${overdue ? 'overdue' : ''}`}>
                  📅 {task.dueDate}
                  {overdue && ' (Overdue)'}
                </span>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="row-actions">
        {isEditing ? (
          <button onClick={() => onSaveEdit(task.id)} className="action-btn save-btn">
            Save
          </button>
        ) : (
          <button onClick={() => onStartEdit(task)} className="action-btn" title="Edit task">
            ✎
          </button>
        )}
        <button onClick={() => onDelete(task.id)} className="action-btn delete-btn" title="Delete task">
          🗑
        </button>
      </div>
    </li>
  );
}