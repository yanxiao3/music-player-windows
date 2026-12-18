'use strict';

const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

// 同目录写临时文件再替换，避免进程中断时把曲库或登录态留成半截 JSON。
function writeFileAtomic(file, data, options = {}) {
  const dir = path.dirname(file);
  const temp = path.join(
    dir,
    `.${path.basename(file)}.${process.pid}.${Date.now()}.${crypto.randomBytes(4).toString('hex')}.tmp`,
  );
  const encoding = options.encoding || 'utf8';
  const mode = options.mode;
  let fd = null;
  try {
    fs.mkdirSync(dir, { recursive: true });
    fd = fs.openSync(temp, 'wx', mode === undefined ? 0o666 : mode);
    fs.writeFileSync(fd, data, { encoding });
    fs.fsyncSync(fd);
    fs.closeSync(fd);
    fd = null;
    fs.renameSync(temp, file);
  } catch (e) {
    if (fd !== null) {
      try { fs.closeSync(fd); } catch { /* ignore */ }
    }
    try { fs.unlinkSync(temp); } catch { /* ignore */ }
    throw e;
  }
}

module.exports = { writeFileAtomic };
