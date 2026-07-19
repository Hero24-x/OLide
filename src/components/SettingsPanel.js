import React, { useState } from 'react';
import { FiX } from 'react-icons/fi';
import '../styles/components/SettingsPanel.css';

const SettingsPanel = ({ onClose }) => {
  const [settings, setSettings] = useState({
    fontSize: 14,
    fontFamily: 'Fira Code',
    theme: 'dark',
    wordWrap: true,
    minimap: true,
    compilerPath: '/usr/bin/olchiki',
    autoSave: true,
    autoSaveInterval: 5000,
  });

  const handleChange = (key, value) => {
    setSettings({ ...settings, [key]: value });
  };

  return (
    <div className="settings-overlay" onClick={onClose}>
      <div className="settings-panel" onClick={(e) => e.stopPropagation()}>
        <div className="settings-header">
          <h2>Settings</h2>
          <button onClick={onClose} className="close-btn">
            <FiX size={24} />
          </button>
        </div>

        <div className="settings-content">
          <div className="settings-section">
            <h3>Editor</h3>
            <div className="setting-item">
              <label>Font Size</label>
              <input
                type="number"
                value={settings.fontSize}
                onChange={(e) => handleChange('fontSize', parseInt(e.target.value))}
                min="10"
                max="24"
              />
            </div>
            <div className="setting-item">
              <label>Font Family</label>
              <select
                value={settings.fontFamily}
                onChange={(e) => handleChange('fontFamily', e.target.value)}
              >
                <option>Fira Code</option>
                <option>Courier New</option>
                <option>Consolas</option>
                <option>Monaco</option>
              </select>
            </div>
            <div className="setting-item">
              <label>
                <input
                  type="checkbox"
                  checked={settings.wordWrap}
                  onChange={(e) => handleChange('wordWrap', e.target.checked)}
                />
                Word Wrap
              </label>
            </div>
            <div className="setting-item">
              <label>
                <input
                  type="checkbox"
                  checked={settings.minimap}
                  onChange={(e) => handleChange('minimap', e.target.checked)}
                />
                Show Minimap
              </label>
            </div>
          </div>

          <div className="settings-section">
            <h3>Compiler</h3>
            <div className="setting-item">
              <label>Compiler Path</label>
              <input
                type="text"
                value={settings.compilerPath}
                onChange={(e) => handleChange('compilerPath', e.target.value)}
                placeholder="/usr/bin/olchiki"
              />
            </div>
          </div>

          <div className="settings-section">
            <h3>Auto Save</h3>
            <div className="setting-item">
              <label>
                <input
                  type="checkbox"
                  checked={settings.autoSave}
                  onChange={(e) => handleChange('autoSave', e.target.checked)}
                />
                Enable Auto Save
              </label>
            </div>
            <div className="setting-item">
              <label>Auto Save Interval (ms)</label>
              <input
                type="number"
                value={settings.autoSaveInterval}
                onChange={(e) => handleChange('autoSaveInterval', parseInt(e.target.value))}
                min="1000"
              />
            </div>
          </div>
        </div>

        <div className="settings-footer">
          <button onClick={onClose} className="save-btn">Save Settings</button>
        </div>
      </div>
    </div>
  );
};

export default SettingsPanel;
