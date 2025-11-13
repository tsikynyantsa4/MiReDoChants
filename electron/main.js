const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 900,
    minHeight: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
    icon: path.join(__dirname, '../public/icons/treble-clef.png'),
    title: 'MiReDo - Livre de chants numérique',
  });

  const isDev = !app.isPackaged;
  
  if (isDev) {
    mainWindow.loadURL('http://localhost:5173');
    mainWindow.webContents.openDevTools();
  } else {
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'));
  }
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

ipcMain.handle('get-chants-data', async () => {
  try {
    const dataPath = path.join(__dirname, '../data/chants_base.json');
    const data = fs.readFileSync(dataPath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading chants data:', error);
    return [];
  }
});

ipcMain.handle('get-pdf-path', async (event, pdfName) => {
  try {
    const pdfPath = path.join(__dirname, '../assets/pdfs', pdfName);
    if (fs.existsSync(pdfPath)) {
      return pdfPath;
    }
    return null;
  } catch (error) {
    console.error('Error getting PDF path:', error);
    return null;
  }
});

ipcMain.handle('get-preferences', async () => {
  try {
    const userDataPath = app.getPath('userData');
    const preferencesPath = path.join(userDataPath, 'preferences.json');
    
    if (fs.existsSync(preferencesPath)) {
      const data = fs.readFileSync(preferencesPath, 'utf8');
      return JSON.parse(data);
    }
    
    return {
      theme: 'dark',
      favorites: [],
      zoomMode: 'fit-page',
      lastOpened: null
    };
  } catch (error) {
    console.error('Error reading preferences:', error);
    return {
      theme: 'dark',
      favorites: [],
      zoomMode: 'fit-page',
      lastOpened: null
    };
  }
});

ipcMain.handle('save-preferences', async (event, preferences) => {
  try {
    const userDataPath = app.getPath('userData');
    const preferencesPath = path.join(userDataPath, 'preferences.json');
    
    fs.writeFileSync(preferencesPath, JSON.stringify(preferences, null, 2));
    return { success: true };
  } catch (error) {
    console.error('Error saving preferences:', error);
    return { success: false, error: error.message };
  }
});
