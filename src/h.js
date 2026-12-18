// ReactDOM 客户端运行时主体（约 1.7 万行）。逆向恢复自动生成。
// 人工修正：原来误还原成 <select is={...}> 的分支已改回 document.createElement("select", { is })。
import { f } from "./f.js";
import { m } from "./m.js";
import { u } from "./u.js";
let __wakaru_h_cache;
export function h() {
  if (__wakaru_h_cache) {
    return __wakaru_h_cache;
  }
  const e = {};
  __wakaru_h_cache = e;
  const t = f();
  const n = u();
  const r = m();
  function i(e) {
    let t = `https://react.dev/errors/${e}`;
    if (arguments.length > 1) {
      t += `?args[]=${encodeURIComponent(arguments[1])}`;
      for (let n = 2; n < arguments.length; n++) {
        t += `&args[]=${encodeURIComponent(arguments[n])}`;
      }
    }
    return `Minified React error #${e}; visit ${t} for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`;
  }
  function a(e) {
    return !(!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11));
  }
  function o(e) {
    let t = e;
    for (let n = t; n && !n.alternate;) {
      t = n;
      if (t.flags & 4098) {
        e = t.return;
      }
      n = t.return;
    }
    while (t.return) {
      t = t.return;
    }
    if (t.tag === 3) {
      return e;
    }
    return null;
  }
  function s(e) {
    if (e.tag === 13) {
      let t = e.memoizedState;
      if (t === null) {
        e = e.alternate;
        if (e !== null) {
          t = e.memoizedState;
        }
      }
      if (t !== null) {
        return t.dehydrated;
      }
    }
    return null;
  }
  function c(e) {
    if (e.tag === 31) {
      let t = e.memoizedState;
      if (t === null) {
        e = e.alternate;
        if (e !== null) {
          t = e.memoizedState;
        }
      }
      if (t !== null) {
        return t.dehydrated;
      }
    }
    return null;
  }
  function l(e) {
    if (o(e) !== e) {
      throw Error(i(188));
    }
  }
  function d(e__reactInternals) {
    let e_alternate = e__reactInternals.alternate;
    if (!e_alternate) {
      e_alternate = o(e__reactInternals);
      if (e_alternate === null) {
        throw Error(i(188));
      }
      if (e_alternate === e__reactInternals) {
        return e__reactInternals;
      }
      return null;
    }
    let n = e__reactInternals;
    let r = e_alternate;
    while (true) {
      const a = n.return;
      if (a === null) {
        break;
      }
      let s = a.alternate;
      if (s === null) {
        r = a.return;
        if (r !== null) {
          n = r;
          continue;
        }
        break;
      }
      if (a.child === s.child) {
        for (s = a.child; s;) {
          if (s === n) {
            l(a);
            return e__reactInternals;
          }
          if (s === r) {
            l(a);
            return e_alternate;
          }
          s = s.sibling;
        }
        throw Error(i(188));
      }
      if (n.return !== r.return) {
        n = a;
        r = s;
      } else {
        let c = false;
        for (var u = a.child; u;) {
          if (u === n) {
            c = true;
            n = a;
            r = s;
            break;
          }
          if (u === r) {
            c = true;
            r = a;
            n = s;
            break;
          }
          u = u.sibling;
        }
        if (!c) {
          for (u = s.child; u;) {
            if (u === n) {
              c = true;
              n = s;
              r = a;
              break;
            }
            if (u === r) {
              c = true;
              r = s;
              n = a;
              break;
            }
            u = u.sibling;
          }
          if (!c) {
            throw Error(i(189));
          }
        }
      }
      if (n.alternate !== r) {
        throw Error(i(190));
      }
    }
    if (n.tag !== 3) {
      throw Error(i(188));
    }
    if (n.stateNode.current === n) {
      return e__reactInternals;
    }
    return e_alternate;
  }
  function p(e) {
    let e_tag = e.tag;
    if (e_tag === 5 || e_tag === 26 || e_tag === 27 || e_tag === 6) {
      return e;
    }
    for (e = e.child; e !== null;) {
      e_tag = p(e);
      if (e_tag !== null) {
        return e_tag;
      }
      e = e.sibling;
    }
    return null;
  }
  function h(e, t, n, r, i, a) {
    while (e !== null) {
      if (
        ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, r, i, a)) ||
        ((e.tag !== 22 || e.memoizedState === null) &&
          (t || (e.tag !== 5 && e.tag !== 27)) &&
          h(e.child, t, n, r, i, a))
      ) {
        return true;
      }
      e = e.sibling;
    }
    return false;
  }
  function g(e) {
    for (e = e.return; e !== null;) {
      if (e.tag === 3 || e.tag === 5 || e.tag === 27) {
        return e;
      }
      e = e.return;
    }
    return null;
  }
  function _(e) {
    let t = false;
    for (
      e = e.return;
      e !== null &&
      (e.tag === 4 && (t = true), e.tag !== 3 && e.tag !== 5 && e.tag !== 27);
    ) {
      e = e.return;
    }
    return t;
  }
  function v(e) {
    const t = [null, null];
    const n = g(e);
    if (n !== null) {
      y(t, e, n.child, {
        foundSelf: false,
      });
    }
    return t;
  }
  function y(e, t, n, r) {
    while (n !== null) {
      if (n === t) {
        r.foundSelf = true;
      } else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
        if (r.foundSelf) {
          e[1] = n;
          return true;
        }
        e[0] = n;
      } else if (
        (n.tag !== 22 || n.memoizedState === null) &&
        y(e, t, n.child, r)
      ) {
        return true;
      }
      n = n.sibling;
    }
    return false;
  }
  function b(e) {
    switch (e.tag) {
      case 5:
      case 27:
      case 6:
        return e.stateNode;
      case 3:
        return e.stateNode.containerInfo;
      default:
        throw Error(i(559));
    }
  }
  let x = null;
  let S = null;
  function ee(e, t, n) {
    return e === n || (e === t && ((x = e), true));
  }
  function C(e, t, n) {
    if (e === n) {
      S = e;
      return false;
    }
    return e === t && (S !== null && (x = e), true);
  }
  function w(e) {
    if (e === null) {
      return null;
    }
    do {
      e = e === null ? null : e.return;
    } while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function T(e, t, n) {
    let r = 0;
    for (var i = e; i; i = n(i)) {
      r++;
    }
    i = 0;
    for (let a = t; a; a = n(a)) {
      i++;
    }
    while (r - i > 0) {
      e = n(e);
      r--;
    }
    while (i - r > 0) {
      t = n(t);
      i--;
    }
    while (r--) {
      if (e === t || (t !== null && e === t.alternate)) {
        return e;
      }
      e = n(e);
      t = n(t);
    }
    return null;
  }
  const D = Symbol.for(`react.element`);
  const te = Symbol.for(`react.transitional.element`);
  const O = Symbol.for(`react.portal`);
  const k = Symbol.for(`react.fragment`);
  const A = Symbol.for(`react.strict_mode`);
  const ne = Symbol.for(`react.profiler`);
  const re = Symbol.for(`react.consumer`);
  const ie = Symbol.for(`react.context`);
  const ae = Symbol.for(`react.forward_ref`);
  const oe = Symbol.for(`react.suspense`);
  const j = Symbol.for(`react.suspense_list`);
  const M = Symbol.for(`react.memo`);
  const N = Symbol.for(`react.lazy`);
  const se = Symbol.for(`react.activity`);
  const ce = Symbol.for(`react.legacy_hidden`);
  const le = Symbol.for(`react.memo_cache_sentinel`);
  const ue = Symbol.for(`react.view_transition`);
  const de = Symbol.for(`react.recoverable`);
  function pe(e) {
    if (typeof e !== `object` || !e) {
      return null;
    }
    e = (Symbol.iterator && e[Symbol.iterator]) || e[`@@iterator`];
    if (typeof e === `function`) {
      return e;
    }
    return null;
  }
  const me = Symbol.for(`react.client.reference`);
  function P(e) {
    if (e == null) {
      return null;
    }
    if (typeof e === `function`) {
      if (e.$$typeof === me) {
        return null;
      }
      return e.displayName || e.name || null;
    }
    if (typeof e === `string`) {
      return e;
    }
    switch (e) {
      case k:
        return `Fragment`;
      case ne:
        return `Profiler`;
      case A:
        return `StrictMode`;
      case oe:
        return `Suspense`;
      case j:
        return `SuspenseList`;
      case se:
        return `Activity`;
      case ue:
        return `ViewTransition`;
    }
    if (typeof e === `object`) {
      switch (e.$$typeof) {
        case O:
          return `Portal`;
        case ie:
          return e.displayName || `Context`;
        case re:
          return `${e._context.displayName || `Context`}.Consumer`;
        case ae:
          var t = e.render;
          e = e.displayName;
          return (e ||=
            ((e = t.displayName || t.name || ``),
            e === `` ? `ForwardRef` : `ForwardRef(${e})`));
        case M:
          t = e.displayName || null;
          if (t === null) {
            return P(e.type) || `Memo`;
          }
          return t;
        case N:
          t = e._payload;
          e = e._init;
          try {
            return P(e(t));
          } catch {}
      }
    }
    return null;
  }
  const n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE =
    n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  const r___DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE =
    r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  const ge = {
    pending: false,
    data: null,
    method: null,
    action: null,
  };
  const _e = [];
  let ve = -1;
  function ye(current) {
    return {
      current,
    };
  }
  function be(e) {
    if (!(ve < 0)) {
      e.current = _e[ve];
      _e[ve] = null;
      ve--;
    }
  }
  function L(e, t) {
    ve++;
    _e[ve] = e.current;
    e.current = t;
  }
  const xe = ye(null);
  const Se = ye(null);
  const Ce = ye(null);
  const we = ye(null);
  function Te(e, t) {
    L(Ce, t);
    L(Se, e);
    L(xe, null);
    switch (t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? up(e) : 0;
        break;
      default:
        e = t.tagName;
        if ((t = t.namespaceURI)) {
          t = up(t);
          e = dp(t, e);
        } else {
          switch (e) {
            case `svg`:
              e = 1;
              break;
            case `math`:
              e = 2;
              break;
            default:
              e = 0;
          }
        }
    }
    be(xe);
    L(xe, e);
  }
  function Ee() {
    be(xe);
    be(Se);
    be(Ce);
  }
  function De(e) {
    let e_memoizedState = e.memoizedState;
    if (e_memoizedState !== null) {
      sh._currentValue = e_memoizedState.memoizedState;
      L(we, e);
    }
    e_memoizedState = xe.current;
    const n = dp(e_memoizedState, e.type);
    if (e_memoizedState !== n) {
      L(Se, e);
      L(xe, n);
    }
  }
  function Oe(e) {
    if (Se.current === e) {
      be(xe);
      be(Se);
    }
    if (we.current === e) {
      be(we);
      sh._currentValue = ge;
    }
  }
  let ke;
  let Ae;
  function je(e) {
    if (ke === undefined) {
      try {
        throw Error();
      } catch (error) {
        const t = error.stack.trim().match(/\n( *(at )?)/);
        ke = (t && t[1]) || ``;
        Ae =
          error.stack.indexOf(`
    at`) > -1
            ? ` (<anonymous>)`
            : error.stack.indexOf(`@`) > -1
              ? `@unknown:0:0`
              : ``;
      }
    }
    return `
${ke}${e}${Ae}`;
  }
  let Me = false;
  function Ne(e, t) {
    if (!e || Me) {
      return ``;
    }
    Me = true;
    let Error_prepareStackTrace = Error.prepareStackTrace;
    Error.prepareStackTrace = undefined;
    try {
      let r = {
        DetermineComponentFrameRoot: function () {
          try {
            if (t) {
              var n = function () {
                throw Error();
              };
              Object.defineProperty(n.prototype, "props", {
                set: function () {
                  throw Error();
                },
              });
              if (typeof Reflect === `object` && Reflect.construct) {
                try {
                  Reflect.construct(n, []);
                } catch (error) {
                  var r = error;
                }
                Reflect.construct(e, [], n);
              } else {
                try {
                  n.call();
                } catch (error) {
                  r = error;
                }
                n = false;
                try {
                  var i = Object.getOwnPropertyDescriptor(e.prototype, `props`);
                  Object.defineProperty(e.prototype, "props", {
                    configurable: true,
                    set: function () {
                      throw Error();
                    },
                  });
                  n = true;
                  new e();
                } finally {
                  if (n) {
                    if (i === undefined) {
                      delete e.prototype.props;
                    } else {
                      Object.defineProperty(e.prototype, "props", i);
                    }
                  }
                }
              }
            } else {
              try {
                throw Error();
              } catch (error) {
                r = error;
              }
              if ((n = e()) && typeof n.catch === `function`) {
                n.catch(() => {});
              }
            }
          } catch (error) {
            if (error && r && typeof error.stack === `string`) {
              return [error.stack, r.stack];
            }
          }
          return [null, null];
        },
      };
      r.DetermineComponentFrameRoot.displayName = `DetermineComponentFrameRoot`;
      let i = Object.getOwnPropertyDescriptor(
        r.DetermineComponentFrameRoot,
        `name`,
      );
      if (i && i.configurable) {
        Object.defineProperty(r.DetermineComponentFrameRoot, "name", {
          value: `DetermineComponentFrameRoot`,
        });
      }
      const a = r.DetermineComponentFrameRoot();
      const o = a[0];
      const s = a[1];
      if (o && s) {
        const c = o.split(`
`);
        const l = s.split(`
`);
        for (
          i = r = 0;
          r < c.length && !c[r].includes(`DetermineComponentFrameRoot`);
        ) {
          r++;
        }
        while (i < l.length && !l[i].includes(`DetermineComponentFrameRoot`)) {
          i++;
        }
        if (r === c.length || i === l.length) {
          r = c.length - 1;
          for (i = l.length - 1; r >= 1 && i >= 0 && c[r] !== l[i];) {
            i--;
          }
        }
        for (; r >= 1 && i >= 0; r--, i--) {
          if (c[r] !== l[i]) {
            if (r !== 1 || i !== 1) {
              do {
                r--;
                i--;
                if (i < 0 || c[r] !== l[i]) {
                  let u = `
${c[r].replace(` at new `, ` at `)}`;
                  if (e.displayName && u.includes(`<anonymous>`)) {
                    u = u.replace(`<anonymous>`, e.displayName);
                  }
                  return u;
                }
              } while (r >= 1 && i >= 0);
            }
            break;
          }
        }
      }
    } finally {
      Me = false;
      Error.prepareStackTrace = Error_prepareStackTrace;
    }
    if ((Error_prepareStackTrace = e ? e.displayName || e.name : ``)) {
      return je(Error_prepareStackTrace);
    }
    return ``;
  }
  function Pe(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return je(e.type);
      case 16:
        return je(`Lazy`);
      case 13:
        if (e.child !== t && t !== null) {
          return je(`Suspense Fallback`);
        }
        return je(`Suspense`);
      case 19:
        return je(`SuspenseList`);
      case 0:
      case 15:
        return Ne(e.type, false);
      case 11:
        return Ne(e.type.render, false);
      case 1:
        return Ne(e.type, true);
      case 31:
        return je(`Activity`);
      case 30:
        return je(`ViewTransition`);
      default:
        return ``;
    }
  }
  function Fe(e) {
    try {
      let t = ``;
      let n = null;
      do {
        t += Pe(e, n);
        n = e;
        e = e.return;
      } while (e);
      return t;
    } catch (error) {
      return `
Error generating stack: ${error.message}
${error.stack}`;
    }
  }
  const hasOwnProperty = Object.prototype.hasOwnProperty;
  const {
    unstable_scheduleCallback,
    unstable_cancelCallback,
    unstable_shouldYield,
    unstable_requestPaint,
    unstable_now,
    unstable_getCurrentPriorityLevel,
    unstable_ImmediatePriority,
    unstable_UserBlockingPriority,
    unstable_NormalPriority,
    unstable_LowPriority,
    unstable_IdlePriority,
    log,
    unstable_setDisableYieldValue,
  } = t;
  let Xe = null;
  let Ze = null;
  function Qe(e) {
    if (typeof log === `function`) {
      unstable_setDisableYieldValue(e);
    }
    if (Ze && typeof Ze.setStrictMode === `function`) {
      try {
        Ze.setStrictMode(Xe, e);
      } catch {}
    }
  }
  const $e = Math.clz32 ? Math.clz32 : nt;
  var Math_log = Math.log;
  var Math_LN2 = Math.LN2;
  function nt(e) {
    e >>>= 0;
    if (e === 0) {
      return 32;
    }
    return (31 - ((Math_log(e) / Math_LN2) | 0)) | 0;
  }
  let rt = 256;
  let it = 262144;
  let at = 4194304;
  function ot(e) {
    const t = e & 42;
    if (t !== 0) {
      return t;
    }
    switch (e & -e) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return e & -e;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return e & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return e;
    }
  }
  function st(e, t, n) {
    let e_pendingLanes = e.pendingLanes;
    if (e_pendingLanes === 0) {
      return 0;
    }
    let i = 0;
    let e_suspendedLanes = e.suspendedLanes;
    let e_pingedLanes = e.pingedLanes;
    e = e.warmLanes;
    let s = e_pendingLanes & 134217727;
    if (s === 0) {
      s = e_pendingLanes & ~e_suspendedLanes;
      if (s === 0) {
        if (e_pingedLanes === 0) {
          if (!n) {
            n = e_pendingLanes & ~e;
            if (n !== 0) {
              i = ot(n);
            }
          }
        } else {
          i = ot(e_pingedLanes);
        }
      } else {
        i = ot(s);
      }
    } else {
      e_pendingLanes = s & ~e_suspendedLanes;
      if (e_pendingLanes === 0) {
        e_pingedLanes &= s;
        if (e_pingedLanes === 0) {
          if (!n) {
            n = s & ~e;
            if (n !== 0) {
              i = ot(n);
            }
          }
        } else {
          i = ot(e_pingedLanes);
        }
      } else {
        i = ot(e_pendingLanes);
      }
    }
    if (i === 0) {
      return 0;
    }
    if (
      t !== 0 &&
      t !== i &&
      (t & e_suspendedLanes) === 0 &&
      ((e_suspendedLanes = i & -i),
      (n = t & -t),
      e_suspendedLanes >= n || (e_suspendedLanes === 32 && n & 4194048))
    ) {
      return t;
    }
    return i;
  }
  function ct(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function lt(e, t) {
    if (t & 8) {
      t |= t & 32;
    }
    let e_entangledLanes = e.entangledLanes;
    if (e_entangledLanes !== 0) {
      e = e.entanglements;
      for (e_entangledLanes &= t; e_entangledLanes > 0;) {
        const r = 31 - $e(e_entangledLanes);
        const i = 1 << r;
        t |= e[r];
        e_entangledLanes &= ~i;
      }
    }
    return t;
  }
  function ut(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t + 5000;
      default:
        return -1;
    }
  }
  function dt() {
    const e = at;
    at <<= 1;
    if (!(at & 62914560)) {
      at = 4194304;
    }
    return e;
  }
  function ft(e) {
    const t = [];
    for (let n = 0; n < 31; n++) {
      t.push(e);
    }
    return t;
  }
  function pt(e, t) {
    e.pendingLanes |= t;
    if (t !== 268435456) {
      e.suspendedLanes = 0;
      e.pingedLanes = 0;
      e.warmLanes = 0;
    }
  }
  function mt(e, t, n, r, i, a) {
    const e_pendingLanes = e.pendingLanes;
    e.pendingLanes = n;
    e.suspendedLanes = 0;
    e.pingedLanes = 0;
    e.warmLanes = 0;
    e.expiredLanes &= n;
    e.entangledLanes &= n;
    e.errorRecoveryDisabledLanes &= n;
    e.shellSuspendCounter = 0;
    const { entanglements, expirationTimes, hiddenUpdates } = e;
    for (n = e_pendingLanes & ~n; n > 0;) {
      let u = 31 - $e(n);
      const d = 1 << u;
      entanglements[u] = 0;
      expirationTimes[u] = -1;
      const f = hiddenUpdates[u];
      if (f !== null) {
        hiddenUpdates[u] = null;
        for (u = 0; u < f.length; u++) {
          const p = f[u];
          if (p !== null) {
            p.lane &= -536870913;
          }
        }
      }
      n &= ~d;
    }
    if (r !== 0) {
      ht(e, r, 0);
    }
    if (a !== 0 && i === 0 && e.tag !== 0) {
      e.suspendedLanes |= a & ~(e_pendingLanes & ~t);
    }
  }
  function ht(e, t, n) {
    e.pendingLanes |= t;
    e.suspendedLanes &= ~t;
    const r = 31 - $e(t);
    e.entangledLanes |= t;
    e.entanglements[r] = e.entanglements[r] | 1073741824 | (n & 261930);
  }
  function gt(e, t) {
    let n = (e.entangledLanes |= t);
    for (e = e.entanglements; n;) {
      const r = 31 - $e(n);
      const i = 1 << r;
      if ((i & t) | (e[r] & t)) {
        e[r] |= t;
      }
      n &= ~i;
    }
  }
  function _t(e, t) {
    let n = t & -t;
    n = n & 42 ? 1 : vt(n);
    if ((n & (e.suspendedLanes | t)) === 0) {
      return n;
    }
    return 0;
  }
  function vt(e) {
    switch (e) {
      case 2:
        e = 1;
        break;
      case 8:
        e = 4;
        break;
      case 32:
        e = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        e = 128;
        break;
      case 268435456:
        e = 134217728;
        break;
      default:
        e = 0;
    }
    return e;
  }
  function yt(e) {
    e &= -e;
    if (e > 2) {
      if (e > 8) {
        return e & 134217727 ? 32 : 268435456;
      }
      return 8;
    }
    return 2;
  }
  function bt() {
    let r___DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE_p =
      r___DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.p;
    if (
      r___DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE_p === 0
    ) {
      r___DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE_p =
        window.event;
      if (
        r___DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE_p ===
        undefined
      ) {
        return 32;
      }
      return Ch(
        r___DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE_p.type,
      );
    }
    return r___DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE_p;
  }
  function xt(priority, t) {
    const r___DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE_p =
      r___DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.p;
    try {
      r___DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.p =
        priority;
      return t();
    } finally {
      r___DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.p =
        r___DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE_p;
    }
  }
  const St = Math.random().toString(36).slice(2);
  const Ct = `__reactFiber\$${St}`;
  const wt = `__reactProps\$${St}`;
  const Tt = `__reactContainer\$${St}`;
  const Et = `__reactEvents\$${St}`;
  const Dt = `__reactListeners\$${St}`;
  const Ot = `__reactHandles\$${St}`;
  const R = `__reactResources\$${St}`;
  const kt = `__reactMarker\$${St}`;
  const At = `__reactLoad\$${St}`;
  function jt(e) {
    delete e[Ct];
    delete e[wt];
    delete e[Dt];
    delete e[Ot];
  }
  function Mt(e) {
    let t;
    if ((t = e[Ct])) {
      return t;
    }
    for (let n = e.parentNode; n;) {
      if ((t = n[Tt] || n[Ct])) {
        n = t.alternate;
        if (t.child !== null || (n !== null && n.child !== null)) {
          for (e = fm(e); e !== null;) {
            if ((n = e[Ct])) {
              return n;
            }
            e = fm(e);
          }
        }
        return t;
      }
      e = n;
      n = e.parentNode;
    }
    return null;
  }
  function Nt(e) {
    if ((e = e[Ct] || e[Tt])) {
      const t = e.tag;
      if (
        t === 5 ||
        t === 6 ||
        t === 13 ||
        t === 31 ||
        t === 26 ||
        t === 27 ||
        t === 3
      ) {
        return e;
      }
    }
    return null;
  }
  function Pt(e) {
    const e_tag = e.tag;
    if (e_tag === 5 || e_tag === 26 || e_tag === 27 || e_tag === 6) {
      return e.stateNode;
    }
    throw Error(i(33));
  }
  function Ft(e) {
    let t = e[R];
    return (t ||= e[R] =
      {
        hoistableStyles: new Map(),
        hoistableScripts: new Map(),
      });
  }
  function It(e) {
    e[kt] = true;
  }
  function Lt(e) {
    e[At] = undefined;
  }
  const set_1 = new Set();
  const zt = {};
  function Bt(e, t) {
    Vt(e, t);
    Vt(`${e}Capture`, t);
  }
  function Vt(e, t) {
    zt[e] = t;
    for (e = 0; e < t.length; e++) {
      set_1.add(t[e]);
    }
  }
  const Ht = RegExp(
    `^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`,
  );
  const Ut = {};
  const Wt = {};
  function Gt(e) {
    if (hasOwnProperty.call(Wt, e)) {
      return true;
    }
    if (hasOwnProperty.call(Ut, e)) {
      return false;
    }
    if (Ht.test(e)) {
      return (Wt[e] = true);
    }
    Ut[e] = true;
    return false;
  }
  let z = false;
  function Kt() {
    const e = z;
    z = false;
    return e;
  }
  function B(e, t, n) {
    if (Gt(t)) {
      if (n === null) {
        e.removeAttribute(t);
      } else {
        switch (typeof n) {
          case `undefined`:
          case `function`:
          case `symbol`:
            e.removeAttribute(t);
            return;
          case `boolean`:
            const r = t.toLowerCase().slice(0, 5);
            if (r !== `data-` && r !== `aria-`) {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, n);
      }
    }
  }
  function qt(e, t, n) {
    if (n === null) {
      e.removeAttribute(t);
    } else {
      switch (typeof n) {
        case `undefined`:
        case `function`:
        case `symbol`:
        case `boolean`:
          e.removeAttribute(t);
          return;
      }
      e.setAttribute(t, n);
    }
  }
  function Jt(e, t, n, r) {
    if (r === null) {
      e.removeAttribute(n);
    } else {
      switch (typeof r) {
        case `undefined`:
        case `function`:
        case `symbol`:
        case `boolean`:
          e.removeAttribute(n);
          return;
      }
      e.setAttributeNS(t, n, r);
    }
  }
  function Yt(e) {
    switch (typeof e) {
      case `bigint`:
      case `boolean`:
      case `number`:
      case `string`:
      case `undefined`:
      case `object`:
        return e;
      default:
        return ``;
    }
  }
  function Xt(e) {
    const e_type = e.type;
    return (
      (e = e.nodeName) &&
      e.toLowerCase() === `input` &&
      (e_type === `checkbox` || e_type === `radio`)
    );
  }
  function Zt(e, t, n) {
    const r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
    if (
      !e.hasOwnProperty(t) &&
      r !== undefined &&
      typeof r.get === `function` &&
      typeof r.set === `function`
    ) {
      const { get, set } = r;
      Object.defineProperty(e, t, {
        configurable: true,
        get: function () {
          return get.call(this);
        },
        set: function (e) {
          n = `${e}`;
          set.call(this, e);
        },
      });
      Object.defineProperty(e, t, {
        enumerable: r.enumerable,
      });
      return {
        getValue: function () {
          return n;
        },
        setValue: function (e) {
          n = `${e}`;
        },
        stopTracking: function () {
          e._valueTracker = null;
          delete e[t];
        },
      };
    }
  }
  function Qt(e) {
    if (!e._valueTracker) {
      const t = Xt(e) ? `checked` : `value`;
      e._valueTracker = Zt(e, t, `${e[t]}`);
    }
  }
  function $t(e) {
    if (!e) {
      return false;
    }
    const e__valueTracker = e._valueTracker;
    if (!e__valueTracker) {
      return true;
    }
    const n = e__valueTracker.getValue();
    let r = ``;
    if (e) {
      r = Xt(e) ? (e.checked ? `true` : `false`) : e.value;
    }
    e = r;
    return e !== n && (e__valueTracker.setValue(e), true);
  }
  const en = /[\n"\\]/g;
  function tn(e) {
    return e.replace(en, (e) => `\\${e.charCodeAt(0).toString(16)} `);
  }
  function nn(e, t, n, r, i, a, o, s) {
    e.name = ``;
    if (
      o != null &&
      typeof o !== `function` &&
      typeof o !== `symbol` &&
      typeof o !== `boolean`
    ) {
      e.type = o;
    } else {
      e.removeAttribute(`type`);
    }
    if (t == null) {
      if (!(o !== `submit` && o !== `reset`)) {
        e.removeAttribute(`value`);
      }
    } else if (o === `number`) {
      if ((t === 0 && e.value === ``) || e.value != t) {
        e.value = `${Yt(t)}`;
      }
    } else if (e.value !== `${Yt(t)}`) {
      e.value = `${Yt(t)}`;
    }
    if (t == null) {
      if (n == null) {
        if (r != null) {
          e.removeAttribute(`value`);
        }
      } else {
        an(e, Yt(n));
      }
    } else if (o === `number` && e.value == t) {
      an(e, Yt(e.value));
    } else {
      an(e, Yt(t));
    }
    if (i == null && a != null) {
      e.defaultChecked = !!a;
    }
    if (i != null) {
      e.checked = i && typeof i !== `function` && typeof i !== `symbol`;
    }
    if (
      s != null &&
      typeof s !== `function` &&
      typeof s !== `symbol` &&
      typeof s !== `boolean`
    ) {
      e.name = `${Yt(s)}`;
    } else {
      e.removeAttribute(`name`);
    }
  }
  function rn(e, t, n, r, i, a, o, s) {
    if (
      a != null &&
      typeof a !== `function` &&
      typeof a !== `symbol` &&
      typeof a !== `boolean`
    ) {
      e.type = a;
    }
    if (t != null || n != null) {
      if (!((a !== `submit` && a !== `reset`) || t != null)) {
        Qt(e);
        return;
      }
      n = n == null ? `` : `${Yt(n)}`;
      t = t == null ? n : `${Yt(t)}`;
      if (!(s || t === e.value)) {
        e.value = t;
      }
      e.defaultValue = t;
    }
    r ??= i;
    r = typeof r !== `function` && typeof r !== `symbol` && !!r;
    e.checked = s ? e.checked : !!r;
    e.defaultChecked = !!r;
    if (
      o != null &&
      typeof o !== `function` &&
      typeof o !== `symbol` &&
      typeof o !== `boolean`
    ) {
      e.name = o;
    }
    Qt(e);
  }
  function an(e, t) {
    if (e.defaultValue !== `${t}`) {
      e.defaultValue = `${t}`;
    }
  }
  function on(e, t, n, r) {
    e = e.options;
    if (t) {
      t = {};
      for (var i = 0; i < n.length; i++) {
        t[`\$${n[i]}`] = true;
      }
      for (n = 0; n < e.length; n++) {
        i = t.hasOwnProperty(`\$${e[n].value}`);
        if (e[n].selected !== i) {
          e[n].selected = i;
        }
        if (i && r) {
          e[n].defaultSelected = true;
        }
      }
    } else {
      n = `${Yt(n)}`;
      t = null;
      for (i = 0; i < e.length; i++) {
        if (e[i].value === n) {
          e[i].selected = true;
          if (r) {
            e[i].defaultSelected = true;
          }
          return;
        }
        if (!(t !== null || e[i].disabled)) {
          t = e[i];
        }
      }
      if (t !== null) {
        t.selected = true;
      }
    }
  }
  function sn(e, t, n) {
    if (
      t != null &&
      ((t = `${Yt(t)}`), t !== e.value && (e.value = t), n == null)
    ) {
      if (e.defaultValue !== t) {
        e.defaultValue = t;
      }
    } else {
      e.defaultValue = n == null ? `` : `${Yt(n)}`;
    }
  }
  function cn(e, t, n, r) {
    if (t == null) {
      if (r != null) {
        if (n != null) {
          throw Error(i(92));
        }
        if (Array.isArray(r)) {
          if (r.length > 1) {
            throw Error(i(93));
          }
          r = r[0];
        }
        n = r;
      }
      n ??= ``;
      t = n;
    }
    n = Yt(t);
    e.defaultValue = n;
    r = e.textContent;
    if (r === n && r !== `` && r !== null) {
      e.value = r;
    }
    Qt(e);
  }
  function ln(e, t) {
    if (t) {
      const n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  const un = new Set(
    `animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(
      ` `,
    ),
  );
  function dn(e, t, n) {
    const r = t.indexOf(`--`) === 0;
    if (n == null || typeof n === `boolean` || n === ``) {
      if (r) {
        e.setProperty(t, ``);
      } else if (t === `float`) {
        e.cssFloat = ``;
      } else {
        e[t] = ``;
      }
    } else if (r) {
      e.setProperty(t, n);
    } else if (typeof n !== `number` || n === 0 || un.has(t)) {
      if (t === `float`) {
        e.cssFloat = n;
      } else {
        e[t] = `${n}`.trim();
      }
    } else {
      e[t] = `${n}px`;
    }
  }
  function fn(e, t, n) {
    if (t != null && typeof t !== `object`) {
      throw Error(i(62));
    }
    e = e.style;
    if (n != null) {
      for (var r in n) {
        if (!(!n.hasOwnProperty(r) || (t != null && t.hasOwnProperty(r)))) {
          if (r.indexOf(`--`) === 0) {
            e.setProperty(r, ``);
          } else if (r === `float`) {
            e.cssFloat = ``;
          } else {
            e[r] = ``;
          }
          z = true;
        }
      }
      for (const a in t) {
        r = t[a];
        if (t.hasOwnProperty(a) && n[a] !== r) {
          dn(e, a, r);
          z = true;
        }
      }
    } else {
      for (const o in t) {
        if (t.hasOwnProperty(o)) {
          dn(e, o, t[o]);
        }
      }
    }
  }
  function pn(e) {
    if (e.indexOf(`-`) === -1) {
      return false;
    }
    switch (e) {
      case `annotation-xml`:
      case `color-profile`:
      case `font-face`:
      case `font-face-src`:
      case `font-face-uri`:
      case `font-face-format`:
      case `font-face-name`:
      case `missing-glyph`:
        return false;
      default:
        return true;
    }
  }
  const mn = new Map([
    [`acceptCharset`, `accept-charset`],
    [`htmlFor`, `for`],
    [`httpEquiv`, `http-equiv`],
    [`crossOrigin`, `crossorigin`],
    [`accentHeight`, `accent-height`],
    [`alignmentBaseline`, `alignment-baseline`],
    [`arabicForm`, `arabic-form`],
    [`baselineShift`, `baseline-shift`],
    [`capHeight`, `cap-height`],
    [`clipPath`, `clip-path`],
    [`clipRule`, `clip-rule`],
    [`colorInterpolation`, `color-interpolation`],
    [`colorInterpolationFilters`, `color-interpolation-filters`],
    [`colorProfile`, `color-profile`],
    [`colorRendering`, `color-rendering`],
    [`dominantBaseline`, `dominant-baseline`],
    [`enableBackground`, `enable-background`],
    [`fillOpacity`, `fill-opacity`],
    [`fillRule`, `fill-rule`],
    [`floodColor`, `flood-color`],
    [`floodOpacity`, `flood-opacity`],
    [`fontFamily`, `font-family`],
    [`fontSize`, `font-size`],
    [`fontSizeAdjust`, `font-size-adjust`],
    [`fontStretch`, `font-stretch`],
    [`fontStyle`, `font-style`],
    [`fontVariant`, `font-variant`],
    [`fontWeight`, `font-weight`],
    [`glyphName`, `glyph-name`],
    [`glyphOrientationHorizontal`, `glyph-orientation-horizontal`],
    [`glyphOrientationVertical`, `glyph-orientation-vertical`],
    [`horizAdvX`, `horiz-adv-x`],
    [`horizOriginX`, `horiz-origin-x`],
    [`imageRendering`, `image-rendering`],
    [`letterSpacing`, `letter-spacing`],
    [`lightingColor`, `lighting-color`],
    [`markerEnd`, `marker-end`],
    [`markerMid`, `marker-mid`],
    [`markerStart`, `marker-start`],
    [`maskType`, `mask-type`],
    [`overlinePosition`, `overline-position`],
    [`overlineThickness`, `overline-thickness`],
    [`paintOrder`, `paint-order`],
    [`panose-1`, `panose-1`],
    [`pointerEvents`, `pointer-events`],
    [`renderingIntent`, `rendering-intent`],
    [`shapeRendering`, `shape-rendering`],
    [`stopColor`, `stop-color`],
    [`stopOpacity`, `stop-opacity`],
    [`strikethroughPosition`, `strikethrough-position`],
    [`strikethroughThickness`, `strikethrough-thickness`],
    [`strokeDasharray`, `stroke-dasharray`],
    [`strokeDashoffset`, `stroke-dashoffset`],
    [`strokeLinecap`, `stroke-linecap`],
    [`strokeLinejoin`, `stroke-linejoin`],
    [`strokeMiterlimit`, `stroke-miterlimit`],
    [`strokeOpacity`, `stroke-opacity`],
    [`strokeWidth`, `stroke-width`],
    [`textAnchor`, `text-anchor`],
    [`textDecoration`, `text-decoration`],
    [`textRendering`, `text-rendering`],
    [`transformOrigin`, `transform-origin`],
    [`underlinePosition`, `underline-position`],
    [`underlineThickness`, `underline-thickness`],
    [`unicodeBidi`, `unicode-bidi`],
    [`unicodeRange`, `unicode-range`],
    [`unitsPerEm`, `units-per-em`],
    [`vAlphabetic`, `v-alphabetic`],
    [`vHanging`, `v-hanging`],
    [`vIdeographic`, `v-ideographic`],
    [`vMathematical`, `v-mathematical`],
    [`vectorEffect`, `vector-effect`],
    [`vertAdvY`, `vert-adv-y`],
    [`vertOriginX`, `vert-origin-x`],
    [`vertOriginY`, `vert-origin-y`],
    [`wordSpacing`, `word-spacing`],
    [`writingMode`, `writing-mode`],
    [`xmlnsXlink`, `xmlns:xlink`],
    [`xHeight`, `x-height`],
  ]);
  const hn =
    /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function gn(e) {
    if (hn.test(`${e}`)) {
      return `javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`;
    }
    return e;
  }
  function unsuspend() {}
  let vn = null;
  function yn(e) {
    e = e.target || e.srcElement || window;
    if (e.correspondingUseElement) {
      e = e.correspondingUseElement;
    }
    if (e.nodeType === 3) {
      return e.parentNode;
    }
    return e;
  }
  let bn = null;
  let xn = null;
  function Sn(e) {
    let t = Nt(e);
    if (t && (e = t.stateNode)) {
      let n = e[wt] || null;
      e = t.stateNode;
      switch (t.type) {
        case `input`:
          nn(
            e,
            n.value,
            n.defaultValue,
            n.defaultValue,
            n.checked,
            n.defaultChecked,
            n.type,
            n.name,
          );
          t = n.name;
          if (n.type === `radio` && t != null) {
            for (n = e; n.parentNode;) {
              n = n.parentNode;
            }
            n = n.querySelectorAll(`input[name="${tn(`${t}`)}"][type="radio"]`);
            for (t = 0; t < n.length; t++) {
              var r = n[t];
              if (r !== e && r.form === e.form) {
                const a = r[wt] || null;
                if (!a) {
                  throw Error(i(90));
                }
                nn(
                  r,
                  a.value,
                  a.defaultValue,
                  a.defaultValue,
                  a.checked,
                  a.defaultChecked,
                  a.type,
                  a.name,
                );
              }
            }
            for (t = 0; t < n.length; t++) {
              r = n[t];
              if (r.form === e.form) {
                $t(r);
              }
            }
          }
          break;
        case `textarea`:
          sn(e, n.value, n.defaultValue);
          break;
        case `select`:
          t = n.value;
          if (t != null) {
            on(e, !!n.multiple, t, false);
          }
      }
    }
  }
  let Cn = false;
  function wn(e, t, n) {
    if (Cn) {
      return e(t, n);
    }
    Cn = true;
    try {
      return e(t);
    } finally {
      Cn = false;
      if (
        (bn !== null || xn !== null) &&
        (zd(), bn && ((t = bn), (e = xn), (xn = bn = null), Sn(t), e))
      ) {
        for (t = 0; t < e.length; t++) {
          Sn(e[t]);
        }
      }
    }
  }
  function Tn(e, t) {
    let e_stateNode = e.stateNode;
    if (e_stateNode === null) {
      return null;
    }
    let r = e_stateNode[wt] || null;
    if (r === null) {
      return null;
    }
    e_stateNode = r[t];
    switch (t) {
      case `onClick`:
      case `onClickCapture`:
      case `onDoubleClick`:
      case `onDoubleClickCapture`:
      case `onMouseDown`:
      case `onMouseDownCapture`:
      case `onMouseMove`:
      case `onMouseMoveCapture`:
      case `onMouseUp`:
      case `onMouseUpCapture`:
      case `onMouseEnter`:
        if (!(r = !r.disabled)) {
          e = e.type;
          r =
            e !== `button` &&
            e !== `input` &&
            e !== `select` &&
            e !== `textarea`;
        }
        e = !r;
        break;
      default:
        e = false;
    }
    if (e) {
      return null;
    }
    if (e_stateNode && typeof e_stateNode !== `function`) {
      throw Error(i(231, t, typeof e_stateNode));
    }
    return e_stateNode;
  }
  const En =
    typeof window !== "undefined" &&
    window.document !== undefined &&
    window.document.createElement !== undefined;
  let Dn = false;
  if (En) {
    try {
      const On = {};
      Object.defineProperty(On, "passive", {
        get: function () {
          Dn = true;
        },
      });
      window.addEventListener(`test`, On, On);
      window.removeEventListener(`test`, On, On);
    } catch {
      Dn = false;
    }
  }
  let kn = null;
  let An = null;
  let jn = null;
  function Mn() {
    if (jn) {
      return jn;
    }
    let e;
    const t = An;
    const t_length = t.length;
    let r;
    const i = `value` in kn ? kn.value : kn.textContent;
    const i_length = i.length;
    for (e = 0; e < t_length && t[e] === i[e]; e++);
    const o = t_length - e;
    for (r = 1; r <= o && t[t_length - r] === i[i_length - r]; r++);
    return (jn = i.slice(e, r > 1 ? 1 - r : undefined));
  }
  function Nn(e) {
    const e_keyCode = e.keyCode;
    if (`charCode` in e) {
      e = e.charCode;
      if (e === 0 && e_keyCode === 13) {
        e = 13;
      }
    } else {
      e = e_keyCode;
    }
    if (e === 10) {
      e = 13;
    }
    if (e >= 32 || e === 13) {
      return e;
    }
    return 0;
  }
  function isPersistent() {
    return true;
  }
  function Fn() {
    return false;
  }
  function In(e) {
    function t(t, n, r, i, a) {
      this._reactName = t;
      this._targetInst = r;
      this.type = n;
      this.nativeEvent = i;
      this.target = a;
      this.currentTarget = null;
      for (const o in e) {
        if (e.hasOwnProperty(o)) {
          t = e[o];
          this[o] = t ? t(i) : i[o];
        }
      }
      this.isDefaultPrevented =
        (i.defaultPrevented ?? i.returnValue === false) ? isPersistent : Fn;
      this.isPropagationStopped = Fn;
      return this;
    }
    Object.assign(t.prototype, {
      preventDefault: function () {
        this.defaultPrevented = true;
        const nativeEvent = this.nativeEvent;
        if (nativeEvent) {
          if (nativeEvent.preventDefault) {
            nativeEvent.preventDefault();
          } else if (typeof nativeEvent.returnValue !== `unknown`) {
            nativeEvent.returnValue = false;
          }
          this.isDefaultPrevented = isPersistent;
        }
      },
      stopPropagation: function () {
        const nativeEvent = this.nativeEvent;
        if (nativeEvent) {
          if (nativeEvent.stopPropagation) {
            nativeEvent.stopPropagation();
          } else if (typeof nativeEvent.cancelBubble !== `unknown`) {
            nativeEvent.cancelBubble = true;
          }
          this.isPropagationStopped = isPersistent;
        }
      },
      persist: function () {},
      isPersistent,
    });
    return t;
  }
  const Ln = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function (e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0,
  };
  const Rn = In(Ln);
  const zn = Object.assign({}, Ln, {
    view: 0,
    detail: 0,
  });
  const Bn = In(zn);
  let Vn;
  let Hn;
  let Un;
  const Wn = Object.assign({}, zn, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState,
    button: 0,
    buttons: 0,
    relatedTarget: function (e) {
      if (e.relatedTarget === undefined) {
        if (e.fromElement === e.srcElement) {
          return e.toElement;
        }
        return e.fromElement;
      }
      return e.relatedTarget;
    },
    movementX: function (e) {
      if (`movementX` in e) {
        return e.movementX;
      }
      if (e !== Un) {
        if (Un && e.type === `mousemove`) {
          Vn = e.screenX - Un.screenX;
          Hn = e.screenY - Un.screenY;
        } else {
          Vn = 0;
          Hn = 0;
        }
        Un = e;
      }
      return Vn;
    },
    movementY: function (e) {
      if (`movementY` in e) {
        return e.movementY;
      }
      return Hn;
    },
  });
  const Gn = In(Wn);
  const Kn = In(
    Object.assign({}, Wn, {
      dataTransfer: 0,
    }),
  );
  const qn = In(
    Object.assign({}, zn, {
      relatedTarget: 0,
    }),
  );
  const Jn = In(
    Object.assign({}, Ln, {
      animationName: 0,
      elapsedTime: 0,
      pseudoElement: 0,
    }),
  );
  const Yn = In(
    Object.assign({}, Ln, {
      clipboardData: function (e) {
        if (`clipboardData` in e) {
          return e.clipboardData;
        }
        return window.clipboardData;
      },
    }),
  );
  const Xn = In(
    Object.assign({}, Ln, {
      data: 0,
    }),
  );
  const Zn = {
    Esc: `Escape`,
    Spacebar: ` `,
    Left: `ArrowLeft`,
    Up: `ArrowUp`,
    Right: `ArrowRight`,
    Down: `ArrowDown`,
    Del: `Delete`,
    Win: `OS`,
    Menu: `ContextMenu`,
    Apps: `ContextMenu`,
    Scroll: `ScrollLock`,
    MozPrintableKey: `Unidentified`,
  };
  const Qn = {
    8: `Backspace`,
    9: `Tab`,
    12: `Clear`,
    13: `Enter`,
    16: `Shift`,
    17: `Control`,
    18: `Alt`,
    19: `Pause`,
    20: `CapsLock`,
    27: `Escape`,
    32: ` `,
    33: `PageUp`,
    34: `PageDown`,
    35: `End`,
    36: `Home`,
    37: `ArrowLeft`,
    38: `ArrowUp`,
    39: `ArrowRight`,
    40: `ArrowDown`,
    45: `Insert`,
    46: `Delete`,
    112: `F1`,
    113: `F2`,
    114: `F3`,
    115: `F4`,
    116: `F5`,
    117: `F6`,
    118: `F7`,
    119: `F8`,
    120: `F9`,
    121: `F10`,
    122: `F11`,
    123: `F12`,
    144: `NumLock`,
    145: `ScrollLock`,
    224: `Meta`,
  };
  var $n = {
    Alt: `altKey`,
    Control: `ctrlKey`,
    Meta: `metaKey`,
    Shift: `shiftKey`,
  };
  function er(e) {
    const nativeEvent = this.nativeEvent;
    if (nativeEvent.getModifierState) {
      return nativeEvent.getModifierState(e);
    }
    if ((e = $n[e])) {
      return !!nativeEvent[e];
    }
    return false;
  }
  function getModifierState() {
    return er;
  }
  const nr = In(
    Object.assign({}, zn, {
      key: function (e) {
        if (e.key) {
          const t = Zn[e.key] || e.key;
          if (t !== `Unidentified`) {
            return t;
          }
        }
        if (e.type === `keypress`) {
          e = Nn(e);
          if (e === 13) {
            return `Enter`;
          }
          return String.fromCharCode(e);
        }
        if (e.type === `keydown` || e.type === `keyup`) {
          return Qn[e.keyCode] || `Unidentified`;
        }
        return ``;
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState,
      charCode: function (e) {
        if (e.type === `keypress`) {
          return Nn(e);
        }
        return 0;
      },
      keyCode: function (e) {
        if (e.type === `keydown` || e.type === `keyup`) {
          return e.keyCode;
        }
        return 0;
      },
      which: function (e) {
        if (e.type === `keypress`) {
          return Nn(e);
        }
        if (e.type === `keydown` || e.type === `keyup`) {
          return e.keyCode;
        }
        return 0;
      },
    }),
  );
  const rr = In(
    Object.assign({}, Wn, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0,
    }),
  );
  const ir = In(
    Object.assign({}, Ln, {
      submitter: 0,
    }),
  );
  const ar = In(
    Object.assign({}, zn, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState,
    }),
  );
  const or = In(
    Object.assign({}, Ln, {
      propertyName: 0,
      elapsedTime: 0,
      pseudoElement: 0,
    }),
  );
  const sr = In(
    Object.assign({}, Wn, {
      deltaX: function (e) {
        if (`deltaX` in e) {
          return e.deltaX;
        }
        if (`wheelDeltaX` in e) {
          return -e.wheelDeltaX;
        }
        return 0;
      },
      deltaY: function (e) {
        if (`deltaY` in e) {
          return e.deltaY;
        }
        if (`wheelDeltaY` in e) {
          return -e.wheelDeltaY;
        }
        if (`wheelDelta` in e) {
          return -e.wheelDelta;
        }
        return 0;
      },
      deltaZ: 0,
      deltaMode: 0,
    }),
  );
  const cr = In(
    Object.assign({}, Ln, {
      newState: 0,
      oldState: 0,
      source: 0,
    }),
  );
  const lr = [9, 13, 27, 32];
  const ur = En && `CompositionEvent` in window;
  let dr = null;
  if (En && `documentMode` in document) {
    dr = document.documentMode;
  }
  const fr = En && `TextEvent` in window && !dr;
  const pr = En && (!ur || (dr && dr > 8 && dr <= 11));
  const mr = ` `;
  let hr = false;
  function gr(e, t) {
    switch (e) {
      case `keyup`:
        return lr.indexOf(t.keyCode) !== -1;
      case `keydown`:
        return t.keyCode !== 229;
      case `keypress`:
      case `mousedown`:
      case `focusout`:
        return true;
      default:
        return false;
    }
  }
  function _r(e) {
    e = e.detail;
    if (typeof e === `object` && `data` in e) {
      return e.data;
    }
    return null;
  }
  let vr = false;
  function yr(e, t) {
    switch (e) {
      case `compositionend`:
        return _r(t);
      case `keypress`:
        if (t.which === 32) {
          hr = true;
          return mr;
        }
        return null;
      case `textInput`:
        e = t.data;
        if (e === mr && hr) {
          return null;
        }
        return e;
      default:
        return null;
    }
  }
  function br(e, t) {
    if (vr) {
      if (e === `compositionend` || (!ur && gr(e, t))) {
        e = Mn();
        kn = null;
        An = null;
        jn = null;
        vr = false;
        return e;
      }
      return null;
    }
    switch (e) {
      case `paste`:
        return null;
      case `keypress`:
        if (!(t.ctrlKey || t.altKey || t.metaKey) || (t.ctrlKey && t.altKey)) {
          if (t.char && t.char.length > 1) {
            return t.char;
          }
          if (t.which) {
            return String.fromCharCode(t.which);
          }
        }
        return null;
      case `compositionend`:
        if (pr && t.locale !== `ko`) {
          return null;
        }
        return t.data;
      default:
        return null;
    }
  }
  const xr = {
    color: true,
    date: true,
    datetime: true,
    "datetime-local": true,
    email: true,
    month: true,
    number: true,
    password: true,
    range: true,
    search: true,
    tel: true,
    text: true,
    time: true,
    url: true,
    week: true,
  };
  function Sr(e) {
    const t = e && e.nodeName && e.nodeName.toLowerCase();
    if (t === `input`) {
      return !!xr[e.type];
    }
    return t === `textarea`;
  }
  function Cr(e, t, n, r) {
    if (bn) {
      if (xn) {
        xn.push(r);
      } else {
        xn = [r];
      }
    } else {
      bn = r;
    }
    t = Jf(t, `onChange`);
    if (t.length > 0) {
      n = new Rn(`onChange`, `change`, null, n, r);
      e.push({
        event: n,
        listeners: t,
      });
    }
  }
  let wr = null;
  let Tr = null;
  function Er(e) {
    Vf(e, 0);
  }
  function Dr(e) {
    if ($t(Pt(e))) {
      return e;
    }
  }
  function Or(e, t) {
    if (e === `change`) {
      return t;
    }
  }
  let kr = false;
  if (En) {
    let Ar;
    if (En) {
      let jr = `oninput` in document;
      if (!jr) {
        const Mr = document.createElement(`div`);
        Mr.setAttribute(`oninput`, `return;`);
        jr = typeof Mr.oninput === `function`;
      }
      Ar = jr;
    } else {
      Ar = false;
    }
    kr = Ar && (!document.documentMode || document.documentMode > 9);
  }
  function Nr() {
    if (wr) {
      wr.detachEvent(`onpropertychange`, Pr);
      wr = null;
      Tr = null;
    }
  }
  function Pr(e) {
    if (e.propertyName === `value` && Dr(Tr)) {
      const t = [];
      Cr(t, Tr, e, yn(e));
      wn(Er, t);
    }
  }
  function Fr(e, t, n) {
    if (e === `focusin`) {
      Nr();
      wr = t;
      Tr = n;
      wr.attachEvent(`onpropertychange`, Pr);
    } else if (e === `focusout`) {
      Nr();
    }
  }
  function Ir(e) {
    if (e === `selectionchange` || e === `keyup` || e === `keydown`) {
      return Dr(Tr);
    }
  }
  function Lr(e, t) {
    if (e === `click`) {
      return Dr(t);
    }
  }
  function Rr(e, t) {
    if (e === `input` || e === `change`) {
      return Dr(t);
    }
  }
  function zr(e, t) {
    return (e === t && (e !== 0 || 1 / e == 1 / t)) || (e !== e && t !== t);
  }
  const Br = typeof Object.is === `function` ? Object.is : zr;
  function Vr(e, t) {
    if (Br(e, t)) {
      return true;
    }
    if (typeof e !== `object` || !e || typeof t !== `object` || !t) {
      return false;
    }
    const n = Object.keys(e);
    let r = Object.keys(t);
    if (n.length !== r.length) {
      return false;
    }
    for (r = 0; r < n.length; r++) {
      const i = n[r];
      if (!hasOwnProperty.call(t, i) || !Br(e[i], t[i])) {
        return false;
      }
    }
    return true;
  }
  function Hr(e) {
    e ||= typeof document !== "undefined" ? document : undefined;
    if (e === undefined) {
      return null;
    }
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function Ur(e) {
    while (e && e.firstChild) {
      e = e.firstChild;
    }
    return e;
  }
  function Wr(e, t) {
    let node = Ur(e);
    e = 0;
    let r;
    while (node) {
      if (node.nodeType === 3) {
        r = e + node.textContent.length;
        if (e <= t && r >= t) {
          return {
            node,
            offset: t - e,
          };
        }
        e = r;
      }
      e: {
        while (node) {
          if (node.nextSibling) {
            node = node.nextSibling;
            break e;
          }
          node = node.parentNode;
        }
        node = undefined;
      }
      node = Ur(node);
    }
  }
  function Gr(e, t) {
    if (e && t) {
      if (e === t) {
        return true;
      }
      if (e && e.nodeType === 3) {
        return false;
      }
      if (t && t.nodeType === 3) {
        return Gr(e, t.parentNode);
      }
      if (`contains` in e) {
        return e.contains(t);
      }
      if (e.compareDocumentPosition) {
        return !!(e.compareDocumentPosition(t) & 16);
      }
      return false;
    }
    return false;
  }
  function Kr(e) {
    e =
      e != null &&
      e.ownerDocument != null &&
      e.ownerDocument.defaultView != null
        ? e.ownerDocument.defaultView
        : window;
    for (var t = Hr(e.document); t instanceof e.HTMLIFrameElement;) {
      try {
        var n = typeof t.contentWindow.location.href === `string`;
      } catch {
        n = false;
      }
      if (n) {
        e = t.contentWindow;
      } else {
        break;
      }
      t = Hr(e.document);
    }
    return t;
  }
  function qr(e) {
    const t = e && e.nodeName && e.nodeName.toLowerCase();
    return (
      t &&
      ((t === `input` &&
        (e.type === `text` ||
          e.type === `search` ||
          e.type === `tel` ||
          e.type === `url` ||
          e.type === `password`)) ||
        t === `textarea` ||
        e.contentEditable === `true`)
    );
  }
  const Jr = En && `documentMode` in document && document.documentMode <= 11;
  let Yr = null;
  let Xr = null;
  let Zr = null;
  let Qr = false;
  function $r(e, t, n) {
    let r =
      n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    if (!(Qr || Yr == null || Yr !== Hr(r))) {
      r = Yr;
      if (`selectionStart` in r && qr(r)) {
        r = {
          start: r.selectionStart,
          end: r.selectionEnd,
        };
      } else {
        r = (
          (r.ownerDocument && r.ownerDocument.defaultView) ||
          window
        ).getSelection();
        r = {
          anchorNode: r.anchorNode,
          anchorOffset: r.anchorOffset,
          focusNode: r.focusNode,
          focusOffset: r.focusOffset,
        };
      }
      if (!(Zr && Vr(Zr, r))) {
        Zr = r;
        r = Jf(Xr, `onSelect`);
        if (r.length > 0) {
          t = new Rn(`onSelect`, `select`, null, t, n);
          e.push({
            event: t,
            listeners: r,
          });
          t.target = Yr;
        }
      }
    }
  }
  function ei(e, t) {
    const n = {};
    n[e.toLowerCase()] = t.toLowerCase();
    n[`Webkit${e}`] = `webkit${t}`;
    n[`Moz${e}`] = `moz${t}`;
    return n;
  }
  const ti = {
    animationend: ei(`Animation`, `AnimationEnd`),
    animationiteration: ei(`Animation`, `AnimationIteration`),
    animationstart: ei(`Animation`, `AnimationStart`),
    transitionrun: ei(`Transition`, `TransitionRun`),
    transitionstart: ei(`Transition`, `TransitionStart`),
    transitioncancel: ei(`Transition`, `TransitionCancel`),
    transitionend: ei(`Transition`, `TransitionEnd`),
  };
  const ni = {};
  let ri = {};
  if (En) {
    ri = document.createElement(`div`).style;
    if (!(`AnimationEvent` in window)) {
      delete ti.animationend.animation;
      delete ti.animationiteration.animation;
      delete ti.animationstart.animation;
    }
    if (!(`TransitionEvent` in window)) {
      delete ti.transitionend.transition;
    }
  }
  function ii(e) {
    if (ni[e]) {
      return ni[e];
    }
    if (!ti[e]) {
      return e;
    }
    const t = ti[e];
    let n;
    for (n in t) {
      if (t.hasOwnProperty(n) && n in ri) {
        return (ni[e] = t[n]);
      }
    }
    return e;
  }
  const ai = ii(`animationend`);
  const oi = ii(`animationiteration`);
  const si = ii(`animationstart`);
  const ci = ii(`transitionrun`);
  const li = ii(`transitionstart`);
  const ui = ii(`transitioncancel`);
  const di = ii(`transitionend`);
  const map = new Map();
  const pi =
    `abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(
      ` `,
    );
  pi.push(`scrollEnd`);
  function mi(e, t) {
    map.set(e, t);
    Bt(t, [e]);
  }
  let hi = 0;
  function gi(e, t) {
    if (e.name != null && e.name !== `auto`) {
      return e.name;
    }
    if (t.autoName !== null) {
      return t.autoName;
    }
    e = bd.identifierPrefix;
    const n = hi++;
    e = `_${e}t_${n.toString(32)}_`;
    return (t.autoName = e);
  }
  function _i(e) {
    if (e == null || typeof e === `string`) {
      return e;
    }
    let t = null;
    const n = Od;
    if (n !== null) {
      for (let r = 0; r < n.length; r++) {
        const i = e[n[r]];
        if (i != null) {
          if (i === `none`) {
            return `none`;
          }
          t = t == null ? i : `${t} ${i}`;
        }
      }
    }
    return t ?? e.default;
  }
  function vi(e, t) {
    e = _i(e);
    t = _i(t);
    if (t == null) {
      if (e === `auto`) {
        return null;
      }
      return e;
    }
    if (t === `auto`) {
      return null;
    }
    return t;
  }
  const yi =
    typeof reportError === `function`
      ? reportError
      : (error) => {
          if (
            typeof window === `object` &&
            typeof window.ErrorEvent === `function`
          ) {
            const t = new window.ErrorEvent(`error`, {
              bubbles: true,
              cancelable: true,
              message:
                typeof error === `object` &&
                error &&
                typeof error.message === `string`
                  ? String(error.message)
                  : String(error),
              error,
            });
            if (!window.dispatchEvent(t)) {
              return;
            }
          } else if (
            typeof process === `object` &&
            typeof process.emit === `function`
          ) {
            process.emit(`uncaughtException`, error);
            return;
          }
          console.error(error);
        };
  const bi = [];
  let xi = 0;
  let Si = 0;
  function Ci() {
    for (let e = xi, t = (Si = xi = 0); t < e;) {
      const n = bi[t];
      bi[t++] = null;
      const r = bi[t];
      bi[t++] = null;
      const i = bi[t];
      bi[t++] = null;
      const a = bi[t];
      bi[t++] = null;
      if (r !== null && i !== null) {
        const o = r.pending;
        if (o === null) {
          i.next = i;
        } else {
          i.next = o.next;
          o.next = i;
        }
        r.pending = i;
      }
      if (a !== 0) {
        Di(n, i, a);
      }
    }
  }
  function wi(e, t, n, r) {
    bi[xi++] = e;
    bi[xi++] = t;
    bi[xi++] = n;
    bi[xi++] = r;
    Si |= r;
    e.lanes |= r;
    e = e.alternate;
    if (e !== null) {
      e.lanes |= r;
    }
  }
  function Ti(e, t, n, r) {
    wi(e, t, n, r);
    return Oi(e);
  }
  function Ei(e, t) {
    wi(e, null, null, t);
    return Oi(e);
  }
  function Di(e, t, n) {
    e.lanes |= n;
    let e_alternate = e.alternate;
    if (e_alternate !== null) {
      e_alternate.lanes |= n;
    }
    let i = false;
    for (var a = e.return; a !== null;) {
      a.childLanes |= n;
      e_alternate = a.alternate;
      if (e_alternate !== null) {
        e_alternate.childLanes |= n;
      }
      if (a.tag === 22) {
        e = a.stateNode;
        if (!(e === null || e._visibility & 1)) {
          i = true;
        }
      }
      e = a;
      a = a.return;
    }
    if (e.tag === 3) {
      a = e.stateNode;
      if (i && t !== null) {
        i = 31 - $e(n);
        e = a.hiddenUpdates;
        e_alternate = e[i];
        if (e_alternate === null) {
          e[i] = [t];
        } else {
          e_alternate.push(t);
        }
        t.lane = n | 536870912;
      }
      return a;
    }
    return null;
  }
  function Oi(e) {
    if (kd > 50) {
      kd = 0;
      Ad = null;
      throw Error(i(185));
    }
    for (let t = e.return; t !== null;) {
      e = t;
      t = e.return;
    }
    if (e.tag === 3) {
      return e.stateNode;
    }
    return null;
  }
  const ki = {};
  function Ai(e, t, n, r) {
    this.tag = e;
    this.key = n;
    this.sibling =
      this.child =
      this.return =
      this.stateNode =
      this.type =
      this.elementType =
        null;
    this.index = 0;
    this.refCleanup = this.ref = null;
    this.pendingProps = t;
    this.dependencies =
      this.memoizedState =
      this.updateQueue =
      this.memoizedProps =
        null;
    this.mode = r;
    this.subtreeFlags = this.flags = 0;
    this.deletions = null;
    this.childLanes = this.lanes = 0;
    this.alternate = null;
  }
  function ji(e, t, n, r) {
    return new Ai(e, t, n, r);
  }
  function Mi(e) {
    e = e.prototype;
    return !(!e || !e.isReactComponent);
  }
  function Ni(e, t) {
    let e_alternate = e.alternate;
    if (e_alternate === null) {
      e_alternate = ji(e.tag, t, e.key, e.mode);
      e_alternate.elementType = e.elementType;
      e_alternate.type = e.type;
      e_alternate.stateNode = e.stateNode;
      e_alternate.alternate = e;
      e.alternate = e_alternate;
    } else {
      e_alternate.pendingProps = t;
      e_alternate.type = e.type;
      e_alternate.flags = 0;
      e_alternate.subtreeFlags = 0;
      e_alternate.deletions = null;
    }
    e_alternate.flags = e.flags & 1206910976;
    e_alternate.childLanes = e.childLanes;
    e_alternate.lanes = e.lanes;
    e_alternate.child = e.child;
    e_alternate.memoizedProps = e.memoizedProps;
    e_alternate.memoizedState = e.memoizedState;
    e_alternate.updateQueue = e.updateQueue;
    t = e.dependencies;
    e_alternate.dependencies =
      t === null
        ? null
        : {
            lanes: t.lanes,
            firstContext: t.firstContext,
          };
    e_alternate.sibling = e.sibling;
    e_alternate.index = e.index;
    e_alternate.ref = e.ref;
    e_alternate.refCleanup = e.refCleanup;
    return e_alternate;
  }
  function Pi(e, t) {
    e.flags &= 1206910978;
    const e_alternate = e.alternate;
    if (e_alternate === null) {
      e.childLanes = 0;
      e.lanes = t;
      e.child = null;
      e.subtreeFlags = 0;
      e.memoizedProps = null;
      e.memoizedState = null;
      e.updateQueue = null;
      e.dependencies = null;
      e.stateNode = null;
    } else {
      e.childLanes = e_alternate.childLanes;
      e.lanes = e_alternate.lanes;
      e.child = e_alternate.child;
      e.subtreeFlags = 0;
      e.deletions = null;
      e.memoizedProps = e_alternate.memoizedProps;
      e.memoizedState = e_alternate.memoizedState;
      e.updateQueue = e_alternate.updateQueue;
      e.type = e_alternate.type;
      t = e_alternate.dependencies;
      e.dependencies =
        t === null
          ? null
          : {
              lanes: t.lanes,
              firstContext: t.firstContext,
            };
    }
    return e;
  }
  function Fi(e, t, n, r, a, o) {
    let s = 0;
    r = e;
    if (typeof r === `function`) {
      if (Mi(r)) {
        s = 1;
      }
    } else if (typeof r === `string`) {
      s = qm(e, n, xe.current)
        ? 26
        : e === `html` || e === `head` || e === `body`
          ? 27
          : 5;
    } else {
      e: switch (r) {
        case se:
          e = ji(31, n, t, a);
          e.elementType = se;
          e.lanes = o;
          return e;
        case k:
          return Ii(n.children, a, o, t);
        case A:
          s = 8;
          a |= 24;
          break;
        case ne:
          e = ji(12, n, t, a | 2);
          e.elementType = ne;
          e.lanes = o;
          return e;
        case oe:
          e = ji(13, n, t, a);
          e.elementType = oe;
          e.lanes = o;
          return e;
        case j:
          e = ji(19, n, t, a);
          e.elementType = j;
          e.lanes = o;
          return e;
        case ce:
        case ue:
          e = a | 32;
          e = ji(30, n, t, e);
          e.elementType = ue;
          e.lanes = o;
          e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null,
          };
          return e;
        default:
          if (typeof r === `object` && r) {
            switch (r.$$typeof) {
              case ie:
                s = 10;
                break e;
              case re:
                s = 9;
                break e;
              case ae:
                s = 11;
                break e;
              case M:
                s = 14;
                break e;
              case N:
                s = 16;
                r = null;
                break e;
            }
          }
          s = 29;
          n = Error(i(130, e === null ? `null` : typeof e, ``));
          r = null;
      }
    }
    t = ji(s, n, t, a);
    t.elementType = e;
    t.type = r;
    t.lanes = o;
    return t;
  }
  function Ii(e, t, n, r) {
    e = ji(7, e, r, t);
    e.lanes = n;
    return e;
  }
  function Li(e, mode, n) {
    e = ji(6, e, null, mode);
    e.lanes = n;
    return e;
  }
  function Ri(e) {
    const t = ji(18, null, null, 0);
    t.stateNode = e;
    return t;
  }
  function zi(e, t, n) {
    t = ji(4, e.children === null ? [] : e.children, e.key, t);
    t.lanes = n;
    t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation,
    };
    return t;
  }
  const weakMap = new WeakMap();
  function Vi(e, source) {
    if (typeof e === `object` && e) {
      const n = weakMap.get(e);
      if (n === undefined) {
        source = {
          value: e,
          source,
          stack: Fe(source),
        };
        weakMap.set(e, source);
        return source;
      }
      return n;
    }
    return {
      value: e,
      source,
      stack: Fe(source),
    };
  }
  const Hi = [];
  let Ui = 0;
  let Wi = null;
  let Gi = 0;
  const Ki = [];
  let qi = 0;
  let Ji = null;
  let id_1 = 1;
  let overflow = ``;
  function Zi(e, t) {
    Hi[Ui++] = Gi;
    Hi[Ui++] = Wi;
    Wi = e;
    Gi = t;
  }
  function Qi(e, t, n) {
    Ki[qi++] = id_1;
    Ki[qi++] = overflow;
    Ki[qi++] = Ji;
    Ji = e;
    let r = id_1;
    e = overflow;
    let i = 32 - $e(r) - 1;
    r &= ~(1 << i);
    n += 1;
    let a = 32 - $e(t) + i;
    if (a > 30) {
      const o = i - (i % 5);
      a = (r & ((1 << o) - 1)).toString(32);
      r >>= o;
      i -= o;
      id_1 = (1 << (32 - $e(t) + i)) | (n << i) | r;
      overflow = a + e;
    } else {
      id_1 = (1 << a) | (n << i) | r;
      overflow = e;
    }
  }
  function $i(e) {
    if (e.return !== null) {
      Zi(e, 1);
      Qi(e, 1, 0);
    }
  }
  function ea(e) {
    while (e === Wi) {
      Wi = Hi[--Ui];
      Hi[Ui] = null;
      Gi = Hi[--Ui];
      Hi[Ui] = null;
    }
    while (e === Ji) {
      Ji = Ki[--qi];
      Ki[qi] = null;
      overflow = Ki[--qi];
      Ki[qi] = null;
      id_1 = Ki[--qi];
      Ki[qi] = null;
    }
  }
  function ta(e, t) {
    Ki[qi++] = id_1;
    Ki[qi++] = overflow;
    Ki[qi++] = Ji;
    id_1 = t.id;
    overflow = t.overflow;
    Ji = e;
  }
  let na = null;
  let V = null;
  let H = false;
  let ra = null;
  let ia = false;
  const aa = Error(i(519));
  function oa(e) {
    fa(
      Vi(
        Error(
          i(
            418,
            arguments.length > 1 && arguments[1] !== undefined && arguments[1]
              ? `text`
              : `HTML`,
            ``,
          ),
        ),
        e,
      ),
    );
    throw aa;
  }
  function sa(e) {
    let e_stateNode = e.stateNode;
    let e_type = e.type;
    const e_memoizedProps = e.memoizedProps;
    e_stateNode[Ct] = e;
    e_stateNode[wt] = e_memoizedProps;
    switch (e_type) {
      case `dialog`:
        Q(`cancel`, e_stateNode);
        Q(`close`, e_stateNode);
        break;
      case `iframe`:
      case `object`:
      case `embed`:
        Q(`load`, e_stateNode);
        break;
      case `video`:
      case `audio`:
        for (e_type = 0; e_type < zf.length; e_type++) {
          Q(zf[e_type], e_stateNode);
        }
        break;
      case `source`:
        Q(`error`, e_stateNode);
        break;
      case `img`:
      case `image`:
      case `link`:
        Q(`error`, e_stateNode);
        Q(`load`, e_stateNode);
        break;
      case `details`:
        Q(`toggle`, e_stateNode);
        break;
      case `input`:
        Q(`invalid`, e_stateNode);
        rn(
          e_stateNode,
          e_memoizedProps.value,
          e_memoizedProps.defaultValue,
          e_memoizedProps.checked,
          e_memoizedProps.defaultChecked,
          e_memoizedProps.type,
          e_memoizedProps.name,
          true,
        );
        break;
      case `select`:
        Q(`invalid`, e_stateNode);
        break;
      case `textarea`:
        Q(`invalid`, e_stateNode);
        cn(
          e_stateNode,
          e_memoizedProps.value,
          e_memoizedProps.defaultValue,
          e_memoizedProps.children,
        );
    }
    e_type = e_memoizedProps.children;
    if (
      (typeof e_type !== `string` &&
        typeof e_type !== `number` &&
        typeof e_type !== `bigint`) ||
      e_stateNode.textContent === `${e_type}` ||
      e_memoizedProps.suppressHydrationWarning === true ||
      ep(e_stateNode.textContent, e_type)
    ) {
      if (e_memoizedProps.popover != null) {
        Q(`beforetoggle`, e_stateNode);
        Q(`toggle`, e_stateNode);
      }
      if (e_memoizedProps.onScroll != null) {
        Q(`scroll`, e_stateNode);
      }
      if (e_memoizedProps.onScrollEnd != null) {
        Q(`scrollend`, e_stateNode);
      }
      if (e_memoizedProps.onClick != null) {
        e_stateNode.onclick = unsuspend;
      }
      e_stateNode = true;
    } else {
      e_stateNode = false;
    }
    if (!e_stateNode) {
      oa(e, true);
    }
  }
  function ca(e) {
    for (na = e.return; na;) {
      switch (na.tag) {
        case 5:
        case 31:
        case 13:
          ia = false;
          return;
        case 27:
        case 3:
          ia = true;
          return;
        default:
          na = na.return;
      }
    }
  }
  function la(e) {
    if (e !== na) {
      return false;
    }
    if (!H) {
      ca(e);
      H = true;
      return false;
    }
    let e_tag = e.tag;
    let n;
    if ((n = e_tag !== 3 && e_tag !== 27)) {
      if ((n = e_tag === 5)) {
        n = e.type;
        n = n === `form` || n === `button` || pp(e.type, e.memoizedProps);
      }
      n = !n;
    }
    if (n && V) {
      oa(e);
    }
    ca(e);
    if (e_tag === 13) {
      e = e.memoizedState;
      e = e === null ? null : e.dehydrated;
      if (!e) {
        throw Error(i(317));
      }
      V = dm(e);
    } else if (e_tag === 31) {
      e = e.memoizedState;
      e = e === null ? null : e.dehydrated;
      if (!e) {
        throw Error(i(317));
      }
      V = dm(e);
    } else {
      if (e_tag === 27) {
        e_tag = V;
        if (Sp(e.type)) {
          e = um;
          um = null;
          V = e;
        } else {
          V = e_tag;
        }
      } else {
        V = na ? lm(e.stateNode.nextSibling) : null;
      }
    }
    return true;
  }
  function ua() {
    V = na = null;
    H = false;
  }
  function da() {
    const e = ra;
    if (e !== null) {
      if (fd === null) {
        fd = e;
      } else {
        fd.push.apply(fd, e);
      }
      ra = null;
    }
    return e;
  }
  function fa(e) {
    if (ra === null) {
      ra = [e];
    } else {
      ra.push(e);
    }
  }
  const pa = ye(null);
  let ma = null;
  let ha = null;
  function ga(e, t, n) {
    L(pa, t._currentValue);
    t._currentValue = n;
  }
  function _a(e) {
    e._currentValue = pa.current;
    be(pa);
  }
  function va(e, t, n) {
    while (e !== null) {
      const r = e.alternate;
      if ((e.childLanes & t) === t) {
        if (r !== null && (r.childLanes & t) !== t) {
          r.childLanes |= t;
        }
      } else {
        e.childLanes |= t;
        if (r !== null) {
          r.childLanes |= t;
        }
      }
      if (e === n) {
        break;
      }
      e = e.return;
    }
  }
  function ya(e, t, n, r) {
    let e_child = e.child;
    for (e_child !== null && (e_child.return = e); e_child !== null;) {
      let o = e_child.dependencies;
      if (o !== null) {
        var s = e_child.child;
        o = o.firstContext;
        e: while (o !== null) {
          let c = o;
          o = e_child;
          for (let l = 0; l < t.length; l++) {
            if (c.context === t[l]) {
              o.lanes |= n;
              c = o.alternate;
              if (c !== null) {
                c.lanes |= n;
              }
              va(o.return, n, e);
              if (!r) {
                s = null;
              }
              break e;
            }
          }
          o = c.next;
        }
      } else if (e_child.tag === 18) {
        s = e_child.return;
        if (s === null) {
          throw Error(i(341));
        }
        s.lanes |= n;
        o = s.alternate;
        if (o !== null) {
          o.lanes |= n;
        }
        va(s, n, e);
        s = null;
      } else {
        if (
          e_child.tag === 13 &&
          e_child.memoizedState !== null &&
          e_child.memoizedState.dehydrated === null
        ) {
          e_child.lanes |= n;
          s = e_child.alternate;
          if (s !== null) {
            s.lanes |= n;
          }
          va(e_child.return, n, e);
          s = e_child.child;
          s = s === null ? null : s.sibling;
        } else {
          s = e_child.child;
        }
      }
      if (s !== null) {
        s.return = e_child;
      } else {
        for (s = e_child; s !== null;) {
          if (s === e) {
            s = null;
            break;
          }
          e_child = s.sibling;
          if (e_child !== null) {
            e_child.return = s.return;
            s = e_child;
            break;
          }
          s = s.return;
        }
      }
      e_child = s;
    }
  }
  function ba(e, t, n, r) {
    e = null;
    let o = false;
    for (let a = t; a !== null;) {
      if (!o) {
        if (a.flags & 524288) {
          o = true;
        } else if (a.flags & 262144) {
          break;
        }
      }
      if (a.tag === 10) {
        var s = a.alternate;
        if (s === null) {
          throw Error(i(387));
        }
        s = s.memoizedProps;
        if (s !== null) {
          const c = a.type;
          if (!Br(a.pendingProps.value, s.value)) {
            if (e === null) {
              e = [c];
            } else {
              e.push(c);
            }
          }
        }
      } else if (a === we.current) {
        s = a.alternate;
        if (s === null) {
          throw Error(i(387));
        }
        if (s.memoizedState.memoizedState !== a.memoizedState.memoizedState) {
          if (e === null) {
            e = [sh];
          } else {
            e.push(sh);
          }
        }
      }
      a = a.return;
    }
    if (e !== null) {
      ya(t, e, n, r);
    }
    t.flags |= 262144;
    return e !== null;
  }
  function xa(e) {
    for (e = e.firstContext; e !== null;) {
      if (!Br(e.context._currentValue, e.memoizedValue)) {
        return true;
      }
      e = e.next;
    }
    return false;
  }
  function Sa(e) {
    ma = e;
    ha = null;
    e = e.dependencies;
    if (e !== null) {
      e.firstContext = null;
    }
  }
  function Ca(e) {
    return Ta(ma, e);
  }
  function wa(e, t) {
    if (ma === null) {
      Sa(e);
    }
    return Ta(e, t);
  }
  function Ta(e, t) {
    const t__currentValue = t._currentValue;
    t = {
      context: t,
      memoizedValue: t__currentValue,
      next: null,
    };
    if (ha === null) {
      if (e === null) {
        throw Error(i(308));
      }
      ha = t;
      e.dependencies = {
        lanes: 0,
        firstContext: t,
      };
      e.flags |= 524288;
    } else {
      ha = ha.next = t;
    }
    return t__currentValue;
  }
  const Ea =
    typeof AbortController !== "undefined"
      ? AbortController
      : function () {
          const e = [];
          const t = (this.signal = {
            aborted: false,
            addEventListener: function (t, n) {
              e.push(n);
            },
          });
          this.abort = function () {
            t.aborted = true;
            e.forEach((e) => e());
          };
        };
  const {
    unstable_scheduleCallback: unstable_scheduleCallback_1,
    unstable_NormalPriority: unstable_NormalPriority_1,
  } = t;
  const ka = {
    $$typeof: ie,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0,
  };
  function Aa() {
    return {
      controller: new Ea(),
      data: new Map(),
      refCount: 0,
    };
  }
  function ja(e) {
    e.refCount--;
    if (e.refCount === 0) {
      unstable_scheduleCallback_1(unstable_NormalPriority_1, function () {
        e.controller.abort();
      });
    }
  }
  function Ma(e, t) {
    if (e.pendingLanes & 4194048) {
      let n = e.transitionTypes;
      if (n === null) {
        n = e.transitionTypes = [];
      }
      for (e = 0; e < t.length; e++) {
        const r = t[e];
        if (n.indexOf(r) === -1) {
          n.push(r);
        }
      }
    }
  }
  let Na = null;
  function Pa(e) {
    const e_transitionTypes = e.transitionTypes;
    e.transitionTypes = null;
    return e_transitionTypes;
  }
  let Fa = null;
  let Ia = 0;
  let La = 0;
  let Ra = null;
  function za(e, t) {
    if (Fa === null) {
      const n = (Fa = []);
      Ia = 0;
      La = Pf();
      Ra = {
        status: `pending`,
        value: undefined,
        then: function (e) {
          n.push(e);
        },
      };
    }
    Ia++;
    t.then(Ba, Ba);
    return t;
  }
  function Ba() {
    if (--Ia === 0 && ((Na = null), Fa !== null)) {
      if (Ra !== null) {
        Ra.status = `fulfilled`;
      }
      const e = Fa;
      Fa = null;
      La = 0;
      Ra = null;
      for (let t = 0; t < e.length; t++) {
        e[t]();
      }
    }
  }
  function Va(e, t) {
    const n = [];
    const r = {
      status: `pending`,
      value: null,
      reason: null,
      then: function (e) {
        n.push(e);
      },
    };
    e.then(
      () => {
        r.status = `fulfilled`;
        r.value = t;
        for (let e = 0; e < n.length; e++) {
          n[e](t);
        }
      },
      (e) => {
        r.status = `rejected`;
        r.reason = e;
        for (e = 0; e < n.length; e++) {
          n[e](undefined);
        }
      },
    );
    return r;
  }
  const n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE_S =
    n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.S;
  n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.S =
    function (e, t) {
      hd = unstable_now();
      if (typeof t === `object` && t && typeof t.then === `function`) {
        za(e, t);
      }
      if (Na !== null) {
        for (var n = bf; n !== null;) {
          Ma(n, Na);
          n = n.next;
        }
      }
      n = e.types;
      if (n !== null) {
        for (var r = bf; r !== null;) {
          Ma(r, n);
          r = r.next;
        }
        if (La !== 0) {
          r = Na;
          if (r === null) {
            r = Na = [];
          }
          for (const a of n) {
            if (r.indexOf(a) === -1) {
              r.push(a);
            }
          }
        }
      }
      if (
        n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE_S !==
        null
      ) {
        n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE_S(
          e,
          t,
        );
      }
    };
  const Ua = ye(null);
  function Wa() {
    const Ua_current = Ua.current;
    if (Ua_current === null) {
      return q.pooledCache;
    }
    return Ua_current;
  }
  function Ga(e, t) {
    if (t === null) {
      L(Ua, Ua.current);
    } else {
      L(Ua, t.pool);
    }
  }
  function Ka() {
    const pool = Wa();
    if (pool === null) {
      return null;
    }
    return {
      parent: ka._currentValue,
      pool,
    };
  }
  const qa = Error(i(460));
  const Ja = Error(i(474));
  const Ya = Error(i(542));
  const Xa = {
    then: function () {},
  };
  function Za(e) {
    e = e.status;
    return e === `fulfilled` || e === `rejected`;
  }
  function Qa(e, t, n) {
    n = e[n];
    if (n === undefined) {
      e.push(t);
    } else if (n !== t) {
      t.then(unsuspend, unsuspend);
      t = n;
    }
    switch (t.status) {
      case `fulfilled`:
        return t.value;
      case `rejected`:
        e = t.reason;
        no(e);
        throw e === undefined && !(`reason` in t) ? Error(i(600)) : e;
      default:
        if (typeof t.status === `string`) {
          t.then(unsuspend, unsuspend);
        } else {
          e = q;
          if (e !== null && e.shellSuspendCounter > 100) {
            throw Error(i(482));
          }
          e = t;
          e.status = `pending`;
          e.then(
            (e) => {
              if (t.status === `pending`) {
                const n = t;
                n.status = `fulfilled`;
                n.value = e;
              }
            },
            (e) => {
              if (t.status === `pending`) {
                const n = t;
                n.status = `rejected`;
                n.reason = e;
              }
            },
          );
        }
        switch (t.status) {
          case `fulfilled`:
            return t.value;
          case `rejected`:
            e = t.reason;
            no(e);
            throw e;
        }
        eo = t;
        throw qa;
    }
  }
  function $a(e) {
    try {
      return e._init(e._payload);
    } catch (error) {
      throw typeof error === `object` &&
        error &&
        typeof error.then === `function`
        ? ((eo = error), qa)
        : error;
    }
  }
  var eo = null;
  function to() {
    if (eo === null) {
      throw Error(i(459));
    }
    const e = eo;
    eo = null;
    return e;
  }
  function no(e) {
    if (e === qa || e === Ya) {
      throw Error(i(483));
    }
  }
  let ro = null;
  let io = 0;
  function ao(e) {
    const t = io;
    io += 1;
    if (ro === null) {
      ro = [];
    }
    return Qa(ro, e, t);
  }
  function oo(e, t) {
    t = t.props.ref;
    e.ref = t === undefined ? null : t;
  }
  function so(e, t) {
    throw t.$$typeof === D
      ? Error(i(525))
      : ((e = Object.prototype.toString.call(t)),
        Error(
          i(
            31,
            e === `[object Object]`
              ? `object with keys {${Object.keys(t).join(`, `)}}`
              : e,
          ),
        ));
  }
  function co(e) {
    function t(t, n) {
      if (e) {
        const r = t.deletions;
        if (r === null) {
          t.deletions = [n];
          t.flags |= 16;
        } else {
          r.push(n);
        }
      }
    }
    function n(n, r) {
      if (!e) {
        return null;
      }
      while (r !== null) {
        t(n, r);
        r = r.sibling;
      }
      return null;
    }
    function r(e) {
      const map = new Map();
      while (e !== null) {
        if (e.key === null) {
          map.set(e.index, e);
        } else {
          map.set(e.key, e);
        }
        e = e.sibling;
      }
      return map;
    }
    function a(e, t) {
      e = Ni(e, t);
      e.index = 0;
      e.sibling = null;
      return e;
    }
    function o(t, n, r) {
      t.index = r;
      if (e) {
        r = t.alternate;
        if (r === null) {
          t.flags |= 134217730;
          return n;
        }
        r = r.index;
        if (r < n) {
          t.flags |= 2;
          return n;
        }
        return r;
      }
      t.flags |= 1048576;
      return n;
    }
    function s(t) {
      if (e && t.alternate === null) {
        t.flags |= 134217730;
      }
      return t;
    }
    function c(e, t, n, r) {
      if (t === null || t.tag !== 6) {
        t = Li(n, e.mode, r);
        t.return = e;
        return t;
      }
      t = a(t, n);
      t.return = e;
      return t;
    }
    function l(e, t, n, r) {
      const n_type = n.type;
      if (n_type === k) {
        e = d(e, t, n.props.children, r, n.key);
        oo(e, n);
        return e;
      }
      if (
        t !== null &&
        (t.elementType === n_type ||
          (typeof n_type === `object` &&
            n_type &&
            n_type.$$typeof === N &&
            $a(n_type) === t.type))
      ) {
        t = a(t, n.props);
        oo(t, n);
        t.return = e;
        return t;
      }
      t = Fi(n.type, n.key, n.props, null, e.mode, r);
      oo(t, n);
      t.return = e;
      return t;
    }
    function u(e, t, n, r) {
      if (
        t === null ||
        t.tag !== 4 ||
        t.stateNode.containerInfo !== n.containerInfo ||
        t.stateNode.implementation !== n.implementation
      ) {
        t = zi(n, e.mode, r);
        t.return = e;
        return t;
      }
      t = a(t, n.children || []);
      t.return = e;
      return t;
    }
    function d(e, t, n, r, i) {
      if (t === null || t.tag !== 7) {
        t = Ii(n, e.mode, r, i);
        t.return = e;
        return t;
      }
      t = a(t, n);
      t.return = e;
      return t;
    }
    function f(e, t, n) {
      if (
        (typeof t === `string` && t !== ``) ||
        typeof t === `number` ||
        typeof t === `bigint`
      ) {
        t = Li(`${t}`, e.mode, n);
        t.return = e;
        return t;
      }
      if (typeof t === `object` && t) {
        switch (t.$$typeof) {
          case te:
            n = Fi(t.type, t.key, t.props, null, e.mode, n);
            oo(n, t);
            n.return = e;
            return n;
          case O:
            t = zi(t, e.mode, n);
            t.return = e;
            return t;
          case N:
            t = $a(t);
            return f(e, t, n);
        }
        if (Array.isArray(t) || pe(t)) {
          t = Ii(t, e.mode, n, null);
          t.return = e;
          return t;
        }
        if (typeof t.then === `function`) {
          return f(e, ao(t), n);
        }
        if (t.$$typeof === ie) {
          return f(e, wa(e, t), n);
        }
        so(e, t);
      }
      return null;
    }
    function p(e, t, n, r) {
      const i = t === null ? null : t.key;
      if (
        (typeof n === `string` && n !== ``) ||
        typeof n === `number` ||
        typeof n === `bigint`
      ) {
        if (i === null) {
          return c(e, t, `${n}`, r);
        }
        return null;
      }
      if (typeof n === `object` && n) {
        switch (n.$$typeof) {
          case te:
            if (n.key === i) {
              return l(e, t, n, r);
            }
            return null;
          case O:
            if (n.key === i) {
              return u(e, t, n, r);
            }
            return null;
          case N:
            n = $a(n);
            return p(e, t, n, r);
        }
        if (Array.isArray(n) || pe(n)) {
          if (i === null) {
            return d(e, t, n, r, null);
          }
          return null;
        }
        if (typeof n.then === `function`) {
          return p(e, t, ao(n), r);
        }
        if (n.$$typeof === ie) {
          return p(e, t, wa(e, n), r);
        }
        so(e, n);
      }
      return null;
    }
    function m(e, t, n, r, i) {
      if (
        (typeof r === `string` && r !== ``) ||
        typeof r === `number` ||
        typeof r === `bigint`
      ) {
        e = e.get(n) || null;
        return c(t, e, `${r}`, i);
      }
      if (typeof r === `object` && r) {
        switch (r.$$typeof) {
          case te:
            e = e.get(r.key === null ? n : r.key) || null;
            return l(t, e, r, i);
          case O:
            e = e.get(r.key === null ? n : r.key) || null;
            return u(t, e, r, i);
          case N:
            r = $a(r);
            return m(e, t, n, r, i);
        }
        if (Array.isArray(r) || pe(r)) {
          e = e.get(n) || null;
          return d(t, e, r, i, null);
        }
        if (typeof r.then === `function`) {
          return m(e, t, n, ao(r), i);
        }
        if (r.$$typeof === ie) {
          return m(e, t, n, wa(t, r), i);
        }
        so(t, r);
      }
      return null;
    }
    function h(i, a, s, c) {
      let l = null;
      let u = null;
      let g = null;
      for (var d = a, h = (a = 0); d !== null && h < s.length; h++) {
        if (d.index > h) {
          g = d;
          d = null;
        } else {
          g = d.sibling;
        }
        var _ = p(i, d, s[h], c);
        if (_ === null) {
          if (d === null) {
            d = g;
          }
          break;
        }
        if (e && d && _.alternate === null) {
          t(i, d);
        }
        a = o(_, a, h);
        if (u === null) {
          l = _;
        } else {
          u.sibling = _;
        }
        u = _;
        d = g;
      }
      if (h === s.length) {
        n(i, d);
        if (H) {
          Zi(i, h);
        }
        return l;
      }
      if (d === null) {
        for (; h < s.length; h++) {
          d = f(i, s[h], c);
          if (d !== null) {
            a = o(d, a, h);
            if (u === null) {
              l = d;
            } else {
              u.sibling = d;
            }
            u = d;
          }
        }
        if (H) {
          Zi(i, h);
        }
        return l;
      }
      for (d = r(d); h < s.length; h++) {
        g = m(d, i, h, s[h], c);
        if (g !== null) {
          if (e) {
            _ = g.alternate;
            if (_ !== null) {
              d.delete(_.key === null ? h : _.key);
            }
          }
          a = o(g, a, h);
          if (u === null) {
            l = g;
          } else {
            u.sibling = g;
          }
          u = g;
        }
      }
      if (e) {
        d.forEach((e) => t(i, e));
      }
      if (H) {
        Zi(i, h);
      }
      return l;
    }
    function g(a, s, c, l) {
      if (c == null) {
        throw Error(i(151));
      }
      let u = null;
      let d = null;
      let _ = null;
      for (
        var h = s, g = (s = 0), v = c.next();
        h !== null && !v.done;
        g++, v = c.next()
      ) {
        if (h.index > g) {
          _ = h;
          h = null;
        } else {
          _ = h.sibling;
        }
        const y = p(a, h, v.value, l);
        if (y === null) {
          if (h === null) {
            h = _;
          }
          break;
        }
        if (e && h && y.alternate === null) {
          t(a, h);
        }
        s = o(y, s, g);
        if (d === null) {
          u = y;
        } else {
          d.sibling = y;
        }
        d = y;
        h = _;
      }
      if (v.done) {
        n(a, h);
        if (H) {
          Zi(a, g);
        }
        return u;
      }
      if (h === null) {
        for (; !v.done; g++, v = c.next()) {
          v = f(a, v.value, l);
          if (v !== null) {
            s = o(v, s, g);
            if (d === null) {
              u = v;
            } else {
              d.sibling = v;
            }
            d = v;
          }
        }
        if (H) {
          Zi(a, g);
        }
        return u;
      }
      for (h = r(h); !v.done; g++, v = c.next()) {
        v = m(h, a, g, v.value, l);
        if (v !== null) {
          if (e) {
            _ = v.alternate;
            if (_ !== null) {
              h.delete(_.key === null ? g : _.key);
            }
          }
          s = o(v, s, g);
          if (d === null) {
            u = v;
          } else {
            d.sibling = v;
          }
          d = v;
        }
      }
      if (e) {
        h.forEach((e) => t(a, e));
      }
      if (H) {
        Zi(a, g);
      }
      return u;
    }
    function _(e, r, o, c) {
      if (
        typeof o === `object` &&
        o &&
        o.type === k &&
        o.key === null &&
        o.props.ref === undefined
      ) {
        o = o.props.children;
      }
      if (typeof o === `object` && o) {
        switch (o.$$typeof) {
          case te:
            e: {
              var l = o.key;
              while (r !== null) {
                if (r.key === l) {
                  l = o.type;
                  if (l === k) {
                    if (r.tag === 7) {
                      n(e, r.sibling);
                      c = a(r, o.props.children);
                      oo(c, o);
                      c.return = e;
                      e = c;
                      break e;
                    }
                  } else if (
                    r.elementType === l ||
                    (typeof l === `object` &&
                      l &&
                      l.$$typeof === N &&
                      $a(l) === r.type)
                  ) {
                    n(e, r.sibling);
                    c = a(r, o.props);
                    oo(c, o);
                    c.return = e;
                    e = c;
                    break e;
                  }
                  n(e, r);
                  break;
                }
                t(e, r);
                r = r.sibling;
              }
              if (o.type === k) {
                c = Ii(o.props.children, e.mode, c, o.key);
                oo(c, o);
                c.return = e;
                e = c;
              } else {
                c = Fi(o.type, o.key, o.props, null, e.mode, c);
                oo(c, o);
                c.return = e;
                e = c;
              }
            }
            return s(e);
          case O:
            e: {
              for (l = o.key; r !== null;) {
                if (r.key === l) {
                  if (
                    r.tag === 4 &&
                    r.stateNode.containerInfo === o.containerInfo &&
                    r.stateNode.implementation === o.implementation
                  ) {
                    n(e, r.sibling);
                    c = a(r, o.children || []);
                    c.return = e;
                    e = c;
                    break e;
                  }
                  n(e, r);
                  break;
                }
                t(e, r);
                r = r.sibling;
              }
              c = zi(o, e.mode, c);
              c.return = e;
              e = c;
            }
            return s(e);
          case N:
            o = $a(o);
            return _(e, r, o, c);
        }
        if (Array.isArray(o)) {
          return h(e, r, o, c);
        }
        if (pe(o)) {
          l = pe(o);
          if (typeof l !== `function`) {
            throw Error(i(150));
          }
          o = l.call(o);
          return g(e, r, o, c);
        }
        if (typeof o.then === `function`) {
          return _(e, r, ao(o), c);
        }
        if (o.$$typeof === ie) {
          return _(e, r, wa(e, o), c);
        }
        so(e, o);
      }
      if (
        (typeof o === `string` && o !== ``) ||
        typeof o === `number` ||
        typeof o === `bigint`
      ) {
        o = `${o}`;
        if (r !== null && r.tag === 6) {
          n(e, r.sibling);
          c = a(r, o);
          c.return = e;
          e = c;
        } else {
          n(e, r);
          c = Li(o, e.mode, c);
          c.return = e;
          e = c;
        }
        return s(e);
      }
      return n(e, r);
    }
    return function (e, t, n, r) {
      try {
        io = 0;
        const i = _(e, t, n, r);
        ro = null;
        return i;
      } catch (error) {
        if (error === qa || error === Ya) {
          throw error;
        }
        const a = ji(29, error, null, e.mode);
        a.lanes = r;
        a.return = e;
        return a;
      }
    };
  }
  const lo = co(true);
  const uo = co(false);
  let fo = false;
  function po(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: {
        pending: null,
        lanes: 0,
        hiddenCallbacks: null,
      },
      callbacks: null,
    };
  }
  function mo(e, t) {
    e = e.updateQueue;
    if (t.updateQueue === e) {
      t.updateQueue = {
        baseState: e.baseState,
        firstBaseUpdate: e.firstBaseUpdate,
        lastBaseUpdate: e.lastBaseUpdate,
        shared: e.shared,
        callbacks: null,
      };
    }
  }
  function ho(lane) {
    return {
      lane,
      tag: 0,
      payload: null,
      callback: null,
      next: null,
    };
  }
  function go(e, t, n) {
    let e_updateQueue = e.updateQueue;
    if (e_updateQueue === null) {
      return null;
    }
    e_updateQueue = e_updateQueue.shared;
    if (K & 2) {
      const i = e_updateQueue.pending;
      if (i === null) {
        t.next = t;
      } else {
        t.next = i.next;
        i.next = t;
      }
      e_updateQueue.pending = t;
      t = Oi(e);
      Di(e, null, n);
      return t;
    }
    wi(e, e_updateQueue, t, n);
    return Oi(e);
  }
  function _o(e, t, n) {
    t = t.updateQueue;
    if (t !== null && ((t = t.shared), n & 4194048)) {
      let r = t.lanes;
      r &= e.pendingLanes;
      n |= r;
      t.lanes = n;
      gt(e, n);
    }
  }
  function vo(e, t) {
    let e_updateQueue = e.updateQueue;
    let e_alternate = e.alternate;
    if (
      e_alternate !== null &&
      ((e_alternate = e_alternate.updateQueue), e_updateQueue === e_alternate)
    ) {
      let firstBaseUpdate = null;
      let lastBaseUpdate = null;
      e_updateQueue = e_updateQueue.firstBaseUpdate;
      if (e_updateQueue !== null) {
        do {
          const o = {
            lane: e_updateQueue.lane,
            tag: e_updateQueue.tag,
            payload: e_updateQueue.payload,
            callback: null,
            next: null,
          };
          if (lastBaseUpdate === null) {
            lastBaseUpdate = o;
            firstBaseUpdate = o;
          } else {
            lastBaseUpdate = lastBaseUpdate.next = o;
          }
          e_updateQueue = e_updateQueue.next;
        } while (e_updateQueue !== null);
        if (lastBaseUpdate === null) {
          lastBaseUpdate = t;
          firstBaseUpdate = t;
        } else {
          lastBaseUpdate = lastBaseUpdate.next = t;
        }
      } else {
        lastBaseUpdate = t;
        firstBaseUpdate = t;
      }
      e_updateQueue = {
        baseState: e_alternate.baseState,
        firstBaseUpdate,
        lastBaseUpdate,
        shared: e_alternate.shared,
        callbacks: e_alternate.callbacks,
      };
      e.updateQueue = e_updateQueue;
    } else {
      e = e_updateQueue.lastBaseUpdate;
      if (e === null) {
        e_updateQueue.firstBaseUpdate = t;
      } else {
        e.next = t;
      }
      e_updateQueue.lastBaseUpdate = t;
    }
  }
  let yo = false;
  function bo() {
    if (yo) {
      const e = Ra;
      if (e !== null) {
        throw e;
      }
    }
  }
  function xo(e, t, n, r) {
    yo = false;
    const e_updateQueue = e.updateQueue;
    fo = false;
    let i_firstBaseUpdate = e_updateQueue.firstBaseUpdate;
    let i_lastBaseUpdate = e_updateQueue.lastBaseUpdate;
    let pending = e_updateQueue.shared.pending;
    if (pending !== null) {
      e_updateQueue.shared.pending = null;
      var c = pending;
      var l = c.next;
      c.next = null;
      if (i_lastBaseUpdate === null) {
        i_firstBaseUpdate = l;
      } else {
        i_lastBaseUpdate.next = l;
      }
      i_lastBaseUpdate = c;
      var u = e.alternate;
      if (u !== null) {
        u = u.updateQueue;
        pending = u.lastBaseUpdate;
        if (pending !== i_lastBaseUpdate) {
          if (pending === null) {
            u.firstBaseUpdate = l;
          } else {
            pending.next = l;
          }
          u.lastBaseUpdate = c;
        }
      }
    }
    if (i_firstBaseUpdate !== null) {
      let d = e_updateQueue.baseState;
      i_lastBaseUpdate = 0;
      u = l = c = null;
      pending = i_firstBaseUpdate;
      do {
        let f = pending.lane & -536870913;
        let p = f !== pending.lane;
        if (p ? (Y & f) === f : (r & f) === f) {
          if (f !== 0 && f === La) {
            yo = true;
          }
          if (u !== null) {
            u = u.next = {
              lane: 0,
              tag: pending.tag,
              payload: pending.payload,
              callback: null,
              next: null,
            };
          }
          e: {
            let m = e;
            const h = pending;
            f = t;
            const g = n;
            switch (h.tag) {
              case 1:
                m = h.payload;
                if (typeof m === `function`) {
                  d = m.call(g, d, f);
                  break e;
                }
                d = m;
                break e;
              case 3:
                m.flags = (m.flags & -65537) | 128;
              case 0:
                m = h.payload;
                f = typeof m === `function` ? m.call(g, d, f) : m;
                if (f == null) {
                  break e;
                }
                d = Object.assign({}, d, f);
                break e;
              case 2:
                fo = true;
            }
          }
          f = pending.callback;
          if (f !== null) {
            e.flags |= 64;
            if (p) {
              e.flags |= 8192;
            }
            p = e_updateQueue.callbacks;
            if (p === null) {
              e_updateQueue.callbacks = [f];
            } else {
              p.push(f);
            }
          }
        } else {
          p = {
            lane: f,
            tag: pending.tag,
            payload: pending.payload,
            callback: pending.callback,
            next: null,
          };
          if (u === null) {
            u = p;
            l = p;
            c = d;
          } else {
            u = u.next = p;
          }
          i_lastBaseUpdate |= f;
        }
        pending = pending.next;
        if (pending === null) {
          pending = e_updateQueue.shared.pending;
          if (pending === null) {
            break;
          }
          p = pending;
          pending = p.next;
          p.next = null;
          e_updateQueue.lastBaseUpdate = p;
          e_updateQueue.shared.pending = null;
        }
      } while (1);
      if (u === null) {
        c = d;
      }
      e_updateQueue.baseState = c;
      e_updateQueue.firstBaseUpdate = l;
      e_updateQueue.lastBaseUpdate = u;
      if (i_firstBaseUpdate === null) {
        e_updateQueue.shared.lanes = 0;
      }
      od |= i_lastBaseUpdate;
      e.lanes = i_lastBaseUpdate;
      e.memoizedState = d;
    }
  }
  function So(e, t) {
    if (typeof e !== `function`) {
      throw Error(i(191, e));
    }
    e.call(t);
  }
  function Co(e, t) {
    const e_callbacks = e.callbacks;
    if (e_callbacks !== null) {
      e.callbacks = null;
      for (e = 0; e < e_callbacks.length; e++) {
        So(e_callbacks[e], t);
      }
    }
  }
  const wo = ye(null);
  const To = ye(0);
  function Eo(e, t) {
    e = id;
    L(To, e);
    L(wo, t);
    id = e | t.baseLanes;
  }
  function Do() {
    L(To, id);
    L(wo, wo.current);
  }
  function Oo() {
    id = To.current;
    be(wo);
    be(To);
  }
  const ko = ye(null);
  let Ao = null;
  function jo(e) {
    const e_alternate = e.alternate;
    L(Io, Io.current & 1);
    L(ko, e);
    if (
      Ao === null &&
      (e_alternate === null ||
        wo.current !== null ||
        e_alternate.memoizedState !== null)
    ) {
      Ao = e;
    }
  }
  function Mo(e) {
    L(Io, Io.current);
    L(ko, e);
    if (Ao === null) {
      Ao = e;
    }
  }
  function No(e) {
    if (e.tag === 22) {
      L(Io, Io.current);
      L(ko, e);
      if (Ao === null) {
        Ao = e;
      }
    } else {
      Po();
    }
  }
  function Po() {
    L(Io, Io.current);
    L(ko, ko.current);
  }
  function Fo(e) {
    be(ko);
    if (Ao === e) {
      Ao = null;
    }
    be(Io);
  }
  var Io = ye(0);
  function Lo(e, t) {
    L(ko, ko.current);
    L(Io, t);
  }
  function Ro(e) {
    be(Io);
    be(ko);
    if (Ao === e) {
      Ao = null;
    }
  }
  function zo(e) {
    for (let t = e; t !== null;) {
      if (t.tag === 13) {
        let n = t.memoizedState;
        if (n !== null && ((n = n.dehydrated), n === null || om(n) || sm(n))) {
          return t;
        }
      } else if (
        t.tag === 19 &&
        t.memoizedProps.revealOrder !== `independent`
      ) {
        if (t.flags & 128) {
          return t;
        }
      } else if (t.child !== null) {
        t.child.return = t;
        t = t.child;
        continue;
      }
      if (t === e) {
        break;
      }
      while (t.sibling === null) {
        if (t.return === null || t.return === e) {
          return null;
        }
        t = t.return;
      }
      t.sibling.return = t.return;
      t = t.sibling;
    }
    return null;
  }
  let Bo = 0;
  let U = null;
  let W = null;
  let Vo = null;
  let Ho = false;
  let Uo = false;
  let Wo = false;
  let Go = 0;
  let Ko = 0;
  let qo = null;
  let Jo = 0;
  function Yo() {
    throw Error(i(321));
  }
  function Xo(e, t) {
    if (t === null) {
      return false;
    }
    for (let n = 0; n < t.length && n < e.length; n++) {
      if (!Br(e[n], t[n])) {
        return false;
      }
    }
    return true;
  }
  function Zo(e, t, n, r, i, a) {
    Bo = a;
    U = t;
    t.memoizedState = null;
    t.updateQueue = null;
    t.lanes = 0;
    n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.H =
      e === null || e.memoizedState === null ? mc : hc;
    Wo = false;
    a = n(r, i);
    Wo = false;
    if (Uo) {
      a = $o(t, n, r, i);
    }
    Qo(e);
    return a;
  }
  function Qo(e) {
    n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.H = pc;
    const t = W !== null && W.next !== null;
    Bo = 0;
    Vo = W = U = null;
    Ho = false;
    Ko = 0;
    qo = null;
    if (t) {
      throw Error(i(300));
    }
    if (!(e === null || Mc)) {
      e = e.dependencies;
      if (e !== null && xa(e)) {
        Mc = true;
      }
    }
  }
  function $o(e, t, n, r) {
    U = e;
    let a = 0;
    do {
      if (Uo) {
        qo = null;
      }
      Ko = 0;
      Uo = false;
      if (a >= 25) {
        throw Error(i(301));
      }
      a += 1;
      Vo = W = null;
      if (e.updateQueue != null) {
        var o = e.updateQueue;
        o.lastEffect = null;
        o.events = null;
        o.stores = null;
        if (o.memoCache != null) {
          o.memoCache.index = 0;
        }
      }
      n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.H = gc;
      o = t(n, r);
    } while (Uo);
    return o;
  }
  function useEs() {
    let n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE_H =
      n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.H;
    let t =
      n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE_H.useState()[0];
    t = typeof t.then === `function` ? ss(t) : t;
    n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE_H =
      n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE_H.useState()[0];
    if (
      (W === null ? null : W.memoizedState) !==
      n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE_H
    ) {
      U.flags |= 1024;
    }
    return t;
  }
  function ts() {
    const e = Go !== 0;
    Go = 0;
    return e;
  }
  function ns(e, t, n) {
    t.updateQueue = e.updateQueue;
    t.flags &= -2053;
    e.lanes &= ~n;
  }
  function rs(e) {
    if (Ho) {
      for (e = e.memoizedState; e !== null;) {
        const t = e.queue;
        if (t !== null) {
          t.pending = null;
        }
        e = e.next;
      }
      Ho = false;
    }
    Bo = 0;
    Vo = W = U = null;
    Uo = false;
    Ko = Go = 0;
    qo = null;
  }
  function is() {
    const e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    };
    if (Vo === null) {
      U.memoizedState = Vo = e;
    } else {
      Vo = Vo.next = e;
    }
    return Vo;
  }
  function as() {
    if (W === null) {
      var e = U.alternate;
      e = e === null ? null : e.memoizedState;
    } else {
      e = W.next;
    }
    const t = Vo === null ? U.memoizedState : Vo.next;
    if (t !== null) {
      Vo = t;
      W = e;
    } else {
      if (e === null) {
        throw U.alternate === null ? Error(i(467)) : Error(i(310));
      }
      W = e;
      e = {
        memoizedState: W.memoizedState,
        baseState: W.baseState,
        baseQueue: W.baseQueue,
        queue: W.queue,
        next: null,
      };
      if (Vo === null) {
        U.memoizedState = Vo = e;
      } else {
        Vo = Vo.next = e;
      }
    }
    return Vo;
  }
  function os() {
    return {
      lastEffect: null,
      events: null,
      stores: null,
      memoCache: null,
    };
  }
  function ss(e) {
    let t = Ko;
    Ko += 1;
    if (qo === null) {
      qo = [];
    }
    e = Qa(qo, e, t);
    t = U;
    if ((Vo === null ? t.memoizedState : Vo.next) === null) {
      t = t.alternate;
      n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.H =
        t === null || t.memoizedState === null ? mc : hc;
    }
    return e;
  }
  function use(e) {
    if (typeof e === `object` && e) {
      if (typeof e.then === `function`) {
        return ss(e);
      }
      if (e.$$typeof === de) {
        return;
      }
      if (e.$$typeof === ie) {
        return Ca(e);
      }
    }
    throw Error(i(438, String(e)));
  }
  function useMemoCache(e) {
    let t = null;
    let U_updateQueue = U.updateQueue;
    if (U_updateQueue !== null) {
      t = U_updateQueue.memoCache;
    }
    if (t == null) {
      var r = U.alternate;
      if (r !== null) {
        r = r.updateQueue;
        if (r !== null) {
          r = r.memoCache;
          if (r != null) {
            t = {
              data: r.data.map((e) => e.slice()),
              index: 0,
            };
          }
        }
      }
    }
    t ??= {
      data: [],
      index: 0,
    };
    if (U_updateQueue === null) {
      U_updateQueue = os();
      U.updateQueue = U_updateQueue;
    }
    U_updateQueue.memoCache = t;
    U_updateQueue = t.data[t.index];
    if (U_updateQueue === undefined) {
      U_updateQueue = t.data[t.index] = Array(e);
      for (r = 0; r < e; r++) {
        U_updateQueue[r] = le;
      }
    }
    t.index++;
    return U_updateQueue;
  }
  function us(e, t) {
    if (typeof t === `function`) {
      return t(e);
    }
    return t;
  }
  function ds(e) {
    return fs(as(), W, e);
  }
  function fs(e, t, n) {
    const e_queue = e.queue;
    if (e_queue === null) {
      throw Error(i(311));
    }
    e_queue.lastRenderedReducer = n;
    let e_baseQueue = e.baseQueue;
    let r_pending = e_queue.pending;
    if (r_pending !== null) {
      if (e_baseQueue !== null) {
        var s = e_baseQueue.next;
        e_baseQueue.next = r_pending.next;
        r_pending.next = s;
      }
      t.baseQueue = e_baseQueue = r_pending;
      e_queue.pending = null;
    }
    r_pending = e.baseState;
    if (e_baseQueue === null) {
      e.memoizedState = r_pending;
    } else {
      t = e_baseQueue.next;
      let c = (s = null);
      let l = null;
      let u = t;
      let d = false;
      do {
        let f = u.lane & -536870913;
        if (f === u.lane ? (Bo & f) === f : (Y & f) === f) {
          var p = u.revertLane;
          if (p === 0) {
            if (l !== null) {
              l = l.next = {
                lane: 0,
                revertLane: 0,
                gesture: null,
                action: u.action,
                hasEagerState: u.hasEagerState,
                eagerState: u.eagerState,
                next: null,
              };
            }
            if (f === La) {
              d = true;
            }
          } else if ((Bo & p) === p) {
            u = u.next;
            if (p === La) {
              d = true;
            }
            continue;
          } else {
            f = {
              lane: 0,
              revertLane: u.revertLane,
              gesture: null,
              action: u.action,
              hasEagerState: u.hasEagerState,
              eagerState: u.eagerState,
              next: null,
            };
            if (l === null) {
              l = f;
              c = f;
              s = r_pending;
            } else {
              l = l.next = f;
            }
            U.lanes |= p;
            od |= p;
          }
          f = u.action;
          if (Wo) {
            n(r_pending, f);
          }
          r_pending = u.hasEagerState ? u.eagerState : n(r_pending, f);
        } else {
          p = {
            lane: f,
            revertLane: u.revertLane,
            gesture: u.gesture,
            action: u.action,
            hasEagerState: u.hasEagerState,
            eagerState: u.eagerState,
            next: null,
          };
          if (l === null) {
            l = p;
            c = p;
            s = r_pending;
          } else {
            l = l.next = p;
          }
          U.lanes |= f;
          od |= f;
        }
        u = u.next;
      } while (u !== null && u !== t);
      if (l === null) {
        s = r_pending;
      } else {
        l.next = c;
      }
      if (
        !Br(r_pending, e.memoizedState) &&
        ((Mc = true), d && ((n = Ra), n !== null))
      ) {
        throw n;
      }
      e.memoizedState = r_pending;
      e.baseState = s;
      e.baseQueue = l;
      e_queue.lastRenderedState = r_pending;
    }
    if (e_baseQueue === null) {
      e_queue.lanes = 0;
    }
    return [e.memoizedState, e_queue.dispatch];
  }
  function ps(e) {
    const t = as();
    const t_queue = t.queue;
    if (t_queue === null) {
      throw Error(i(311));
    }
    t_queue.lastRenderedReducer = e;
    const n_dispatch = t_queue.dispatch;
    let n_pending = t_queue.pending;
    let t_memoizedState = t.memoizedState;
    if (n_pending !== null) {
      t_queue.pending = null;
      let s = (n_pending = n_pending.next);
      do {
        t_memoizedState = e(t_memoizedState, s.action);
        s = s.next;
      } while (s !== n_pending);
      if (!Br(t_memoizedState, t.memoizedState)) {
        Mc = true;
      }
      t.memoizedState = t_memoizedState;
      if (t.baseQueue === null) {
        t.baseState = t_memoizedState;
      }
      t_queue.lastRenderedState = t_memoizedState;
    }
    return [t_memoizedState, n_dispatch];
  }
  function useSyncExternalStore(e, t, n) {
    const r = U;
    let a = as();
    const o = H;
    if (o) {
      if (n === undefined) {
        throw Error(i(407));
      }
      n = n();
    } else {
      n = t();
    }
    const s = !Br((W || a).memoizedState, n);
    if (s) {
      a.memoizedState = n;
      Mc = true;
    }
    a = a.queue;
    zs(_s.bind(null, r, a, e), [e]);
    e =
      a.getSnapshot !== t || s || (Vo !== null && !!(Vo.memoizedState.tag & 1));
    Ps(
      e ? 9 : 8,
      {
        destroy: undefined,
      },
      gs.bind(null, r, a, n, t),
      null,
    );
    if (e) {
      r.flags |= 2048;
      if (q === null) {
        throw Error(i(349));
      }
      if (!(o || Bo & 127)) {
        hs(r, t, n);
      }
    }
    return n;
  }
  function hs(e, t, n) {
    e.flags |= 16384;
    e = {
      getSnapshot: t,
      value: n,
    };
    t = U.updateQueue;
    if (t === null) {
      t = os();
      U.updateQueue = t;
      t.stores = [e];
    } else {
      n = t.stores;
      if (n === null) {
        t.stores = [e];
      } else {
        n.push(e);
      }
    }
  }
  function gs(e, t, n, r) {
    t.value = n;
    t.getSnapshot = r;
    if (vs(t)) {
      ys(e);
    }
  }
  function _s(e, t, n) {
    return n(function () {
      if (vs(t)) {
        ys(e);
      }
    });
  }
  function vs(e) {
    const e_getSnapshot = e.getSnapshot;
    e = e.value;
    try {
      const n = e_getSnapshot();
      return !Br(e, n);
    } catch {
      return true;
    }
  }
  function ys(e) {
    const t = Ei(e, 2);
    if (t !== null) {
      Pd(t, e, 2);
    }
  }
  function bs(e) {
    const t = is();
    if (typeof e === `function`) {
      const n = e;
      e = n();
      if (Wo) {
        Qe(true);
        try {
          n();
        } finally {
          Qe(false);
        }
      }
    }
    t.memoizedState = t.baseState = e;
    t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: us,
      lastRenderedState: e,
    };
    return t;
  }
  function xs(e, t, n, r) {
    e.baseState = n;
    return fs(e, W, typeof r === `function` ? r : us);
  }
  function Ss(e, t, n, r, payload) {
    if (uc(e)) {
      throw Error(i(485));
    }
    e = t.action;
    if (e !== null) {
      var o = {
        payload,
        action: e,
        next: null,
        isTransition: true,
        status: `pending`,
        value: null,
        reason: null,
        listeners: [],
        then: function (e) {
          o.listeners.push(e);
        },
      };
      if (
        n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T ===
        null
      ) {
        o.isTransition = false;
      } else {
        n(true);
      }
      r(o);
      n = t.pending;
      if (n === null) {
        o.next = t.pending = o;
        Cs(t, o);
      } else {
        o.next = n.next;
        t.pending = n.next = o;
      }
    }
  }
  function Cs(e, t) {
    const { action, payload } = t;
    const e_state = e.state;
    if (t.isTransition) {
      var a =
        n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T;
      const o = {};
      o.types = a === null ? null : a.types;
      n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T = o;
      try {
        const s = action(e_state, payload);
        const c =
          n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.S;
        if (c !== null) {
          c(o, s);
        }
        ws(e, t, s);
      } catch (error) {
        Es(e, t, error);
      } finally {
        if (a !== null && o.types !== null) {
          a.types = o.types;
        }
        n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T = a;
      }
    } else {
      try {
        a = action(e_state, payload);
        ws(e, t, a);
      } catch (error) {
        Es(e, t, error);
      }
    }
  }
  function ws(e, t, n) {
    if (typeof n === `object` && n && typeof n.then === `function`) {
      n.then(
        (n) => {
          Ts(e, t, n);
        },
        (n) => Es(e, t, n),
      );
    } else {
      Ts(e, t, n);
    }
  }
  function Ts(e, t, n) {
    t.status = `fulfilled`;
    t.value = n;
    Ds(t);
    e.state = n;
    t = e.pending;
    if (t !== null) {
      n = t.next;
      if (n === t) {
        e.pending = null;
      } else {
        n = n.next;
        t.next = n;
        Cs(e, n);
      }
    }
  }
  function Es(e, t, n) {
    let e_pending = e.pending;
    e.pending = null;
    if (e_pending !== null) {
      e_pending = e_pending.next;
      do {
        t.status = `rejected`;
        t.reason = n;
        Ds(t);
        t = t.next;
      } while (t !== e_pending);
    }
    e.action = null;
  }
  function Ds(e) {
    e = e.listeners;
    for (let t = 0; t < e.length; t++) {
      e[t]();
    }
  }
  function Os(e, t) {
    return t;
  }
  function ks(e, t) {
    if (H) {
      var n = q.formState;
      if (n !== null) {
        e: {
          var r = U;
          if (H) {
            if (V) {
              t: {
                for (var i = V, a = ia; i.nodeType !== 8;) {
                  if (!a || ((i = lm(i.nextSibling)), i === null)) {
                    i = null;
                    break t;
                  }
                }
                a = i.data;
                i = a === `F!` || a === `F` ? i : null;
              }
              if (i) {
                V = lm(i.nextSibling);
                r = i.data === `F!`;
                break e;
              }
            }
            oa(r);
          }
          r = false;
        }
        if (r) {
          t = n[0];
        }
      }
    }
    n = is();
    n.memoizedState = n.baseState = t;
    r = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Os,
      lastRenderedState: t,
    };
    n.queue = r;
    n = sc.bind(null, U, r);
    r.dispatch = n;
    r = bs(false);
    a = lc.bind(null, U, false, r.queue);
    r = is();
    i = {
      state: t,
      dispatch: null,
      action: e,
      pending: null,
    };
    r.queue = i;
    n = Ss.bind(null, U, i, a, n);
    i.dispatch = n;
    r.memoizedState = e;
    return [t, n, false];
  }
  function As(e) {
    return js(as(), W, e);
  }
  function js(e, t, n) {
    t = fs(e, t, Os)[0];
    e = ds(us)[0];
    if (typeof t === `object` && t && typeof t.then === `function`) {
      try {
        var r = ss(t);
      } catch (error) {
        throw error === qa ? Ya : error;
      }
    } else {
      r = t;
    }
    t = as();
    const t_queue = t.queue;
    const i_dispatch = t_queue.dispatch;
    if (n !== t.memoizedState) {
      U.flags |= 2048;
      Ps(
        9,
        {
          destroy: undefined,
        },
        Ms.bind(null, t_queue, n),
        null,
      );
    }
    return [r, i_dispatch, e];
  }
  function Ms(e, t) {
    e.action = t;
  }
  function Ns(e) {
    let t = as();
    let n = W;
    if (n !== null) {
      return js(t, n, e);
    }
    as();
    t = t.memoizedState;
    n = as();
    const dispatch = n.queue.dispatch;
    n.memoizedState = e;
    return [t, dispatch, false];
  }
  function Ps(tag, inst, create, deps) {
    tag = {
      tag,
      create,
      deps,
      inst,
      next: null,
    };
    inst = U.updateQueue;
    if (inst === null) {
      inst = os();
      U.updateQueue = inst;
    }
    create = inst.lastEffect;
    if (create === null) {
      inst.lastEffect = tag.next = tag;
    } else {
      deps = create.next;
      create.next = tag;
      tag.next = deps;
      inst.lastEffect = tag;
    }
    return tag;
  }
  function useRef() {
    return as().memoizedState;
  }
  function Is(e, t, n, r) {
    const i = is();
    U.flags |= e;
    i.memoizedState = Ps(
      1 | t,
      {
        destroy: undefined,
      },
      n,
      r === undefined ? null : r,
    );
  }
  function Ls(e, t, n, r) {
    const i = as();
    r = r === undefined ? null : r;
    const inst = i.memoizedState.inst;
    if (W !== null && r !== null && Xo(r, W.memoizedState.deps)) {
      i.memoizedState = Ps(t, inst, n, r);
    } else {
      U.flags |= e;
      i.memoizedState = Ps(1 | t, inst, n, r);
    }
  }
  function Rs(e, t) {
    Is(8390656, 8, e, t);
  }
  function zs(e, t) {
    Ls(2048, 8, e, t);
  }
  function Bs(e) {
    U.flags |= 4;
    let U_updateQueue = U.updateQueue;
    if (U_updateQueue === null) {
      U_updateQueue = os();
      U.updateQueue = U_updateQueue;
      U_updateQueue.events = [e];
    } else {
      const n = U_updateQueue.events;
      if (n === null) {
        U_updateQueue.events = [e];
      } else {
        n.push(e);
      }
    }
  }
  function useEffectEvent(nextImpl) {
    const memoizedState = as().memoizedState;
    Bs({
      ref: memoizedState,
      nextImpl,
    });
    return function () {
      if (K & 2) {
        throw Error(i(440));
      }
      return memoizedState.impl.apply(undefined, arguments);
    };
  }
  function useInsertionEffect(e, t) {
    return Ls(4, 2, e, t);
  }
  function useLayoutEffect(e, t) {
    return Ls(4, 4, e, t);
  }
  function Ws(e, t) {
    if (typeof t === `function`) {
      e = e();
      const n = t(e);
      return function () {
        if (typeof n === `function`) {
          n();
        } else {
          t(null);
        }
      };
    }
    if (t != null) {
      e = e();
      t.current = e;
      return function () {
        t.current = null;
      };
    }
  }
  function useImperativeHandle(e, t, n) {
    n = n == null ? null : n.concat([e]);
    Ls(4, 4, Ws.bind(null, t, e), n);
  }
  function useDebugValue() {}
  function useCallback(e, t) {
    const n = as();
    t = t === undefined ? null : t;
    const n_memoizedState = n.memoizedState;
    if (t !== null && Xo(t, n_memoizedState[1])) {
      return n_memoizedState[0];
    }
    n.memoizedState = [e, t];
    return e;
  }
  function useMemo(e, t) {
    const n = as();
    t = t === undefined ? null : t;
    let n_memoizedState = n.memoizedState;
    if (t !== null && Xo(t, n_memoizedState[1])) {
      return n_memoizedState[0];
    }
    n_memoizedState = e();
    if (Wo) {
      Qe(true);
      try {
        e();
      } finally {
        Qe(false);
      }
    }
    n.memoizedState = [n_memoizedState, t];
    return n_memoizedState;
  }
  function Ys(e, t, n) {
    if (n === undefined || (Bo & 1073741824 && !(Y & 261930))) {
      return (e.memoizedState = t);
    }
    e.memoizedState = n;
    e = Md();
    U.lanes |= e;
    od |= e;
    return n;
  }
  function Xs(e, memoizedState, n, r) {
    if (Br(n, memoizedState)) {
      return n;
    }
    if (wo.current === null) {
      if (!(Bo & 106) || (Bo & 1073741824 && !(Y & 261930))) {
        Mc = true;
        return (e.memoizedState = n);
      }
      e = Md();
      U.lanes |= e;
      od |= e;
      return memoizedState;
    }
    e = Ys(e, n, r);
    if (!Br(e, memoizedState)) {
      Mc = true;
    }
    return e;
  }
  function Zs(e, t, n, r, i) {
    const r___DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE_p =
      r___DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.p;
    r___DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.p =
      r___DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE_p !== 0 &&
      r___DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE_p < 8
        ? r___DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE_p
        : 8;
    const n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE_T =
      n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T;
    const s = {};
    s.types =
      n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE_T ===
      null
        ? null
        : n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE_T.types;
    n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T = s;
    lc(e, false, t, n);
    try {
      const c = i();
      const l =
        n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.S;
      if (l !== null) {
        l(s, c);
      }
      if (typeof c === `object` && c && typeof c.then === `function`) {
        cc(e, t, Va(c, r), jd(e));
      } else {
        cc(e, t, r, jd(e));
      }
    } catch (reason) {
      cc(
        e,
        t,
        {
          then: function () {},
          status: `rejected`,
          reason,
        },
        jd(),
      );
    } finally {
      r___DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.p =
        r___DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE_p;
      if (
        n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE_T !==
          null &&
        s.types !== null
      ) {
        n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE_T.types =
          s.types;
      }
      n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T =
        n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE_T;
    }
  }
  function Qs() {}
  function $s(e, t, n, r) {
    if (e.tag !== 5) {
      throw Error(i(476));
    }
    Zs(
      e,
      ec(e).queue,
      t,
      ge,
      n === null
        ? Qs
        : () => {
            tc(e);
            return n(r);
          },
    );
  }
  function ec(e) {
    let e_memoizedState = e.memoizedState;
    if (e_memoizedState !== null) {
      return e_memoizedState;
    }
    e_memoizedState = {
      memoizedState: ge,
      baseState: ge,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: us,
        lastRenderedState: ge,
      },
      next: null,
    };
    const n = {};
    e_memoizedState.next = {
      memoizedState: n,
      baseState: n,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: us,
        lastRenderedState: n,
      },
      next: null,
    };
    e.memoizedState = e_memoizedState;
    e = e.alternate;
    if (e !== null) {
      e.memoizedState = e_memoizedState;
    }
    return e_memoizedState;
  }
  function tc(e) {
    let t = ec(e);
    if (t.next === null) {
      t = e.alternate.memoizedState;
    }
    cc(e, t.next.queue, {}, jd());
  }
  function useHostTransitionStatus() {
    return Ca(sh);
  }
  function useId() {
    return as().memoizedState;
  }
  function useCacheRefresh() {
    return as().memoizedState;
  }
  function ac(e) {
    for (let t = e.return; t !== null;) {
      switch (t.tag) {
        case 24:
        case 3:
          const n = jd();
          e = ho(n);
          const r = go(t, e, n);
          if (r !== null) {
            Pd(r, t, n);
            _o(r, t, n);
          }
          t = {
            cache: Aa(),
          };
          e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function oc(e, t, n) {
    const r = jd();
    n = {
      lane: r,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: false,
      eagerState: null,
      next: null,
    };
    if (uc(e)) {
      dc(t, n);
    } else {
      n = Ti(e, t, n, r);
      if (n !== null) {
        Pd(n, e, r);
        fc(n, t, r);
      }
    }
  }
  function sc(e, t, n) {
    cc(e, t, n, jd());
  }
  function cc(e, t, n, r) {
    const i = {
      lane: r,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: false,
      eagerState: null,
      next: null,
    };
    if (uc(e)) {
      dc(t, i);
    } else {
      let a = e.alternate;
      if (
        e.lanes === 0 &&
        (a === null || a.lanes === 0) &&
        ((a = t.lastRenderedReducer), a !== null)
      ) {
        try {
          const o = t.lastRenderedState;
          const s = a(o, n);
          i.hasEagerState = true;
          i.eagerState = s;
          if (Br(s, o)) {
            wi(e, t, i, 0);
            if (q === null) {
              Ci();
            }
            return false;
          }
        } catch {}
      }
      n = Ti(e, t, i, r);
      if (n !== null) {
        Pd(n, e, r);
        fc(n, t, r);
        return true;
      }
    }
    return false;
  }
  function lc(e, t, n, r) {
    r = {
      lane: 2,
      revertLane: Pf(),
      gesture: null,
      action: r,
      hasEagerState: false,
      eagerState: null,
      next: null,
    };
    if (uc(e)) {
      if (t) {
        throw Error(i(479));
      }
    } else {
      t = Ti(e, n, r, 2);
      if (t !== null) {
        Pd(t, e, 2);
      }
    }
  }
  function uc(e) {
    const e_alternate = e.alternate;
    return e === U || (e_alternate !== null && e_alternate === U);
  }
  function dc(e, t) {
    Ho = true;
    Uo = true;
    const e_pending = e.pending;
    if (e_pending === null) {
      t.next = t;
    } else {
      t.next = e_pending.next;
      e_pending.next = t;
    }
    e.pending = t;
  }
  function fc(e, t, n) {
    if (n & 4194048) {
      let r = t.lanes;
      r &= e.pendingLanes;
      n |= r;
      t.lanes = n;
      gt(e, n);
    }
  }
  var pc = {
    readContext: Ca,
    use,
    useCallback: Yo,
    useContext: Yo,
    useEffect: Yo,
    useImperativeHandle: Yo,
    useLayoutEffect: Yo,
    useInsertionEffect: Yo,
    useMemo: Yo,
    useReducer: Yo,
    useRef: Yo,
    useState: Yo,
    useDebugValue: Yo,
    useDeferredValue: Yo,
    useTransition: Yo,
    useSyncExternalStore: Yo,
    useId: Yo,
    useHostTransitionStatus: Yo,
    useFormState: Yo,
    useActionState: Yo,
    useOptimistic: Yo,
    useMemoCache: Yo,
    useCacheRefresh: Yo,
    useEffectEvent: Yo,
  };
  var mc = {
    readContext: Ca,
    use,
    useCallback: function (e, t) {
      is().memoizedState = [e, t === undefined ? null : t];
      return e;
    },
    useContext: Ca,
    useEffect: Rs,
    useImperativeHandle: function (e, t, n) {
      n = n == null ? null : n.concat([e]);
      Is(4194308, 4, Ws.bind(null, t, e), n);
    },
    useLayoutEffect: function (e, t) {
      return Is(4194308, 4, e, t);
    },
    useInsertionEffect: function (e, t) {
      Is(4, 2, e, t);
    },
    useMemo: function (e, t) {
      const n = is();
      t = t === undefined ? null : t;
      const r = e();
      if (Wo) {
        Qe(true);
        try {
          e();
        } finally {
          Qe(false);
        }
      }
      n.memoizedState = [r, t];
      return r;
    },
    useReducer: function (e, t, n) {
      const r = is();
      if (n !== undefined) {
        var i = n(t);
        if (Wo) {
          Qe(true);
          try {
            n(t);
          } finally {
            Qe(false);
          }
        }
      } else {
        i = t;
      }
      r.memoizedState = r.baseState = i;
      e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: i,
      };
      r.queue = e;
      e = e.dispatch = oc.bind(null, U, e);
      return [r.memoizedState, e];
    },
    useRef: function (current) {
      const t = is();
      current = {
        current,
      };
      return (t.memoizedState = current);
    },
    useState: function (e) {
      e = bs(e);
      const e_queue = e.queue;
      const n = sc.bind(null, U, e_queue);
      e_queue.dispatch = n;
      return [e.memoizedState, n];
    },
    useDebugValue,
    useDeferredValue: function (e, t) {
      return Ys(is(), e, t);
    },
    useTransition: function () {
      let e = bs(false);
      e = Zs.bind(null, U, e.queue, true, false);
      is().memoizedState = e;
      return [false, e];
    },
    useSyncExternalStore: function (e, t, n) {
      const r = U;
      const a = is();
      if (H) {
        if (n === undefined) {
          throw Error(i(407));
        }
        n = n();
      } else {
        n = t();
        if (q === null) {
          throw Error(i(349));
        }
        if (!(Y & 127)) {
          hs(r, t, n);
        }
      }
      a.memoizedState = n;
      const o = {
        value: n,
        getSnapshot: t,
      };
      a.queue = o;
      Rs(_s.bind(null, r, o, e), [e]);
      r.flags |= 2048;
      Ps(
        9,
        {
          destroy: undefined,
        },
        gs.bind(null, r, o, n, t),
        null,
      );
      return n;
    },
    useId: function () {
      const e = is();
      let q_identifierPrefix = q.identifierPrefix;
      if (H) {
        var n = overflow;
        const r = id_1;
        n = (r & ~(1 << (32 - $e(r) - 1))).toString(32) + n;
        q_identifierPrefix = `_${q_identifierPrefix}R_${n}`;
        n = Go++;
        if (n > 0) {
          q_identifierPrefix += `H${n.toString(32)}`;
        }
        q_identifierPrefix += `_`;
      } else {
        n = Jo++;
        q_identifierPrefix = `_${q_identifierPrefix}r_${n.toString(32)}_`;
      }
      return (e.memoizedState = q_identifierPrefix);
    },
    useHostTransitionStatus,
    useFormState: ks,
    useActionState: ks,
    useOptimistic: function (e) {
      let t = is();
      t.memoizedState = t.baseState = e;
      const n = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null,
      };
      t.queue = n;
      t = lc.bind(null, U, true, n);
      n.dispatch = t;
      return [e, t];
    },
    useMemoCache,
    useCacheRefresh: function () {
      return (is().memoizedState = ac.bind(null, U));
    },
    useEffectEvent: function (impl) {
      const t = is();
      const n = {
        impl,
      };
      t.memoizedState = n;
      return function () {
        if (K & 2) {
          throw Error(i(440));
        }
        return n.impl.apply(undefined, arguments);
      };
    },
  };
  var hc = {
    readContext: Ca,
    use,
    useCallback,
    useContext: Ca,
    useEffect: zs,
    useImperativeHandle,
    useInsertionEffect,
    useLayoutEffect,
    useMemo,
    useReducer: ds,
    useRef,
    useState: function () {
      return ds(us);
    },
    useDebugValue,
    useDeferredValue: function (e, t) {
      return Xs(as(), W.memoizedState, e, t);
    },
    useTransition: function () {
      const e = ds(us)[0];
      const memoizedState = as().memoizedState;
      return [typeof e === `boolean` ? e : ss(e), memoizedState];
    },
    useSyncExternalStore,
    useId,
    useHostTransitionStatus,
    useFormState: As,
    useActionState: As,
    useOptimistic: function (e, t) {
      return xs(as(), W, e, t);
    },
    useMemoCache,
    useCacheRefresh,
    useEffectEvent,
  };
  var gc = {
    readContext: Ca,
    use,
    useCallback,
    useContext: Ca,
    useEffect: zs,
    useImperativeHandle,
    useInsertionEffect,
    useLayoutEffect,
    useMemo,
    useReducer: ps,
    useRef,
    useState: function () {
      return ps(us);
    },
    useDebugValue,
    useDeferredValue: function (e, t) {
      const n = as();
      if (W === null) {
        return Ys(n, e, t);
      }
      return Xs(n, W.memoizedState, e, t);
    },
    useTransition: function () {
      const e = ps(us)[0];
      const memoizedState = as().memoizedState;
      return [typeof e === `boolean` ? e : ss(e), memoizedState];
    },
    useSyncExternalStore,
    useId,
    useHostTransitionStatus,
    useFormState: Ns,
    useActionState: Ns,
    useOptimistic: function (e, t) {
      const n = as();
      if (W === null) {
        n.baseState = e;
        return [e, n.queue.dispatch];
      }
      return xs(n, W, e, t);
    },
    useMemoCache,
    useCacheRefresh,
    useEffectEvent,
  };
  function _c(e, t, n, r) {
    t = e.memoizedState;
    n = n(r, t);
    n = n == null ? t : Object.assign({}, t, n);
    e.memoizedState = n;
    if (e.lanes === 0) {
      e.updateQueue.baseState = n;
    }
  }
  var vc = {
    enqueueSetState: function (e, t, n) {
      e = e._reactInternals;
      const r = jd();
      const i = ho(r);
      i.payload = t;
      if (n != null) {
        i.callback = n;
      }
      t = go(e, i, r);
      if (t !== null) {
        Pd(t, e, r);
        _o(t, e, r);
      }
    },
    enqueueReplaceState: function (e, t, n) {
      e = e._reactInternals;
      const r = jd();
      const i = ho(r);
      i.tag = 1;
      i.payload = t;
      if (n != null) {
        i.callback = n;
      }
      t = go(e, i, r);
      if (t !== null) {
        Pd(t, e, r);
        _o(t, e, r);
      }
    },
    enqueueForceUpdate: function (e, t) {
      e = e._reactInternals;
      const n = jd();
      const r = ho(n);
      r.tag = 2;
      if (t != null) {
        r.callback = t;
      }
      t = go(e, r, n);
      if (t !== null) {
        Pd(t, e, n);
        _o(t, e, n);
      }
    },
  };
  function yc(e, t, n, r, i, a, o) {
    e = e.stateNode;
    if (typeof e.shouldComponentUpdate === `function`) {
      return e.shouldComponentUpdate(r, a, o);
    }
    if (t.prototype && t.prototype.isPureReactComponent) {
      return !Vr(n, r) || !Vr(i, a);
    }
    return true;
  }
  function bc(e, t, n, r) {
    e = t.state;
    if (typeof t.componentWillReceiveProps === `function`) {
      t.componentWillReceiveProps(n, r);
    }
    if (typeof t.UNSAFE_componentWillReceiveProps === `function`) {
      t.UNSAFE_componentWillReceiveProps(n, r);
    }
    if (t.state !== e) {
      vc.enqueueReplaceState(t, t.state, null);
    }
  }
  function xc(e, t) {
    let n = t;
    if (`ref` in t) {
      n = {};
      for (const r in t) {
        if (r !== `ref`) {
          n[r] = t[r];
        }
      }
    }
    if ((e = e.defaultProps)) {
      if (n === t) {
        n = Object.assign({}, n);
      }
      for (const i in e) {
        if (n[i] === undefined) {
          n[i] = e[i];
        }
      }
    }
    return n;
  }
  function Sc(e) {
    yi(e);
  }
  function Cc(e) {
    console.error(e);
  }
  function wc(e) {
    yi(e);
  }
  function Tc(e, t) {
    try {
      e.onUncaughtError(t.value, {
        componentStack: t.stack,
      });
    } catch (error) {
      setTimeout(() => {
        throw error;
      });
    }
  }
  function Ec(e, t, n) {
    try {
      e.onCaughtError(n.value, {
        componentStack: n.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null,
      });
    } catch (error) {
      setTimeout(() => {
        throw error;
      });
    }
  }
  function Dc(stateNode, t, n) {
    n = ho(n);
    n.tag = 3;
    n.payload = {
      element: null,
    };
    n.callback = function () {
      Tc(stateNode, t);
    };
    return n;
  }
  function Oc(e) {
    e = ho(e);
    e.tag = 3;
    return e;
  }
  function kc(e, t, n, r) {
    const getDerivedStateFromError = n.type.getDerivedStateFromError;
    if (typeof getDerivedStateFromError === `function`) {
      const a = r.value;
      e.payload = function () {
        return getDerivedStateFromError(a);
      };
      e.callback = function () {
        Ec(t, n, r);
      };
    }
    const n_stateNode = n.stateNode;
    if (
      n_stateNode !== null &&
      typeof n_stateNode.componentDidCatch === `function`
    ) {
      e.callback = function () {
        Ec(t, n, r);
        if (typeof getDerivedStateFromError !== `function`) {
          if (vd === null) {
            vd = new Set([this]);
          } else {
            vd.add(this);
          }
        }
        const r_stack = r.stack;
        this.componentDidCatch(r.value, {
          componentStack: r_stack === null ? `` : r_stack,
        });
      };
    }
  }
  function Ac(e, t, n, cause, a) {
    n.flags |= 32768;
    if (
      typeof cause === `object` &&
      cause &&
      typeof cause.then === `function`
    ) {
      t = n.alternate;
      if (t !== null) {
        ba(t, n, a, true);
      }
      n = ko.current;
      if (n !== null) {
        switch (n.tag) {
          case 31:
          case 13:
          case 19:
            if (Ao === null) {
              Kd();
            } else if (n.alternate === null && ad === 0) {
              ad = 3;
            }
            n.flags &= -257;
            n.flags |= 65536;
            n.lanes = a;
            if (cause === Xa) {
              n.flags |= 16384;
            } else {
              t = n.updateQueue;
              if (t === null) {
                n.updateQueue = new Set([cause]);
              } else {
                t.add(cause);
              }
              mf(e, cause, a);
            }
            return false;
          case 22:
            n.flags |= 65536;
            if (cause === Xa) {
              n.flags |= 16384;
            } else {
              t = n.updateQueue;
              if (t === null) {
                t = {
                  transitions: null,
                  markerInstances: null,
                  retryQueue: new Set([cause]),
                };
                n.updateQueue = t;
              } else {
                n = t.retryQueue;
                if (n === null) {
                  t.retryQueue = new Set([cause]);
                } else {
                  n.add(cause);
                }
              }
              mf(e, cause, a);
            }
            return false;
        }
        throw Error(i(435, n.tag));
      }
      mf(e, cause, a);
      Kd();
      return false;
    }
    if (H) {
      t = ko.current;
      if (t === null) {
        if (cause !== aa) {
          t = Error(i(423), {
            cause,
          });
          fa(Vi(t, n));
        }
        e = e.current.alternate;
        e.flags |= 65536;
        a &= -a;
        e.lanes |= a;
        cause = Vi(cause, n);
        a = Dc(e.stateNode, cause, a);
        vo(e, a);
        if (ad !== 4) {
          ad = 2;
        }
      } else {
        if (!(t.flags & 65536)) {
          t.flags |= 256;
        }
        t.flags |= 65536;
        t.lanes = a;
        if (cause !== aa) {
          e = Error(i(422), {
            cause,
          });
          fa(Vi(e, n));
        }
      }
      return false;
    }
    let o = Error(i(520), {
      cause,
    });
    o = Vi(o, n);
    if (dd === null) {
      dd = [o];
    } else {
      dd.push(o);
    }
    if (ad !== 4) {
      ad = 2;
    }
    if (t === null) {
      return true;
    }
    cause = Vi(cause, n);
    n = t;
    do {
      switch (n.tag) {
        case 3:
          n.flags |= 65536;
          e = a & -a;
          n.lanes |= e;
          e = Dc(n.stateNode, cause, e);
          vo(n, e);
          return false;
        case 1:
          t = n.type;
          o = n.stateNode;
          if (
            !(n.flags & 128) &&
            (typeof t.getDerivedStateFromError === `function` ||
              (o !== null &&
                typeof o.componentDidCatch === `function` &&
                (vd === null || !vd.has(o))))
          ) {
            n.flags |= 65536;
            a &= -a;
            n.lanes |= a;
            a = Oc(a);
            kc(a, e, n, cause);
            vo(n, a);
            return false;
          }
          break;
        case 22:
          if (n.memoizedState !== null) {
            n.flags |= 65536;
            return false;
          }
      }
      n = n.return;
    } while (n !== null);
    return false;
  }
  var jc = Error(i(461));
  var Mc = false;
  function Nc(e, t, n, r) {
    t.child = e === null ? uo(t, null, n, r) : lo(t, e.child, n, r);
  }
  function Pc(e, t, n, r, i) {
    n = n.render;
    const t_ref = t.ref;
    if (`ref` in r) {
      var o = {};
      for (var s in r) {
        if (s !== `ref`) {
          o[s] = r[s];
        }
      }
    } else {
      o = r;
    }
    Sa(t);
    r = Zo(e, t, n, o, t_ref, i);
    s = ts();
    if (e !== null && !Mc) {
      ns(e, t, i);
      return cl(e, t, i);
    }
    if (H && s) {
      $i(t);
    }
    t.flags |= 1;
    Nc(e, t, r, i);
    return t.child;
  }
  function Fc(e, t, n, r, i) {
    if (e === null) {
      var a = n.type;
      if (
        typeof a === `function` &&
        !Mi(a) &&
        a.defaultProps === undefined &&
        n.compare === null
      ) {
        t.tag = 15;
        t.type = a;
        return Ic(e, t, a, r, i);
      }
      e = Fi(n.type, null, r, t, t.mode, i);
      e.ref = t.ref;
      e.return = t;
      return (t.child = e);
    }
    a = e.child;
    if (!ll(e, i)) {
      const o = a.memoizedProps;
      n = n.compare;
      n = n === null ? Vr : n;
      if (n(o, r) && e.ref === t.ref) {
        return cl(e, t, i);
      }
    }
    t.flags |= 1;
    e = Ni(a, r);
    e.ref = t.ref;
    e.return = t;
    return (t.child = e);
  }
  function Ic(e, t, n, r, i) {
    if (e !== null) {
      const a = e.memoizedProps;
      if (Vr(a, r) && e.ref === t.ref) {
        Mc = false;
        t.pendingProps = r = a;
        if (ll(e, i)) {
          if (e.flags & 131072) {
            Mc = true;
          }
        } else {
          t.lanes = e.lanes;
          return cl(e, t, i);
        }
      }
    }
    return Wc(e, t, n, r, i);
  }
  function Lc(e, t, n, r) {
    let r_children = r.children;
    let a = e === null ? null : e.memoizedState;
    if (e === null && t.stateNode === null) {
      t.stateNode = {
        _visibility: 1,
        _pendingMarkers: null,
        _retryCache: null,
        _transitions: null,
      };
    }
    if (r.mode === `hidden`) {
      if (t.flags & 128) {
        a = a === null ? n : a.baseLanes | n;
        if (e !== null) {
          r = t.child = e.child;
          for (r_children = 0; r !== null;) {
            r_children = r_children | r.lanes | r.childLanes;
            r = r.sibling;
          }
          r = r_children & ~a;
        } else {
          r = 0;
          t.child = null;
        }
        return zc(e, t, a, n, r);
      }
      if (n & 536870912) {
        t.memoizedState = {
          baseLanes: 0,
          cachePool: null,
        };
        if (e !== null) {
          Ga(t, a === null ? null : a.cachePool);
        }
        if (a === null) {
          Do();
        } else {
          Eo(t, a);
        }
        No(t);
      } else {
        r = t.lanes = 536870912;
        return zc(e, t, a === null ? n : a.baseLanes | n, n, r);
      }
    } else {
      if (a === null) {
        if (e !== null) {
          Ga(t, null);
        }
        Do();
        Po();
      } else {
        Ga(t, a.cachePool);
        Eo(t, a);
        Po();
        t.memoizedState = null;
      }
    }
    Nc(e, t, r_children, n);
    return t.child;
  }
  function Rc(e, t) {
    if (!((e !== null && e.tag === 22) || t.stateNode !== null)) {
      t.stateNode = {
        _visibility: 1,
        _pendingMarkers: null,
        _retryCache: null,
        _transitions: null,
      };
    }
    return t.sibling;
  }
  function zc(e, t, n, r, i) {
    let a = Wa();
    a =
      a === null
        ? null
        : {
            parent: ka._currentValue,
            pool: a,
          };
    t.memoizedState = {
      baseLanes: n,
      cachePool: a,
    };
    if (e !== null) {
      Ga(t, null);
    }
    Do();
    No(t);
    if (e !== null) {
      ba(e, t, r, true);
    }
    t.childLanes = i;
    return null;
  }
  function Bc(e, t) {
    t = $c(
      {
        mode: t.mode,
        children: t.children,
      },
      e.mode,
    );
    t.ref = e.ref;
    e.child = t;
    t.return = e;
    return t;
  }
  function Vc(e, t, n) {
    lo(t, e.child, null, n);
    e = Bc(t, t.pendingProps);
    e.flags |= 2;
    Fo(t);
    t.memoizedState = null;
    return e;
  }
  function Hc(e, t, n) {
    let t_pendingProps = t.pendingProps;
    let a = !!(t.flags & 128);
    t.flags &= -129;
    if (e === null) {
      if (H) {
        if (t_pendingProps.mode === `hidden`) {
          e = Bc(t, t_pendingProps);
          t.lanes = 536870912;
          e.memoizedState = {
            baseLanes: 0,
            cachePool: null,
          };
          return Rc(null, e);
        }
        Mo(t);
        if ((e = V)) {
          e = am(e, ia);
          e = e !== null && e.data === `&` ? e : null;
          if (e !== null) {
            t.memoizedState = {
              dehydrated: e,
              treeContext:
                Ji === null
                  ? null
                  : {
                      id: id_1,
                      overflow,
                    },
              retryLane: 536870912,
              hydrationErrors: null,
            };
            n = Ri(e);
            n.return = t;
            t.child = n;
            na = t;
            V = null;
          }
        } else {
          e = null;
        }
        if (e === null) {
          throw oa(t);
        }
        t.lanes = 536870912;
        return null;
      }
      return Bc(t, t_pendingProps);
    }
    const e_memoizedState = e.memoizedState;
    if (e_memoizedState !== null) {
      let s = e_memoizedState.dehydrated;
      Mo(t);
      if (a) {
        if (t.flags & 256) {
          t.flags &= -257;
          t = Vc(e, t, n);
        } else if (t.memoizedState !== null) {
          t.child = e.child;
          t.flags |= 128;
          t = null;
        } else {
          throw Error(i(558));
        }
      } else {
        if (!Mc) {
          ba(e, t, n, false);
        }
        a = (n & e.childLanes) !== 0;
        if (Mc || a) {
          if (wo.current === null) {
            t_pendingProps = q;
            if (
              t_pendingProps !== null &&
              ((s = _t(t_pendingProps, n)),
              s !== 0 && s !== e_memoizedState.retryLane)
            ) {
              e_memoizedState.retryLane = s;
              Ei(e, s);
              Pd(t_pendingProps, e, s);
              throw jc;
            }
            Kd();
          }
          t = Vc(e, t, n);
        } else {
          e = e_memoizedState.treeContext;
          V = lm(s.nextSibling);
          na = t;
          H = true;
          ra = null;
          ia = false;
          if (e !== null) {
            ta(t, e);
          }
          t = Bc(t, t_pendingProps);
          t.flags |= 134221824;
        }
      }
      return t;
    }
    e = Ni(e.child, {
      mode: t_pendingProps.mode,
      children: t_pendingProps.children,
    });
    e.ref = t.ref;
    t.child = e;
    e.return = t;
    return e;
  }
  function Uc(e, t) {
    const t_ref = t.ref;
    if (t_ref === null) {
      if (e !== null && e.ref !== null) {
        t.flags |= 4194816;
      }
    } else {
      if (typeof t_ref !== `function` && typeof t_ref !== `object`) {
        throw Error(i(284));
      }
      if (e === null || e.ref !== t_ref) {
        t.flags |= 4194816;
      }
    }
  }
  function Wc(e, t, n, r, i) {
    Sa(t);
    n = Zo(e, t, n, r, undefined, i);
    r = ts();
    if (e !== null && !Mc) {
      ns(e, t, i);
      return cl(e, t, i);
    }
    if (H && r) {
      $i(t);
    }
    t.flags |= 1;
    Nc(e, t, n, i);
    return t.child;
  }
  function Gc(e, t, n, r, i, a) {
    Sa(t);
    t.updateQueue = null;
    n = $o(t, r, n, i);
    Qo(e);
    r = ts();
    if (e !== null && !Mc) {
      ns(e, t, a);
      return cl(e, t, a);
    }
    if (H && r) {
      $i(t);
    }
    t.flags |= 1;
    Nc(e, t, n, a);
    return t.child;
  }
  function Kc(e, t, n, r, i) {
    Sa(t);
    if (t.stateNode === null) {
      var a = ki;
      var o = n.contextType;
      if (typeof o === `object` && o) {
        a = Ca(o);
      }
      a = new n(r, a);
      t.memoizedState = a.state ?? null;
      a.updater = vc;
      t.stateNode = a;
      a._reactInternals = t;
      a = t.stateNode;
      a.props = r;
      a.state = t.memoizedState;
      a.refs = {};
      po(t);
      o = n.contextType;
      a.context = typeof o === `object` && o ? Ca(o) : ki;
      a.state = t.memoizedState;
      o = n.getDerivedStateFromProps;
      if (typeof o === `function`) {
        _c(t, n, o, r);
        a.state = t.memoizedState;
      }
      if (
        !(
          typeof n.getDerivedStateFromProps === `function` ||
          typeof a.getSnapshotBeforeUpdate === `function` ||
          (typeof a.UNSAFE_componentWillMount !== `function` &&
            typeof a.componentWillMount !== `function`)
        )
      ) {
        o = a.state;
        if (typeof a.componentWillMount === `function`) {
          a.componentWillMount();
        }
        if (typeof a.UNSAFE_componentWillMount === `function`) {
          a.UNSAFE_componentWillMount();
        }
        if (o !== a.state) {
          vc.enqueueReplaceState(a, a.state, null);
        }
        xo(t, r, a, i);
        bo();
        a.state = t.memoizedState;
      }
      if (typeof a.componentDidMount === `function`) {
        t.flags |= 4194308;
      }
      r = true;
    } else if (e === null) {
      a = t.stateNode;
      var s = t.memoizedProps;
      var c = xc(n, s);
      a.props = c;
      var l = a.context;
      var u = n.contextType;
      o = ki;
      if (typeof u === `object` && u) {
        o = Ca(u);
      }
      var d = n.getDerivedStateFromProps;
      u =
        typeof d === `function` ||
        typeof a.getSnapshotBeforeUpdate === `function`;
      s = t.pendingProps !== s;
      if (
        !(
          u ||
          (typeof a.UNSAFE_componentWillReceiveProps !== `function` &&
            typeof a.componentWillReceiveProps !== `function`)
        )
      ) {
        if (s || l !== o) {
          bc(t, a, r, o);
        }
      }
      fo = false;
      var f = t.memoizedState;
      a.state = f;
      xo(t, r, a, i);
      bo();
      l = t.memoizedState;
      if (s || f !== l || fo) {
        if (typeof d === `function`) {
          _c(t, n, d, r);
          l = t.memoizedState;
        }
        if ((c = fo || yc(t, n, c, r, f, l, o))) {
          if (
            !(
              u ||
              (typeof a.UNSAFE_componentWillMount !== `function` &&
                typeof a.componentWillMount !== `function`)
            )
          ) {
            if (typeof a.componentWillMount === `function`) {
              a.componentWillMount();
            }
            if (typeof a.UNSAFE_componentWillMount === `function`) {
              a.UNSAFE_componentWillMount();
            }
          }
          if (typeof a.componentDidMount === `function`) {
            t.flags |= 4194308;
          }
        } else {
          if (typeof a.componentDidMount === `function`) {
            t.flags |= 4194308;
          }
          t.memoizedProps = r;
          t.memoizedState = l;
        }
        a.props = r;
        a.state = l;
        a.context = o;
        r = c;
      } else {
        if (typeof a.componentDidMount === `function`) {
          t.flags |= 4194308;
        }
        r = false;
      }
    } else {
      a = t.stateNode;
      mo(e, t);
      o = t.memoizedProps;
      u = xc(n, o);
      a.props = u;
      d = t.pendingProps;
      f = a.context;
      l = n.contextType;
      c = ki;
      if (typeof l === `object` && l) {
        c = Ca(l);
      }
      s = n.getDerivedStateFromProps;
      if (
        !(
          (l =
            typeof s === `function` ||
            typeof a.getSnapshotBeforeUpdate === `function`) ||
          (typeof a.UNSAFE_componentWillReceiveProps !== `function` &&
            typeof a.componentWillReceiveProps !== `function`)
        )
      ) {
        if (o !== d || f !== c) {
          bc(t, a, r, c);
        }
      }
      fo = false;
      f = t.memoizedState;
      a.state = f;
      xo(t, r, a, i);
      bo();
      let p = t.memoizedState;
      if (
        o !== d ||
        f !== p ||
        fo ||
        (e !== null && e.dependencies !== null && xa(e.dependencies))
      ) {
        if (typeof s === `function`) {
          _c(t, n, s, r);
          p = t.memoizedState;
        }
        if (
          (u =
            fo ||
            yc(t, n, u, r, f, p, c) ||
            (e !== null && e.dependencies !== null && xa(e.dependencies)))
        ) {
          if (
            !(
              l ||
              (typeof a.UNSAFE_componentWillUpdate !== `function` &&
                typeof a.componentWillUpdate !== `function`)
            )
          ) {
            if (typeof a.componentWillUpdate === `function`) {
              a.componentWillUpdate(r, p, c);
            }
            if (typeof a.UNSAFE_componentWillUpdate === `function`) {
              a.UNSAFE_componentWillUpdate(r, p, c);
            }
          }
          if (typeof a.componentDidUpdate === `function`) {
            t.flags |= 4;
          }
          if (typeof a.getSnapshotBeforeUpdate === `function`) {
            t.flags |= 1024;
          }
        } else {
          if (
            !(
              typeof a.componentDidUpdate !== `function` ||
              (o === e.memoizedProps && f === e.memoizedState)
            )
          ) {
            t.flags |= 4;
          }
          if (
            !(
              typeof a.getSnapshotBeforeUpdate !== `function` ||
              (o === e.memoizedProps && f === e.memoizedState)
            )
          ) {
            t.flags |= 1024;
          }
          t.memoizedProps = r;
          t.memoizedState = p;
        }
        a.props = r;
        a.state = p;
        a.context = c;
        r = u;
      } else {
        if (
          !(
            typeof a.componentDidUpdate !== `function` ||
            (o === e.memoizedProps && f === e.memoizedState)
          )
        ) {
          t.flags |= 4;
        }
        if (
          !(
            typeof a.getSnapshotBeforeUpdate !== `function` ||
            (o === e.memoizedProps && f === e.memoizedState)
          )
        ) {
          t.flags |= 1024;
        }
        r = false;
      }
    }
    a = r;
    Uc(e, t);
    r = !!(t.flags & 128);
    if (a || r) {
      a = t.stateNode;
      n =
        r && typeof n.getDerivedStateFromError !== `function`
          ? null
          : a.render();
      t.flags |= 1;
      if (e !== null && r) {
        t.child = lo(t, e.child, null, i);
        t.child = lo(t, null, n, i);
      } else {
        Nc(e, t, n, i);
      }
      t.memoizedState = a.state;
      e = t.child;
    } else {
      e = cl(e, t, i);
    }
    return e;
  }
  function qc(e, t, n, r) {
    ua();
    t.flags |= 256;
    Nc(e, t, n, r);
    return t.child;
  }
  var Jc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null,
  };
  function Yc(e) {
    return {
      baseLanes: e,
      cachePool: Ka(),
    };
  }
  function Xc(e, t, n) {
    e = e === null ? 0 : e.childLanes & ~n;
    if (t) {
      e |= ld;
    }
    return e;
  }
  function Zc(e, t, n) {
    let t_pendingProps = t.pendingProps;
    let i = false;
    let a = !!(t.flags & 128);
    let o;
    if (!(o = a)) {
      o = e !== null && e.memoizedState === null ? false : !!(Io.current & 2);
    }
    if (o) {
      i = true;
      t.flags &= -129;
    }
    o = !!(t.flags & 32);
    t.flags &= -33;
    if (e === null) {
      if (H) {
        if (i) {
          jo(t);
        } else {
          Po();
        }
        if ((e = V)) {
          e = am(e, ia);
          e = e !== null && e.data !== `&` ? e : null;
          if (e !== null) {
            t.memoizedState = {
              dehydrated: e,
              treeContext:
                Ji === null
                  ? null
                  : {
                      id: id_1,
                      overflow,
                    },
              retryLane: 536870912,
              hydrationErrors: null,
            };
            n = Ri(e);
            n.return = t;
            t.child = n;
            na = t;
            V = null;
          }
        } else {
          e = null;
        }
        if (e === null) {
          throw oa(t);
        }
        t.lanes = sm(e) ? 32 : 536870912;
        return null;
      }
      a = t_pendingProps.children;
      t_pendingProps = t_pendingProps.fallback;
      if (i) {
        Po();
        i = t.mode;
        a = $c(
          {
            mode: `hidden`,
            children: a,
          },
          i,
        );
        t_pendingProps = Ii(t_pendingProps, i, n, null);
        a.return = t;
        t_pendingProps.return = t;
        a.sibling = t_pendingProps;
        t.child = a;
        t_pendingProps = t.child;
        t_pendingProps.memoizedState = Yc(n);
        t_pendingProps.childLanes = Xc(e, o, n);
        t.memoizedState = Jc;
        return Rc(null, t_pendingProps);
      }
      jo(t);
      return Qc(t, a);
    }
    let e_memoizedState = e.memoizedState;
    if (e_memoizedState !== null) {
      var c = e_memoizedState.dehydrated;
      if (c !== null) {
        return tl(e, t, a, o, t_pendingProps, c, e_memoizedState, n);
      }
    }
    if (i) {
      Po();
      i = t_pendingProps.fallback;
      a = t.mode;
      e_memoizedState = e.child;
      c = e_memoizedState.sibling;
      t_pendingProps = Ni(e_memoizedState, {
        mode: `hidden`,
        children: t_pendingProps.children,
      });
      t_pendingProps.subtreeFlags = e_memoizedState.subtreeFlags & 1206910976;
      if (c === null) {
        i = Ii(i, a, n, null);
        i.flags |= 2;
      } else {
        i = Ni(c, i);
      }
      i.return = t;
      t_pendingProps.return = t;
      t_pendingProps.sibling = i;
      t.child = t_pendingProps;
      Rc(null, t_pendingProps);
      t_pendingProps = t.child;
      i = e.child.memoizedState;
      if (i === null) {
        i = Yc(n);
      } else {
        a = i.cachePool;
        if (a === null) {
          a = Ka();
        } else {
          e_memoizedState = ka._currentValue;
          a =
            a.parent === e_memoizedState
              ? a
              : {
                  parent: e_memoizedState,
                  pool: e_memoizedState,
                };
        }
        i = {
          baseLanes: i.baseLanes | n,
          cachePool: a,
        };
      }
      t_pendingProps.memoizedState = i;
      t_pendingProps.childLanes = Xc(e, o, n);
      t.memoizedState = Jc;
      return Rc(e.child, t_pendingProps);
    }
    jo(t);
    n = e.child;
    e = n.sibling;
    n = Ni(n, {
      mode: `visible`,
      children: t_pendingProps.children,
    });
    n.return = t;
    n.sibling = null;
    if (e !== null) {
      o = t.deletions;
      if (o === null) {
        t.deletions = [e];
        t.flags |= 16;
      } else {
        o.push(e);
      }
    }
    t.child = n;
    t.memoizedState = null;
    return n;
  }
  function Qc(e, children) {
    children = $c(
      {
        mode: `visible`,
        children,
      },
      e.mode,
    );
    children.return = e;
    return (e.child = children);
  }
  function $c(e, t) {
    e = ji(22, e, null, t);
    e.lanes = 0;
    return e;
  }
  function el(e, t, n) {
    lo(t, e.child, null, n);
    e = Qc(t, t.pendingProps.children);
    e.flags |= 2;
    t.memoizedState = null;
    return e;
  }
  function tl(e, t, n, r, a, o, s, c) {
    if (n) {
      if (t.flags & 256) {
        jo(t);
        t.flags &= -257;
        return el(e, t, c);
      }
      if (t.memoizedState === null) {
        Po();
        o = a.fallback;
        s = t.mode;
        a = $c(
          {
            mode: `visible`,
            children: a.children,
          },
          s,
        );
        o = Ii(o, s, c, null);
        o.flags |= 2;
        a.return = t;
        o.return = t;
        a.sibling = o;
        t.child = a;
        lo(t, e.child, null, c);
        a = t.child;
        a.memoizedState = Yc(c);
        a.childLanes = Xc(e, r, c);
        t.memoizedState = Jc;
        return Rc(null, a);
      }
      Po();
      t.child = e.child;
      t.flags |= 128;
      return null;
    }
    jo(t);
    if (sm(o)) {
      if ((r = o.nextSibling && o.nextSibling.dataset)) {
        var l = r.dgst;
      }
      r = l;
      if (r !== ``) {
        a = Error(i(419));
        a.stack = ``;
        a.digest = r;
        fa({
          value: a,
          source: null,
          stack: null,
        });
      }
      return el(e, t, c);
    }
    if (!Mc) {
      ba(e, t, c, false);
    }
    r = (c & e.childLanes) !== 0;
    if (Mc || r) {
      if (wo.current !== null) {
        return el(e, t, c);
      }
      r = q;
      if (r !== null && ((a = _t(r, c)), a !== 0 && a !== s.retryLane)) {
        s.retryLane = a;
        Ei(e, a);
        Pd(r, e, a);
        throw jc;
      }
      if (!om(o)) {
        Kd();
      }
      return el(e, t, c);
    }
    if (om(o)) {
      t.flags |= 192;
      t.child = e.child;
      return null;
    }
    e = s.treeContext;
    V = lm(o.nextSibling);
    na = t;
    H = true;
    ra = null;
    ia = false;
    if (e !== null) {
      ta(t, e);
    }
    t = Qc(t, a.children);
    t.flags |= 134221824;
    return t;
  }
  function nl(e, t, n) {
    e.lanes |= t;
    const e_alternate = e.alternate;
    if (e_alternate !== null) {
      e_alternate.lanes |= t;
    }
    va(e.return, t, n);
  }
  function rl(e) {
    let t = null;
    while (e !== null) {
      const n = e.alternate;
      if (n !== null && zo(n) === null) {
        t = e;
      }
      e = e.sibling;
    }
    return t;
  }
  function il(e, isBackwards, tail, last, tailMode, treeForkCount) {
    const e_memoizedState = e.memoizedState;
    if (e_memoizedState === null) {
      e.memoizedState = {
        isBackwards,
        rendering: null,
        renderingStartTime: 0,
        last,
        tail,
        tailMode,
        treeForkCount,
      };
    } else {
      e_memoizedState.isBackwards = isBackwards;
      e_memoizedState.rendering = null;
      e_memoizedState.renderingStartTime = 0;
      e_memoizedState.last = last;
      e_memoizedState.tail = tail;
      e_memoizedState.tailMode = tailMode;
      e_memoizedState.treeForkCount = treeForkCount;
    }
  }
  function al(e) {
    let e_child = e.child;
    for (e.child = null; e_child !== null;) {
      const n = e_child.sibling;
      e_child.sibling = e.child;
      e.child = e_child;
      e_child = n;
    }
  }
  function ol(e, t, n) {
    let t_pendingProps = t.pendingProps;
    let r_revealOrder = t_pendingProps.revealOrder;
    const r_tail = t_pendingProps.tail;
    t_pendingProps = t_pendingProps.children;
    let Io_current = Io.current;
    if (t.flags & 128) {
      Lo(t, Io_current);
      return null;
    }
    const s = !!(Io_current & 2);
    if (s) {
      Io_current = (Io_current & 1) | 2;
      t.flags |= 128;
    } else {
      Io_current &= 1;
    }
    Lo(t, Io_current);
    if (r_revealOrder === `backwards` && e !== null) {
      al(e);
      Nc(e, t, t_pendingProps, n);
      al(e);
    } else {
      Nc(e, t, t_pendingProps, n);
    }
    t_pendingProps = H ? Gi : 0;
    if (!s && e !== null && e.flags & 128) {
      e: for (e = t.child; e !== null;) {
        if (e.tag === 13) {
          if (e.memoizedState !== null) {
            nl(e, n, t);
          }
        } else if (e.tag === 19) {
          nl(e, n, t);
        } else if (e.child !== null) {
          e.child.return = e;
          e = e.child;
          continue;
        }
        if (e === t) {
          break;
        }
        while (e.sibling === null) {
          if (e.return === null || e.return === t) {
            break e;
          }
          e = e.return;
        }
        e.sibling.return = e.return;
        e = e.sibling;
      }
    }
    switch (r_revealOrder) {
      case `backwards`:
        n = rl(t.child);
        if (n === null) {
          r_revealOrder = t.child;
          t.child = null;
        } else {
          r_revealOrder = n.sibling;
          n.sibling = null;
          al(t);
        }
        il(t, true, r_revealOrder, null, r_tail, t_pendingProps);
        break;
      case `unstable_legacy-backwards`:
        n = null;
        r_revealOrder = t.child;
        for (t.child = null; r_revealOrder !== null;) {
          e = r_revealOrder.alternate;
          if (e !== null && zo(e) === null) {
            t.child = r_revealOrder;
            break;
          }
          e = r_revealOrder.sibling;
          r_revealOrder.sibling = n;
          n = r_revealOrder;
          r_revealOrder = e;
        }
        il(t, true, n, null, r_tail, t_pendingProps);
        break;
      case `together`:
        il(t, false, null, null, undefined, t_pendingProps);
        break;
      case `independent`:
        t.memoizedState = null;
        break;
      default:
        n = rl(t.child);
        if (n === null) {
          r_revealOrder = t.child;
          t.child = null;
        } else {
          r_revealOrder = n.sibling;
          n.sibling = null;
        }
        il(t, false, r_revealOrder, n, r_tail, t_pendingProps);
    }
    return t.child;
  }
  function sl(e, t, n) {
    const t_pendingProps = t.pendingProps;
    ga(t, t.type, t_pendingProps.value);
    Nc(e, t, t_pendingProps.children, n);
    return t.child;
  }
  function cl(e, t, n) {
    if (e !== null) {
      t.dependencies = e.dependencies;
    }
    od |= t.lanes;
    if ((n & t.childLanes) === 0) {
      if (e !== null) {
        ba(e, t, n, false);
        if ((n & t.childLanes) === 0) {
          return null;
        }
      } else {
        return null;
      }
    }
    if (e !== null && t.child !== e.child) {
      throw Error(i(153));
    }
    if (t.child !== null) {
      e = t.child;
      n = Ni(e, e.pendingProps);
      t.child = n;
      for (n.return = t; e.sibling !== null;) {
        e = e.sibling;
        n = n.sibling = Ni(e, e.pendingProps);
        n.return = t;
      }
      n.sibling = null;
    }
    return t.child;
  }
  function ll(e, t) {
    return (
      (e.lanes & t) !== 0 || ((e = e.dependencies), !!(e !== null && xa(e)))
    );
  }
  function ul(e, t, n) {
    switch (t.tag) {
      case 3:
        Te(t, t.stateNode.containerInfo);
        ga(t, ka, e.memoizedState.cache);
        ua();
        break;
      case 27:
      case 5:
        De(t);
        break;
      case 4:
        Te(t, t.stateNode.containerInfo);
        break;
      case 10:
        ga(t, t.type, t.memoizedProps.value);
        break;
      case 31:
        if (t.memoizedState !== null) {
          t.flags |= 128;
          Mo(t);
          return null;
        }
        break;
      case 13:
        var r = t.memoizedState;
        if (r !== null) {
          if (r.dehydrated !== null) {
            jo(t);
            t.flags |= 128;
            return null;
          }
          r = ba(e, t, n, false);
          var i = t.child.childLanes;
          if (r || (n & i) !== 0) {
            return Zc(e, t, n);
          }
          jo(t);
          e = cl(e, t, n);
          if (e === null) {
            return null;
          }
          return e.sibling;
        }
        jo(t);
        break;
      case 19:
        if (t.flags & 128) {
          return ol(e, t, n);
        }
        i = !!(e.flags & 128);
        r = (n & t.childLanes) !== 0;
        r ||= (ba(e, t, n, false), (n & t.childLanes) !== 0);
        if (i) {
          if (r) {
            return ol(e, t, n);
          }
          t.flags |= 128;
        }
        i = t.memoizedState;
        if (i !== null) {
          i.rendering = null;
          i.tail = null;
          i.lastEffect = null;
        }
        Lo(t, Io.current);
        if (r) {
          break;
        }
        return null;
      case 22:
        t.lanes = 0;
        return Lc(e, t, n, t.pendingProps);
      case 24:
        ga(t, ka, e.memoizedState.cache);
    }
    return cl(e, t, n);
  }
  function dl(e, t, n) {
    if (e !== null) {
      if (e.memoizedProps !== t.pendingProps) {
        Mc = true;
      } else {
        if (!ll(e, n) && !(t.flags & 128)) {
          Mc = false;
          return ul(e, t, n);
        }
        Mc = !!(e.flags & 131072);
      }
    } else {
      Mc = false;
      if (H && t.flags & 1048576) {
        Qi(t, Gi, t.index);
      }
    }
    t.lanes = 0;
    switch (t.tag) {
      case 16:
        e: {
          var r = t.pendingProps;
          e = $a(t.elementType);
          t.type = e;
          if (typeof e === `function`) {
            if (Mi(e)) {
              r = xc(e, r);
              t.tag = 1;
              t = Kc(null, t, e, r, n);
            } else {
              t.tag = 0;
              t = Wc(null, t, e, r, n);
            }
          } else {
            if (e != null) {
              var a = e.$$typeof;
              if (a === ae) {
                t.tag = 11;
                t = Pc(null, t, e, r, n);
                break e;
              }
              if (a === M) {
                t.tag = 14;
                t = Fc(null, t, e, r, n);
                break e;
              }
              if (a === ie) {
                t.tag = 10;
                t.type = e;
                t = sl(null, t, n);
                break e;
              }
            }
            t = P(e) || e;
            throw Error(i(306, t, ``));
          }
        }
        return t;
      case 0:
        return Wc(e, t, t.type, t.pendingProps, n);
      case 1:
        r = t.type;
        a = xc(r, t.pendingProps);
        return Kc(e, t, r, a, n);
      case 3:
        e: {
          Te(t, t.stateNode.containerInfo);
          if (e === null) {
            throw Error(i(387));
          }
          r = t.pendingProps;
          var o = t.memoizedState;
          a = o.element;
          mo(e, t);
          xo(t, r, null, n);
          var s = t.memoizedState;
          r = s.cache;
          ga(t, ka, r);
          if (r !== o.cache) {
            ya(t, [ka], n, true);
          }
          bo();
          r = s.element;
          if (o.isDehydrated) {
            o = {
              element: r,
              isDehydrated: false,
              cache: s.cache,
            };
            t.updateQueue.baseState = o;
            t.memoizedState = o;
            if (t.flags & 256) {
              t = qc(e, t, r, n);
              break e;
            }
            if (r !== a) {
              a = Vi(Error(i(424)), t);
              fa(a);
              t = qc(e, t, r, n);
              break e;
            }
            e = t.stateNode.containerInfo;
            e =
              e.nodeType === 9
                ? e.body
                : e.nodeName === `HTML`
                  ? e.ownerDocument.body
                  : e;
            V = lm(e.firstChild);
            na = t;
            H = true;
            ra = null;
            ia = true;
            n = uo(t, null, r, n);
            for (t.child = n; n;) {
              n.flags = (n.flags & -3) | 134221824;
              n = n.sibling;
            }
          } else {
            ua();
            if (r === a) {
              t = cl(e, t, n);
              break e;
            }
            Nc(e, t, r, n);
          }
          t = t.child;
        }
        return t;
      case 26:
        Uc(e, t);
        if (e === null) {
          if ((n = Nm(t.type, null, t.pendingProps, null))) {
            t.memoizedState = n;
          } else if (!H) {
            t.stateNode = fp(t.type, t.pendingProps, Ce.current, t);
          }
        } else {
          t.memoizedState = Nm(
            t.type,
            e.memoizedProps,
            t.pendingProps,
            e.memoizedState,
          );
        }
        return null;
      case 27:
        De(t);
        if (e === null && H) {
          r = t.stateNode = hm(t.type, t.pendingProps, Ce.current);
          na = t;
          ia = true;
          a = V;
          if (Sp(t.type)) {
            um = a;
            V = lm(r.firstChild);
          } else {
            V = a;
          }
        }
        Nc(e, t, t.pendingProps.children, n);
        Uc(e, t);
        if (e === null) {
          t.flags |= 4194304;
        }
        return t.child;
      case 5:
        if (e === null && H) {
          if ((a = r = V)) {
            r = rm(r, t.type, t.pendingProps, ia);
            if (r === null) {
              a = false;
            } else {
              t.stateNode = r;
              na = t;
              V = lm(r.firstChild);
              ia = false;
              a = true;
            }
          }
          if (!a) {
            oa(t);
          }
        }
        De(t);
        a = t.type;
        o = t.pendingProps;
        s = e === null ? null : e.memoizedProps;
        r = o.children;
        if (pp(a, o)) {
          r = null;
        } else if (s !== null && pp(a, s)) {
          t.flags |= 32;
        }
        if (t.memoizedState !== null) {
          a = Zo(e, t, useEs, null, null, n);
          sh._currentValue = a;
        }
        Uc(e, t);
        Nc(e, t, r, n);
        return t.child;
      case 6:
        if (e === null && H) {
          if ((e = n = V)) {
            n = im(n, t.pendingProps, ia);
            if (n === null) {
              e = false;
            } else {
              t.stateNode = n;
              na = t;
              V = null;
              e = true;
            }
          }
          if (!e) {
            oa(t);
          }
        }
        return null;
      case 13:
        return Zc(e, t, n);
      case 4:
        Te(t, t.stateNode.containerInfo);
        r = t.pendingProps;
        if (e === null) {
          t.child = lo(t, null, r, n);
        } else {
          Nc(e, t, r, n);
        }
        return t.child;
      case 11:
        return Pc(e, t, t.type, t.pendingProps, n);
      case 7:
        r = t.pendingProps;
        Uc(e, t);
        Nc(e, t, r, n);
        return t.child;
      case 8:
      case 12:
        Nc(e, t, t.pendingProps.children, n);
        return t.child;
      case 10:
        return sl(e, t, n);
      case 9:
        a = t.type._context;
        r = t.pendingProps.children;
        Sa(t);
        a = Ca(a);
        r = r(a);
        t.flags |= 1;
        Nc(e, t, r, n);
        return t.child;
      case 14:
        return Fc(e, t, t.type, t.pendingProps, n);
      case 15:
        return Ic(e, t, t.type, t.pendingProps, n);
      case 19:
        return ol(e, t, n);
      case 31:
        return Hc(e, t, n);
      case 22:
        return Lc(e, t, n, t.pendingProps);
      case 24:
        Sa(t);
        r = Ca(ka);
        if (e === null) {
          a = Wa();
          if (a === null) {
            a = q;
            o = Aa();
            a.pooledCache = o;
            o.refCount++;
            if (o !== null) {
              a.pooledCacheLanes |= n;
            }
            a = o;
          }
          t.memoizedState = {
            parent: r,
            cache: a,
          };
          po(t);
          ga(t, ka, a);
        } else {
          if ((e.lanes & n) !== 0) {
            mo(e, t);
            xo(t, null, null, n);
            bo();
          }
          a = e.memoizedState;
          o = t.memoizedState;
          if (a.parent === r) {
            r = o.cache;
            ga(t, ka, r);
            if (r !== a.cache) {
              ya(t, [ka], n, true);
            }
          } else {
            a = {
              parent: r,
              cache: r,
            };
            t.memoizedState = a;
            if (t.lanes === 0) {
              t.memoizedState = t.updateQueue.baseState = a;
            }
            ga(t, ka, r);
          }
        }
        Nc(e, t, t.pendingProps.children, n);
        return t.child;
      case 30:
        if (t.stateNode === null) {
          t.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null,
          };
        }
        r = t.pendingProps;
        if (r.name != null && r.name !== `auto`) {
          t.flags |= e === null ? 18882560 : 18874368;
        } else if (H) {
          $i(t);
        }
        if (e !== null && e.memoizedProps.name !== r.name) {
          t.flags |= 4194816;
        } else {
          Uc(e, t);
        }
        Nc(e, t, r.children, n);
        return t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(i(156, t.tag));
  }
  function fl(e) {
    e.flags |= 4;
  }
  function pl(e, t, n, r, i) {
    let a;
    if ((a = !!(e.mode & 32))) {
      a =
        n === null
          ? Jm(t, r)
          : Jm(t, r) && (r.src !== n.src || r.srcSet !== n.srcSet);
    }
    if (a) {
      e.flags |= 16777216;
      if ((i & 335544128) === i) {
        if (e.stateNode.complete) {
          e.flags |= 8192;
        } else if (Ud()) {
          e.flags |= 8192;
        } else {
          eo = Xa;
          throw Ja;
        }
      }
    } else {
      e.flags &= -16777217;
    }
  }
  function ml(e, t) {
    if (t.type !== `stylesheet` || t.state.loading & 4) {
      e.flags &= -16777217;
    } else {
      e.flags |= 16777216;
      if (!Ym(t)) {
        if (Ud()) {
          e.flags |= 8192;
        } else {
          eo = Xa;
          throw Ja;
        }
      }
    }
  }
  function hl(e, t) {
    if (t !== null) {
      e.flags |= 4;
    }
    if (e.flags & 16384) {
      t = e.tag === 22 ? 536870912 : dt();
      e.lanes |= t;
      ud |= t;
    }
  }
  function gl(e, t) {
    if (!H) {
      switch (e.tailMode) {
        case `visible`:
          break;
        case `collapsed`:
          let r = null;
          for (var n = e.tail; n !== null;) {
            if (n.alternate !== null) {
              r = n;
            }
            n = n.sibling;
          }
          if (r === null) {
            if (t || e.tail === null) {
              e.tail = null;
            } else {
              e.tail.sibling = null;
            }
          } else {
            r.sibling = null;
          }
          break;
        default:
          t = e.tail;
          for (n = null; t !== null;) {
            if (t.alternate !== null) {
              n = t;
            }
            t = t.sibling;
          }
          if (n === null) {
            e.tail = null;
          } else {
            n.sibling = null;
          }
      }
    }
  }
  function _l(e) {
    const t = e.alternate !== null && e.alternate.child === e.child;
    let n = 0;
    let r = 0;
    if (t) {
      for (var i = e.child; i !== null;) {
        n |= i.lanes | i.childLanes;
        r |= i.subtreeFlags & 1206910976;
        r |= i.flags & 1206910976;
        i.return = e;
        i = i.sibling;
      }
    } else {
      for (i = e.child; i !== null;) {
        n |= i.lanes | i.childLanes;
        r |= i.subtreeFlags;
        r |= i.flags;
        i.return = e;
        i = i.sibling;
      }
    }
    e.subtreeFlags |= r;
    e.childLanes = n;
    return t;
  }
  function VlComponent(e, t, n) {
    let t_pendingProps = t.pendingProps;
    ea(t);
    switch (t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
      case 1:
        _l(t);
        return null;
      case 3:
        n = t.stateNode;
        t_pendingProps = null;
        if (e !== null) {
          t_pendingProps = e.memoizedState.cache;
        }
        if (t.memoizedState.cache !== t_pendingProps) {
          t.flags |= 2048;
        }
        _a(ka);
        Ee();
        if (n.pendingContext) {
          n.context = n.pendingContext;
          n.pendingContext = null;
        }
        if (e === null || e.child === null) {
          if (la(t)) {
            fl(t);
          } else if (
            !(e === null || (e.memoizedState.isDehydrated && !(t.flags & 256)))
          ) {
            t.flags |= 1024;
            da();
          }
        }
        _l(t);
        return null;
      case 26:
        var a = t.type;
        var o = t.memoizedState;
        if (e === null) {
          fl(t);
          if (o === null) {
            _l(t);
            pl(t, a, null, t_pendingProps, n);
          } else {
            _l(t);
            ml(t, o);
          }
        } else if (o) {
          if (o === e.memoizedState) {
            _l(t);
            t.flags &= -16777217;
          } else {
            fl(t);
            _l(t);
            ml(t, o);
          }
        } else {
          e = e.memoizedProps;
          if (e !== t_pendingProps) {
            fl(t);
          }
          _l(t);
          pl(t, a, e, t_pendingProps, n);
        }
        return null;
      case 27:
        Oe(t);
        n = Ce.current;
        a = t.type;
        if (e !== null && t.stateNode != null) {
          if (e.memoizedProps !== t_pendingProps) {
            fl(t);
          }
        } else {
          if (!t_pendingProps) {
            if (t.stateNode === null) {
              throw Error(i(166));
            }
            _l(t);
            t.subtreeFlags &= -33554433;
            return null;
          }
          e = xe.current;
          if (la(t)) {
            sa(t, e);
          } else {
            e = hm(a, t_pendingProps, n);
            t.stateNode = e;
            fl(t);
          }
        }
        _l(t);
        t.subtreeFlags &= -33554433;
        return null;
      case 5:
        Oe(t);
        a = t.type;
        if (e !== null && t.stateNode != null) {
          if (e.memoizedProps !== t_pendingProps) {
            fl(t);
          }
        } else {
          if (!t_pendingProps) {
            if (t.stateNode === null) {
              throw Error(i(166));
            }
            _l(t);
            t.subtreeFlags &= -33554433;
            return null;
          }
          o = xe.current;
          if (la(t)) {
            sa(t, o);
          } else {
            let s = lp(Ce.current);
            switch (o) {
              case 1:
                o = s.createElementNS(`http://www.w3.org/2000/svg`, a);
                break;
              case 2:
                o = s.createElementNS(`http://www.w3.org/1998/Math/MathML`, a);
                break;
              default:
                switch (a) {
                  case `svg`:
                    o = s.createElementNS(`http://www.w3.org/2000/svg`, a);
                    break;
                  case `math`:
                    o = s.createElementNS(
                      `http://www.w3.org/1998/Math/MathML`,
                      a,
                    );
                    break;
                  case `script`:
                    o = s.createElement(`div`);
                    o.innerHTML = `<script><\/script>`;
                    o = o.removeChild(o.firstChild);
                    break;
                  case `select`:
                    o =
                      typeof t_pendingProps.is === `string`
                        ? s.createElement(`select`, { is: t_pendingProps.is })
                        : s.createElement(`select`);
                    if (t_pendingProps.multiple) {
                      o.multiple = true;
                    } else if (t_pendingProps.size) {
                      o.size = t_pendingProps.size;
                    }
                    break;
                  default:
                    o =
                      typeof t_pendingProps.is === `string`
                        ? s.createElement(a, {
                            is: t_pendingProps.is,
                          })
                        : s.createElement(a);
                }
            }
            o[Ct] = t;
            o[wt] = t_pendingProps;
            e: for (s = t.child; s !== null;) {
              if (s.tag === 5 || s.tag === 6) {
                o.appendChild(s.stateNode);
              } else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
                s.child.return = s;
                s = s.child;
                continue;
              }
              if (s === t) {
                break;
              }
              while (s.sibling === null) {
                if (s.return === null || s.return === t) {
                  break e;
                }
                s = s.return;
              }
              s.sibling.return = s.return;
              s = s.sibling;
            }
            t.stateNode = o;
            np(o, a, t_pendingProps);
            switch (a) {
              case `button`:
              case `input`:
              case `select`:
              case `textarea`:
                t_pendingProps = !!t_pendingProps.autoFocus;
                break;
              case `img`:
                t_pendingProps = true;
                break;
              default:
                t_pendingProps = false;
            }
            if (t_pendingProps) {
              fl(t);
            }
          }
        }
        _l(t);
        t.subtreeFlags &= -33554433;
        pl(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n);
        return null;
      case 6:
        if (e && t.stateNode != null) {
          if (e.memoizedProps !== t_pendingProps) {
            fl(t);
          }
        } else {
          if (typeof t_pendingProps !== `string` && t.stateNode === null) {
            throw Error(i(166));
          }
          e = Ce.current;
          if (la(t)) {
            e = t.stateNode;
            n = t.memoizedProps;
            t_pendingProps = null;
            a = na;
            if (a !== null) {
              switch (a.tag) {
                case 27:
                case 5:
                  t_pendingProps = a.memoizedProps;
              }
            }
            e[Ct] = t;
            e = !!(
              e.nodeValue === n ||
              (t_pendingProps !== null &&
                t_pendingProps.suppressHydrationWarning === true) ||
              ep(e.nodeValue, n)
            );
            if (!e) {
              oa(t, true);
            }
          } else {
            e = lp(e).createTextNode(t_pendingProps);
            e[Ct] = t;
            t.stateNode = e;
          }
        }
        _l(t);
        return null;
      case 31:
        n = t.memoizedState;
        if (e === null || e.memoizedState !== null) {
          t_pendingProps = la(t);
          if (n !== null) {
            if (e === null) {
              if (!t_pendingProps) {
                throw Error(i(318));
              }
              e = t.memoizedState;
              e = e === null ? null : e.dehydrated;
              if (!e) {
                throw Error(i(557));
              }
              e[Ct] = t;
            } else {
              ua();
              if (!(t.flags & 128)) {
                t.memoizedState = null;
              }
              t.flags |= 4;
            }
            _l(t);
            e = false;
          } else {
            n = da();
            if (e !== null && e.memoizedState !== null) {
              e.memoizedState.hydrationErrors = n;
            }
            e = true;
          }
          if (!e) {
            if (t.flags & 256) {
              Fo(t);
              return t;
            }
            Fo(t);
            return null;
          }
          if (t.flags & 128) {
            throw Error(i(558));
          }
        }
        _l(t);
        return null;
      case 13:
        t_pendingProps = t.memoizedState;
        if (
          e === null ||
          (e.memoizedState !== null && e.memoizedState.dehydrated !== null)
        ) {
          a = la(t);
          if (t_pendingProps !== null && t_pendingProps.dehydrated !== null) {
            if (e === null) {
              if (!a) {
                throw Error(i(318));
              }
              a = t.memoizedState;
              a = a === null ? null : a.dehydrated;
              if (!a) {
                throw Error(i(317));
              }
              a[Ct] = t;
            } else {
              ua();
              if (!(t.flags & 128)) {
                t.memoizedState = null;
              }
              t.flags |= 4;
            }
            _l(t);
            a = false;
          } else {
            a = da();
            if (e !== null && e.memoizedState !== null) {
              e.memoizedState.hydrationErrors = a;
            }
            a = true;
          }
          if (!a) {
            if (t.flags & 256) {
              Fo(t);
              return t;
            }
            Fo(t);
            return null;
          }
        }
        Fo(t);
        if (t.flags & 128) {
          t.lanes = n;
          return t;
        }
        n = t_pendingProps !== null;
        e = e !== null && e.memoizedState !== null;
        if (n) {
          t_pendingProps = t.child;
          a = null;
          if (
            t_pendingProps.alternate !== null &&
            t_pendingProps.alternate.memoizedState !== null &&
            t_pendingProps.alternate.memoizedState.cachePool !== null
          ) {
            a = t_pendingProps.alternate.memoizedState.cachePool.pool;
          }
          o = null;
          if (
            t_pendingProps.memoizedState !== null &&
            t_pendingProps.memoizedState.cachePool !== null
          ) {
            o = t_pendingProps.memoizedState.cachePool.pool;
          }
          if (o !== a) {
            t_pendingProps.flags |= 2048;
          }
        }
        if (n !== e && n) {
          t.child.flags |= 8192;
        }
        hl(t, t.updateQueue);
        _l(t);
        return null;
      case 4:
        Ee();
        if (e === null) {
          Wf(t.stateNode.containerInfo);
        }
        t.flags |= 67108864;
        _l(t);
        return null;
      case 10:
        _a(t.type);
        _l(t);
        return null;
      case 19:
        Ro(t);
        t_pendingProps = t.memoizedState;
        if (t_pendingProps === null) {
          _l(t);
          return null;
        }
        a = !!(t.flags & 128);
        o = t_pendingProps.rendering;
        if (o === null) {
          if (a) {
            gl(t_pendingProps, false);
          } else {
            if (ad !== 0 || (e !== null && e.flags & 128)) {
              for (e = t.child; e !== null;) {
                o = zo(e);
                if (o !== null) {
                  t.flags |= 128;
                  gl(t_pendingProps, false);
                  e = o.updateQueue;
                  t.updateQueue = e;
                  hl(t, e);
                  t.subtreeFlags = 0;
                  e = n;
                  for (n = t.child; n !== null;) {
                    Pi(n, e);
                    n = n.sibling;
                  }
                  Lo(t, (Io.current & 1) | 2);
                  if (H) {
                    Zi(t, t_pendingProps.treeForkCount);
                  }
                  return t.child;
                }
                e = e.sibling;
              }
            }
            if (t_pendingProps.tail !== null && unstable_now() > gd) {
              t.flags |= 128;
              a = true;
              gl(t_pendingProps, false);
              t.lanes = 4194304;
            }
          }
        } else {
          if (!a) {
            e = zo(o);
            if (e !== null) {
              t.flags |= 128;
              a = true;
              e = e.updateQueue;
              t.updateQueue = e;
              hl(t, e);
              gl(t_pendingProps, true);
              if (
                t_pendingProps.tail === null &&
                t_pendingProps.tailMode !== `collapsed` &&
                t_pendingProps.tailMode !== `visible` &&
                !o.alternate &&
                !H
              ) {
                _l(t);
                return null;
              }
            } else {
              if (
                2 * unstable_now() - t_pendingProps.renderingStartTime > gd &&
                n !== 536870912
              ) {
                t.flags |= 128;
                a = true;
                gl(t_pendingProps, false);
                t.lanes = 4194304;
              }
            }
          }
          if (t_pendingProps.isBackwards) {
            o.sibling = t.child;
            t.child = o;
          } else {
            e = t_pendingProps.last;
            if (e === null) {
              t.child = o;
            } else {
              e.sibling = o;
            }
            t_pendingProps.last = o;
          }
        }
        if (t_pendingProps.tail !== null) {
          e = t_pendingProps.tail;
          e: {
            for (n = e; n !== null;) {
              if (n.alternate !== null) {
                n = false;
                break e;
              }
              n = n.sibling;
            }
            n = true;
          }
          t_pendingProps.rendering = e;
          t_pendingProps.tail = e.sibling;
          t_pendingProps.renderingStartTime = unstable_now();
          e.sibling = null;
          o = Io.current;
          o = a ? (o & 1) | 2 : o & 1;
          if (
            t_pendingProps.tailMode === `visible` ||
            t_pendingProps.tailMode === `collapsed` ||
            !n ||
            H
          ) {
            Lo(t, o);
          } else {
            n = o;
            L(ko, t);
            L(Io, n);
            if (Ao === null) {
              Ao = t;
            }
          }
          if (H) {
            Zi(t, t_pendingProps.treeForkCount);
          }
          return e;
        }
        _l(t);
        return null;
      case 22:
      case 23:
        Fo(t);
        Oo();
        t_pendingProps = t.memoizedState !== null;
        if (e === null) {
          if (t_pendingProps) {
            t.flags |= 8192;
          }
        } else if ((e.memoizedState !== null) !== t_pendingProps) {
          t.flags |= 8192;
        }
        if (t_pendingProps) {
          if (n & 536870912 && !(t.flags & 128)) {
            _l(t);
            if (t.subtreeFlags & 6) {
              t.flags |= 8192;
            }
          }
        } else {
          _l(t);
        }
        n = t.updateQueue;
        if (n !== null) {
          hl(t, n.retryQueue);
        }
        n = null;
        if (
          e !== null &&
          e.memoizedState !== null &&
          e.memoizedState.cachePool !== null
        ) {
          n = e.memoizedState.cachePool.pool;
        }
        t_pendingProps = null;
        if (t.memoizedState !== null && t.memoizedState.cachePool !== null) {
          t_pendingProps = t.memoizedState.cachePool.pool;
        }
        if (t_pendingProps !== n) {
          t.flags |= 2048;
        }
        if (e !== null) {
          be(Ua);
        }
        return null;
      case 24:
        n = null;
        if (e !== null) {
          n = e.memoizedState.cache;
        }
        if (t.memoizedState.cache !== n) {
          t.flags |= 2048;
        }
        _a(ka);
        _l(t);
        return null;
      case 25:
        return null;
      case 30:
        t.flags |= 33554432;
        _l(t);
        return null;
    }
    throw Error(i(156, t.tag));
  }
  function yl(e, t) {
    ea(t);
    switch (t.tag) {
      case 1:
        e = t.flags;
        if (e & 65536) {
          t.flags = (e & -65537) | 128;
          return t;
        }
        return null;
      case 3:
        _a(ka);
        Ee();
        e = t.flags;
        if (e & 65536 && !(e & 128)) {
          t.flags = (e & -65537) | 128;
          return t;
        }
        return null;
      case 26:
      case 27:
      case 5:
        Oe(t);
        return null;
      case 31:
        if (t.memoizedState !== null) {
          Fo(t);
          if (t.alternate === null) {
            throw Error(i(340));
          }
          ua();
        }
        e = t.flags;
        if (e & 65536) {
          t.flags = (e & -65537) | 128;
          return t;
        }
        return null;
      case 13:
        Fo(t);
        e = t.memoizedState;
        if (e !== null && e.dehydrated !== null) {
          if (t.alternate === null) {
            throw Error(i(340));
          }
          ua();
        }
        e = t.flags;
        if (e & 65536) {
          t.flags = (e & -65537) | 128;
          return t;
        }
        return null;
      case 19:
        Ro(t);
        e = t.flags;
        if (e & 65536) {
          t.flags = (e & -65537) | 128;
          e = t.memoizedState;
          if (e !== null) {
            e.rendering = null;
            e.tail = null;
          }
          t.flags |= 4;
          return t;
        }
        return null;
      case 4:
        Ee();
        return null;
      case 10:
        _a(t.type);
        return null;
      case 22:
      case 23:
        Fo(t);
        Oo();
        if (e !== null) {
          be(Ua);
        }
        e = t.flags;
        if (e & 65536) {
          t.flags = (e & -65537) | 128;
          return t;
        }
        return null;
      case 24:
        _a(ka);
        return null;
      default:
        return null;
    }
  }
  function bl(e, t) {
    ea(t);
    switch (t.tag) {
      case 3:
        _a(ka);
        Ee();
        break;
      case 26:
      case 27:
      case 5:
        Oe(t);
        break;
      case 4:
        Ee();
        break;
      case 31:
        if (t.memoizedState !== null) {
          Fo(t);
        }
        break;
      case 13:
        Fo(t);
        break;
      case 19:
        Ro(t);
        break;
      case 10:
        _a(t.type);
        break;
      case 22:
      case 23:
        Fo(t);
        Oo();
        if (e !== null) {
          be(Ua);
        }
        break;
      case 24:
        _a(ka);
    }
  }
  function xl(e, t) {
    try {
      let n = t.updateQueue;
      let r = n === null ? null : n.lastEffect;
      if (r !== null) {
        const i = r.next;
        n = i;
        do {
          if ((n.tag & e) === e) {
            r = undefined;
            const { create, inst } = n;
            r = create();
            inst.destroy = r;
          }
          n = n.next;
        } while (n !== i);
      }
    } catch (error) {
      Z(t, t.return, error);
    }
  }
  function Sl(e, t, n) {
    try {
      let r = t.updateQueue;
      let i = r === null ? null : r.lastEffect;
      if (i !== null) {
        const a = i.next;
        r = a;
        do {
          if ((r.tag & e) === e) {
            const o = r.inst;
            const s = o.destroy;
            if (s !== undefined) {
              o.destroy = undefined;
              i = t;
              const c = n;
              const l = s;
              try {
                l();
              } catch (error) {
                Z(i, c, error);
              }
            }
          }
          r = r.next;
        } while (r !== a);
      }
    } catch (error) {
      Z(t, t.return, error);
    }
  }
  function Cl(e) {
    const e_updateQueue = e.updateQueue;
    if (e_updateQueue !== null) {
      const n = e.stateNode;
      try {
        Co(e_updateQueue, n);
      } catch (error) {
        Z(e, e.return, error);
      }
    }
  }
  function wl(e, t, n) {
    n.props = xc(e.type, e.memoizedProps);
    n.state = e.memoizedState;
    try {
      n.componentWillUnmount();
    } catch (error) {
      Z(e, t, error);
    }
  }
  function Tl(e, t) {
    try {
      const n = e.ref;
      if (n !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var r = e.stateNode;
            break;
          case 30:
            const i = e.stateNode;
            const a = gi(e.memoizedProps, i);
            if (i.ref === null || i.ref.name !== a) {
              i.ref = Pp(a);
            }
            r = i.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              const o = new Fp(e);
              h(e.child, false, Qp, o, undefined, undefined);
              e.stateNode = o;
            }
            r = e.stateNode;
            break;
          default:
            r = e.stateNode;
        }
        if (typeof n === `function`) {
          e.refCleanup = n(r);
        } else {
          n.current = r;
        }
      }
    } catch (error) {
      Z(e, t, error);
    }
  }
  function El(e, t) {
    const { ref, refCleanup } = e;
    if (ref !== null) {
      if (typeof refCleanup === `function`) {
        try {
          refCleanup();
        } catch (error) {
          Z(e, t, error);
        } finally {
          e.refCleanup = null;
          e = e.alternate;
          if (e != null) {
            e.refCleanup = null;
          }
        }
      } else if (typeof ref === `function`) {
        try {
          ref(null);
        } catch (error) {
          Z(e, t, error);
        }
      } else {
        ref.current = null;
      }
    }
  }
  function Dl(e, t) {
    if (
      (e.tag === 5 || e.tag === 27 || e.tag === 6) &&
      e.alternate === null &&
      t !== null
    ) {
      for (let n = 0; n < t.length; n++) {
        em(e.stateNode, t[n]);
      }
    }
  }
  function Ol(e) {
    for (
      let t = e.return;
      t !== null && (jl(t) && em(e.stateNode, t.stateNode), !Al(t));
    ) {
      t = t.return;
    }
  }
  function kl(e) {
    for (
      let t = e.return;
      t !== null && (jl(t) && tm(e.stateNode, t.stateNode), !Al(t));
    ) {
      t = t.return;
    }
  }
  function Al(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function jl(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function Ml(e) {
    const { type, memoizedProps, stateNode } = e;
    try {
      switch (type) {
        case `button`:
        case `input`:
        case `select`:
        case `textarea`:
          if (memoizedProps.autoFocus) {
            stateNode.focus();
          }
          break;
        case `img`:
          if (memoizedProps.src) {
            stateNode.src = memoizedProps.src;
          } else if (memoizedProps.srcSet) {
            stateNode.srcset = memoizedProps.srcSet;
          }
      }
    } catch (error) {
      Z(e, e.return, error);
    }
  }
  function Nl(e, t, n) {
    try {
      const r = e.stateNode;
      ip(r, e.type, n, t);
      r[wt] = t;
    } catch (error) {
      Z(e, e.return, error);
    }
  }
  function Pl(e) {
    return (
      e.tag === 5 ||
      e.tag === 3 ||
      e.tag === 26 ||
      (e.tag === 27 && Sp(e.type)) ||
      e.tag === 4
    );
  }
  function Fl(e) {
    e: while (true) {
      while (e.sibling === null) {
        if (e.return === null || Pl(e.return)) {
          return null;
        }
        e = e.return;
      }
      e.sibling.return = e.return;
      for (e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
        if (
          (e.tag === 27 && Sp(e.type)) ||
          e.flags & 2 ||
          e.child === null ||
          e.tag === 4
        ) {
          continue e;
        }
        e.child.return = e;
        e = e.child;
      }
      if (!(e.flags & 2)) {
        return e.stateNode;
      }
    }
  }
  function Il(e, t, n, r) {
    let e_tag = e.tag;
    if (e_tag === 5 || e_tag === 6) {
      e_tag = e.stateNode;
      if (t) {
        (n.nodeType === 9
          ? n.body
          : n.nodeName === `HTML`
            ? n.ownerDocument.body
            : n
        ).insertBefore(e_tag, t);
      } else {
        t =
          n.nodeType === 9
            ? n.body
            : n.nodeName === `HTML`
              ? n.ownerDocument.body
              : n;
        t.appendChild(e_tag);
        n = n._reactRootContainer;
        if (!(n != null || t.onclick !== null)) {
          t.onclick = unsuspend;
        }
      }
      Dl(e, r);
      z = true;
    } else if (
      e_tag !== 4 &&
      (e_tag === 27 &&
        (Dl(e, r), (r = null), Sp(e.type) && ((n = e.stateNode), (t = null))),
      (e = e.child),
      e !== null)
    ) {
      Il(e, t, n, r);
      for (e = e.sibling; e !== null;) {
        Il(e, t, n, r);
        e = e.sibling;
      }
    }
  }
  function Ll(e, t, n, r) {
    let e_tag = e.tag;
    if (e_tag === 5 || e_tag === 6) {
      e_tag = e.stateNode;
      if (t) {
        n.insertBefore(e_tag, t);
      } else {
        n.appendChild(e_tag);
      }
      Dl(e, r);
      z = true;
    } else if (
      e_tag !== 4 &&
      (e_tag === 27 && (Dl(e, r), (r = null), Sp(e.type) && (n = e.stateNode)),
      (e = e.child),
      e !== null)
    ) {
      Ll(e, t, n, r);
      for (e = e.sibling; e !== null;) {
        Ll(e, t, n, r);
        e = e.sibling;
      }
    }
  }
  function Rl(e) {
    const { stateNode, memoizedProps } = e;
    try {
      const r = e.type;
      for (const i = stateNode.attributes; i.length;) {
        stateNode.removeAttributeNode(i[0]);
      }
      np(stateNode, r, memoizedProps);
      stateNode[Ct] = e;
      stateNode[wt] = memoizedProps;
    } catch (error) {
      Z(e, e.return, error);
    }
  }
  var zl = false;
  var Bl = null;
  function Vl(focusedElem) {
    if (focusedElem.tag === 30 || focusedElem.subtreeFlags & 33554432) {
      zl = true;
    }
  }
  var Hl = null;
  function Ul() {
    const e = Hl;
    Hl = null;
    return e;
  }
  var Wl = 0;
  function Gl(e, t, n, r, i) {
    Wl = 0;
    return Kl(e.child, t, n, r, i);
  }
  function Kl(e, t, n, r, i) {
    let a = false;
    while (e !== null) {
      if (e.tag === 5) {
        const o = e.stateNode;
        if (r !== null) {
          const s = Op(o);
          r.push(s);
          if (s.view) {
            a = true;
          }
        } else {
          if (!a) {
            if (Op(o).view) {
              a = true;
            }
          }
        }
        zl = true;
        Tp(o, Wl === 0 ? t : `${t}_${Wl}`, n);
        Wl++;
      } else {
        if (
          !((e.tag === 22 && e.memoizedState !== null) || (e.tag === 30 && i))
        ) {
          if (Kl(e.child, t, n, r, i)) {
            a = true;
          }
        }
      }
      e = e.sibling;
    }
    return a;
  }
  function ql(e, t) {
    while (e !== null) {
      if (e.tag === 5) {
        Ep(e.stateNode, e.memoizedProps);
      } else if (
        !((e.tag === 22 && e.memoizedState !== null) || (e.tag === 30 && t))
      ) {
        ql(e.child, t);
      }
      e = e.sibling;
    }
  }
  function Jl(e) {
    if (e.subtreeFlags & 18874368) {
      for (e = e.child; e !== null;) {
        if (
          (e.tag !== 22 || e.memoizedState === null) &&
          (Jl(e), e.tag === 30 && e.flags & 18874368 && e.stateNode.paired)
        ) {
          let t = e.memoizedProps;
          if (t.name == null || t.name === `auto`) {
            throw Error(i(544));
          }
          const n = t.name;
          t = vi(t.default, t.share);
          if (t !== `none`) {
            if (!Gl(e, n, t, null, false)) {
              ql(e.child, false);
            }
          }
        }
        e = e.sibling;
      }
    }
  }
  function Yl(e, t) {
    if (e.tag === 30) {
      const { stateNode, memoizedProps } = e;
      const i = gi(memoizedProps, stateNode);
      const a = vi(
        memoizedProps.default,
        stateNode.paired ? memoizedProps.share : memoizedProps.enter,
      );
      if (a === `none`) {
        Jl(e);
      } else if (Gl(e, i, a, null, false)) {
        Jl(e);
        if (!(stateNode.paired || t)) {
          Nd(e, memoizedProps.onEnter);
        }
      } else {
        ql(e.child, false);
      }
    } else if (e.subtreeFlags & 33554432) {
      for (e = e.child; e !== null;) {
        Yl(e, t);
        e = e.sibling;
      }
    } else {
      Jl(e);
    }
  }
  function Xl(e) {
    if (Bl !== null && Bl.size !== 0) {
      const t = Bl;
      if (e.subtreeFlags & 18874368) {
        for (e = e.child; e !== null;) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && e.flags & 18874368) {
              const n = e.memoizedProps;
              const r = n.name;
              if (r != null && r !== `auto`) {
                const i = t.get(r);
                if (i !== undefined) {
                  let a = vi(n.default, n.share);
                  if (a !== `none`) {
                    if (Gl(e, r, a, null, false)) {
                      a = e.stateNode;
                      i.paired = a;
                      a.paired = i;
                      Nd(e, n.onShare);
                    } else {
                      ql(e.child, false);
                    }
                  }
                  t.delete(r);
                  if (t.size === 0) {
                    break;
                  }
                }
              }
            }
            Xl(e);
          }
          e = e.sibling;
        }
      }
    }
  }
  function Zl(e) {
    if (e.tag === 30) {
      const t = e.memoizedProps;
      const n = gi(t, e.stateNode);
      const r = Bl === null ? undefined : Bl.get(n);
      let i = vi(t.default, r === undefined ? t.exit : t.share);
      if (i !== `none`) {
        if (Gl(e, n, i, null, false)) {
          if (r === undefined) {
            Nd(e, t.onExit);
          } else {
            i = e.stateNode;
            r.paired = i;
            i.paired = r;
            Bl.delete(n);
            Nd(e, t.onShare);
          }
        } else {
          ql(e.child, false);
        }
      }
      if (Bl !== null) {
        Xl(e);
      }
    } else if (e.subtreeFlags & 33554432) {
      for (e = e.child; e !== null;) {
        Zl(e);
        e = e.sibling;
      }
    } else {
      if (Bl !== null) {
        Xl(e);
      }
    }
  }
  function Ql(e) {
    for (e = e.child; e !== null;) {
      if (e.tag === 30) {
        let t = e.memoizedProps;
        const n = gi(t, e.stateNode);
        t = vi(t.default, t.update);
        e.flags &= -5;
        if (t !== `none`) {
          Gl(e, n, t, (e.memoizedState = []), false);
        }
      } else {
        if (e.subtreeFlags & 33554432) {
          Ql(e);
        }
      }
      e = e.sibling;
    }
  }
  function $l(e) {
    if (e.subtreeFlags & 18874368) {
      for (e = e.child; e !== null;) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && e.flags & 18874368) {
            const t = e.stateNode;
            if (t.paired !== null) {
              t.paired = null;
              ql(e.child, false);
            }
          }
          $l(e);
        }
        e = e.sibling;
      }
    }
  }
  function eu(e) {
    if (e.tag === 30) {
      e.stateNode.paired = null;
      ql(e.child, false);
      $l(e);
    } else if (e.subtreeFlags & 33554432) {
      for (e = e.child; e !== null;) {
        eu(e);
        e = e.sibling;
      }
    } else {
      $l(e);
    }
  }
  function tu(e) {
    for (e = e.child; e !== null;) {
      if (e.tag === 30) {
        ql(e.child, false);
      } else if (e.subtreeFlags & 33554432) {
        tu(e);
      }
      e = e.sibling;
    }
  }
  function nu(e, t, n, r, i, a, o) {
    let s = false;
    while (t !== null) {
      if (t.tag === 5) {
        const c = t.stateNode;
        if (a !== null && Wl < a.length) {
          let l = a[Wl];
          let u = Op(c);
          if (l.view || u.view) {
            s = true;
          }
          let d;
          if ((d = !(e.flags & 4))) {
            if (u.clip) {
              d = true;
            } else {
              d = l.rect;
              const f = u.rect;
              d =
                d.y !== f.y ||
                d.x !== f.x ||
                d.height !== f.height ||
                d.width !== f.width;
            }
          }
          if (d) {
            e.flags |= 4;
          }
          if (u.abs) {
            u = !l.abs;
          } else {
            l = l.rect;
            u = u.rect;
            u = l.height !== u.height || l.width !== u.width;
          }
          if (u) {
            e.flags |= 32;
          }
        } else {
          e.flags |= 32;
        }
        if (e.flags & 4) {
          Tp(c, Wl === 0 ? n : `${n}_${Wl}`, i);
        }
        if (!(s && e.flags & 4)) {
          if (Hl === null) {
            Hl = [];
          }
          Hl.push(c, Wl === 0 ? r : `${r}_${Wl}`, t.memoizedProps);
        }
        Wl++;
      } else {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && o) {
            e.flags |= t.flags & 32;
          } else if (nu(e, t.child, n, r, i, a, o)) {
            s = true;
          }
        }
      }
      t = t.sibling;
    }
    return s;
  }
  function ru(e, t) {
    for (e = e.child; e !== null;) {
      if (e.tag === 30) {
        const n = e.memoizedProps;
        let r = e.stateNode;
        let i = gi(n, r);
        const a = vi(n.default, n.update);
        if (t) {
          r = r.clones;
          var o = r === null ? null : r.map(kp);
        } else {
          o = e.memoizedState;
          e.memoizedState = null;
        }
        r = e;
        const s = e.child;
        Wl = 0;
        i = nu(r, s, i, i, a, o, false);
        if (e.flags & 4 && i) {
          if (!t) {
            Nd(e, n.onUpdate);
          }
        }
      } else {
        if (e.subtreeFlags & 33554432) {
          ru(e, t);
        }
      }
      e = e.sibling;
    }
  }
  var iu = false;
  var G = false;
  var au = false;
  var ou = false;
  var su = typeof WeakSet === `function` ? WeakSet : Set;
  var cu = null;
  var lu = false;
  var uu = false;
  var du = false;
  var fu = false;
  function pu(focusedElem, t, n) {
    focusedElem = focusedElem.containerInfo;
    sp = gh;
    focusedElem = Kr(focusedElem);
    if (qr(focusedElem)) {
      if (`selectionStart` in focusedElem) {
        var selectionRange = {
          start: focusedElem.selectionStart,
          end: focusedElem.selectionEnd,
        };
      } else {
        e: {
          selectionRange =
            ((selectionRange = focusedElem.ownerDocument) &&
              selectionRange.defaultView) ||
            window;
          let i = selectionRange.getSelection && selectionRange.getSelection();
          if (i && i.rangeCount !== 0) {
            selectionRange = i.anchorNode;
            var a = i.anchorOffset;
            const o = i.focusNode;
            i = i.focusOffset;
            try {
              selectionRange.nodeType;
              o.nodeType;
            } catch {
              selectionRange = null;
              break e;
            }
            let s = 0;
            let start = -1;
            let end = -1;
            let u = 0;
            let d = 0;
            let f = focusedElem;
            let p = null;
            t: while (true) {
              let m;
              while (
                (f !== selectionRange ||
                  (a !== 0 && f.nodeType !== 3) ||
                  (start = s + a),
                f !== o || (i !== 0 && f.nodeType !== 3) || (end = s + i),
                f.nodeType === 3 && (s += f.nodeValue.length),
                (m = f.firstChild) !== null)
              ) {
                p = f;
                f = m;
              }
              while (true) {
                if (f === focusedElem) {
                  break t;
                }
                if (p === selectionRange && ++u === a) {
                  start = s;
                }
                if (p === o && ++d === i) {
                  end = s;
                }
                if ((m = f.nextSibling) !== null) {
                  break;
                }
                f = p;
                p = f.parentNode;
              }
              f = m;
            }
            selectionRange =
              start === -1 || end === -1
                ? null
                : {
                    start,
                    end,
                  };
          } else {
            selectionRange = null;
          }
        }
      }
      selectionRange ||= {
        start: 0,
        end: 0,
      };
    } else {
      selectionRange = null;
    }
    cp = {
      focusedElem,
      selectionRange,
    };
    gh = false;
    n = (n & 335544064) === n;
    cu = t;
    for (t = n ? 9270 : 1024; cu !== null;) {
      focusedElem = cu;
      if (
        n &&
        ((selectionRange = focusedElem.deletions), selectionRange !== null)
      ) {
        for (a = 0; a < selectionRange.length; a++) {
          if (n) {
            Zl(selectionRange[a]);
          }
        }
      }
      if (focusedElem.alternate === null && focusedElem.flags & 2) {
        if (n) {
          Vl(focusedElem);
        }
        mu(n);
      } else {
        if (focusedElem.tag === 22) {
          selectionRange = focusedElem.alternate;
          if (focusedElem.memoizedState !== null) {
            if (
              selectionRange !== null &&
              selectionRange.memoizedState === null &&
              n
            ) {
              Zl(selectionRange);
            }
            mu(n);
            continue;
          }
          if (
            selectionRange !== null &&
            selectionRange.memoizedState !== null
          ) {
            if (n) {
              Vl(focusedElem);
            }
            mu(n);
            continue;
          }
        }
        selectionRange = focusedElem.child;
        if ((focusedElem.subtreeFlags & t) !== 0 && selectionRange !== null) {
          selectionRange.return = focusedElem;
          cu = selectionRange;
        } else {
          if (n) {
            Ql(focusedElem);
          }
          mu(n);
        }
      }
    }
    Bl = null;
  }
  function mu(e) {
    while (cu !== null) {
      const t = cu;
      let n = e;
      let r = t.alternate;
      let a = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if (a & 1024 && r !== null) {
            n = undefined;
            a = r.memoizedProps;
            r = r.memoizedState;
            const o = t.stateNode;
            try {
              const s = xc(t.type, a);
              n = o.getSnapshotBeforeUpdate(s, r);
              o.__reactInternalSnapshotBeforeUpdate = n;
            } catch (error) {
              Z(t, t.return, error);
            }
          }
          break;
        case 3:
          if (a & 1024) {
            r = t.stateNode.containerInfo;
            n = r.nodeType;
            if (n === 9) {
              nm(r);
            } else if (n === 1) {
              switch (r.nodeName) {
                case `HEAD`:
                case `HTML`:
                case `BODY`:
                  nm(r);
                  break;
                default:
                  r.textContent = ``;
              }
            }
          }
          break;
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        case 30:
          if (n && r !== null) {
            n = gi(r.memoizedProps, r.stateNode);
            a = t.memoizedProps;
            a = vi(a.default, a.update);
            if (a !== `none`) {
              Gl(r, n, a, (r.memoizedState = []), true);
            }
          }
          break;
        default:
          if (a & 1024) {
            throw Error(i(163));
          }
      }
      r = t.sibling;
      if (r !== null) {
        r.return = t.return;
        cu = r;
        break;
      }
      cu = t.return;
    }
  }
  function hu(e, t, n) {
    let n_flags = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        Fu(e, n);
        if (n_flags & 4) {
          xl(5, n);
        }
        break;
      case 1:
        Fu(e, n);
        if (n_flags & 4) {
          e = n.stateNode;
          if (t === null) {
            try {
              e.componentDidMount();
            } catch (error) {
              Z(n, n.return, error);
            }
          } else {
            var i = xc(n.type, t.memoizedProps);
            t = t.memoizedState;
            try {
              e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
            } catch (error) {
              Z(n, n.return, error);
            }
          }
        }
        if (n_flags & 64) {
          Cl(n);
        }
        if (n_flags & 512) {
          Tl(n, n.return);
        }
        break;
      case 3:
        Fu(e, n);
        if (n_flags & 64 && ((e = n.updateQueue), e !== null)) {
          t = null;
          if (n.child !== null) {
            switch (n.child.tag) {
              case 27:
              case 5:
              case 1:
                t = n.child.stateNode;
            }
          }
          try {
            Co(e, t);
          } catch (error) {
            Z(n, n.return, error);
          }
        }
        break;
      case 27:
        if (t === null && n_flags & 4) {
          Rl(n);
        }
      case 26:
      case 5:
        Fu(e, n);
        if (t === null && n_flags & 4) {
          Ml(n);
        }
        if (n_flags & 512) {
          Tl(n, n.return);
        }
        break;
      case 12:
        Fu(e, n);
        break;
      case 31:
        Fu(e, n);
        if (n_flags & 4) {
          wu(e, n);
        }
        break;
      case 13:
        Fu(e, n);
        if (n_flags & 4) {
          Tu(e, n);
        }
        if (n_flags & 64) {
          e = n.memoizedState;
          if (e !== null) {
            e = e.dehydrated;
            if (e !== null) {
              n = _f.bind(null, n);
              cm(e, n);
            }
          }
        }
        break;
      case 22:
        n_flags = n.memoizedState !== null || iu;
        if (!n_flags) {
          const a = (t !== null && t.memoizedState !== null) || G;
          t = iu;
          i = G;
          iu = n_flags;
          if ((G = a) && !i) {
            n_flags = 2;
            if (n.subtreeFlags & 8772) {
              n_flags |= 1;
            }
            Lu(e, n, n_flags);
          } else {
            Fu(e, n);
          }
          iu = t;
          G = i;
        }
        break;
      case 30:
        Fu(e, n);
        if (n_flags & 512) {
          Tl(n, n.return);
        }
        break;
      case 7:
        if (n_flags & 512) {
          Tl(n, n.return);
        }
      default:
        Fu(e, n);
    }
  }
  function gu(e, t) {
    for (e = e.child; e !== null;) {
      _u(e, t);
      e = e.sibling;
    }
  }
  function _u(e, t) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          const n = e.stateNode;
          if (t) {
            const r = n.style;
            if (typeof r.setProperty === `function`) {
              r.setProperty(`display`, `none`, `important`);
            } else {
              r.display = `none`;
            }
          } else {
            const i = e.stateNode;
            const a = e.memoizedProps.style;
            const o =
              a != null && a.hasOwnProperty(`display`) ? a.display : null;
            i.style.display =
              o == null || typeof o === `boolean` ? `` : `${o}`.trim();
          }
        } catch (error) {
          Z(e, e.return, error);
        }
        vu(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? `` : e.memoizedProps;
          z = true;
        } catch (error) {
          Z(e, e.return, error);
        }
        break;
      case 18:
        try {
          const s = e.stateNode;
          if (t) {
            wp(s, true);
          } else {
            wp(e.stateNode, false);
          }
        } catch (error) {
          Z(e, e.return, error);
        }
        break;
      case 22:
      case 23:
        if (e.memoizedState === null) {
          gu(e, t);
        }
        break;
      default:
        gu(e, t);
    }
  }
  function vu(e, t) {
    if (e.subtreeFlags & 67108864) {
      for (e = e.child; e !== null;) {
        e: {
          const n = e;
          const r = t;
          switch (n.tag) {
            case 4:
              _u(n, r);
              break e;
            case 22:
              if (n.memoizedState === null) {
                vu(n, r);
              }
              break e;
            default:
              vu(n, r);
          }
        }
        e = e.sibling;
      }
    }
  }
  function yu(e) {
    let e_alternate = e.alternate;
    if (e_alternate !== null) {
      e.alternate = null;
      yu(e_alternate);
    }
    e.child = null;
    e.deletions = null;
    e.sibling = null;
    if (e.tag === 5) {
      e_alternate = e.stateNode;
      if (e_alternate !== null) {
        jt(e_alternate);
      }
    }
    e.stateNode = null;
    e.return = null;
    e.dependencies = null;
    e.memoizedProps = null;
    e.memoizedState = null;
    e.pendingProps = null;
    e.stateNode = null;
    e.updateQueue = null;
  }
  var bu = null;
  var xu = false;
  function Su(e, t, n) {
    for (n = n.child; n !== null;) {
      Cu(e, t, n);
      n = n.sibling;
    }
  }
  function Cu(e, t, n) {
    if (Ze && typeof Ze.onCommitFiberUnmount === `function`) {
      try {
        Ze.onCommitFiberUnmount(Xe, n);
      } catch {}
    }
    switch (n.tag) {
      case 26:
        if (!G) {
          El(n, t);
        }
        Su(e, t, n);
        if (n.memoizedState) {
          n.memoizedState.count--;
        } else if (n.stateNode && !G) {
          n = n.stateNode;
          n.parentNode.removeChild(n);
        }
        break;
      case 27:
        if (!G) {
          El(n, t);
        }
        kl(n);
        var r = bu;
        var i = xu;
        if (Sp(n.type)) {
          bu = n.stateNode;
          xu = false;
        }
        Su(e, t, n);
        gm(n.stateNode, n.type, n.memoizedProps);
        bu = r;
        xu = i;
        break;
      case 5:
        if (!G) {
          El(n, t);
        }
        kl(n);
      case 6:
        if (n.tag === 6) {
          kl(n);
        }
        r = bu;
        i = xu;
        bu = null;
        Su(e, t, n);
        bu = r;
        xu = i;
        if (bu !== null) {
          if (xu) {
            try {
              (bu.nodeType === 9
                ? bu.body
                : bu.nodeName === `HTML`
                  ? bu.ownerDocument.body
                  : bu
              ).removeChild(n.stateNode);
              z = true;
            } catch (error) {
              Z(n, t, error);
            }
          } else {
            try {
              bu.removeChild(n.stateNode);
              z = true;
            } catch (error) {
              Z(n, t, error);
            }
          }
        }
        break;
      case 18:
        if (bu !== null) {
          if (xu) {
            e = bu;
            Cp(
              e.nodeType === 9
                ? e.body
                : e.nodeName === `HTML`
                  ? e.ownerDocument.body
                  : e,
              n.stateNode,
            );
            Hh(e);
          } else {
            Cp(bu, n.stateNode);
          }
        }
        break;
      case 4:
        r = bu;
        i = xu;
        bu = n.stateNode.containerInfo;
        xu = true;
        Su(e, t, n);
        bu = r;
        xu = i;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Sl(2, n, t);
        if (!G) {
          Sl(4, n, t);
        }
        Su(e, t, n);
        break;
      case 1:
        if (!G) {
          El(n, t);
          r = n.stateNode;
          if (typeof r.componentWillUnmount === `function`) {
            wl(n, t, r);
          }
        }
        Su(e, t, n);
        break;
      case 21:
        Su(e, t, n);
        break;
      case 22:
        G = (r = G) || n.memoizedState !== null;
        Su(e, t, n);
        G = r;
        break;
      case 30:
        El(n, t);
        Su(e, t, n);
        break;
      case 7:
        if (!G) {
          El(n, t);
        }
        Su(e, t, n);
        break;
      default:
        Su(e, t, n);
    }
  }
  function wu(e, t) {
    if (
      t.memoizedState === null &&
      ((e = t.alternate), e !== null && ((e = e.memoizedState), e !== null))
    ) {
      e = e.dehydrated;
      try {
        Hh(e);
      } catch (error) {
        Z(t, t.return, error);
      }
    }
  }
  function Tu(e, t) {
    if (
      t.memoizedState === null &&
      ((e = t.alternate),
      e !== null &&
        ((e = e.memoizedState), e !== null && ((e = e.dehydrated), e !== null)))
    ) {
      try {
        Hh(e);
      } catch (error) {
        Z(t, t.return, error);
      }
    }
  }
  function Eu(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        if (t === null) {
          t = e.stateNode = new su();
        }
        return t;
      case 22:
        e = e.stateNode;
        t = e._retryCache;
        if (t === null) {
          t = e._retryCache = new su();
        }
        return t;
      default:
        throw Error(i(435, e.tag));
    }
  }
  function Du(e, t) {
    const n = Eu(e);
    t.forEach((t) => {
      if (!n.has(t)) {
        n.add(t);
        const r = vf.bind(null, e, t);
        t.then(r, r);
      }
    });
  }
  function Ou(e, t, n) {
    const t_deletions = t.deletions;
    if (t_deletions !== null) {
      for (const o of t_deletions) {
        let s = e;
        const c = t;
        let l = c;
        e: while (l !== null) {
          switch (l.tag) {
            case 27:
              if (Sp(l.type)) {
                bu = l.stateNode;
                xu = false;
                break e;
              }
              break;
            case 5:
              bu = l.stateNode;
              xu = false;
              break e;
            case 3:
            case 4:
              bu = l.stateNode.containerInfo;
              xu = true;
              break e;
          }
          l = l.return;
        }
        if (bu === null) {
          throw Error(i(160));
        }
        Cu(s, c, o);
        bu = null;
        xu = false;
        s = o.alternate;
        if (s !== null) {
          s.return = null;
        }
        o.return = null;
      }
    }
    if (t.subtreeFlags & 13886) {
      for (t = t.child; t !== null;) {
        Au(t, e, n);
        t = t.sibling;
      }
    }
  }
  var ku = null;
  function Au(e, t, n) {
    let e_alternate = e.alternate;
    let e_flags = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (
          e_flags & 4 &&
          ((e_alternate = e.updateQueue),
          (e_alternate = e_alternate === null ? null : e_alternate.events),
          e_alternate !== null)
        ) {
          for (var o = 0; o < e_alternate.length; o++) {
            var s = e_alternate[o];
            s.ref.impl = s.nextImpl;
          }
        }
        Ou(t, e, n);
        ju(e);
        if (e_flags & 4) {
          Sl(3, e, e.return);
          xl(3, e);
          Sl(5, e, e.return);
        }
        break;
      case 1:
        Ou(t, e, n);
        ju(e);
        if (e_flags & 512) {
          if (!(G || e_alternate === null)) {
            El(e_alternate, e_alternate.return);
          }
        }
        if (e_flags & 64 && iu) {
          e = e.updateQueue;
          if (e !== null) {
            t = e.callbacks;
            if (t !== null) {
              n = e.shared.hiddenCallbacks;
              e.shared.hiddenCallbacks = n === null ? t : n.concat(t);
            }
          }
        }
        break;
      case 26:
        o = ku;
        Ou(t, e, n);
        ju(e);
        if (e_flags & 512) {
          if (!(G || e_alternate === null)) {
            El(e_alternate, e_alternate.return);
          }
        }
        if (e_flags & 4) {
          e_flags = e_alternate === null ? null : e_alternate.memoizedState;
          n = e.memoizedState;
          if (e_alternate === null) {
            if (n === null) {
              if (e.stateNode === null) {
                if (iu) {
                  e.stateNode = fp(e.type, e.memoizedProps, t.containerInfo, e);
                } else {
                  e: {
                    t = e.type;
                    n = e.memoizedProps;
                    e_flags = o.ownerDocument || o;
                    t: switch (t) {
                      case `title`:
                        e_alternate = e_flags.getElementsByTagName(`title`)[0];
                        if (
                          !e_alternate ||
                          e_alternate[kt] ||
                          e_alternate[Ct] ||
                          e_alternate.namespaceURI ===
                            `http://www.w3.org/2000/svg` ||
                          e_alternate.hasAttribute(`itemprop`)
                        ) {
                          e_alternate = e_flags.createElement(t);
                          e_flags.head.insertBefore(
                            e_alternate,
                            e_flags.querySelector(`head > title`),
                          );
                        }
                        np(e_alternate, t, n);
                        e_alternate[Ct] = e;
                        It(e_alternate);
                        t = e_alternate;
                        break e;
                      case `link`:
                        if (
                          (o = Gm(`link`, `href`, e_flags).get(
                            t + (n.href || ``),
                          ))
                        ) {
                          for (s = 0; s < o.length; s++) {
                            e_alternate = o[s];
                            if (
                              e_alternate.getAttribute(`href`) ===
                                (n.href == null || n.href === ``
                                  ? null
                                  : n.href) &&
                              e_alternate.getAttribute(`rel`) ===
                                (n.rel ?? null) &&
                              e_alternate.getAttribute(`title`) ===
                                (n.title ?? null) &&
                              e_alternate.getAttribute(`crossorigin`) ===
                                (n.crossOrigin ?? null)
                            ) {
                              o.splice(s, 1);
                              break t;
                            }
                          }
                        }
                        e_alternate = e_flags.createElement(t);
                        np(e_alternate, t, n);
                        e_flags.head.appendChild(e_alternate);
                        break;
                      case `meta`:
                        if (
                          (o = Gm(`meta`, `content`, e_flags).get(
                            t + (n.content || ``),
                          ))
                        ) {
                          for (s = 0; s < o.length; s++) {
                            e_alternate = o[s];
                            if (
                              e_alternate.getAttribute(`content`) ===
                                (n.content == null ? null : `${n.content}`) &&
                              e_alternate.getAttribute(`name`) ===
                                (n.name ?? null) &&
                              e_alternate.getAttribute(`property`) ===
                                (n.property ?? null) &&
                              e_alternate.getAttribute(`http-equiv`) ===
                                (n.httpEquiv ?? null) &&
                              e_alternate.getAttribute(`charset`) ===
                                (n.charSet ?? null)
                            ) {
                              o.splice(s, 1);
                              break t;
                            }
                          }
                        }
                        e_alternate = e_flags.createElement(t);
                        np(e_alternate, t, n);
                        e_flags.head.appendChild(e_alternate);
                        break;
                      default:
                        throw Error(i(468, t));
                    }
                    e_alternate[Ct] = e;
                    It(e_alternate);
                    t = e_alternate;
                  }
                  e.stateNode = t;
                }
              } else {
                if (!iu) {
                  Km(o, e.type, e.stateNode);
                }
              }
            } else {
              e.stateNode = Bm(o, n, e.memoizedProps);
            }
          } else {
            if (e_flags === n) {
              if (n === null && e.stateNode !== null) {
                Nl(e, e.memoizedProps, e_alternate.memoizedProps);
              }
            } else {
              if (e_flags === null) {
                t = e_alternate.stateNode;
                if (!(t === null || G)) {
                  t.parentNode.removeChild(t);
                }
              } else {
                e_flags.count--;
              }
              if (n === null) {
                if (!iu) {
                  Km(o, e.type, e.stateNode);
                }
              } else {
                Bm(o, n, e.memoizedProps);
              }
            }
          }
        }
        break;
      case 27:
        Ou(t, e, n);
        ju(e);
        if (e_flags & 512) {
          if (!(G || e_alternate === null)) {
            El(e_alternate, e_alternate.return);
          }
        }
        if (e_alternate !== null && e_flags & 4) {
          Nl(e, e.memoizedProps, e_alternate.memoizedProps);
        }
        break;
      case 5:
        o = au;
        au = false;
        Ou(t, e, n);
        au = o;
        ju(e);
        if (e_flags & 512) {
          if (!(G || e_alternate === null)) {
            El(e_alternate, e_alternate.return);
          }
        }
        if (e.flags & 32) {
          t = e.stateNode;
          try {
            ln(t, ``);
            z = true;
          } catch (error) {
            Z(e, e.return, error);
          }
        }
        if (e_flags & 4 && e.stateNode != null) {
          t = e.memoizedProps;
          Nl(e, t, e_alternate === null ? t : e_alternate.memoizedProps);
        }
        if (e_flags & 1024) {
          ou = true;
        }
        break;
      case 6:
        Ou(t, e, n);
        ju(e);
        if (e_flags & 4) {
          if (e.stateNode === null) {
            throw Error(i(162));
          }
          t = e.memoizedProps;
          n = e.stateNode;
          try {
            n.nodeValue = t;
            z = true;
          } catch (error) {
            Z(e, e.return, error);
          }
        }
        break;
      case 3:
        z = false;
        Wm = null;
        o = ku;
        ku = bm(t.containerInfo);
        Ou(t, e, n);
        ku = o;
        ju(e);
        if (
          e_flags & 4 &&
          e_alternate !== null &&
          e_alternate.memoizedState.isDehydrated
        ) {
          try {
            Hh(t.containerInfo);
          } catch (error) {
            Z(e, e.return, error);
          }
        }
        if (ou) {
          ou = false;
          Mu(e);
        }
        z = false;
        break;
      case 4:
        e_flags = au;
        au = iu;
        e_alternate = Kt();
        o = ku;
        ku = bm(e.stateNode.containerInfo);
        Ou(t, e, n);
        ju(e);
        ku = o;
        if (z && uu) {
          du = true;
        }
        z = e_alternate;
        au = e_flags;
        break;
      case 12:
        Ou(t, e, n);
        ju(e);
        break;
      case 31:
        Ou(t, e, n);
        ju(e);
        if (e_flags & 4) {
          t = e.updateQueue;
          if (t !== null) {
            e.updateQueue = null;
            Du(e, t);
          }
        }
        break;
      case 13:
        Ou(t, e, n);
        ju(e);
        if (
          e.child.flags & 8192 &&
          (e.memoizedState !== null) !=
            (e_alternate !== null && e_alternate.memoizedState !== null)
        ) {
          md = unstable_now();
        }
        if (e_flags & 4) {
          t = e.updateQueue;
          if (t !== null) {
            e.updateQueue = null;
            Du(e, t);
          }
        }
        break;
      case 22:
        o = e.memoizedState !== null;
        s = e_alternate !== null && e_alternate.memoizedState !== null;
        var c = iu;
        const l = G;
        const u = au;
        iu = c || o;
        au = u || o;
        G = l || s;
        Ou(t, e, n);
        G = l;
        au = u;
        iu = c;
        ju(e);
        if (e_flags & 8192) {
          t = e.stateNode;
          t._visibility = o ? t._visibility & -2 : t._visibility | 1;
          if (!(!o || e_alternate === null || s || iu || G)) {
            t = s || G;
            n = iu;
            e_alternate = G;
            iu = o || iu;
            G = t;
            Iu(e, 2);
            iu = n;
            G = e_alternate;
          }
          if (!(!o && au)) {
            gu(e, o);
          }
        }
        if (e_flags & 4) {
          t = e.updateQueue;
          if (t !== null) {
            n = t.retryQueue;
            if (n !== null) {
              t.retryQueue = null;
              Du(e, n);
            }
          }
        }
        break;
      case 19:
        Ou(t, e, n);
        ju(e);
        if (e_flags & 4) {
          t = e.updateQueue;
          if (t !== null) {
            e.updateQueue = null;
            Du(e, t);
          }
        }
        break;
      case 30:
        if (e_flags & 512) {
          if (!(G || e_alternate === null)) {
            El(e_alternate, e_alternate.return);
          }
        }
        e_flags = Kt();
        o = uu;
        s = (n & 335544064) === n;
        c = e.memoizedProps;
        uu = s && vi(c.default, c.update) !== `none`;
        Ou(t, e, n);
        ju(e);
        if (s && e_alternate !== null && z) {
          e.flags |= 4;
        }
        uu = o;
        z = e_flags;
        break;
      case 21:
        break;
      case 7:
        if (e_flags & 512) {
          if (!(G || e_alternate === null)) {
            El(e_alternate, e_alternate.return);
          }
        }
        if (e_alternate && e_alternate.stateNode !== null) {
          e_alternate.stateNode._fragmentFiber = e;
        }
      default:
        Ou(t, e, n);
        ju(e);
    }
  }
  function ju(e) {
    const e_flags = e.flags;
    if (e_flags & 2) {
      try {
        let n;
        for (var r = e.return; r !== null;) {
          if (Pl(r)) {
            n = r;
            break;
          }
          r = r.return;
        }
        r = null;
        for (let a = e.return; a !== null;) {
          if (jl(a)) {
            const o = a.stateNode;
            if (r === null) {
              r = [o];
            } else {
              r.push(o);
            }
          }
          if (Al(a)) {
            break;
          }
          a = a.return;
        }
        const s = r;
        if (n == null) {
          throw Error(i(160));
        }
        switch (n.tag) {
          case 27:
            const c = n.stateNode;
            Ll(e, Fl(e), c, s);
            break;
          case 5:
            const l = n.stateNode;
            if (n.flags & 32) {
              ln(l, ``);
              n.flags &= -33;
            }
            Ll(e, Fl(e), l, s);
            break;
          case 3:
          case 4:
            const u = n.stateNode.containerInfo;
            Il(e, Fl(e), u, s);
            break;
          default:
            throw Error(i(161));
        }
      } catch (error) {
        Z(e, e.return, error);
      }
      e.flags &= -3;
    }
    if (e_flags & 4096) {
      e.flags &= -4097;
    }
  }
  function Mu(e) {
    if (e.subtreeFlags & 1024) {
      for (e = e.child; e !== null;) {
        let t = e;
        Mu(t);
        if (t.tag === 5 && t.flags & 1024) {
          t = t.stateNode;
          gh = true;
          t.reset();
          gh = false;
        }
        e = e.sibling;
      }
    }
  }
  function Nu(e, t) {
    if (t.subtreeFlags & 9270) {
      for (t = t.child; t !== null;) {
        Pu(t, e);
        t = t.sibling;
      }
    } else {
      ru(t, false);
    }
  }
  function Pu(e, t) {
    let e_alternate = e.alternate;
    if (e_alternate === null) {
      Yl(e, false);
    } else {
      switch (e.tag) {
        case 3:
          fu = lu = false;
          Ul();
          Nu(t, e);
          if (!lu && !du) {
            e = Hl;
            if (e !== null) {
              for (var r = 0; r < e.length; r += 3) {
                e_alternate = e[r];
                var i = e[r + 1];
                Ep(e_alternate, e[r + 2]);
                e_alternate = e_alternate.ownerDocument.documentElement;
                if (e_alternate !== null) {
                  e_alternate.animate(
                    {
                      opacity: [0, 0],
                      pointerEvents: [`none`, `none`],
                    },
                    {
                      duration: 0,
                      fill: `forwards`,
                      pseudoElement: `::view-transition-group(${i})`,
                    },
                  );
                }
              }
            }
            e = t.containerInfo;
            e =
              e.nodeType === 9
                ? e.documentElement
                : e.ownerDocument.documentElement;
            if (e !== null && e.style.viewTransitionName === ``) {
              e.style.viewTransitionName = `none`;
              e.animate(
                {
                  opacity: [0, 0],
                  pointerEvents: [`none`, `none`],
                },
                {
                  duration: 0,
                  fill: `forwards`,
                  pseudoElement: `::view-transition-group(root)`,
                },
              );
              e.animate(
                {
                  width: [0, 0],
                  height: [0, 0],
                },
                {
                  duration: 0,
                  fill: `forwards`,
                  pseudoElement: `::view-transition`,
                },
              );
            }
            fu = true;
          }
          Hl = null;
          break;
        case 5:
          Nu(t, e);
          break;
        case 4:
          r = lu;
          lu = false;
          Nu(t, e);
          if (lu) {
            du = true;
          }
          lu = r;
          break;
        case 22:
          if (e.memoizedState === null) {
            if (e_alternate.memoizedState === null) {
              Nu(t, e);
            } else {
              Yl(e, false);
            }
          }
          break;
        case 30:
          r = lu;
          i = Ul();
          lu = false;
          Nu(t, e);
          if (lu) {
            e.flags |= 4;
          }
          let a = e.memoizedProps;
          let o = e.stateNode;
          t = gi(a, o);
          o = gi(e_alternate.memoizedProps, o);
          const s = vi(a.default, a.update);
          if (s === `none`) {
            t = false;
          } else {
            a = e_alternate.memoizedState;
            e_alternate.memoizedState = null;
            e_alternate = e.child;
            Wl = 0;
            t = nu(e, e_alternate, t, o, s, a, true);
            if (Wl !== (a === null ? 0 : a.length)) {
              e.flags |= 32;
            }
          }
          if (e.flags & 4 && t) {
            Nd(e, e.memoizedProps.onUpdate);
            Hl = i;
          } else if (i !== null) {
            i.push.apply(i, Hl);
            Hl = i;
          }
          lu = e.flags & 32 ? true : r;
          break;
        default:
          Nu(t, e);
      }
    }
  }
  function Fu(e, t) {
    if (t.subtreeFlags & 8772) {
      for (t = t.child; t !== null;) {
        hu(e, t.alternate, t);
        t = t.sibling;
      }
    }
  }
  function Iu(e, t) {
    for (e = e.child; e !== null;) {
      const n = e;
      const r = t;
      switch (n.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Sl(4, n, n.return);
          Iu(n, r);
          break;
        case 1:
          El(n, n.return);
          var i = n.stateNode;
          if (typeof i.componentWillUnmount === `function`) {
            wl(n, n.return, i);
          }
          Iu(n, r);
          break;
        case 27:
          if (r & 2) {
            gm(n.stateNode, n.type, n.memoizedProps);
          }
        case 5:
          El(n, n.return);
          if (!(n.tag !== 5 && n.tag !== 27)) {
            kl(n);
          }
          Iu(n, r);
          break;
        case 6:
          kl(n);
          break;
        case 26:
          El(n, n.return);
          i = n.stateNode;
          if (!(n.memoizedState !== null || i === null || G)) {
            i.parentNode.removeChild(i);
          }
          Iu(n, r);
          break;
        case 22:
          if (n.memoizedState === null) {
            Iu(n, r);
          }
          break;
        case 30:
          El(n, n.return);
          Iu(n, r);
          break;
        case 7:
          El(n, n.return);
        default:
          Iu(n, r);
      }
      e = e.sibling;
    }
  }
  function Lu(e, t, n) {
    n = t.subtreeFlags & 8772 ? n : n & -2;
    for (t = t.child; t !== null;) {
      let r = t.alternate;
      let i = e;
      const a = t;
      const o = a.flags;
      const s = !!(n & 1);
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          Lu(i, a, n);
          xl(4, a);
          break;
        case 1:
          Lu(i, a, n);
          r = a;
          i = r.stateNode;
          if (typeof i.componentDidMount === `function`) {
            try {
              i.componentDidMount();
            } catch (error) {
              Z(r, r.return, error);
            }
          }
          r = a;
          i = r.updateQueue;
          if (i !== null) {
            var c = r.stateNode;
            try {
              const l = i.shared.hiddenCallbacks;
              if (l !== null) {
                i.shared.hiddenCallbacks = null;
                for (i = 0; i < l.length; i++) {
                  So(l[i], c);
                }
              }
            } catch (error) {
              Z(r, r.return, error);
            }
          }
          if (s && o & 64) {
            Cl(a);
          }
          Tl(a, a.return);
          break;
        case 27:
          if (n & 2) {
            Rl(a);
          }
        case 5:
          if (!(a.tag !== 5 && a.tag !== 27)) {
            Ol(a);
          }
          Lu(i, a, n);
          if (s && r === null && o & 4) {
            Ml(a);
          }
          Tl(a, a.return);
          break;
        case 6:
          Ol(a);
          break;
        case 26:
          c = a.stateNode;
          if (!(a.memoizedState !== null || c === null || iu)) {
            Km(bm(c.ownerDocument), a.type, c);
          }
          Lu(i, a, n);
          if (s && r === null && o & 4) {
            Ml(a);
          }
          Tl(a, a.return);
          break;
        case 12:
          Lu(i, a, n);
          break;
        case 31:
          Lu(i, a, n);
          if (s && o & 4) {
            wu(i, a);
          }
          break;
        case 13:
          Lu(i, a, n);
          if (s && o & 4) {
            Tu(i, a);
          }
          break;
        case 22:
          if (a.memoizedState === null) {
            Lu(i, a, n);
          }
          Tl(a, a.return);
          break;
        case 30:
          Lu(i, a, n);
          Tl(a, a.return);
          break;
        case 7:
          Tl(a, a.return);
        default:
          Lu(i, a, n);
      }
      t = t.sibling;
    }
  }
  function Ru(e, t) {
    let n = null;
    if (
      e !== null &&
      e.memoizedState !== null &&
      e.memoizedState.cachePool !== null
    ) {
      n = e.memoizedState.cachePool.pool;
    }
    e = null;
    if (t.memoizedState !== null && t.memoizedState.cachePool !== null) {
      e = t.memoizedState.cachePool.pool;
    }
    if (e !== n) {
      if (e != null) {
        e.refCount++;
      }
      if (n != null) {
        ja(n);
      }
    }
  }
  function zu(e, t) {
    e = null;
    if (t.alternate !== null) {
      e = t.alternate.memoizedState.cache;
    }
    t = t.memoizedState.cache;
    if (t !== e) {
      t.refCount++;
      if (e != null) {
        ja(e);
      }
    }
  }
  function Bu(e, t, n, r) {
    const i = (n & 335544064) === n;
    if (t.subtreeFlags & (i ? 10262 : 10256)) {
      for (t = t.child; t !== null;) {
        Vu(e, t, n, r);
        t = t.sibling;
      }
    } else {
      if (i) {
        tu(t);
      }
    }
  }
  function Vu(e, t, n, r) {
    const i = (n & 335544064) === n;
    if (
      i &&
      t.alternate === null &&
      t.return !== null &&
      t.return.alternate !== null
    ) {
      eu(t);
    }
    let t_flags = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Bu(e, t, n, r);
        if (t_flags & 2048) {
          xl(9, t);
        }
        break;
      case 1:
        Bu(e, t, n, r);
        break;
      case 3:
        Bu(e, t, n, r);
        if (i && fu) {
          e = e.containerInfo;
          e =
            e.nodeType === 9
              ? e.body
              : e.nodeName === `HTML`
                ? e.ownerDocument.body
                : e;
          if (e.style.viewTransitionName === `root`) {
            e.style.viewTransitionName = ``;
          }
          e = e.ownerDocument.documentElement;
          if (e !== null && e.style.viewTransitionName === `none`) {
            e.style.viewTransitionName = ``;
          }
        }
        if (t_flags & 2048) {
          t_flags = null;
          if (t.alternate !== null) {
            t_flags = t.alternate.memoizedState.cache;
          }
          t = t.memoizedState.cache;
          if (t !== t_flags) {
            t.refCount++;
            if (t_flags != null) {
              ja(t_flags);
            }
          }
        }
        break;
      case 12:
        if (t_flags & 2048) {
          Bu(e, t, n, r);
          t_flags = t.stateNode;
          try {
            var o = t.memoizedProps;
            var s = o.id;
            const c = o.onPostCommit;
            if (typeof c === `function`) {
              c(
                s,
                t.alternate === null ? `mount` : `update`,
                t_flags.passiveEffectDuration,
                -0,
              );
            }
          } catch (error) {
            Z(t, t.return, error);
          }
        } else {
          Bu(e, t, n, r);
        }
        break;
      case 31:
      case 13:
        Bu(e, t, n, r);
        break;
      case 23:
        break;
      case 22:
        o = t.stateNode;
        s = t.alternate;
        if (t.memoizedState === null) {
          if (i && s !== null && s.memoizedState !== null) {
            eu(t);
          }
          if (o._visibility & 2) {
            Bu(e, t, n, r);
          } else {
            o._visibility |= 2;
            Hu(e, t, n, r, !!(t.subtreeFlags & 10256) || false);
          }
        } else {
          if (i && s !== null && s.memoizedState === null) {
            eu(s);
          }
          if (o._visibility & 2) {
            Bu(e, t, n, r);
          } else {
            Uu(e, t);
          }
        }
        if (t_flags & 2048) {
          Ru(s, t);
        }
        break;
      case 24:
        Bu(e, t, n, r);
        if (t_flags & 2048) {
          zu(t.alternate, t);
        }
        break;
      case 30:
        if (i) {
          t_flags = t.alternate;
          if (t_flags !== null) {
            ql(t_flags.child, true);
            ql(t.child, true);
          }
        }
        Bu(e, t, n, r);
        break;
      default:
        Bu(e, t, n, r);
    }
  }
  function Hu(e, t, n, r, i) {
    i &&= !!(t.subtreeFlags & 10256) || false;
    for (t = t.child; t !== null;) {
      const a = e;
      const o = t;
      const s = n;
      const c = r;
      const l = o.flags;
      switch (o.tag) {
        case 0:
        case 11:
        case 15:
          Hu(a, o, s, c, i);
          xl(8, o);
          break;
        case 23:
          break;
        case 22:
          const u = o.stateNode;
          if (o.memoizedState === null) {
            u._visibility |= 2;
            Hu(a, o, s, c, i);
          } else if (u._visibility & 2) {
            Hu(a, o, s, c, i);
          } else {
            Uu(a, o);
          }
          if (i && l & 2048) {
            Ru(o.alternate, o);
          }
          break;
        case 24:
          Hu(a, o, s, c, i);
          if (i && l & 2048) {
            zu(o.alternate, o);
          }
          break;
        default:
          Hu(a, o, s, c, i);
      }
      t = t.sibling;
    }
  }
  function Uu(e, t) {
    if (t.subtreeFlags & 10256) {
      for (t = t.child; t !== null;) {
        const n = e;
        const r = t;
        const i = r.flags;
        switch (r.tag) {
          case 22:
            Uu(n, r);
            if (i & 2048) {
              Ru(r.alternate, r);
            }
            break;
          case 24:
            Uu(n, r);
            if (i & 2048) {
              zu(r.alternate, r);
            }
            break;
          default:
            Uu(n, r);
        }
        t = t.sibling;
      }
    }
  }
  var Wu = 8192;
  function Gu(e, t, n) {
    if (e.subtreeFlags & Wu) {
      for (e = e.child; e !== null;) {
        Ku(e, t, n);
        e = e.sibling;
      }
    }
  }
  function Ku(e, t, n) {
    switch (e.tag) {
      case 26:
        Gu(e, t, n);
        if (e.flags & Wu) {
          if (e.memoizedState === null) {
            e = e.stateNode;
            if ((t & 335544128) === t) {
              Zm(n, e);
            }
          } else {
            Qm(n, ku, e.memoizedState, e.memoizedProps);
          }
        }
        break;
      case 5:
        Gu(e, t, n);
        if (e.flags & Wu) {
          e = e.stateNode;
          if ((t & 335544128) === t) {
            Zm(n, e);
          }
        }
        break;
      case 3:
      case 4:
        var r = ku;
        ku = bm(e.stateNode.containerInfo);
        Gu(e, t, n);
        ku = r;
        break;
      case 22:
        if (e.memoizedState === null) {
          r = e.alternate;
          if (r !== null && r.memoizedState !== null) {
            r = Wu;
            Wu = 16777216;
            Gu(e, t, n);
            Wu = r;
          } else {
            Gu(e, t, n);
          }
        }
        break;
      case 30:
        if (
          (e.flags & Wu) !== 0 &&
          ((r = e.memoizedProps.name), r != null && r !== `auto`)
        ) {
          const i = e.stateNode;
          i.paired = null;
          if (Bl === null) {
            Bl = new Map();
          }
          Bl.set(r, i);
        }
        Gu(e, t, n);
        break;
      default:
        Gu(e, t, n);
    }
  }
  function qu(e) {
    let e_alternate = e.alternate;
    if (e_alternate !== null && ((e = e_alternate.child), e !== null)) {
      e_alternate.child = null;
      do {
        e_alternate = e.sibling;
        e.sibling = null;
        e = e_alternate;
      } while (e !== null);
    }
  }
  function Ju(e) {
    const e_deletions = e.deletions;
    if (e.flags & 16) {
      if (e_deletions !== null) {
        for (const r of e_deletions) {
          cu = r;
          Zu(r, e);
        }
      }
      qu(e);
    }
    if (e.subtreeFlags & 10256) {
      for (e = e.child; e !== null;) {
        Yu(e);
        e = e.sibling;
      }
    }
  }
  function Yu(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Ju(e);
        if (e.flags & 2048) {
          Sl(9, e, e.return);
        }
        break;
      case 3:
      case 12:
        Ju(e);
        break;
      case 22:
        const t = e.stateNode;
        if (
          e.memoizedState !== null &&
          t._visibility & 2 &&
          (e.return === null || e.return.tag !== 13)
        ) {
          t._visibility &= -3;
          Xu(e);
        } else {
          Ju(e);
        }
        break;
      default:
        Ju(e);
    }
  }
  function Xu(e) {
    let e_deletions = e.deletions;
    if (e.flags & 16) {
      if (e_deletions !== null) {
        for (var n = 0; n < e_deletions.length; n++) {
          const deletion = e_deletions[n];
          cu = deletion;
          Zu(deletion, e);
        }
      }
      qu(e);
    }
    for (e = e.child; e !== null;) {
      e_deletions = e;
      switch (e_deletions.tag) {
        case 0:
        case 11:
        case 15:
          Sl(8, e_deletions, e_deletions.return);
          Xu(e_deletions);
          break;
        case 22:
          n = e_deletions.stateNode;
          if (n._visibility & 2) {
            n._visibility &= -3;
            Xu(e_deletions);
          }
          break;
        default:
          Xu(e_deletions);
      }
      e = e.sibling;
    }
  }
  function Zu(e, t) {
    while (cu !== null) {
      let n = cu;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          Sl(8, n, t);
          break;
        case 23:
        case 22:
          if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
            var r = n.memoizedState.cachePool.pool;
            if (r != null) {
              r.refCount++;
            }
          }
          break;
        case 24:
          ja(n.memoizedState.cache);
      }
      r = n.child;
      if (r !== null) {
        r.return = n;
        cu = r;
      } else {
        for (n = e; cu !== null;) {
          r = cu;
          const { sibling, return: _return } = r;
          yu(r);
          if (r === n) {
            cu = null;
            break;
          }
          if (sibling !== null) {
            sibling.return = _return;
            cu = sibling;
            break;
          }
          cu = _return;
        }
      }
    }
  }
  var Qu = {
    getCacheForType: function (e) {
      const t = Ca(ka);
      let n = t.data.get(e);
      if (n === undefined) {
        n = e();
        t.data.set(e, n);
      }
      return n;
    },
    cacheSignal: function () {
      return Ca(ka).controller.signal;
    },
  };
  var $u = typeof WeakMap === `function` ? WeakMap : Map;
  var K = 0;
  var q = null;
  var J = null;
  var Y = 0;
  var X = 0;
  var ed = null;
  var td = false;
  var nd = false;
  var rd = false;
  var id = 0;
  var ad = 0;
  var od = 0;
  var sd = 0;
  var cd = 0;
  var ld = 0;
  var ud = 0;
  var dd = null;
  var fd = null;
  var pd = false;
  var md = 0;
  var hd = 0;
  var gd = Infinity;
  var _d = null;
  var vd = null;
  var yd = 0;
  var bd = null;
  var xd = null;
  var Sd = 0;
  var Cd = 0;
  var wd = null;
  var Td = null;
  var Ed = null;
  var Dd = null;
  var Od = null;
  var kd = 0;
  var Ad = null;
  function jd() {
    if (K & 2 && Y !== 0) {
      return Y & -Y;
    }
    if (
      n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T ===
      null
    ) {
      return bt();
    }
    return Pf();
  }
  function Md() {
    if (ld === 0) {
      if (!(Y & 536870912) || H) {
        var e = it;
        it <<= 1;
        if (!(it & 3932160)) {
          it = 262144;
        }
        ld = e;
      } else {
        ld = 536870912;
      }
    }
    e = ko.current;
    if (e !== null) {
      e.flags |= 32;
    }
    return ld;
  }
  function Nd(e, t) {
    if (t != null) {
      const n = e.stateNode;
      let r = n.ref;
      if (r === null) {
        r = n.ref = Pp(gi(e.memoizedProps, n));
      }
      if (Dd === null) {
        Dd = [];
      }
      Dd.push(t.bind(null, r));
    }
  }
  function Pd(e, t, n) {
    if ((e === q && (X === 2 || X === 9)) || e.cancelPendingCommit !== null) {
      Vd(e, 0);
      Rd(e, Y, ld, false);
    }
    pt(e, n);
    if (!(K & 2 && e === q)) {
      if (e === q) {
        if (!(K & 2)) {
          sd |= n;
        }
        if (ad === 4) {
          Rd(e, Y, ld, false);
        }
      }
      Ef(e);
    }
  }
  function Fd(e, t, n) {
    if (K & 6) {
      throw Error(i(327));
    }
    let r = (!n && !(t & 127) && (t & e.expiredLanes) === 0) || ct(e, t);
    let a = r ? Yd(e, t) : qd(e, t, true);
    let o = r;
    do {
      if (a === 0) {
        if (nd && !r) {
          Rd(e, t, 0, false);
        }
        break;
      }
      n = e.current.alternate;
      if (o && !Ld(n)) {
        a = qd(e, t, false);
        o = false;
      } else {
        if (a === 2) {
          o = t;
          if (e.errorRecoveryDisabledLanes & o) {
            var s = 0;
          } else {
            s = e.pendingLanes & -536870913;
            s = s === 0 ? (s & 536870912 ? 536870912 : 0) : s;
          }
          if (s !== 0) {
            t = s;
            e: {
              const c = e;
              a = dd;
              const l = c.current.memoizedState.isDehydrated;
              if (l) {
                Vd(c, s).flags |= 256;
              }
              s = qd(c, s, false);
              if (s !== 2 && s !== 6) {
                if (rd && !l) {
                  c.errorRecoveryDisabledLanes |= o;
                  sd |= o;
                  a = 4;
                  break e;
                }
                o = fd;
                fd = a;
                if (o !== null) {
                  if (fd === null) {
                    fd = o;
                  } else {
                    fd.push.apply(fd, o);
                  }
                }
              }
              a = s;
            }
            o = false;
            if (a !== 2) {
              continue;
            }
          }
        }
        if (a === 1) {
          Vd(e, 0);
          Rd(e, t, 0, true);
          break;
        }
        e: {
          r = e;
          switch ((o = a)) {
            case 0:
            case 1:
              throw Error(i(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t) {
                break;
              }
            case 6:
              Rd(r, t, ld, !td);
              break e;
            case 2:
              fd = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(i(329));
          }
          if (
            (t & 62914560) === t &&
            ((a = md + 300 - unstable_now()), a > 10)
          ) {
            Rd(r, t, ld, !td);
            if (st(r, 0, true) !== 0) {
              break e;
            }
            Sd = t;
            r.timeoutHandle = gp(
              Id.bind(
                null,
                r,
                n,
                fd,
                _d,
                pd,
                t,
                ld,
                sd,
                ud,
                td,
                o,
                `Throttled`,
                -0,
                0,
              ),
              a,
            );
            break e;
          }
          Id(r, n, fd, _d, pd, t, ld, sd, ud, td, o, null, -0, 0);
        }
        break;
      }
    } while (1);
    Ef(e);
  }
  function Id(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
    e.timeoutHandle = -1;
    let t_subtreeFlags = t.subtreeFlags;
    let h = (a & 335544064) === a;
    d = null;
    if (
      (h || t_subtreeFlags & 8192 || (t_subtreeFlags & 16785408) == 16785408) &&
      ((d = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: true,
        waitingForViewTransition: false,
        unsuspend,
      }),
      (Bl = null),
      Ku(t, a, d),
      h &&
        ((t_subtreeFlags = d),
        (h = e.containerInfo),
        (h = (h.nodeType === 9 ? h : h.ownerDocument).__reactViewTransition),
        h != null &&
          (t_subtreeFlags.count++,
          (t_subtreeFlags.waitingForViewTransition = true),
          (t_subtreeFlags = nh.bind(t_subtreeFlags)),
          h.finished.then(t_subtreeFlags, t_subtreeFlags))),
      (t_subtreeFlags =
        (a & 62914560) === a
          ? md - unstable_now()
          : (a & 4194048) === a
            ? hd - unstable_now()
            : 0),
      (t_subtreeFlags = eh(d, t_subtreeFlags)),
      t_subtreeFlags !== null)
    ) {
      Sd = a;
      e.cancelPendingCommit = t_subtreeFlags(
        nf.bind(null, e, t, a, n, r, i, o, s, c, l, u, d, null, f, p),
      );
      Rd(e, a, o, !l);
    } else {
      nf(e, t, a, n, r, i, o, s, c, l, u, d);
    }
  }
  function Ld(e) {
    let t = e;
    while (true) {
      let n = t.tag;
      if (
        (n === 0 || n === 11 || n === 15) &&
        t.flags & 16384 &&
        ((n = t.updateQueue), n !== null && ((n = n.stores), n !== null))
      ) {
        for (let i of n) {
          const a = i.getSnapshot;
          i = i.value;
          try {
            if (!Br(a(), i)) {
              return false;
            }
          } catch {
            return false;
          }
        }
      }
      n = t.child;
      if (t.subtreeFlags & 16384 && n !== null) {
        n.return = t;
        t = n;
      } else {
        if (t === e) {
          break;
        }
        while (t.sibling === null) {
          if (t.return === null || t.return === e) {
            return true;
          }
          t = t.return;
        }
        t.sibling.return = t.return;
        t = t.sibling;
      }
    }
    return true;
  }
  function Rd(e, t, n, r) {
    t = lt(e, t);
    t &= ~cd;
    t &= ~sd;
    e.suspendedLanes |= t;
    e.pingedLanes &= ~t;
    if (r) {
      e.warmLanes |= t;
    }
    r = e.expirationTimes;
    for (let i = t; i > 0;) {
      const a = 31 - $e(i);
      const o = 1 << a;
      r[a] = -1;
      i &= ~o;
    }
    if (n !== 0) {
      ht(e, n, t);
    }
  }
  function zd() {
    if (K & 6) {
      return true;
    }
    Df(0, false);
    return false;
  }
  function Bd() {
    if (J !== null) {
      if (X === 0) {
        var e = J.return;
      } else {
        e = J;
        ha = ma = null;
        rs(e);
        ro = null;
        io = 0;
        e = J;
      }
      while (e !== null) {
        bl(e.alternate, e);
        e = e.return;
      }
      J = null;
    }
  }
  function Vd(e, t) {
    let e_timeoutHandle = e.timeoutHandle;
    if (e_timeoutHandle !== -1) {
      e.timeoutHandle = -1;
      _p(e_timeoutHandle);
    }
    e_timeoutHandle = e.cancelPendingCommit;
    if (e_timeoutHandle !== null) {
      e.cancelPendingCommit = null;
      e_timeoutHandle();
    }
    Sd = 0;
    Bd();
    q = e;
    J = e_timeoutHandle = Ni(e.current, null);
    Y = t;
    X = 0;
    ed = null;
    td = false;
    nd = ct(e, t);
    rd = false;
    ud = ld = cd = sd = od = ad = 0;
    fd = dd = null;
    pd = false;
    id = lt(e, t);
    Ci();
    return e_timeoutHandle;
  }
  function Hd(e, t) {
    U = null;
    n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.H = pc;
    if (t === qa || t === Ya) {
      t = to();
      X = 3;
    } else if (t === Ja) {
      t = to();
      X = 4;
    } else {
      X =
        t === jc
          ? 8
          : typeof t === `object` && t && typeof t.then === `function`
            ? 6
            : 1;
    }
    ed = t;
    if (J === null) {
      ad = 1;
      Tc(e, Vi(t, e.current));
    }
  }
  function Ud() {
    const ko_current = ko.current;
    if (ko_current === null) {
      return true;
    }
    if ((Y & 4194048) === Y) {
      return Ao === null;
    }
    if ((Y & 62914560) === Y || Y & 536870912) {
      return ko_current === Ao;
    }
    return false;
  }
  function Wd() {
    const n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE_H =
      n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.H;
    n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.H = pc;
    if (
      n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE_H ===
      null
    ) {
      return pc;
    }
    return n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE_H;
  }
  function Gd() {
    const n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE_A =
      n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.A;
    n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.A = Qu;
    return n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE_A;
  }
  function Kd() {
    ad = 4;
    if (!(td || ((Y & 4194048) !== Y && ko.current !== null))) {
      nd = true;
    }
    if (!((!(od & 134217727) && !(sd & 134217727)) || q === null)) {
      Rd(q, Y, ld, false);
    }
  }
  function qd(e, t, n) {
    const r = K;
    K |= 2;
    const i = Wd();
    const a = Gd();
    if (q !== e || Y !== t) {
      _d = null;
      Vd(e, t);
    }
    t = false;
    let o = ad;
    e: do {
      try {
        if (X !== 0 && J !== null) {
          const s = J;
          const c = ed;
          switch (X) {
            case 8:
              Bd();
              o = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              if (ko.current === null) {
                t = true;
              }
              var l = X;
              X = 0;
              ed = null;
              $d(e, s, c, l);
              if (n && nd) {
                o = 0;
                break e;
              }
              break;
            default:
              l = X;
              X = 0;
              ed = null;
              $d(e, s, c, l);
          }
        }
        Jd();
        o = ad;
        break;
      } catch (error) {
        Hd(e, error);
      }
    } while (1);
    if (t) {
      e.shellSuspendCounter++;
    }
    ha = ma = null;
    K = r;
    n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.H = i;
    n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.A = a;
    if (J === null) {
      q = null;
      Y = 0;
      Ci();
    }
    return o;
  }
  function Jd() {
    while (J !== null) {
      Zd(J);
    }
  }
  function Yd(e, t) {
    const n = K;
    K |= 2;
    const r = Wd();
    const a = Gd();
    if (q !== e || Y !== t) {
      _d = null;
      gd = unstable_now() + 500;
      Vd(e, t);
    } else {
      nd = ct(e, t);
    }
    e: do {
      try {
        if (X !== 0 && J !== null) {
          t = J;
          const o = ed;
          t: switch (X) {
            case 1:
              X = 0;
              ed = null;
              $d(e, t, o, 1);
              break;
            case 2:
            case 9:
              if (Za(o)) {
                X = 0;
                ed = null;
                Qd(t);
                break;
              }
              t = function () {
                if (!((X !== 2 && X !== 9) || q !== e)) {
                  X = 7;
                }
                Ef(e);
              };
              o.then(t, t);
              break e;
            case 3:
              X = 7;
              break e;
            case 4:
              X = 5;
              break e;
            case 7:
              if (Za(o)) {
                X = 0;
                ed = null;
                Qd(t);
              } else {
                X = 0;
                ed = null;
                $d(e, t, o, 7);
              }
              break;
            case 5:
              let s = null;
              switch (J.tag) {
                case 26:
                  s = J.memoizedState;
                case 5:
                case 27:
                  const c = J;
                  if (s ? Ym(s) : c.stateNode.complete) {
                    X = 0;
                    ed = null;
                    const l = c.sibling;
                    if (l !== null) {
                      J = l;
                    } else {
                      const u = c.return;
                      if (u === null) {
                        J = null;
                      } else {
                        J = u;
                        ef(u);
                      }
                    }
                    break t;
                  }
              }
              X = 0;
              ed = null;
              $d(e, t, o, 5);
              break;
            case 6:
              X = 0;
              ed = null;
              $d(e, t, o, 6);
              break;
            case 8:
              Bd();
              ad = 6;
              break e;
            default:
              throw Error(i(462));
          }
        }
        Xd();
        break;
      } catch (error) {
        Hd(e, error);
      }
    } while (1);
    ha = ma = null;
    n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.H = r;
    n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.A = a;
    K = n;
    if (J === null) {
      q = null;
      Y = 0;
      Ci();
      return ad;
    }
    return 0;
  }
  function Xd() {
    while (J !== null && !unstable_shouldYield()) {
      Zd(J);
    }
  }
  function Zd(e) {
    const t = dl(e.alternate, e, id);
    e.memoizedProps = e.pendingProps;
    if (t === null) {
      ef(e);
    } else {
      J = t;
    }
  }
  function Qd(e) {
    let t = e;
    const t_alternate = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Gc(t_alternate, t, t.pendingProps, t.type, undefined, Y);
        break;
      case 11:
        t = Gc(t_alternate, t, t.pendingProps, t.type.render, t.ref, Y);
        break;
      case 5:
        rs(t);
        const r = t;
        if (r === na) {
          if (H) {
            ca(r);
            if (r.tag === 5 && r.stateNode != null) {
              V = r.stateNode;
            }
          } else {
            ca(r);
            H = true;
          }
        }
      default:
        bl(t_alternate, t);
        t = J = Pi(t, id);
        t = dl(t_alternate, t, id);
    }
    e.memoizedProps = e.pendingProps;
    if (t === null) {
      ef(e);
    } else {
      J = t;
    }
  }
  function $d(e, t, n, r) {
    ha = ma = null;
    rs(t);
    ro = null;
    io = 0;
    const t_return = t.return;
    try {
      if (Ac(e, t_return, t, n, Y)) {
        ad = 1;
        Tc(e, Vi(n, e.current));
        J = null;
        return;
      }
    } catch (error) {
      if (t_return !== null) {
        J = t_return;
        throw error;
      }
      ad = 1;
      Tc(e, Vi(n, e.current));
      J = null;
      return;
    }
    if (t.flags & 32768) {
      if (H || r === 1) {
        e = true;
      } else if (nd || Y & 536870912) {
        e = false;
      } else {
        e = true;
        td = true;
        if (r === 2 || r === 9 || r === 3 || r === 6) {
          r = ko.current;
          if (r !== null && r.tag === 13) {
            r.flags |= 16384;
          }
        }
      }
      tf(t, e);
    } else {
      ef(t);
    }
  }
  function ef(e) {
    let t = e;
    do {
      if (t.flags & 32768) {
        tf(t, td);
        return;
      }
      e = t.return;
      const n = VlComponent(t.alternate, t, id);
      if (n !== null) {
        J = n;
        return;
      }
      t = t.sibling;
      if (t !== null) {
        J = t;
        return;
      }
      t = e;
      J = e;
    } while (t !== null);
    if (ad === 0) {
      ad = 5;
    }
  }
  function tf(e, t) {
    do {
      let n = yl(e.alternate, e);
      if (n !== null) {
        n.flags &= 32767;
        J = n;
        return;
      }
      n = e.return;
      if (n !== null) {
        n.flags |= 32768;
        n.subtreeFlags = 0;
        n.deletions = null;
      }
      if (!t && ((e = e.sibling), e !== null)) {
        J = e;
        return;
      }
      e = n;
      J = n;
    } while (e !== null);
    ad = 6;
    J = null;
  }
  function nf(e, t, n, r, a, o, s, c, l, u, d, f) {
    e.cancelPendingCommit = null;
    do {
      df();
    } while (yd !== 0);
    if (K & 6) {
      throw Error(i(327));
    }
    if (t !== null) {
      if (t === e.current) {
        throw Error(i(177));
      }
      if (e === q) {
        q = null;
        J = null;
        Y = 0;
      }
      xd = t;
      bd = e;
      Sd = n;
      wd = a;
      Td = r;
      rf(e, t, n, s, c, l, f);
    }
  }
  function rf(e, t, n, r, i, a, o) {
    let s = t.lanes | t.childLanes;
    Cd = s;
    s |= Si;
    mt(e, n, s, r, i, a);
    Dd = null;
    if ((n & 335544064) === n) {
      Od = Pa(e);
      r = 10262;
    } else {
      Od = null;
      r = 10256;
    }
    if ((t.subtreeFlags & r) !== 0 || (t.flags & r) !== 0) {
      e.callbackNode = null;
      e.callbackPriority = 0;
      yf(unstable_NormalPriority, function () {
        ff();
        return null;
      });
    } else {
      e.callbackNode = null;
      e.callbackPriority = 0;
    }
    zl = false;
    r = !!(t.flags & 13878);
    if (t.subtreeFlags & 13878 || r) {
      r = n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T;
      n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T =
        null;
      i = r___DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.p;
      r___DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.p = 2;
      a = K;
      K |= 4;
      try {
        pu(e, t, n);
      } finally {
        K = a;
        r___DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.p = i;
        n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T = r;
      }
    }
    yd = 1;
    if (zl) {
      Ed = Mp(o, e.containerInfo, Od, sf, cf, of, lf, ff, af, null, null);
    } else {
      sf();
      cf();
      lf();
    }
  }
  function af(e) {
    if (yd !== 0) {
      bd.onRecoverableError(e, {
        componentStack: null,
      });
    }
  }
  function of() {
    if (yd === 3) {
      yd = 0;
      Pu(xd, bd);
      yd = 4;
    }
  }
  function sf() {
    if (yd === 1) {
      yd = 0;
      const e = bd;
      const t = xd;
      let n = Sd;
      let r = !!(t.flags & 13878);
      if (t.subtreeFlags & 13878 || r) {
        r = n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T;
        n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T =
          null;
        const i =
          r___DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.p;
        r___DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.p = 2;
        const a = K;
        K |= 4;
        try {
          uu = du = false;
          Au(t, e, n);
          n = cp;
          let o = Kr(e.containerInfo);
          let s = n.focusedElem;
          const c = n.selectionRange;
          if (
            o !== s &&
            s &&
            s.ownerDocument &&
            Gr(s.ownerDocument.documentElement, s)
          ) {
            if (c !== null && qr(s)) {
              const l = c.start;
              let u = c.end;
              if (u === undefined) {
                u = l;
              }
              if (`selectionStart` in s) {
                s.selectionStart = l;
                s.selectionEnd = Math.min(u, s.value.length);
              } else {
                var d = s.ownerDocument || document;
                const f = (d && d.defaultView) || window;
                if (f.getSelection) {
                  var p = f.getSelection();
                  const m = s.textContent.length;
                  let h = Math.min(c.start, m);
                  let g = c.end === undefined ? h : Math.min(c.end, m);
                  if (!p.extend && h > g) {
                    o = g;
                    g = h;
                    h = o;
                  }
                  const _ = Wr(s, h);
                  const v = Wr(s, g);
                  if (
                    _ &&
                    v &&
                    (p.rangeCount !== 1 ||
                      p.anchorNode !== _.node ||
                      p.anchorOffset !== _.offset ||
                      p.focusNode !== v.node ||
                      p.focusOffset !== v.offset)
                  ) {
                    const y = d.createRange();
                    y.setStart(_.node, _.offset);
                    p.removeAllRanges();
                    if (h > g) {
                      p.addRange(y);
                      p.extend(v.node, v.offset);
                    } else {
                      y.setEnd(v.node, v.offset);
                      p.addRange(y);
                    }
                  }
                }
              }
            }
            d = [];
            for (p = s; (p = p.parentNode);) {
              if (p.nodeType === 1) {
                d.push({
                  element: p,
                  left: p.scrollLeft,
                  top: p.scrollTop,
                });
              }
            }
            if (typeof s.focus === `function`) {
              s.focus();
            }
            for (s = 0; s < d.length; s++) {
              const b = d[s];
              b.element.scrollLeft = b.left;
              b.element.scrollTop = b.top;
            }
          }
          gh = !!sp;
          cp = sp = null;
        } finally {
          K = a;
          r___DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.p = i;
          n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T =
            r;
        }
      }
      e.current = t;
      yd = 2;
    }
  }
  function cf() {
    if (yd === 2) {
      yd = 0;
      const e = bd;
      const t = xd;
      let n = !!(t.flags & 8772);
      if (t.subtreeFlags & 8772 || n) {
        n = n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T;
        n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T =
          null;
        const r =
          r___DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.p;
        r___DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.p = 2;
        const i = K;
        K |= 4;
        try {
          hu(e, t.alternate, t);
        } finally {
          K = i;
          r___DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.p = r;
          n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T =
            n;
        }
      }
      yd = 3;
    }
  }
  function lf() {
    if (yd === 4 || yd === 3) {
      yd = 0;
      const e = Ed;
      Ed = null;
      unstable_requestPaint();
      const t = bd;
      let n = xd;
      const r = Sd;
      let i = Td;
      let a = (r & 335544064) === r ? 10262 : 10256;
      if ((n.subtreeFlags & a) !== 0 || (n.flags & a) !== 0) {
        yd = 5;
      } else {
        yd = 0;
        bd = null;
        xd = null;
        uf(t, t.pendingLanes);
      }
      a = t.pendingLanes;
      if (a === 0) {
        vd = null;
      }
      yt(r);
      n = n.stateNode;
      if (Ze && typeof Ze.onCommitFiberRoot === `function`) {
        try {
          Ze.onCommitFiberRoot(
            Xe,
            n,
            undefined,
            (n.current.flags & 128) == 128,
          );
        } catch {}
      }
      if (i !== null) {
        n = n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T;
        a = r___DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.p;
        r___DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.p = 2;
        n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T =
          null;
        try {
          var o = t.onRecoverableError;
          for (var c of i) {
            o(c.value, {
              componentStack: c.stack,
            });
          }
        } finally {
          n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T =
            n;
          r___DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.p = a;
        }
      }
      i = Dd;
      o = Od;
      Od = null;
      if (i !== null && ((Dd = null), o === null && (o = []), e !== null)) {
        for (c = 0; c < i.length; c++) {
          n = i[c](o);
          if (n !== undefined) {
            e.finished.finally(n);
          }
        }
      }
      if (Sd & 3) {
        df();
      }
      Ef(t);
      a = t.pendingLanes;
      if (r & 261930 && a & 42) {
        if (t === Ad) {
          kd++;
        } else {
          kd = 0;
          Ad = t;
        }
      } else {
        kd = 0;
        Ad = null;
      }
      Df(0, false);
    }
  }
  function uf(e, t) {
    if ((e.pooledCacheLanes &= t) === 0) {
      t = e.pooledCache;
      if (t != null) {
        e.pooledCache = null;
        ja(t);
      }
    }
  }
  function df() {
    if (Ed !== null) {
      Ed.skipTransition();
      Ed = null;
    }
    sf();
    cf();
    lf();
    return ff();
  }
  function ff() {
    if (yd !== 5) {
      return false;
    }
    const e = bd;
    const t = Cd;
    Cd = 0;
    let n = yt(Sd);
    const n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE_T =
      n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T;
    const r___DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE_p =
      r___DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.p;
    try {
      r___DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.p =
        n < 32 ? 32 : n;
      n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T =
        null;
      n = wd;
      wd = null;
      const o = bd;
      const s = Sd;
      yd = 0;
      xd = bd = null;
      Sd = 0;
      if (K & 6) {
        throw Error(i(331));
      }
      const c = K;
      K |= 4;
      Yu(o.current);
      Vu(o, o.current, s, n);
      K = c;
      Df(0, false);
      if (Ze && typeof Ze.onPostCommitFiberRoot === `function`) {
        try {
          Ze.onPostCommitFiberRoot(Xe, o);
        } catch {}
      }
      return true;
    } finally {
      r___DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.p =
        r___DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE_p;
      n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T =
        n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE_T;
      uf(e, t);
    }
  }
  function pf(e, t, n) {
    t = Vi(n, t);
    t = Dc(e.stateNode, t, 2);
    e = go(e, t, 2);
    if (e !== null) {
      pt(e, 2);
      Ef(e);
    }
  }
  function Z(e, t, n) {
    if (e.tag === 3) {
      pf(e, e, n);
    } else {
      while (t !== null) {
        if (t.tag === 3) {
          pf(t, e, n);
          break;
        }
        if (t.tag === 1) {
          let r = t.stateNode;
          if (
            typeof t.type.getDerivedStateFromError === `function` ||
            (typeof r.componentDidCatch === `function` &&
              (vd === null || !vd.has(r)))
          ) {
            e = Vi(n, e);
            n = Oc(2);
            r = go(t, n, 2);
            if (r !== null) {
              kc(n, r, t, e);
              pt(r, 2);
              Ef(r);
            }
            break;
          }
        }
        t = t.return;
      }
    }
  }
  function mf(e, cause, n) {
    let e_pingCache = e.pingCache;
    if (e_pingCache === null) {
      e_pingCache = e.pingCache = new $u();
      var i = new Set();
      e_pingCache.set(cause, i);
    } else {
      i = e_pingCache.get(cause);
      if (i === undefined) {
        i = new Set();
        e_pingCache.set(cause, i);
      }
    }
    if (!i.has(n)) {
      rd = true;
      i.add(n);
      e = hf.bind(null, e, cause, n);
      cause.then(e, e);
    }
  }
  function hf(e, t, n) {
    const e_pingCache = e.pingCache;
    if (e_pingCache !== null) {
      e_pingCache.delete(t);
    }
    e.pingedLanes |= e.suspendedLanes & n;
    e.warmLanes &= ~n;
    if (q === e && (Y & n) === n) {
      if (
        ad === 4 ||
        (ad === 3 && (Y & 62914560) === Y && unstable_now() - md < 300)
      ) {
        if (K & 2) {
          cd |= n;
        } else {
          Vd(e, 0);
        }
      } else {
        cd |= n;
      }
      if (ud === Y) {
        ud = 0;
      }
    }
    Ef(e);
  }
  function gf(e, t) {
    if (t === 0) {
      t = dt();
    }
    e = Ei(e, t);
    if (e !== null) {
      pt(e, t);
      Ef(e);
    }
  }
  function _f(e) {
    const e_memoizedState = e.memoizedState;
    let n = 0;
    if (e_memoizedState !== null) {
      n = e_memoizedState.retryLane;
    }
    gf(e, n);
  }
  function vf(e, t) {
    let n = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var r = e.stateNode;
        const a = e.memoizedState;
        if (a !== null) {
          n = a.retryLane;
        }
        break;
      case 19:
        r = e.stateNode;
        break;
      case 22:
        r = e.stateNode._retryCache;
        break;
      default:
        throw Error(i(314));
    }
    if (r !== null) {
      r.delete(t);
    }
    gf(e, n);
  }
  function yf(unstable_NormalPriority, t) {
    return unstable_scheduleCallback(unstable_NormalPriority, t);
  }
  var bf = null;
  var xf = null;
  var Sf = false;
  var Cf = false;
  var wf = false;
  var Tf = 0;
  function Ef(e) {
    if (e !== xf && e.next === null) {
      if (xf === null) {
        xf = e;
        bf = e;
      } else {
        xf = xf.next = e;
      }
    }
    Cf = true;
    if (!Sf) {
      Sf = true;
      Nf();
    }
  }
  function Df(e, t) {
    if (!wf && Cf) {
      wf = true;
      do {
        var n = false;
        for (let r = bf; r !== null;) {
          if (!t) {
            if (e !== 0) {
              const i = r.pendingLanes;
              if (i === 0) {
                var a = 0;
              } else {
                const { suspendedLanes, pingedLanes } = r;
                a = (1 << (31 - $e(42 | e) + 1)) - 1;
                a &= i & ~(suspendedLanes & ~pingedLanes);
                a = a & 201326741 ? (a & 201326741) | 1 : a ? a | 2 : 0;
              }
              if (a !== 0) {
                n = true;
                Mf(r, a);
              }
            } else {
              a = Y;
              a = st(
                r,
                r === q ? a : 0,
                r.cancelPendingCommit !== null || r.timeoutHandle !== -1,
              );
              if (!(!(a & 3) || ct(r, a))) {
                n = true;
                Mf(r, a);
              }
            }
          }
          r = r.next;
        }
      } while (n);
      wf = false;
    }
  }
  function Of() {
    kf();
  }
  function kf() {
    Sf = false;
    Cf = false;
    let e = 0;
    if (Tf !== 0 && hp()) {
      e = Tf;
    }
    const t = unstable_now();
    let n = null;
    for (let r = bf; r !== null;) {
      const i = r.next;
      const a = Af(r, t);
      if (a === 0) {
        r.next = null;
        if (n === null) {
          bf = i;
        } else {
          n.next = i;
        }
        if (i === null) {
          xf = n;
        }
      } else {
        n = r;
        if (e !== 0 || a & 3) {
          Cf = true;
        }
      }
      r = i;
    }
    if (!(yd !== 0 && yd !== 5)) {
      Df(e, false);
    }
    if (Tf !== 0) {
      Tf = 0;
    }
  }
  function Af(e, t) {
    let e_suspendedLanes = e.suspendedLanes;
    let e_pingedLanes = e.pingedLanes;
    const e_expirationTimes = e.expirationTimes;
    for (let a = e.pendingLanes & -62914561; a > 0;) {
      const o = 31 - $e(a);
      const s = 1 << o;
      const c = e_expirationTimes[o];
      if (c === -1) {
        if ((s & e_suspendedLanes) === 0 || (s & e_pingedLanes) !== 0) {
          e_expirationTimes[o] = ut(s, t);
        }
      } else if (c <= t) {
        e.expiredLanes |= s;
      }
      a &= ~s;
    }
    t = q;
    e_suspendedLanes = Y;
    e_suspendedLanes = st(
      e,
      e === t ? e_suspendedLanes : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1,
    );
    e_pingedLanes = e.callbackNode;
    if (
      e_suspendedLanes === 0 ||
      (e === t && (X === 2 || X === 9)) ||
      e.cancelPendingCommit !== null
    ) {
      if (e_pingedLanes !== null && e_pingedLanes !== null) {
        unstable_cancelCallback(e_pingedLanes);
      }
      e.callbackNode = null;
      return (e.callbackPriority = 0);
    }
    if (!(e_suspendedLanes & 3) || ct(e, e_suspendedLanes)) {
      t = e_suspendedLanes & -e_suspendedLanes;
      if (t === e.callbackPriority) {
        return t;
      }
      if (e_pingedLanes !== null) {
        unstable_cancelCallback(e_pingedLanes);
      }
      switch (yt(e_suspendedLanes)) {
        case 2:
        case 8:
          e_suspendedLanes = unstable_UserBlockingPriority;
          break;
        case 32:
          e_suspendedLanes = unstable_NormalPriority;
          break;
        case 268435456:
          e_suspendedLanes = unstable_IdlePriority;
          break;
        default:
          e_suspendedLanes = unstable_NormalPriority;
      }
      e_pingedLanes = jf.bind(null, e);
      e_suspendedLanes = unstable_scheduleCallback(
        e_suspendedLanes,
        e_pingedLanes,
      );
      e.callbackPriority = t;
      e.callbackNode = e_suspendedLanes;
      return t;
    }
    if (e_pingedLanes !== null && e_pingedLanes !== null) {
      unstable_cancelCallback(e_pingedLanes);
    }
    e.callbackPriority = 2;
    e.callbackNode = null;
    return 2;
  }
  function jf(e, t) {
    if (yd !== 0 && yd !== 5) {
      e.callbackNode = null;
      e.callbackPriority = 0;
      return null;
    }
    const e_callbackNode = e.callbackNode;
    if (df() && e.callbackNode !== e_callbackNode) {
      return null;
    }
    let r = Y;
    r = st(
      e,
      e === q ? r : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1,
    );
    if (r === 0) {
      return null;
    }
    Fd(e, r, t);
    Af(e, unstable_now());
    if (e.callbackNode != null && e.callbackNode === e_callbackNode) {
      return jf.bind(null, e);
    }
    return null;
  }
  function Mf(e, t) {
    if (df()) {
      return null;
    }
    Fd(e, t, true);
  }
  function Nf() {
    bp(function () {
      if (K & 6) {
        unstable_scheduleCallback(unstable_ImmediatePriority, Of);
      } else {
        kf();
      }
    });
  }
  function Pf() {
    if (Tf === 0) {
      let e = La;
      if (e === 0) {
        e = rt;
        rt <<= 1;
        if (!(rt & 261888)) {
          rt = 256;
        }
      }
      Tf = e;
    }
    return Tf;
  }
  function Ff(e) {
    if (e == null || typeof e === `symbol` || typeof e === `boolean`) {
      return null;
    }
    if (typeof e === `function`) {
      return e;
    }
    return gn(e);
  }
  function If(e, t, n, r, currentTarget) {
    if (t === `submit` && n && n.stateNode === currentTarget) {
      let a = Ff((currentTarget[wt] || null).action);
      let o = r.submitter;
      if (o) {
        t = (t = o[wt] || null)
          ? Ff(t.formAction)
          : o.getAttribute(`formAction`);
        if (t !== null) {
          a = t;
          o = null;
        }
      }
      const s = new Rn(`action`, `action`, null, r, currentTarget);
      e.push({
        event: s,
        listeners: [
          {
            instance: null,
            listener: function () {
              if (r.defaultPrevented) {
                if (Tf !== 0) {
                  var e = new FormData(currentTarget, o);
                  $s(
                    n,
                    {
                      pending: true,
                      data: e,
                      method: currentTarget.method,
                      action: a,
                    },
                    null,
                    e,
                  );
                }
              } else {
                if (typeof a === `function`) {
                  s.preventDefault();
                  e = new FormData(currentTarget, o);
                  $s(
                    n,
                    {
                      pending: true,
                      data: e,
                      method: currentTarget.method,
                      action: a,
                    },
                    a,
                    e,
                  );
                }
              }
            },
            currentTarget,
          },
        ],
      });
    }
  }
  for (const Rf of pi) {
    mi(Rf.toLowerCase(), `on${Rf[0].toUpperCase() + Rf.slice(1)}`);
  }
  mi(ai, `onAnimationEnd`);
  mi(oi, `onAnimationIteration`);
  mi(si, `onAnimationStart`);
  mi(`dblclick`, `onDoubleClick`);
  mi(`focusin`, `onFocus`);
  mi(`focusout`, `onBlur`);
  mi(ci, `onTransitionRun`);
  mi(li, `onTransitionStart`);
  mi(ui, `onTransitionCancel`);
  mi(di, `onTransitionEnd`);
  Vt(`onMouseEnter`, [`mouseout`, `mouseover`]);
  Vt(`onMouseLeave`, [`mouseout`, `mouseover`]);
  Vt(`onPointerEnter`, [`pointerout`, `pointerover`]);
  Vt(`onPointerLeave`, [`pointerout`, `pointerover`]);
  Bt(
    `onChange`,
    `change click focusin focusout input keydown keyup selectionchange`.split(
      ` `,
    ),
  );
  Bt(
    `onSelect`,
    `focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(
      ` `,
    ),
  );
  Bt(`onBeforeInput`, [`compositionend`, `keypress`, `textInput`, `paste`]);
  Bt(
    `onCompositionEnd`,
    `compositionend focusout keydown keypress keyup mousedown`.split(` `),
  );
  Bt(
    `onCompositionStart`,
    `compositionstart focusout keydown keypress keyup mousedown`.split(` `),
  );
  Bt(
    `onCompositionUpdate`,
    `compositionupdate focusout keydown keypress keyup mousedown`.split(` `),
  );
  var zf =
    `abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(
      ` `,
    );
  var Bf = new Set(
    `beforetoggle cancel close invalid load scroll scrollend toggle`
      .split(` `)
      .concat(zf),
  );
  function Vf(e, t) {
    t = !!(t & 4);
    for (let r of e) {
      const i = r.event;
      r = r.listeners;
      e: {
        let a;
        if (t) {
          for (var o = r.length - 1; o >= 0; o--) {
            var s = r[o];
            var c = s.instance;
            var l = s.currentTarget;
            s = s.listener;
            if (c !== a && i.isPropagationStopped()) {
              break e;
            }
            a = s;
            i.currentTarget = l;
            try {
              a(i);
            } catch (error) {
              yi(error);
            }
            i.currentTarget = null;
            a = c;
          }
        } else {
          for (o = 0; o < r.length; o++) {
            s = r[o];
            c = s.instance;
            l = s.currentTarget;
            s = s.listener;
            if (c !== a && i.isPropagationStopped()) {
              break e;
            }
            a = s;
            i.currentTarget = l;
            try {
              a(i);
            } catch (error) {
              yi(error);
            }
            i.currentTarget = null;
            a = c;
          }
        }
      }
    }
  }
  function Q(e, t) {
    let n = t[Et];
    if (n === undefined) {
      n = t[Et] = new Set();
    }
    const r = `${e}__bubble`;
    if (!n.has(r)) {
      Gf(t, e, 2, false);
      n.add(r);
    }
  }
  function Hf(e, t, n) {
    let r = 0;
    if (t) {
      r |= 4;
    }
    Gf(n, e, r, t);
  }
  var Uf = `_reactListening${Math.random().toString(36).slice(2)}`;
  function Wf(e) {
    if (!e[Uf]) {
      e[Uf] = true;
      set_1.forEach((t) => {
        if (t !== `selectionchange`) {
          if (!Bf.has(t)) {
            Hf(t, false, e);
          }
          Hf(t, true, e);
        }
      });
      const t = e.nodeType === 9 ? e : e.ownerDocument;
      if (!(t === null || t[Uf])) {
        t[Uf] = true;
        Hf(`selectionchange`, false, t);
      }
    }
  }
  function Gf(e, t, n, r) {
    switch (Ch(t)) {
      case 2:
        var passive = _h;
        break;
      case 8:
        passive = vh;
        break;
      default:
        passive = yh;
    }
    n = passive.bind(null, t, n, e);
    passive = undefined;
    if (!(!Dn || (t !== `touchstart` && t !== `touchmove` && t !== `wheel`))) {
      passive = true;
    }
    if (r) {
      if (passive === undefined) {
        e.addEventListener(t, n, true);
      } else {
        e.addEventListener(t, n, {
          capture: true,
          passive,
        });
      }
    } else if (passive === undefined) {
      e.addEventListener(t, n, false);
    } else {
      e.addEventListener(t, n, {
        passive,
      });
    }
  }
  function Kf(e, t, n, r, i) {
    let a = r;
    if (!(t & 1) && !(t & 2) && r !== null) {
      e: while (true) {
        if (r === null) {
          return;
        }
        let s = r.tag;
        if (s === 3 || s === 4) {
          let c = r.stateNode.containerInfo;
          if (c === i) {
            break;
          }
          if (s === 4) {
            for (s = r.return; s !== null;) {
              var l = s.tag;
              if ((l === 3 || l === 4) && s.stateNode.containerInfo === i) {
                return;
              }
              s = s.return;
            }
          }
          while (c !== null) {
            s = Mt(c);
            if (s === null) {
              return;
            }
            l = s.tag;
            if (l === 5 || l === 6 || l === 26 || l === 27) {
              a = s;
              r = s;
              continue e;
            }
            c = c.parentNode;
          }
        }
        r = r.return;
      }
    }
    wn(function () {
      const r = a;
      const i = yn(n);
      const s = [];
      e: {
        var c = map.get(e);
        if (c !== undefined) {
          var l = Rn;
          var u = e;
          switch (e) {
            case `keypress`:
              if (Nn(n) === 0) {
                break e;
              }
            case `keydown`:
            case `keyup`:
              l = nr;
              break;
            case `focusin`:
              u = `focus`;
              l = qn;
              break;
            case `focusout`:
              u = `blur`;
              l = qn;
              break;
            case `beforeblur`:
            case `afterblur`:
              l = qn;
              break;
            case `click`:
              if (n.button === 2) {
                break e;
              }
            case `auxclick`:
            case `dblclick`:
            case `mousedown`:
            case `mousemove`:
            case `mouseup`:
            case `mouseout`:
            case `mouseover`:
            case `contextmenu`:
              l = Gn;
              break;
            case `drag`:
            case `dragend`:
            case `dragenter`:
            case `dragexit`:
            case `dragleave`:
            case `dragover`:
            case `dragstart`:
            case `drop`:
              l = Kn;
              break;
            case `touchcancel`:
            case `touchend`:
            case `touchmove`:
            case `touchstart`:
              l = ar;
              break;
            case ai:
            case oi:
            case si:
              l = Jn;
              break;
            case di:
              l = or;
              break;
            case `scroll`:
            case `scrollend`:
              l = Bn;
              break;
            case `wheel`:
              l = sr;
              break;
            case `copy`:
            case `cut`:
            case `paste`:
              l = Yn;
              break;
            case `gotpointercapture`:
            case `lostpointercapture`:
            case `pointercancel`:
            case `pointerdown`:
            case `pointermove`:
            case `pointerout`:
            case `pointerover`:
            case `pointerup`:
              l = rr;
              break;
            case `submit`:
              l = ir;
              break;
            case `toggle`:
            case `beforetoggle`:
              l = cr;
          }
          var d = !!(t & 4);
          var f = !d && (e === `scroll` || e === `scrollend`);
          var p = d ? (c === null ? null : `${c}Capture`) : c;
          d = [];
          var h;
          for (var m = r; m !== null;) {
            var g = m;
            h = g.stateNode;
            g = g.tag;
            if (
              !((g !== 5 && g !== 26 && g !== 27) || h === null || p === null)
            ) {
              g = Tn(m, p);
              if (g != null) {
                d.push(qf(m, g, h));
              }
            }
            if (f) {
              break;
            }
            m = m.return;
          }
          if (d.length > 0) {
            c = new l(c, u, null, n, i);
            s.push({
              event: c,
              listeners: d,
            });
          }
        }
      }
      if (!(t & 7)) {
        e: {
          l = e === `mouseover` || e === `pointerover`;
          c = e === `mouseout` || e === `pointerout`;
          if (
            l &&
            n !== vn &&
            (u = n.relatedTarget || n.fromElement) &&
            (Mt(u) || u[Tt])
          ) {
            break e;
          }
          if (c || l) {
            u =
              i.window === i
                ? i
                : (l = i.ownerDocument)
                  ? l.defaultView || l.parentWindow
                  : window;
            if (c) {
              l = n.relatedTarget || n.toElement;
              c = r;
              l = l ? Mt(l) : null;
              if (
                l !== null &&
                ((f = o(l)),
                (d = l.tag),
                l !== f || (d !== 5 && d !== 27 && d !== 6))
              ) {
                l = null;
              }
            } else {
              c = null;
              l = r;
            }
            if (c !== l) {
              d = Gn;
              g = `onMouseLeave`;
              p = `onMouseEnter`;
              m = `mouse`;
              if (e === `pointerout` || e === `pointerover`) {
                d = rr;
                g = `onPointerLeave`;
                p = `onPointerEnter`;
                m = `pointer`;
              }
              f = c == null ? u : Pt(c);
              h = l == null ? u : Pt(l);
              u = new d(g, `${m}leave`, c, n, i);
              u.target = f;
              u.relatedTarget = h;
              g = null;
              if (Mt(i) === r) {
                d = new d(p, `${m}enter`, l, n, i);
                d.target = h;
                d.relatedTarget = f;
                g = d;
              }
              f = g;
              d = c && l ? T(c, l, Yf) : null;
              if (c !== null) {
                Xf(s, u, c, d, false);
              }
              if (l !== null && f !== null) {
                Xf(s, f, l, d, true);
              }
            }
          }
        }
        e: {
          c = r ? Pt(r) : window;
          l = c.nodeName && c.nodeName.toLowerCase();
          if (l === `select` || (l === `input` && c.type === `file`)) {
            var _ = Or;
          } else if (Sr(c)) {
            if (kr) {
              _ = Rr;
            } else {
              _ = Ir;
              var v = Fr;
            }
          } else {
            l = c.nodeName;
            if (
              !l ||
              l.toLowerCase() !== `input` ||
              (c.type !== `checkbox` && c.type !== `radio`)
            ) {
              if (r && pn(r.elementType)) {
                _ = Or;
              }
            } else {
              _ = Lr;
            }
          }
          if ((_ &&= _(e, r))) {
            Cr(s, _, n, i);
            break e;
          }
          if (v) {
            v(e, c, r);
          }
        }
        v = r ? Pt(r) : window;
        switch (e) {
          case `focusin`:
            if (Sr(v) || v.contentEditable === `true`) {
              Yr = v;
              Xr = r;
              Zr = null;
            }
            break;
          case `focusout`:
            Yr = null;
            Xr = null;
            Zr = null;
            break;
          case `mousedown`:
            Qr = true;
            break;
          case `contextmenu`:
          case `mouseup`:
          case `dragend`:
            Qr = false;
            $r(s, n, i);
            break;
          case `selectionchange`:
            if (Jr) {
              break;
            }
          case `keydown`:
          case `keyup`:
            $r(s, n, i);
        }
        let y;
        if (ur) {
          e: {
            switch (e) {
              case `compositionstart`:
                var b = `onCompositionStart`;
                break e;
              case `compositionend`:
                b = `onCompositionEnd`;
                break e;
              case `compositionupdate`:
                b = `onCompositionUpdate`;
                break e;
            }
            b = undefined;
          }
        } else {
          if (vr) {
            if (gr(e, n)) {
              b = `onCompositionEnd`;
            }
          } else if (e === `keydown` && n.keyCode === 229) {
            b = `onCompositionStart`;
          }
        }
        if (b) {
          if (pr && n.locale !== `ko`) {
            if (vr || b !== `onCompositionStart`) {
              if (b === `onCompositionEnd` && vr) {
                y = Mn();
              }
            } else {
              kn = i;
              An = `value` in kn ? kn.value : kn.textContent;
              vr = true;
            }
          }
          v = Jf(r, b);
          if (v.length > 0) {
            b = new Xn(b, e, null, n, i);
            s.push({
              event: b,
              listeners: v,
            });
            if (y) {
              b.data = y;
            } else {
              y = _r(n);
              if (y !== null) {
                b.data = y;
              }
            }
          }
        }
        if ((y = fr ? yr(e, n) : br(e, n))) {
          b = Jf(r, `onBeforeInput`);
          if (b.length > 0) {
            v = new Xn(`onBeforeInput`, `beforeinput`, null, n, i);
            s.push({
              event: v,
              listeners: b,
            });
            v.data = y;
          }
        }
        If(s, e, r, n, i);
      }
      Vf(s, t);
    });
  }
  function qf(e, listener, currentTarget) {
    return {
      instance: e,
      listener,
      currentTarget,
    };
  }
  function Jf(e, t) {
    const n = `${t}Capture`;
    const r = [];
    while (e !== null) {
      let i = e;
      const a = i.stateNode;
      i = i.tag;
      if (!((i !== 5 && i !== 26 && i !== 27) || a === null)) {
        i = Tn(e, n);
        if (i != null) {
          r.unshift(qf(e, i, a));
        }
        i = Tn(e, t);
        if (i != null) {
          r.push(qf(e, i, a));
        }
      }
      if (e.tag === 3) {
        return r;
      }
      e = e.return;
    }
    return [];
  }
  function Yf(e) {
    if (e === null) {
      return null;
    }
    do {
      e = e.return;
    } while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Xf(e, t, n, r, i) {
    const t__reactName = t._reactName;
    const o = [];
    while (n !== null && n !== r) {
      let s = n;
      let c = s.alternate;
      let l = s.stateNode;
      s = s.tag;
      if (c !== null && c === r) {
        break;
      }
      if (!((s !== 5 && s !== 26 && s !== 27) || l === null)) {
        c = l;
        if (i) {
          l = Tn(n, t__reactName);
          if (l != null) {
            o.unshift(qf(n, l, c));
          }
        } else if (!i) {
          l = Tn(n, t__reactName);
          if (l != null) {
            o.push(qf(n, l, c));
          }
        }
      }
      n = n.return;
    }
    if (o.length !== 0) {
      e.push({
        event: t,
        listeners: o,
      });
    }
  }
  var Zf = /\r\n?/g;
  var Qf = /\u0000|\uFFFD/g;
  function $f(e) {
    return (typeof e === `string` ? e : `${e}`)
      .replace(
        Zf,
        `
`,
      )
      .replace(Qf, ``);
  }
  function ep(e, t) {
    t = $f(t);
    return $f(e) === t;
  }
  function $(e, t, n, r, a, o) {
    switch (n) {
      case `children`:
        if (typeof r === `string`) {
          if (!(t === `body` || (t === `textarea` && r === ``))) {
            ln(e, r);
          }
        } else if (typeof r === `number` || typeof r === `bigint`) {
          if (t !== `body`) {
            ln(e, `${r}`);
          }
        } else {
          return;
        }
        break;
      case `className`:
        qt(e, `class`, r);
        break;
      case `tabIndex`:
        qt(e, `tabindex`, r);
        break;
      case `dir`:
      case `role`:
      case `viewBox`:
      case `width`:
      case `height`:
        qt(e, n, r);
        break;
      case `style`:
        fn(e, r, o);
        return;
      case `data`:
        if (t !== `object`) {
          qt(e, `data`, r);
          break;
        }
      case `src`:
      case `href`:
        if (
          (r === `` && (t !== `a` || n !== `href`)) ||
          r == null ||
          typeof r === `function` ||
          typeof r === `symbol` ||
          typeof r === `boolean`
        ) {
          e.removeAttribute(n);
          break;
        }
        r = gn(r);
        e.setAttribute(n, r);
        break;
      case `action`:
      case `formAction`:
        if (typeof r === `function`) {
          e.setAttribute(
            n,
            `javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`,
          );
          break;
        }
        if (typeof o === `function`) {
          if (n === `formAction`) {
            if (t !== `input`) {
              $(e, t, `name`, a.name, a, null);
            }
            $(e, t, `formEncType`, a.formEncType, a, null);
            $(e, t, `formMethod`, a.formMethod, a, null);
            $(e, t, `formTarget`, a.formTarget, a, null);
          } else {
            $(e, t, `encType`, a.encType, a, null);
            $(e, t, `method`, a.method, a, null);
            $(e, t, `target`, a.target, a, null);
          }
        }
        if (r == null || typeof r === `symbol` || typeof r === `boolean`) {
          e.removeAttribute(n);
          break;
        }
        r = gn(r);
        e.setAttribute(n, r);
        break;
      case `onClick`:
        if (r != null) {
          e.onclick = unsuspend;
        }
        return;
      case `onScroll`:
        if (r != null) {
          Q(`scroll`, e);
        }
        return;
      case `onScrollEnd`:
        if (r != null) {
          Q(`scrollend`, e);
        }
        return;
      case `dangerouslySetInnerHTML`:
        if (r != null) {
          if (typeof r !== `object` || !(`__html` in r)) {
            throw Error(i(61));
          }
          n = r.__html;
          if (n != null) {
            if (a.children != null) {
              throw Error(i(60));
            }
            if (o?.__html !== n) {
              e.innerHTML = n;
            }
          }
        }
        break;
      case `multiple`:
        e.multiple = r && typeof r !== `function` && typeof r !== `symbol`;
        break;
      case `muted`:
        e.muted = r && typeof r !== `function` && typeof r !== `symbol`;
        break;
      case `suppressContentEditableWarning`:
      case `suppressHydrationWarning`:
      case `defaultValue`:
      case `defaultChecked`:
      case `innerHTML`:
      case `ref`:
      case `autoFocus`:
        break;
      case `xlinkHref`:
        if (
          r == null ||
          typeof r === `function` ||
          typeof r === `boolean` ||
          typeof r === `symbol`
        ) {
          e.removeAttribute(`xlink:href`);
          break;
        }
        n = gn(r);
        e.setAttributeNS(`http://www.w3.org/1999/xlink`, `xlink:href`, n);
        break;
      case `contentEditable`:
      case `spellCheck`:
      case `draggable`:
      case `value`:
      case `autoReverse`:
      case `externalResourcesRequired`:
      case `focusable`:
      case `preserveAlpha`:
        if (r != null && typeof r !== `function` && typeof r !== `symbol`) {
          e.setAttribute(n, r);
        } else {
          e.removeAttribute(n);
        }
        break;
      case `inert`:
      case `allowFullScreen`:
      case `async`:
      case `autoPlay`:
      case `controls`:
      case `credentialless`:
      case `default`:
      case `defer`:
      case `disabled`:
      case `disablePictureInPicture`:
      case `disableRemotePlayback`:
      case `formNoValidate`:
      case `hidden`:
      case `loop`:
      case `noModule`:
      case `noValidate`:
      case `open`:
      case `playsInline`:
      case `readOnly`:
      case `required`:
      case `reversed`:
      case `scoped`:
      case `seamless`:
      case `itemScope`:
        if (r && typeof r !== `function` && typeof r !== `symbol`) {
          e.setAttribute(n, ``);
        } else {
          e.removeAttribute(n);
        }
        break;
      case `capture`:
      case `download`:
        if (r === true) {
          e.setAttribute(n, ``);
        } else if (
          r !== false &&
          r != null &&
          typeof r !== `function` &&
          typeof r !== `symbol`
        ) {
          e.setAttribute(n, r);
        } else {
          e.removeAttribute(n);
        }
        break;
      case `cols`:
      case `rows`:
      case `size`:
      case `span`:
        if (
          r != null &&
          typeof r !== `function` &&
          typeof r !== `symbol` &&
          !isNaN(r) &&
          r >= 1
        ) {
          e.setAttribute(n, r);
        } else {
          e.removeAttribute(n);
        }
        break;
      case `rowSpan`:
      case `start`:
        if (
          r == null ||
          typeof r === `function` ||
          typeof r === `symbol` ||
          isNaN(r)
        ) {
          e.removeAttribute(n);
        } else {
          e.setAttribute(n, r);
        }
        break;
      case `popover`:
        Q(`beforetoggle`, e);
        Q(`toggle`, e);
        B(e, `popover`, r);
        break;
      case `xlinkActuate`:
        Jt(e, `http://www.w3.org/1999/xlink`, `xlink:actuate`, r);
        break;
      case `xlinkArcrole`:
        Jt(e, `http://www.w3.org/1999/xlink`, `xlink:arcrole`, r);
        break;
      case `xlinkRole`:
        Jt(e, `http://www.w3.org/1999/xlink`, `xlink:role`, r);
        break;
      case `xlinkShow`:
        Jt(e, `http://www.w3.org/1999/xlink`, `xlink:show`, r);
        break;
      case `xlinkTitle`:
        Jt(e, `http://www.w3.org/1999/xlink`, `xlink:title`, r);
        break;
      case `xlinkType`:
        Jt(e, `http://www.w3.org/1999/xlink`, `xlink:type`, r);
        break;
      case `xmlBase`:
        Jt(e, `http://www.w3.org/XML/1998/namespace`, `xml:base`, r);
        break;
      case `xmlLang`:
        Jt(e, `http://www.w3.org/XML/1998/namespace`, `xml:lang`, r);
        break;
      case `xmlSpace`:
        Jt(e, `http://www.w3.org/XML/1998/namespace`, `xml:space`, r);
        break;
      case `is`:
        B(e, `is`, r);
        break;
      case `innerText`:
      case `textContent`:
        return;
      default:
        if (
          !(n.length > 2) ||
          (n[0] !== `o` && n[0] !== `O`) ||
          (n[1] !== `n` && n[1] !== `N`)
        ) {
          n = mn.get(n) || n;
          B(e, n, r);
        } else {
          return;
        }
    }
    z = true;
  }
  function tp(e, t, n, r, a, o) {
    switch (n) {
      case `style`:
        fn(e, r, o);
        return;
      case `dangerouslySetInnerHTML`:
        if (r != null) {
          if (typeof r !== `object` || !(`__html` in r)) {
            throw Error(i(61));
          }
          n = r.__html;
          if (n != null) {
            if (a.children != null) {
              throw Error(i(60));
            }
            if (o?.__html !== n) {
              e.innerHTML = n;
            }
          }
        }
        break;
      case `children`:
        if (typeof r === `string`) {
          ln(e, r);
        } else if (typeof r === `number` || typeof r === `bigint`) {
          ln(e, `${r}`);
        } else {
          return;
        }
        break;
      case `onScroll`:
        if (r != null) {
          Q(`scroll`, e);
        }
        return;
      case `onScrollEnd`:
        if (r != null) {
          Q(`scrollend`, e);
        }
        return;
      case `onClick`:
        if (r != null) {
          e.onclick = unsuspend;
        }
        return;
      case `suppressContentEditableWarning`:
      case `suppressHydrationWarning`:
      case `innerHTML`:
      case `ref`:
      case `innerText`:
      case `textContent`:
        return;
      default:
        if (!zt.hasOwnProperty(n)) {
          e: {
            if (
              n[0] === `o` &&
              n[1] === `n` &&
              ((a = n.endsWith(`Capture`)),
              (o = n.slice(2, a ? n.length - 7 : undefined)),
              (t = e[wt] || null),
              (t = t == null ? null : t[n]),
              typeof t === `function` && e.removeEventListener(o, t, a),
              typeof r === `function`)
            ) {
              if (typeof t !== `function` && t !== null) {
                if (n in e) {
                  e[n] = null;
                } else if (e.hasAttribute(n)) {
                  e.removeAttribute(n);
                }
              }
              e.addEventListener(o, r, a);
              break e;
            }
            z = true;
            if (n in e) {
              e[n] = r;
            } else if (r === true) {
              e.setAttribute(n, ``);
            } else {
              B(e, n, r);
            }
          }
        }
        return;
    }
    z = true;
  }
  function np(e, t, n) {
    switch (t) {
      case `div`:
      case `span`:
      case `svg`:
      case `path`:
      case `a`:
      case `g`:
      case `p`:
      case `li`:
        break;
      case `img`:
        Q(`error`, e);
        Q(`load`, e);
        var r = false;
        var a = false;
        var o;
        for (o in n) {
          if (n.hasOwnProperty(o)) {
            var s = n[o];
            if (s != null) {
              switch (o) {
                case `src`:
                  r = true;
                  break;
                case `srcSet`:
                  a = true;
                  break;
                case `children`:
                case `dangerouslySetInnerHTML`:
                  throw Error(i(137, t));
                default:
                  $(e, t, o, s, n, null);
              }
            }
          }
        }
        if (a) {
          $(e, t, `srcSet`, n.srcSet, n, null);
        }
        if (r) {
          $(e, t, `src`, n.src, n, null);
        }
        return;
      case `input`:
        Q(`invalid`, e);
        var c = (o = s = a = null);
        var l = null;
        var u = null;
        for (r in n) {
          if (n.hasOwnProperty(r)) {
            var d = n[r];
            if (d != null) {
              switch (r) {
                case `name`:
                  a = d;
                  break;
                case `type`:
                  s = d;
                  break;
                case `checked`:
                  l = d;
                  break;
                case `defaultChecked`:
                  u = d;
                  break;
                case `value`:
                  o = d;
                  break;
                case `defaultValue`:
                  c = d;
                  break;
                case `children`:
                case `dangerouslySetInnerHTML`:
                  if (d != null) {
                    throw Error(i(137, t));
                  }
                  break;
                default:
                  $(e, t, r, d, n, null);
              }
            }
          }
        }
        rn(e, o, c, l, u, s, a, false);
        return;
      case `select`:
        Q(`invalid`, e);
        r = s = o = null;
        for (a in n) {
          if (n.hasOwnProperty(a) && ((c = n[a]), c != null)) {
            switch (a) {
              case `value`:
                o = c;
                break;
              case `defaultValue`:
                s = c;
                break;
              case `multiple`:
                r = c;
              default:
                $(e, t, a, c, n, null);
            }
          }
        }
        t = o;
        n = s;
        e.multiple = !!r;
        if (t == null) {
          if (n != null) {
            on(e, !!r, n, true);
          }
        } else {
          on(e, !!r, t, false);
        }
        return;
      case `textarea`:
        Q(`invalid`, e);
        o = a = r = null;
        for (s in n) {
          if (n.hasOwnProperty(s) && ((c = n[s]), c != null)) {
            switch (s) {
              case `value`:
                r = c;
                break;
              case `defaultValue`:
                a = c;
                break;
              case `children`:
                o = c;
                break;
              case `dangerouslySetInnerHTML`:
                if (c != null) {
                  throw Error(i(91));
                }
                break;
              default:
                $(e, t, s, c, n, null);
            }
          }
        }
        cn(e, r, a, o);
        return;
      case `option`:
        for (l in n) {
          if (n.hasOwnProperty(l) && ((r = n[l]), r != null)) {
            if (l === `selected`) {
              e.selected =
                r && typeof r !== `function` && typeof r !== `symbol`;
            } else {
              $(e, t, l, r, n, null);
            }
          }
        }
        return;
      case `dialog`:
        Q(`beforetoggle`, e);
        Q(`toggle`, e);
        Q(`cancel`, e);
        Q(`close`, e);
        break;
      case `iframe`:
      case `object`:
        Q(`load`, e);
        break;
      case `video`:
      case `audio`:
        for (r = 0; r < zf.length; r++) {
          Q(zf[r], e);
        }
        break;
      case `image`:
        Q(`error`, e);
        Q(`load`, e);
        break;
      case `details`:
        Q(`toggle`, e);
        break;
      case `embed`:
      case `source`:
      case `link`:
        Q(`error`, e);
        Q(`load`, e);
      case `area`:
      case `base`:
      case `br`:
      case `col`:
      case `hr`:
      case `keygen`:
      case `meta`:
      case `param`:
      case `track`:
      case `wbr`:
      case `menuitem`:
        for (u in n) {
          if (n.hasOwnProperty(u) && ((r = n[u]), r != null)) {
            switch (u) {
              case `children`:
              case `dangerouslySetInnerHTML`:
                throw Error(i(137, t));
              default:
                $(e, t, u, r, n, null);
            }
          }
        }
        return;
      default:
        if (pn(t)) {
          for (d in n) {
            if (n.hasOwnProperty(d)) {
              r = n[d];
              if (r !== undefined) {
                tp(e, t, d, r, n, undefined);
              }
            }
          }
          return;
        }
    }
    for (c in n) {
      if (n.hasOwnProperty(c)) {
        r = n[c];
        if (r != null) {
          $(e, t, c, r, n, null);
        }
      }
    }
  }
  var rp = {};
  function ip(e, t, n, r) {
    switch (t) {
      case `div`:
      case `span`:
      case `svg`:
      case `path`:
      case `a`:
      case `g`:
      case `p`:
      case `li`:
        break;
      case `input`:
        var a = null;
        var o = null;
        var s = null;
        var c = null;
        var l = null;
        var u = null;
        var d = null;
        for (m in n) {
          var f = n[m];
          if (n.hasOwnProperty(m) && f != null) {
            switch (m) {
              case `checked`:
              case `value`:
                break;
              case `defaultValue`:
                l = f;
              default:
                if (!r.hasOwnProperty(m)) {
                  $(e, t, m, null, r, f);
                }
            }
          }
        }
        for (var p in r) {
          var m = r[p];
          f = n[p];
          if (r.hasOwnProperty(p) && (m != null || f != null)) {
            switch (p) {
              case `type`:
                if (m !== f) {
                  z = true;
                }
                o = m;
                break;
              case `name`:
                if (m !== f) {
                  z = true;
                }
                a = m;
                break;
              case `checked`:
                if (m !== f) {
                  z = true;
                }
                u = m;
                break;
              case `defaultChecked`:
                if (m !== f) {
                  z = true;
                }
                d = m;
                break;
              case `value`:
                if (m !== f) {
                  z = true;
                }
                s = m;
                break;
              case `defaultValue`:
                if (m !== f) {
                  z = true;
                }
                c = m;
                break;
              case `children`:
              case `dangerouslySetInnerHTML`:
                if (m != null) {
                  throw Error(i(137, t));
                }
                break;
              default:
                if (m !== f) {
                  $(e, t, p, m, r, f);
                }
            }
          }
        }
        nn(e, s, c, l, u, d, o, a);
        return;
      case `select`:
        m = s = c = p = null;
        for (o in n) {
          l = n[o];
          if (n.hasOwnProperty(o) && l != null) {
            switch (o) {
              case `value`:
                break;
              case `multiple`:
                m = l;
              default:
                if (!r.hasOwnProperty(o)) {
                  $(e, t, o, null, r, l);
                }
            }
          }
        }
        for (a in r) {
          o = r[a];
          l = n[a];
          if (r.hasOwnProperty(a) && (o != null || l != null)) {
            switch (a) {
              case `value`:
                if (o !== l) {
                  z = true;
                }
                p = o;
                break;
              case `defaultValue`:
                if (o !== l) {
                  z = true;
                }
                c = o;
                break;
              case `multiple`:
                if (o !== l) {
                  z = true;
                }
                s = o;
              default:
                if (o !== l) {
                  $(e, t, a, o, r, l);
                }
            }
          }
        }
        t = c;
        n = s;
        r = m;
        if (p == null) {
          if (!!r != !!n) {
            if (t == null) {
              on(e, !!n, n ? [] : ``, false);
            } else {
              on(e, !!n, t, true);
            }
          }
        } else {
          on(e, !!n, p, false);
        }
        return;
      case `textarea`:
        m = p = null;
        for (c in n) {
          a = n[c];
          if (n.hasOwnProperty(c) && a != null && !r.hasOwnProperty(c)) {
            switch (c) {
              case `value`:
              case `children`:
                break;
              default:
                $(e, t, c, null, r, a);
            }
          }
        }
        for (s in r) {
          a = r[s];
          o = n[s];
          if (r.hasOwnProperty(s) && (a != null || o != null)) {
            switch (s) {
              case `value`:
                if (a !== o) {
                  z = true;
                }
                p = a;
                break;
              case `defaultValue`:
                if (a !== o) {
                  z = true;
                }
                m = a;
                break;
              case `children`:
                break;
              case `dangerouslySetInnerHTML`:
                if (a != null) {
                  throw Error(i(91));
                }
                break;
              default:
                if (a !== o) {
                  $(e, t, s, a, r, o);
                }
            }
          }
        }
        sn(e, p, m);
        return;
      case `option`:
        for (const h in n) {
          p = n[h];
          if (n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h)) {
            if (h === `selected`) {
              e.selected = false;
            } else {
              $(e, t, h, null, r, p);
            }
          }
        }
        for (l in r) {
          p = r[l];
          m = n[l];
          if (r.hasOwnProperty(l) && p !== m && (p != null || m != null)) {
            if (l === `selected`) {
              if (p !== m) {
                z = true;
              }
              e.selected =
                p && typeof p !== `function` && typeof p !== `symbol`;
            } else {
              $(e, t, l, p, r, m);
            }
          }
        }
        return;
      case `img`:
      case `link`:
      case `area`:
      case `base`:
      case `br`:
      case `col`:
      case `embed`:
      case `hr`:
      case `keygen`:
      case `meta`:
      case `param`:
      case `source`:
      case `track`:
      case `wbr`:
      case `menuitem`:
        for (const g in n) {
          p = n[g];
          if (n.hasOwnProperty(g) && p != null && !r.hasOwnProperty(g)) {
            $(e, t, g, null, r, p);
          }
        }
        for (u in r) {
          p = r[u];
          m = n[u];
          if (r.hasOwnProperty(u) && p !== m && (p != null || m != null)) {
            switch (u) {
              case `children`:
              case `dangerouslySetInnerHTML`:
                if (p != null) {
                  throw Error(i(137, t));
                }
                break;
              default:
                $(e, t, u, p, r, m);
            }
          }
        }
        return;
      default:
        if (pn(t)) {
          for (const _ in n) {
            p = n[_];
            if (
              n.hasOwnProperty(_) &&
              p !== undefined &&
              !r.hasOwnProperty(_)
            ) {
              tp(e, t, _, undefined, r, p);
            }
          }
          for (d in r) {
            p = r[d];
            m = n[d];
            if (
              !(
                !r.hasOwnProperty(d) ||
                p === m ||
                (p === undefined && m === undefined)
              )
            ) {
              tp(e, t, d, p, r, m);
            }
          }
          return;
        }
    }
    for (const v in n) {
      p = n[v];
      if (n.hasOwnProperty(v) && p != null && !r.hasOwnProperty(v)) {
        $(e, t, v, null, r, p);
      }
    }
    for (f in r) {
      p = r[f];
      m = n[f];
      if (!(!r.hasOwnProperty(f) || p === m || (p == null && m == null))) {
        $(e, t, f, p, r, m);
      }
    }
  }
  function ap(e) {
    switch (e) {
      case `css`:
      case `script`:
      case `font`:
      case `img`:
      case `image`:
      case `input`:
      case `link`:
        return true;
      default:
        return false;
    }
  }
  function op() {
    if (typeof performance.getEntriesByType === `function`) {
      var e = 0;
      let t = 0;
      for (
        let n = performance.getEntriesByType(`resource`), r = 0;
        r < n.length;
        r++
      ) {
        const i = n[r];
        const a = i.transferSize;
        let o = i.initiatorType;
        let s = i.duration;
        if (a && s && ap(o)) {
          o = 0;
          s = i.responseEnd;
          for (r += 1; r < n.length; r++) {
            let c = n[r];
            const l = c.startTime;
            if (l > s) {
              break;
            }
            const { transferSize, initiatorType } = c;
            if (transferSize && ap(initiatorType)) {
              c = c.responseEnd;
              o += transferSize * (c < s ? 1 : (s - l) / (c - l));
            }
          }
          --r;
          t += (8 * (a + o)) / (i.duration / 1000);
          e++;
          if (e > 10) {
            break;
          }
        }
      }
      if (e > 0) {
        return t / e / 1000000;
      }
    }
    if (
      navigator.connection &&
      ((e = navigator.connection.downlink), typeof e === `number`)
    ) {
      return e;
    }
    return 5;
  }
  var sp = null;
  var cp = null;
  function lp(e) {
    if (e.nodeType === 9) {
      return e;
    }
    return e.ownerDocument;
  }
  function up(e) {
    switch (e) {
      case `http://www.w3.org/2000/svg`:
        return 1;
      case `http://www.w3.org/1998/Math/MathML`:
        return 2;
      default:
        return 0;
    }
  }
  function dp(e, t) {
    if (e === 0) {
      switch (t) {
        case `svg`:
          return 1;
        case `math`:
          return 2;
        default:
          return 0;
      }
    }
    if (e === 1 && t === `foreignObject`) {
      return 0;
    }
    return e;
  }
  function fp(type, t, n, r) {
    n = lp(n).createElement(type);
    n[Ct] = r;
    n[wt] = t;
    np(n, type, t);
    It(n);
    return n;
  }
  function pp(e, t) {
    return (
      e === `textarea` ||
      e === `noscript` ||
      typeof t.children === `string` ||
      typeof t.children === `number` ||
      typeof t.children === `bigint` ||
      (typeof t.dangerouslySetInnerHTML === `object` &&
        t.dangerouslySetInnerHTML !== null &&
        t.dangerouslySetInnerHTML.__html != null)
    );
  }
  var mp = null;
  function hp() {
    const window_event = window.event;
    if (window_event && window_event.type === `popstate`) {
      return window_event !== mp && ((mp = window_event), true);
    }
    mp = null;
    return false;
  }
  var gp = typeof setTimeout === `function` ? setTimeout : undefined;
  var _p = typeof clearTimeout === `function` ? clearTimeout : undefined;
  const vp = typeof Promise === `function` ? Promise : undefined;
  var yp =
    typeof requestAnimationFrame === `function` ? requestAnimationFrame : gp;
  var bp =
    typeof queueMicrotask === `function`
      ? queueMicrotask
      : vp === undefined
        ? gp
        : (e) => vp.resolve(null).then(e).catch(xp);
  function xp(e) {
    setTimeout(() => {
      throw e;
    });
  }
  function Sp(type) {
    return type === `head`;
  }
  function Cp(e, stateNode) {
    let n = stateNode;
    let r = 0;
    do {
      const i = n.nextSibling;
      e.removeChild(n);
      if (i && i.nodeType === 8) {
        n = i.data;
        if (n === `/$` || n === `/&`) {
          if (r === 0) {
            e.removeChild(i);
            Hh(stateNode);
            return;
          }
          r--;
        } else if (
          n === `$` ||
          n === `$?` ||
          n === `$~` ||
          n === `$!` ||
          n === `&`
        ) {
          r++;
        } else if (n === `html`) {
          _m(e.ownerDocument.documentElement);
        } else if (n === `head`) {
          n = e.ownerDocument.head;
          _m(n);
          for (let a = n.firstChild; a;) {
            const { nextSibling, nodeName } = a;
            if (
              !(
                a[kt] ||
                nodeName === `SCRIPT` ||
                nodeName === `STYLE` ||
                (nodeName === `LINK` && a.rel.toLowerCase() === `stylesheet`)
              )
            ) {
              n.removeChild(a);
            }
            a = nextSibling;
          }
        } else {
          if (n === `body`) {
            _m(e.ownerDocument.body);
          }
        }
      }
      n = i;
    } while (n);
    Hh(stateNode);
  }
  function wp(e, t) {
    let n = e;
    e = 0;
    do {
      const r = n.nextSibling;
      if (n.nodeType === 1) {
        if (t) {
          n._stashedDisplay = n.style.display;
          n.style.display = `none`;
        } else {
          n.style.display = n._stashedDisplay || ``;
          if (n.getAttribute(`style`) === ``) {
            n.removeAttribute(`style`);
          }
        }
      } else if (n.nodeType === 3) {
        if (t) {
          n._stashedText = n.nodeValue;
          n.nodeValue = ``;
        } else {
          n.nodeValue = n._stashedText || ``;
        }
      }
      if (r && r.nodeType === 8) {
        n = r.data;
        if (n === `/$`) {
          if (e === 0) {
            break;
          }
          e--;
        } else {
          if (!(n !== `$` && n !== `$?` && n !== `$~` && n !== `$!`)) {
            e++;
          }
        }
      }
      n = r;
    } while (n);
  }
  function Tp(e, t, n) {
    t = CSS.escape(t) === t ? t : `r-${btoa(t).replace(/=/g, ``)}`;
    e.style.viewTransitionName = t;
    if (n != null) {
      e.style.viewTransitionClass = n;
    }
    n = getComputedStyle(e);
    if (n.display === `inline`) {
      t = e.getClientRects();
      if (t.length === 1) {
        var r = 1;
      } else {
        for (let i = (r = 0); i < t.length; i++) {
          const a = t[i];
          if (a.width > 0 && a.height > 0) {
            r++;
          }
        }
      }
      if (r === 1) {
        e = e.style;
        e.display = t.length === 1 ? `inline-block` : `block`;
        e.marginTop = `-${n.paddingTop}`;
        e.marginBottom = `-${n.paddingBottom}`;
      }
    }
  }
  function Ep(e, t) {
    e = e.style;
    t = t.style;
    let n =
      t == null
        ? null
        : t.hasOwnProperty(`viewTransitionName`)
          ? t.viewTransitionName
          : t.hasOwnProperty(`view-transition-name`)
            ? t[`view-transition-name`]
            : null;
    e.viewTransitionName =
      n == null || typeof n === `boolean` ? `` : `${n}`.trim();
    n =
      t == null
        ? null
        : t.hasOwnProperty(`viewTransitionClass`)
          ? t.viewTransitionClass
          : t.hasOwnProperty(`view-transition-class`)
            ? t[`view-transition-class`]
            : null;
    e.viewTransitionClass =
      n == null || typeof n === `boolean` ? `` : `${n}`.trim();
    if (e.display === `inline-block`) {
      if (t == null) {
        e.display = e.margin = ``;
      } else {
        n = t.display;
        e.display = n == null || typeof n === `boolean` ? `` : n;
        n = t.margin;
        if (n == null) {
          n = t.hasOwnProperty(`marginTop`) ? t.marginTop : t[`margin-top`];
          e.marginTop = n == null || typeof n === `boolean` ? `` : n;
          t = t.hasOwnProperty(`marginBottom`)
            ? t.marginBottom
            : t[`margin-bottom`];
          e.marginBottom = t == null || typeof t === `boolean` ? `` : t;
        } else {
          e.margin = n;
        }
      }
    }
  }
  function Dp(rect, t, n) {
    n = n.ownerDocument.defaultView;
    return {
      rect,
      abs: t.position === `absolute` || t.position === `fixed`,
      clip:
        t.clipPath !== `none` ||
        t.overflow !== `visible` ||
        t.filter !== `none` ||
        t.mask !== `none` ||
        t.mask !== `none` ||
        t.borderRadius !== `0px`,
      view:
        rect.bottom >= 0 &&
        rect.right >= 0 &&
        rect.top <= n.innerHeight &&
        rect.left <= n.innerWidth,
    };
  }
  function Op(e) {
    return Dp(e.getBoundingClientRect(), getComputedStyle(e), e);
  }
  function kp(e) {
    let t = e.getBoundingClientRect();
    t = new DOMRect(t.x + 20000, t.y + 20000, t.width, t.height);
    const n = getComputedStyle(e);
    return Dp(t, n, e);
  }
  function Ap(e) {
    return e.documentElement.clientHeight;
  }
  function jp(e) {
    this.addEventListener(`load`, e);
    this.addEventListener(`error`, e);
  }
  function Mp(e, containerInfo, types, r, i, a, o, s, c) {
    const l =
      containerInfo.nodeType === 9
        ? containerInfo
        : containerInfo.ownerDocument;
    try {
      const u = l.startViewTransition({
        update: function () {
          let l_defaultView = l.defaultView;
          const n =
            l_defaultView.navigation && l_defaultView.navigation.transition;
          let status = l.fonts.status;
          r();
          const s = [];
          if (status === `loaded`) {
            Ap(l);
            if (l.fonts.status === `loading`) {
              s.push(l.fonts.ready);
            }
          }
          status = s.length;
          if (e !== null) {
            let u = 0;
            for (let c = e.suspenseyImages, d = 0; d < c.length; d++) {
              let f = c[d];
              if (!f.complete) {
                const p = f.getBoundingClientRect();
                if (
                  p.bottom > 0 &&
                  p.right > 0 &&
                  p.top < l_defaultView.innerHeight &&
                  p.left < l_defaultView.innerWidth
                ) {
                  u += Xm(f);
                  if (u > $m) {
                    s.length = status;
                    break;
                  }
                  f = new Promise(jp.bind(f));
                  s.push(f);
                }
              }
            }
          }
          if (s.length > 0) {
            l_defaultView = Promise.race([
              Promise.all(s),
              new Promise((resolve) => setTimeout(resolve, 500)),
            ]).then(i, i);
            return (
              n
                ? Promise.allSettled([n.finished, l_defaultView])
                : l_defaultView
            ).then(a, a);
          }
          i();
          if (n) {
            return n.finished.then(a, a);
          }
          a();
        },
        types,
      });
      l.__reactViewTransition = u;
      const d = [];
      u.ready.then(
        () => {
          for (
            let e = l.documentElement.getAnimations({
                subtree: true,
              }),
              t = 0;
            t < e.length;
            t++
          ) {
            let n = e[t];
            const r = n.effect;
            let i = r.pseudoElement;
            if (i != null && i.startsWith(`::view-transition`)) {
              d.push(n);
              n = r.getKeyframes();
              let a = (i = undefined);
              let s = true;
              for (const u of n) {
                let f = u.width;
                if (i === undefined) {
                  i = f;
                } else if (i !== f) {
                  s = false;
                  break;
                }
                f = u.height;
                if (a === undefined) {
                  a = f;
                } else if (a !== f) {
                  s = false;
                  break;
                }
                delete u.width;
                delete u.height;
                if (u.transform === `none`) {
                  delete u.transform;
                }
              }
              if (
                s &&
                i !== undefined &&
                a !== undefined &&
                (r.setKeyframes(n),
                (s = getComputedStyle(r.target, r.pseudoElement)),
                s.width !== i || s.height !== a)
              ) {
                s = n[0];
                s.width = i;
                s.height = a;
                s = n[n.length - 1];
                s.width = i;
                s.height = a;
                r.setKeyframes(n);
              }
            }
          }
          o();
        },
        (e) => {
          if (l.__reactViewTransition === u) {
            l.__reactViewTransition = null;
          }
          try {
            if (typeof e === `object` && e) {
              switch (e.name) {
                case `InvalidStateError`:
                  if (
                    e.message ===
                      `View transition was skipped because document visibility state is hidden.` ||
                    e.message ===
                      `Skipping view transition because document visibility state has become hidden.` ||
                    e.message ===
                      `Skipping view transition because viewport size changed.` ||
                    e.message ===
                      `Transition was aborted because of invalid state`
                  ) {
                    e = null;
                  }
              }
            }
            if (e !== null) {
              c(e);
            }
          } finally {
            r();
            i();
            o();
          }
        },
      );
      u.finished.finally(() => {
        for (let e = 0; e < d.length; e++) {
          d[e].cancel();
        }
        if (l.__reactViewTransition === u) {
          l.__reactViewTransition = null;
        }
        s();
      });
      return u;
    } catch {
      r();
      i();
      o();
      return null;
    }
  }
  function Np(e, t) {
    this._scope = document.documentElement;
    this._selector = `::view-transition-${e}(${t})`;
  }
  Np.prototype.animate = function (e, duration) {
    duration =
      typeof duration === `number`
        ? {
            duration,
          }
        : Object.assign({}, duration);
    duration.pseudoElement = this._selector;
    return this._scope.animate(e, duration);
  };
  Np.prototype.getAnimations = function () {
    const _scope = this._scope;
    const _selector = this._selector;
    const r = [];
    for (
      let n = _scope.getAnimations({
          subtree: true,
        }),
        i = 0;
      i < n.length;
      i++
    ) {
      const a = n[i].effect;
      if (a !== null && a.target === _scope && a.pseudoElement === _selector) {
        r.push(n[i]);
      }
    }
    return r;
  };
  Np.prototype.getComputedStyle = function () {
    return getComputedStyle(this._scope, this._selector);
  };
  function Pp(e) {
    return {
      name: e,
      group: new Np(`group`, e),
      imagePair: new Np(`image-pair`, e),
      old: new Np(`old`, e),
      new: new Np(`new`, e),
    };
  }
  class Fp {
    constructor(e) {
      this._fragmentFiber = e;
      this._observers = this._eventListeners = null;
    }
    addEventListener(e, listener, optionsOrUseCapture) {
      let r = null;
      let cleanup = null;
      if (
        !(
          optionsOrUseCapture != null &&
          typeof optionsOrUseCapture !== `boolean` &&
          ((r = optionsOrUseCapture.signal || null), r !== null && r.aborted)
        )
      ) {
        if (this._eventListeners === null) {
          this._eventListeners = [];
        }
        const a = this._eventListeners;
        if (Bp(a, e, listener, optionsOrUseCapture) === -1) {
          const o = this;
          let attachedListener = listener;
          if (
            optionsOrUseCapture != null &&
            typeof optionsOrUseCapture !== `boolean` &&
            optionsOrUseCapture.once === true
          ) {
            attachedListener = function (r) {
              o.removeEventListener(e, listener, optionsOrUseCapture);
              if (typeof listener === `function`) {
                listener.call(this, r);
              } else {
                listener.handleEvent(r);
              }
            };
          }
          if (r !== null) {
            cleanup = o.removeEventListener.bind(
              o,
              e,
              listener,
              optionsOrUseCapture,
            );
            r.addEventListener(`abort`, cleanup, {
              once: true,
            });
            cleanup = r.removeEventListener.bind(r, `abort`, cleanup);
          }
          r = Rp(optionsOrUseCapture);
          a.push({
            type: e,
            listener,
            optionsOrUseCapture,
            attachedListener,
            cleanup,
          });
          h(this._fragmentFiber.child, false, Ip, e, attachedListener, r);
        }
        this._eventListeners = a;
      }
    }
    removeEventListener(e, t, n) {
      const _eventListeners = this._eventListeners;
      if (
        _eventListeners !== null &&
        ((t = Bp(_eventListeners, e, t, n)), t !== -1)
      ) {
        let i = _eventListeners[t];
        n = i.attachedListener;
        const a = i.cleanup;
        i = Rp(i.optionsOrUseCapture);
        h(this._fragmentFiber.child, false, Lp, e, n, i);
        _eventListeners.splice(t, 1);
        if (a !== null) {
          a();
        }
      }
    }
    focusLast(e) {
      const t = [];
      h(this._fragmentFiber.child, true, Hp, t, undefined, undefined);
      for (let n = t.length - 1; n >= 0 && !Vp(t[n], e); n--);
    }
    blur() {
      let e = g(this._fragmentFiber);
      if (e !== null) {
        e = b(e);
        e = lp(e).activeElement;
        if (e !== null) {
          h(this._fragmentFiber.child, false, Up, e, undefined, undefined);
        }
      }
    }
    observeUsing(e) {
      if (this._observers === null) {
        this._observers = new Set();
      }
      this._observers.add(e);
      h(this._fragmentFiber.child, false, Wp, e, undefined, undefined);
    }
    unobserveUsing(e) {
      let _observers = this._observers;
      if (_observers !== null && _observers.has(e)) {
        _observers.delete(e);
        h(this._fragmentFiber.child, false, Gp, e, undefined, undefined);
        for (let n = (_observers = 0); n < Kp.length; n++) {
          const r = Kp[n];
          if (r.fragmentInstance === this && r.observer === e) {
            e.unobserve(r.instance);
          } else {
            Kp[_observers++] = r;
          }
        }
        Kp.length = _observers;
      }
    }
    getClientRects() {
      const e = [];
      h(this._fragmentFiber.child, false, Yp, e, undefined, undefined);
      return e;
    }
    scrollIntoView(e) {
      if (typeof e === `object`) {
        throw Error(i(566));
      }
      const t = [];
      h(this._fragmentFiber.child, false, Hp, t, undefined, undefined);
      let n = e !== false;
      if (t.length === 0) {
        var r = v(this._fragmentFiber);
        r = n ? r[1] || r[0] || g(this._fragmentFiber) : r[0] || r[1];
        if (r === null) {
          return;
        }
        if (r.tag === 6) {
          e = b(r);
          Zp(e, n);
          return;
        }
        r = b(r);
        if (r.nodeType !== 9) {
          if (r.nodeType === 11) {
            n = `host` in r ? r.host : null;
            if (n !== null) {
              n.scrollIntoView(e);
            }
            return;
          }
          r.scrollIntoView(e);
        }
      }
      for (r = n ? t.length - 1 : 0; r !== (n ? -1 : t.length);) {
        let a = t[r];
        if (a.tag === 6) {
          a = b(a);
          Zp(a, n);
        } else {
          b(a).scrollIntoView(e);
        }
        r += n ? -1 : 1;
      }
    }
  }
  function Ip(e, t, n, r) {
    b(e).addEventListener(t, n, r);
    return false;
  }
  function Lp(e, t, n, r) {
    b(e).removeEventListener(t, n, r);
    return false;
  }
  function Rp(optionsOrUseCapture) {
    if (
      optionsOrUseCapture != null &&
      typeof optionsOrUseCapture !== `boolean` &&
      (optionsOrUseCapture.once === true ||
        optionsOrUseCapture.signal instanceof AbortSignal)
    ) {
      return {
        capture: optionsOrUseCapture.capture,
        passive: optionsOrUseCapture.passive,
      };
    }
    return optionsOrUseCapture;
  }
  function zp(e) {
    if (e == null) {
      return `c=0`;
    }
    if (typeof e === `boolean`) {
      return `c=${e ? `1` : `0`}`;
    }
    return `c=${e.capture ? `1` : `0`}`;
  }
  function Bp(e, t, n, r) {
    if (e.length === 0) {
      return -1;
    }
    r = zp(r);
    for (let i = 0; i < e.length; i++) {
      const a = e[i];
      if (a.type === t && a.listener === n && zp(a.optionsOrUseCapture) === r) {
        return i;
      }
    }
    return -1;
  }
  Fp.prototype.dispatchEvent = function (e) {
    let t = g(this._fragmentFiber);
    if (t === null) {
      return true;
    }
    t = b(t);
    const _eventListeners = this._eventListeners;
    if (
      (_eventListeners !== null && _eventListeners.length > 0) ||
      !e.bubbles
    ) {
      const r =
        t.nodeType === 9 ? t.createComment(``) : document.createTextNode(``);
      if (_eventListeners) {
        for (var i = 0; i < _eventListeners.length; i++) {
          var a = _eventListeners[i];
          r.addEventListener(
            a.type,
            a.attachedListener,
            Rp(a.optionsOrUseCapture),
          );
        }
      }
      t.appendChild(r);
      e = r.dispatchEvent(e);
      if (_eventListeners) {
        for (i = 0; i < _eventListeners.length; i++) {
          a = _eventListeners[i];
          r.removeEventListener(
            a.type,
            a.attachedListener,
            Rp(a.optionsOrUseCapture),
          );
        }
      }
      t.removeChild(r);
      return e;
    }
    return t.dispatchEvent(e);
  };
  Fp.prototype.focus = function (e) {
    h(this._fragmentFiber.child, true, Vp, e, undefined, undefined);
  };
  function Vp(e, t) {
    return e.tag !== 6 && ((e = b(e)), pm(e, t));
  }
  function Hp(e, t) {
    t.push(e);
    return false;
  }
  function Up(e, t) {
    return (
      e.tag !== 6 &&
      ((e = b(e)), e === t || e.contains(t) ? (t.blur(), true) : false)
    );
  }
  function Wp(e, t) {
    if (e.tag !== 6) {
      e = b(e);
      t.observe(e);
    }
    return false;
  }
  function Gp(e, t) {
    if (e.tag !== 6) {
      e = b(e);
      t.unobserve(e);
    }
    return false;
  }
  var Kp = [];
  var qp = false;
  function Jp(fragmentInstance, observer, stateNode) {
    Kp.push({
      fragmentInstance,
      observer,
      instance: stateNode,
    });
    if (!qp) {
      qp = true;
      mm(() => {
        qp = false;
        const e = Kp;
        Kp = [];
        for (const n of e) {
          n.observer.unobserve(n.instance);
        }
      });
    }
  }
  function Yp(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      const n = e.ownerDocument.createRange();
      n.selectNodeContents(e);
      t.push.apply(t, n.getClientRects());
    } else {
      e = b(e);
      t.push.apply(t, e.getClientRects());
    }
    return false;
  }
  Fp.prototype.getRootNode = function (e) {
    const t = g(this._fragmentFiber);
    if (t === null) {
      return this;
    }
    return b(t).getRootNode(e);
  };
  Fp.prototype.compareDocumentPosition = function (e) {
    let t = g(this._fragmentFiber);
    if (t === null) {
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    }
    let n = [];
    h(this._fragmentFiber.child, false, Hp, n, undefined, undefined);
    let r = b(t);
    if (n.length === 0) {
      n = r;
      if (_(this._fragmentFiber)) {
        e: {
          for (t = this._fragmentFiber.return; t !== null;) {
            if (t.tag === 4) {
              t = t.stateNode.containerInfo;
              break e;
            }
            if (t.tag === 3 || t.tag === 5 || t.tag === 27) {
              break;
            }
            t = t.return;
          }
          t = null;
        }
        if (t != null) {
          n = t;
        }
      }
      t = this._fragmentFiber;
      var i = (r = n.compareDocumentPosition(e));
      if (n === e) {
        i = Node.DOCUMENT_POSITION_CONTAINS;
      } else if (r & Node.DOCUMENT_POSITION_CONTAINED_BY) {
        n = v(t)[1];
        if (n === null) {
          i = Node.DOCUMENT_POSITION_PRECEDING;
        } else {
          e = b(n).compareDocumentPosition(e);
          i =
            e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING
              ? Node.DOCUMENT_POSITION_FOLLOWING
              : Node.DOCUMENT_POSITION_PRECEDING;
        }
      }
      return (i |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC);
    }
    t = b(n[0]);
    i = b(n[n.length - 1]);
    let a = _(this._fragmentFiber) ? t.parentElement : r;
    if (a == null) {
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    }
    r = a.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    a = a.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    const o = t.compareDocumentPosition(e);
    let s = i.compareDocumentPosition(e);
    const c =
      o & Node.DOCUMENT_POSITION_CONTAINED_BY ||
      s & Node.DOCUMENT_POSITION_CONTAINED_BY;
    s =
      r &&
      a &&
      o & Node.DOCUMENT_POSITION_FOLLOWING &&
      s & Node.DOCUMENT_POSITION_PRECEDING;
    t =
      (r && t === e) || (a && i === e) || c || s
        ? Node.DOCUMENT_POSITION_CONTAINED_BY
        : (!r && t === e) || (!a && i === e)
          ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
          : o;
    if (
      t & Node.DOCUMENT_POSITION_DISCONNECTED ||
      t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC ||
      Xp(t, this._fragmentFiber, n[0], n[n.length - 1], e)
    ) {
      return t;
    }
    return Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Xp(e, t, n, r, i) {
    let a = Mt(i);
    if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if ((n = !!a)) {
        e: {
          while (a !== null) {
            if (a.tag === 7 && (a === t || a.alternate === t)) {
              n = true;
              break e;
            }
            a = a.return;
          }
          n = false;
        }
      }
      return n;
    }
    if (e & Node.DOCUMENT_POSITION_CONTAINS) {
      if (a === null) {
        a = i.ownerDocument;
        return i === a || i === a.documentElement || i === a.body;
      }
      e: {
        a = t;
        for (t = g(t); a !== null;) {
          if (
            !(
              (a.tag !== 5 && a.tag !== 3 && a.tag !== 27) ||
              (a !== t && a.alternate !== t)
            )
          ) {
            a = true;
            break e;
          }
          a = a.return;
        }
        a = false;
      }
      return a;
    }
    if (e & Node.DOCUMENT_POSITION_PRECEDING) {
      if ((t = !!a) && !(t = a === n)) {
        t = T(n, a, w);
        if (t === null) {
          t = false;
        } else {
          h(t, true, ee, a, n);
          a = x;
          x = null;
          t = a !== null;
        }
      }
      return t;
    }
    if (e & Node.DOCUMENT_POSITION_FOLLOWING) {
      if ((t = !!a) && !(t = a === r)) {
        t = T(r, a, w);
        if (t === null) {
          t = false;
        } else {
          h(t, true, C, a, r);
          a = x;
          x = null;
          S = null;
          t = a !== null;
        }
      }
      return t;
    }
    return false;
  }
  function Zp(e, t) {
    const n = e.ownerDocument.createRange();
    n.selectNodeContents(e);
    e = n.getBoundingClientRect();
    window.scrollTo(
      window.scrollX + e.left,
      t
        ? window.scrollY + e.top
        : window.scrollY + e.bottom - window.innerHeight,
    );
  }
  function Qp(e, t) {
    e = b(e);
    $p(e, t);
    return false;
  }
  function $p(e, t) {
    e.reactFragments ??= new Set();
    e.reactFragments.add(t);
  }
  function em(stateNode, t) {
    let t__eventListeners = t._eventListeners;
    if (t__eventListeners !== null) {
      for (const i of t__eventListeners) {
        stateNode.addEventListener(
          i.type,
          i.attachedListener,
          Rp(i.optionsOrUseCapture),
        );
      }
    }
    if (stateNode.nodeType !== 3) {
      t__eventListeners = t._observers;
      if (t__eventListeners !== null) {
        t__eventListeners.forEach((n) => {
          let r = 0;
          for (const a of Kp) {
            if (
              a.fragmentInstance !== t ||
              a.observer !== n ||
              a.instance !== stateNode
            ) {
              Kp[r++] = a;
            }
          }
          Kp.length = r;
          n.observe(stateNode);
        });
      }
      $p(stateNode, t);
    }
  }
  function tm(stateNode, t) {
    let t__eventListeners = t._eventListeners;
    if (t__eventListeners !== null) {
      for (const i of t__eventListeners) {
        stateNode.removeEventListener(
          i.type,
          i.attachedListener,
          Rp(i.optionsOrUseCapture),
        );
      }
    }
    if (stateNode.nodeType !== 3) {
      t__eventListeners = t._observers;
      if (t__eventListeners !== null) {
        t__eventListeners.forEach((n) => {
          if (typeof n.rootMargin === `string`) {
            Jp(t, n, stateNode);
          } else {
            n.unobserve(stateNode);
          }
        });
      }
      if (stateNode.reactFragments != null) {
        stateNode.reactFragments.delete(t);
      }
    }
  }
  function nm(e) {
    let e_firstChild = e.firstChild;
    for (
      e_firstChild &&
      e_firstChild.nodeType === 10 &&
      (e_firstChild = e_firstChild.nextSibling);
      e_firstChild;
    ) {
      const n = e_firstChild;
      e_firstChild = e_firstChild.nextSibling;
      switch (n.nodeName) {
        case `HTML`:
        case `HEAD`:
        case `BODY`:
          nm(n);
          jt(n);
          continue;
        case `SCRIPT`:
        case `STYLE`:
          continue;
        case `LINK`:
          if (n.rel.toLowerCase() === `stylesheet`) {
            continue;
          }
      }
      e.removeChild(n);
    }
  }
  function rm(e, type, pendingProps, r) {
    while (e.nodeType === 1) {
      const i = pendingProps;
      if (e.nodeName.toLowerCase() !== type.toLowerCase()) {
        if (!r && (e.nodeName !== `INPUT` || e.type !== `hidden`)) {
          break;
        }
      } else if (!r) {
        if (type === `input` && e.type === `hidden`) {
          var a = i.name == null ? null : `${i.name}`;
          if (i.type === `hidden` && e.getAttribute(`name`) === a) {
            return e;
          }
        } else {
          return e;
        }
      } else if (!e[kt]) {
        switch (type) {
          case `meta`:
            if (!e.hasAttribute(`itemprop`)) {
              break;
            }
            return e;
          case `link`:
            a = e.getAttribute(`rel`);
            if (
              (a === `stylesheet` && e.hasAttribute(`data-precedence`)) ||
              a !== i.rel ||
              e.getAttribute(`href`) !==
                (i.href == null || i.href === `` ? null : i.href) ||
              e.getAttribute(`crossorigin`) !== (i.crossOrigin ?? null) ||
              e.getAttribute(`title`) !== (i.title ?? null)
            ) {
              break;
            }
            return e;
          case `style`:
            if (e.hasAttribute(`data-precedence`)) {
              break;
            }
            return e;
          case `script`:
            a = e.getAttribute(`src`);
            if (
              (a !== (i.src ?? null) ||
                e.getAttribute(`type`) !== (i.type ?? null) ||
                e.getAttribute(`crossorigin`) !== (i.crossOrigin ?? null)) &&
              a &&
              e.hasAttribute(`async`) &&
              !e.hasAttribute(`itemprop`)
            ) {
              break;
            }
            return e;
          default:
            return e;
        }
      }
      e = lm(e.nextSibling);
      if (e === null) {
        break;
      }
    }
    return null;
  }
  function im(e, pendingProps, n) {
    if (pendingProps === ``) {
      return null;
    }
    while (e.nodeType !== 3) {
      if (
        ((e.nodeType !== 1 || e.nodeName !== `INPUT` || e.type !== `hidden`) &&
          !n) ||
        ((e = lm(e.nextSibling)), e === null)
      ) {
        return null;
      }
    }
    return e;
  }
  function am(e, t) {
    while (e.nodeType !== 8) {
      if (
        ((e.nodeType !== 1 || e.nodeName !== `INPUT` || e.type !== `hidden`) &&
          !t) ||
        ((e = lm(e.nextSibling)), e === null)
      ) {
        return null;
      }
    }
    return e;
  }
  function om(e) {
    return e.data === `$?` || e.data === `$~`;
  }
  function sm(e) {
    return (
      e.data === `$!` ||
      (e.data === `$?` && e.ownerDocument.readyState !== `loading`)
    );
  }
  function cm(e, t) {
    const e_ownerDocument = e.ownerDocument;
    if (e.data === `$~`) {
      e._reactRetry = t;
    } else if (e.data !== `$?` || e_ownerDocument.readyState !== `loading`) {
      t();
    } else {
      const r = function () {
        t();
        e_ownerDocument.removeEventListener(`DOMContentLoaded`, r);
      };
      e_ownerDocument.addEventListener(`DOMContentLoaded`, r);
      e._reactRetry = r;
    }
  }
  function lm(e) {
    for (; e != null; e = e.nextSibling) {
      let t = e.nodeType;
      if (t === 1 || t === 3) {
        break;
      }
      if (t === 8) {
        t = e.data;
        if (
          t === `$` ||
          t === `$!` ||
          t === `$?` ||
          t === `$~` ||
          t === `&` ||
          t === `F!` ||
          t === `F`
        ) {
          break;
        }
        if (t === `/$` || t === `/&`) {
          return null;
        }
      }
    }
    return e;
  }
  var um = null;
  function dm(e) {
    e = e.nextSibling;
    let t = 0;
    while (e) {
      if (e.nodeType === 8) {
        const n = e.data;
        if (n === `/$` || n === `/&`) {
          if (t === 0) {
            return lm(e.nextSibling);
          }
          t--;
        } else {
          if (
            !(n !== `$` && n !== `$!` && n !== `$?` && n !== `$~` && n !== `&`)
          ) {
            t++;
          }
        }
      }
      e = e.nextSibling;
    }
    return null;
  }
  function fm(e) {
    e = e.previousSibling;
    let t = 0;
    while (e) {
      if (e.nodeType === 8) {
        const n = e.data;
        if (n === `$` || n === `$!` || n === `$?` || n === `$~` || n === `&`) {
          if (t === 0) {
            return e;
          }
          t--;
        } else {
          if (!(n !== `/$` && n !== `/&`)) {
            t++;
          }
        }
      }
      e = e.previousSibling;
    }
    return null;
  }
  function pm(e, t) {
    function n() {
      r = true;
    }
    if (e.ownerDocument.activeElement === e) {
      return true;
    }
    var r = false;
    try {
      e.ownerDocument.addEventListener(`focus`, n, true);
      (e.focus || HTMLElement.prototype.focus).call(e, t);
    } finally {
      e.ownerDocument.removeEventListener(`focus`, n, true);
    }
    return r;
  }
  function mm(e) {
    yp(function () {
      yp(function (t) {
        return e(t);
      });
    });
  }
  function hm(e, t, n) {
    t = lp(n);
    switch (e) {
      case `html`:
        e = t.documentElement;
        if (!e) {
          throw Error(i(452));
        }
        return e;
      case `head`:
        e = t.head;
        if (!e) {
          throw Error(i(453));
        }
        return e;
      case `body`:
        e = t.body;
        if (!e) {
          throw Error(i(454));
        }
        return e;
      default:
        throw Error(i(451));
    }
  }
  function gm(stateNode, type, memoizedProps) {
    for (const r in memoizedProps) {
      const i = memoizedProps[r];
      if (memoizedProps.hasOwnProperty(r) && i != null) {
        $(stateNode, type, r, null, rp, i);
      }
    }
    if (memoizedProps.dangerouslySetInnerHTML != null) {
      stateNode.textContent = ``;
    }
    if (stateNode.onclick === unsuspend) {
      stateNode.onclick = null;
    }
    jt(stateNode);
  }
  function _m(e) {
    for (const t = e.attributes; t.length;) {
      e.removeAttributeNode(t[0]);
    }
    jt(e);
  }
  var map_1 = new Map();
  const set_2 = new Set();
  function bm(e) {
    if (typeof e.getRootNode === `function`) {
      const t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) {
        return t;
      }
    }
    if (e.nodeType === 9) {
      return e;
    }
    return e.ownerDocument;
  }
  const r___DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE_d =
    r___DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.d;
  r___DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.d = {
    f: f_1,
    r: r_1,
    D: D_1,
    C: C_1,
    L: L_1,
    m: m_1,
    X: X_1,
    S: S_1,
    M: M_1,
  };
  function f_1() {
    const e =
      r___DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE_d.f();
    const t = zd();
    return e || t;
  }
  function r_1(e) {
    const t = Nt(e);
    if (t !== null && t.tag === 5 && t.type === `form`) {
      tc(t);
    } else {
      r___DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE_d.r(e);
    }
  }
  var wm = typeof document === "undefined" ? null : document;
  function Tm(rel, t, crossOrigin) {
    const r = wm;
    if (r && typeof t === `string` && t) {
      let i = tn(t);
      i = `link[rel="${rel}"][href="${i}"]`;
      if (typeof crossOrigin === `string`) {
        i += `[crossorigin="${crossOrigin}"]`;
      }
      if (!set_2.has(i)) {
        set_2.add(i);
        rel = {
          rel,
          crossOrigin,
          href: t,
        };
        if (r.querySelector(i) === null) {
          t = r.createElement(`link`);
          np(t, `link`, rel);
          It(t);
          r.head.appendChild(t);
        }
      }
    }
  }
  function D_1(e) {
    r___DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE_d.D(e);
    Tm(`dns-prefetch`, e, null);
  }
  function C_1(e, t) {
    r___DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE_d.C(e, t);
    Tm(`preconnect`, e, t);
  }
  function L_1(e, as_1, n) {
    r___DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE_d.L(
      e,
      as_1,
      n,
    );
    const r = wm;
    if (r && e && as_1) {
      let i = `link[rel="preload"][as="${tn(as_1)}"]`;
      if (as_1 === `image` && n && n.imageSrcSet) {
        i += `[imagesrcset="${tn(n.imageSrcSet)}"]`;
        if (typeof n.imageSizes === `string`) {
          i += `[imagesizes="${tn(n.imageSizes)}"]`;
        }
      } else {
        i += `[href="${tn(e)}"]`;
      }
      let a = i;
      switch (as_1) {
        case `style`:
          a = Pm(e);
          break;
        case `script`:
          a = Rm(e);
      }
      if (
        !(
          map_1.has(a) ||
          ((e = Object.assign(
            {
              rel: `preload`,
              href: as_1 === `image` && n && n.imageSrcSet ? undefined : e,
              as: as_1,
            },
            n,
          )),
          map_1.set(a, e),
          r.querySelector(i) !== null ||
            (as_1 === `style` && r.querySelector(Fm(a))) ||
            (as_1 === `script` && r.querySelector(zm(a))))
        )
      ) {
        const o = r.createElement(`link`);
        np(o, `link`, e);
        if (as_1 === `style`) {
          o[At] = true;
          o.onload = o.onerror = function () {
            Lt(o);
          };
        }
        It(o);
        r.head.appendChild(o);
      }
    }
  }
  function m_1(e, t) {
    r___DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE_d.m(e, t);
    const n = wm;
    if (n && e) {
      let r = t && typeof t.as === `string` ? t.as : `script`;
      const i = `link[rel="modulepreload"][as="${tn(r)}"][href="${tn(e)}"]`;
      let a = i;
      switch (r) {
        case `audioworklet`:
        case `paintworklet`:
        case `serviceworker`:
        case `sharedworker`:
        case `worker`:
        case `script`:
          a = Rm(e);
      }
      if (
        !map_1.has(a) &&
        ((e = Object.assign(
          {
            rel: `modulepreload`,
            href: e,
          },
          t,
        )),
        map_1.set(a, e),
        n.querySelector(i) === null)
      ) {
        switch (r) {
          case `audioworklet`:
          case `paintworklet`:
          case `serviceworker`:
          case `sharedworker`:
          case `worker`:
          case `script`:
            if (n.querySelector(zm(a))) {
              return;
            }
        }
        r = n.createElement(`link`);
        np(r, `link`, e);
        It(r);
        n.head.appendChild(r);
      }
    }
  }
  function S_1(e, t, n) {
    r___DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE_d.S(e, t, n);
    const r = wm;
    if (r && e) {
      const i = Ft(r).hoistableStyles;
      const a = Pm(e);
      t ||= `default`;
      let o = i.get(a);
      if (!o) {
        const state = {
          loading: 0,
          preload: null,
        };
        if ((o = r.querySelector(Fm(a)))) {
          state.loading = 5;
        } else {
          e = Object.assign(
            {
              rel: `stylesheet`,
              href: e,
              "data-precedence": t,
            },
            n,
          );
          if ((n = map_1.get(a))) {
            Hm(e, n);
          }
          const c = (o = r.createElement(`link`));
          It(c);
          np(c, `link`, e);
          c._p = new Promise((resolve, reject) => {
            c.onload = resolve;
            c.onerror = reject;
          });
          c.addEventListener(`load`, function () {
            state.loading |= 1;
          });
          c.addEventListener(`error`, function () {
            state.loading |= 2;
          });
          state.loading |= 4;
          Vm(o, t, r);
        }
        o = {
          type: `stylesheet`,
          instance: o,
          count: 1,
          state,
        };
        i.set(a, o);
      }
    }
  }
  function X_1(e, t) {
    r___DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE_d.X(e, t);
    const n = wm;
    if (n && e) {
      const r = Ft(n).hoistableScripts;
      const i = Rm(e);
      let a = r.get(i);
      if (!a) {
        a = n.querySelector(zm(i));
        if (!a) {
          e = Object.assign(
            {
              src: e,
              async: true,
            },
            t,
          );
          if ((t = map_1.get(i))) {
            Um(e, t);
          }
          a = n.createElement(`script`);
          It(a);
          np(a, `link`, e);
          n.head.appendChild(a);
        }
        a = {
          type: `script`,
          instance: a,
          count: 1,
          state: null,
        };
        r.set(i, a);
      }
    }
  }
  function M_1(e, t) {
    r___DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE_d.M(e, t);
    const n = wm;
    if (n && e) {
      const r = Ft(n).hoistableScripts;
      const i = Rm(e);
      let a = r.get(i);
      if (!a) {
        a = n.querySelector(zm(i));
        if (!a) {
          e = Object.assign(
            {
              src: e,
              async: true,
              type: `module`,
            },
            t,
          );
          if ((t = map_1.get(i))) {
            Um(e, t);
          }
          a = n.createElement(`script`);
          It(a);
          np(a, `link`, e);
          n.head.appendChild(a);
        }
        a = {
          type: `script`,
          instance: a,
          count: 1,
          state: null,
        };
        r.set(i, a);
      }
    }
  }
  function Nm(e, t, n, r) {
    var a = (a = Ce.current) ? bm(a) : null;
    if (!a) {
      throw Error(i(446));
    }
    switch (e) {
      case `meta`:
      case `title`:
        return null;
      case `style`:
        if (typeof n.precedence === `string` && typeof n.href === `string`) {
          n = Pm(n.href);
          t = Ft(a).hoistableStyles;
          r = t.get(n);
          if (!r) {
            r = {
              type: `style`,
              instance: null,
              count: 0,
              state: null,
            };
            t.set(n, r);
          }
          return r;
        }
        return {
          type: `void`,
          instance: null,
          count: 0,
          state: null,
        };
      case `link`:
        if (
          n.rel === `stylesheet` &&
          typeof n.href === `string` &&
          typeof n.precedence === `string`
        ) {
          e = Pm(n.href);
          let o = Ft(a).hoistableStyles;
          let s = o.get(e);
          if (!s) {
            a = a.ownerDocument || a;
            s = {
              type: `stylesheet`,
              instance: null,
              count: 0,
              state: {
                loading: 0,
                preload: null,
              },
            };
            o.set(e, s);
            if ((o = a.querySelector(Fm(e)))) {
              if (!o._p) {
                s.instance = o;
                s.state.loading = 5;
              }
            } else {
              o = map_1.get(e);
              if (!o) {
                o = {
                  rel: `preload`,
                  as: `style`,
                  href: n.href,
                  crossOrigin: n.crossOrigin,
                  integrity: n.integrity,
                  media: n.media,
                  hrefLang: n.hrefLang,
                  referrerPolicy: n.referrerPolicy,
                };
                map_1.set(e, o);
              }
              Lm(a, e, o, s.state);
            }
          }
          if (t && r === null) {
            throw Error(i(528, ``));
          }
          return s;
        }
        if (t && r !== null) {
          throw Error(i(529, ``));
        }
        return null;
      case `script`:
        t = n.async;
        n = n.src;
        if (
          typeof n === `string` &&
          t &&
          typeof t !== `function` &&
          typeof t !== `symbol`
        ) {
          n = Rm(n);
          t = Ft(a).hoistableScripts;
          r = t.get(n);
          if (!r) {
            r = {
              type: `script`,
              instance: null,
              count: 0,
              state: null,
            };
            t.set(n, r);
          }
          return r;
        }
        return {
          type: `void`,
          instance: null,
          count: 0,
          state: null,
        };
      default:
        throw Error(i(444, e));
    }
  }
  function Pm(e) {
    return `href="${tn(e)}"`;
  }
  function Fm(e) {
    return `link[rel="stylesheet"][${e}]`;
  }
  function Im(e) {
    return Object.assign({}, e, {
      "data-precedence": e.precedence,
      precedence: null,
    });
  }
  function Lm(e, t, n, state) {
    if ((t = e.querySelector(`link[rel="preload"][as="style"][${t}]`))) {
      if (t[At] !== true) {
        state.loading = 1;
        return;
      }
    } else {
      t = e.createElement(`link`);
      t[At] = true;
      t.onload = t.onerror = Lt.bind(null, t);
      np(t, `link`, n);
      It(t);
      e.head.appendChild(t);
    }
    state.preload = t;
    t.addEventListener(`load`, function () {
      return (state.loading |= 1);
    });
    t.addEventListener(`error`, function () {
      return (state.loading |= 2);
    });
  }
  function Rm(e) {
    return `[src="${tn(e)}"]`;
  }
  function zm(e) {
    return `script[async]${e}`;
  }
  function Bm(e, t, memoizedProps) {
    t.count++;
    if (t.instance === null) {
      switch (t.type) {
        case `style`:
          var r = e.querySelector(
            `style[data-href~="${tn(memoizedProps.href)}"]`,
          );
          if (r) {
            t.instance = r;
            It(r);
            return r;
          }
          var a = Object.assign({}, memoizedProps, {
            "data-href": memoizedProps.href,
            "data-precedence": memoizedProps.precedence,
            href: null,
            precedence: null,
          });
          r = (e.ownerDocument || e).createElement(`style`);
          It(r);
          np(r, `style`, a);
          Vm(r, memoizedProps.precedence, e);
          return (t.instance = r);
        case `stylesheet`:
          a = Pm(memoizedProps.href);
          var o = e.querySelector(Fm(a));
          if (o) {
            t.state.loading |= 4;
            t.instance = o;
            It(o);
            return o;
          }
          r = Im(memoizedProps);
          if ((a = map_1.get(a))) {
            Hm(r, a);
          }
          o = (e.ownerDocument || e).createElement(`link`);
          It(o);
          var s = o;
          s._p = new Promise((resolve, reject) => {
            s.onload = resolve;
            s.onerror = reject;
          });
          np(o, `link`, r);
          t.state.loading |= 4;
          Vm(o, memoizedProps.precedence, e);
          return (t.instance = o);
        case `script`:
          o = Rm(memoizedProps.src);
          if ((a = e.querySelector(zm(o)))) {
            t.instance = a;
            It(a);
            return a;
          }
          r = memoizedProps;
          if ((a = map_1.get(o))) {
            r = Object.assign({}, memoizedProps);
            Um(r, a);
          }
          e = e.ownerDocument || e;
          a = e.createElement(`script`);
          It(a);
          np(a, `link`, r);
          e.head.appendChild(a);
          return (t.instance = a);
        case `void`:
          return null;
        default:
          throw Error(i(443, t.type));
      }
    } else {
      if (t.type === `stylesheet` && !(t.state.loading & 4)) {
        r = t.instance;
        t.state.loading |= 4;
        Vm(r, memoizedProps.precedence, e);
      }
    }
    return t.instance;
  }
  function Vm(e, t, n) {
    for (
      var r = n.querySelectorAll(
          `link[rel="stylesheet"][data-precedence],style[data-precedence]`,
        ),
        i = r.length ? r[r.length - 1] : null,
        a = i,
        o = 0;
      o < r.length;
      o++
    ) {
      const s = r[o];
      if (s.dataset.precedence === t) {
        a = s;
      } else if (a !== i) {
        break;
      }
    }
    if (a) {
      a.parentNode.insertBefore(e, a.nextSibling);
    } else {
      t = n.nodeType === 9 ? n.head : n;
      t.insertBefore(e, t.firstChild);
    }
  }
  function Hm(e, t) {
    e.crossOrigin ??= t.crossOrigin;
    e.referrerPolicy ??= t.referrerPolicy;
    e.title ??= t.title;
  }
  function Um(e, t) {
    e.crossOrigin ??= t.crossOrigin;
    e.referrerPolicy ??= t.referrerPolicy;
    e.integrity ??= t.integrity;
  }
  var Wm = null;
  function Gm(e, t, n) {
    if (Wm === null) {
      var r = new Map();
      var i = (Wm = new Map());
      i.set(n, r);
    } else {
      i = Wm;
      r = i.get(n);
      if (!r) {
        r = new Map();
        i.set(n, r);
      }
    }
    if (r.has(e)) {
      return r;
    }
    r.set(e, null);
    n = n.getElementsByTagName(e);
    for (i = 0; i < n.length; i++) {
      const a = n[i];
      if (
        !(
          a[kt] ||
          a[Ct] ||
          (e === `link` && a.getAttribute(`rel`) === `stylesheet`)
        ) &&
        a.namespaceURI !== `http://www.w3.org/2000/svg`
      ) {
        let o = a.getAttribute(t) || ``;
        o = e + o;
        const s = r.get(o);
        if (s) {
          s.push(a);
        } else {
          r.set(o, [a]);
        }
      }
    }
    return r;
  }
  function Km(e, type, n) {
    e = e.ownerDocument || e;
    e.head.insertBefore(
      n,
      type === `title` ? e.querySelector(`head > title`) : null,
    );
  }
  function qm(e, t, n) {
    if (n === 1 || t.itemProp != null) {
      return false;
    }
    switch (e) {
      case `meta`:
      case `title`:
        return true;
      case `style`:
        if (
          typeof t.precedence !== `string` ||
          typeof t.href !== `string` ||
          t.href === ``
        ) {
          break;
        }
        return true;
      case `link`:
        if (
          typeof t.rel !== `string` ||
          typeof t.href !== `string` ||
          t.href === `` ||
          t.onLoad ||
          t.onError
        ) {
          break;
        }
        return (
          t.rel !== `stylesheet` ||
          ((e = t.disabled), typeof t.precedence === `string` && e == null)
        );
      case `script`:
        if (
          t.async &&
          typeof t.async !== `function` &&
          typeof t.async !== `symbol` &&
          !t.onLoad &&
          !t.onError &&
          t.src &&
          typeof t.src === `string`
        ) {
          return true;
        }
    }
    return false;
  }
  function Jm(e, t) {
    return (
      e === `img` &&
      t.src != null &&
      t.src !== `` &&
      t.onLoad == null &&
      t.loading !== `lazy`
    );
  }
  function Ym(e) {
    return !(e.type === `stylesheet` && !(e.state.loading & 3));
  }
  function Xm(e) {
    return (
      (e.width || 100) *
      (e.height || 100) *
      (typeof devicePixelRatio === `number` ? devicePixelRatio : 1) *
      0.25
    );
  }
  function Zm(e, t) {
    if (typeof t.decode === `function`) {
      e.imgCount++;
      if (!t.complete) {
        e.imgBytes += Xm(t);
        e.suspenseyImages.push(t);
      }
      e = rh.bind(e);
      t.decode().then(e, e);
    }
  }
  function Qm(e, t, n, r) {
    if (
      n.type === `stylesheet` &&
      (typeof r.media !== `string` || matchMedia(r.media).matches !== false) &&
      !(n.state.loading & 4)
    ) {
      if (n.instance === null) {
        let i = Pm(r.href);
        let a = t.querySelector(Fm(i));
        if (a) {
          t = a._p;
          if (typeof t === `object` && t && typeof t.then === `function`) {
            e.count++;
            e = nh.bind(e);
            t.then(e, e);
          }
          n.state.loading |= 4;
          n.instance = a;
          It(a);
          return;
        }
        a = t.ownerDocument || t;
        r = Im(r);
        if ((i = map_1.get(i))) {
          Hm(r, i);
        }
        a = a.createElement(`link`);
        It(a);
        const o = a;
        o._p = new Promise((resolve, reject) => {
          o.onload = resolve;
          o.onerror = reject;
        });
        np(a, `link`, r);
        n.instance = a;
      }
      if (e.stylesheets === null) {
        e.stylesheets = new Map();
      }
      e.stylesheets.set(n, t);
      if ((t = n.state.preload) && !(n.state.loading & 3)) {
        e.count++;
        n = nh.bind(e);
        t.addEventListener(`load`, n);
        t.addEventListener(`error`, n);
      }
    }
  }
  var $m = 0;
  function eh(e, t) {
    if (e.stylesheets && e.count === 0) {
      ah(e, e.stylesheets);
    }
    if (e.count > 0 || e.imgCount > 0) {
      return function (n) {
        const r = setTimeout(() => {
          if (e.stylesheets) {
            ah(e, e.stylesheets);
          }
          if (e.unsuspend) {
            const t = e.unsuspend;
            e.unsuspend = null;
            t();
          }
        }, 60000 + t);
        if (e.imgBytes > 0 && $m === 0) {
          $m = 62500 * op();
        }
        const i = setTimeout(
          () => {
            e.waitingForImages = false;
            if (
              e.count === 0 &&
              (e.stylesheets && ah(e, e.stylesheets), e.unsuspend)
            ) {
              const t = e.unsuspend;
              e.unsuspend = null;
              t();
            }
          },
          (e.imgBytes > $m ? 50 : 800) + t,
        );
        e.unsuspend = n;
        return function () {
          e.unsuspend = null;
          clearTimeout(r);
          clearTimeout(i);
        };
      };
    }
    return null;
  }
  function th(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) {
        ah(e, e.stylesheets);
      } else if (e.unsuspend) {
        const t = e.unsuspend;
        e.unsuspend = null;
        t();
      }
    }
  }
  function nh() {
    this.count--;
    th(this);
  }
  function rh() {
    this.imgCount--;
    th(this);
  }
  var ih = null;
  function ah(e, stylesheets) {
    e.stylesheets = null;
    if (e.unsuspend !== null) {
      e.count++;
      ih = new Map();
      stylesheets.forEach(oh, e);
      ih = null;
      nh.call(e);
    }
  }
  function oh(e, t) {
    if (!(t.state.loading & 4)) {
      let n = ih.get(e);
      if (n) {
        var r = n.get(null);
      } else {
        n = new Map();
        ih.set(e, n);
        for (
          var i = e.querySelectorAll(
              `link[data-precedence],style[data-precedence]`,
            ),
            a = 0;
          a < i.length;
          a++
        ) {
          var o = i[a];
          if (o.nodeName === `LINK` || o.getAttribute(`media`) !== `not all`) {
            n.set(o.dataset.precedence, o);
            r = o;
          }
        }
        if (r) {
          n.set(null, r);
        }
      }
      i = t.instance;
      o = i.getAttribute(`data-precedence`);
      a = n.get(o) || r;
      if (a === r) {
        n.set(null, i);
      }
      n.set(o, i);
      this.count++;
      r = nh.bind(this);
      i.addEventListener(`load`, r);
      i.addEventListener(`error`, r);
      if (a) {
        a.parentNode.insertBefore(i, a.nextSibling);
      } else {
        e = e.nodeType === 9 ? e.head : e;
        e.insertBefore(i, e.firstChild);
      }
      t.state.loading |= 4;
    }
  }
  var sh = {
    $$typeof: ie,
    Provider: null,
    Consumer: null,
    _currentValue: ge,
    _currentValue2: ge,
    _threadCount: 0,
  };
  function ch(e, t, n, r, i, a, o, s, c) {
    this.tag = 1;
    this.containerInfo = e;
    this.pingCache = this.current = this.pendingChildren = null;
    this.timeoutHandle = -1;
    this.callbackNode =
      this.next =
      this.pendingContext =
      this.context =
      this.cancelPendingCommit =
        null;
    this.callbackPriority = 0;
    this.expirationTimes = ft(-1);
    this.entangledLanes =
      this.shellSuspendCounter =
      this.errorRecoveryDisabledLanes =
      this.expiredLanes =
      this.warmLanes =
      this.pingedLanes =
      this.suspendedLanes =
      this.pendingLanes =
        0;
    this.entanglements = ft(0);
    this.hiddenUpdates = ft(null);
    this.identifierPrefix = r;
    this.onUncaughtError = i;
    this.onCaughtError = a;
    this.onRecoverableError = o;
    this.pooledCache = null;
    this.pooledCacheLanes = 0;
    this.formState = c;
    this.transitionTypes = null;
    this.incompleteTransitions = new Map();
  }
  function lh(e, t, isDehydrated, element, i, a, o, s, c, l, u, d) {
    e = new ch(e, t, isDehydrated, o, c, l, u, d, s);
    t = 1;
    if (a === true) {
      t |= 24;
    }
    a = ji(3, null, null, t);
    e.current = a;
    a.stateNode = e;
    t = Aa();
    t.refCount++;
    e.pooledCache = t;
    t.refCount++;
    a.memoizedState = {
      element,
      isDehydrated,
      cache: t,
    };
    po(a);
    return e;
  }
  function uh(e) {
    if (e) {
      return (e = ki);
    }
    return ki;
  }
  function dh(e, t, n, r, i, a) {
    i = uh(i);
    if (r.context === null) {
      r.context = i;
    } else {
      r.pendingContext = i;
    }
    r = ho(t);
    r.payload = {
      element: n,
    };
    a = a === undefined ? null : a;
    if (a !== null) {
      r.callback = a;
    }
    n = go(e, r, t);
    if (n !== null) {
      Pd(n, e, t);
      _o(n, e, t);
    }
  }
  function fh(e, t) {
    e = e.memoizedState;
    if (e !== null && e.dehydrated !== null) {
      const n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function ph(e, t) {
    fh(e, t);
    if ((e = e.alternate)) {
      fh(e, t);
    }
  }
  function mh(e) {
    if (e.tag === 13 || e.tag === 31) {
      const t = Ei(e, 67108864);
      if (t !== null) {
        Pd(t, e, 67108864);
      }
      ph(e, 67108864);
    }
  }
  function hh(e) {
    if (e.tag === 13 || e.tag === 31) {
      let t = jd();
      t = vt(t);
      const n = Ei(e, t);
      if (n !== null) {
        Pd(n, e, t);
      }
      ph(e, t);
    }
  }
  var gh = true;
  function _h(e, t, n, r) {
    const n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE_T =
      n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T;
    n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T = null;
    const r___DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE_p =
      r___DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.p;
    try {
      r___DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.p = 2;
      yh(e, t, n, r);
    } finally {
      r___DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.p =
        r___DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE_p;
      n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T =
        n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE_T;
    }
  }
  function vh(e, t, n, r) {
    const n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE_T =
      n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T;
    n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T = null;
    const r___DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE_p =
      r___DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.p;
    try {
      r___DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.p = 8;
      yh(e, t, n, r);
    } finally {
      r___DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.p =
        r___DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE_p;
      n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T =
        n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE_T;
    }
  }
  function yh(e, t, n, r) {
    if (gh) {
      let i = bh(r);
      if (i === null) {
        Kf(e, t, r, xh, n);
        Mh(e, r);
      } else if (Ph(i, e, t, n, r)) {
        r.stopPropagation();
      } else {
        Mh(e, r);
        if (t & 4 && jh.indexOf(e) > -1) {
          while (i !== null) {
            let a = Nt(i);
            if (a !== null) {
              switch (a.tag) {
                case 3:
                  a = a.stateNode;
                  if (a.current.memoizedState.isDehydrated) {
                    let o = ot(a.pendingLanes);
                    if (o !== 0) {
                      var s = a;
                      s.pendingLanes |= 2;
                      for (s.entangledLanes |= 2; o;) {
                        const c = 1 << (31 - $e(o));
                        s.entanglements[1] |= c;
                        o &= ~c;
                      }
                      Ef(a);
                      if (!(K & 6)) {
                        gd = unstable_now() + 500;
                        Df(0, false);
                      }
                    }
                  }
                  break;
                case 31:
                case 13:
                  s = Ei(a, 2);
                  if (s !== null) {
                    Pd(s, a, 2);
                  }
                  zd();
                  ph(a, 2);
              }
            }
            a = bh(r);
            if (a === null) {
              Kf(e, t, r, xh, n);
            }
            if (a === i) {
              break;
            }
            i = a;
          }
          if (i !== null) {
            r.stopPropagation();
          }
        } else {
          Kf(e, t, r, null, n);
        }
      }
    }
  }
  function bh(e) {
    e = yn(e);
    return Sh(e);
  }
  var xh = null;
  function Sh(e) {
    xh = null;
    e = Mt(e);
    if (e !== null) {
      const t = o(e);
      if (t === null) {
        e = null;
      } else {
        const n = t.tag;
        if (n === 13) {
          e = s(t);
          if (e !== null) {
            return e;
          }
          e = null;
        } else if (n === 31) {
          e = c(t);
          if (e !== null) {
            return e;
          }
          e = null;
        } else if (n === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated) {
            if (t.tag === 3) {
              return t.stateNode.containerInfo;
            }
            return null;
          }
          e = null;
        } else {
          if (t !== e) {
            e = null;
          }
        }
      }
    }
    xh = e;
    return null;
  }
  function Ch(e) {
    switch (e) {
      case `beforetoggle`:
      case `cancel`:
      case `click`:
      case `close`:
      case `contextmenu`:
      case `copy`:
      case `cut`:
      case `auxclick`:
      case `dblclick`:
      case `dragend`:
      case `dragstart`:
      case `drop`:
      case `focusin`:
      case `focusout`:
      case `input`:
      case `invalid`:
      case `keydown`:
      case `keypress`:
      case `keyup`:
      case `mousedown`:
      case `mouseup`:
      case `paste`:
      case `pause`:
      case `play`:
      case `pointercancel`:
      case `pointerdown`:
      case `pointerup`:
      case `ratechange`:
      case `reset`:
      case `seeked`:
      case `submit`:
      case `toggle`:
      case `touchcancel`:
      case `touchend`:
      case `touchstart`:
      case `volumechange`:
      case `change`:
      case `selectionchange`:
      case `textInput`:
      case `compositionstart`:
      case `compositionend`:
      case `compositionupdate`:
      case `beforeblur`:
      case `afterblur`:
      case `beforeinput`:
      case `blur`:
      case `fullscreenchange`:
      case `fullscreenerror`:
      case `focus`:
      case `hashchange`:
      case `popstate`:
      case `select`:
      case `selectstart`:
        return 2;
      case `drag`:
      case `dragenter`:
      case `dragexit`:
      case `dragleave`:
      case `dragover`:
      case `mousemove`:
      case `mouseout`:
      case `mouseover`:
      case `pointermove`:
      case `pointerout`:
      case `pointerover`:
      case `resize`:
      case `scroll`:
      case `touchmove`:
      case `wheel`:
      case `mouseenter`:
      case `mouseleave`:
      case `pointerenter`:
      case `pointerleave`:
        return 8;
      case `message`:
        switch (unstable_getCurrentPriorityLevel()) {
          case unstable_ImmediatePriority:
            return 2;
          case unstable_UserBlockingPriority:
            return 8;
          case unstable_NormalPriority:
          case unstable_LowPriority:
            return 32;
          case unstable_IdlePriority:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var wh = false;
  var Th = null;
  var Eh = null;
  var Dh = null;
  var map_2 = new Map();
  var map_3 = new Map();
  var Ah = [];
  var jh =
    `mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(
      ` `,
    );
  function Mh(e, t) {
    switch (e) {
      case `focusin`:
      case `focusout`:
        Th = null;
        break;
      case `dragenter`:
      case `dragleave`:
        Eh = null;
        break;
      case `mouseover`:
      case `mouseout`:
        Dh = null;
        break;
      case `pointerover`:
      case `pointerout`:
        map_2.delete(t.pointerId);
        break;
      case `gotpointercapture`:
      case `lostpointercapture`:
        map_3.delete(t.pointerId);
    }
  }
  function Nh(e, blockedOn, domEventName, eventSystemFlags, i, nativeEvent) {
    if (e === null || e.nativeEvent !== nativeEvent) {
      e = {
        blockedOn,
        domEventName,
        eventSystemFlags,
        nativeEvent,
        targetContainers: [i],
      };
      if (blockedOn !== null) {
        blockedOn = Nt(blockedOn);
        if (blockedOn !== null) {
          mh(blockedOn);
        }
      }
      return e;
    }
    e.eventSystemFlags |= eventSystemFlags;
    blockedOn = e.targetContainers;
    if (i !== null && blockedOn.indexOf(i) === -1) {
      blockedOn.push(i);
    }
    return e;
  }
  function Ph(e, t, n, r, i) {
    switch (t) {
      case `focusin`:
        Th = Nh(Th, e, t, n, r, i);
        return true;
      case `dragenter`:
        Eh = Nh(Eh, e, t, n, r, i);
        return true;
      case `mouseover`:
        Dh = Nh(Dh, e, t, n, r, i);
        return true;
      case `pointerover`:
        var a = i.pointerId;
        map_2.set(a, Nh(map_2.get(a) || null, e, t, n, r, i));
        return true;
      case `gotpointercapture`:
        a = i.pointerId;
        map_3.set(a, Nh(map_3.get(a) || null, e, t, n, r, i));
        return true;
    }
    return false;
  }
  function Fh(e) {
    let t = Mt(e.target);
    if (t !== null) {
      const n = o(t);
      if (n !== null) {
        t = n.tag;
        if (t === 13) {
          t = s(n);
          if (t !== null) {
            e.blockedOn = t;
            xt(e.priority, () => {
              hh(n);
            });
            return;
          }
        } else if (t === 31) {
          t = c(n);
          if (t !== null) {
            e.blockedOn = t;
            xt(e.priority, () => {
              hh(n);
            });
            return;
          }
        } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function Ih(e) {
    if (e.blockedOn !== null) {
      return false;
    }
    for (let t = e.targetContainers; t.length > 0;) {
      let n = bh(e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        const r = new n.constructor(n.type, n);
        vn = r;
        n.target.dispatchEvent(r);
        vn = null;
      } else {
        t = Nt(n);
        if (t !== null) {
          mh(t);
        }
        e.blockedOn = n;
        return false;
      }
      t.shift();
    }
    return true;
  }
  function Lh(e, t, n) {
    if (Ih(e)) {
      n.delete(t);
    }
  }
  function Rh() {
    wh = false;
    if (Th !== null && Ih(Th)) {
      Th = null;
    }
    if (Eh !== null && Ih(Eh)) {
      Eh = null;
    }
    if (Dh !== null && Ih(Dh)) {
      Dh = null;
    }
    map_2.forEach(Lh);
    map_3.forEach(Lh);
  }
  function zh(e, n) {
    if (e.blockedOn === n) {
      e.blockedOn = null;
      if (!wh) {
        wh = true;
        t.unstable_scheduleCallback(t.unstable_NormalPriority, Rh);
      }
    }
  }
  var Bh = null;
  function Vh(e) {
    if (Bh !== e) {
      Bh = e;
      t.unstable_scheduleCallback(t.unstable_NormalPriority, function () {
        if (Bh === e) {
          Bh = null;
        }
        for (let t = 0; t < e.length; t += 3) {
          const n = e[t];
          const r = e[t + 1];
          const i = e[t + 2];
          if (typeof r !== `function`) {
            if (Sh(r || n) === null) {
              continue;
            }
            break;
          }
          const a = Nt(n);
          if (a !== null) {
            e.splice(t, 3);
            t -= 3;
            $s(
              a,
              {
                pending: true,
                data: i,
                method: n.method,
                action: r,
              },
              r,
              i,
            );
          }
        }
      });
    }
  }
  function Hh(e) {
    function t(t) {
      return zh(t, e);
    }
    if (Th !== null) {
      zh(Th, e);
    }
    if (Eh !== null) {
      zh(Eh, e);
    }
    if (Dh !== null) {
      zh(Dh, e);
    }
    map_2.forEach(t);
    map_3.forEach(t);
    for (var n = 0; n < Ah.length; n++) {
      var r = Ah[n];
      if (r.blockedOn === e) {
        r.blockedOn = null;
      }
    }
    while (Ah.length > 0 && ((n = Ah[0]), n.blockedOn === null)) {
      Fh(n);
      if (n.blockedOn === null) {
        Ah.shift();
      }
    }
    n = (e.ownerDocument || e).$$reactFormReplay;
    if (n != null) {
      for (r = 0; r < n.length; r += 3) {
        let i = n[r];
        const a = n[r + 1];
        let o = i[wt] || null;
        if (typeof a === `function`) {
          if (!o) {
            Vh(n);
          }
        } else if (o) {
          let s = null;
          if (a && a.hasAttribute(`formAction`)) {
            i = a;
            if ((o = a[wt] || null)) {
              s = o.formAction;
            } else if (Sh(i) !== null) {
              continue;
            }
          } else {
            s = o.action;
          }
          if (typeof s === `function`) {
            n[r + 1] = s;
          } else {
            n.splice(r, 3);
            r -= 3;
          }
          Vh(n);
        }
      }
    }
  }
  function Uh() {
    function e(e) {
      if (e.canIntercept && e.info === `react-transition`) {
        e.intercept({
          handler: function () {
            return new Promise((resolve) => (i = resolve));
          },
          focusReset: `manual`,
          scroll: `manual`,
        });
      }
    }
    function t() {
      if (i !== null) {
        i();
        i = null;
      }
      if (!r) {
        setTimeout(n, 20);
      }
    }
    function n() {
      if (!r && !navigation.transition) {
        const e = navigation.currentEntry;
        if (e && e.url != null) {
          navigation.navigate(e.url, {
            state: e.getState(),
            info: `react-transition`,
            history: `replace`,
          });
        }
      }
    }
    if (typeof navigation === `object`) {
      var r = false;
      var i = null;
      navigation.addEventListener(`navigate`, e);
      navigation.addEventListener(`navigatesuccess`, t);
      navigation.addEventListener(`navigateerror`, t);
      setTimeout(n, 100);
      return function () {
        r = true;
        navigation.removeEventListener(`navigate`, e);
        navigation.removeEventListener(`navigatesuccess`, t);
        navigation.removeEventListener(`navigateerror`, t);
        if (i !== null) {
          i();
          i = null;
        }
      };
    }
  }
  function Wh(e) {
    this._internalRoot = e;
  }
  Gh.prototype.render = Wh.prototype.render = function (e) {
    const _internalRoot = this._internalRoot;
    if (_internalRoot === null) {
      throw Error(i(409));
    }
    dh(_internalRoot.current, jd(), e, _internalRoot, null, null);
  };
  Gh.prototype.unmount = Wh.prototype.unmount = function () {
    const _internalRoot = this._internalRoot;
    if (_internalRoot !== null) {
      this._internalRoot = null;
      const t = _internalRoot.containerInfo;
      dh(_internalRoot.current, 2, null, _internalRoot, null, null);
      zd();
      t[Tt] = null;
    }
  };
  function Gh(e) {
    this._internalRoot = e;
  }
  Gh.prototype.unstable_scheduleHydration = function (target) {
    if (target) {
      const priority = bt();
      target = {
        blockedOn: null,
        target,
        priority,
      };
      for (
        var n = 0;
        n < Ah.length && priority !== 0 && priority < Ah[n].priority;
        n++
      );
      Ah.splice(n, 0, target);
      if (n === 0) {
        Fh(target);
      }
    }
  };
  const n_version = n.version;
  if (n_version !== `19.3.1`) {
    throw Error(i(527, n_version, `19.3.1`));
  }
  r___DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.findDOMNode =
    function (e) {
      const e__reactInternals = e._reactInternals;
      if (e__reactInternals === undefined) {
        throw typeof e.render === `function`
          ? Error(i(188))
          : ((e = Object.keys(e).join(`,`)), Error(i(268, e)));
      }
      e = d(e__reactInternals);
      e = e === null ? null : p(e);
      return (e = e === null ? null : e.stateNode);
    };
  const qh = {
    bundleType: 0,
    version: `19.3.1`,
    rendererPackageName: `react-dom`,
    currentDispatcherRef:
      n___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    reconcilerVersion: `19.3.1`,
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ !== "undefined") {
    const Jh = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Jh.isDisabled && Jh.supportsFiber) {
      try {
        Xe = Jh.inject(qh);
        Ze = Jh;
      } catch {}
    }
  }
  e.createRoot = function (e, t) {
    if (!a(e)) {
      throw Error(i(299));
    }
    let n = false;
    let r = ``;
    let o = Sc;
    let s = Cc;
    let c = wc;
    if (t != null) {
      if (t.unstable_strictMode === true) {
        n = true;
      }
      if (t.identifierPrefix !== undefined) {
        r = t.identifierPrefix;
      }
      if (t.onUncaughtError !== undefined) {
        o = t.onUncaughtError;
      }
      if (t.onCaughtError !== undefined) {
        s = t.onCaughtError;
      }
      if (t.onRecoverableError !== undefined) {
        c = t.onRecoverableError;
      }
    }
    t = lh(e, 1, false, null, null, n, r, null, o, s, c, Uh);
    e[Tt] = t.current;
    Wf(e);
    return new Wh(t);
  };
  return e;
}
