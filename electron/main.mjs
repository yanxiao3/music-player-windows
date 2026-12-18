// 均“衡”音乐 · Electron 主进程
import { app, BrowserWindow, ipcMain, dialog, shell, Menu, net, screen } from 'electron';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const require = createRequire(import.meta.url);
const scanner = require('./scanner.cjs');
const { createNetease } = require('./netease.cjs');
const { createProviders } = require('./providers.cjs');
const { createImageCache } = require('./image-cache.cjs');
import { closeWindowWithMotion, minimizeWindowWithMotion, toggleFullscreenWithMotion } from './window-motion.mjs';

const DEBUG = Boolean(process.env.MUSIC_DEBUG);
const AUDIO_EXTS = [
  'flac', 'mp3', 'wav', 'ogg', 'opus', 'm4a', 'aac',
  'aiff', 'aif', 'wma', 'ape', 'mp4', 'mka', 'webm',
];

// 复用旧版（1.0）的用户数据目录：曲库缓存、封面、localStorage 中的音量直接继承
// 测试时可用 MUSIC_USER_DATA 指到临时目录，避免动先生真实数据
app.setName('均“衡”音乐');
// 显式设置与安装包 appId 一致的 Windows AppUserModelID，保证任务栏图标、固定和窗口分组归属正确
app.setAppUserModelId('com.xiansheng.localmusic');
const USER_DATA_DIR = process.env.MUSIC_USER_DATA || path.join(app.getPath('appData'), 'miaoda-react-standard-webapp-app');
app.setPath('userData', USER_DATA_DIR);
try { fs.mkdirSync(USER_DATA_DIR, { recursive: true }); } catch { /* ignore */ }
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');

const USER_DATA = app.getPath('userData');
const COVERS_DIR = path.join(USER_DATA, 'covers');
const CACHE_FILE = path.join(USER_DATA, 'library-cache.json');

// MUSIC_USER_DATA 是隔离测试目录，不参与正式版单实例锁，避免测试实例被正在运行的正式版顶掉
const ISOLATED_TEST = Boolean(process.env.MUSIC_USER_DATA);
const gotLock = ISOLATED_TEST ? true : app.requestSingleInstanceLock();
let mainWindow = null;

if (!gotLock) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.show();
      mainWindow.focus();
    }
  });
}

