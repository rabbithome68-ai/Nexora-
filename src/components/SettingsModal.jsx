import { X, Trash2, Download, Volume2, Shield } from 'lucide-react';

export default function SettingsModal({
  isOpen,
  onClose,
  tasks,
  soundEnabled,
  onToggleSound,
  onResetAll,
}) {
  if (!isOpen) return null;

  const exportData = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(tasks, null, 2));
    const dlAnchor = document.createElement('a');
    dlAnchor.setAttribute("href", dataStr);
    dlAnchor.setAttribute("download", `nexora_backup_${new Date().toISOString().split('T')[0]}.json`);
    dlAnchor.click();
  };

  return (
    <div className="palette-backdrop" onClick={onClose}>
      <div className="palette-modal settings-modal" onClick={(e) => e.stopPropagation()}>
        <div className="palette-header">
          <div className="modal-title-wrap">
            <Shield size={18} className="palette-search-icon" />
            <h3>TargetEngine Preferences</h3>
          </div>
          <button onClick={onClose} className="palette-close-btn">
            <X size={16} />
          </button>
        </div>

        <div className="settings-body">
          <div className="setting-row">
            <div>
              <strong>Audio Feedback</strong>
              <p>Play synthetic tone chimes on actions</p>
            </div>
            <button
              onClick={onToggleSound}
              className={`setting-btn ${soundEnabled ? 'btn-active' : ''}`}
            >
              <Volume2 size={16} /> {soundEnabled ? 'Enabled' : 'Muted'}
            </button>
          </div>

          <div className="setting-row">
            <div>
              <strong>Export Targets</strong>
              <p>Download your raw task data as JSON</p>
            </div>
            <button onClick={exportData} className="setting-btn">
              <Download size={16} /> Export JSON
            </button>
          </div>

          <div className="setting-row danger-row">
            <div>
              <strong>Hard Reset Database</strong>
              <p>Purge all local storage tasks and streak logs</p>
            </div>
            <button onClick={onResetAll} className="setting-btn danger-btn">
              <Trash2 size={16} /> Reset
            </button>
          </div>
        </div>

        <div className="palette-footer">
          <span>TargetEngine SaaS Client v2.4</span>
          <span>Engine: React 19 + Vite</span>
        </div>
      </div>
    </div>
  );
}