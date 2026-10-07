import { useEffect } from 'react';
import { X, Volume2, Shield, Database, Sparkles, User } from 'lucide-react';
import './SettingsModal.css';

export default function SettingsModal({ isOpen, onClose, soundEnabled, onToggleSound }) {
  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!isOpen) return null;

  return (
    <div className="settings-overlay" onClick={onClose}>
      <div className="settings-modal" onClick={e => e.stopPropagation()}>
        
        {/* Modal Header */}
        <div className="settings-header">
          <div className="settings-title-wrap">
            <Shield size={20} className="text-cyan" />
            <h3>Workspace Settings</h3>
          </div>
          <button className="settings-close-btn" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="settings-body">
          
          {/* Section: Profile */}
          <div className="settings-section">
            <h4 className="section-title">Pilot Profile</h4>
            <div className="setting-row">
              <div className="setting-info">
                <User size={16} />
                <div>
                  <strong>Manish</strong>
                  <span>Pro Pilot Workspace</span>
                </div>
              </div>
              <span className="status-pill active">Active</span>
            </div>
          </div>

          {/* Section: Audio & Feedback */}
          <div className="settings-section">
            <h4 className="section-title">Audio Feedback</h4>
            <div className="setting-row">
              <div className="setting-info">
                <Volume2 size={16} />
                <div>
                  <strong>Sound Effects</strong>
                  <span>Play audio cues on target completion</span>
                </div>
              </div>
              <label className="switch">
                <input 
                  type="checkbox" 
                  checked={soundEnabled} 
                  onChange={onToggleSound} 
                />
                <span className="slider round"></span>
              </label>
            </div>
          </div>

          {/* Section: Data Management */}
          <div className="settings-section">
            <h4 className="section-title">Data & Storage</h4>
            <div className="setting-row">
              <div className="setting-info">
                <Database size={16} />
                <div>
                  <strong>Local Storage</strong>
                  <span>Targets and milestones are saved automatically</span>
                </div>
              </div>
              <button className="secondary-action-btn" onClick={() => alert('Data backup feature ready.')}>
                Export Data
              </button>
            </div>
          </div>

          {/* Section: App info */}
          <div className="settings-section app-info-section">
            <div className="app-badge-box">
              <Sparkles size={16} className="text-cyan" />
              <span>TargetEngine Enterprise v2.5</span>
            </div>
            <p>Built with React 19, modular components, and custom CSS glassmorphism.</p>
          </div>

        </div>
      </div>
    </div>
  );
}