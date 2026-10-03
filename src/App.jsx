import { useState, useEffect, useMemo, useRef } from 'react';
import confetti from 'canvas-confetti';
import Header from './components/Header';
import TaskForm from './components/TaskForm';
import Toolbar from './components/Toolbar';
import TaskList from './components/TaskList';
import CommandPalette from './components/CommandPalette';
import Sidebar from './components/Sidebar';
import KanbanView from './components/KanbanView';
import AnalyticsView from './components/AnalyticsView';
import MilestonesView from './components/MilestonesView';
import SettingsModal from './components/SettingsModal';
import './App.css';

const playTone = (frequency = 580, type = 'sine', enabled = true) => {
  if (!enabled) return;
  try {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(frequency, audioCtx.currentTime);
    gain.gain.setValueAtTime(0.12, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.18);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.18);
  } catch {}
};

const getTodayString = () => new Date().toISOString().split('T')[0];
const getYesterdayString = () => {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().split('T')[0];
};

export default function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('targetengine_tasks') || localStorage.getItem('nexora_tasks');
    return saved ? JSON.parse(saved) : [];
  });

  const [milestones, setMilestones] = useState(() => {
    const saved = localStorage.getItem('targetengine_milestones');
    return saved ? JSON.parse(saved) : [
      {
        id: 'm-1',
        title: 'Core Platform Launch',
        owner: 'Lead Engineer',
        startDate: '2026-09-01',
        endDate: '2026-10-01',
        completed: false,
      }
    ];
  });

  const [activeTab, setActiveTab] = useState('tasks');
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const [soundEnabled, setSoundEnabled] = useState(() => {
    const saved = localStorage.getItem('targetengine_sound') || localStorage.getItem('nexora_sound');
    return saved !== null ? JSON.parse(saved) : true;
  });

  const [streakData, setStreakData] = useState(() => {
    const saved = localStorage.getItem('targetengine_streak') || localStorage.getItem('nexora_streak');
    return saved ? JSON.parse(saved) : { currentStreak: 0, lastActiveDate: null };
  });

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');

  const prevProgressRef = useRef(0);

  useEffect(() => {
    localStorage.setItem('targetengine_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('targetengine_milestones', JSON.stringify(milestones));
  }, [milestones]);

  useEffect(() => {
    localStorage.setItem('targetengine_sound', JSON.stringify(soundEnabled));
  }, [soundEnabled]);

  useEffect(() => {
    localStorage.setItem('targetengine_streak', JSON.stringify(streakData));
  }, [streakData]);

  useEffect(() => {
    const today = getTodayString();
    const yesterday = getYesterdayString();
    if (streakData.lastActiveDate && streakData.lastActiveDate !== today && streakData.lastActiveDate !== yesterday) {
      setStreakData({ currentStreak: 0, lastActiveDate: null });
    }
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      const activeTag = document.activeElement?.tagName;
      const isInputActive = activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT';

      if (e.ctrlKey && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
      if (!isInputActive && e.key === '/' && !paletteOpen) {
        e.preventDefault();
        document.getElementById('search-input')?.focus();
      }
      if (!isInputActive && (e.key === 'n' || e.key === 'N') && !paletteOpen) {
        e.preventDefault();
        document.getElementById('task-input')?.focus();
      }
      if (e.key === 'Escape') {
        setPaletteOpen(false);
        setSettingsOpen(false);
        setEditingId(null);
        if (search) setSearch('');
        document.activeElement?.blur();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [search, paletteOpen]);

  const recordDailyActivity = () => {
    const today = getTodayString();
    const yesterday = getYesterdayString();

    if (streakData.lastActiveDate === today) return;

    if (streakData.lastActiveDate === yesterday) {
      setStreakData({
        currentStreak: streakData.currentStreak + 1,
        lastActiveDate: today,
      });
    } else {
      setStreakData({
        currentStreak: 1,
        lastActiveDate: today,
      });
    }
  };

  const addTask = ({ title, priority, category, dueDate }) => {
    playTone(640, 'triangle', soundEnabled);
    const newTask = {
      id: crypto.randomUUID(),
      title,
      priority,
      category,
      dueDate,
      status: 'todo',
      completed: false,
      createdAt: Date.now(),
      subtasks: [],
    };
    setTasks([newTask, ...tasks]);
  };

  const toggleTask = (id) => {
    playTone(820, 'sine', soundEnabled);
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id === id) {
          const nextComp = !t.completed;
          if (nextComp) recordDailyActivity();
          return {
            ...t,
            completed: nextComp,
            status: nextComp ? 'done' : 'todo',
          };
        }
        return t;
      })
    );
  };

  const updateTaskStatus = (id, newStatus) => {
    playTone(720, 'sine', soundEnabled);
    const isCompleted = newStatus === 'done';
    if (isCompleted) recordDailyActivity();

    setTasks((prev) =>
      prev.map((t) =>
        t.id === id
          ? {
              ...t,
              status: newStatus,
              completed: isCompleted,
            }
          : t
      )
    );
  };

  const deleteTask = (id) => {
    playTone(320, 'square', soundEnabled);
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const clearCompleted = () => {
    setTasks(tasks.filter((t) => !t.completed));
  };

  const addMilestone = (newMilestone) => {
    playTone(600, 'triangle', soundEnabled);
    setMilestones([...milestones, { ...newMilestone, id: crypto.randomUUID(), completed: false }]);
  };

  const toggleMilestone = (id) => {
    playTone(700, 'sine', soundEnabled);
    setMilestones(
      milestones.map((m) => (m.id === id ? { ...m, completed: !m.completed } : m))
    );
  };

  const handleResetAll = () => {
    if (window.confirm("Are you sure you want to erase all tasks, milestones, and streak data?")) {
      localStorage.clear();
      setTasks([]);
      setMilestones([]);
      setStreakData({ currentStreak: 0, lastActiveDate: null });
      setSettingsOpen(false);
    }
  };

  const startEditing = (task) => {
    setEditingId(task.id);
    setEditTitle(task.title);
  };

  const saveEdit = (id) => {
    if (!editTitle.trim()) return;
    setTasks(tasks.map((t) => (t.id === id ? { ...t, title: editTitle.trim() } : t)));
    setEditingId(null);
  };

  const addSubtask = (taskId, subtaskTitle) => {
    playTone(500, 'sine', soundEnabled);
    const newSubtask = {
      id: crypto.randomUUID(),
      title: subtaskTitle,
      completed: false,
    };
    setTasks(
      tasks.map((t) =>
        t.id === taskId ? { ...t, subtasks: [...(t.subtasks || []), newSubtask] } : t
      )
    );
  };

  const toggleSubtask = (taskId, subtaskId) => {
    playTone(760, 'sine', soundEnabled);
    setTasks(
      tasks.map((t) => {
        if (t.id !== taskId) return t;
        const updated = (t.subtasks || []).map((s) => {
          if (s.id === subtaskId) {
            const nextComp = !s.completed;
            if (nextComp) recordDailyActivity();
            return { ...s, completed: nextComp };
          }
          return s;
        });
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

  useEffect(() => {
    if (progressPercent === 100 && totalTasks > 0 && prevProgressRef.current !== 100) {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#38bdf8', '#818cf8', '#a855f7', '#34d399'],
      });
      playTone(950, 'triangle', soundEnabled);
    }
    prevProgressRef.current = progressPercent;
  }, [progressPercent, totalTasks, soundEnabled]);

  const filteredTasks = useMemo(() => {
    return tasks
      .filter((task) => {
        const matchesStatus =
          statusFilter === 'all' ? true : statusFilter === 'active' ? !task.completed : task.completed;
        const matchesCategory = categoryFilter === 'all' ? true : task.category === categoryFilter;
        const matchesSearch = task.title.toLowerCase().includes(search.toLowerCase());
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

  const streakActiveToday = streakData.lastActiveDate === getTodayString();

  return (
    <div className="nexora-wrapper">
      <div className="nexora-layout">
        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onOpenSettings={() => setSettingsOpen(true)}
          onOpenProfile={() => alert("Cadence Pro Pilot: Active Plan")}
        />

        <main className="app-workspace">
          <div className="workspace-content-area">


            <Header
              totalTasks={totalTasks}
              completedTasks={completedTasks}
              progressPercent={progressPercent}
              streak={streakData.currentStreak}
              streakActiveToday={streakActiveToday}
              tasks={tasks}
              soundEnabled={soundEnabled}
              onToggleSound={() => setSoundEnabled((prev) => !prev)}
            />

        {activeTab === 'tasks' && (
              <>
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
                
                <footer className="footer-bar">
                  <div className="shortcuts-legend">
                    <span><kbd>Ctrl</kbd>+<kbd>K</kbd> Palette</span>
                    <span><kbd>N</kbd> New</span>
                    <span><kbd>Esc</kbd> Exit</span>
                  </div>

                  {completedTasks > 0 && (
                    <button onClick={clearCompleted} className="clear-btn">
                      Clear Completed ({completedTasks})
                    </button>
                  )}
                </footer>
              </>
            )}
            
            {activeTab === 'kanban' && (
              <KanbanView
                tasks={tasks}
                onUpdateTaskStatus={updateTaskStatus}
                onToggleTask={toggleTask}
              />
            )}
            {activeTab === 'milestones' && (
              <MilestonesView
                milestones={milestones}
                onAddMilestone={addMilestone}
                onToggleMilestone={toggleMilestone}
                tasks={tasks}
              />
            )}
            {activeTab === 'analytics' && (
              <AnalyticsView tasks={tasks} streak={streakData.currentStreak} />
            )}
          </div>
        </main>
      </div>

      <CommandPalette
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        search={search}
        setSearch={setSearch}
        filteredTasks={filteredTasks}
        onToggleTask={toggleTask}
        onSelectCategory={(catId) => setCategoryFilter(catId)}
      />
      <SettingsModal
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        tasks={tasks}
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled((prev) => !prev)}
        onResetAll={handleResetAll}
      />
    </div>
  );
}