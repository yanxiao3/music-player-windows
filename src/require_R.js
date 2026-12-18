// JSX 运行时包装入口：require_R() 返回 Ot() 的 exports。逆向恢复自动生成。
import { Ot } from "./Ot.js";
let __wakaru_require_R_cache;
export function require_R() {
  if (__wakaru_require_R_cache) {
    return __wakaru_require_R_cache.exports;
  }
  const exports = {};
  const t = {
    exports,
  };
  __wakaru_require_R_cache = t;
  t.exports = Ot();
  return t.exports;
}
