# `src/` 文件说明（逆向恢复）

这个目录的渲染层代码来自 **2.6.27 的 Vite 构建产物**（`dist/assets/index-B09jbcCt.js`，779,092 B），
不是最初工程的原文件。Wakaru 1.18.0 拆包并恢复 JSX 后，按功能整理成下面的文件；
改名前后的组件名、变量名是恢复工具给的，不是原作者起的名字。完整方法与限制见根目录
[`RECOVERY.md`](../RECOVERY.md)。

| 文件 | 行数 | 内容 |
| --- | ---: | --- |
| `main.jsx` | 5 | 浏览器入口：引入 `index.css` 与 `App.jsx`，挂载节点在 `App.jsx` 末尾 |
| `App.jsx` | 12,435 | **应用全部界面与前端逻辑**；搜索 `// ==== [` 可按区块跳读（见下） |
| `index.css` | 233 | 原 Vite 产出的样式（Tailwind v4 输出加手写动效），作源样式原样拷贝，Vite 重新生成产物 |
| `g.js` | 30 | ReactDOM 客户端入口：`g()` 返回 ReactDOM 对象（`Et = g()`） |
| `h.js` | 17,740 | ReactDOM 客户端运行时主体（约 1.7 万行，逆向还原） |
| `f.js` / `d.js` | 16 / 364 | ReactDOM 的内部辅助模块 |
| `l.js` | 576 | React 核心实现 |
| `u.js` | 16 | React 包装入口：`u()` 返回核心（`E = c(u(), 1)`） |
| `m.js` / `p.js` | 29 / 220 | React 的内部辅助模块 |
| `Ot.js` | 47 | JSX runtime（`jsx` / `jsxs` / `Fragment`） |
| `require_R.js` | 16 | JSX runtime 包装入口：`require_R()` 返回 `Ot()` |

## App.jsx 怎么读

1. 文件头有来源、阅读顺序、运行时（`E` / `Et` / `R`）说明。
2. 开头约 1,500 行是 esbuild 模块辅助代码与 lucide 图标定义；从
   `// ==== [界面外壳 · 侧边栏]` 开始才是应用组件。
3. 搜索 **`// ==== [`** 有 39 个区块标记，例如：
   - `[界面外壳 · 侧边栏]`、`[视图 · 正在播放]`、`[底部播放栏]`
   - `[弹窗 · 平台扫码登录]`、`[组件 · 网易云扫码]`、`[弹窗 · 账号面板]`
   - `[弹窗 · 添加到歌单]`、`[面板 · 播放队列]`、`[视觉 · 流体背景]`
   - `[运行时]`、`[桥接]`、`[根组件]`、`[挂载]`
4. 末尾的 `PiComponent` 是根组件（主状态 / 视图 / 播放队列）；
   最底下一行 `Et.createRoot(...).render(<PiComponent />)` 是挂载点。
5. 改界面只改 `App.jsx` 与 `index.css`；`h/g/f/d/l/u/m/p/Ot/require_R` 都是原 bundle
   里拆出的 React 运行时，**不要换成 npm React 的另一个实例**（hooks 会失效）。

## 注释到什么程度

- 原工程的注释、原始变量名和 source map **没有保留下来**，不可能逐行恢复原注释。
- 恢复后补写的注释是：`App.jsx` 文件头 + 39 个区块标记 + 各组件用途；
  React/DOM 那 9 个恢复文件只加了文件头说明（约 1.8 万行的 `h.js` 没有逐行注释）；
  `index.css` 顶部有来源说明；`electron/` 是原生可读源码，原有业务注释已保留。
- 人工修正的 4 处（JSX 的 `<select is={...}>`、`Ot.js` 空 config、Vite `jsx-runtime`、删除测试遗留）都写在
  [`RECOVERY.md`](../RECOVERY.md)。
