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
      <input
        type="text"
        placeholder="Search targets..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-input"
      />

      <div className="category-chips">
        <button
          onClick={() => setCategoryFilter('all')}
          className={`chip-btn ${categoryFilter === 'all' ? 'active' : ''}`}
        >
          All Categories
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            onClick={() => setCategoryFilter(c.id)}
            className={`chip-btn ${categoryFilter === c.id ? 'active' : ''}`}
            style={{
              borderColor: categoryFilter === c.id ? c.color : 'transparent',
              color: categoryFilter === c.id ? c.color : '#94a3b8',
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

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="sort-select"
        >
          <option value="newest">Sort: Newest</option>
          <option value="priority">Sort: Priority</option>
          <option value="dueDate">Sort: Due Date</option>
        </select>
      </div>
    </div>
  );
}