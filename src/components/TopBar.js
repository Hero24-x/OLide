import React, { useState } from 'react';
import { FiMenu, FiSettings, FiPlay, FiPause, FiSquare, FiSave } from 'react-icons/fi';
import { BsSun, BsMoon } from 'react-icons/bs';
import useEditorStore from '../store/editorStore';
import '../styles/components/TopBar.css';

const TopBar = ({ theme, setTheme, onSettingsClick }) => {
  const { isRunning, setIsRunning, addTerminalOutput } = useEditorStore();

  const handleRun = () => {
    setIsRunning(true);
    addTerminalOutput({ type: 'info', message: 'Running program...' });
    // Simulate program execution
    setTimeout(() => {
      addTerminalOutput({ type: 'success', message: 'Program completed successfully!' });
      setIsRunning(false);
    }, 2000);
  };

  const handleStop = () => {
    setIsRunning(false);
    addTerminalOutput({ type: 'warning', message: 'Program stopped by user' });
  };

  return (
    <div className="topbar">
      <div className="topbar-left">
        <h1 className="app-title">⚡ OLide</h1>
      </div>

      <div className="topbar-center">
        <button className="topbar-btn run-btn" onClick={handleRun} disabled={isRunning}>
          <FiPlay /> Run
        </button>
        <button className="topbar-btn build-btn" onClick={handleRun}>
          <FiPlay /> Build
        </button>
        {isRunning && (
          <button className="topbar-btn stop-btn" onClick={handleStop}>
            <FiSquare /> Stop
          </button>
        )}
        <button className="topbar-btn">
          <FiSave /> Save
        </button>
      </div>

      <div className="topbar-right">
        <button className="theme-toggle" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
          {theme === 'dark' ? <BsSun size={20} /> : <BsMoon size={20} />}
        </button>
        <button className="topbar-btn" onClick={onSettingsClick}>
          <FiSettings /> Settings
        </button>
      </div>
    </div>
  );
};

export default TopBar;
