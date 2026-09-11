import { useState, useEffect, useMemo } from 'react';
import './App.css';

export default function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('nexora_tasks');
    return saved ? JSON.parse(saved) : [];
  });

  const [input, setInput] = useState('');
  const [priority, setPriority] = useState('medium');
  const [dueDate, setDueDate] = useState('');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all'); // 'all' | 'active' | 'completed'
  const [sortBy, setSortBy] = useState('newest'); // 'newest' | 'priority' | 'dueDate'
  
  // Edit State
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');

  useEffect(() => {
    localStorage.setItem('nexora_tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const newTask = {
      id: crypto.randomUUID(),
      title: input.trim(),
      priority,
      dueDate: dueDate || null,
      completed: false,
      createdAt: Date.now(),
    };

    setTasks([newTask, ...tasks]);
    setInput('');
    setDueDate('');
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const clearCompleted = () => {
    setTasks(tasks.filter((task) => !task.completed));
  };

  const startEditing = (task) => {
    setEditingId(task.id);
    setEditTitle(task.title);
  };

  const saveEdit = (id) => {
    if (!editTitle.trim()) return;
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, title: editTitle.trim() } : task
      )
    );
    setEditingId(null);
  };

  // Metrics
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.completed).length;
  const progressPercent = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  // Search, Filter & Sort Pipeline
  const filteredTasks = useMemo(() => {
    return tasks
      .filter((task) => {
        const matchesFilter =
          filter === 'all'
            ? true
            : filter === 'active'
            ? !task.completed
            : task.completed;
        const matchesSearch = task.title
          .toLowerCase()
          .includes(search.toLowerCase());
        return matchesFilter && matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === 'priority') {
          const weights = { high: 3, medium: 2, low: 1 };
          return weights[b.priority] - weights[a.priority];
        }
        if (sortBy === 'dueDate') {
          if (!a.dueDate) return 1;
          if (!b.dueDate) return -1;
          return new Date(a.dueDate) - new Date(b.dueDate);
        }
        return b.createdAt - a.createdAt; // Default: newest
      });
  }, [tasks, filter, search, sortBy]);

  const isOverdue = (dateStr, completed) => {
    if (!dateStr || completed) return false;
    const today = new Date().toISOString().split('T')[0];
    return dateStr < today;
  };

  return (
    <div className="nexora-wrapper">
      <div className="app-card">
        {/* Header with Stats */}
        <header className="brand-header">
          <div className="brand-title">
            <h1>Nexora</h1>
            <span className="pro-badge">PRO</span>
          </div>
          <p className="subtitle">Execute tasks with precision and cadence</p>

          <div className="progress-card">
            <div className="progress-info">
              <span>Sprint Progress</span>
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

        {/* Input Form */}
        <form onSubmit={addTask} className="task-form">
          <div className="input-row">
            <input
              type="text"
              placeholder="What needs execution today?"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="main-input"
            />
          </div>

          <div className="form-controls">
            <div className="control-field">
              <label>Priority</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="custom-select"
              >
                <option value="high">High Priority</option>
                <option value="medium">Medium Priority</option>
                <option value="low">Low Priority</option>
              </select>
            </div>

            <div className="control-field">
              <label>Due Date</label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="date-input"
              />
            </div>

            <button type="submit" className="add-task-btn">
              + Add Task
            </button>
          </div>
        </form>

        {/* Search, Filter & Sort Toolbar */}
        <div className="toolbar">
          <input
            type="text"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-input"
          />

          <div className="toolbar-actions">
            <div className="filter-tabs">
              {['all', 'active', 'completed'].map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`tab-btn ${filter === f ? 'active' : ''}`}
                >
                  {f}
                </button>
              ))}
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="sort-select"
            >
              <option value="newest">Sort: Newest</option>
              <option value="priority">Sort: Priority</option>
              <option value="dueDate">Sort: Due Date</option>
            </select>
          </div>
        </div>

        {/* Task List */}
        <ul className="task-list">
          {filteredTasks.length === 0 ? (
            <li className="empty-state">
              <div className="empty-icon">✓</div>
              <p>No tasks found. Time to focus or create a new target.</p>
            </li>
          ) : (
            filteredTasks.map((task) => (
              <li
                key={task.id}
                className={`task-row ${task.completed ? 'is-completed' : ''} ${
                  isOverdue(task.dueDate, task.completed) ? 'is-overdue' : ''
                }`}
              >
                <div className="row-left">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleTask(task.id)}
                    className="custom-checkbox"
                  />

                  {editingId === task.id ? (
                    <input
                      type="text"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && saveEdit(task.id)}
                      className="edit-input"
                      autoFocus
                    />
                  ) : (
                    <div className="task-content">
                      <span className="task-title">{task.title}</span>
                      <div className="task-meta">
                        <span className={`priority-tag ${task.priority}`}>
                          {task.priority}
                        </span>
                        {task.dueDate && (
                          <span
                            className={`due-tag ${
                              isOverdue(task.dueDate, task.completed)
                                ? 'overdue'
                                : ''
                            }`}
                          >
                            📅 {task.dueDate}
                            {isOverdue(task.dueDate, task.completed) &&
                              ' (Overdue)'}
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                <div className="row-actions">
                  {editingId === task.id ? (
                    <button
                      onClick={() => saveEdit(task.id)}
                      className="action-btn save-btn"
                    >
                      Save
                    </button>
                  ) : (
                    <button
                      onClick={() => startEditing(task)}
                      className="action-btn edit-btn"
                      title="Edit task"
                    >
                      ✎
                    </button>
                  )}
                  <button
                    onClick={() => deleteTask(task.id)}
                    className="action-btn delete-btn"
                    title="Delete task"
                  >
                    🗑
                  </button>
                </div>
              </li>
            ))
          )}
        </ul>

        {/* Footer actions */}
        {completedTasks > 0 && (
          <div className="footer-actions">
            <button onClick={clearCompleted} className="clear-btn">
              Clear Completed ({completedTasks})
            </button>
          </div>
        )}
      </div>
    </div>
  );
}