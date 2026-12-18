import { screen } from 'electron';

const FRAME_MS = 8;
const MINIMIZE_MS = 200;
const FULLSCREEN_MS = 240;
const CLOSE_MS = 180;
const motionQueues = new WeakMap();
const windowedBounds = new WeakMap();

function easeInOutCubic(value) {
  return value < 0.5
    ? 4 * value * value * value
    : 1 - Math.pow(-2 * value + 2, 3) / 2;
}

function mixBounds(from, to, progress) {
  return {
    x: Math.round(from.x + (to.x - from.x) * progress),
    y: Math.round(from.y + (to.y - from.y) * progress),
    width: Math.round(from.width + (to.width - from.width) * progress),
    height: Math.round(from.height + (to.height - from.height) * progress),
  };
}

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

function setBounds(win, bounds) {
  if (win.isDestroyed()) return;
  try {
    win.setBounds(bounds);
  } catch { /* use the native action if a bounds update is unavailable */ }
}

function setOpacity(win, opacity) {
  if (win.isDestroyed()) return;
  try {
    win.setOpacity(Math.min(1, Math.max(0, opacity)));
  } catch { /* opacity is decorative; never block the window action */ }
}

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
