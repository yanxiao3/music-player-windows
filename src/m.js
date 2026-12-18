import { p } from "./p.js";
let __wakaru_m_cache;
export function m() {
  if (__wakaru_m_cache) {
    return __wakaru_m_cache.exports;
  }
  const exports = {};
  const t = {
    exports,
  };
  __wakaru_m_cache = t;
  function n() {
    if (
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ !== "undefined" &&
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE === `function`
    ) {
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (error) {
        console.error(error);
      }
    }
  }
  n();
  t.exports = p();
  return t.exports;
}
