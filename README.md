# 均“衡”音乐 1.0

本地音乐播放器 · Windows 桌面版（Electron + React）

**[⬇️ 下载 均“衡”音乐 1.0 安装包（Windows 10 / 11 x64）](https://github.com/yanxiao3/music-player-windows/releases/download/v1.0/Junheng-Music-1.0-Setup.exe)**

下载后双击安装即可；也可以在 [Releases](https://github.com/yanxiao3/music-player-windows/releases) 页面查看发布说明。

一个以本地曲库为主、可同时登录网易云音乐 / QQ 音乐 / 汽水音乐的 Windows 桌面播放器。

## 功能

- **本地曲库**：导入歌曲文件 / 文件夹，支持 mp3、flac、wav、m4a、ogg、aac、opus、wma 等；自动读取标签、封面与歌词。
- **三家平台账号**：扫码登录网易云音乐、QQ 音乐、汽水音乐，可同时在线；歌单、喜欢、歌词与统一播放队列。
- **自建歌单**：本地歌曲与三家平台的在线歌曲可以混放在同一个歌单里，跨来源「播放全部」。
- **音质菜单**：按当前平台与歌曲切换档位；汽水音乐提供标准、高品、极高，以及会员专享的 **无损 FLAC / Hi-Res / 空间音频** 三档，平台没有对应档位时自动回退并如实显示。
- **播放界面**：封面、逐行滚动的歌词、动态取色流体背景、播放队列与会员账号面板。
- **其他**：听歌打卡、搜索、多平台音乐账号状态自动刷新等。

## 下载

- **[均“衡”音乐 1.0 安装包（Windows 10 / 11 x64）](https://github.com/yanxiao3/music-player-windows/releases/download/v1.0/Junheng-Music-1.0-Setup.exe)**
- 文件名：`Junheng-Music-1.0-Setup.exe`，约 96.4 MB。
- 下载后双击安装，按向导完成即可。

## 仓库结构

| 路径 | 内容 |
| --- | --- |
| `electron/` | Electron 主进程、preload 与各平台接口源码（未压缩 JavaScript） |
| `src/` | 渲染层 React 源码（由 2.6.27 上线构建产物逆向恢复，见下方“本地开发”） |
| `dist/` | 渲染层 Vite 构建产物（`npm run build` 生成） |
| `index.html`、`vite.config.js` | 渲染层入口与构建配置 |
| `electron-builder.yml` | Windows 安装包打包配置 |
| `build/` | 应用图标（png / ico） |
| `package.json`、`package-lock.json` | 依赖与脚本 |
| `recovery-provenance.json` | 逆向恢复时 Wakaru 给出的模块来源与范围 |

## 本地开发

需要 Node.js 20+（推荐 22/24，实测 Node 24.20.0）与 npm。

```bash
npm install          # 安装依赖（含 Electron 33.4.11）
npm run build        # 用 Vite 构建渲染层到 dist/
npm start            # 启动 Electron 桌面应用
npm run dev          # 只启动 Vite 渲染层调试服务器（无 electronAPI）
npm run package      # 构建并生成 Windows NSIS 安装包到 release/
```

- 渲染层入口：`src/main.jsx` → `src/index.css` 与 `src/App.jsx`。
- `src/App.jsx` 是恢复出的界面代码；`src/h.js` / `src/g.js` 为 React DOM，`src/l.js` / `src/u.js` 为 React，`src/Ot.js` / `src/require_R.js` 为 JSX runtime——都是原单 chunk 里拆出的模块。
- 改完源码后重新 `npm run build`，Electron 就会加载新的 `dist/index.html`。
- 渲染层源码来自构建产物逆向恢复，**不是最初工程的原文件与原始变量名**；恢复过程、人工修正与限制见 [`RECOVERY.md`](RECOVERY.md)。

## 代码说明与注释

- `src/README.md` 列了每个渲染层文件的身份和行数；`src/App.jsx` 是界面代码的主体，搜索 **`// ==== [`** 有 39 个区块说明（界面外壳、扫码登录、正在播放、底栏、面板与弹窗等），文件头有来源和阅读顺序。
- 原工程的注释和 source map 没留下来，不能逐行恢复原注释；现在的注释是恢复后补写的。React 运行时（`src/h.js` 等 9 个文件）只加了文件头；`electron/` 为原生可读源码并保留原业务注释；`electron-builder.yml`、`vite.config.js` 也有配置说明。
- 人工修正与已知限制集中在 [`RECOVERY.md`](RECOVERY.md)。

## 开发者信息

- 对外版本：1.0；内部构建版本：2.6.27。
- 1.0 安装包与 Release 对应提交：`d71aef7`；2.6.27 构建基线：`4349a20`。
- `electron/` 为 2.6.27 主进程的完整可读源码。
- `src/` 为逆向恢复的渲染层源码（Wakaru 1.18.0 拆包并还原 JSX 后整理），说明见 [`RECOVERY.md`](RECOVERY.md)。

## 许可

本项目采用 MIT 许可，详见 `LICENSE`。

汽水音乐扫码登录与 Passport 请求签名流程移植自开源项目 [dsh-music](https://github.com/vicyangworld/dsh-music)（MIT），详见 `THIRD_PARTY_NOTICES.md`。

本项目为个人开源作品，与网易云音乐、腾讯音乐、字节跳动及其旗下产品无隶属关系；在线内容的版权归各平台及权利人所有。
