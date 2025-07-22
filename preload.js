// preload.js
const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('api', {
  onSerial: cb => ipcRenderer.on('serial', (_, d) => cb(d)),
});