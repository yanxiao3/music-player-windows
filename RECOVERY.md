# 渲染层源码恢复说明

`src/` 不是最初工程的原文件，而是从 1.0（内部构建 2.6.27）发布的渲染层构建产物逆向恢复出来的源码。
它已经可以阅读、修改并用 Vite 重新构建出能正常运行的界面；变量名和文件划分是逆向工具给出的，不等同于最初作者的命名。

## 恢复依据

- 输入文件：`dist/assets/index-B09jbcCt.js`（2.6.27 的 Vite 单 chunk）
  - git blob 字节数：779,092
  - SHA-256：`f89296873744ce23dc0f6ea4775f46aaa84411981aca4aa9fe57beefc9478cba`
- 输入样式：`dist/assets/index-wPNacGjs.css`（81,074 字节，SHA-256 `c9730e1a3bac8c52acc60af4186fdff2004d7db2c1e9fb5f7e4b030cf73afca5`）
- 工具：**Wakaru 1.18.0**（npm 包 `wakaru`，在 Windows + Node 24.20.0 上运行）
  命令：`npx --yes wakaru "dist/assets/index-B09jbcCt.js" --unpack -o recovered --provenance --formatter`
- `recovery-provenance.json` 是 Wakaru 给出的模块来源与原始字符区间，未改动。

> 先尝试过 REA 的静态 JavaScript 应用分析：默认 1024 MiB 与提高到 4096 MiB 的 worker 都在这个
> 780 KB 的 bundle 上耗尽 V8 old-space 堆，REA 的 `recover_javascript_sources` 又要求本机没有的
> Linux x64 Wakaru；因此改用可在 Windows 上直接运行的 Wakaru CLI 完成恢复，没有改变应用代码行为。

## 恢复后的文件

| 文件 | 来源/用途 |
| --- | --- |
| `src/App.jsx` | Wakaru 从 chunk 中解出的应用代码主体（含 lucide 图标定义），已还原 JSX 语法，约 1.24 万行 |
| `src/h.js`、`src/g.js`（及 `d.js`、`f.js`、`m.js`、`p.js`） | 原 chunk 内的 React DOM 及运行库，供 React 使用；不要与 `node_modules` 里的 React DOM 混用 |
| `src/l.js`、`src/u.js` | 原 chunk 内的 React 核心 |
| `src/Ot.js`、`src/require_R.js` | 原 chunk 内的 JSX runtime |
| `src/index.css` | 原 `dist/assets/index-wPNacGjs.css` 原样拷贝为源样式 |
| `src/assets/app-icon.png`、`wechat-pay.png`、`alipay.png` | 原构建产物里的三张 PNG，改成可读文件名后由 `new URL('./assets/...', import.meta.url)` 引用 |
| `index.html`、`src/main.jsx`、`vite.config.js` | 重建的 Vite 入口与配置（原来没有随产物保留） |
| `electron-builder.yml`、`build/icon.ico` | 按 2.6.27 打包时使用的参数重建的 Windows 打包配置与图标 |

## 恢复中做的人工修正

1. Wakaru 把 `react-dom` 中一个 `typeof props.is === 'string' ? createElement('select', { is }) : ...` 分支误还原成
   `<select is={...} />`（`src/h.js` 的 `select` 分支）。那一段的 `s` 是 DOM `document` 而不是 JSX 运行时，
   已改回 `s.createElement('select', { is: t_pendingProps.is })`。
2. `src/App.jsx` 里三处 `new URL(...)` 资源引用改为 `./assets/app-icon.png` 等本地可读文件名。
3. 恢复后的 JSX 用 **automatic runtime**（`vite.config.js` 的 `jsx: 'automatic'`）。不要改成 `jsxFactory: 'R.jsx'` 的
   classic 转换：classic 会把 children 变成额外实参，而 `Ot.js` 的 `jsx(type, config, maybeKey)` 只接三个参数，
   会把 children 丢掉（第一次重建时界面只剩一个空外壳，就是这个原因）。
4. `src/Ot.js` 加了 `if (n == null) n = {}` 的防御（初次用 classic 转换时暴露；保留不影响 automatic 运行）。

## 验证

- 环境：Node 24.20.0、npm 11.19.0、Vite 8.4.4、Electron 33.4.11（来自 `package.json` 的 devDependencies）。
- `npm install` 成功；`npx vite build` 成功（16→18 modules transformed，产物在 `dist/`）。
- 新产物：`dist/assets/index-CHFmR9C2.js` 411,296 字节，SHA-256 `67e0f20759cd543153e96f754bf2b2bad4ee52ef60f666aa67eb218eed012892`；
  `dist/assets/index-JXWauMAc.css` 82,863 字节（Vite 重新输出，CSS 内容来自原构建产物）。
  新 JS 哈希与旧文件不同：Vite 8 的压缩/转换与原来不同，但行为已实测一致。
- 用**隔离用户数据目录**（`MUSIC_USER_DATA`，未碰真实登录/队列/曲库）启动 Electron + CDP 9360 实测：
  - 页面 `#root` 正常渲染；`document.body.innerText` 含“本地音乐 / 账号音乐 / 网易云 / QQ音乐 / 汽水音乐 / 多源歌单 / 已登录 3 个平台”等界面；
  - 点击“已登录 3 个平台”按钮后弹出账号面板，文本含“音乐账号”与“SVIP”；
  - 截图核对过背景流体、封面、歌词、底部播放条与原来一致；
  - 控制台没有 Uncaught 异常（只有 Electron 自带的 CSP 安全提醒）。
- `electron/` 主进程代码与 2.6.27 发布版完全一致，本次未修改。

## 限制

- 原工程没有发布 source map，无法恢复最初的组件名、文件边界或注释；`App.jsx` 里的变量名大多是压缩器/逆向工具的临时名。
- 这是一个**可继续开发的行为等价前端基线**，不是“找回了原始仓库”。如之后拿到原工程，应以原工程为准。
