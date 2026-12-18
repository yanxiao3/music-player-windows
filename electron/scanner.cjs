// 本地曲库扫描与解析引擎（纯 Node，无 electron 依赖，可独立测试）
// 功能：递归收集音频文件、music-metadata 解析标签、封面落盘、歌词兼容、缓存读写
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { pathToFileURL } = require('node:url');
const { writeFileAtomic } = require('./atomic-write.cjs');
// music-metadata v13 为纯 ESM，CJS 里只能用动态 import 异步加载
let mmPromise = null;
function loadMusicMetadata() {
  if (!mmPromise) mmPromise = import('music-metadata');
  return mmPromise;
}

const AUDIO_EXTS = new Set([
  '.flac', '.mp3', '.wav', '.ogg', '.opus', '.m4a', '.aac',
  '.aiff', '.aif', '.wma', '.ape', '.mp4', '.mka', '.webm',
]);

// ── 文件收集 ──────────────────────────────────────────────
function collectAudioFiles(dir, out = []) {
  let entries;
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return out;
  }
  for (const e of entries) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name.startsWith('.') || e.name === 'node_modules') continue;
      collectAudioFiles(p, out);
    } else if (e.isFile()) {
      const ext = path.extname(e.name).toLowerCase();
      if (AUDIO_EXTS.has(ext)) out.push(p);
    }
  }
  return out;
}

// ── 封面魔数嗅探（FLAC picture 常缺 format 字段）────────────
function sniffImageExt(buf) {
  if (!buf || buf.length < 12) return 'jpg';
  if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) return 'png';
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return 'jpg';
  if (buf[0] === 0x47 && buf[1] === 0x49 && buf[2] === 0x46 && buf[3] === 0x38) return 'gif';
  if (buf[8] === 0x57 && buf[9] === 0x45 && buf[10] === 0x42 && buf[11] === 0x50) return 'webp';
  return 'jpg';
}

function musicUrl(absPath) {
  // file:// 直连：Chromium 原生处理本地文件与 Range seek
  return pathToFileURL(absPath).href;
}

function storeCover(filePath, picData, coversDir) {
  const ext = sniffImageExt(picData);
  const pathKey = crypto.createHash('sha1').update(filePath).digest('hex');
  const imageKey = crypto.createHash('sha1').update(picData).digest('hex').slice(0, 16);
  const name = `${pathKey}.${ext}`;
  const coverFile = path.join(coversDir, name);
  try {
    fs.mkdirSync(coversDir, { recursive: true });
    let unchanged = false;
    try { unchanged = fs.readFileSync(coverFile).equals(picData); } catch { /* write below */ }
    if (!unchanged) writeFileAtomic(coverFile, picData);
    // 同一路径的封面换了格式时清掉旧扩展名；固定文件名避免缓存文件随编辑不断增多。
    for (const oldExt of ['jpg', 'jpeg', 'png', 'gif', 'webp']) {
      if (oldExt === ext) continue;
      try { fs.unlinkSync(path.join(coversDir, `${pathKey}.${oldExt}`)); } catch { /* ignore */ }
    }
    const url = new URL(musicUrl(coverFile));
    url.searchParams.set('v', imageKey);
    return url.href;
  } catch {
    return null;
  }
}

// ── 歌词兼容：Vorbis LYRICS 可能是字符串 / 对象数组 / syncText 时间戳 / LRC 文本 ────
function parseLrcText(text) {
  const lines = [];
  for (const rawLine of String(text || '').split(/\r?\n/)) {
    const source = rawLine.trimStart();
    const re = /\[(\d{1,3}):(\d{1,2})(?:[.:](\d{1,4}))?\]/g;
    const stamps = [];
    let cursor = 0;
    let m;
    while ((m = re.exec(source)) && m.index === cursor) {
      const min = Number(m[1]);
      const sec = Number(m[2]);
      const fraction = m[3] ? Number('0.' + m[3]) : 0;
      if (Number.isFinite(min) && Number.isFinite(sec)) {
        stamps.push(min * 60 + sec + fraction);
      }
      cursor = re.lastIndex;
    }
    if (stamps.length === 0) continue;
    const lineText = source.slice(cursor).trim();
    for (const time of stamps) lines.push({ time, text: lineText });
  }
  return lines.sort((a, b) => a.time - b.time);
}

function normalizeLyrics(raw) {
  if (!raw) return null;
  const arr = Array.isArray(raw) ? raw : [raw];
  const timed = [];
  const plainParts = [];
  for (const it of arr) {
    if (typeof it === 'string') {
      plainParts.push(it);
    } else if (it && typeof it === 'object') {
      if (Array.isArray(it.syncText) && it.syncText.length > 0) {
        for (const st of it.syncText) {
          const t = Number(st.timestamp);
          if (Number.isFinite(t) && st.text) timed.push({ time: t / 1000, text: st.text });
        }
      } else if (it.time !== undefined && it.text) {
        const t = Number(it.time);
        if (Number.isFinite(t)) timed.push({ time: t, text: it.text });
      } else if (typeof it.text === 'string') {
        plainParts.push(it.text);
      }
    }
  }
  if (timed.length > 0) {
    timed.sort((a, b) => a.time - b.time);
    return { kind: 'synced', lines: timed };
  }
  const text = plainParts.join('\n');
  const lrcLines = parseLrcText(text);
  if (lrcLines.length > 0) return { kind: 'synced', lines: lrcLines };
  const cleaned = text.split('\n').map((s) => s.trim()).filter(Boolean);
  if (cleaned.length === 0) return null;
  return { kind: 'plain', text: cleaned.join('\n') };
}

