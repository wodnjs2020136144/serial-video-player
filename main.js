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
  // const port = new SerialPort({ path: 'COM3', baudRate: 9600 });   // mac은 /dev/tty.usbserial-XXXX
  // const parser = port.pipe(new ReadlineParser({ delimiter: '\n' }));
  // parser.on('data', line => {
  //   win.webContents.send('serial', line.trim());    // IPC 전달
  // });

  // 테스트용 TCP 소켓
  const net = require('net');
  const sock = net.connect(20000, '127.0.0.1');
  sock.setEncoding('utf8');
  sock.on('data', line => win.webContents.send('serial', line.trim()));
}

app.whenReady().then(createWindow);