import { useState } from 'react';
import { Plus } from 'lucide-react';
import { CATEGORIES } from '../../constants/categories';
import './TaskForm.css';

export default function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]?.id || 'frontend');
  const [dueDate, setDueDate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    
    onAddTask({ 
      title: title.trim(), 
      category, 
      dueDate 
    });
    
    setTitle('');
    setDueDate('');
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input 
        type="text" 
        className="main-input" 
        placeholder="What is your next target, Sir?" 
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        autoFocus
      />
      
      <div className="form-controls">
        <div className="control-field">
          <label>Category</label>
          <select 
            className="custom-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {CATEGORIES.map(cat => (
              <option key={cat.id} value={cat.id}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>
        
        <div className="control-field">
          <label>Deadline</label>
          <input 
            type="date" 
            className="date-input"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
        </div>
        
        <button type="submit" className="add-task-btn" disabled={!title.trim()}>
          <Plus size={18} />
          <span>Add Target</span>
        </button>
      </div>
    </form>
  );
}