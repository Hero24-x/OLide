import React, { useRef, useEffect } from 'react';
import { FiTrash2, FiDownload } from 'react-icons/fi';
import useEditorStore from '../store/editorStore';
import '../styles/components/Terminal.css';

const Terminal = () => {
  const { terminalOutput, clearTerminal } = useEditorStore();
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [terminalOutput]);

  const getOutputClass = (output) => {
    if (typeof output === 'string') return 'output-text';
    switch (output.type) {
      case 'error':
        return 'output-error';
      case 'warning':
        return 'output-warning';
      case 'success':
        return 'output-success';
      case 'info':
        return 'output-info';
      default:
        return 'output-text';
    }
  };

  return (
    <div className="terminal-container">
      <div className="terminal-header">
        <h4>Output / Terminal</h4>
        <div className="terminal-actions">
          <button title="Download Log">
            <FiDownload size={16} />
          </button>
          <button title="Clear" onClick={clearTerminal}>
            <FiTrash2 size={16} />
          </button>
        </div>
      </div>
      <div className="terminal-content">
        {terminalOutput.length === 0 ? (
          <div className="terminal-placeholder">
            <p>Output will appear here when you run your program</p>
          </div>
        ) : (
          terminalOutput.map((output, index) => (
            <div key={index} className={`terminal-line ${getOutputClass(output)}`}>
              {typeof output === 'string' ? output : output.message}
            </div>
          ))
        )}
        <div ref={endRef} />
      </div>
    </div>
  );
};

export default Terminal;
