// React 核心实现（原 chunk 中的 react 包主体）。逆向恢复自动生成。
let __wakaru_l_cache;
export function l() {
  if (__wakaru_l_cache) {
    return __wakaru_l_cache;
  }
  const e = {};
  __wakaru_l_cache = e;
  const t = Symbol.for(`react.transitional.element`);
  const n = Symbol.for(`react.portal`);
  const r = Symbol.for(`react.fragment`);
  const i = Symbol.for(`react.strict_mode`);
  const a = Symbol.for(`react.profiler`);
  const o = Symbol.for(`react.consumer`);
  const s = Symbol.for(`react.context`);
  const c = Symbol.for(`react.forward_ref`);
  const l = Symbol.for(`react.suspense`);
  const u = Symbol.for(`react.memo`);
  const d = Symbol.for(`react.lazy`);
  const f = Symbol.for(`react.activity`);
  const p = Symbol.for(`react.view_transition`);
  function h(e) {
    if (typeof e !== `object` || !e) {
      return null;
    }
    e = (Symbol.iterator && e[Symbol.iterator]) || e[`@@iterator`];
    if (typeof e === `function`) {
      return e;
    }
    return null;
  }
  const g = {
    isMounted: function () {
      return false;
    },
    enqueueForceUpdate: function () {},
    enqueueReplaceState: function () {},
    enqueueSetState: function () {},
  };
  const v = {};
  function y(e, t, n) {
    this.props = e;
    this.context = t;
    this.refs = v;
    this.updater = n || g;
  }
  y.prototype.isReactComponent = {};
  y.prototype.setState = function (e, t) {
    if (typeof e !== `object` && typeof e !== `function` && e != null) {
      throw Error(
        `takes an object of state variables to update or a function which returns an object of state variables.`,
      );
    }
    this.updater.enqueueSetState(this, e, t, `setState`);
  };
  y.prototype.forceUpdate = function (e) {
    this.updater.enqueueForceUpdate(this, e, `forceUpdate`);
  };
  function b() {}
  b.prototype = y.prototype;
  function x(e, t, n) {
    this.props = e;
    this.context = t;
    this.refs = v;
    this.updater = n || g;
  }
  const S = (x.prototype = new b());
  S.constructor = x;
  Object.assign(S, y.prototype);
  S.isPureReactComponent = true;
  function C() {}
  const w = {
    H: null,
    A: null,
    T: null,
    S: null,
  };
  const hasOwnProperty = Object.prototype.hasOwnProperty;
  function E(e, key, props) {
    const r_ref = props.ref;
    return {
      $$typeof: t,
      type: e,
      key,
      ref: r_ref === undefined ? null : r_ref,
      props,
    };
  }
  function D(e, t) {
    return E(e.type, t, e.props);
  }
  function te(e) {
    return typeof e === `object` && !!e && e.$$typeof === t;
  }
  function O(e) {
    const t = {
      "=": `=0`,
      ":": `=2`,
    };
    return `\$${e.replace(/[=:]/g, (e) => t[e])}`;
  }
  const k = /\/+/g;
  function A(e, t) {
    if (typeof e === `object` && e && e.key != null) {
      return O(`${e.key}`);
    }
    return t.toString(36);
  }
  function ne(e) {
    switch (e.status) {
      case `fulfilled`:
        return e.value;
      case `rejected`:
        throw e.reason;
      default:
        if (typeof e.status === `string`) {
          e.then(C, C);
        } else {
          e.status = `pending`;
          e.then(
            (t) => {
              if (e.status === `pending`) {
                e.status = `fulfilled`;
                e.value = t;
              }
            },
            (t) => {
              if (e.status === `pending`) {
                e.status = `rejected`;
                e.reason = t;
              }
            },
          );
        }
        switch (e.status) {
          case `fulfilled`:
            return e.value;
          case `rejected`:
            throw e.reason;
        }
    }
    throw e;
  }
  function re(e, r, i, a, o) {
    let s = typeof e;
    if (s === `undefined` || s === `boolean`) {
      e = null;
    }
    let c = false;
    if (e === null) {
      c = true;
    } else {
      switch (s) {
        case `bigint`:
        case `string`:
        case `number`:
          c = true;
          break;
        case `object`:
          switch (e.$$typeof) {
            case t:
            case n:
              c = true;
              break;
            case d:
              c = e._init;
              return re(c(e._payload), r, i, a, o);
          }
      }
    }
    if (c) {
      o = o(e);
      c = a === `` ? `.${A(e, 0)}` : a;
      if (Array.isArray(o)) {
        i = ``;
        if (c != null) {
          i = `${c.replace(k, `$&/`)}/`;
        }
        re(o, r, i, ``, function (e) {
          return e;
        });
      } else if (o != null) {
        if (te(o)) {
          o = D(
            o,
            i +
              (o.key == null || (e && e.key === o.key)
                ? ``
                : `${`${o.key}`.replace(k, `$&/`)}/`) +
              c,
          );
        }
        r.push(o);
      }
      return 1;
    }
    c = 0;
    const l = a === `` ? `.` : `${a}:`;
    if (Array.isArray(e)) {
      for (var u = 0; u < e.length; u++) {
        a = e[u];
        s = l + A(a, u);
        c += re(a, r, i, s, o);
      }
    } else {
      u = h(e);
      if (typeof u === `function`) {
        e = u.call(e);
        for (u = 0; !(a = e.next()).done;) {
          a = a.value;
          s = l + A(a, u++);
          c += re(a, r, i, s, o);
        }
      } else if (s === `object`) {
        if (typeof e.then === `function`) {
          return re(ne(e), r, i, a, o);
        }
        r = String(e);
        throw Error(
          `Objects are not valid as a React child (found: ${r === `[object Object]` ? `object with keys {${Object.keys(e).join(`, `)}}` : r}). If you meant to render a collection of children, use an array instead.`,
        );
      }
    }
    return c;
  }
  function map(e, t, n) {
    if (e == null) {
      return e;
    }
    const r = [];
    let i = 0;
    re(e, r, ``, ``, function (e) {
      return t.call(n, e, i++);
    });
    return r;
  }
  function _init(e) {
    if (e._status === -1) {
      const t = e._result();
      t.then(
        (n) => {
          if (e._status === 0 || e._status === -1) {
            e._status = 1;
            e._result = n;
            if (t.status === undefined) {
              t.status = `fulfilled`;
              t.value = n;
            }
          }
        },
        (n) => {
          if (e._status === 0 || e._status === -1) {
            e._status = 2;
            e._result = n;
            if (t.status === undefined) {
              t.status = `rejected`;
              t.reason = n;
            }
          }
        },
      );
      if (e._status === -1) {
        e._status = 0;
        e._result = t;
      }
    }
    if (e._status === 1) {
      return e._result.default;
    }
    throw e._result;
  }
  const oe =
    typeof reportError === `function`
      ? reportError
      : function (error) {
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
  function j(e) {
    const t = w.T;
    const n = {};
    n.types = t === null ? null : t.types;
    w.T = n;
    try {
      const r = e();
      const i = w.S;
      if (i !== null) {
        i(n, r);
      }
      if (typeof r === `object` && r && typeof r.then === `function`) {
        r.then(C, oe);
      }
    } catch (error) {
      oe(error);
    } finally {
      if (t !== null && n.types !== null) {
        t.types = n.types;
      }
      w.T = t;
    }
  }
  function M(e) {
    const t = w.T;
    if (t !== null) {
      const n = t.types;
      if (n === null) {
        t.types = [e];
      } else if (n.indexOf(e) === -1) {
        n.push(e);
      }
    } else {
      j(M.bind(null, e));
    }
  }
  const N = {
    map,
    forEach: function (e, t, n) {
      map(
        e,
        function () {
          t.apply(this, arguments);
        },
        n,
      );
    },
    count: function (e) {
      let t = 0;
      map(e, () => {
        t++;
      });
      return t;
    },
    toArray: function (e) {
      return map(e, (e) => e) || [];
    },
    only: function (e) {
      if (!te(e)) {
        throw Error(
          `React.Children.only expected to receive a single React element child.`,
        );
      }
      return e;
    },
  };
  e.Activity = f;
  e.Children = N;
  e.Component = y;
  e.Fragment = r;
  e.Profiler = a;
  e.PureComponent = x;
  e.StrictMode = i;
  e.Suspense = l;
  e.ViewTransition = p;
  e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = w;
  e.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function (e) {
      return w.H.useMemoCache(e);
    },
  };
  e.addTransitionType = M;
  e.cache = function (e) {
    return function () {
      return e.apply(null, arguments);
    };
  };
  e.cacheSignal = function () {
    return null;
  };
  e.cloneElement = function (e, t, n) {
    if (e == null) {
      throw Error(`The argument must be a React element, but you passed ${e}.`);
    }
    const r = Object.assign({}, e.props);
    let e_key = e.key;
    if (t != null) {
      if (t.key !== undefined) {
        e_key = `${t.key}`;
      }
      for (a in t) {
        if (
          !(
            !hasOwnProperty.call(t, a) ||
            a === `key` ||
            a === `__self` ||
            a === `__source` ||
            (a === `ref` && t.ref === undefined)
          )
        ) {
          r[a] = t[a];
        }
      }
    }
    var a = arguments.length - 2;
    if (a === 1) {
      r.children = n;
    } else if (a > 1) {
      const o = Array(a);
      for (let s = 0; s < a; s++) {
        o[s] = arguments[s + 2];
      }
      r.children = o;
    }
    return E(e.type, e_key, r);
  };
  e.createContext = function (e) {
    e = {
      $$typeof: s,
      _currentValue: e,
      _currentValue2: e,
      _threadCount: 0,
      Provider: null,
      Consumer: null,
    };
    e.Provider = e;
    e.Consumer = {
      $$typeof: o,
      _context: e,
    };
    return e;
  };
  e.createElement = function (e, t, n) {
    let r;
    const i = {};
    let a = null;
    if (t != null) {
      if (t.key !== undefined) {
        a = `${t.key}`;
      }
      for (r in t) {
        if (
          hasOwnProperty.call(t, r) &&
          r !== `key` &&
          r !== `__self` &&
          r !== `__source`
        ) {
          i[r] = t[r];
        }
      }
    }
    let o = arguments.length - 2;
    if (o === 1) {
      i.children = n;
    } else if (o > 1) {
      const s = Array(o);
      for (let c = 0; c < o; c++) {
        s[c] = arguments[c + 2];
      }
      i.children = s;
    }
    if (e && e.defaultProps) {
      o = e.defaultProps;
      for (r in o) {
        if (i[r] === undefined) {
          i[r] = o[r];
        }
      }
    }
    return E(e, a, i);
  };
  e.createRef = function () {
    return {
      current: null,
    };
  };
  e.forwardRef = function (render) {
    return {
      $$typeof: c,
      render,
    };
  };
  e.isValidElement = te;
  e.lazy = function (_result) {
    return {
      $$typeof: d,
      _payload: {
        _status: -1,
        _result,
      },
      _init,
    };
  };
  e.memo = function (e, t) {
    return {
      $$typeof: u,
      type: e,
      compare: t === undefined ? null : t,
    };
  };
  e.startTransition = j;
  e.unstable_useCacheRefresh = function () {
    return w.H.useCacheRefresh();
  };
  e.use = function (e) {
    return w.H.use(e);
  };
  e.useActionState = function (e, t, n) {
    return w.H.useActionState(e, t, n);
  };
  e.useCallback = function (e, t) {
    return w.H.useCallback(e, t);
  };
  e.useContext = function (e) {
    return w.H.useContext(e);
  };
  e.useDebugValue = function () {};
  e.useDeferredValue = function (e, t) {
    return w.H.useDeferredValue(e, t);
  };
  e.useEffect = function (e, t) {
    return w.H.useEffect(e, t);
  };
  e.useEffectEvent = function (e) {
    return w.H.useEffectEvent(e);
  };
  e.useId = function () {
    return w.H.useId();
  };
  e.useImperativeHandle = function (e, t, n) {
    return w.H.useImperativeHandle(e, t, n);
  };
  e.useInsertionEffect = function (e, t) {
    return w.H.useInsertionEffect(e, t);
  };
  e.useLayoutEffect = function (e, t) {
    return w.H.useLayoutEffect(e, t);
  };
  e.useMemo = function (e, t) {
    return w.H.useMemo(e, t);
  };
  e.useOptimistic = function (e, t) {
    return w.H.useOptimistic(e, t);
  };
  e.useReducer = function (e, t, n) {
    return w.H.useReducer(e, t, n);
  };
  e.useRef = function (e) {
    return w.H.useRef(e);
  };
  e.useState = function (e) {
    return w.H.useState(e);
  };
  e.useSyncExternalStore = function (e, t, n) {
    return w.H.useSyncExternalStore(e, t, n);
  };
  e.useTransition = function () {
    return w.H.useTransition();
  };
  e.version = `19.3.1`;
  return e;
}
