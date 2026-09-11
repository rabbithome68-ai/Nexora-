import { useState, useEffect, useMemo } from 'react';
import Header from './components/Header';
import TaskForm from './components/TaskForm';
import Toolbar from './components/Toolbar';
import TaskList from './components/TaskList';
import './App.css';

export default function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('nexora_tasks');
    return saved ? JSON.parse(saved) : [];
  });

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');

  useEffect(() => {
    localStorage.setItem('nexora_tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = ({ title, priority, category, dueDate }) => {
    const newTask = {
      id: crypto.randomUUID(),
      title,
      priority,
      category,
      dueDate,
      completed: false,
      createdAt: Date.now(),
      subtasks: [],
    };
    setTasks([newTask, ...tasks]);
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

  // Subtasks logic
  const addSubtask = (taskId, subtaskTitle) => {
    const newSubtask = {
      id: crypto.randomUUID(),
      title: subtaskTitle,
      completed: false,
    };
    setTasks(
      tasks.map((t) =>
        t.id === taskId
          ? { ...t, subtasks: [...(t.subtasks || []), newSubtask] }
          : t
      )
    );
  };

  const toggleSubtask = (taskId, subtaskId) => {
    setTasks(
      tasks.map((t) => {
        if (t.id !== taskId) return t;
        const updated = (t.subtasks || []).map((s) =>
          s.id === subtaskId ? { ...s, completed: !s.completed } : s
        );
        return { ...t, subtasks: updated };
      })
    );
  };

  const deleteSubtask = (taskId, subtaskId) => {
    setTasks(
      tasks.map((t) => {
        if (t.id !== taskId) return t;
        return {
          ...t,
          subtasks: (t.subtasks || []).filter((s) => s.id !== subtaskId),
        };
      })
    );
  };

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.completed).length;
  const progressPercent = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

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

  return (
    <div className="nexora-wrapper">
      <div className="app-card">
        <Header
          totalTasks={totalTasks}
          completedTasks={completedTasks}
          progressPercent={progressPercent}
        />

        <TaskForm onAddTask={addTask} />

        <Toolbar
          search={search}
          setSearch={setSearch}
          categoryFilter={categoryFilter}
          setCategoryFilter={setCategoryFilter}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          sortBy={sortBy}
          setSortBy={setSortBy}
        />

        <TaskList
          tasks={filteredTasks}
          onToggle={toggleTask}
          onDelete={deleteTask}
          editingId={editingId}
          editTitle={editTitle}
          setEditTitle={setEditTitle}
          onStartEdit={startEditing}
          onSaveEdit={saveEdit}
          onAddSubtask={addSubtask}
          onToggleSubtask={toggleSubtask}
          onDeleteSubtask={deleteSubtask}
        />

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