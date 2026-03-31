import { app, BrowserWindow, ipcMain } from 'electron'
import path from 'path'
import { VaultStore } from './vault'
import { ollamaChat, ollamaHealthCheck } from './ollama'
import { watchVault } from './watcher'

let win: BrowserWindow | null = null
const vaultDir = path.join(app.getPath('documents'), 'SmartNotes')
const vault = new VaultStore(vaultDir)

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
  watchVault(vaultDir, win)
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

  ipcMain.handle('ollama:health', () => ollamaHealthCheck())
  ipcMain.handle('ollama:ask', async (_, question: string) => {
    const notes = vault.listNotes()
    let context = ''
    for (const n of notes.slice(0, 10)) {
      const text = vault.readNote(n.id)
      if (text.trim()) context += `--- ${n.title} ---\n${text}\n\n`
    }

    if (!context.trim()) return 'no notes to search through yet. create some notes first.'

    const messages = [
      {
        role: 'system' as const,
        content: 'You answer questions based on the user\'s notes. Be concise. If the notes don\'t contain relevant info, say so.',
      },
      {
        role: 'user' as const,
        content: `My notes:\n\n${context}\n\nQuestion: ${question}`,
      },
    ]

    return ollamaChat('mistral', messages)
  })
}
