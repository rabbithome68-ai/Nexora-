import { useState } from 'react';
import { Layers, CheckCircle2, Clock, Eye, AlertCircle } from 'lucide-react';
import { CATEGORIES } from '../constants/categories';

const COLUMNS = [
  { id: 'todo', title: 'Backlog', icon: Layers, color: '#94a3b8' },
  { id: 'in-progress', title: 'In Progress', icon: Clock, color: '#38bdf8' },
  { id: 'review', title: 'Review', icon: Eye, color: '#fbbf24' },
  { id: 'done', title: 'Done', icon: CheckCircle2, color: '#34d399' },
];

export default function KanbanView({ tasks = [], onUpdateTaskStatus, onToggleTask }) {
  const [draggedTaskId, setDraggedTaskId] = useState(null);

  const handleDragStart = (e, id) => {
    setDraggedTaskId(id);
    e.dataTransfer.setData('text/plain', id);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e, columnId) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData('text/plain') || draggedTaskId;
    if (taskId) {
      onUpdateTaskStatus(taskId, columnId);
      setDraggedTaskId(null);
    }
  };

  const getCategoryColor = (catId) => {
    const cat = CATEGORIES.find((c) => c.id === catId);
    return cat ? cat.color : '#94a3b8';
  };

  return (
    <div className="kanban-wrapper">
      <div className="analytics-header">
        <h2>Kanban Workflow Pipeline</h2>
        <p>Drag and drop targets across execution phases</p>
      </div>

      <div className="kanban-board">
        {COLUMNS.map((col) => {
          const Icon = col.icon;
          const colTasks = tasks.filter((t) => (t.status || (t.completed ? 'done' : 'todo')) === col.id);

          return (
            <div
              key={col.id}
              className="kanban-column"
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, col.id)}
            >
              <div className="kanban-col-header" style={{ borderTopColor: col.color }}>
                <div className="kanban-col-title">
                  <Icon size={15} style={{ color: col.color }} />
                  <span>{col.title}</span>
                </div>
                <span className="kanban-badge">{colTasks.length}</span>
              </div>

              <div className="kanban-drop-zone">
                {colTasks.length === 0 ? (
                  <div className="kanban-empty-slot">Drop targets here</div>
                ) : (
                  colTasks.map((task) => (
                    <div
                      key={task.id}
                      draggable
                      onDragStart={(e) => handleDragStart(e, task.id)}
                      className={`kanban-card ${draggedTaskId === task.id ? 'is-dragging' : ''}`}
                    >
                      <div className="kanban-card-top">
                        <span
                          className="kanban-cat-pill"
                          style={{
                            color: getCategoryColor(task.category),
                            borderColor: `${getCategoryColor(task.category)}40`,
                            backgroundColor: `${getCategoryColor(task.category)}15`,
                          }}
                        >
                          {task.category}
                        </span>
                        <span className={`priority-tag ${task.priority}`}>
                          {task.priority}
                        </span>
                      </div>

                      <h4 className={`kanban-card-title ${task.completed ? 'task-done-title' : ''}`}>
                        {task.title}
                      </h4>

                      {task.dueDate && (
                        <div className="kanban-due">
                          <AlertCircle size={11} />
                          <span>{task.dueDate}</span>
                        </div>
                      )}

                      {task.subtasks && task.subtasks.length > 0 && (
                        <div className="kanban-subtask-progress">
                          <span>
                            Subtasks: {task.subtasks.filter((s) => s.completed).length}/{task.subtasks.length}
                          </span>
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}