// main.js
const { app, BrowserWindow } = require('electron');
const path = require('path');
const { SerialPort, ReadlineParser } = require('serialport');

function createWindow() {
  const win = new BrowserWindow({
    fullscreen: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
    },
  });
  win.loadFile('renderer/index.html');

  // TCP 소켓
  const net = require('net');
  const sock = net.connect(20000, '127.0.0.1');
  sock.setEncoding('utf8');
  sock.on('data', line => win.webContents.send('serial', line.trim()));
}

app.whenReady().then(createWindow);