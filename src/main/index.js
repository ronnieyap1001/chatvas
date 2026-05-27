import { app, BrowserWindow, shell } from 'electron'
import { join } from 'path'

let mainWindow

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    title: 'Chatvas – Claude Canvas',
    backgroundColor: '#0f0f1a',
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      webviewTag: true,
      contextIsolation: true,
      nodeIntegration: false
    }
  })

  if (process.env['ELECTRON_RENDERER_URL']) {
    mainWindow.loadURL(process.env['ELECTRON_RENDERER_URL'])
  } else {
    mainWindow.loadFile(join(__dirname, '../renderer/index.html'))
  }
}

app.on('web-contents-created', (_event, contents) => {
  if (contents.getType() === 'webview') {
    contents.setWindowOpenHandler(({ url }) => {
      if (mainWindow && !mainWindow.isDestroyed()) {
        mainWindow.webContents.send('new-branch', {
          url,
          sourceWebContentsId: contents.id
        })
      }
      return { action: 'deny' }
    })

    contents.on('will-navigate', (event, url) => {
      const parsed = new URL(url)
      const allowedHosts = [
        'claude.ai',
        'accounts.google.com',
        'login.microsoftonline.com',
        'appleid.apple.com',
        'clerk.accounts.dev',
        'accounts.anthropic.com'
      ]
      const isAllowed = allowedHosts.some(
        (h) => parsed.hostname === h || parsed.hostname.endsWith('.' + h)
      )
      if (!isAllowed) {
        event.preventDefault()
        shell.openExternal(url)
      }
    })
  }
})

app.whenReady().then(createWindow)

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow()
})
