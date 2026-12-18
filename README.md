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
| `dist/` | 渲染层的 Vite 构建产物 |
| `build/icon.png` | 应用图标 |
| `package.json` | 应用信息与依赖 |

## 开发者信息

- 内部构建版本：2.6.27；对应提交：`4349a20`。
- `electron/` 为完整可读源码；`dist/` 为打包后的前端代码（界面 JSX 源工程未随这一版保留，因此以构建产物提供）。
- 源码运行：需要 Node.js 20+ 与 Electron 33.4.11，安装 `package.json` 中的依赖后执行 `npx electron .`。

## 许可

本项目采用 MIT 许可，详见 `LICENSE`。

汽水音乐扫码登录与 Passport 请求签名流程移植自开源项目 [dsh-music](https://github.com/vicyangworld/dsh-music)（MIT），详见 `THIRD_PARTY_NOTICES.md`。

本项目为个人开源作品，与网易云音乐、腾讯音乐、字节跳动及其旗下产品无隶属关系；在线内容的版权归各平台及权利人所有。
