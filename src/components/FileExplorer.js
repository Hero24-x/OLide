import React, { useState } from 'react';
import { FiFolder, FiFile, FiPlus, FiFolderPlus, FiChevronRight, FiChevronDown } from 'react-icons/fi';
import useEditorStore from '../store/editorStore';
import '../styles/components/FileExplorer.css';

const FileExplorer = () => {
  const { files, addFile, setCurrentFile } = useEditorStore();
  const [expandedFolders, setExpandedFolders] = useState(new Set());
  const [showNewFileDialog, setShowNewFileDialog] = useState(false);
  const [newFileName, setNewFileName] = useState('');

  const toggleFolder = (folder) => {
    const newExpanded = new Set(expandedFolders);
    if (newExpanded.has(folder)) {
      newExpanded.delete(folder);
    } else {
      newExpanded.add(folder);
    }
    setExpandedFolders(newExpanded);
  };

  const handleCreateFile = () => {
    if (newFileName.trim()) {
      addFile({
        id: Date.now(),
        name: newFileName,
        path: `src/${newFileName}`,
        content: '',
        language: newFileName.endsWith('.olc') ? 'olchiki' : 'text',
      });
      setNewFileName('');
      setShowNewFileDialog(false);
    }
  };

  return (
    <div className="file-explorer">
      <div className="explorer-header">
        <h3>Project Explorer</h3>
        <div className="explorer-actions">
          <button title="New File" onClick={() => setShowNewFileDialog(true)}>
            <FiPlus size={16} />
          </button>
          <button title="New Folder">
            <FiFolderPlus size={16} />
          </button>
        </div>
      </div>

      {showNewFileDialog && (
        <div className="new-file-dialog">
          <input
            type="text"
            placeholder="Enter filename (e.g., main.olc)"
            value={newFileName}
            onChange={(e) => setNewFileName(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleCreateFile()}
            autoFocus
          />
          <div className="dialog-actions">
            <button onClick={handleCreateFile}>Create</button>
            <button onClick={() => setShowNewFileDialog(false)}>Cancel</button>
          </div>
        </div>
      )}

      <div className="file-tree">
        <div className="tree-item">
          <button onClick={() => toggleFolder('src')} className="folder-toggle">
            {expandedFolders.has('src') ? <FiChevronDown /> : <FiChevronRight />}
            <FiFolder size={16} />
            <span>src</span>
          </button>
          {expandedFolders.has('src') && (
            <div className="tree-children">
              {files.map((file) => (
                <div
                  key={file.id}
                  className="tree-item file-item"
                  onClick={() => setCurrentFile(file.id)}
                >
                  <FiFile size={16} />
                  <span>{file.name}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FileExplorer;
