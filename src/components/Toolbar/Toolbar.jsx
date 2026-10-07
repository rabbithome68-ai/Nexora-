import { Search, SlidersHorizontal, Command } from 'lucide-react';
import { CATEGORIES } from '../../constants/categories';
import './Toolbar.css';

export default function Toolbar({ 
  searchQuery, 
  setSearchQuery, 
  filterStatus, 
  setFilterStatus, 
  sortBy, 
  setSortBy,
  selectedCategory,
  setSelectedCategory
}) {
  return (
    <div className="toolbar">
      {/* Top Row: Search & Actions */}
      <div className="toolbar-actions">
        <div className="search-box">
          <Search size={16} className="search-icon" />
          <input 
            type="text" 
            className="search-input"
            placeholder="Search targets..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button className="clear-search-btn" onClick={() => setSearchQuery('')}>
              &times;
            </button>
          )}
          <div className="shortcut-hint">
            <Command size={12} />
            <span>K</span>
          </div>
        </div>

        <div className="right-controls">
          <div className="filter-tabs">
            {['all', 'active', 'completed'].map(status => (
              <button 
                key={status}
                className={`tab-btn ${filterStatus === status ? 'active' : ''}`}
                onClick={() => setFilterStatus(status)}
              >
                {status}
              </button>
            ))}
          </div>

          <div className="sort-wrapper">
            <SlidersHorizontal size={14} className="sort-icon" />
            <select 
              className="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="date-desc">Newest First</option>
              <option value="date-asc">Oldest First</option>
              <option value="deadline">Deadline</option>
            </select>
          </div>
        </div>
      </div>

      {/* Bottom Row: Category Filter Chips */}
      <div className="category-chips">
        <button 
          className={`chip-btn ${selectedCategory === 'all' ? 'active' : ''}`}
          onClick={() => setSelectedCategory('all')}
        >
          All Categories
        </button>
        {CATEGORIES.map(cat => (
          <button 
            key={cat.id}
            className={`chip-btn ${selectedCategory === cat.id ? 'active' : ''}`}
            onClick={() => setSelectedCategory(cat.id)}
            style={{ 
              '--chip-color': cat.color,
              borderColor: selectedCategory === cat.id ? cat.color : 'var(--border-color)',
              color: selectedCategory === cat.id ? '#fff' : 'var(--text-muted)'
            }}
          >
            {cat.label}
          </button>
        ))}
      </div>
    </div>
  );
}