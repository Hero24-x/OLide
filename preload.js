const { contextBridge, ipcMain } = require('electron');

contextBridge.exposeInMainWorld('electron', {
  sendMessage: (channel, args) => {
    // Only allow certain channels
    const validChannels = [
      'run-code',
      'compile-code',
      'open-file',
      'save-file',
      'create-project',
    ];
    if (validChannels.includes(channel)) {
      // Implementation
    }
  },
});
