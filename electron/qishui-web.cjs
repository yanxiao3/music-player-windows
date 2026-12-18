'use strict';

// 汽水音乐 PC 网页账号通道。
//
// 播放器以前的汽水链路走的是公开 H5 接口，拿到的永远是 30 秒试听。
// 这里补上「本人已登录的官方网页账号」这一条：用汽水音乐 PC 端的扫码登录拿
// sessionid，再带这个账号态调用官方 luna/media-player。接口下发的音频是
// CENC AES-CTR 加密的 (spade_a 解出 128 位密钥)，解开后写入本机缓存再交给
// 播放器的 <audio>。整套流程只在播放器本机完成，缓存也是本机播放缓存。

const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { pathToFileURL } = require('node:url');
const QRCode = require('qrcode');
const { writeFileAtomic } = require('./atomic-write.cjs');
const { createQishuiSigner } = require('./qishui-signer.cjs');

const AUTH_FILE = 'qishui-web-auth.json';
const CACHE_DIR = 'qishui-audio';
const CACHE_LIMIT_BYTES = 1024 * 1024 * 1024;

const UA_WEB = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';
const UA_PC = 'LunaPC/3.0.0(290101097)';
const AID = '386088';

// 汽水音乐 media-player 的 video_list 档位。数字越大音质越高。
// medium/higher/highest 是普通 AAC 三档；hi_res 是 Hi-Res（AAC 约 320kbps），
// spatial 是空间音频（AAC 约 320kbps），lossless 是 FLAC 无损（约 1.6Mbps）。
// 后三档是登录会员才会下发的档位（2.6.27 起支持，之前的版本把它们过滤掉了）。
const QUALITY_RANK = { medium: 1, higher: 2, highest: 3, hi_res: 4, spatial: 5, lossless: 6 };
const QUALITY_ORDER = ['lossless', 'spatial', 'hi_res', 'highest', 'higher', 'medium'];

function makeIid() {
  let s = '2';
  while (s.length < 19) s += String(crypto.randomInt(0, 10));
  return s;
}

function setCookiePairs(res) {
  const raw = typeof res.headers.getSetCookie === 'function'
    ? res.headers.getSetCookie()
    : [res.headers.get('set-cookie') || ''];
  const pairs = [];
  for (const line of raw) {
    for (const part of String(line || '').split(/,(?=\s*[A-Za-z0-9_\-]+=)/)) {
      const pair = part.split(';')[0].trim();
      if (pair && pair.includes('=')) pairs.push(pair);
    }
  }
  return pairs.join('; ');
}

function sessionFromSetCookie(res) {
  const raw = typeof res.headers.getSetCookie === 'function'
    ? res.headers.getSetCookie()
    : [res.headers.get('set-cookie') || ''];
  for (const line of raw) {
    const m = String(line || '').match(/(?:^|;\s*)sessionid=([^;\s]+)/i);
    if (m) return m[1];
  }
  return '';
}

function sessionFromPayload(data) {
  const direct = String((data && data.sessionid) || '').trim();
  if (direct) return direct;
  const redirect = String((data && data.redirect_url) || '');
  if (redirect) {
    const query = redirect.split('?')[1] || '';
    for (const pair of query.split('&')) {
      const [key, value = ''] = pair.split('=');
      if (key === 'sessionid' && value) {
        try { return decodeURIComponent(value); } catch { return value; }
      }
    }
  }
  return '';
}

// ---- 扫码登录（官方桌面端同款通道）----
// passport 会把「抖音 App」扫码链接画进二维码，但那个落地页早已 404。
// 有效的做法是把 passport 的 token 重新画成官方 PC 扫码地址
// bff-pc.qishui.com/light/invoke/scan_login（必须用汽水音乐 App 扫），并且
// 轮询 check_qrconnect 要带 bdms.js 的 a_bogus 签名，否则手机一确认就 error_code 7。

const SCAN_LOGIN_URL = 'https://bff-pc.qishui.com/light/invoke/scan_login';
const LOGIN_COOKIE_NAMES = new Set(['sessionid', 'sessionid_ss', 'uid_tt', 'uid_tt_ss']);

function splitCookiePairs(cookie) {
  const pairs = [];
  for (const part of String(cookie || '').split(';')) {
    const i = part.indexOf('=');
    if (i <= 0) continue;
    const name = part.slice(0, i).trim();
    const value = part.slice(i + 1).trim();
    if (name && value) pairs.push([name, value]);
  }
  return pairs;
}

