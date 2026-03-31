import { app, BrowserWindow, ipcMain } from 'electron'
import path from 'path'
import { VaultStore } from './vault'

let win: BrowserWindow | null = null
const vault = new VaultStore(path.join(app.getPath('documents'), 'SmartNotes'))

function createWindow() {
  win = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 800,
    minHeight: 600,
    titleBarStyle: 'hiddenInset',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  })

  if (process.env.NODE_ENV === 'development') {
    win.loadURL('http://localhost:5173')
  } else {
    win.loadFile(path.join(__dirname, '../renderer/index.html'))
  }
}

app.whenReady().then(() => {
  vault.init()
  registerIPC()
  createWindow()
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow()
})

function registerIPC() {
  ipcMain.handle('vault:list', () => vault.listNotes())
  ipcMain.handle('vault:read', (_, id: string) => vault.readNote(id))
  ipcMain.handle('vault:write', (_, id: string, content: string) => vault.writeNote(id, content))
  ipcMain.handle('vault:delete', (_, id: string) => vault.deleteNote(id))
  ipcMain.handle('vault:create', (_, title: string) => vault.createNote(title))
}
