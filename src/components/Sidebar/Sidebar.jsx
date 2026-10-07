import { CheckSquare, Columns, Flag, BarChart2, User, Settings, Calendar } from 'lucide-react';
import './Sidebar.css';

export default function Sidebar({ activeTab, setActiveTab, onOpenSettings, onOpenProfile }) {
  return (
    <aside className="sidebar-expanded">
      <div className="sidebar-brand">
        <div className="logo-box">
          <CheckSquare size={22} className="logo-icon" />
        </div>
        <h2>TargetEngine</h2>
      </div>

      <div className="sidebar-menu-group">
        <div className="sidebar-label">WORKSPACE</div>
        
        <button 
          className={`sidebar-btn ${activeTab === 'tasks' ? 'active' : ''}`}
          onClick={() => setActiveTab('tasks')}
        >
          <CheckSquare size={18} />
          <span>Targets</span>
        </button>
        
        <button 
          className={`sidebar-btn ${activeTab === 'kanban' ? 'active' : ''}`}
          onClick={() => setActiveTab('kanban')}
        >
          <Columns size={18} />
          <span>Board</span>
        </button>
        
        <button 
          className={`sidebar-btn ${activeTab === 'milestones' ? 'active' : ''}`}
          onClick={() => setActiveTab('milestones')}
        >
          <Flag size={18} />
          <span>Milestones</span>
        </button>

        <button 
          className={`sidebar-btn ${activeTab === 'calendar' ? 'active' : ''}`}
          onClick={() => setActiveTab('calendar')}
        >
          <Calendar size={18} />
          <span>Calendar</span>
        </button>
        
        <button 
          className={`sidebar-btn ${activeTab === 'analytics' ? 'active' : ''}`}
          onClick={() => setActiveTab('analytics')}
        >
          <BarChart2 size={18} />
          <span>Analytics</span>
        </button>
      </div>

      <div className="sidebar-bottom">
        <div className="sidebar-menu-group">
          <button className="sidebar-btn" onClick={onOpenSettings}>
            <Settings size={18} />
            <span>Settings</span>
          </button>
        </div>

        <div className="user-profile-card" onClick={onOpenProfile}>
          <div className="avatar">
            <User size={18} />
          </div>
          <div className="user-info">
            <strong>Manish</strong>
            <span>Pro Pilot</span>
          </div>
        </div>
      </div>
    </aside>
  );
}