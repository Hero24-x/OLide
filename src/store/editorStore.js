import { create } from 'zustand';

const useEditorStore = create((set) => ({
  files: [],
  currentFile: null,
  projects: [],
  currentProject: null,
  terminalOutput: [],
  breakpoints: [],
  variables: {},
  isRunning: false,
  isDebugging: false,
  recentProjects: [],

  // File operations
  addFile: (file) => set((state) => ({
    files: [...state.files, file],
  })),
  removeFile: (fileId) => set((state) => ({
    files: state.files.filter((f) => f.id !== fileId),
  })),
  updateFile: (fileId, content) => set((state) => ({
    files: state.files.map((f) =>
      f.id === fileId ? { ...f, content } : f
    ),
  })),
  setCurrentFile: (fileId) => set({ currentFile: fileId }),

  // Project operations
  createProject: (project) => set((state) => ({
    projects: [...state.projects, project],
    currentProject: project.id,
  })),
  openProject: (projectId) => set({ currentProject: projectId }),
  addRecentProject: (project) => set((state) => ({
    recentProjects: [project, ...state.recentProjects.slice(0, 9)],
  })),

  // Terminal operations
  addTerminalOutput: (output) => set((state) => ({
    terminalOutput: [...state.terminalOutput, output],
  })),
  clearTerminal: () => set({ terminalOutput: [] }),

  // Debugging operations
  addBreakpoint: (fileId, line) => set((state) => ({
    breakpoints: [...state.breakpoints, { fileId, line }],
  })),
  removeBreakpoint: (fileId, line) => set((state) => ({
    breakpoints: state.breakpoints.filter((b) => !(b.fileId === fileId && b.line === line)),
  })),
  setVariables: (variables) => set({ variables }),
  setIsRunning: (isRunning) => set({ isRunning }),
  setIsDebugging: (isDebugging) => set({ isDebugging }),
}));

export default useEditorStore;
