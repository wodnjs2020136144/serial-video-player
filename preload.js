// preload.js
const { contextBridge, ipcRenderer } = require('electron');
const path = require('node:path');

const isDev = process.defaultApp || /node_modules[\\/]electron[\\/]/.test(process.execPath);
// dev → 프로젝트 루트(assets가 있는 곳).  build → exe 폴더(또는 portable dir)
const baseDir = isDev
  ? path.resolve(process.cwd())                                  // npm start 시 현재 프로젝트 루트
  : (process.env.PORTABLE_EXECUTABLE_DIR || path.dirname(process.execPath));

const toFileURL = p => 'file://' + p.replace(/\\/g, '/');

contextBridge.exposeInMainWorld('paths', {
  video: n => toFileURL(path.join(baseDir, 'assets', 'video', n)),
  img:   n => toFileURL(path.join(baseDir, 'assets', 'img',   n)),
});

contextBridge.exposeInMainWorld('api', {
  onSerial: cb => ipcRenderer.on('serial', (_, d) => cb(d)),
});

console.log('[preload] baseDir =', baseDir, ' isDev=', isDev);
