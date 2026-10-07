import { Sparkles } from 'lucide-react';
import TaskItem from '../TaskItem/TaskItem';
import './TaskList.css';

export default function TaskList({ tasks, onToggleStatus, onDeleteTask }) {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon-wrap">
          <Sparkles size={32} className="sparkle-icon" />
        </div>
        <h3>No Targets Found</h3>
        <p>Your workspace is clear. Add a new target to begin.</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      {tasks.map(task => (
        <TaskItem 
          key={task.id} 
          task={task} 
          onToggleStatus={onToggleStatus}
          onDeleteTask={onDeleteTask}
        />
      ))}
    </div>
  );
}