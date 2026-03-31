import { contextBridge, ipcRenderer } from 'electron'

contextBridge.exposeInMainWorld('vault', {
  list: () => ipcRenderer.invoke('vault:list'),
  read: (id: string) => ipcRenderer.invoke('vault:read', id),
  write: (id: string, content: string) => ipcRenderer.invoke('vault:write', id, content),
  delete: (id: string) => ipcRenderer.invoke('vault:delete', id),
  create: (title: string) => ipcRenderer.invoke('vault:create', title),
  onChange: (cb: (data: { event: string; id: string }) => void) => {
    ipcRenderer.on('vault:changed', (_, data) => cb(data))
  },
})

contextBridge.exposeInMainWorld('ai', {
  health: () => ipcRenderer.invoke('ollama:health'),
  ask: (q: string) => ipcRenderer.invoke('ollama:ask', q),
})
