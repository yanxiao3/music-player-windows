// 渲染层入口：2.6.27 原构建产物是单一 chunk；App.jsx 是逆向恢复后的应用代码，
// 其余模块是同一 chunk 里被打包进去的 React / ReactDOM / JSX 运行时。
import './index.css';
import './App.jsx';
