const { app, BrowserWindow, nativeTheme} = require('electron')

const path = require('node:path')

const createWindow = () => {
  const win = new BrowserWindow({
    width: 500,
    height: 650,
     backgroundColor: 'white',
    titleBarStyle: "default",
    
     webPreferences: {
      preload: path.join(__dirname, 'preload.js')
    },
    icon: "./src/public/img/caixa-registradora.png"
  })

  win.removeMenu()
  win.setMaximizable(false)
  win.setTitle("Contador de dinheiro")
  win.setResizable(false)
  win.loadFile('./src/views/index.html')
}



app.whenReady().then(() => {

  createWindow()
  nativeTheme.themeSource = 'dark'

app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow()
    }
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})