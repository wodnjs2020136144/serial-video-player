// preload.js
const { contextBridge, ipcRenderer } = require('electron');
const path = require('node:path');
const fs   = require('node:fs');

const isDev = process.defaultApp || /node_modules[\\/]electron[\\/]/.test(process.execPath);
const baseDir = isDev
  ? path.resolve(process.cwd())
  : (process.env.PORTABLE_EXECUTABLE_DIR || path.dirname(process.execPath));

const toFileURL = p => 'file://' + p.replace(/\\/g, '/');

// mapping.json 읽기
let mapping = {};
try {
  const p = path.join(baseDir, 'config', 'mapping.json');
  mapping = JSON.parse(fs.readFileSync(p, 'utf8'));
} catch (e) {
  console.error('[preload] mapping.json load error:', e);
}

contextBridge.exposeInMainWorld('cfg', mapping);

contextBridge.exposeInMainWorld('paths', {
  video: n => toFileURL(path.join(baseDir, 'assets', 'video', n)),
  img:   n => toFileURL(path.join(baseDir, 'assets', 'img',   n)),
});

contextBridge.exposeInMainWorld('api', {
  onSerial: cb => ipcRenderer.on('serial', (_, d) => cb(d)),
});

console.log('[preload] baseDir =', baseDir, 'isDev=', isDev);
