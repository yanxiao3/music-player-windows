// 网易云音乐接口（主进程）：二维码登录 + 账号数据 + 播放地址 + 歌词
// 依赖 NeteaseCloudMusicApi（CommonJS，懒加载，避免拖慢启动）
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { writeFileAtomic } = require('./atomic-write.cjs');

const SESSION_FILE = 'netease-account.json';
const IMG_ATTRS = new Set(['path', 'domain', 'expires', 'max-age', 'httponly', 'secure', 'samesite', 'version', 'comment']);

function cookieFromSetCookies(arr) {
  const map = new Map();
  for (const sc of arr || []) {
    const pair = String(sc).split(';')[0].trim();
    const idx = pair.indexOf('=');
    if (idx > 0) map.set(pair.slice(0, idx), pair.slice(idx + 1));
  }
  return [...map].map(([k, v]) => `${k}=${v}`).join('; ');
}

// 把可能混杂 Set-Cookie 属性的 cookie 字符串清洗成 name=value; 形式
function cleanCookie(raw) {
  const map = new Map();
  for (const part of String(raw || '').split(';')) {
    const s = part.trim();
    const idx = s.indexOf('=');
    if (idx <= 0) continue;
    const k = s.slice(0, idx).trim();
    const v = s.slice(idx + 1).trim();
    if (IMG_ATTRS.has(k.toLowerCase())) continue;
    map.set(k, v);
  }
  return [...map].map(([k, v]) => `${k}=${v}`).join('; ');
}

function shortProfile(profile) {
  if (!profile) return null;
  return {
    userId: profile.userId,
    nickname: profile.nickname || '网易云用户',
    avatarUrl: profile.avatarUrl || null,
    vipType: profile.vipType || 0,
  };
}

function errMsg(e) {
  if (!e) return '未知错误';
  if (typeof e === 'string') return e;
  if (e.body && e.body.message) return e.body.message;
  if (e.body && e.body.msg) return e.body.msg;
  return e.message || String(e);
}

