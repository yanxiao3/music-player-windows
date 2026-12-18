'use strict';

// 其它音乐平台：QQ 音乐（本地嵌入其 API 服务）+ 汽水音乐（官方 API 客户端）。
// 所有函数都把各家的原始响应压成播放器使用的统一曲目/歌单/账号结构。

const fs = require('node:fs');
const path = require('node:path');
const net = require('node:net');
const crypto = require('node:crypto');
const { writeFileAtomic } = require('./atomic-write.cjs');
const { createQishuiWeb } = require('./qishui-web.cjs');

const PROVIDER_NAMES = { qq: 'QQ音乐', qishui: '汽水音乐' };

function readJson(file, fallback) {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch {
    return fallback;
  }
}

function writeJson(file, value) {
  try {
    writeFileAtomic(file, JSON.stringify(value));
  } catch { /* 凭据写盘失败不应影响本次播放 */ }
}

function str(v) {
  return v === undefined || v === null ? '' : String(v);
}

function imageUrl(x) {
  if (!x) return '';
  if (typeof x === 'string') return x;
  const uri = x.uri || x.uriPath || x.path;
  const base = Array.isArray(x.urls) && x.urls.length ? x.urls[0] : x.url;
  // 汽水头像的 urls 已经是完整签名地址，标记 need_complete_url=true，不能再拼一次 uri。
  let out = '';
  if (x.need_complete_url === true && base) out = String(base);
  else if (uri && base) out = String(base).replace(/\/?$/, '/') + String(uri).replace(/^\//, '');
  else out = x.url || x.url_cover?.url || '';
  // 汽水的图片对象需要图片处理后缀，原样请求无后缀的地址会被图床拒绝（400）。
  if (out && x.template_prefix && !out.includes('~') && !out.includes('?')) {
    out += `~${x.template_prefix}-crop-center:500:500.jpg`;
  }
  return out;
}

function mapQQSong(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const mid = str(raw.songmid || raw.mid || raw.songMid);
  if (!mid) return null;
  const singers = Array.isArray(raw.singer) ? raw.singer : Array.isArray(raw.singers) ? raw.singers : [];
  const artist = singers.map((s) => (s && (s.name || s.title)) || '').filter(Boolean).join(' / ') || '未知歌手';
  const al = raw.album || {};
  const album = al.name || raw.albumname || raw.album_name || '未知专辑';
  let duration = Number(raw.interval) || 0;
  if (duration > 10000) duration = duration / 1000;
  const albummid = al.mid || raw.albummid || raw.albumMid || '';
  const coverUrl = raw.coverUrl || al.cover || (albummid ? `https://y.qq.com/music/photo_new/T002R300x300M000${albummid}.jpg?max_age=2592000` : '');
  return {
    id: 'qq:' + mid,
    source: 'qq',
    providerId: mid,
    title: raw.name || raw.title || raw.songname || '未知歌曲',
    artist,
    album,
    albumArtist: singers.length ? singerName(singers[0]) : artist,
    duration,
    coverUrl,
    src: null,
    relPath: null,
    fileName: null,
    year: null,
    genre: '',
    trackNo: null,
    lyrics: null,
  };
}

function singerName(s) {
  return (s && (s.name || s.title)) || '';
}

function mapQishuiSong(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const base = raw.base_info || raw;
  const rel = raw.related_info || {};
  const disp = raw.display_info || {};
  const id = str(base.id || raw.id);
  if (!id) return null;
  const artists = (Array.isArray(rel.artist_links) ? rel.artist_links : Array.isArray(rel.artists) ? rel.artists : [])
    .map((a) => (a && (a.name || a.artist_name)) || '').filter(Boolean).join(' / ') || '未知歌手';
  const cover = imageUrl(disp.cover_url || raw.cover_url || raw.cover || rel.cover_url);
  return {
    id: 'qs:' + id,
    source: 'qishui',
    providerId: id,
    title: base.name || base.title || raw.name || '未知歌曲',
    artist: artists,
    album: (rel.album_link && (rel.album_link.name || rel.album_link.title)) || rel.album_name || '未知专辑',
    albumArtist: artists,
    duration: Math.round((Number(base.duration_ms) || 0) / 1000),
    coverUrl: cover,
    src: null,
    relPath: null,
    fileName: null,
    year: null,
    genre: '',
    trackNo: null,
    lyrics: null,
  };
}

function emptyAccount(provider) {
  return {
    provider,
    loggedIn: false,
    nickname: '',
    avatarUrl: '',
    vipLabel: '',
    listenSeconds: null,
    isVip: false,
    isSvip: false,
    membershipTier: 'free',
  };
}

function getFreePort() {
  return new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.unref();
    srv.on('error', reject);
    srv.listen(0, '127.0.0.1', () => {
      const p = srv.address().port;
      srv.close(() => resolve(p));
    });
  });
}

