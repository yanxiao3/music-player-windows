'use strict';

const { contextBridge, ipcRenderer, webUtils } = require('electron');

async function minimizeWindow() {
  let fullscreen = false;
  try {
    fullscreen = await ipcRenderer.invoke('window:is-fullscreen');
  } catch { /* use the windowed animation if the state query is unavailable */ }
  let animation = null;
  const root = document.getElementById('root');
  if (!fullscreen && root && typeof root.animate === 'function') {
    animation = root.animate(
      [{ transform: 'scale(1)' }, { transform: 'scale(0.94)' }],
      {
        duration: 200,
        easing: 'cubic-bezier(0.65, 0, 0.35, 1)',
        fill: 'forwards',
      },
    );
  }
  try {
    return await ipcRenderer.invoke('window:minimize');
  } finally {
    if (animation) animation.cancel();
  }
}

async function callNetease(channel, ...args) {
  const r = await ipcRenderer.invoke(channel, ...args);
  if (!r || r.ok !== true) {
    const err = new Error((r && r.error) || '请求失败');
    if (r && r.needLogin) err.needLogin = true;
    if (r && r.code) err.code = r.code;
    throw err;
  }
  return r.data;
}

contextBridge.exposeInMainWorld('electronAPI', {
  // 窗口控制（无边框全屏）
  window: {
    minimize: minimizeWindow,
    close: () => ipcRenderer.invoke('window:close'),
    toggleFullscreen: () => ipcRenderer.invoke('window:toggle-fullscreen'),
    isFullscreen: () => ipcRenderer.invoke('window:is-fullscreen'),
    onFullscreenChange: (cb) => {
      const listener = (_event, value) => cb(!!value);
      ipcRenderer.on('window:fullscreen', listener);
      return () => ipcRenderer.removeListener('window:fullscreen', listener);
    },
  },

  // 本地曲库
  pickFolder: () => ipcRenderer.invoke('dialog:pick-folder'),
  pickFiles: () => ipcRenderer.invoke('dialog:pick-files'),
  scanPaths: (payload) => ipcRenderer.invoke('scan:paths', payload),
  onScanProgress: (cb) => {
    const listener = (_event, progress) => cb(progress);
    ipcRenderer.on('scan:progress', listener);
    return () => ipcRenderer.removeListener('scan:progress', listener);
  },
  loadCache: () => ipcRenderer.invoke('cache:load'),
  clearCache: () => ipcRenderer.invoke('cache:clear'),
  updateCache: (payload) => ipcRenderer.invoke('cache:update', payload),
  showInFolder: (filePath) => ipcRenderer.invoke('file:show-in-folder', filePath),
  imageDataUrl: (src) => ipcRenderer.invoke('image:data-url', src),
  getPathForFile: (file) => {
    try {
      return webUtils.getPathForFile(file);
    } catch {
      return file && file.path ? file.path : '';
    }
  },

  // 网易云账号
  netease: {
    qrKey: () => callNetease('netease:qr-key'),
    qrCreate: (key) => callNetease('netease:qr-create', key),
    qrCheck: (key) => callNetease('netease:qr-check', key),
    account: () => callNetease('netease:account'),
    extras: (uid) => callNetease('netease:extras', uid),
    logout: () => callNetease('netease:logout'),
    playlists: (uid) => callNetease('netease:playlists', uid),
    liked: (uid) => callNetease('netease:liked', uid),
    playlistTracks: (id) => callNetease('netease:playlist-tracks', id),
    albums: () => callNetease('netease:albums'),
    albumTracks: (id) => callNetease('netease:album-tracks', id),
    podcasts: () => callNetease('netease:podcasts'),
    radioPrograms: (rid, name) => callNetease('netease:radio-programs', rid, name),
    songUrl: (id, level) => callNetease('netease:song-url', id, level),
    lyric: (id) => callNetease('netease:lyric', id),
    dynamicCover: (id) => callNetease('netease:dynamic-cover', id),
    scrobble: (id, time) => callNetease('netease:scrobble', id, time),
  },

  // 其它音乐平台（QQ音乐、汽水音乐）
  providers: {
    qrKey: (provider) => callNetease('providers:qr-key', provider),
    qrCreate: (provider, key) => callNetease('providers:qr-create', provider, key),
    qrCheck: (provider, key) => callNetease('providers:qr-check', provider, key),
    account: (provider) => callNetease('providers:account', provider),
    logout: (provider) => callNetease('providers:logout', provider),
    playlists: (provider) => callNetease('providers:playlists', provider),
    playlistTracks: (provider, id, ownerId) => callNetease('providers:playlist-tracks', provider, id, ownerId),
    liked: (provider) => callNetease('providers:liked', provider),
    songUrl: (provider, id, quality) => callNetease('providers:song-url', provider, id, quality),
    lyric: (provider, id) => callNetease('providers:lyric', provider, id),
  },
});
