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
