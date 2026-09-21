import { Search, SlidersHorizontal, Command } from 'lucide-react';
import { CATEGORIES } from '../constants/categories';

export default function Toolbar({
  search,
  setSearch,
  categoryFilter,
  setCategoryFilter,
  statusFilter,
  setStatusFilter,
  sortBy,
  setSortBy,
}) {
  return (
    <div className="toolbar">
      <div className="search-box">
        <Search size={16} className="search-icon" />
        <input
          id="search-input"
          type="text"
          placeholder="Search targets..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
        {search ? (
          <button onClick={() => setSearch('')} className="clear-search-btn">
            &times;
          </button>
        ) : (
          <div className="kbd-badge" title="Press Ctrl+K or / to search">
            <Command size={11} />
            <span>K</span>
          </div>
        )}
      </div>

      <div className="category-chips">
        <button
          onClick={() => setCategoryFilter('all')}
          className={`chip-btn ${categoryFilter === 'all' ? 'active' : ''}`}
        >
          All
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            onClick={() => setCategoryFilter(c.id)}
            className={`chip-btn ${categoryFilter === c.id ? 'active' : ''}`}
            style={{
              borderColor: categoryFilter === c.id ? c.color : 'transparent',
              color: categoryFilter === c.id ? c.color : '#94a3b8',
              backgroundColor: categoryFilter === c.id ? `${c.color}15` : 'transparent',
            }}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="toolbar-actions">
        <div className="filter-tabs">
          {['all', 'active', 'completed'].map((f) => (
            <button
              key={f}
              onClick={() => setStatusFilter(f)}
              className={`tab-btn ${statusFilter === f ? 'active' : ''}`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="sort-wrapper">
          <SlidersHorizontal size={14} className="sort-icon" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="sort-select"
          >
            <option value="newest">Newest</option>
            <option value="priority">Priority</option>
            <option value="dueDate">Due Date</option>
          </select>
        </div>
      </div>
    </div>
  );
}