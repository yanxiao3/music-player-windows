// ReactDOM 客户端入口（动态 import 包装）：g() 返回 ReactDOM 对象，Et = g()。由原构建的 react-dom/client 拆出。
// 逆向恢复自动生成，通常不需要手改；不要与 node_modules/react-dom 混用。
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
