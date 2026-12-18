import { d } from "./d.js";
let __wakaru_f_cache;
export function f() {
  if (__wakaru_f_cache) {
    return __wakaru_f_cache.exports;
  }
  const exports = {};
  const t = {
    exports,
  };
  __wakaru_f_cache = t;
  t.exports = d();
  return t.exports;
}