function mergeCookies(current, incoming) {
  const jar = new Map(splitCookiePairs(current));
  const lines = Array.isArray(incoming) ? incoming : [incoming];
  for (const line of lines) {
    for (const pair of String(line || '').split(/,(?=\s*[A-Za-z0-9_\-]+=)/)) {
      for (const [name, value] of splitCookiePairs(pair)) jar.set(name, value);
    }
  }
  return [...jar].map(([name, value]) => name + '=' + value).join('; ');
}

function cookieValue(cookie, name) {
  for (const [k, v] of splitCookiePairs(cookie)) if (k === name) return v;
  return '';
}

function hasLoginCookie(cookie) {
  return splitCookiePairs(cookie).some(([name, value]) => LOGIN_COOKIE_NAMES.has(name) && value);
}

function buildScanLoginUrl(token, computerName) {
  return SCAN_LOGIN_URL
    + '?token=' + encodeURIComponent(String(token || ''))
    + '&os=Windows&computer_name=' + encodeURIComponent(String(computerName || 'dsh-music'));
}

async function readJsonResponse(res) {
  const text = await res.text();
  try { return JSON.parse(text); } catch { return null; }
}

// ---------- 解密 ----------

function bitCount(value) {
  let c = value;
  c = c - ((c >> 1) & 0x55555555);
  c = (c & 0x33333333) + ((c >> 2) & 0x33333333);
  return (((c + (c >> 4)) & 0x0f0f0f0f) * 0x01010101) >> 24;
}

function decodeBase36(code) {
  if (code >= 48 && code <= 57) return code - 48;
  if (code >= 97 && code <= 122) return code - 97 + 10;
  return 0xff;
}

function decryptSpadeInner(key) {
  const out = Buffer.from(key);
  const working = Buffer.alloc(key.length + 2);
  working[0] = 0xfa;
  working[1] = 0x55;
  key.copy(working, 2);
  for (let i = 0; i < out.length; i += 1) {
    let value = (key[i] ^ working[i]) - bitCount(i) - 21;
    while (value < 0) value += 0xff;
    out[i] = value & 0xff;
  }
  return out;
}

function decryptSpade(bytes) {
  if (!Buffer.isBuffer(bytes) || bytes.length < 3) return '';
  const padding = (bytes[0] ^ bytes[1] ^ bytes[2]) - 48;
  if (padding < 0 || bytes.length < padding + 2) return '';
  const inner = decryptSpadeInner(bytes.subarray(1, bytes.length - padding));
  if (!inner.length) return '';
  const skip = decodeBase36(inner[0]);
  const end = 1 + (bytes.length - padding - 2) - skip;
  if (end < 1 || end > inner.length) return '';
  return inner.subarray(1, end).toString('utf8');
}

function resolveAudioKey(spadeA) {
  const raw = String(spadeA || '').trim();
  if (!raw) throw new Error('音频缺少解密密钥');
  const hex = /^[0-9a-fA-F]+$/.test(raw) ? raw : decryptSpade(Buffer.from(raw, 'base64'));
  if (!hex || hex.length !== 32) throw new Error('音频解密密钥解析失败');
  return Buffer.from(hex, 'hex');
}

function findBox(buf, type, start = 0, end = buf.length) {
  let offset = start;
  while (offset + 8 <= end) {
    let size = buf.readUInt32BE(offset);
    const name = buf.subarray(offset + 4, offset + 8).toString('latin1');
    let header = 8;
    if (size === 1) {
      if (offset + 16 > end) break;
      size = Number(buf.readBigUInt64BE(offset + 8));
      header = 16;
    } else if (size === 0) {
      size = end - offset;
    }
    if (size < header || offset + size > end) break;
    if (name === type) return { offset, size, data: buf.subarray(offset + header, offset + size) };
    offset += size;
  }
  return null;
}

function parseStsz(data) {
  const fixed = data.readUInt32BE(4);
  const count = data.readUInt32BE(8);
  if (fixed !== 0) return new Array(count).fill(fixed);
  const sizes = [];
  for (let i = 0; i < count; i += 1) sizes.push(data.readUInt32BE(12 + i * 4));
  return sizes;
}

