const { contextBridge } = require('electron');
contextBridge.exposeInMainWorld('api', {});   // 일단 빈 브리지