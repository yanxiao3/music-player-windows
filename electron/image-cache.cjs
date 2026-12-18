'use strict';

const DEFAULT_MAX_ENTRIES = 80;
const DEFAULT_MAX_BYTES = 64 * 1024 * 1024;

// 图片转成 data URL 后会比原文件大约 4/3。同时限制条数与总字节数，
// 并合并同一地址的并发读取，避免切歌或重绘时重复下载。
function createImageCache({ maxEntries = DEFAULT_MAX_ENTRIES, maxBytes = DEFAULT_MAX_BYTES } = {}) {
  const entries = new Map();
  const pending = new Map();
  let totalBytes = 0;

  function touch(src) {
    if (!entries.has(src)) return null;
    const value = entries.get(src);
    entries.delete(src);
    entries.set(src, value);
    return value;
  }

  function store(src, dataUrl) {
    const bytes = Buffer.byteLength(dataUrl, 'utf8');
    if (bytes > maxBytes) return;
    const previous = entries.get(src);
    if (previous) {
      totalBytes -= previous.bytes;
      entries.delete(src);
    }
    entries.set(src, { dataUrl, bytes });
    totalBytes += bytes;
    while (entries.size > maxEntries || totalBytes > maxBytes) {
      const oldest = entries.keys().next().value;
      const removed = entries.get(oldest);
      entries.delete(oldest);
      totalBytes -= removed.bytes;
    }
  }

  async function resolve(src, load) {
    const cached = touch(src);
    if (cached) return cached.dataUrl;
    if (pending.has(src)) return pending.get(src);

    const task = Promise.resolve()
      .then(() => load(src))
      .then((dataUrl) => {
        if (typeof dataUrl === 'string' && dataUrl) store(src, dataUrl);
        return dataUrl;
      });
    pending.set(src, task);
    try {
      return await task;
    } finally {
      pending.delete(src);
    }
  }

  return {
    resolve,
    getStats: () => ({ entries: entries.size, bytes: totalBytes, pending: pending.size }),
  };
}

module.exports = { createImageCache, DEFAULT_MAX_ENTRIES, DEFAULT_MAX_BYTES };
