    import { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Clock, Flame } from 'lucide-react';
import './PomodoroTimer.css';

export default function PomodoroTimer() {
  const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 minutes default
  const [isRunning, setIsRunning] = useState(false);
  const [mode, setMode] = useState('work'); // 'work' or 'break'

  useEffect(() => {
    let timer = null;
    if (isRunning && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsRunning(false);
      if (mode === 'work') {
        alert('Focus session complete! Take a well-deserved break.');
        setMode('break');
        setTimeLeft(5 * 60);
      } else {
        alert('Break over! Back to work.');
        setMode('work');
        setTimeLeft(25 * 60);
      }
    }
    return () => clearInterval(timer);
  }, [isRunning, timeLeft, mode]);

  const toggleTimer = () => setIsRunning(!isRunning);

  const resetTimer = () => {
    setIsRunning(false);
    setTimeLeft(mode === 'work' ? 25 * 60 : 5 * 60);
  };

  const switchMode = (newMode) => {
    setMode(newMode);
    setIsRunning(false);
    setTimeLeft(newMode === 'work' ? 25 * 60 : 5 * 60);
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  return (
    <div className="pomodoro-container animate-slide-up">
      <div className="pomodoro-header">
        <div className="pomodoro-title-wrap">
          <Clock size={20} className="text-purple" />
          <h3>Deep Work Timer</h3>
        </div>
        <div className="pomodoro-mode-switch">
          <button 
            className={`mode-pill ${mode === 'work' ? 'active' : ''}`}
            onClick={() => switchMode('work')}
          >
            Focus (25m)
          </button>
          <button 
            className={`mode-pill ${mode === 'break' ? 'active' : ''}`}
            onClick={() => switchMode('break')}
          >
            Break (5m)
          </button>
        </div>
      </div>

      <div className="pomodoro-display">
        <div className="timer-ring">
          <h1 className="timer-clock">{formattedTime}</h1>
          <span className="timer-status-text">
            {mode === 'work' ? '🔥 Deep Focus Mode' : '☕ Relax & Recharge'}
          </span>
        </div>

        <div className="pomodoro-actions">
          <button className="timer-main-btn" onClick={toggleTimer}>
            {isRunning ? <Pause size={18} /> : <Play size={18} />}
            <span>{isRunning ? 'Pause' : 'Start Focus'}</span>
          </button>
          <button className="timer-reset-btn" onClick={resetTimer} title="Reset Timer">
            <RotateCcw size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}