# OLide - OlChikiLang IDE

![OLide Logo](./public/logo.png)

## Overview

OLide is a professional, full-featured Integrated Development Environment (IDE) designed specifically for the OlChikiLang programming language. It provides developers with a modern, intuitive interface for writing, running, debugging, and managing OlChikiLang programs.

## Features

### Core IDE Features

#### 1. **Code Editor**
- Modern Monaco Editor integration
- Syntax highlighting for OlChikiLang
- Line numbers and auto indentation
- Code formatting and bracket matching
- Search and replace functionality
- Multiple tabs for file management
- Dark theme support (with light theme option)

#### 2. **Project Management**
- Create new OlChikiLang projects
- Open existing projects
- Save projects
- File explorer with folder management
- Support for `.olc` files
- Recent projects list
- Project templates

#### 3. **OlChikiLang Integration**
- Connect with OlChikiLang compiler/interpreter
- Run OlChikiLang code
- Stop program execution
- Select compiler path
- Automatic language detection
- Version information display

#### 4. **Run System**
- Run current file
- Run complete project
- Build project
- Execution status indicator
- Output display in terminal

#### 5. **Terminal / Console**
- Integrated terminal
- Program output window
- Error messages with line numbers
- Input support
- Clear console button
- Download log functionality

#### 6. **Error Detection**
- Syntax error highlighting
- Error messages with context
- Line and column number display
- Warning system
- Code suggestions

#### 7. **Auto Completion**
- OlChikiLang keyword suggestions
- Function suggestions
- Variable suggestions
- Code snippets

#### 8. **Debugger System**
- Breakpoint management
- Step-by-step execution
- Variable viewer
- Debug console
- Pause and continue execution
- Call stack display

#### 9. **Documentation Panel**
- OlChikiLang documentation viewer
- Keyword reference
- Built-in functions documentation
- Code examples
- Searchable documentation

#### 10. **Package Manager**
- Install libraries
- Remove packages
- Update packages
- Package search system
- Package information viewer

#### 11. **Git Integration**
- Git repository support
- Commit functionality
- Push/Pull operations
- Branch management
- Commit history

#### 12. **Settings**
- Theme selection (Dark/Light)
- Font customization
- Editor settings (word wrap, minimap)
- Compiler settings
- Keyboard shortcuts
- Auto-save configuration

#### 13. **AI Assistant**
- AI coding help
- Code explanation
- Bug detection
- Code generation
- Convert ideas into OlChikiLang code
- Documentation generation

#### 14. **Security Features**
- Safe code execution
- Sandbox mode
- Permission control
- File access protection

#### 15. **User Interface**
- Professional developer UI
- Sidebar navigation
- Toolbar with quick actions
- Status bar
- Activity panel
- Responsive design

## Tech Stack

- **Frontend Framework**: React 18.2
- **Code Editor**: Monaco Editor
- **Desktop Framework**: Electron
- **State Management**: Zustand
- **Styling**: CSS3
- **HTTP Client**: Axios
- **Utilities**: React Router, Lucide React Icons

## Installation

```bash
# Clone the repository
git clone https://github.com/Hero24-x/OLide.git
cd OLide

# Install dependencies
npm install

# Start development server
npm start

# Run Electron app (in another terminal)
npm run electron

# Or run both together
npm run dev
```

## Building

```bash
# Build the React app
npm run build

# Build Electron app
npm run electron-build
```

## Project Structure

```
OLide/
├── src/
│   ├── components/
│   │   ├── TopBar.js
│   │   ├── Sidebar.js
│   │   ├── FileExplorer.js
│   │   ├── Editor.js
│   │   ├── Terminal.js
│   │   ├── DocumentationPanel.js
│   │   ├── DebugPanel.js
│   │   └── SettingsPanel.js
│   ├── services/
│   │   ├── compilerService.js
│   │   ├── fileService.js
│   │   ├── projectService.js
│   │   ├── gitService.js
│   │   └── packageService.js
│   ├── store/
│   │   └── editorStore.js
│   ├── styles/
│   │   ├── index.css
│   │   ├── App.css
│   │   └── components/
│   ├── App.js
│   └── index.js
├── public/
│   └── index.html
├── main.js
├── preload.js
├── package.json
└── README.md
```

## Usage

### Creating a New Project

1. Click "New Project" or press `Ctrl+N`
2. Select a project template
3. Choose project location
4. Start coding!

### Running Your Code

1. Click the "Run" button in the top bar
2. View output in the terminal
3. Use "Stop" button to halt execution

### Debugging

1. Set breakpoints by clicking on line numbers
2. Click "Debug" in the Debugger panel
3. Step through code using Step Over/Into buttons
4. View variables and call stack

### Using Git

1. Initialize repository from Git panel
2. Make changes to your files
3. Commit changes with messages
4. Push to remote repository

## Services

### Compiler Service

Handles compilation and execution of OlChikiLang code:

```javascript
compilerService.compile(code, filePath);
compilerService.run(code);
compilerService.debug(code);
```

### File Service

Manages file operations:

```javascript
fileService.createFile(name, path, content);
fileService.openFile(filePath);
fileService.saveFile(filePath, content);
fileService.deleteFile(filePath);
```

### Project Service

Handles project management:

```javascript
projectService.createProject(name, path, template);
projectService.openProject(projectPath);
projectService.saveProject(project);
projectService.getRecentProjects();
```

### Git Service

Manages git operations:

```javascript
gitService.commit(message, files);
gitService.push();
gitService.pull();
gitService.createBranch(branchName);
```

### Package Service

Handles package management:

```javascript
packageService.searchPackages(query);
packageService.installPackage(packageName);
packageService.removePackage(packageName);
packageService.updatePackage(packageName);
```

## State Management

OLide uses Zustand for state management. The main store is `editorStore.js` which maintains:

- Current file and project
- Open files list
- Terminal output
- Breakpoints and debug variables
- Run state

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl+N` | New Project |
| `Ctrl+O` | Open Project |
| `Ctrl+S` | Save File |
| `Ctrl+Alt+R` | Run Program |
| `Ctrl+Alt+B` | Build Project |
| `F5` | Run |
| `F6` | Debug |
| `F10` | Step Over |
| `F11` | Step Into |

## Configuration

### Compiler Configuration

Set compiler path in Settings:
1. Open Settings (Ctrl+,)
2. Go to "Compiler" section
3. Enter path to OlChikiLang compiler
4. Save settings

### Editor Configuration

Customize editor in Settings:
- Font size (10-24px)
- Font family
- Word wrap
- Minimap visibility
- Auto-save interval

## Contributing

We welcome contributions! Please feel free to submit a Pull Request.

## Future Enhancements

- Cloud IDE version
- Online code sharing platform
- Real-time collaboration
- Plugin marketplace
- Mobile app sync
- AI-powered coding assistant
- Community library integration

## License

MIT License - See LICENSE file for details

## Support

For issues, questions, or suggestions, please create an issue on GitHub.

## Credits

OLide is developed by the OlChikiLang community.

---

**Happy Coding! 🚀**
