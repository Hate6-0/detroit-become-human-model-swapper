const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
    getSettings: () => ipcRenderer.invoke('get-settings'),
    saveSettings: (settings) => ipcRenderer.invoke('save-settings', settings),
    selectGameFolder: () => ipcRenderer.invoke('select-game-folder'),
    writeGameFile: (data) => ipcRenderer.invoke('write-game-file', data),
    writeBackupFile: (data) => ipcRenderer.invoke('write-backup-file', data)
});