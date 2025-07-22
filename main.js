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

  // 장치에 맞게 포트 이름·보율만 수정하면 됨
  const port   = new SerialPort({ path: 'COM3', baudRate: 9600 });   // mac은 /dev/tty.usbserial-XXXX
  const parser = port.pipe(new ReadlineParser({ delimiter: '\n' }));
  parser.on('data', line => {
    win.webContents.send('serial', line.trim());    // IPC 전달
  });
}

app.whenReady().then(createWindow);