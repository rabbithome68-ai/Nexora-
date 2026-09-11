import { useState } from 'react';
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
  onAddSubtask,
  onToggleSubtask,
  onDeleteSubtask,
}) {
  const [subtaskInput, setSubtaskInput] = useState('');
  const [showSubtasks, setShowSubtasks] = useState(false);

  const cat = CATEGORIES.find((c) => c.id === task.category) || CATEGORIES[0];

  const isOverdue = (dateStr, completed) => {
    if (!dateStr || completed) return false;
    const today = new Date().toISOString().split('T')[0];
    return dateStr < today;
  };

  const overdue = isOverdue(task.dueDate, task.completed);
  const subtasks = task.subtasks || [];
  const completedSubtasks = subtasks.filter((s) => s.completed).length;

  const handleSubtaskSubmit = (e) => {
    e.preventDefault();
    if (!subtaskInput.trim()) return;
    onAddSubtask(task.id, subtaskInput.trim());
    setSubtaskInput('');
  };

  return (
    <li
      className={`task-row ${task.completed ? 'is-completed' : ''} ${
        overdue ? 'is-overdue' : ''
      }`}
    >
      <div className="task-main-row">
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
                {subtasks.length > 0 && (
                  <span className="subtask-count">
                    {completedSubtasks}/{subtasks.length} steps
                  </span>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="row-actions">
          <button
            onClick={() => setShowSubtasks(!showSubtasks)}
            className={`action-btn ${showSubtasks ? 'active-action' : ''}`}
            title="Sub-tasks checklist"
          >
            📋
          </button>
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
      </div>

      {/* Sub-tasks Accordion */}
      {showSubtasks && (
        <div className="subtasks-container">
          <form onSubmit={handleSubtaskSubmit} className="subtask-form">
            <input
              type="text"
              placeholder="Add checklist step..."
              value={subtaskInput}
              onChange={(e) => setSubtaskInput(e.target.value)}
              className="subtask-input"
            />
            <button type="submit" className="subtask-add-btn">
              +
            </button>
          </form>

          {subtasks.length > 0 && (
            <ul className="subtask-list">
              {subtasks.map((st) => (
                <li key={st.id} className="subtask-item">
                  <label className="subtask-label">
                    <input
                      type="checkbox"
                      checked={st.completed}
                      onChange={() => onToggleSubtask(task.id, st.id)}
                      className="subtask-checkbox"
                    />
                    <span className={st.completed ? 'subtask-done' : ''}>
                      {st.title}
                    </span>
                  </label>
                  <button
                    onClick={() => onDeleteSubtask(task.id, st.id)}
                    className="subtask-del-btn"
                  >
                    &times;
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </li>
  );
}