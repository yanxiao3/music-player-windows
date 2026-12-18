// ReactDOM 使用的内部辅助模块（由 f.js 引入）。逆向恢复自动生成，勿单独改写行为。
let __wakaru_d_cache;
export function d() {
  if (__wakaru_d_cache) {
    return __wakaru_d_cache;
  }
  const e = {};
  __wakaru_d_cache = e;
  function t(e, t) {
    let e_length = e.length;
    for (e.push(t); e_length > 0;) {
      const r = (e_length - 1) >>> 1;
      const a = e[r];
      if (i(a, t) > 0) {
        e[r] = t;
        e[e_length] = a;
        e_length = r;
      } else {
        break;
      }
    }
  }
  function n(e) {
    if (e.length === 0) {
      return null;
    }
    return e[0];
  }
  function r(e) {
    if (e.length === 0) {
      return null;
    }
    const t = e[0];
    const n = e.pop();
    if (n !== t) {
      e[0] = n;
      for (let r = 0, a = e.length, o = a >>> 1; r < o;) {
        const s = 2 * (r + 1) - 1;
        const c = e[s];
        const l = s + 1;
        const u = e[l];
        if (i(c, n) < 0) {
          if (l < a && i(u, c) < 0) {
            e[r] = u;
            e[l] = n;
            r = l;
          } else {
            e[r] = c;
            e[s] = n;
            r = s;
          }
        } else if (l < a && i(u, n) < 0) {
          e[r] = u;
          e[l] = n;
          r = l;
        } else {
          break;
        }
      }
    }
    return t;
  }
  function i(e, t) {
    const n = e.sortIndex - t.sortIndex;
    if (n === 0) {
      return e.id - t.id;
    }
    return n;
  }
  e.unstable_now = undefined;
  if (
    typeof performance === `object` &&
    typeof performance.now === `function`
  ) {
    const a = performance;
    e.unstable_now = function () {
      return a.now();
    };
  } else {
    const s = Date.now();
    e.unstable_now = function () {
      return Date.now() - s;
    };
  }
  const c = [];
  const l = [];
  let u = 1;
  let d = null;
  let f = 3;
  let p = false;
  let m = false;
  let h = false;
  let g = false;
  const _ = typeof setTimeout === `function` ? setTimeout : null;
  const v = typeof clearTimeout === `function` ? clearTimeout : null;
  const y = typeof setImmediate !== "undefined" ? setImmediate : null;
  function b(e) {
    for (let i = n(l); i !== null;) {
      if (i.callback === null) {
        r(l);
      } else if (i.startTime <= e) {
        r(l);
        i.sortIndex = i.expirationTime;
        t(c, i);
      } else {
        break;
      }
      i = n(l);
    }
  }
  function x(e) {
    h = false;
    b(e);
    if (!m) {
      if (n(c) !== null) {
        m = true;
        if (!S) {
          S = true;
          D();
        }
      } else {
        const t = n(l);
        if (t !== null) {
          k(x, t.startTime - e);
        }
      }
    }
  }
  var S = false;
  let ee = -1;
  let C = 5;
  let w = -1;
  function T() {
    if (g) {
      return true;
    }
    return !(e.unstable_now() - w < C);
  }
  function E() {
    g = false;
    if (S) {
      let t = e.unstable_now();
      w = t;
      let i = true;
      try {
        e: {
          m = false;
          if (h) {
            h = false;
            v(ee);
            ee = -1;
          }
          p = true;
          const a = f;
          try {
            t: {
              b(t);
              for (d = n(c); d !== null && !(d.expirationTime > t && T());) {
                const o = d.callback;
                if (typeof o === `function`) {
                  d.callback = null;
                  f = d.priorityLevel;
                  const s = o(d.expirationTime <= t);
                  t = e.unstable_now();
                  if (typeof s === `function`) {
                    d.callback = s;
                    b(t);
                    i = true;
                    break t;
                  }
                  if (d === n(c)) {
                    r(c);
                  }
                  b(t);
                } else {
                  r(c);
                }
                d = n(c);
              }
              if (d !== null) {
                i = true;
              } else {
                const u = n(l);
                if (u !== null) {
                  k(x, u.startTime - t);
                }
                i = false;
              }
            }
            break e;
          } finally {
            d = null;
            f = a;
            p = false;
          }
          i = undefined;
        }
      } finally {
        if (i) {
          D();
        } else {
          S = false;
        }
      }
    }
  }
  var D;
  if (typeof y === `function`) {
    D = function () {
      y(E);
    };
  } else if (typeof MessageChannel !== "undefined") {
    const te = new MessageChannel();
    const O = te.port2;
    te.port1.onmessage = E;
    D = function () {
      O.postMessage(null);
    };
  } else {
    D = function () {
      _(E, 0);
    };
  }
  function k(t, n) {
    ee = _(function () {
      t(e.unstable_now());
    }, n);
  }
  e.unstable_IdlePriority = 5;
  e.unstable_ImmediatePriority = 1;
  e.unstable_LowPriority = 4;
  e.unstable_NormalPriority = 3;
  e.unstable_Profiling = null;
  e.unstable_UserBlockingPriority = 2;
  e.unstable_cancelCallback = function (e) {
    e.callback = null;
  };
  e.unstable_forceFrameRate = function (e) {
    if (e < 0 || e > 125) {
      console.error(
        `forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`,
      );
    } else {
      C = e > 0 ? Math.floor(1000 / e) : 5;
    }
  };
  e.unstable_getCurrentPriorityLevel = function () {
    return f;
  };
  e.unstable_next = function (e) {
    switch (f) {
      case 1:
      case 2:
      case 3:
        var t = 3;
        break;
      default:
        t = f;
    }
    const n = f;
    f = t;
    try {
      return e();
    } finally {
      f = n;
    }
  };
  e.unstable_requestPaint = function () {
    g = true;
  };
  e.unstable_runWithPriority = function (e, t) {
    switch (e) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        break;
      default:
        e = 3;
    }
    const n = f;
    f = e;
    try {
      return t();
    } finally {
      f = n;
    }
  };
  e.unstable_scheduleCallback = function (priorityLevel, callback, startTime) {
    const o = e.unstable_now();
    if (typeof startTime === `object` && startTime) {
      startTime = startTime.delay;
      startTime =
        typeof startTime === `number` && startTime > 0 ? o + startTime : o;
    } else {
      startTime = o;
    }
    switch (priorityLevel) {
      case 1:
        var expirationTime = -1;
        break;
      case 2:
        expirationTime = 250;
        break;
      case 5:
        expirationTime = 1073741823;
        break;
      case 4:
        expirationTime = 10000;
        break;
      default:
        expirationTime = 5000;
    }
    expirationTime = startTime + expirationTime;
    priorityLevel = {
      id: u++,
      callback,
      priorityLevel,
      startTime,
      expirationTime,
      sortIndex: -1,
    };
    if (startTime > o) {
      priorityLevel.sortIndex = startTime;
      t(l, priorityLevel);
      if (n(c) === null && priorityLevel === n(l)) {
        if (h) {
          v(ee);
          ee = -1;
        } else {
          h = true;
        }
        k(x, startTime - o);
      }
    } else {
      priorityLevel.sortIndex = expirationTime;
      t(c, priorityLevel);
      if (!(m || p)) {
        m = true;
        if (!S) {
          S = true;
          D();
        }
      }
    }
    return priorityLevel;
  };
  e.unstable_shouldYield = T;
  e.unstable_wrapCallback = function (e) {
    const t = f;
    return function () {
      const n = f;
      f = t;
      try {
        return e.apply(this, arguments);
      } finally {
        f = n;
      }
    };
  };
  return e;
}
