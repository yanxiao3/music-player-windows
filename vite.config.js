import { defineConfig } from 'vite';

// 前端源码由 2.6.27 的 Vite 构建产物逆向恢复（Wakaru 1.18.0）。
// 原构建用的是 automatic JSX runtime。这里也用 automatic：需要 JSX 的元素
// 由 react/jsx-runtime 生成，hooks 仍来自 bundle 内拆出的同一份 React。
// 注意不能用 jsxFactory: 'R.jsx' —— classic 转换会把 children 变成额外实参，
// 而 jsx-runtime 的 jsx(type, config, maybeKey) 只接收三个参数。
export default defineConfig({
  base: './',
  esbuild: {
    jsx: 'automatic',
    jsxImportSource: 'react',
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    target: 'es2020',
  },
});
