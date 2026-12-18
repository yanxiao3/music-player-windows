// JSX 运行时（jsx / jsxs / Fragment）。逆向恢复自动生成。
// 人工修正：jsx(type, config, maybeKey) 的 config 预期是对象；原 classic 转换会传 null，故开头补了 if (n == null) n = {}。
let __wakaru_Ot_cache;
export function Ot() {
  if (__wakaru_Ot_cache) {
    return __wakaru_Ot_cache;
  }
  const e = {};
  __wakaru_Ot_cache = e;
  const $$typeof = Symbol.for(`react.transitional.element`);
  function n(type, n, props) {
    // 原自动 JSX 运行时总会收到 config 对象；classic 工厂在无属性元素时会传 null。
    if (n == null) {
      n = {};
    }
    let i = null;
    if (props !== undefined) {
      i = `${props}`;
    }
    if (n.key !== undefined) {
      i = `${n.key}`;
    }
    if (`key` in n) {
      props = {};
      for (const a in n) {
        if (a !== `key`) {
          props[a] = n[a];
        }
      }
    } else {
      props = n;
    }
    n = props.ref;
    return {
      $$typeof,
      type,
      key: i,
      ref: n === undefined ? null : n,
      props,
    };
  }
  e.Fragment = Symbol.for(`react.fragment`);
  e.jsx = n;
  e.jsxs = n;
  return e;
}
