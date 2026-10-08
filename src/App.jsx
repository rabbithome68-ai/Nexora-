import { useState, useEffect, useMemo, useRef } from 'react';
import confetti from 'canvas-confetti';
import Header from './components/Header/Header';
import PomodoroTimer from './components/PomodoroTimer/PomodoroTimer';
import TaskForm from './components/TaskForm/TaskForm';
import Toolbar from './components/Toolbar/Toolbar';
import TaskList from './components/TaskList/TaskList';
import CommandPalette from './components/CommandPalette/CommandPalette';
import Sidebar from './components/Sidebar/Sidebar';
import KanbanView from './components/KanbanView/KanbanView';
import AnalyticsView from './components/AnalyticsView/AnalyticsView';
import MilestonesView from './components/MilestonesView/MilestonesView';
import SettingsModal from './components/SettingsModal/SettingsModal';
import CalendarView from './components/CalendarView/CalendarView';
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

  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('date-desc');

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
      if (e.key === 'Escape') {
        setPaletteOpen(false);
        setSettingsOpen(false);
        if (searchQuery) setSearchQuery('');
        document.activeElement?.blur();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [searchQuery, paletteOpen]);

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

  const addTask = ({ title, category, dueDate }) => {
    playTone(640, 'triangle', soundEnabled);
    const newTask = {
      id: crypto.randomUUID(),
      title,
      category,
      dueDate,
      status: 'todo',
      completed: false,
      createdAt: Date.now(),
      subtasks: [],
    };
    setTasks([newTask, ...tasks]);
  };

  const toggleTaskStatus = (id) => {
    playTone(820, 'sine', soundEnabled);
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id === id) {
          const nextComp = !t.completed;
          if (nextComp) recordDailyActivity();
          return {
            ...t,
            completed: nextComp,
            status: nextComp ? 'completed' : 'todo',
          };
        }
        return t;
      })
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

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.completed).length;
  const progressPercent = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  useEffect(() => {
    if (progressPercent === 100 && totalTasks > 0 && prevProgressRef.current !== 100) {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#c084fc', '#a855f7', '#f3e8ff', '#34d399'],
      });
      playTone(950, 'triangle', soundEnabled);
    }
    prevProgressRef.current = progressPercent;
  }, [progressPercent, totalTasks, soundEnabled]);

  const filteredTasks = useMemo(() => {
    return tasks
      .filter((task) => {
        const matchesStatus =
          filterStatus === 'all' ? true : filterStatus === 'active' ? !task.completed : task.completed;
        const matchesCategory = selectedCategory === 'all' ? true : task.category === selectedCategory;
        const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesStatus && matchesCategory && matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === 'date-asc') {
          return a.createdAt - b.createdAt;
        }
        if (sortBy === 'deadline') {
          if (!a.dueDate) return 1;
          if (!b.dueDate) return -1;
          return new Date(a.dueDate) - new Date(b.dueDate);
        }
        return b.createdAt - a.createdAt;
      });
  }, [tasks, filterStatus, selectedCategory, searchQuery, sortBy]);

  const streakActiveToday = streakData.lastActiveDate === getTodayString();

  return (
    <div className="nexora-wrapper">
      <div className="nexora-layout" style={{ display: 'flex', height: '100vh', width: '100vw', overflow: 'hidden' }}>
        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onOpenSettings={() => setSettingsOpen(true)}
          onOpenProfile={() => alert("Pro Pilot Workspace: Active")}
        />

        <main className="app-workspace" style={{ flex: 1, overflowY: 'auto', padding: '24px' }}>
          <div className="workspace-content-area" style={{ maxWidth: '1200px', margin: '0 auto' }}>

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
              <div className="animate-slide-up">
                
                {/* Pomodoro Timer bilkul sahi jagah par add ho gaya hai */}
                <PomodoroTimer />

                <TaskForm onAddTask={addTask} />
                <Toolbar
                  searchQuery={searchQuery}
                  setSearchQuery={setSearchQuery}
                  filterStatus={filterStatus}
                  setFilterStatus={setFilterStatus}
                  sortBy={sortBy}
                  setSortBy={setSortBy}
                  selectedCategory={selectedCategory}
                  setSelectedCategory={setSelectedCategory}
                />
                <TaskList
                  tasks={filteredTasks}
                  onToggleStatus={toggleTaskStatus}
                  onDeleteTask={deleteTask}
                />
                
                <footer className="footer-bar" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '30px', paddingBottom: '20px' }}>
                  <div className="shortcuts-legend" style={{ display: 'flex', gap: '12px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    <span>Ctrl+K: Search Palette</span>
                    <span>Esc: Dismiss</span>
                  </div>

                  {completedTasks > 0 && (
                    <button onClick={clearCompleted} className="secondary-action-btn" style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', borderColor: 'rgba(239, 68, 68, 0.2)' }}>
                      Clear Completed ({completedTasks})
                    </button>
                  )}
                </footer>
              </div>
            )}
            
            {activeTab === 'kanban' && (
              <div className="animate-slide-up">
                <KanbanView
                  tasks={tasks}
                  onToggleStatus={toggleTaskStatus}
                  onDeleteTask={deleteTask}
                />
              </div>
            )}

            {activeTab === 'milestones' && (
              <div className="animate-slide-up">
                <MilestonesView
                  milestones={milestones}
                  onAddMilestone={addMilestone}
                  onToggleMilestone={toggleMilestone}
                />
              </div>
            )}

            {activeTab === 'calendar' && (
              <div className="animate-slide-up">
                <CalendarView tasks={tasks} />
              </div>
            )}

            {activeTab === 'analytics' && (
              <div className="animate-slide-up">
                <AnalyticsView tasks={tasks} />
              </div>
            )}
          </div>
        </main>
      </div>

      <CommandPalette
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        tasks={tasks}
        onSelectTask={(task) => {
          toggleTaskStatus(task.id);
        }}
      />

      <SettingsModal
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled((prev) => !prev)}
      />
    </div>
  );
}