import React from 'react';
import { FiFile, FiBook, FiBug, FiGitBranch, FiPackage } from 'react-icons/fi';
import '../styles/components/Sidebar.css';

const Sidebar = ({ activePanel, setActivePanel }) => {
  const panels = [
    { id: 'files', icon: FiFile, label: 'Files', title: 'Explorer' },
    { id: 'docs', icon: FiBook, label: 'Docs', title: 'Documentation' },
    { id: 'debug', icon: FiBug, label: 'Debug', title: 'Debugger' },
    { id: 'git', icon: FiGitBranch, label: 'Git', title: 'Source Control' },
    { id: 'packages', icon: FiPackage, label: 'Packages', title: 'Package Manager' },
  ];

  return (
    <div className="sidebar">
      <div className="sidebar-icons">
        {panels.map((panel) => {
          const Icon = panel.icon;
          return (
            <button
              key={panel.id}
              className={`sidebar-icon ${activePanel === panel.id ? 'active' : ''}`}
              onClick={() => setActivePanel(panel.id)}
              title={panel.title}
            >
              <Icon size={24} />
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Sidebar;