function createProviders(userDataDir) {
  const qishuiWeb = createQishuiWeb(userDataDir);
  const qqSecretFile = path.join(userDataDir, 'qq-session-secret.txt');
  const qqTokenFile = path.join(userDataDir, 'qq-session-token.json');
  const qqSessionFile = path.join(userDataDir, 'qq-auth-session.json');
  let qqContextPromise = null;
  let qqToken = '';
  let qqProfile = null;

  // ---------- 汽水音乐 ----------
  let qs = null;
  let qsSessions = null;
  function getQishui() {
    if (qs) return qs;
    const { createQishuiApi, createQishuiDeviceId } = require('qishui-music-api');
    const file = path.join(userDataDir, 'qishui-session.json');
    let saved = readJson(file, null);
    if (!saved || typeof saved !== 'object') saved = {};
    let deviceId = saved.deviceId;
    if (!deviceId) deviceId = createQishuiDeviceId();
    let revision = Number(saved.revision) || 0;
    let current = saved.session || null;
    qsSessions = {
      deviceId,
      get revision() { return revision; },
      get() { return current; },
      set(session) {
        current = session || null;
        revision += 1;
        writeJson(file, { deviceId, revision, session: current });
      },
      clear() {
        current = null;
        revision += 1;
        writeJson(file, { deviceId, revision, session: null });
      },
    };
    qs = createQishuiApi({ deviceId, sessions: qsSessions });
    return qs;
  }

  async function qsRequest(op, params) {
    const api = getQishui();
    const r = await api.request(op, params || {});
    if (!r || r.ok !== true) {
      const err = (r && r.error) || {};
      const code = err.code || '';
      let msg = err.message || '汽水音乐请求失败';
      if (code === 'auth-required') msg = '请先登录汽水音乐';
      else if (code === 'not-playable') msg = '汽水音乐暂未返回可播放地址（可能需登录或无版权）';
      else if (code === 'unavailable') msg = '汽水音乐服务暂时不可用';
      const e = new Error(msg);
      e.code = code;
      throw e;
    }
    return r.data;
  }

  async function qsAccount() {
    if (qishuiWeb.hasSession()) {
      try {
        const w = await qishuiWeb.account();
        if (w && w.id) {
          // 网页账号接口把 SVIP 也会标成 vip_stage: 'vip'，旧账号态接口才给出真实档位。
          // 以网页登录态为准，再尽量用旧接口补上 SVIP，避免把先生的档位显示降成“会员”。
          let legacyStage = '';
          try {
            const legacy = await qsRequest('login_status');
            legacyStage = String((legacy && legacy.vipStage) || '').toLowerCase();
          } catch { /* 旧登录态不可用时按网页接口自己的档位 */ }
          const isSvip = !!w.isSvip || legacyStage === 'svip';
          const isVip = !!w.isVip || isSvip;
          return {
            provider: 'qishui',
            loggedIn: true,
            nickname: w.nickname || '汽水音乐用户',
            avatarUrl: w.avatarUrl || '',
            vipLabel: isSvip ? 'SVIP' : isVip ? '会员' : '普通用户',
            listenSeconds: null,
            isVip,
            isSvip,
            membershipTier: isSvip ? 'svip' : isVip ? 'vip' : 'free',
          };
        }
        qishuiWeb.clearSession();
      } catch (e) {
        if (e && e.code === 'auth-invalid') qishuiWeb.clearSession();
        // 网页账号通道暂时不可用时，继续尝试旧的登录态接口。
      }
    }
    let user = null;
    try {
      user = await qsRequest('login_status');
    } catch (e) {
      if (/登录|auth/i.test(e.message) || e.code === 'auth-required') return emptyAccount('qishui');
      // 登录状态接口也可能因网络失败：此时不谎报已登录，交给前端展示未登录 + 错误重试
      throw e;
    }
    if (!user || !user.id) return emptyAccount('qishui');
    const avatar = typeof user.avatar === 'string' ? user.avatar : imageUrl(user.avatar) || '';
    const isSvip = String(user.vipStage || '').toLowerCase() === 'svip';
    const isVip = user.isVip === true || isSvip;
    return {
      provider: 'qishui',
      loggedIn: true,
      nickname: user.nickname || '汽水音乐用户',
      avatarUrl: avatar,
      vipLabel: isSvip ? 'SVIP' : isVip ? '会员' : '普通用户',
      listenSeconds: null,
      isVip,
      isSvip,
      membershipTier: isSvip ? 'svip' : isVip ? 'vip' : 'free',
    };
  }

  async function qsPlaylists() {
    const all = [];
    let offset = 0;
    for (let i = 0; i < 10; i += 1) {
      const r = await qsRequest('user_playlists', { limit: 100, offset });
      const items = Array.isArray(r.items) ? r.items : [];
      all.push(...items);
      if (!r.hasMore || !items.length) break;
      offset = r.nextOffset ?? offset + items.length;
    }
    return all.map((p) => {
      const bi = p.base_info || {};
      const di = p.display_info || {};
      const rel = p.relation_info || {};
      return {
        provider: 'qishui',
        id: str(bi.id || p.id),
        title: bi.title || bi.name || '未命名歌单',
        coverUrl: imageUrl(di.url_cover || di.cover_url || p.cover),
        count: Number(p.resource_cnt?.track_cnt ?? p.track_cnt ?? p.total) || 0,
        ownerId: str(bi.owner_id || rel.owner?.id || p.owner_id),
        ownerName: rel.owner?.nickname || p.owner?.nickname || '汽水音乐',
      };
    }).filter((p) => p.id);
  }

  async function qsPlaylistTracks(id, ownerId = '') {
    const all = [];
    let offset = 0;
    for (let i = 0; i < 20; i += 1) {
      const r = await qsRequest('playlist_tracks', { id, ownerId: ownerId || '', limit: 100, offset });
      const items = Array.isArray(r.items) ? r.items : [];
      all.push(...items);
      if (!r.hasMore || !items.length) break;
      offset = r.nextOffset ?? offset + items.length;
    }
    return all.map(mapQishuiSong).filter(Boolean);
  }

  async function qsLiked() {
    const r = await qsRequest('liked_songs', {});
    const ids = Array.isArray(r.ids) ? r.ids : [];
    // 网易云以外没有现成的批量公开曲目接口，逐首补详情，限并发避免被限流。
    const result = new Array(ids.length).fill(null);
    let cursor = 0;
    async function worker() {
      while (cursor < ids.length) {
        const idx = cursor;
        cursor += 1;
        try {
          const raw = await qsRequest('song_detail', { id: ids[idx] });
          result[idx] = mapQishuiSong(raw);
        } catch { /* 单曲详情失败跳过 */ }
      }
    }
    await Promise.all(Array.from({ length: Math.min(6, ids.length) }, worker));
    return result.filter(Boolean);
  }

  const QISHUI_QUALITY_RANK = { medium: 1, higher: 2, highest: 3, hi_res: 4, spatial: 5, lossless: 6 };
  const QISHUI_QUALITY_ALIAS = { standard: 'medium', high: 'highest', hires: 'hi_res' };

  function resolveQishuiQuality(quality) {
    const raw = String(quality || 'highest').toLowerCase();
    const wanted = QISHUI_QUALITY_ALIAS[raw] || raw;
    return QISHUI_QUALITY_RANK[wanted] ? wanted : 'highest';
  }

  async function qsSongUrl(id, quality = 'highest') {
    const wanted = resolveQishuiQuality(quality);
    const maxRank = QISHUI_QUALITY_RANK[wanted];

    // 有本人登录的汽水网页账号时，先走官方账号态接口：SVIP 歌曲会下发完整音频的
    // spade_a 加密流，解到本机缓存后给播放器。失败再退回下面的公开 H5 接口。
    if (qishuiWeb.hasSession()) {
      try {
        const web = await qishuiWeb.songUrl(id, wanted);
        if (web && web.url) return web;
      } catch (e) {
        if (e && e.code === 'auth-invalid') qishuiWeb.clearSession();
      }
    }

    // 汽水 App 的 media/mget 目前对这类账号不返回 player_info，0.2.2 的 audio 操作会一直失败。
    // 官方 H5 页面的 SEO 音频接口实际返回 3 档 AAC：medium / higher / highest（64/128/256 kbps）。
    // 免费歌可完整播放，VIP 歌曲只有官方试听片段；如果选的档位不存在，就取不高于它的最高档。
    try {
      const u = new URL('https://beta-luna.douyin.com/luna/h5/seo_track');
      u.searchParams.set('track_id', String(id));
      u.searchParams.set('device_platform', 'web');
      const res = await fetch(u, { signal: AbortSignal.timeout(30000) });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const j = await res.json();
      const track = (j && j.seo_track && j.seo_track.track) || {};
      const player = (j && j.track_player) || {};
      let vm = player.video_model;
      if (typeof vm === 'string') {
        try { vm = JSON.parse(vm); } catch { vm = null; }
      }
      const list = vm && Array.isArray(vm.video_list) ? vm.video_list : [];
      const withinWanted = list.filter((v) => {
        const rank = QISHUI_QUALITY_RANK[v && v.video_meta && v.video_meta.quality];
        return rank && rank <= maxRank;
      });
      if (withinWanted.length === 0) {
        throw Object.assign(new Error('所选音质及以下档位没有可用音频'), {
          code: 'quality-unavailable',
        });
      }
      const pool = withinWanted;
      let best = null;
      for (const v of pool) {
        if (!v || !v.main_url) continue;
        const bitrate = Number(v.video_meta && v.video_meta.bitrate) || 0;
        const bestBitrate = best ? Number(best.video_meta && best.video_meta.bitrate) || 0 : -1;
        if (!best || bitrate > bestBitrate) best = v;
      }
      if (!best) throw new Error('没有可用的音频地址');
      const auditionMs = Number(track.audition_info && track.audition_info.duration_ms)
        || Number(track.preview && track.preview.duration) || 0;
      const meta = best.video_meta || {};
      return {
        url: best.main_url,
        preview: auditionMs > 0,
        quality: meta.quality || wanted,
        bitrate: Number(meta.bitrate) || 0,
        expiresAt: player.expire_at || vm.url_expire || null,
      };
    } catch (seoError) {
      if (seoError && seoError.code === 'quality-unavailable') {
        throw seoError;
      }
      // H5 接口临时失败时，再给老的车机 audio 接口一次机会（有的歌/账号它会返回明文链接）。
      try {
        const r = await qsRequest('audio', { id, quality: wanted === 'medium' ? 'standard' : 'high' });
        if (r && r.url) {
          const rawQuality = String(r.quality || '').toLowerCase();
          const actualRank = QISHUI_QUALITY_RANK[QISHUI_QUALITY_ALIAS[rawQuality] || rawQuality];
          if (actualRank && actualRank > maxRank) {
            throw Object.assign(new Error('所选音质及以下档位没有可用音频'), {
              code: 'quality-unavailable',
            });
          }
          return {
            url: r.url,
            preview: !!r.preview,
            quality: r.quality || 'standard',
            bitrate: Number(r.bitrate) || 0,
            expiresAt: r.expiresAt || null,
          };
        }
      } catch (legacyError) {
        if (legacyError && legacyError.code === 'quality-unavailable') throw legacyError;
        /* 用 H5 的错误报给用户 */
      }
      throw Object.assign(new Error('汽水音乐暂时无法获取播放地址：' + ((seoError && seoError.message) || seoError)), { code: 'not-playable' });
    }
  }

  async function qsLyric(id) {
    const r = await qsRequest('lyrics', { id });
    const ent = (r && (r.lyric_entity || (r.lyric_info && r.lyric_info.lyric_entity))) || {};
    return { lyric: ent.content || r?.content || '' };
  }

  // ---------- QQ 音乐 ----------
  function qqSaveToken() {
    if (qqToken) writeJson(qqTokenFile, { token: qqToken });
    else { try { fs.unlinkSync(qqTokenFile); } catch { /* ignore */ } }
  }

  function initQQ() {
    if (qqContextPromise) return qqContextPromise;
    qqContextPromise = (async () => {
      let secret = '';
      try { secret = fs.readFileSync(qqSecretFile, 'utf8').trim(); } catch { /* create below */ }
      if (!secret) {
        secret = crypto.randomBytes(32).toString('hex');
        try { writeFileAtomic(qqSecretFile, secret, { encoding: 'utf8', mode: 0o600 }); } catch { /* ignore */ }
      }
      const saved = readJson(qqTokenFile, null);
      qqToken = (saved && saved.token) || '';
      const port = await getFreePort();
      process.env.PORT = String(port);
      process.env.QQ_AUTH_SESSION_PATH = qqSessionFile;
      process.env.QQ_SESSION_SECRET = secret;
      process.env.QQ_AUTH_SESSION_SECRET = secret;
      const mod = require('@yakult-green-tea/qq-music-api');
      const server = mod.server || mod;
      if (server && typeof server.listening === 'boolean' && !server.listening) {
        await new Promise((resolve, reject) => {
          const timer = setTimeout(() => reject(new Error('QQ音乐本地服务启动超时')), 15000);
          server.once('listening', () => { clearTimeout(timer); resolve(); });
          server.once('error', (e) => { clearTimeout(timer); reject(e); });
        });
      }
      return { port, base: `http://127.0.0.1:${port}` };
    })();
    qqContextPromise.catch(() => { qqContextPromise = null; });
    return qqContextPromise;
  }

  async function qqHttp(method, pathname, query) {
    const ctx = await initQQ();
    const u = new URL(pathname, ctx.base);
    if (query) {
      for (const [k, v] of Object.entries(query)) {
        if (v !== undefined && v !== null && v !== '') u.searchParams.set(k, String(v));
      }
    }
    const headers = {};
    if (qqToken) headers['x-qq-session'] = qqToken;
    let res;
    try {
      res = await fetch(u, { method, headers, signal: AbortSignal.timeout(30000) });
    } catch (e) {
      throw new Error('QQ音乐网络请求失败：' + ((e && e.message) || e));
    }
    const text = await res.text();
    let data = null;
    try { data = JSON.parse(text); } catch { /* non-json */ }
    if (!data) {
      if (!res.ok) throw new Error('QQ音乐服务暂时不可用（HTTP ' + res.status + '）');
      throw new Error('QQ音乐返回了无法解析的内容');
    }
    if (res.status === 401 || res.status === 403 || data.errorKey === 'auth-missing' || data.errorKey === 'auth-invalid') {
      qqToken = '';
      qqProfile = null;
      qqSaveToken();
      throw new Error('请先登录QQ音乐');
    }
    if (!res.ok) {
      throw new Error('QQ音乐服务暂时不可用（HTTP ' + res.status + '）');
    }
    return data;
  }

  function qqStatusProfile(j) {
    return j && j.data && j.data.profile ? j.data.profile : null;
  }

  function qqNickname(p) {
    if (!p) return '';
    return p.info?.nick || p.nickname || p.nick || p.nickName || p.name || '';
  }

  function qqAvatar(p) {
    if (!p) return '';
    return p.info?.logo || p.avatarUrl || p.headpic || p.headPic || p.avatar || p.headUrl || '';
  }

  async function qqAccountInfo() {
    const j = await qqHttp('GET', '/login/status');
    const p = qqStatusProfile(j);
    if (!p) {
      if (qqToken) { qqToken = ''; qqProfile = null; qqSaveToken(); }
      return emptyAccount('qq');
    }
    qqProfile = p;
    let vipLabel = '普通用户';
    let listenSeconds = null;
    let isVip = false;
    let isSvip = false;
    try {
      const v = await qqHttp('GET', '/user/vip');
      const lvl = v && (v.vipLevel || v.data?.vipLevel);
      if (lvl === 'super') {
        vipLabel = '超级会员';
        isVip = true;
        isSvip = true;
      } else if (lvl === 'green') {
        vipLabel = '绿钻';
        isVip = true;
      }
    } catch { /* 会员状态失败不影响登录 */ }
    try {
      const lr = await qqHttp('GET', '/user/listening-report', { range: 'week' });
      const sec = Number(lr && (lr.listenSeconds ?? lr.data?.listenSeconds));
      if (Number.isFinite(sec) && sec >= 0) listenSeconds = sec;
    } catch { /* 听歌时长接口失败就留空 */ }
    return {
      provider: 'qq',
      loggedIn: true,
      nickname: qqNickname(p) || 'QQ音乐用户',
      avatarUrl: qqAvatar(p),
      vipLabel,
      listenSeconds,
      isVip,
      isSvip,
      membershipTier: isSvip ? 'svip' : isVip ? 'vip' : 'free',
    };
  }

  async function qqQrKey() {
    const j = await qqHttp('GET', '/login/qr/key', { channel: 'qqmusic' });
    const key = j?.data?.unikey || j?.data?.key || j?.unikey;
    if (!key) throw new Error((j && (j.message || j.errorKey)) || 'QQ音乐暂时无法生成登录二维码');
    return key;
  }

  async function qqQrCreate(key) {
    const j = await qqHttp('GET', '/login/qr/create', { key });
    const imageUrl = j?.data?.qrimg || j?.data?.imageUrl || j?.qrimg;
    if (!imageUrl) throw new Error((j && (j.message || j.errorKey)) || 'QQ音乐暂时无法获取登录二维码');
    return { imageUrl };
  }

  async function qqQrCheck(key) {
    const j = await qqHttp('GET', '/login/qr/check', { key });
    const code = Number(j.code);
    if (code === 803) {
      const cookie = j.cookie || '';
      const m = /qqmusic_session=([^;]+)/.exec(cookie);
      if (m) { qqToken = decodeURIComponent(m[1]); qqSaveToken(); }
      return { state: 'confirmed' };
    }
    if (code === 801) return { state: 'waiting' };
    if (code === 802) return { state: 'scanned' };
    if (code === 800) return { state: 'expired' };
    return { state: 'error', message: j.message || '扫码登录失败' };
  }

  async function qqPlaylists() {
    const acc = await qqAccountInfo();
    if (!acc.loggedIn) throw new Error('请先登录QQ音乐');
    // QQ 的 uid 用登录态里的 musicid（通常是数字）；读不到时仍尝试用空 uid。
    const p = qqProfile || {};
    const uid = p.musicid || p.str_musicid || p.uin || p.uid || '';
    const j = await qqHttp('GET', '/user/playlist', { uid, limit: 500, offset: 0 });
    const arr = Array.isArray(j.playlist) ? j.playlist : Array.isArray(j.data?.playlist) ? j.data.playlist : [];
    return arr
      // 「我喜欢」目录在侧栏顶部已经单独展示，不在下面的歌单列表里重复出现。
      .filter((x) => str(x.dirId) !== '201')
      .map((x) => ({
        provider: 'qq',
        id: str(x.tid || x.dissid || x.dirId || x.pid || x.id),
        // QQ 对不同来源的歌单用了两套大小写不同的字段：自己创建的是文件型 dirName/songNum，
        // 收藏的是 name/songnum；两套都要读，否则会出现「未命名歌单 / 0 首」。
        title: x.dirName || x.name || x.dissname || x.title || '未命名歌单',
        coverUrl: x.bigpicUrl || x.picUrl || x.logo || x.coverUrl || '',
        count: Number(x.songNum ?? x.songnum ?? x.song_cnt ?? x.total) || 0,
        ownerId: str(uid),
        ownerName: x.nickname || x.nick || x.creator?.name || 'QQ音乐',
      }))
      .filter((x) => x.id);
  }

  async function qqPlaylistTracks(id) {
    const j = await qqHttp('GET', '/getSongListDetail/' + encodeURIComponent(id));
    const raw = j?.response || j?.data?.response || j;
    const list = raw?.cdlist?.[0]?.songlist || j?.cdlist?.[0]?.songlist || j?.data?.cdlist?.[0]?.songlist || j?.songlist || raw?.songlist || [];
    return (Array.isArray(list) ? list : []).map(mapQQSong).filter(Boolean);
  }

  async function qqLiked() {
    const acc = await qqAccountInfo();
    if (!acc.loggedIn) throw new Error('请先登录QQ音乐');
    const p = qqProfile || {};
    const uid = p.musicid || p.str_musicid || p.uin || p.uid || '';
    const all = [];
    let offset = 0;
    for (let i = 0; i < 20; i += 1) {
      const j = await qqHttp('GET', '/user/liked-songs', { offset, limit: 100, uid });
      const songs = j.songs || j.data?.songs || [];
      all.push(...songs.map(mapQQSong).filter(Boolean));
      if (!j.more || !songs.length) break;
      offset += songs.length;
    }
    return all;
  }

  // QQ 音乐取链接口还支持超级会员专属的高解析、母带、全景声与无损 OGG 档位。
  // 老版本存下的档位名仍映射到最接近的 QQ 档位，避免升级后播不了。
  const QQ_QUALITY_ALIASES = {
    standard: '128',
    higher: '128',
    exhigh: '320',
    lossless: 'flac',
    hires: 'master',
    jyeffect: 'atmos_2',
    sky: 'atmos_51',
    jymaster: 'master',
  };
  const QQ_QUALITY_CHAINS = {
    128: ['128'],
    320: ['320', '128'],
    flac: ['flac', '320', '128'],
    ape: ['ape', 'flac', '320', '128'],
    ogg_640: ['ogg_640', 'flac', '320', '128'],
    master: ['master', 'flac', '320', '128'],
    atmos_2: ['atmos_2', 'flac', '320', '128'],
    atmos_51: ['atmos_51', 'atmos_2', 'flac', '320', '128'],
    atmos_71: ['atmos_71', 'atmos_51', 'atmos_2', 'flac', '320', '128'],
  };

  function resolveQQQuality(quality) {
    const raw = String(quality || '320').toLowerCase();
    const value = QQ_QUALITY_ALIASES[raw] || raw;
    return QQ_QUALITY_CHAINS[value] ? value : '320';
  }

  function parseQQPlay(j, id) {
    const d = j?.data || j;
    const play = (d && d.playUrl && d.playUrl[id]) || {};
    const url = play.url || d?.url || d?.songUrl || d?.play_url || '';
    const source = play.source || {};
    // QQ 的实际档位不在 play.quality，而在 play.source.quality。
    // 请求 FLAC 但被降成 320k 时，必须按 source 报告的实际档位显示。
    return {
      url,
      preview: !!play.preview,
      quality: play.quality || source.quality || '',
      codec: source.codec || '',
      hint: play.restriction?.hint?.key || '',
    };
  }

  async function fetchQQPlay(id, qqQuality, preview = false) {
    const query = { quality: qqQuality };
    if (preview) query.preview = 1;
    const j = await qqHttp('GET', '/getMusicPlay/' + encodeURIComponent(id), query);
    return parseQQPlay(j, id);
  }

  async function qqSongUrl(id, quality = '320') {
    const wanted = resolveQQQuality(quality);
    let accepted = null;
    let used = '';
    let lastHint = '';
    // 同一首歌在不同档位可用性不同。只向所选档位或更低的真实档位降级，
    // 不能失败后直接要 best，否则用户选 320k 反而可能被换成更大的无损。
    for (const qqQuality of QQ_QUALITY_CHAINS[wanted]) {
      const attempt = await fetchQQPlay(id, qqQuality);
      lastHint = attempt.hint || lastHint;
      const actual = String(attempt.quality || '').toLowerCase();
      // 上游遇到不认识的档位或会员不足时可能仍返回一个 128/320 地址。
      // 必须核对 source.quality，没给到当前请求档位就继续按链降档，不能把低档冒充高档。
      if (attempt.url && (!actual || actual === qqQuality)) {
        accepted = attempt;
        used = qqQuality;
        break;
      }
    }
    if (accepted) {
      return {
        url: accepted.url,
        preview: false,
        quality: accepted.quality || used || wanted,
        codec: accepted.codec || '',
        expiresAt: null,
      };
    }

    // 整首受会员/版权限制时，QQ 音乐仍允许一小段试听。能拿到就明确标成预览，
    // 前端会提示这是试听片段，而不是假装整首可播。
    const preview = await fetchQQPlay(id, '128', true);
    if (preview.url) {
      return {
        url: preview.url,
        preview: true,
        quality: preview.quality || '128',
        codec: preview.codec || '',
        expiresAt: null,
      };
    }
    if (lastHint === 'playback.maybe-membership') {
      throw new Error('这首歌可能需要 QQ 音乐会员才能播放，暂时也拿不到试听片段');
    }
    throw new Error('QQ音乐暂时没有返回可播放地址（可能受会员或版权限制）');
  }

  async function qqLyric(id) {
    const j = await qqHttp('GET', '/getLyric', { songmid: id, isFormat: 1, trans: 1 });
    // QQ 把歌词放在 response.lyric，和 Musicu 直出的顶层 lyric 不是同一种包裹。
    const root = j?.response || j?.data || j || {};
    const l = root.lyric || j?.lyric || {};
    const trans = root.trans || l.trans || l.tlyric || '';
    return { lyric: typeof l === 'string' ? l : (l.lyric || ''), trans: typeof trans === 'string' ? trans : '' };
  }

  // ---------- 统一入口 ----------
  function assertProvider(provider) {
    if (!PROVIDER_NAMES[provider]) throw new Error('不支持的音乐平台');
    return provider;
  }

  const handlers = {};
  handlers['providers:qr-key'] = async (provider) => {
    assertProvider(provider);
    if (provider === 'qq') return qqQrKey();
    return qishuiWeb.qrKey();
  };
  handlers['providers:qr-create'] = async (provider, key) => {
    assertProvider(provider);
    if (provider === 'qq') return qqQrCreate(key);
    return qishuiWeb.qrCreate(key);
  };
  handlers['providers:qr-check'] = async (provider, key) => {
    assertProvider(provider);
    if (provider === 'qq') return qqQrCheck(key);
    return qishuiWeb.qrCheck(key);
  };
  handlers['providers:account'] = async (provider) => {
    assertProvider(provider);
    return provider === 'qq' ? qqAccountInfo() : qsAccount();
  };
  handlers['providers:logout'] = async (provider) => {
    assertProvider(provider);
    if (provider === 'qq') {
      try { if (qqToken) await qqHttp('GET', '/logout'); } catch { /* 清本地登录态即可 */ }
      qqToken = '';
      qqProfile = null;
      qqSaveToken();
      return true;
    }
    try { await qsRequest('logout', {}); } catch { /* 清本地会话即可 */ }
    if (!qsSessions) getQishui();
    qsSessions.clear();
    qishuiWeb.clearSession();
    return true;
  };
  handlers['providers:playlists'] = async (provider) => {
    assertProvider(provider);
    return provider === 'qq' ? qqPlaylists() : qsPlaylists();
  };
  handlers['providers:playlist-tracks'] = async (provider, id, ownerId) => {
    assertProvider(provider);
    return provider === 'qq' ? qqPlaylistTracks(id) : qsPlaylistTracks(id, ownerId);
  };
  handlers['providers:liked'] = async (provider) => {
    assertProvider(provider);
    return provider === 'qq' ? qqLiked() : qsLiked();
  };
  handlers['providers:song-url'] = async (provider, id, quality) => {
    assertProvider(provider);
    return provider === 'qq' ? qqSongUrl(id, quality) : qsSongUrl(id, quality);
  };
  handlers['providers:lyric'] = async (provider, id) => {
    assertProvider(provider);
    return provider === 'qq' ? qqLyric(id) : qsLyric(id);
  };

  return { handlers };
}

module.exports = { createProviders, PROVIDER_NAMES, mapQQSong, mapQishuiSong, imageUrl };