function parseSenc(data) {
  const count = data.readUInt32BE(4);
  const ivs = [];
  let position = 8;
  for (let i = 0; i < count; i += 1) {
    const iv = Buffer.alloc(16);
    data.copy(iv, 0, position, position + 8);
    ivs.push(iv);
    position += 8;
  }
  return ivs;
}

function scanForFlacMetadata(stsdData) {
  const marker = Buffer.from([0x64, 0x66, 0x4c, 0x61]); // 'dfLa'
  const index = stsdData.indexOf(marker);
  if (index === -1 || index < 4) return Buffer.alloc(0);
  const boxSize = stsdData.readUInt32BE(index - 4);
  const start = index + 4;
  const end = Math.min(index - 4 + boxSize, stsdData.length);
  if (end <= start) return Buffer.alloc(0);
  return stsdData.subarray(start, end);
}

function replaceEncaWithMp4a(buffer, start, end) {
  const target = Buffer.from('enca');
  const replacement = Buffer.from('mp4a');
  for (let i = start; i + 4 <= end; i += 1) {
    if (buffer.subarray(i, i + 4).equals(target)) {
      replacement.copy(buffer, i);
      return true;
    }
  }
  return false;
}

function decryptAudio(buffer, spadeA) {
  const key = resolveAudioKey(spadeA);
  const moov = findBox(buffer, 'moov');
  if (!moov) throw new Error('音频容器缺少 moov');
  const trak = findBox(buffer, 'trak', moov.offset + 8, moov.offset + moov.size);
  if (!trak) throw new Error('音频容器缺少 trak');
  const mdia = findBox(buffer, 'mdia', trak.offset + 8, trak.offset + trak.size);
  if (!mdia) throw new Error('音频容器缺少 mdia');
  const minf = findBox(buffer, 'minf', mdia.offset + 8, mdia.offset + mdia.size);
  if (!minf) throw new Error('音频容器缺少 minf');
  const stbl = findBox(buffer, 'stbl', minf.offset + 8, minf.offset + minf.size);
  if (!stbl) throw new Error('音频容器缺少 stbl');
  const stsd = findBox(buffer, 'stsd', stbl.offset + 8, stbl.offset + stbl.size);
  const stsz = findBox(buffer, 'stsz', stbl.offset + 8, stbl.offset + stbl.size);
  if (!stsd || !stsz) throw new Error('音频容器缺少采样信息');
  let senc = findBox(buffer, 'senc', moov.offset + 8, moov.offset + moov.size);
  if (!senc) senc = findBox(buffer, 'senc', stbl.offset + 8, stbl.offset + stbl.size);
  if (!senc) throw new Error('音频容器缺少加密信息');
  const mdat = findBox(buffer, 'mdat');
  if (!mdat) throw new Error('音频容器缺少 mdat');

  const flacMeta = scanForFlacMetadata(stsd.data);
  const isFlac = flacMeta.length > 0;
  const sizes = parseStsz(stsz.data);
  const ivs = parseSenc(senc.data);
  if (sizes.length !== ivs.length) throw new Error('音频采样信息不匹配，无法解密');

  let offset = mdat.offset + 8;
  const samples = [];
  for (let i = 0; i < sizes.length; i += 1) {
    if (offset + sizes[i] > buffer.length) throw new Error('音频数据不完整，无法解密');
    const decipher = crypto.createDecipheriv('aes-128-ctr', key, ivs[i]);
    samples.push(Buffer.concat([decipher.update(buffer.subarray(offset, offset + sizes[i])), decipher.final()]));
    offset += sizes[i];
  }

  if (isFlac) {
    const metadata = flacMeta.length > 4 ? flacMeta.subarray(4) : flacMeta;
    return { buffer: Buffer.concat([Buffer.from('fLaC'), metadata, ...samples]), extension: '.flac' };
  }
  const out = Buffer.from(buffer);
  let write = mdat.offset + 8;
  for (const sample of samples) {
    sample.copy(out, write);
    write += sample.length;
  }
  replaceEncaWithMp4a(out, stsd.offset, stsd.offset + stsd.size);
  return { buffer: out, extension: '.m4a' };
}

// ---------- 主通道 ----------

