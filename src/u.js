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
