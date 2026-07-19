import React, { useState } from 'react';
import './styles/App.css';
import Sidebar from './components/Sidebar';
import Editor from './components/Editor';
import Terminal from './components/Terminal';
import TopBar from './components/TopBar';
import FileExplorer from './components/FileExplorer';
import DocumentationPanel from './components/DocumentationPanel';
import DebugPanel from './components/DebugPanel';
import SettingsPanel from './components/SettingsPanel';
import useEditorStore from './store/editorStore';

function App() {
  const [activePanel, setActivePanel] = useState('files');
  const [theme, setTheme] = useState('dark');
  const [showSettings, setShowSettings] = useState(false);
  const { currentFile } = useEditorStore();

  return (
    <div className={`app-container theme-${theme}`}>
      <TopBar theme={theme} setTheme={setTheme} onSettingsClick={() => setShowSettings(true)} />
      
      <div className="main-layout">
        <Sidebar activePanel={activePanel} setActivePanel={setActivePanel} />
        
        <div className="sidebar-content">
          {activePanel === 'files' && <FileExplorer />}
          {activePanel === 'docs' && <DocumentationPanel />}
          {activePanel === 'debug' && <DebugPanel />}
        </div>

        <div className="editor-container">
          <Editor />
          <Terminal />
        </div>
      </div>

      {showSettings && <SettingsPanel onClose={() => setShowSettings(false)} />}
    </div>
  );
}

export default App;
