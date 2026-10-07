import { useState } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import { CATEGORIES } from '../../constants/categories';
import './CalendarView.css';

export default function CalendarView({ tasks = [] }) {
  const [currentDate, setCurrentDate] = useState(new Date());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  // Get month name and days
  const monthNames = [
    "January", "February", "March", "April", "May", "June", 
    "July", "August", "September", "October", "November", "December"
  ];

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayIndex = new Date(year, month, 1).getDay(); // Day of the week

  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const getCategoryColor = (catId) => {
    const cat = CATEGORIES.find(c => c.id === catId);
    return cat ? cat.color : '#38bdf8';
  };

  // Generate grid cells
  const calendarCells = [];
  
  // Padding for previous month blank days
  for (let i = 0; i < firstDayIndex; i++) {
    calendarCells.push(<div key={`empty-${i}`} className="calendar-day empty"></div>);
  }

  // Actual days of the month
  for (let day = 1; day <= daysInMonth; day++) {
    const formattedMonth = String(month + 1).padStart(2, '0');
    const formattedDay = String(day).padStart(2, '0');
    const dateString = `${year}-${formattedMonth}-${formattedDay}`;

    // Find tasks due on this date
    const dayTasks = tasks.filter(t => t.dueDate === dateString);
    const isToday = 
      day === new Date().getDate() && 
      month === new Date().getMonth() && 
      year === new Date().getFullYear();

    calendarCells.push(
      <div key={dateString} className={`calendar-day ${isToday ? 'today' : ''}`}>
        <div className="day-number-header">
          <span className={isToday ? 'today-badge' : ''}>{day}</span>
          {dayTasks.length > 0 && <span className="task-indicator-dot"></span>}
        </div>
        <div className="day-tasks-list">
          {dayTasks.map(task => (
            <div 
              key={task.id} 
              className={`calendar-task-pill ${task.status === 'completed' ? 'completed' : ''}`}
              style={{ borderLeftColor: getCategoryColor(task.category) }}
              title={task.title}
            >
              <span className="cal-task-title">{task.title}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="calendar-container">
      <div className="calendar-header-bar">
        <div className="calendar-title-wrap">
          <CalendarIcon size={22} className="text-cyan" />
          <div>
            <h2>Schedule & Deadlines</h2>
            <p>Visual calendar mapping for your active targets</p>
          </div>
        </div>

        <div className="calendar-nav-controls">
          <span className="current-month-label">{monthNames[month]} {year}</span>
          <div className="nav-btn-group">
            <button onClick={prevMonth} className="nav-btn" title="Previous Month">
              <ChevronLeft size={18} />
            </button>
            <button onClick={() => setCurrentDate(new Date())} className="today-btn-jump">
              Today
            </button>
            <button onClick={nextMonth} className="nav-btn" title="Next Month">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Days of week header */}
      <div className="calendar-grid-wrapper">
        <div className="weekdays-row">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
            <div key={d} className="weekday-header">{d}</div>
          ))}
        </div>

        {/* Calendar Grid Container */}
        <div className="calendar-grid">
          {calendarCells}
        </div>
      </div>
    </div>
  );
}