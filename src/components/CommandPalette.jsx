import { useEffect, useRef } from 'react';
import { Search, Plus, CheckCircle, Tag, X } from 'lucide-react';
import { CATEGORIES } from '../constants/categories';

export default function CommandPalette({
  isOpen,
  onClose,
  search,
  setSearch,
  filteredTasks,
  onToggleTask,
  onSelectCategory,
}) {
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="palette-backdrop" onClick={onClose}>
      <div className="palette-modal" onClick={(e) => e.stopPropagation()}>
        <div className="palette-header">
          <Search size={18} className="palette-search-icon" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Type a command or target title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="palette-input"
          />
          <button onClick={onClose} className="palette-close-btn">
            <X size={16} />
          </button>
        </div>

        <div className="palette-body">
          {/* Quick Categories */}
          <div className="palette-section">
            <span className="palette-section-title">Jump to Category</span>
            <div className="palette-chips">
              {CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  onClick={() => {
                    onSelectCategory(c.id);
                    onClose();
                  }}
                  className="palette-chip-btn"
                  style={{ color: c.color }}
                >
                  <Tag size={12} />
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          {/* Search Results */}
          <div className="palette-section">
            <span className="palette-section-title">Matching Targets</span>
            {filteredTasks.length === 0 ? (
              <p className="palette-empty">No results match your prompt.</p>
            ) : (
              <div className="palette-list">
                {filteredTasks.slice(0, 5).map((task) => (
                  <div
                    key={task.id}
                    className="palette-item"
                    onClick={() => {
                      onToggleTask(task.id);
                    }}
                  >
                    <div className="palette-item-left">
                      <CheckCircle
                        size={15}
                        className={task.completed ? 'palette-check-done' : 'palette-check'}
                      />
                      <span className={task.completed ? 'palette-title-done' : ''}>
                        {task.title}
                      </span>
                    </div>
                    <span className="palette-cat-tag">{task.category}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="palette-footer">
          <span><kbd>Esc</kbd> to exit</span>
          <span>Click item to toggle status</span>
        </div>
      </div>
    </div>
  );
}