function createWindow() {
  const iconPath = path.join(__dirname, '..', 'build', 'icon.png');
  // 按屏幕可用区域收缩窗口，避免小屏（125% 缩放）下窗口超出屏幕
  let workW = 1280;
  let workH = 800;
  try {
    const wa = screen.getPrimaryDisplay().workAreaSize;
    workW = wa.width;
    workH = wa.height;
  } catch { /* ignore */ }
  const winW = Math.max(960, Math.min(1280, workW - 32));
  const winH = Math.max(640, Math.min(820, workH - 32));
  mainWindow = new BrowserWindow({
    width: winW,
    height: winH,
    minWidth: Math.min(1040, winW),
    minHeight: Math.min(640, winH),
    backgroundColor: '#0b0b10',
    title: '均“衡”音乐',
    icon: fs.existsSync(iconPath) ? iconPath : undefined,
    frame: false,
    fullscreen: true,
    fullscreenable: true,
    // 最小化按钮进入任务栏，不隐藏到系统托盘（本应用不创建托盘图标）
    skipTaskbar: false,
    autoHideMenuBar: true,
    show: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
      webSecurity: true,
      backgroundThrottling: false,
    },
  });

  if (process.env.MUSIC_DEV_URL) {
    mainWindow.loadURL(process.env.MUSIC_DEV_URL);
  } else {
    mainWindow.loadFile(path.join(__dirname, '..', 'dist', 'index.html'));
  }

  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
  });

  if (DEBUG) {
    mainWindow.webContents.on('console-message', (_e, level, message, line, sourceId) => {
      const lvl = ['debug', 'info', 'warn', 'error'][level] || String(level);
      console.log(`[renderer:${lvl}] ${message} (${sourceId}:${line})`);
    });
    mainWindow.webContents.on('did-fail-load', (_e, code, desc, url) => {
      console.log(`[did-fail-load] ${code} ${desc} ${url}`);
    });
    mainWindow.webContents.on('render-process-gone', (_e, details) => {
      console.log('[render-process-gone]', JSON.stringify(details));
    });
    mainWindow.webContents.once('did-finish-load', () => {
      console.log('[main] did-finish-load');
    });
  }

  mainWindow.on('enter-full-screen', () => {
    if (mainWindow && !mainWindow.isDestroyed()) mainWindow.webContents.send('window:fullscreen', true);
  });
  mainWindow.on('leave-full-screen', () => {
    if (mainWindow && !mainWindow.isDestroyed()) mainWindow.webContents.send('window:fullscreen', false);
  });

  // 兜底：无论全屏还是窗口化，最小化后都保留任务栏按钮，绝不藏进托盘
  mainWindow.on('minimize', () => {
    if (mainWindow && !mainWindow.isDestroyed()) mainWindow.setSkipTaskbar(false);
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

function registerIpc() {
  ipcMain.handle('window:minimize', () => {
    if (!mainWindow || mainWindow.isDestroyed()) return false;
    return minimizeWindowWithMotion(mainWindow);
  });
  ipcMain.handle('window:close', () => {
    if (!mainWindow || mainWindow.isDestroyed()) return false;
    return closeWindowWithMotion(mainWindow);
  });
  ipcMain.handle('window:toggle-fullscreen', () => {
    if (!mainWindow || mainWindow.isDestroyed()) return false;
    return toggleFullscreenWithMotion(mainWindow);
  });
  ipcMain.handle('window:is-fullscreen', () => !!(mainWindow && !mainWindow.isDestroyed() && mainWindow.isFullScreen()));

  ipcMain.handle('dialog:pick-folder', async () => {
    const r = await dialog.showOpenDialog(mainWindow, {
      title: '选择音乐文件夹',
      properties: ['openDirectory'],
    });
    return { canceled: r.canceled, path: r.filePaths && r.filePaths[0] ? r.filePaths[0] : null };
  });

  ipcMain.handle('dialog:pick-files', async () => {
    const r = await dialog.showOpenDialog(mainWindow, {
      title: '选择音乐文件',
      properties: ['openFile', 'multiSelections'],
      filters: [
        { name: '音频文件', extensions: AUDIO_EXTS },
        { name: '所有文件', extensions: ['*'] },
      ],
    });
    return { canceled: r.canceled, paths: r.filePaths || [] };
  });

  ipcMain.handle('scan:paths', async (_e, payload = {}) => {
    try {
      const result = await scanner.scanTracks(
        { dir: payload.dir || null, files: payload.files || [] },
        COVERS_DIR,
        (p) => {
          if (mainWindow && !mainWindow.isDestroyed()) {
            mainWindow.webContents.send('scan:progress', p);
          }
        },
      );
      return result;
    } catch (e) {
      return { tracks: [], total: 0, failed: 0, error: String((e && e.message) || e) };
    }
  });

  ipcMain.handle('cache:load', async () => {
    return scanner.loadCache(CACHE_FILE);
  });

  ipcMain.handle('cache:clear', async () => {
    let cacheRemoved = false;
    let coversRemoved = false;
    try {
      if (fs.existsSync(CACHE_FILE)) {
        fs.rmSync(CACHE_FILE, { force: true });
        cacheRemoved = true;
      }
      if (fs.existsSync(COVERS_DIR)) {
        fs.rmSync(COVERS_DIR, { recursive: true, force: true });
        coversRemoved = true;
      }
    } catch (e) {
      return { ok: false, error: String((e && e.message) || e) };
    }
    return { ok: true, cacheRemoved, coversRemoved };
  });

  ipcMain.handle('cache:update', async (_e, payload = {}) => {
    const tracks = Array.isArray(payload.tracks) ? payload.tracks : [];
    const ok = scanner.saveCache(CACHE_FILE, {
      version: 1,
      sourceName: payload.sourceName || null,
      total: tracks.length,
      savedAt: Date.now(),
      tracks,
    });
    return { ok };
  });

  ipcMain.handle('file:show-in-folder', async (_e, filePath) => {
    if (typeof filePath === 'string' && filePath) shell.showItemInFolder(filePath);
    return true;
  });

  // 把图片（本地路径 / file:// / http(s)）转成 data URL，供渲染进程做取色与模糊背景。
  // 有界 LRU 同时限制条数与总字节，并合并同一地址的并发请求。
  const imgCache = createImageCache();
  const MAX_IMAGE_BYTES = 20 * 1024 * 1024;
  async function loadImageDataUrl(src) {
    let buf;
    let mime;
    if (src.startsWith('http://') || src.startsWith('https://')) {
      const res = await net.fetch(src.replace(/^http:\/\//, 'https://'), {
        headers: { Referer: 'https://music.163.com/' },
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      mime = (res.headers.get('content-type') || 'image/jpeg').split(';')[0];
      const declaredLength = Number(res.headers.get('content-length')) || 0;
      if (declaredLength > MAX_IMAGE_BYTES) throw new Error('图片过大');
      buf = Buffer.from(await res.arrayBuffer());
    } else {
      let abs = src;
      if (src.startsWith('file://')) abs = fileURLToPath(src);
      let stat;
      try {
        stat = await fs.promises.stat(abs);
      } catch {
        throw new Error('文件不存在');
      }
      if (!stat.isFile()) throw new Error('文件不存在');
      if (stat.size > MAX_IMAGE_BYTES) throw new Error('图片过大');
      const ext = path.extname(abs).toLowerCase();
      mime = ext === '.png' ? 'image/png' : ext === '.webp' ? 'image/webp' : ext === '.gif' ? 'image/gif' : 'image/jpeg';
      buf = await fs.promises.readFile(abs);
    }
    if (!buf || buf.length === 0) throw new Error('图片为空');
    if (buf.length > MAX_IMAGE_BYTES) throw new Error('图片过大');
    return `data:${mime};base64,${buf.toString('base64')}`;
  }
  ipcMain.handle('image:data-url', async (_e, src) => {
    try {
      if (!src || typeof src !== 'string') return { ok: false, error: '无效图片地址' };
      if (src.startsWith('data:')) return { ok: true, dataUrl: src };
      const dataUrl = await imgCache.resolve(src, loadImageDataUrl);
      return { ok: true, dataUrl };
    } catch (e) {
      return { ok: false, error: String((e && e.message) || e) };
    }
  });

  // 网易云接口统一包装：返回 {ok,data,error,needLogin}，由 preload 解包
  const netease = createNetease(USER_DATA);
  for (const [channel, fn] of Object.entries(netease.handlers)) {
    ipcMain.handle(channel, async (_e, ...args) => {
      try {
        const data = await fn(...args);
        return { ok: true, data };
      } catch (e) {
        const msg = String((e && e.message) || e || '请求失败');
        return {
          ok: false,
          error: msg,
          needLogin: /登录|login/i.test(msg),
          code: e && e.body ? e.body.code : undefined,
        };
      }
    });
  }

  // QQ音乐 / 汽水音乐等其它平台的统一包装
  const platforms = createProviders(USER_DATA);
  for (const [channel, fn] of Object.entries(platforms.handlers)) {
    ipcMain.handle(channel, async (_e, ...args) => {
      try {
        const data = await fn(...args);
        return { ok: true, data };
      } catch (e) {
        const msg = String((e && e.message) || e || '请求失败');
        return {
          ok: false,
          error: msg,
          needLogin: /登录|login/i.test(msg),
          code: e && e.code,
        };
      }
    });
  }
}

app.on('web-contents-created', (_e, contents) => {
  contents.setWindowOpenHandler(() => ({ action: 'deny' }));
  contents.on('will-navigate', (event, url) => {
    const allowed = process.env.MUSIC_DEV_URL && url.startsWith(process.env.MUSIC_DEV_URL);
    if (!allowed && !url.startsWith('file://')) event.preventDefault();
  });
});

app.whenReady().then(() => {
  Menu.setApplicationMenu(null);
  registerIpc();
  createWindow();
  if (DEBUG) {
    console.log('[main] userData=' + USER_DATA);
    console.log('[main] cache exists=' + fs.existsSync(CACHE_FILE) + ' covers exists=' + fs.existsSync(COVERS_DIR));
  }
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
