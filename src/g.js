import { h } from "./h.js";
let __wakaru_g_cache;
export function g() {
  if (__wakaru_g_cache) {
    return __wakaru_g_cache.exports;
  }
  const exports = {};
  const t = {
    exports,
  };
  __wakaru_g_cache = t;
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
  t.exports = h();
  return t.exports;
}
