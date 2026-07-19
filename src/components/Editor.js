import React, { useEffect, useState } from 'react';
import Editor from '@monaco-editor/react';
import useEditorStore from '../store/editorStore';
import '../styles/components/Editor.css';

const CodeEditor = () => {
  const { files, currentFile, updateFile } = useEditorStore();
  const [editorValue, setEditorValue] = useState('');
  const [language, setLanguage] = useState('plaintext');

  const activeFile = files.find((f) => f.id === currentFile);

  useEffect(() => {
    if (activeFile) {
      setEditorValue(activeFile.content);
      // Map file extensions to languages
      const langMap = {
        '.olc': 'plaintext',
        '.js': 'javascript',
        '.py': 'python',
        '.json': 'json',
        '.txt': 'plaintext',
      };
      const ext = activeFile.name.substring(activeFile.name.lastIndexOf('.'));
      setLanguage(langMap[ext] || 'plaintext');
    } else {
      setEditorValue('// No file selected\n// Create a new file or open an existing one to start coding!');
      setLanguage('plaintext');
    }
  }, [activeFile]);

  const handleEditorChange = (value) => {
    setEditorValue(value);
    if (activeFile) {
      updateFile(activeFile.id, value);
    }
  };

  const handleEditorMount = (editor, monaco) => {
    // Register custom OlChikiLang syntax highlighting
    monaco.editor.defineTheme('olchiki-dark', {
      base: 'vs-dark',
      inherit: true,
      rules: [
        { token: 'keyword', foreground: '#569cd6' },
        { token: 'string', foreground: '#ce9178' },
        { token: 'comment', foreground: '#6a9955' },
        { token: 'number', foreground: '#b5cea8' },
      ],
      colors: {
        'editor.background': '#1e1e1e',
        'editor.foreground': '#d4d4d4',
        'editor.lineNumbersBackground': '#1e1e1e',
      },
    });
    monaco.editor.setTheme('olchiki-dark');
  };

  return (
    <div className="editor-wrapper">
      <div className="editor-tabs">
        {files.map((file) => (
          <div
            key={file.id}
            className={`editor-tab ${currentFile === file.id ? 'active' : ''}`}
            onClick={() => useEditorStore.getState().setCurrentFile(file.id)}
          >
            <span>{file.name}</span>
            <button className="close-tab">×</button>
          </div>
        ))}
      </div>
      <div className="editor-area">
        <Editor
          height="100%"
          language={language}
          value={editorValue}
          onChange={handleEditorChange}
          onMount={handleEditorMount}
          theme="vs-dark"
          options={{
            minimap: { enabled: true },
            wordWrap: 'on',
            lineNumbers: 'on',
            fontSize: 14,
            fontFamily: "'Fira Code', monospace",
            autoClosingBrackets: 'always',
            autoClosingQuotes: 'always',
            formatOnPaste: true,
            formatOnType: true,
          }}
        />
      </div>
    </div>
  );
};

export default CodeEditor;
