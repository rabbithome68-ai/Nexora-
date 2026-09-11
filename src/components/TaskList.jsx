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
      <ul className="task-list">
        <li className="empty-state">
          <p>No tasks found in this view.</p>
        </li>
      </ul>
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