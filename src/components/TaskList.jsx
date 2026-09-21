import { Layers, Sparkles } from 'lucide-react';
import TaskItem from './TaskItem';

export default function TaskList({
  tasks,
  onToggle,
  onDelete,
  editingId,
  editTitle,
  setEditTitle,
  onStartEdit,
  onSaveEdit,
  onAddSubtask,
  onToggleSubtask,
  onDeleteSubtask,
}) {
  if (tasks.length === 0) {
    return (
      <div className="empty-state-card">
        <div className="empty-icon-halo">
          <Layers size={28} className="empty-icon" />
        </div>
        <h3>Zero targets in queue</h3>
        <p>Your sprint backlog is clear. Focus on execution or initialize a new sprint target.</p>
        <button
          onClick={() => document.getElementById('task-input')?.focus()}
          className="empty-create-btn"
        >
          <Sparkles size={14} /> Create New Target <kbd>N</kbd>
        </button>
      </div>
    );
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
          isEditing={editingId === task.id}
          editTitle={editTitle}
          setEditTitle={setEditTitle}
          onStartEdit={onStartEdit}
          onSaveEdit={onSaveEdit}
          onAddSubtask={onAddSubtask}
          onToggleSubtask={onToggleSubtask}
          onDeleteSubtask={onDeleteSubtask}
        />
      ))}
    </ul>
  );
}