function createQishuiWeb(userDataDir) {
  const authFile = path.join(userDataDir, AUTH_FILE);
  const cacheDir = path.join(userDataDir, CACHE_DIR);
  const qrSessions = new Map();
  const pending = new Map();
  let auth = loadAuth();
  const signer = createQishuiSigner({
    stateFile: path.join(userDataDir, 'qishui-device.json'),
    logger: { warn: (...args) => { try { console.warn('[qishui-signer]', ...args); } catch { /* ignore */ } } },
  });

  function loadAuth() {
    let saved = null;
    try { saved = JSON.parse(fs.readFileSync(authFile, 'utf8')); } catch { saved = null; }
    const rawSessionid = saved && typeof saved.sessionid === 'string' ? saved.sessionid.trim() : '';
    let cookie = saved && typeof saved.cookie === 'string' ? saved.cookie : '';
    if (!cookie && rawSessionid) cookie = 'sessionid=' + rawSessionid;
    const sessionid = rawSessionid || cookieValue(cookie, 'sessionid');
    const iid = saved && typeof saved.iid === 'string' && saved.iid ? saved.iid : makeIid();
    return { cookie, sessionid, iid };
  }

  function hasSession() {
    return !!auth.sessionid || hasLoginCookie(auth.cookie);
  }

  function clearSession() {
    auth = { cookie: '', sessionid: '', iid: auth.iid || makeIid() };
    try { fs.rmSync(authFile, { force: true }); } catch { /* ignore */ }
  }

  function saveSession(cookie) {
    const sessionid = cookieValue(cookie, 'sessionid') || cookieValue(cookie, 'sessionid_ss');
    auth = { cookie, sessionid, iid: auth.iid || makeIid(), savedAt: Date.now() };
    try { writeFileAtomic(authFile, JSON.stringify(auth), { mode: 0o600 }); } catch { /* 内存里已登录，写盘失败不影响本次 */ }
  }

  function cookieHeader() {
    return auth.cookie || (auth.sessionid ? 'sessionid=' + auth.sessionid : '');
  }

  // ---- 扫码登录 ----

  function closeQrSession(key) {
    const entry = qrSessions.get(key);
    if (!entry) return;
    qrSessions.delete(key);
    try { if (entry.signer) entry.signer.close(); } catch { /* ignore */ }
  }

  function qrKey() {
    const now = Date.now();
    for (const [k, v] of qrSessions) {
      if (now - (v.createdAt || 0) > 30 * 60 * 1000) closeQrSession(k);
    }
    const key = crypto.randomBytes(16).toString('hex');
    qrSessions.set(key, { createdAt: now });
    return key;
  }

  async function qrCreate(key) {
    let entry = qrSessions.get(key);
    if (!entry) { entry = { createdAt: Date.now() }; qrSessions.set(key, entry); }
    if (entry.signer) { try { entry.signer.close(); } catch { /* ignore */ } entry.signer = null; }

    let data = null;
    let signed = false;
    let cookie = '';
    let opened = null;

    if (signer.available) {
      try {
        opened = await signer.open();
        const r = await opened.request({
          method: 'GET',
          path: '/passport/web/get_qrcode/',
          params: { next: 'https://api.qishui.com', need_logo: 'false', need_short_url: 'false' },
        });
        data = (r.json && r.json.data) || r.json || {};
        if (!data.token) throw new Error((r.json && r.json.message) || '汽水音乐二维码获取失败');
        signed = true;
      } catch (e) {
        if (opened) { try { opened.close(); } catch { /* ignore */ } }
        opened = null;
        data = null;
        console.warn('[qishui] 签名通道出码失败，尝试旧直连通道：', (e && e.message) || e);
      }
    }

    if (!data) {
      // 旧直连通道只用于保留「能出码」的兜底；手机确认后 passport 通常会回 error_code 7。
      try {
        const u = new URL('https://api.qishui.com/passport/web/get_qrcode/');
        const passportQuery = {
          passport_jssdk_version: '2.4.13', passport_jssdk_type: 'normal', is_from_ttaccountsdk: '1',
          aid: AID, next: 'https://api.qishui.com', need_logo: 'false', need_short_url: 'false', is_new_login: '1',
        };
        for (const [k, v] of Object.entries(passportQuery)) u.searchParams.set(k, v);
        const res = await fetch(u, {
          headers: { 'User-Agent': UA_WEB, Accept: 'application/json, text/plain, */*' },
          signal: AbortSignal.timeout(20000),
        });
        const j = await readJsonResponse(res);
        data = (j && j.data) || j || {};
        if (!data.token) throw new Error((j && j.message) || '汽水音乐二维码获取失败，请稍后重试');
        cookie = setCookiePairs(res);
      } catch (e2) {
        throw new Error('汽水音乐登录服务连接失败，请稍后重试');
      }
    }

    const token = String(data.token);
    let tokenForUrl = token;
    if (data.qrcode_index_url) {
      try { tokenForUrl = new URL(String(data.qrcode_index_url)).searchParams.get('token') || token; } catch { /* use token */ }
    }
    const scanUrl = buildScanLoginUrl(tokenForUrl, signer.device.computerName || 'dsh-music');
    let imageUrl = '';
    try {
      imageUrl = await QRCode.toDataURL(scanUrl, { errorCorrectionLevel: 'M', margin: 2, width: 300 });
    } catch (e) {
      if (opened) { try { opened.close(); } catch { /* ignore */ } }
      throw new Error('汽水音乐二维码生成失败，请稍后重试');
    }

    const expireAt = Number(data.expire_time) ? Number(data.expire_time) * 1000 : Date.now() + 5 * 60 * 1000;
    Object.assign(entry, {
      createdAt: Date.now(),
      token,
      cookie: cookie || '',
      expireAt,
      signer: opened,
      isFrontier: !!data.is_frontier && String(data.is_frontier) !== 'false',
      signed,
    });
    return { imageUrl };
  }

  async function qrCheck(key) {
    const entry = qrSessions.get(key);
    if (!entry || !entry.token) return { state: 'expired', message: '二维码已过期，请重新获取' };
    if (entry.expireAt && Date.now() > entry.expireAt + 60000) {
      closeQrSession(key);
      return { state: 'expired', message: '二维码已过期，请重新获取' };
    }
    entry.lastPollAt = Date.now();

    let j = {};
    let data = {};

    if (entry.signer) {
      let r;
      try {
        r = await entry.signer.request({
          method: 'POST',
          path: '/passport/web/check_qrconnect/',
          params: {},
          body: {
            need_logo: 'false', need_short_url: 'false',
            is_frontier: entry.isFrontier ? 'true' : 'false',
            token: entry.token, is_new_login: '1', next: 'https://api.qishui.com',
          },
        });
      } catch (e) {
        closeQrSession(key);
        return { state: 'error', message: '汽水音乐安全校验通道中断，请重新获取二维码' };
      }
      j = r.json || {};
      data = j.data || j;
      try {
        const fresh = await entry.signer.cookies();
        if (fresh) entry.cookie = mergeCookies(entry.cookie || '', [fresh]);
      } catch { /* ignore */ }
    } else {
      const u = new URL('https://api.qishui.com/passport/web/check_qrconnect/');
      const query = {
        passport_jssdk_version: '2.4.13', passport_jssdk_type: 'normal', is_from_ttaccountsdk: '1',
        aid: AID, iid: auth.iid,
      };
      for (const [k, v] of Object.entries(query)) u.searchParams.set(k, v);
      const body = new URLSearchParams({
        need_logo: 'false', need_short_url: 'false', is_frontier: 'true',
        token: entry.token, is_new_login: '1', next: 'https://api.qishui.com',
      });
      let res;
      try {
        res = await fetch(u, {
          method: 'POST',
          headers: {
            'User-Agent': UA_WEB,
            'Content-Type': 'application/x-www-form-urlencoded',
            Cookie: entry.cookie || '',
          },
          body: body.toString(),
          signal: AbortSignal.timeout(20000),
        });
      } catch (e) {
        return { state: 'waiting' };
      }
      const parsed = await readJsonResponse(res);
      if (!parsed) return { state: 'waiting' };
      j = parsed;
      data = j.data || {};
      const extra = setCookiePairs(res);
      if (extra) entry.cookie = mergeCookies(entry.cookie || '', [extra]);
    }

    const status = String((data && data.status) || '').toLowerCase();
    const errorCode = Number((data && data.error_code) || 0);
    const description = String((data && data.description) || j.message || '');
    const confirmed = ['3', 'confirmed', 'success'].includes(status) || data.logged_in === true
      || data.session_cookie != null || data.sessionid != null;

    if (!confirmed) {
      if (errorCode === 2046) return { state: 'scanned', message: '需要二次验证，请在手机上完成' };
      if (errorCode === 2 || /expire/.test(status)) {
        closeQrSession(key);
        return { state: 'expired', message: '二维码已过期，请重新获取' };
      }
      if (errorCode === 7) {
        return { state: 'waiting', message: entry.signer ? '汽水正在确认登录，请稍候' : '汽水服务端限流，请重新获取二维码' };
      }
      if (errorCode !== 0 && !/访问太频繁|操作频繁/.test(description)) {
        closeQrSession(key);
        return { state: 'error', message: description || j.message || '扫码登录失败，请重新获取二维码' };
      }
      if (status === 'scanned' || status === '2') return { state: 'scanned' };
      return { state: 'waiting' };
    }

    let cookie = entry.cookie || '';
    for (const v of [data.session_cookie, data.cookie, data.sessionid, data.session_id]) {
      if (typeof v === 'string' && v) cookie = mergeCookies(cookie, [v]);
    }
    if (!hasLoginCookie(cookie) && data.redirect_url) {
      try {
        const target = new URL(String(data.redirect_url));
        if (/(^|\.)(qishui|douyin)\.com$/i.test(target.hostname)) {
          const rr = await fetch(target, {
            headers: { 'User-Agent': UA_WEB, Cookie: cookie || '' },
            redirect: 'follow', signal: AbortSignal.timeout(20000),
          });
          const extra = setCookiePairs(rr);
          if (extra) cookie = mergeCookies(cookie, [extra]);
        }
      } catch { /* ignore */ }
    }

    closeQrSession(key);
    if (!hasLoginCookie(cookie)) {
      return { state: 'error', message: '扫码成功但没拿到登录凭据，请重新获取二维码再扫一次' };
    }
    saveSession(cookie);
    return { state: 'confirmed' };
  }

  // ---- 账号 ----

  async function account() {
    if (!hasSession()) return null;
    const u = new URL('https://api.qishui.com/luna/pc/me');
    u.searchParams.set('aid', AID);
    let res;
    try {
      res = await fetch(u, {
        headers: {
          'User-Agent': UA_PC,
          'Content-Type': 'application/json; charset=utf-8',
          Cookie: cookieHeader(),
        },
        signal: AbortSignal.timeout(20000),
      });
    } catch (e) {
      throw new Error('汽水音乐账号服务连接失败，请稍后重试');
    }
    const j = await readJsonResponse(res);
    if (res.status === 401 || res.status === 403) throw Object.assign(new Error('汽水音乐登录已失效，请重新登录'), { code: 'auth-invalid' });
    if (!j) throw new Error('汽水音乐账号服务返回异常');
    const root = (j.data && typeof j.data === 'object' && !j.my_info && !j.user) ? j.data : j;
    const info = root.my_info || root.user || root.user_info || root.profile || root;
    if (!info || (!info.id && !info.user_id && !info.nickname)) {
      const msg = (j.message || j.status_msg || (root.status_info && root.status_info.status_msg) || '') + '';
      if (/登录|login|expire|失效/i.test(msg) || res.status === 401) {
        throw Object.assign(new Error('汽水音乐登录已失效，请重新登录'), { code: 'auth-invalid' });
      }
      throw new Error('汽水音乐账号信息读取失败');
    }
    const pickUrl = (v) => {
      if (!v) return '';
      if (typeof v === 'string') return v;
      if (Array.isArray(v)) return pickUrl(v[0]);
      if (Array.isArray(v.url_list) && v.url_list.length) return String(v.url_list[0]);
      if (Array.isArray(v.urls) && v.urls.length) return String(v.urls[0]);
      return String(v.url || v.uri || '');
    };
    const truthy = (v) => v === true || v === 1 || v === '1' || v === 'true';
    // 网页账号接口的头像是 larger_avatar_url / medium_avatar_url（{ uri, urls: [...] }）。
    const avatarUrl = pickUrl(info.larger_avatar_url || info.medium_avatar_url || info.avatar_large || info.avatar_url || info.avatar || info.avatar_medium || info.avatar_thumb);
    const stage = String(info.vip_stage || info.vipStage || '').toLowerCase();
    const isSvip = truthy(info.is_svip) || stage === 'svip';
    return {
      id: String(info.id || info.user_id || ''),
      nickname: String(info.nickname || info.name || ''),
      avatarUrl,
      isVip: truthy(info.is_vip) || truthy(info.isVip) || isSvip,
      isSvip,
    };
  }

  // ---- 播放 ----

  function cachePaths(id, quality) {
    const safe = String(id).replace(/[^0-9A-Za-z_-]/g, '_');
    const base = path.join(cacheDir, safe + '_' + quality);
    return { audio: (ext) => base + ext, meta: base + '.json' };
  }

  function cachedAt(id, q) {
    for (const ext of ['.m4a', '.flac']) {
      const p = cachePaths(id, q).audio(ext);
      try {
        const st = fs.statSync(p);
        if (st.size > 1000) {
          let meta = {};
          try { meta = JSON.parse(fs.readFileSync(cachePaths(id, q).meta, 'utf8')); } catch { meta = {}; }
          try { fs.utimesSync(p, new Date(), new Date()); } catch { /* ignore */ }
          return {
            url: pathToFileURL(p).href,
            preview: !!meta.preview,
            quality: meta.quality || q,
            bitrate: Number(meta.bitrate) || 0,
            expiresAt: null,
          };
        }
      } catch { /* not cached */ }
    }
    return null;
  }

  function findCached(id, maxRank) {
    const candidates = QUALITY_ORDER.filter((q) => (QUALITY_RANK[q] || 0) <= maxRank);
    for (const q of candidates) {
      const hit = cachedAt(id, q);
      if (hit) return hit;
    }
    return null;
  }

  function pruneCache() {
    try {
      const names = fs.readdirSync(cacheDir);
      const files = [];
      let total = 0;
      for (const name of names) {
        if (!/\.(m4a|flac|json)$/.test(name)) continue;
        try {
          const st = fs.statSync(path.join(cacheDir, name));
          if (!st.isFile()) continue;
          files.push({ path: path.join(cacheDir, name), size: st.size, mtime: st.mtimeMs });
          total += st.size;
        } catch { /* ignore */ }
      }
      if (total <= CACHE_LIMIT_BYTES) return;
      files.sort((a, b) => a.mtime - b.mtime);
      for (const f of files) {
        if (total <= CACHE_LIMIT_BYTES) break;
        try {
          fs.unlinkSync(f.path);
          total -= f.size;
        } catch { /* ignore */ }
      }
    } catch { /* ignore */ }
  }

  async function doSongUrl(id, wanted) {
    const maxRank = QUALITY_RANK[wanted] || QUALITY_RANK.highest;
    // 用户明确选了某一档时，先看这一档自己的缓存。不能因为以前听过「极高」的旧缓存，
    // 就把刚选的「无损」悄悄跳过去（2.6.26 的 qishui-audio 里只有普通三档缓存）。
    const cached = cachedAt(id, QUALITY_RANK[wanted] ? wanted : 'highest');
    if (cached) return cached;

    const q = new URLSearchParams({
      aid: AID, app_name: 'luna_pc', region: 'cn', geo_region: 'cn', os_region: 'cn', sim_region: '',
      iid: auth.iid, version_name: '3.5.1', version_code: '30050100', channel: 'official',
      build_mode: 'master', ac: 'wifi', tz_name: 'Asia/Shanghai', device_platform: 'web',
      device_type: 'Windows', media_type: 'track', media_id: String(id), queue_type: 'search_one_track',
    });
    const u = new URL('https://api.qishui.com/luna/media-player');
    u.search = q.toString();
    let res;
    try {
      res = await fetch(u, {
        headers: { 'User-Agent': UA_WEB, Accept: 'application/json, text/plain, */*', Cookie: cookieHeader() },
        signal: AbortSignal.timeout(30000),
      });
    } catch (e) {
      throw new Error('汽水音乐播放接口连接失败');
    }
    const j = await readJsonResponse(res);
    if (res.status === 401 || res.status === 403) throw Object.assign(new Error('汽水音乐登录已失效，请重新登录'), { code: 'auth-invalid' });
    if (!j) throw new Error('汽水音乐播放接口返回异常');
    const statusCode = Number(j.status_info && j.status_info.status_code);
    if (statusCode && statusCode !== 0) {
      const msg = String((j.status_info && j.status_info.status_msg) || j.message || '');
      if (/登录|login|expire|失效/i.test(msg)) throw Object.assign(new Error('汽水音乐登录已失效，请重新登录'), { code: 'auth-invalid' });
      throw new Error(msg || '汽水音乐播放接口暂时不可用');
    }
    const infos = Array.isArray(j.player_infos) ? j.player_infos : [];
    const info = infos.find((x) => String(x.media_id || '') === String(id)) || infos[0];
    if (!info) throw Object.assign(new Error('汽水音乐没有返回这首歌的播放信息'), { code: 'not-playable' });
    let vm = info.video_model;
    if (typeof vm === 'string') {
      try { vm = JSON.parse(vm); } catch { vm = null; }
    }
    const list = vm && Array.isArray(vm.video_list) ? vm.video_list : [];
    const usable = list.filter((v) => v && v.main_url && v.video_meta && QUALITY_RANK[v.video_meta.quality]);
    const within = usable.filter((v) => QUALITY_RANK[v.video_meta.quality] <= maxRank);
    if (!within.length) throw Object.assign(new Error('所选音质及以下档位没有可用音频'), { code: 'quality-unavailable' });
    let best = null;
    for (const v of within) {
      const rank = QUALITY_RANK[v.video_meta.quality];
      const bestRank = best ? QUALITY_RANK[best.video_meta.quality] : 0;
      if (!best || rank > bestRank || (rank === bestRank && (Number(v.video_meta.bitrate) || 0) > (Number(best.video_meta.bitrate) || 0))) best = v;
    }
    const meta = best.video_meta || {};
    const quality = meta.quality || wanted;
    const bitrate = Number(meta.bitrate) || 0;
    const durationSec = Number(vm.video_duration) || 0;
    const preview = durationSec > 0 && durationSec < 45;
    const enc = best.encrypt_info || {};
    // 选的档位这首歌没有、回退到了较低档位时，这一档可能以前已经缓存过。
    const cachedBest = cachedAt(id, quality);
    if (cachedBest) return cachedBest;
    if (enc.encrypt === true && enc.spade_a) {
      if (String(enc.encryption_method || '').toLowerCase() !== 'cenc-aes-ctr') {
        throw new Error('汽水音乐返回了不支持的加密方式');
      }
      let audioRes;
      try {
        audioRes = await fetch(best.main_url, {
          headers: { 'User-Agent': UA_WEB, Referer: 'https://api.qishui.com/' },
          signal: AbortSignal.timeout(600000),
        });
      } catch (e) {
        throw new Error('汽水音乐音频下载失败');
      }
      if (!audioRes.ok) throw new Error('汽水音乐音频下载失败（HTTP ' + audioRes.status + '）');
      const buf = Buffer.from(await audioRes.arrayBuffer());
      if (buf.length < 1000) throw new Error('汽水音乐音频下载不完整');
      const out = decryptAudio(buf, enc.spade_a);
      fs.mkdirSync(cacheDir, { recursive: true });
      const p = cachePaths(id, quality).audio(out.extension);
      writeFileAtomic(p, out.buffer);
      try {
        writeFileAtomic(cachePaths(id, quality).meta, JSON.stringify({ quality, bitrate, preview, savedAt: Date.now() }));
      } catch { /* ignore */ }
      pruneCache();
      return { url: pathToFileURL(p).href, preview, quality, bitrate, expiresAt: null };
    }
    // 没有加密信息的（明文直链）直接交给播放器。
    return { url: best.main_url, preview, quality, bitrate, expiresAt: vm.url_expire || null };
  }

  function songUrl(id, wanted) {
    const key = String(id) + ':' + String(wanted);
    if (pending.has(key)) return pending.get(key);
    const p = doSongUrl(id, wanted).finally(() => pending.delete(key));
    pending.set(key, p);
    return p;
  }

  const sweeper = setInterval(() => {
    const now = Date.now();
    for (const [k, v] of qrSessions) {
      if ((v.expireAt && now > v.expireAt + 60000) || now - (v.createdAt || 0) > 10 * 60 * 1000) closeQrSession(k);
    }
  }, 30000);
  if (typeof sweeper.unref === 'function') sweeper.unref();

  function dispose() {
    clearInterval(sweeper);
    for (const k of [...qrSessions.keys()]) closeQrSession(k);
    try { signer.dispose(); } catch { /* ignore */ }
  }

  return {
    hasSession,
    clearSession,
    qrKey,
    qrCreate,
    qrCheck,
    account,
    songUrl,
    dispose,
  };
}

module.exports = { createQishuiWeb, decryptAudio };