function createNetease(userDataDir) {
  const sessionFile = path.join(userDataDir, SESSION_FILE);
  let session = { cookie: '', profile: null };
  let api = null;

  function load() {
    try {
      const raw = fs.readFileSync(sessionFile, 'utf-8');
      const data = JSON.parse(raw);
      if (data && typeof data.cookie === 'string' && data.cookie.includes('MUSIC_U=')) {
        session = { cookie: cleanCookie(data.cookie), profile: shortProfile(data.profile) };
      }
    } catch {
      session = { cookie: '', profile: null };
    }
  }
  function persist() {
    try {
      writeFileAtomic(sessionFile, JSON.stringify(session));
    } catch {
      /* 忽略写盘失败，内存态仍可用 */
    }
  }
  load();

  function getApi() {
    if (!api) api = require('NeteaseCloudMusicApi');
    return api;
  }

  function mergeSetCookies(setCookies) {
    const map = new Map();
    const add = (raw) => {
      const s = String(raw || '');
      const idx = s.indexOf('=');
      if (idx <= 0) return;
      const k = s.slice(0, idx).trim();
      const v = s.slice(idx + 1).trim();
      if (!k || IMG_ATTRS.has(k.toLowerCase())) return;
      map.set(k, v);
    };
    for (const part of String(session.cookie || '').split(';')) add(part.trim());
    for (const sc of setCookies || []) {
      const parts = String(sc || '').split(';');
      const pair = String(parts.shift() || '');
      const idx = pair.indexOf('=');
      if (idx <= 0) continue;
      const k = pair.slice(0, idx).trim();
      const v = pair.slice(idx + 1).trim();
      if (!k || IMG_ATTRS.has(k.toLowerCase())) continue;
      let remove = false;
      for (const attr of parts) {
        const at = attr.indexOf('=');
        const name = (at < 0 ? attr : attr.slice(0, at)).trim().toLowerCase();
        const value = at < 0 ? '' : attr.slice(at + 1).trim();
        if (name === 'max-age' && Number(value) <= 0) remove = true;
        if (name === 'expires') {
          const expires = Date.parse(value);
          if (Number.isFinite(expires) && expires <= Date.now()) remove = true;
        }
      }
      if (remove) map.delete(k);
      else map.set(k, v);
    }
    if (map.size === 0 && String(session.cookie || '') === '' && !(setCookies || []).length) return '';
    return [...map].map(([k, v]) => `${k}=${v}`).join('; ');
  }

  async function call(name, params = {}, withCookie = true) {
    const N = getApi();
    const fn = N[name];
    if (typeof fn !== 'function') throw new Error('接口模块不存在: ' + name);
    const q = { ...params };
    if (withCookie && session.cookie) q.cookie = session.cookie;
    let r;
    try {
      r = await fn(q);
    } catch (e) {
      // 模块抛出的非 Error 对象（{status, body}）统一转成人能看懂的错误
      const err = new Error(errMsg(e));
      if (e && e.body) err.body = e.body;
      if (e && e.body && e.body.code) err.code = e.body.code;
      throw err;
    }
    if (!r || (r.status && r.status !== 200)) {
      const err = new Error(errMsg(r) || '请求失败');
      if (r && r.body) err.body = r.body;
      throw err;
    }
    if (r.body && r.body.code && r.body.code !== 200) {
      const err = new Error(r.body.message || r.body.msg || '请求失败(' + r.body.code + ')');
      err.body = r.body;
      err.code = r.body.code;
      throw err;
    }
    if (withCookie && session.cookie && Array.isArray(r.cookie) && r.cookie.length > 0) {
      const merged = mergeSetCookies(r.cookie);
      if (merged && merged !== session.cookie) {
        session.cookie = merged;
        persist();
      }
    }
    return r.body || {};
  }

  async function callRaw(name, params = {}) {
    const N = getApi();
    const fn = N[name];
    if (typeof fn !== 'function') throw new Error('接口模块不存在: ' + name);
    const q = { ...params };
    if (session.cookie) q.cookie = session.cookie;
    return fn(q);
  }

  function requireLogin() {
    if (!session.cookie) throw new Error('请先登录网易云账号');
  }

  // ── 登录 ────────────────────────────────────────────────
  async function qrKey() {
    const body = await call('login_qr_key', { timestamp: Date.now() }, false);
    const key = body.data && body.data.unikey;
    if (!key) throw new Error('获取二维码失败');
    return { key };
  }

  async function qrCreate(key) {
    const body = await call('login_qr_create', { key, qrimg: true, timestamp: Date.now() }, false);
    const d = body.data || {};
    if (!d.qrurl) throw new Error('生成二维码失败');
    return { qrurl: d.qrurl, qrimg: d.qrimg || null };
  }

  async function qrCheck(key) {
    const N = getApi();
    let r;
    try {
      r = await N.login_qr_check({ key, type: 3, timestamp: Date.now() });
    } catch (e) {
      throw new Error('检查扫码状态失败：' + errMsg(e));
    }
    const body = (r && r.body) || {};
    const code = Number(body.code) || 801;
    if (code !== 803) {
      return { code, message: body.message || body.msg || '', profile: null };
    }
    let cookie = cookieFromSetCookies(r.cookie);
    if (!cookie.includes('MUSIC_U=')) cookie = cleanCookie(body.cookie);
    if (!cookie.includes('MUSIC_U=')) {
      return { code: 800, message: '登录凭据缺失，请刷新二维码重试', profile: null };
    }
    session.cookie = cookie;
    let profile = null;
    try {
      const acct = await call('user_account', {});
      profile = shortProfile(acct.profile);
    } catch {
      profile = null;
    }
    if (!profile) {
      session.cookie = '';
      session.profile = null;
      return { code: 800, message: '获取账号信息失败，请刷新二维码重试', profile: null };
    }
    session.profile = profile;
    persist();
    return { code: 803, message: '登录成功', profile };
  }

  async function account() {
    if (!session.cookie) return { loggedIn: false, profile: null };
    try {
      const acct = await call('user_account', {});
      const profile = shortProfile(acct && acct.profile);
      if (!profile) {
        // 已保存的登录态不因接口一次没返回账号就清掉，避免每次启动都要重新扫码
        if (session.profile) return { loggedIn: true, profile: session.profile, offline: true };
        session = { cookie: '', profile: null };
        persist();
        return { loggedIn: false, profile: null };
      }
      session.profile = profile;
      persist();
      let extras = null;
      try {
        extras = await profileExtras(profile.userId);
      } catch {
        extras = null;
      }
      return { loggedIn: true, profile, extras };
    } catch (e) {
      // 网络错误时保留本地会话，标记暂时不可用
      if (session.profile) return { loggedIn: true, profile: session.profile, offline: true };
      return { loggedIn: false, profile: null, error: errMsg(e) };
    }
  }

  // VIP / SVIP 状态：vip_info_v2 的 redplus 是黑胶 SVIP，associator / musicPackage 是普通 VIP
  async function vipInfo(uid) {
    requireLogin();
    const body = await call('vip_info_v2', { uid });
    const d = body.data || {};
    const now = Number(body.now) || Date.now();
    const redplus = d.redplus || {};
    const associator = d.associator || {};
    const musicPackage = d.musicPackage || {};
    const isSvip = Number(redplus.expireTime) > now;
    const isVip = isSvip || Number(associator.expireTime) > now || Number(musicPackage.expireTime) > now;
    const vipType = Number((session.profile && session.profile.vipType) || 0);
    const fallbackSvip = (vipType & 100) === 100 || vipType === 110;
    const svip = isSvip || fallbackSvip;
    const vip = isVip || svip || vipType > 0;
    return {
      isSvip: svip,
      isVip: vip,
      label: svip ? 'SVIP' : vip ? 'VIP' : '',
      level: Number(d.redVipLevel) || 0,
      expireTime: Math.max(
        Number(redplus.expireTime) || 0,
        Number(associator.expireTime) || 0,
        Number(musicPackage.expireTime) || 0,
      ),
    };
  }

  // 累计听歌时长：listen_data_total 的 totalDuration 单位是秒
  async function listenStats() {
    requireLogin();
    const body = await call('listen_data_total', {});
    const d = body.data || {};
    const totalSeconds = Math.max(0, Number(d.totalDuration) || 0);
    return { totalSeconds };
  }

  async function profileExtras(uid) {
    const [vip, listen] = await Promise.allSettled([vipInfo(uid), listenStats()]);
    return {
      vip: vip.status === 'fulfilled' ? vip.value : null,
      listen: listen.status === 'fulfilled' ? listen.value : null,
    };
  }

  async function logout() {
    session = { cookie: '', profile: null };
    try {
      fs.rmSync(sessionFile, { force: true });
    } catch {
      /* 忽略 */
    }
    return { loggedIn: false, profile: null };
  }

  // ── 账号内容 ────────────────────────────────────────────
  async function userPlaylists(uid) {
    requireLogin();
    if (!uid) throw new Error('缺少用户 ID');
    const all = [];
    const limit = 100;
    for (let offset = 0, page = 0; page < 30; page += 1) {
      const body = await call('user_playlist', { uid, limit, offset });
      const list = Array.isArray(body.playlist) ? body.playlist : [];
      all.push(...list);
      if (list.length < limit || !body.more) break;
      offset += limit;
    }
    return all.map((p) => ({
      id: p.id,
      name: p.name || '未命名歌单',
      coverImgUrl: p.coverImgUrl || null,
      trackCount: p.trackCount || 0,
      playCount: p.playCount || 0,
      creator: (p.creator && p.creator.nickname) || '',
      subscribed: Boolean(p.subscribed),
      specialType: p.specialType || 0,
      description: p.description || '',
      updateTime: p.updateTime || 0,
    }));
  }

  async function songsByIds(ids, extra = {}) {
    const clean = [...new Set((ids || []).map((x) => Number(x)).filter((x) => Number.isFinite(x) && x > 0))];
    const out = [];
    for (let i = 0; i < clean.length; i += 400) {
      const chunk = clean.slice(i, i + 400);
      const body = await call('song_detail', { ids: chunk.join(','), ...extra });
      if (Array.isArray(body.songs)) out.push(...body.songs);
    }
    return out;
  }

  async function likedSongs(uid) {
    requireLogin();
    if (!uid) throw new Error('缺少用户 ID');
    const body = await call('likelist', { uid });
    const ids = Array.isArray(body.ids) ? body.ids : [];
    const songs = await songsByIds(ids);
    // 保持喜欢列表原有顺序
    const byId = new Map(songs.map((s) => [Number(s.id), s]));
    return ids.map((id) => byId.get(Number(id))).filter(Boolean);
  }

  async function collectionSongs(id) {
    requireLogin();
    if (!id) throw new Error('缺少歌单 ID');
    const first = await call('playlist_detail', { id, n: 1, s: 0 });
    const total = Number(first.playlist && first.playlist.trackCount) || 0;
    if (total === 0) return [];
    const all = [];
    const limit = 1000;
    for (let offset = 0; offset < total; offset += limit) {
      const body = await call('playlist_track_all', { id, limit, offset, s: 0 });
      const songs = Array.isArray(body.songs) ? body.songs : [];
      all.push(...songs);
      if (songs.length === 0) break;
    }
    return all;
  }

  async function likedPlaylistId(uid) {
    const playlists = await userPlaylists(uid);
    const liked = playlists.find((p) => Number(p.specialType) === 5 || p.subscribed === false && p.name === '我喜欢的音乐');
    return liked ? liked.id : null;
  }

  async function subscribedAlbums() {
    requireLogin();
    const all = [];
    const limit = 50;
    for (let offset = 0, page = 0; page < 40; page += 1) {
      const body = await call('album_sublist', { limit, offset });
      // album_sublist 实际把收藏专辑放在 data 字段（2026-12 实测），albums 只是旧文档写法
      const list = Array.isArray(body.albums)
        ? body.albums
        : Array.isArray(body.data)
          ? body.data
          : [];
      all.push(...list);
      const total = Number(body.count) || 0;
      const hasMore = body.hasMore === true || (total > 0 && offset + list.length < total);
      if (list.length < limit || !hasMore) break;
      offset += limit;
    }
    return all.map((a) => ({
      id: a.id,
      name: a.name || '未命名专辑',
      picUrl: (a.picUrl || a.blurPicUrl || '').replace(/^http:\/\//, 'https://') || null,
      artist: a.artist ? a.artist.name : (a.artists && a.artists[0] && a.artists[0].name) || '',
      size: a.size || 0,
      publishTime: a.publishTime || 0,
      company: a.company || '',
      description: a.description || '',
    }));
  }

  async function albumSongs(id) {
    requireLogin();
    const body = await call('album', { id });
    const album = body.album || {};
    const songs = Array.isArray(body.songs) ? body.songs : [];
    return {
      album: {
        id: album.id || id,
        name: album.name || '未命名专辑',
        picUrl: album.picUrl || null,
        artist: (album.artist && album.artist.name) || '',
        publishTime: album.publishTime || 0,
        description: album.description || '',
      },
      songs,
    };
  }

  async function subscribedPodcasts() {
    requireLogin();
    const all = [];
    const limit = 50;
    for (let offset = 0, page = 0; page < 40; page += 1) {
      const body = await call('dj_sublist', { limit, offset });
      const list = Array.isArray(body.djRadios) ? body.djRadios
        : Array.isArray(body.data) ? body.data
        : Array.isArray(body.radios) ? body.radios : [];
      all.push(...list);
      const total = Number(body.count) || 0;
      const hasMore = body.hasMore === true || (total > 0 && offset + list.length < total);
      if (list.length < limit || !hasMore) break;
      offset += limit;
    }
    return all.map((r) => ({
      id: r.id,
      name: r.name || '未命名播客',
      picUrl: (r.picUrl || r.coverUrl || '').replace(/^http:\/\//, 'https://') || null,
      djName: r.djName || (r.dj && r.dj.nickname) || '',
      programCount: r.programCount || 0,
      description: r.desc || r.description || '',
      category: r.category || '',
    }));
  }

  async function podcastPrograms(rid, name) {
    requireLogin();
    if (!rid) throw new Error('缺少播客 ID');
    const all = [];
    const limit = 100;
    for (let offset = 0, page = 0; page < 40; page += 1) {
      const body = await call('dj_program', { rid, limit, offset, asc: false });
      const list = Array.isArray(body.programs) ? body.programs : [];
      all.push(...list);
      const total = Number(body.count) || 0;
      const more = body.more === true || (total > 0 && offset + list.length < total);
      if (list.length < limit || !more) break;
      offset += limit;
    }
    return all.map((p) => {
      const song = p.mainSong || {};
      const ar = song.ar || song.artists || [];
      const al = song.al || song.album || {};
      return {
        ...song,
        id: Number(song.id || p.mainSongId),
        name: p.name || song.name || '未命名节目',
        programId: p.programId,
        coverUrl: p.coverUrl || (al && al.picUrl) || null,
        duration: Number(p.duration) || Number(song.dt) || Number(song.duration) || 0,
        ar: ar.length > 0 ? ar : [{ id: 0, name: (p.dj && p.dj.nickname) || name || '播客' }],
        al: { ...al, name: name || al.name || '播客', picUrl: p.coverUrl || al.picUrl || null },
      };
    });
  }

  // ── 播放 ────────────────────────────────────────────────
  // 网易云 2026 年起 song_url_v1 对普通请求返回 -460 风控；旧的 song_url 接口仍正常。
  // 旧接口按码率请求，返回实际拿到的 level/br。
  const QUALITY_BR = [
    ['lossless', 999000],
    ['exhigh', 320000],
    ['higher', 192000],
    ['standard', 128000],
  ];
  // 菜单从低到高。回退只允许从所选档向下，不能因低档失败反而升到高档。
  const QUALITY_ORDER = [
    'standard',
    'higher',
    'exhigh',
    'lossless',
    'hires',
    'jyeffect',
    'sky',
    'jymaster',
  ];
  const SVIP_LEVELS = ['hires', 'jyeffect', 'jymaster', 'sky'];
  // 2026-12 实测：song_url_v1 需要 Android 身份参数，否则普通档位会被风控为 -460
  function androidCookie() {
    return session.cookie ? `${session.cookie}; os=android; appver=9.5.61` : '';
  }

  async function songUrlByOld(id, level) {
    const pair = QUALITY_BR.find(([key]) => key === level) || QUALITY_BR[QUALITY_BR.length - 1];
    const body = await call('song_url', { id, br: pair[1], realIP: '116.25.146.177' });
    const item = Array.isArray(body.data) ? body.data[0] : null;
    if (item && item.url) {
      return {
        url: item.url.replace(/^http:\/\//, 'https://'),
        level: item.level || pair[0],
        br: item.br || pair[1],
        size: item.size || 0,
        type: item.type || '',
      };
    }
    throw new Error((item && (item.message || item.msg)) || '该歌曲暂无可用播放地址（可能需要 VIP 或版权受限）');
  }

  async function songUrlByV1(id, level) {
    const body = await call(
      'song_url_v1',
      { id, level, encodeType: 'flac', cookie: androidCookie() },
      false,
    );
    const item = Array.isArray(body.data) ? body.data[0] : null;
    if (!item || !item.url) {
      throw new Error((item && (item.message || item.msg)) || '该音质暂无资源');
    }
    return {
      url: item.url.replace(/^http:\/\//, 'https://'),
      level: item.level || level,
      br: item.br || 0,
      size: item.size || 0,
      type: item.type || '',
      encodeType: item.encodeType || '',
    };
  }

  async function songUrl(id, quality = 'exhigh') {
    requireLogin();
    if (!id) throw new Error('缺少歌曲 ID');
    const requestedIndex = QUALITY_ORDER.includes(quality)
      ? QUALITY_ORDER.indexOf(quality)
      : QUALITY_ORDER.indexOf('exhigh');
    const order = QUALITY_ORDER.slice(0, requestedIndex + 1).reverse();
    let lastErr = null;
    for (const level of order) {
      try {
        if (SVIP_LEVELS.includes(level)) {
          return await songUrlByV1(id, level);
        }
        return await songUrlByOld(id, level);
      } catch (e) {
        lastErr = e;
      }
    }
    if (lastErr) throw new Error('获取播放地址失败：' + ((lastErr && lastErr.message) || '未知错误'));
    throw new Error('该歌曲暂无可用播放地址（可能需要 VIP 或版权受限）');
  }

  async function lyric(id) {
    requireLogin();
    if (!id) throw new Error('缺少歌曲 ID');
    const body = await call('lyric', { id });
    return {
      lrc: (body.lrc && body.lrc.lyric) || '',
      tlyric: (body.tlyric && body.tlyric.lyric) || '',
      romalrc: (body.romalrc && body.romalrc.lyric) || '',
    };
  }

  // 正常播完一首网易云在线歌曲后，按真实播放时长向网易云打卡，让听歌时长/排行能计入
  async function scrobble(id, time) {
    requireLogin();
    const songId = Number(id);
    const seconds = Math.round(Number(time) || 0);
    if (!songId || seconds <= 0) return { ok: false };
    const body = await call('scrobble', { id: songId, sourceid: 0, time: seconds });
    return { ok: Number(body.code) === 200, time: seconds };
  }

  // 网易云动态封面：普通歌曲返回空，带动态封面的歌曲返回 mp4 地址（签名 URL，短时有效）
  async function dynamicCover(id) {
    const songId = Number(id);
    if (!songId || !session.cookie) return { url: null };
    const body = await call('song_dynamic_cover', { id: songId });
    const d = body && body.data;
    const raw = d && (d.videoPlayUrl || d.videoUrl || d.url);
    const url = typeof raw === 'string' && raw ? raw.replace(/^http:\/\//, 'https://') : null;
    return { url };
  }

  const handlers = {
    'netease:qr-key': () => qrKey(),
    'netease:qr-create': (key) => qrCreate(key),
    'netease:qr-check': (key) => qrCheck(key),
    'netease:account': () => account(),
    'netease:extras': (uid) => profileExtras(uid),
    'netease:logout': () => logout(),
    'netease:playlists': (uid) => userPlaylists(uid),
    'netease:liked': (uid) => likedSongs(uid),
    'netease:playlist-tracks': (id) => collectionSongs(id),
    'netease:albums': () => subscribedAlbums(),
    'netease:album-tracks': (id) => albumSongs(id),
    'netease:podcasts': () => subscribedPodcasts(),
    'netease:radio-programs': (rid, name) => podcastPrograms(rid, name),
    'netease:song-url': (id, level) => songUrl(id, level),
    'netease:lyric': (id) => lyric(id),
    'netease:dynamic-cover': (id) => dynamicCover(id),
    'netease:scrobble': (id, time) => scrobble(id, time),
  };

  return { handlers, getSession: () => session };
}

module.exports = { createNetease, cleanCookie };
