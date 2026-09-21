import { CheckSquare, BarChart2, User, Settings, Sparkles, MessageSquare } from 'lucide-react';

export default function Sidebar({ activeTab, setActiveTab, onOpenSettings, onOpenProfile }) {
  return (
    <aside className="sidebar-dock">
      <div className="dock-top">
        <button 
          className={`dock-btn ${activeTab === 'tasks' ? 'active' : ''}`}
          onClick={() => setActiveTab('tasks')}
          title="Targets Backlog"
        >
          <CheckSquare size={18} />
        </button>

        <button 
          className={`dock-btn ${activeTab === 'analytics' ? 'active' : ''}`}
          onClick={() => setActiveTab('analytics')}
          title="Sprint Analytics"
        >
          <BarChart2 size={18} />
        </button>

        <button 
          className={`dock-btn ${activeTab === 'profile' ? 'active' : ''}`}
          onClick={onOpenProfile}
          title="Cadence Profile"
        >
          <User size={18} />
        </button>
      </div>

      <div className="dock-bottom">
        <button 
          className="dock-btn" 
          title="Send Feedback"
          onClick={() => alert("Feedback logged: Nexora Client is operating in optimal performance mode.")}
        >
          <MessageSquare size={16} />
        </button>
        <button 
          className="dock-btn" 
          title="System Settings"
          onClick={onOpenSettings}
        >
          <Settings size={18} />
        </button>
      </div>
    </aside>
  );
}