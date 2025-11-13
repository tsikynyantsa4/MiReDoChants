const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  getChantsData: () => ipcRenderer.invoke('get-chants-data'),
  getPdfPath: (pdfName) => ipcRenderer.invoke('get-pdf-path', pdfName),
  getPreferences: () => ipcRenderer.invoke('get-preferences'),
  savePreferences: (preferences) => ipcRenderer.invoke('save-preferences', preferences),
});
