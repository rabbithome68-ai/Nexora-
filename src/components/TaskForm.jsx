import { useState } from 'react';
import { Plus } from 'lucide-react';
import { CATEGORIES } from '../constants/categories';

export default function TaskForm({ onAddTask }) {
  const [input, setInput] = useState('');
  const [priority, setPriority] = useState('medium');
  const [category, setCategory] = useState('study');
  const [dueDate, setDueDate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    onAddTask({
      title: input.trim(),
      priority,
      category,
      dueDate: dueDate || null,
    });

    setInput('');
    setDueDate('');
  };

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <input
        id="task-input"
        type="text"
        placeholder="Add a new target... (Press 'N' to focus)"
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
          <Plus size={16} /> Add
        </button>
      </div>
    </form>
  );
}