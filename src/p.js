// React 内部辅助模块（引入 u.js，由 m.js 使用）。逆向恢复自动生成。
import { u } from "./u.js";
let __wakaru_p_cache;
export function p() {
  if (__wakaru_p_cache) {
    return __wakaru_p_cache;
  }
  const e = {};
  __wakaru_p_cache = e;
  const t = u();
  function n(e) {
    let t = `https://react.dev/errors/${e}`;
    if (arguments.length > 1) {
      t += `?args[]=${encodeURIComponent(arguments[1])}`;
      for (let n = 2; n < arguments.length; n++) {
        t += `&args[]=${encodeURIComponent(arguments[n])}`;
      }
    }
    return `Minified React error #${e}; visit ${t} for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`;
  }
  function r() {}
  const i = {
    d: {
      f: r,
      r: function () {
        throw Error(n(522));
      },
      D: r,
      C: r,
      L: r,
      m: r,
      X: r,
      S: r,
      M: r,
    },
    p: 0,
    findDOMNode: null,
  };
  const a = Symbol.for(`react.portal`);
  const o = Symbol.for(`react.recoverable`);
  const s = Symbol.for(`react.optimistic_key`);
  function c(children, containerInfo, implementation, r = null) {
    return {
      $$typeof: a,
      key: r == null ? null : r === s ? s : `${r}`,
      children,
      containerInfo,
      implementation,
    };
  }
  const t___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE =
    t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function d(e, crossOrigin) {
    if (e === `font`) {
      return ``;
    }
    if (typeof crossOrigin === `string`) {
      if (crossOrigin === `use-credentials`) {
        return crossOrigin;
      }
      return ``;
    }
  }
  e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = i;
  e.browser = function (_reason) {
    return {
      $$typeof: o,
      _reason,
    };
  };
  e.createPortal = function (e, t, r = null) {
    if (!t || (t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11)) {
      throw Error(n(299));
    }
    return c(e, t, null, r);
  };
  e.flushSync = function (e) {
    const t___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE_T =
      t___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T;
    const n = i.p;
    try {
      t___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T =
        null;
      i.p = 2;
      if (e) {
        return e();
      }
    } finally {
      t___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T =
        t___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE_T;
      i.p = n;
      i.d.f();
    }
  };
  e.preconnect = function (e, t) {
    if (typeof e === `string`) {
      if (t) {
        t = t.crossOrigin;
        t =
          typeof t === `string`
            ? t === `use-credentials`
              ? t
              : ``
            : undefined;
      } else {
        t = null;
      }
      i.d.C(e, t);
    }
  };
  e.prefetchDNS = function (e) {
    if (typeof e === `string`) {
      i.d.D(e);
    }
  };
  e.preinit = function (e, t) {
    if (typeof e === `string` && t && typeof t.as === `string`) {
      const n = t.as;
      const r = d(n, t.crossOrigin);
      const integrity =
        typeof t.integrity === `string` ? t.integrity : undefined;
      const fetchPriority =
        typeof t.fetchPriority === `string` ? t.fetchPriority : undefined;
      if (n === `style`) {
        i.d.S(e, typeof t.precedence === `string` ? t.precedence : undefined, {
          crossOrigin: r,
          integrity,
          fetchPriority,
        });
      } else if (n === `script`) {
        i.d.X(e, {
          crossOrigin: r,
          integrity,
          fetchPriority,
          nonce: typeof t.nonce === `string` ? t.nonce : undefined,
        });
      }
    }
  };
  e.preinitModule = function (e, t) {
    if (typeof e === `string`) {
      if (typeof t === `object` && t) {
        if (t.as == null || t.as === `script`) {
          const n = d(t.as, t.crossOrigin);
          i.d.M(e, {
            crossOrigin: n,
            integrity:
              typeof t.integrity === `string` ? t.integrity : undefined,
            nonce: typeof t.nonce === `string` ? t.nonce : undefined,
            fetchPriority:
              typeof t.fetchPriority === `string` ? t.fetchPriority : undefined,
          });
        }
      } else {
        t ?? i.d.M(e);
      }
    }
  };
  e.preload = function (e, t) {
    if (
      typeof e === `string` &&
      typeof t === `object` &&
      t &&
      typeof t.as === `string`
    ) {
      const n = t.as;
      const r = d(n, t.crossOrigin);
      i.d.L(e, n, {
        crossOrigin: r,
        integrity: typeof t.integrity === `string` ? t.integrity : undefined,
        nonce: typeof t.nonce === `string` ? t.nonce : undefined,
        type: typeof t.type === `string` ? t.type : undefined,
        fetchPriority:
          typeof t.fetchPriority === `string` ? t.fetchPriority : undefined,
        referrerPolicy:
          typeof t.referrerPolicy === `string` ? t.referrerPolicy : undefined,
        imageSrcSet:
          typeof t.imageSrcSet === `string` ? t.imageSrcSet : undefined,
        imageSizes: typeof t.imageSizes === `string` ? t.imageSizes : undefined,
        media: typeof t.media === `string` ? t.media : undefined,
      });
    }
  };
  e.preloadModule = function (e, t) {
    if (typeof e === `string`) {
      if (t) {
        const n = d(t.as, t.crossOrigin);
        i.d.m(e, {
          as: typeof t.as === `string` && t.as !== `script` ? t.as : undefined,
          crossOrigin: n,
          integrity: typeof t.integrity === `string` ? t.integrity : undefined,
          nonce: typeof t.nonce === `string` ? t.nonce : undefined,
          fetchPriority:
            typeof t.fetchPriority === `string` ? t.fetchPriority : undefined,
        });
      } else {
        i.d.m(e);
      }
    }
  };
  e.requestFormReset = function (e) {
    i.d.r(e);
  };
  e.unstable_batchedUpdates = function (e, t) {
    return e(t);
  };
  e.useFormState = function (e, t, n) {
    return t___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.H.useFormState(
      e,
      t,
      n,
    );
  };
  e.useFormStatus = function () {
    return t___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.H.useHostTransitionStatus();
  };
  e.version = `19.3.1`;
  return e;
}
