import { useState, useEffect, useRef } from 'react';
import { Search, Command, ArrowRight, CheckCircle2, Circle } from 'lucide-react';
import { CATEGORIES } from '../../constants/categories';
import './CommandPalette.css';

export default function CommandPalette({ isOpen, onClose, tasks = [], onSelectTask }) {
  const [searchQuery, setSearchQuery] = useState('');
  const inputRef = useRef(null);

  // Auto-focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 10);
      setSearchQuery('');
    }
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!isOpen) return null;

  const filteredTasks = tasks.filter(task => 
    task.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getCategoryColor = (catId) => {
    const cat = CATEGORIES.find(c => c.id === catId);
    return cat ? cat.color : '#8493a8';
  };

  return (
    <div className="command-palette-overlay" onClick={onClose}>
      <div className="command-palette-modal" onClick={e => e.stopPropagation()}>
        
        {/* Search Header */}
        <div className="palette-header">
          <Search size={20} className="palette-search-icon" />
          <input 
            ref={inputRef}
            type="text" 
            className="palette-input"
            placeholder="Search targets, milestones, or categories..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <div className="palette-esc-hint" onClick={onClose}>ESC</div>
        </div>

        {/* Results Body */}
        <div className="palette-body">
          {searchQuery && filteredTasks.length === 0 ? (
            <div className="palette-empty">
              <p>No results found for "{searchQuery}"</p>
            </div>
          ) : (
            <div className="palette-results">
              <div className="palette-section-title">Targets</div>
              {filteredTasks.slice(0, 6).map(task => (
                <div 
                  key={task.id} 
                  className="palette-item"
                  onClick={() => {
                    if (onSelectTask) onSelectTask(task);
                    onClose();
                  }}
                >
                  <div className="palette-item-left">
                    {task.status === 'completed' ? (
                      <CheckCircle2 size={16} className="text-green" />
                    ) : (
                      <Circle size={16} className="text-muted" />
                    )}
                    <span className={`palette-item-title ${task.status === 'completed' ? 'completed' : ''}`}>
                      {task.title}
                    </span>
                  </div>
                  <div className="palette-item-right">
                    <span 
                      className="palette-cat-badge" 
                      style={{ 
                        color: getCategoryColor(task.category),
                        borderColor: getCategoryColor(task.category) 
                      }}
                    >
                      {task.category}
                    </span>
                    <ArrowRight size={14} className="palette-enter-icon" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        
        {/* Footer Hints */}
        <div className="palette-footer">
          <div className="palette-shortcut">
            <Command size={12} />
            <span>Navigate</span>
          </div>
          <div className="palette-shortcut">
            <span className="key-box">↵</span>
            <span>Open</span>
          </div>
        </div>
      </div>
    </div>
  );
}