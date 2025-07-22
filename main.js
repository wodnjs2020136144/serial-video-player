// main.js
const { app, BrowserWindow } = require('electron');
const path = require('node:path');
const net  = require('net');

function createWindow() {
  const win = new BrowserWindow({
    fullscreen: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false           // ★ 중요: preload에서 require 사용 가능
    },
  });

  win.loadFile('renderer/index.html');
  // win.webContents.openDevTools(); // 필요 시만

  // TCP 소켓(시리얼→TCP 브리지 가정)
  const sock = net.connect(20000, '127.0.0.1');
  sock.setEncoding('utf8');
  sock.on('data', line => win.webContents.send('serial', line.trim()));
}

app.whenReady().then(createWindow);
