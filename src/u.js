// React 包的包装入口：u() 返回 l() 的 exports；App.jsx 的 E 来自它。逆向恢复自动生成。
import { l } from "./l.js";
let __wakaru_u_cache;
export function u() {
  if (__wakaru_u_cache) {
    return __wakaru_u_cache.exports;
  }
  const exports = {};
  const t = {
    exports,
  };
  __wakaru_u_cache = t;
  t.exports = l();
  return t.exports;
}
