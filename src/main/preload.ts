import { contextBridge, ipcRenderer } from 'electron'

contextBridge.exposeInMainWorld('vault', {
  list: () => ipcRenderer.invoke('vault:list'),
  read: (id: string) => ipcRenderer.invoke('vault:read', id),
  write: (id: string, content: string) => ipcRenderer.invoke('vault:write', id, content),
  delete: (id: string) => ipcRenderer.invoke('vault:delete', id),
  create: (title: string) => ipcRenderer.invoke('vault:create', title),
})
