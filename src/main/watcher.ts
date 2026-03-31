import chokidar from 'chokidar'
import path from 'path'
import { BrowserWindow } from 'electron'

export function watchVault(vaultDir: string, win: BrowserWindow | null) {
  const watcher = chokidar.watch(path.join(vaultDir, '*.md'), {
    ignoreInitial: true,
    awaitWriteFinish: { stabilityThreshold: 500 },
  })

  watcher.on('all', (event, filePath) => {
    const id = path.basename(filePath, '.md')
    if (win && !win.isDestroyed()) {
      win.webContents.send('vault:changed', { event, id })
    }
  })

  return watcher
}
