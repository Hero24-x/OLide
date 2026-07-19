import React, { useState } from 'react';
import { FiPlay, FiPause, FiSkipForward, FiSkipBack } from 'react-icons/fi';
import useEditorStore from '../store/editorStore';
import '../styles/components/DebugPanel.css';

const DebugPanel = () => {
  const { breakpoints, variables, isDebugging, setIsDebugging } = useEditorStore();
  const [callStack, setCallStack] = useState([
    'main()',
    'processData()',
    'validateInput()',
  ]);

  const handleDebugStart = () => {
    setIsDebugging(!isDebugging);
  };

  return (
    <div className="debug-panel">
      <div className="debug-header">
        <h3>Debugger</h3>
        <div className="debug-controls">
          <button title="Continue" onClick={handleDebugStart}>
            {isDebugging ? <FiPause size={16} /> : <FiPlay size={16} />}
          </button>
          <button title="Step Over">
            <FiSkipForward size={16} />
          </button>
          <button title="Step Into">
            <FiSkipBack size={16} />
          </button>
        </div>
      </div>

      <div className="debug-sections">
        <div className="debug-section">
          <h4>Breakpoints ({breakpoints.length})</h4>
          <div className="breakpoints-list">
            {breakpoints.length === 0 ? (
              <p className="empty-message">No breakpoints set</p>
            ) : (
              breakpoints.map((bp, idx) => (
                <div key={idx} className="breakpoint-item">
                  <span>File: {bp.fileId}</span>
                  <span>Line: {bp.line}</span>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="debug-section">
          <h4>Variables</h4>
          <div className="variables-list">
            {Object.entries(variables).length === 0 ? (
              <p className="empty-message">No variables to display</p>
            ) : (
              Object.entries(variables).map(([name, value]) => (
                <div key={name} className="variable-item">
                  <span className="var-name">{name}</span>
                  <span className="var-value">: {JSON.stringify(value)}</span>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="debug-section">
          <h4>Call Stack</h4>
          <div className="call-stack">
            {callStack.map((call, idx) => (
              <div key={idx} className="stack-item">
                <span className="stack-depth">{idx}</span>
                <span className="stack-call">{call}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DebugPanel;
