// preload.js
const { contextBridge, ipcRenderer } = require('electron');
const path = require('node:path');
const fs   = require('node:fs');

const isDev  = process.defaultApp || /node_modules[\\/]electron[\\/]/.test(process.execPath);
const baseDir= isDev
  ? path.resolve(process.cwd())
  : (process.env.PORTABLE_EXECUTABLE_DIR || path.dirname(process.execPath));

const toFileURL = p => 'file://' + p.replace(/\\/g, '/');

let mapping = {};
try {
  // 1) exe 옆 (extraResources) 시나리오
  const p1 = path.join(baseDir, 'config', 'mapping.json');
  if (fs.existsSync(p1)) {
    mapping = JSON.parse(fs.readFileSync(p1, 'utf8'));
  } else {
    // 2) asar 내부에 포함된 시나리오
    const p2 = path.join(__dirname, 'config', 'mapping.json');
    mapping = require(p2);
  }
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