// ── 单文件解析 ────────────────────────────────────────────
async function parseTrack(filePath, coversDir) {
  const stat = fs.statSync(filePath);
  let mmMeta;
  try {
    const mm = await loadMusicMetadata();
    mmMeta = await mm.parseFile(filePath, { duration: true });
  } catch {
    mmMeta = { common: {}, format: {} };
  }
  const c = mmMeta.common || {};
  const f = mmMeta.format || {};

  const title = str(c.title) || path.basename(filePath, path.extname(filePath));
  const artist = str(c.artist) || '未知歌手';
  const album = str(c.album) || '未知专辑';
  const albumArtist = str(c.albumartist) || artist;
  const year = c.year && Number.isFinite(Number(c.year)) ? Number(c.year) : null;
  const genre = Array.isArray(c.genre) ? c.genre.join('/') : str(c.genre);
  const trackNo = c.track && c.track.no !== undefined ? c.track.no : null;

  const composer = str(c.composer) || nativeTag(c, 'COMPOSER');
  const lyricist = str(c.lyricist) || nativeTag(c, 'LYRICIST') || nativeTag(c, 'TEXT') || '';

  const lyrics = normalizeLyrics(c.lyrics);

  let coverUrl = null;
  const pic = Array.isArray(c.picture) && c.picture.length > 0 ? c.picture[0] : null;
  if (pic && pic.data && pic.data.length > 0) {
    coverUrl = storeCover(filePath, pic.data, coversDir);
  }

  const metaOk = Boolean(c.title) || Boolean(c.artist);

  return {
    id: crypto.createHash('sha1').update(filePath).digest('hex'),
    fileName: path.basename(filePath),
    relPath: filePath,
    src: musicUrl(filePath),
    coverUrl,
    title,
    artist,
    album,
    albumArtist,
    year,
    genre,
    trackNo,
    composer,
    lyricist,
    duration: typeof f.duration === 'number' ? f.duration : 0,
    lyrics,
    size: stat.size,
    lastModified: stat.mtimeMs,
    metaOk,
  };
}

function str(v) {
  if (Array.isArray(v)) return v.filter((x) => x && x !== '').join('/');
  return typeof v === 'string' ? v : v != null ? String(v) : '';
}

function nativeTag(common, key) {
  const native = common.native;
  if (!native) return '';
  const upper = key.toUpperCase();
  for (const list of Object.values(native)) {
    if (!Array.isArray(list)) continue;
    for (const tag of list) {
      if (tag && tag.id && String(tag.id).toUpperCase() === upper) {
        return str(tag.value);
      }
    }
  }
  return '';
}

// ── 批量扫描 ──────────────────────────────────────────────
async function scanTracks({ dir, files }, coversDir, onProgress) {
  let list;
  if (dir) {
    list = collectAudioFiles(dir);
  } else {
    // 拖拽进来的既可能是文件也可能是文件夹；文件夹递归展开，最后按路径去重
    const set = new Set();
    for (const p of files || []) {
      try {
        const st = fs.statSync(p);
        if (st.isDirectory()) {
          for (const f of collectAudioFiles(p)) set.add(f);
        } else if (st.isFile() && AUDIO_EXTS.has(path.extname(p).toLowerCase())) {
          set.add(p);
        }
      } catch {
        /* 不存在的路径跳过 */
      }
    }
    list = [...set];
  }
  const total = list.length;
  const tracks = [];
  let done = 0;
  let failed = 0;
  const CONCURRENCY = 8;
  let cursor = 0;
  const worker = async () => {
    while (cursor < total) {
      const idx = cursor++;
      const filePath = list[idx];
      try {
        const t = await parseTrack(filePath, coversDir);
        if (!t.metaOk) failed += 1;
        tracks.push(t);
      } catch {
        failed += 1;
      }
      done += 1;
      if (onProgress) onProgress({ done, total });
    }
  };
  const workers = Array.from({ length: Math.min(CONCURRENCY, Math.max(1, total)) }, worker);
  await Promise.all(workers);
  tracks.sort((a, b) => a.fileName.localeCompare(b.fileName, 'zh-Hans-CN', { numeric: true }));
  return { tracks, total, failed };
}

// ── 缓存读写 ──────────────────────────────────────────────
// 读取缓存时剔除磁盘上已不存在的歌曲，并把剔除后的结果回写缓存（优化项 8）
function loadCache(cacheFile) {
  try {
    const raw = fs.readFileSync(cacheFile, 'utf-8');
    const data = JSON.parse(raw);
    if (!data || !Array.isArray(data.tracks)) return null;
    const alive = data.tracks.filter((t) => t && typeof t.relPath === 'string' && fs.existsSync(t.relPath));
    if (alive.length !== data.tracks.length) {
      saveCache(cacheFile, { ...data, tracks: alive });
    }
    if (alive.length === 0) return null;
    return { tracks: alive, sourceName: data.sourceName || null, total: alive.length };
  } catch {
    return null;
  }
}

function saveCache(cacheFile, payload) {
  try {
    writeFileAtomic(cacheFile, JSON.stringify(payload));
    return true;
  } catch {
    return false;
  }
}

module.exports = {
  collectAudioFiles,
  parseLrcText,
  parseTrack,
  storeCover,
  scanTracks,
  loadCache,
  saveCache,
  musicUrl,
};
