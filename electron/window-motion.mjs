import { screen } from 'electron';

// 窗口动效（主进程）：最小化渐隐、关闭时缩窗淡出、全屏/还原 bounds 过渡。
// 纯界面动效，不改变任何业务数据；用 8ms tick 手工插值 setBounds / setOpacity，
// 每个窗口的操作用 Promise 队列串联；动画失败时仍继续执行原生窗口动作。
const FRAME_MS = 8;
const MINIMIZE_MS = 200;
const FULLSCREEN_MS = 240;
const CLOSE_MS = 180;
const motionQueues = new WeakMap();
const windowedBounds = new WeakMap();

// 缓入缓出曲线（透明度/尺寸用）。
function easeInOutCubic(value) {
  return value < 0.5
    ? 4 * value * value * value
    : 1 - Math.pow(-2 * value + 2, 3) / 2;
}

// 在两个矩形之间按 progress 插值，返回取整后的 bounds。
function mixBounds(from, to, progress) {
  return {
    x: Math.round(from.x + (to.x - from.x) * progress),
    y: Math.round(from.y + (to.y - from.y) * progress),
    width: Math.round(from.width + (to.width - from.width) * progress),
    height: Math.round(from.height + (to.height - from.height) * progress),
  };
}

// 以中心为基准缩放 bounds（关闭动效缩到 97%）。
function scaledBounds(bounds, scale) {
  const width = Math.round(bounds.width * scale);
  const height = Math.round(bounds.height * scale);
  return {
    x: Math.round(bounds.x + (bounds.width - width) / 2),
    y: Math.round(bounds.y + (bounds.height - height) / 2),
    width,
    height,
  };
}

// 安全设置窗口 bounds；窗口已销毁或系统拒绝时忽略，不让动效异常打断操作。
function setBounds(win, bounds) {
  if (win.isDestroyed()) return;
  try {
    win.setBounds(bounds);
  } catch { /* use the native action if a bounds update is unavailable */ }
}

// 安全设置透明度（限制在 0..1）；透明度只是装饰，失败不阻塞后续动作。
function setOpacity(win, opacity) {
  if (win.isDestroyed()) return;
  try {
    win.setOpacity(Math.min(1, Math.max(0, opacity)));
  } catch { /* opacity is decorative; never block the window action */ }
}

// 手工逐帧动画：每 8ms 推进一次，结束时 resolve；窗口销毁会立即收尾。
function animate(win, duration, update) {
  return new Promise((resolve) => {
    const startedAt = performance.now();
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      clearInterval(timer);
      resolve();
    };
    const tick = () => {
      if (finished) return;
      if (win.isDestroyed()) {
        finish();
        return;
      }
      const linear = Math.min(1, (performance.now() - startedAt) / duration);
      try {
        update(easeInOutCubic(linear));
      } catch { /* the final native action still runs */ }
      if (linear >= 1) finish();
    };
    const timer = setInterval(tick, FRAME_MS);
    tick();
  });
}

// 同一窗口的动效排队执行，避免关闭/最小化/全屏同时改 bounds 打架。
function enqueue(win, operation) {
  const previous = motionQueues.get(win) || Promise.resolve();
  const current = previous.catch(() => {}).then(async () => {
    if (win.isDestroyed()) return false;
    return operation();
  });
  motionQueues.set(win, current);
  current.finally(() => {
    if (motionQueues.get(win) === current) motionQueues.delete(win);
  }).catch(() => {});
  return current;
}

// 最小化：透明渐隐 → 原生 minimize() → 立即恢复透明度（还原任务栏后的观感）。
export function minimizeWindowWithMotion(win) {
  return enqueue(win, async () => {
    win.setSkipTaskbar(false);
    await animate(win, MINIMIZE_MS, (progress) => {
      setOpacity(win, 1 - progress);
    });
    if (win.isDestroyed()) return false;
    setOpacity(win, 0);
    win.minimize();
    setOpacity(win, 1);
    return true;
  });
}

// 关闭：未最大化/全屏时先缩到 97% 并淡出，然后原生 close()。
export function closeWindowWithMotion(win) {
  return enqueue(win, async () => {
    const original = win.getBounds();
    const resize = !win.isFullScreen() && !win.isMaximized();
    const target = scaledBounds(original, 0.97);
    await animate(win, CLOSE_MS, (progress) => {
      if (resize) setBounds(win, mixBounds(original, target, progress));
      setOpacity(win, 1 - progress);
    });
    if (win.isDestroyed()) return false;
    setOpacity(win, 0);
    win.close();
    return true;
  });
}

// 全屏切换：进入前记住窗口化 bounds，动画到屏幕 bounds 再 setFullScreen(true)；
// 退出时先全屏态 setFullScreen(false)，再从全屏 bounds 过渡回记住的窗口化 bounds。
export function toggleFullscreenWithMotion(win) {
  return enqueue(win, async () => {
    const entering = !win.isFullScreen();
    if (entering) {
      const original = win.getBounds();
      windowedBounds.set(win, original);
      const fullscreen = screen.getDisplayMatching(original).bounds;
      await animate(win, FULLSCREEN_MS, (progress) => {
        setBounds(win, mixBounds(original, fullscreen, progress));
      });
      if (win.isDestroyed()) return false;
      win.setFullScreen(true);
      return true;
    }

    const fullscreen = win.getBounds();
    win.setFullScreen(false);
    if (win.isDestroyed()) return false;
    const restored = windowedBounds.get(win) || win.getBounds();
    setBounds(win, fullscreen);
    await animate(win, FULLSCREEN_MS, (progress) => {
      setBounds(win, mixBounds(fullscreen, restored, progress));
    });
    if (!win.isDestroyed()) setBounds(win, restored);
    return false;
  });
}
