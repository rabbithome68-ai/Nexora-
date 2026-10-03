import { CheckSquare, Columns, Flag, BarChart2, User, Settings, MessageSquare, Sparkles, LayoutDashboard } from 'lucide-react';

export default function Sidebar({ activeTab, setActiveTab, onOpenSettings, onOpenProfile }) {
  return (
    <aside className="sidebar-expanded">
      <div className="sidebar-brand">
        <div className="logo-box">
          <Sparkles size={20} className="logo-icon" />
        </div>
        <h2>TargetEngine</h2>
      </div>

      <div className="sidebar-menu-group">
        <span className="sidebar-label">WORKSPACE</span>
        
        <button 
          className={`sidebar-btn ${activeTab === 'analytics' ? 'active' : ''}`}
          onClick={() => setActiveTab('analytics')}
        >
          <LayoutDashboard size={18} />
          <span>Dashboard</span>
        </button>

        <button 
          className={`sidebar-btn ${activeTab === 'tasks' ? 'active' : ''}`}
          onClick={() => setActiveTab('tasks')}
        >
          <CheckSquare size={18} />
          <span>Active Targets</span>
        </button>

        <button 
          className={`sidebar-btn ${activeTab === 'kanban' ? 'active' : ''}`}
          onClick={() => setActiveTab('kanban')}
        >
          <Columns size={18} />
          <span>Pipeline Board</span>
        </button>

        <button 
          className={`sidebar-btn ${activeTab === 'milestones' ? 'active' : ''}`}
          onClick={() => setActiveTab('milestones')}
        >
          <Flag size={18} />
          <span>Milestones</span>
        </button>
      </div>

      <div className="sidebar-bottom">
        <div className="sidebar-menu-group">
          <span className="sidebar-label">SYSTEM</span>
          
          <button className="sidebar-btn" onClick={onOpenSettings}>
            <Settings size={18} />
            <span>Preferences</span>
          </button>
          
          <button className="sidebar-btn" onClick={() => alert("Telemetry running optimal.")}>
            <MessageSquare size={18} />
            <span>Feedback</span>
          </button>
        </div>

        <div className="user-profile-card" onClick={onOpenProfile}>
          <div className="avatar">
            <User size={16} />
          </div>
          <div className="user-info">
            <strong>Cadence Pilot</strong>
            <span>Pro Plan Active</span>
          </div>
        </div>
      </div>
    </aside>
  );
}