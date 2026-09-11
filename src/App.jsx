import { useState, useEffect, useMemo } from 'react';
import './App.css';

const CATEGORIES = [
  { id: 'general', label: 'General', color: '#94a3b8' },
  { id: 'study', label: 'Study', color: '#38bdf8' },
  { id: 'work', label: 'Work', color: '#818cf8' },
  { id: 'gaming', label: 'Gaming', color: '#a855f7' },
  { id: 'personal', label: 'Personal', color: '#ec4899' },
];

export default function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('nexora_tasks');
    return saved ? JSON.parse(saved) : [];
  });

  const [input, setInput] = useState('');
  const [priority, setPriority] = useState('medium');
  const [category, setCategory] = useState('study');
  const [dueDate, setDueDate] = useState('');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all'); // 'all' | 'active' | 'completed'
  const [categoryFilter, setCategoryFilter] = useState('all'); // 'all' | category id
  const [sortBy, setSortBy] = useState('newest');

  // Inline editing state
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
      category,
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
      tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const clearCompleted = () => {
    setTasks(tasks.filter((t) => !t.completed));
  };

  const startEditing = (task) => {
    setEditingId(task.id);
    setEditTitle(task.title);
  };

  const saveEdit = (id) => {
    if (!editTitle.trim()) return;
    setTasks(
      tasks.map((t) => (t.id === id ? { ...t, title: editTitle.trim() } : t))
    );
    setEditingId(null);
  };

  // Metrics
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.completed).length;
  const progressPercent = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  // Filter & Search pipeline
  const filteredTasks = useMemo(() => {
    return tasks
      .filter((task) => {
        const matchesStatus =
          statusFilter === 'all'
            ? true
            : statusFilter === 'active'
            ? !task.completed
            : task.completed;

        const matchesCategory =
          categoryFilter === 'all' ? true : task.category === categoryFilter;

        const matchesSearch = task.title
          .toLowerCase()
          .includes(search.toLowerCase());

        return matchesStatus && matchesCategory && matchesSearch;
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
        return b.createdAt - a.createdAt;
      });
  }, [tasks, statusFilter, categoryFilter, search, sortBy]);

  const isOverdue = (dateStr, completed) => {
    if (!dateStr || completed) return false;
    const today = new Date().toISOString().split('T')[0];
    return dateStr < today;
  };

  const getCategoryDetails = (catId) => {
    return CATEGORIES.find((c) => c.id === catId) || CATEGORIES[0];
  };

  return (
    <div className="nexora-wrapper">
      <div className="app-card">
        {/* Header */}
        <header className="brand-header">
          <div className="brand-title">
            <h1>Nexora</h1>
            <span className="pro-badge">PRO</span>
          </div>
          <p className="subtitle">Execute tasks with precision and cadence</p>

          <div className="progress-card">
            <div className="progress-info">
              <span>Overall Completion</span>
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

        {/* Task Form */}
        <form onSubmit={addTask} className="task-form">
          <input
            type="text"
            placeholder="Add a new target or task..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="main-input"
          />

          <div className="form-controls">
            <div className="control-field">
              <label>Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="custom-select"
              >
                {CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="control-field">
              <label>Priority</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="custom-select"
              >
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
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
              + Add
            </button>
          </div>
        </form>

        {/* Toolbar: Search, Status Tabs & Category Chips */}
        <div className="toolbar">
          <input
            type="text"
            placeholder="Search targets..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-input"
          />

          <div className="category-chips">
            <button
              onClick={() => setCategoryFilter('all')}
              className={`chip-btn ${categoryFilter === 'all' ? 'active' : ''}`}
            >
              All Categories
            </button>
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                onClick={() => setCategoryFilter(c.id)}
                className={`chip-btn ${categoryFilter === c.id ? 'active' : ''}`}
                style={{
                  borderColor: categoryFilter === c.id ? c.color : 'transparent',
                  color: categoryFilter === c.id ? c.color : '#94a3b8',
                }}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="toolbar-actions">
            <div className="filter-tabs">
              {['all', 'active', 'completed'].map((f) => (
                <button
                  key={f}
                  onClick={() => setStatusFilter(f)}
                  className={`tab-btn ${statusFilter === f ? 'active' : ''}`}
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

        {/* Tasks List */}
        <ul className="task-list">
          {filteredTasks.length === 0 ? (
            <li className="empty-state">
              <p>No tasks found in this view.</p>
            </li>
          ) : (
            filteredTasks.map((task) => {
              const cat = getCategoryDetails(task.category);
              return (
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
                        className="action-btn"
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
              );
            })
          )}
        </ul>

        {/* Clear Completed Action */}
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