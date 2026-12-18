/**
 * 均“衡”音乐 · 渲染层应用代码（逆向恢复版，公开 1.0 / 内部构建 2.6.27）
 * =====================================================================
 * 来源：Wakaru 1.18.0 从 2.6.27 的 Vite 产物 dist/assets/index-B09jbcCt.js 还原。
 * 这不是原工程的原文件：文件名、组件名和变量名（例如 PiComponent、let e）来自
 * 拆分 / 还原工具；原注释和 source map 没有保留下来。下面这些中文说明是恢复后
 * 为方便继续开发补写的。恢复方法、人工修正和已知限制见仓库根目录 RECOVERY.md。
 *
 * 阅读顺序：
 *   1. 末尾的 PiComponent 是应用根组件（主状态、视图切换、播放队列）。
 *   2. 开头的 E 是 React 命名空间，Et 是 ReactDOM 客户端，R 是 JSX runtime；
 *      u()/g()/require_R() 分别来自 src/u.js、src/g.js、src/require_R.js。
 *   3. 搜索下文的 “// ==== [” 可跳到各区块：界面外壳、平台视图、扫码登录、
 *      正在播放、底部播放栏、面板与弹窗、视觉背景、账号面板等。
 *   4. 文件开头约 1,500 行是 esbuild 模块辅助函数和 lucide 图标定义；到
 *      “[界面外壳 · 侧边栏]” 才进入界面组件。
 *   5. 最下面的 Et.createRoot(...).render(<PiComponent />) 是挂载点。
 *
 * 修改约定：恢复后的文字、className 与交互是已验收基线；除非明确要求，不要顺手
 * 改文案或样式。改完先 npm run build，再 npm start 检查；完整重建/打包用
 * npm run package。hooks 来自 bundle 内拆出的 React，请勿换成 npm 的 React 实例。
 */
import { g } from "./g.js";
import { require_R } from "./require_R.js";
import { u } from "./u.js";
const hasOwnProperty = Object.prototype.hasOwnProperty;
const s = (e, i, o, s) => {
  if ((i && typeof i === `object`) || typeof i === `function`) {
    for (let c of Object.getOwnPropertyNames(i)) {
      if (!hasOwnProperty.call(e, c) && c !== o) {
        s = Object.getOwnPropertyDescriptor(i, c);
        Object.defineProperty(e, c, {
          get: s && s.get && !s.configurable ? s.get : () => i[c],
          enumerable: !s || s.enumerable,
        });
      }
    }
  }
  return e;
};
const c = (n, r, o) => {
  o = n == null ? {} : Object.create(Object.getPrototypeOf(n));
  return s(
    r || !n || !n.__esModule || !hasOwnProperty.call(n, `default`)
      ? Object.defineProperty(o, `default`, {
          value: n,
          enumerable: true,
        })
      : o,
    n,
  );
};
(() => {
  let relList = document.createElement(`link`).relList;
  if (relList && relList.supports && relList.supports(`modulepreload`)) {
    return;
  }
  for (let e of document.querySelectorAll(`link[rel="modulepreload"]`)) {
    n(e);
  }
  new MutationObserver((e) => {
    for (let t of e) {
      if (t.type === `childList`) {
        for (let e of t.addedNodes) {
          if (e.tagName === `LINK` && e.rel === `modulepreload`) {
            n(e);
          }
        }
      }
    }
  }).observe(document, {
    childList: true,
    subtree: true,
  });
  function t(e) {
    let t = {};
    if (e.integrity) {
      t.integrity = e.integrity;
    }
    if (e.referrerPolicy) {
      t.referrerPolicy = e.referrerPolicy;
    }
    t.credentials =
      e.crossOrigin === `use-credentials`
        ? `include`
        : e.crossOrigin === `anonymous`
          ? `omit`
          : `same-origin`;
    return t;
  }
  function n(e) {
    if (e.ep) {
      return;
    }
    e.ep = true;
    let n = t(e);
    fetch(e.href, n);
  }
})();
const _ = (e) =>
  (e.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g) ?? []).join(`-`).toLowerCase();
function v(e, node, aliases = []) {
  if (node == null) {
    throw Error(`[lucide]: iconNode is required when icon name is used`);
  }
  return {
    name: _(e),
    size: 24,
    node,
    ...(aliases.length > 0
      ? {
          aliases,
        }
      : {}),
  };
}
const y = (name) => {
  let t = ``;
  let n = false;
  for (let r of name) {
    if (r === `-` || r === `_` || r <= ` `) {
      n = t.length > 0;
    } else {
      if (t.length === 0) {
        t += r.toLowerCase();
      } else {
        t += n ? r.toUpperCase() : r;
      }
      n = false;
    }
  }
  return t;
};
const b = (name) => {
  let t = y(name);
  return t.charAt(0).toUpperCase() + t.slice(1);
};
const x = (...e) => {
  let set = new Set();
  for (let n of e) {
    if (typeof n === `string`) {
      for (let e of n.split(/\s+/)) {
        if (e) {
          set.add(e);
        }
      }
    }
  }
  return [...set].join(` `);
};
const S = {
  xmlns: `http://www.w3.org/2000/svg`,
  width: 24,
  height: 24,
  viewBox: `0 0 24 24`,
  fill: `none`,
  stroke: `currentColor`,
  "stroke-width": 2,
  "stroke-linecap": `round`,
  "stroke-linejoin": `round`,
};
function ee(e) {
  return e != null;
}
function C(icon, t = {}) {
  let n = t.attributeNames ?? {};
  let r = (e) => n[e] ?? e;
  let i = icon.size ?? icon.width ?? S.width;
  let a = icon.size ?? icon.height ?? S.height;
  let o =
    icon.aliases
      ?.filter((e) => typeof e === `string` && e.trim() !== ``)
      .map((e) => `lucide-${e}`) ?? [];
  let s = [...(icon.name ? [`lucide-${icon.name}`] : []), ...o];
  let c = t.className?.split(` `).filter(Boolean) ?? [];
  let l = t.includeDefaultClasses === false ? x(...c) : x(`lucide`, ...s, ...c);
  let u = t.strokeWidth ?? S[`stroke-width`];
  if (t.absoluteStrokeWidth) {
    let n =
      (Number(u) * Number(icon.size ?? icon.width ?? S.width)) /
      Number(t.size ?? t.width ?? S.width);
    if (Number.isFinite(n)) {
      u = n;
    }
  }
  return [
    `svg`,
    {
      ...Object.entries(S).reduce((acc, [t, n]) => {
        acc[r(t)] = n;
        return acc;
      }, {}),
      ...(`color` in t &&
        t.color && {
          [r(`stroke`)]: t.color,
        }),
      ...(`size` in t &&
        ee(t.size) && {
          [r(`width`)]: t.size,
          [r(`height`)]: t.size,
        }),
      ...(`width` in t &&
        ee(t.width) && {
          [r(`width`)]: t.width,
        }),
      ...(`height` in t &&
        ee(t.height) && {
          [r(`height`)]: t.height,
        }),
      [r(`stroke-width`)]: u,
      ...(l && {
        [r(`class`)]: l,
      }),
      [r(`viewBox`)]: `0 0 ${i} ${a}`,
      ...(t.hasA11yProp === false
        ? {
            [r(`aria-hidden`)]: `true`,
          }
        : {}),
      ...(`attributes` in t && t.attributes),
    },
    icon.node.map(([n, i, a]) => {
      let o = t.nonScalingStroke
        ? {
            [r(`vector-effect`)]: `non-scaling-stroke`,
            ...i,
          }
        : i;
      if (a) {
        return [n, o, a];
      }
      return [n, o];
    }),
  ];
}
function w(icon, t = {}) {
  return C(icon, {
    ...t,
    attributeNames: {
      ...t.attributeNames,
      class: `className`,
      "stroke-width": `strokeWidth`,
      "stroke-linecap": `strokeLinecap`,
      "stroke-linejoin": `strokeLinejoin`,
      "vector-effect": `vectorEffect`,
    },
  });
}
const T = (rest) => {
  if (typeof rest !== `object` || !rest) {
    return false;
  }
  for (let t in rest) {
    if (
      Object.prototype.hasOwnProperty.call(rest, t) &&
      (t.startsWith(`aria-`) || t === `role` || t === `title`) &&
      rest[t] != null
    ) {
      return true;
    }
  }
  return false;
};
// ==== [运行时] E = React 命名空间（来自 bundle 内拆出的 React 核心 u()）；全文用 E.useState 等 hooks。 ====
const E = c(u(), 1);
const DContext = E.createContext({});
const useTe = () => E.useContext(DContext);
const O = E.forwardRef(
  (
    {
      color,
      size,
      width,
      height,
      strokeWidth,
      absoluteStrokeWidth,
      nonScalingStroke,
      className = ``,
      children,
      iconNode = [],
      icon = {
        node: iconNode,
        aliases: [],
        size: 24,
      },
      ...rest
    },
    f,
  ) => {
    let {
      size: size_1 = 24,
      strokeWidth: strokeWidth_1 = 2,
      absoluteStrokeWidth: absoluteStrokeWidth_1 = false,
      nonScalingStroke: nonScalingStroke_1 = false,
      color: color_1 = `currentColor`,
      className: className_1 = ``,
    } = useTe() ?? {};
    let hasA11yProp = T(rest);
    let [b, S, ee = []] = w(icon, {
      color: color ?? color_1,
      width: width ?? size ?? size_1,
      height: height ?? size ?? size_1,
      strokeWidth: strokeWidth ?? strokeWidth_1,
      absoluteStrokeWidth: absoluteStrokeWidth ?? absoluteStrokeWidth_1,
      nonScalingStroke: nonScalingStroke ?? nonScalingStroke_1,
      className: x(className_1, className),
      hasA11yProp,
      attributes: rest,
    });
    return E.createElement(
      b,
      {
        ref: f,
        ...S,
      },
      [
        ...ee.map(([E1, t]) => <E1 {...t} />),
        ...(Array.isArray(children) ? children : [children]),
      ],
    );
  },
);
function k(e, t = [], n = []) {
  let r = typeof e === `string` ? v(e, t, n) : e;
  let i = E.forwardRef(({ className, ...rest }, n) => (
    <O ref={n} icon={r} className={className} {...rest} />
  ));
  if (r.name) {
    i.displayName = b(r.name);
  }
  return i;
}
const A = {
  name: `check`,
  size: 24,
  node: [
    [
      `path`,
      {
        d: `M20 6 9 17l-5-5`,
        key: `1gmf2c`,
      },
    ],
  ],
};
A.node;
const Ne1 = k(A);
const re = {
  name: `chevron-down`,
  size: 24,
  node: [
    [
      `path`,
      {
        d: `m6 9 6 6 6-6`,
        key: `qrunsl`,
      },
    ],
  ],
};
re.node;
const Ie1 = k(re);
const ae = {
  name: `chevron-left`,
  size: 24,
  node: [
    [
      `path`,
      {
        d: `m15 18-6-6 6-6`,
        key: `1wnfg3`,
      },
    ],
  ],
};
ae.node;
const Oe1 = k(ae);
const j = {
  name: `circle-check`,
  size: 24,
  node: [
    [
      `circle`,
      {
        cx: `12`,
        cy: `12`,
        r: `10`,
        key: `1mglay`,
      },
    ],
    [
      `path`,
      {
        d: `m16 9-5.5 5.5L8 12`,
        key: `xofnsj`,
      },
    ],
  ],
  aliases: [`check-circle-2`],
};
j.node;
const M = k(j);
const N = {
  name: `circle-exclamation-point`,
  size: 24,
  node: [
    [
      `circle`,
      {
        cx: `12`,
        cy: `12`,
        r: `10`,
        key: `1mglay`,
      },
    ],
    [
      `line`,
      {
        x1: `12`,
        x2: `12`,
        y1: `8`,
        y2: `12`,
        key: `1pkeuh`,
      },
    ],
    [
      `line`,
      {
        x1: `12`,
        x2: `12.01`,
        y1: `16`,
        y2: `16`,
        key: `4dfq90`,
      },
    ],
  ],
  aliases: [`alert-circle`, `circle-alert`],
};
N.node;
const Se1 = k(N);
const ce = {
  name: `clock-3`,
  size: 24,
  node: [
    [
      `circle`,
      {
        cx: `12`,
        cy: `12`,
        r: `10`,
        key: `1mglay`,
      },
    ],
    [
      `path`,
      {
        d: `M12 6v6h4`,
        key: `135r8i`,
      },
    ],
  ],
};
ce.node;
const Le1 = k(ce);
const ue = {
  name: `crown`,
  size: 24,
  node: [
    [
      `path`,
      {
        d: `M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z`,
        key: `1vdc57`,
      },
    ],
    [
      `path`,
      {
        d: `M5 21h14`,
        key: `11awu3`,
      },
    ],
  ],
};
ue.node;
const De1 = k(ue);
const fe = {
  name: `disc-3`,
  size: 24,
  node: [
    [
      `circle`,
      {
        cx: `12`,
        cy: `12`,
        r: `10`,
        key: `1mglay`,
      },
    ],
    [
      `path`,
      {
        d: `M6 12c0-1.7.7-3.2 1.8-4.2`,
        key: `oqkarx`,
      },
    ],
    [
      `circle`,
      {
        cx: `12`,
        cy: `12`,
        r: `2`,
        key: `1c9p78`,
      },
    ],
    [
      `path`,
      {
        d: `M18 12c0 1.7-.7 3.2-1.8 4.2`,
        key: `1eah9h`,
      },
    ],
  ],
};
fe.node;
const Pe1 = k(fe);
const me = {
  name: `eighth-note`,
  size: 24,
  node: [
    [
      `path`,
      {
        d: `m19 6-5.2-3.9a.5.5 0 0 0-.8.4V18`,
        key: `nsdg4r`,
      },
    ],
    [
      `circle`,
      {
        cx: `9`,
        cy: `18`,
        r: `4`,
        key: `1972g7`,
      },
    ],
  ],
  aliases: [`music-2`],
};
me.node;
const P = k(me);
const he = {
  name: `ellipsis`,
  size: 24,
  node: [
    [
      `circle`,
      {
        cx: `12`,
        cy: `12`,
        r: `1`,
        key: `41hilf`,
      },
    ],
    [
      `circle`,
      {
        cx: `19`,
        cy: `12`,
        r: `1`,
        key: `1wjl8i`,
      },
    ],
    [
      `circle`,
      {
        cx: `5`,
        cy: `12`,
        r: `1`,
        key: `1pcz8c`,
      },
    ],
  ],
  aliases: [`more-horizontal`],
};
he.node;
const F = k(he);
const I = {
  name: `file-plus-corner`,
  size: 24,
  node: [
    [
      `path`,
      {
        d: `M11.35 22H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v5.35`,
        key: `17jvcc`,
      },
    ],
    [
      `path`,
      {
        d: `M14 2v5a1 1 0 0 0 1 1h5`,
        key: `wfsgrz`,
      },
    ],
    [
      `path`,
      {
        d: `M14 19h6`,
        key: `bvotb8`,
      },
    ],
    [
      `path`,
      {
        d: `M17 16v6`,
        key: `18yu1i`,
      },
    ],
  ],
  aliases: [`file-plus-2`],
};
I.node;
const Ge1 = k(I);
const _e = {
  name: `folder-open`,
  size: 24,
  node: [
    [
      `path`,
      {
        d: `m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2`,
        key: `usdka0`,
      },
    ],
  ],
};
_e.node;
const Ve1 = k(_e);
const ye = {
  name: `folder-search`,
  size: 24,
  node: [
    [
      `path`,
      {
        d: `M10.7 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v4.1`,
        key: `1bw5m7`,
      },
    ],
    [
      `path`,
      {
        d: `m21 21-1.9-1.9`,
        key: `1g2n9r`,
      },
    ],
    [
      `circle`,
      {
        cx: `17`,
        cy: `17`,
        r: `3`,
        key: `18b49y`,
      },
    ],
  ],
};
ye.node;
const Be1 = k(ye);
const L = {
  name: `heart`,
  size: 24,
  node: [
    [
      `path`,
      {
        d: `M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5`,
        key: `mvr1a0`,
      },
    ],
  ],
};
L.node;
const Xe1 = k(L);
const Se = {
  name: `info`,
  size: 24,
  node: [
    [
      `circle`,
      {
        cx: `12`,
        cy: `12`,
        r: `10`,
        key: `1mglay`,
      },
    ],
    [
      `path`,
      {
        d: `M12 16v-4`,
        key: `1dtifu`,
      },
    ],
    [
      `path`,
      {
        d: `M12 8h.01`,
        key: `e9boi3`,
      },
    ],
  ],
};
Se.node;
const info = k(Se);
const we = {
  name: `list-music`,
  size: 24,
  node: [
    [
      `path`,
      {
        d: `M16 5H3`,
        key: `m91uny`,
      },
    ],
    [
      `path`,
      {
        d: `M11 12H3`,
        key: `51ecnj`,
      },
    ],
    [
      `path`,
      {
        d: `M11 19H3`,
        key: `zflm78`,
      },
    ],
    [
      `path`,
      {
        d: `M21 16V5`,
        key: `yxg4q8`,
      },
    ],
    [
      `circle`,
      {
        cx: `18`,
        cy: `16`,
        r: `3`,
        key: `1hluhg`,
      },
    ],
  ],
};
we.node;
const Te = k(we);
const Ee = {
  name: `list-plus`,
  size: 24,
  node: [
    [
      `path`,
      {
        d: `M16 5H3`,
        key: `m91uny`,
      },
    ],
    [
      `path`,
      {
        d: `M11 12H3`,
        key: `51ecnj`,
      },
    ],
    [
      `path`,
      {
        d: `M16 19H3`,
        key: `zzsher`,
      },
    ],
    [
      `path`,
      {
        d: `M18 9v6`,
        key: `1twb98`,
      },
    ],
    [
      `path`,
      {
        d: `M21 12h-6`,
        key: `bt1uis`,
      },
    ],
  ],
};
Ee.node;
const De = k(Ee);
const Oe = {
  name: `list-ordered`,
  size: 24,
  node: [
    [
      `path`,
      {
        d: `M11 5h10`,
        key: `1cz7ny`,
      },
    ],
    [
      `path`,
      {
        d: `M11 12h10`,
        key: `1438ji`,
      },
    ],
    [
      `path`,
      {
        d: `M11 19h10`,
        key: `11t30w`,
      },
    ],
    [
      `path`,
      {
        d: `M4 4h1v5`,
        key: `10yrso`,
      },
    ],
    [
      `path`,
      {
        d: `M4 9h2`,
        key: `r1h2o0`,
      },
    ],
    [
      `path`,
      {
        d: `M6.5 20H3.4c0-1 2.6-1.925 2.6-3.5a1.5 1.5 0 0 0-2.6-1.02`,
        key: `xtkcd5`,
      },
    ],
  ],
};
Oe.node;
const ke = k(Oe);
const Ae = {
  name: `loader-circle`,
  size: 24,
  node: [
    [
      `path`,
      {
        d: `M21 12a9 9 0 1 1-6.219-8.56`,
        key: `13zald`,
      },
    ],
  ],
  aliases: [`loader-2`],
};
Ae.node;
const Je1 = k(Ae);
const Me = {
  name: `log-in`,
  size: 24,
  node: [
    [
      `path`,
      {
        d: `m10 17 5-5-5-5`,
        key: `1bsop3`,
      },
    ],
    [
      `path`,
      {
        d: `M15 12H3`,
        key: `6jk70r`,
      },
    ],
    [
      `path`,
      {
        d: `M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4`,
        key: `u53s6r`,
      },
    ],
  ],
};
Me.node;
const Ne = k(Me);
const Pe = {
  name: `log-out`,
  size: 24,
  node: [
    [
      `path`,
      {
        d: `m16 17 5-5-5-5`,
        key: `1bji2h`,
      },
    ],
    [
      `path`,
      {
        d: `M21 12H9`,
        key: `dn1m92`,
      },
    ],
    [
      `path`,
      {
        d: `M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4`,
        key: `1uf3rs`,
      },
    ],
  ],
};
Pe.node;
const Fe = k(Pe);
const Ie = {
  name: `maximize-2`,
  size: 24,
  node: [
    [
      `path`,
      {
        d: `M15 3h6v6`,
        key: `1q9fwt`,
      },
    ],
    [
      `path`,
      {
        d: `m21 3-7 7`,
        key: `1l2asr`,
      },
    ],
    [
      `path`,
      {
        d: `m3 21 7-7`,
        key: `tjx5ai`,
      },
    ],
    [
      `path`,
      {
        d: `M9 21H3v-6`,
        key: `wtvkvv`,
      },
    ],
  ],
};
Ie.node;
const Le = k(Ie);
const Re = {
  name: `minimize-2`,
  size: 24,
  node: [
    [
      `path`,
      {
        d: `m14 10 7-7`,
        key: `oa77jy`,
      },
    ],
    [
      `path`,
      {
        d: `M20 10h-6V4`,
        key: `mjg0md`,
      },
    ],
    [
      `path`,
      {
        d: `m3 21 7-7`,
        key: `tjx5ai`,
      },
    ],
    [
      `path`,
      {
        d: `M4 14h6v6`,
        key: `rmj7iw`,
      },
    ],
  ],
};
Re.node;
const Ze1 = k(Re);
const Be = {
  name: `minus`,
  size: 24,
  node: [
    [
      `path`,
      {
        d: `M5 12h14`,
        key: `1ays0h`,
      },
    ],
  ],
};
Be.node;
const Ve = k(Be);
const He = {
  name: `panel-left-close`,
  size: 24,
  node: [
    [
      `rect`,
      {
        width: `18`,
        height: `18`,
        x: `3`,
        y: `3`,
        rx: `2`,
        key: `afitv7`,
      },
    ],
    [
      `path`,
      {
        d: `M9 3v18`,
        key: `fh3hqa`,
      },
    ],
    [
      `path`,
      {
        d: `m16 15-3-3 3-3`,
        key: `14y99z`,
      },
    ],
  ],
  aliases: [`sidebar-close`],
};
He.node;
const Ue = k(He);
const We = {
  name: `panel-left-open`,
  size: 24,
  node: [
    [
      `rect`,
      {
        width: `18`,
        height: `18`,
        x: `3`,
        y: `3`,
        rx: `2`,
        key: `afitv7`,
      },
    ],
    [
      `path`,
      {
        d: `M9 3v18`,
        key: `fh3hqa`,
      },
    ],
    [
      `path`,
      {
        d: `m14 9 3 3-3 3`,
        key: `8010ee`,
      },
    ],
  ],
  aliases: [`sidebar-open`],
};
We.node;
const Ge = k(We);
const Ke = {
  name: `pause`,
  size: 24,
  node: [
    [
      `rect`,
      {
        x: `14`,
        y: `3`,
        width: `5`,
        height: `18`,
        rx: `1`,
        key: `kaeet6`,
      },
    ],
    [
      `rect`,
      {
        x: `5`,
        y: `3`,
        width: `5`,
        height: `18`,
        rx: `1`,
        key: `1wsw3u`,
      },
    ],
  ],
};
Ke.node;
const Qe1 = k(Ke);
const Je = {
  name: `play`,
  size: 24,
  node: [
    [
      `path`,
      {
        d: `M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z`,
        key: `10ikf1`,
      },
    ],
  ],
};
Je.node;
const Ye = k(Je);
const Xe = {
  name: `plus`,
  size: 24,
  node: [
    [
      `path`,
      {
        d: `M5 12h14`,
        key: `1ays0h`,
      },
    ],
    [
      `path`,
      {
        d: `M12 5v14`,
        key: `s699le`,
      },
    ],
  ],
};
Xe.node;
const Ze = k(Xe);
const Qe = {
  name: `radio`,
  size: 24,
  node: [
    [
      `path`,
      {
        d: `M16.247 7.761a6 6 0 0 1 0 8.478`,
        key: `1fwjs5`,
      },
    ],
    [
      `path`,
      {
        d: `M19.075 4.933a10 10 0 0 1 0 14.134`,
        key: `ehdyv1`,
      },
    ],
    [
      `path`,
      {
        d: `M4.925 19.067a10 10 0 0 1 0-14.134`,
        key: `1q22gi`,
      },
    ],
    [
      `path`,
      {
        d: `M7.753 16.239a6 6 0 0 1 0-8.478`,
        key: `r2q7qm`,
      },
    ],
    [
      `circle`,
      {
        cx: `12`,
        cy: `12`,
        r: `2`,
        key: `1c9p78`,
      },
    ],
  ],
};
Qe.node;
const $e = k(Qe);
const et = {
  name: `refresh-cw`,
  size: 24,
  node: [
    [
      `path`,
      {
        d: `M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8`,
        key: `v9h5vc`,
      },
    ],
    [
      `path`,
      {
        d: `M21 3v5h-5`,
        key: `1q7to0`,
      },
    ],
    [
      `path`,
      {
        d: `M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16`,
        key: `3uifl3`,
      },
    ],
    [
      `path`,
      {
        d: `M8 16H3v5`,
        key: `1cv678`,
      },
    ],
  ],
};
et.node;
const Tt1 = k(et);
const nt = {
  name: `repeat-1`,
  size: 24,
  node: [
    [
      `path`,
      {
        d: `m17 2 4 4-4 4`,
        key: `nntrym`,
      },
    ],
    [
      `path`,
      {
        d: `M3 11v-1a4 4 0 0 1 4-4h14`,
        key: `84bu3i`,
      },
    ],
    [
      `path`,
      {
        d: `m7 22-4-4 4-4`,
        key: `1wqhfi`,
      },
    ],
    [
      `path`,
      {
        d: `M21 13v1a4 4 0 0 1-4 4H3`,
        key: `1rx37r`,
      },
    ],
    [
      `path`,
      {
        d: `M11 10h1v4`,
        key: `70cz1p`,
      },
    ],
  ],
};
nt.node;
const rt = k(nt);
const it = {
  name: `search`,
  size: 24,
  node: [
    [
      `path`,
      {
        d: `m21 21-4.34-4.34`,
        key: `14j7rj`,
      },
    ],
    [
      `circle`,
      {
        cx: `11`,
        cy: `11`,
        r: `8`,
        key: `4ej97u`,
      },
    ],
  ],
};
it.node;
const At1 = k(it);
const ot = {
  name: `shuffle`,
  size: 24,
  node: [
    [
      `path`,
      {
        d: `m18 14 4 4-4 4`,
        key: `10pe0f`,
      },
    ],
    [
      `path`,
      {
        d: `m18 2 4 4-4 4`,
        key: `pucp1d`,
      },
    ],
    [
      `path`,
      {
        d: `M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22`,
        key: `1ailkh`,
      },
    ],
    [
      `path`,
      {
        d: `M2 6h1.972a4 4 0 0 1 3.6 2.2`,
        key: `km57vx`,
      },
    ],
    [
      `path`,
      {
        d: `M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45`,
        key: `os18l9`,
      },
    ],
  ],
};
ot.node;
const st = k(ot);
const ct = {
  name: `skip-back`,
  size: 24,
  node: [
    [
      `path`,
      {
        d: `M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z`,
        key: `15892j`,
      },
    ],
    [
      `path`,
      {
        d: `M3 20V4`,
        key: `1ptbpl`,
      },
    ],
  ],
};
ct.node;
const Lt1 = k(ct);
const ut = {
  name: `skip-forward`,
  size: 24,
  node: [
    [
      `path`,
      {
        d: `M21 4v16`,
        key: `7j8fe9`,
      },
    ],
    [
      `path`,
      {
        d: `M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z`,
        key: `zs4d6`,
      },
    ],
  ],
};
ut.node;
const Dt1 = k(ut);
const ft = {
  name: `smartphone`,
  size: 24,
  node: [
    [
      `rect`,
      {
        x: `6`,
        y: `2`,
        width: `12`,
        height: `20`,
        rx: `2`,
        ry: `2`,
        key: `681lq1`,
      },
    ],
    [
      `path`,
      {
        d: `M12 18h.01`,
        key: `mhygvu`,
      },
    ],
  ],
};
ft.node;
const Pt1 = k(ft);
const mt = {
  name: `trash`,
  size: 24,
  node: [
    [
      `path`,
      {
        d: `M10 11v6`,
        key: `nco0om`,
      },
    ],
    [
      `path`,
      {
        d: `M14 11v6`,
        key: `outv1u`,
      },
    ],
    [
      `path`,
      {
        d: `M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6`,
        key: `miytrc`,
      },
    ],
    [
      `path`,
      {
        d: `M3 6h18`,
        key: `d0wm0j`,
      },
    ],
    [
      `path`,
      {
        d: `M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2`,
        key: `e791ji`,
      },
    ],
  ],
  aliases: [`trash-2`],
};
mt.node;
const Ht1 = k(mt);
const gt = {
  name: `user-round`,
  size: 24,
  node: [
    [
      `circle`,
      {
        cx: `12`,
        cy: `8`,
        r: `5`,
        key: `1hypcn`,
      },
    ],
    [
      `path`,
      {
        d: `M20 21a8 8 0 0 0-16 0`,
        key: `rfgkzh`,
      },
    ],
  ],
  aliases: [`user-2`],
};
gt.node;
const _t = k(gt);
const vt = {
  name: `volume-1`,
  size: 24,
  node: [
    [
      `path`,
      {
        d: `M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z`,
        key: `uqj9uw`,
      },
    ],
    [
      `path`,
      {
        d: `M16 9a5 5 0 0 1 0 6`,
        key: `1q6k2b`,
      },
    ],
  ],
};
vt.node;
const yt = k(vt);
const bt = {
  name: `volume-2`,
  size: 24,
  node: [
    [
      `path`,
      {
        d: `M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z`,
        key: `uqj9uw`,
      },
    ],
    [
      `path`,
      {
        d: `M16 9a5 5 0 0 1 0 6`,
        key: `1q6k2b`,
      },
    ],
    [
      `path`,
      {
        d: `M19.364 18.364a9 9 0 0 0 0-12.728`,
        key: `ijwkga`,
      },
    ],
  ],
};
bt.node;
const xt = k(bt);
const St = {
  name: `volume-x`,
  size: 24,
  node: [
    [
      `path`,
      {
        d: `M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z`,
        key: `1p7khw`,
      },
    ],
    [
      `path`,
      {
        d: `m16.5 14.5 5-5`,
        key: `cul3yw`,
      },
    ],
    [
      `path`,
      {
        d: `m16.5 9.5 5 5`,
        key: `1akey5`,
      },
    ],
  ],
};
St.node;
const Ct = k(St);
const wt = {
  name: `x`,
  size: 24,
  node: [
    [
      `path`,
      {
        d: `M18 6 6 18`,
        key: `1bl5f8`,
      },
    ],
    [
      `path`,
      {
        d: `m6 6 12 12`,
        key: `d8bk6v`,
      },
    ],
  ],
};
wt.node;
const Tt = k(wt);
// ==== [运行时] Et = ReactDOM 客户端（用于文件末尾的 createRoot）。 ====
const Et = g();
const href = new URL(`./assets/app-icon.png`, import.meta.url).href;
// ==== [运行时] R = JSX runtime（jsx / jsxs），不是 npm React 的另一个实例。 ====
const R = require_R();
// ==== [界面外壳 · 侧边栏] 左侧栏：顶部应用名、本地音乐/账号音乐切换、收起按钮；children 为侧栏内容。 ====
function Kt1Component({ mode, onModeChange, onCollapse, children }) {
  let i = (e) =>
    `flex-1 truncate rounded-full px-2.5 py-1.5 text-[13px] font-medium transition-colors ${e ? `bg-white/12 text-white shadow-sm` : `text-white/45 hover:bg-white/[0.06] hover:text-white/80`}`;
  return (
    <aside
      className={`sidebar-surface no-drag relative flex h-full w-[300px] shrink-0 flex-col border-r border-white/[0.06]`}
    >
      <div className={`flex items-center gap-2 px-4 pb-3 pt-4`}>
        <img
          src={href}
          alt={`均“衡”音乐`}
          className={`h-8 w-8 shrink-0 rounded-xl object-cover shadow-lg`}
        />
        <div
          className={`flex min-w-0 flex-1 items-center gap-1 rounded-full border border-white/[0.07] bg-black/25 p-1`}
        >
          <button
            type={`button`}
            className={i(mode === `local`)}
            onClick={() => onModeChange(`local`)}
            title={`本地音乐`}
          >{`本地音乐`}</button>
          <button
            type={`button`}
            className={`${i(mode === `account`)} flex items-center justify-center gap-1`}
            onClick={() => onModeChange(`account`)}
            title={`账号音乐`}
          >
            <_t className={`h-3.5 w-3.5`} />
            {`账号音乐`}
          </button>
        </div>
        <button
          type={`button`}
          aria-label={`收起侧边栏`}
          title={`收起侧边栏`}
          onClick={onCollapse}
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full topglass topglass-round`}
        >
          <Ue className={`h-4 w-4`} />
        </button>
      </div>
      <div className={`flex min-h-0 flex-1 flex-col`}>{children}</div>
    </aside>
  );
}
// ==== [基础组件 · 媒体图] 按 url / videoUrl 渲染封面或静音视频缩略图；加载失败会回退。 ====
function AtComponent({
  url,
  videoUrl = null,
  videoRef = null,
  title = ``,
  className = ``,
  rounded = `rounded-xl`,
  iconClass = `h-6 w-6`,
  imgClassName = ``,
}) {
  let [c, setC] = E.useState(false);
  let [u, setU] = E.useState(false);
  let fRef = E.useRef(null);
  let p = videoRef || fRef;
  E.useEffect(() => {
    setC(false);
    setU(false);
  }, [url, videoUrl]);
  let m = !!videoUrl && !u;
  let h = !!url && !c;
  E.useEffect(() => {
    let p_current = p.current;
    if (!m || !p_current) {
      return;
    }
    let t = () => {
      if (p_current.paused) {
        let t = p_current.play();
        if (t && typeof t.catch === `function`) {
          t.catch(() => {});
        }
      }
    };
    t();
    p_current.addEventListener(`loadeddata`, t);
    p_current.addEventListener(`canplay`, t);
    return () => {
      p_current.removeEventListener(`loadeddata`, t);
      p_current.removeEventListener(`canplay`, t);
    };
  }, [p, m, videoUrl]);
  return (
    <div
      className={`relative shrink-0 overflow-hidden bg-white/[0.06] ${rounded} ${className}`}
      title={title || undefined}
    >
      {m ? (
        <video
          key={videoUrl}
          ref={p}
          crossOrigin={`anonymous`}
          src={videoUrl}
          poster={url || undefined}
          loop
          muted
          playsInline
          preload={`auto`}
          disablePictureInPicture
          className={`h-full w-full object-cover ${imgClassName}`}
          onError={() => setU(true)}
        />
      ) : h ? (
        <img
          key={url}
          src={url}
          alt={``}
          draggable={false}
          loading={`lazy`}
          className={`h-full w-full object-cover ${imgClassName}`}
          onError={() => setC(true)}
        />
      ) : (
        <div
          className={`flex h-full w-full items-center justify-center text-white/25`}
        >
          <P className={iconClass} />
        </div>
      )}
    </div>
  );
}
function jt(e) {
  let t = Number.isFinite(e) && e > 0 ? Math.floor(e) : 0;
  let n = Math.floor(t / 3600);
  let r = Math.floor((t % 3600) / 60);
  let i = t % 60;
  let a = String(i).padStart(2, `0`);
  if (n > 0) {
    return `${n}:${String(r).padStart(2, `0`)}:${a}`;
  }
  return `${r}:${a}`;
}
function Mt(e) {
  let t = Number(e) || 0;
  if (t <= 0) {
    return ``;
  }
  if (t >= 3600) {
    return `${(t / 3600).toFixed(1)} 小时`;
  }
  return `${Math.max(1, Math.round(t / 60))} 分钟`;
}
// ==== [基础组件 · 播放指示] 三根跳动条（playing 控制动画播放/暂停）。 ====
function NtComponent({ playing }) {
  return (
    <span className={`flex h-4 items-end gap-[2.5px]`} aria-hidden={`true`}>
      {[0, 1, 2].map((t) => (
        <span
          key={t}
          className={`eq-bar w-[3px] rounded-full bg-[rgb(var(--accent))]`}
          style={{
            height: `${[10, 16, 7][t]}px`,
            animationDelay: `${t * 0.18}s`,
            animationPlayState: playing ? `running` : `paused`,
            opacity: playing ? 1 : 0.5,
          }}
        />
      ))}
    </span>
  );
}
const Pt = E.memo(function ({
  track,
  index = 0,
  showIndex = true,
  showAlbum = true,
  showCover = true,
  active = false,
  playing = false,
  onPlay,
  onMore,
  onContextMenu,
  height = 56,
}) {
  return (
    <div
      role={`button`}
      tabIndex={-1}
      onClick={() => onPlay?.(track)}
      onContextMenu={(t) => {
        t.preventDefault();
        onContextMenu?.(t, track);
      }}
      className={`group flex h-full w-full cursor-default items-center gap-3 rounded-xl px-2.5 text-left transition-colors ${active ? `bg-[rgb(var(--accent)/0.14)]` : `hover:bg-white/[0.055]`}`}
      style={{
        height,
      }}
      title={`${track.title} - ${track.artist}`}
    >
      {showIndex ? (
        <div
          className={`relative flex h-8 w-7 shrink-0 items-center justify-center text-xs tabular-nums text-white/35`}
        >
          {active ? (
            <NtComponent playing={playing} />
          ) : (
            <>
              <span className={`group-hover:opacity-0`}>{index + 1}</span>
              <button
                type={`button`}
                aria-label={playing ? `暂停` : `播放`}
                className={`absolute inset-0 flex items-center justify-center opacity-0 transition-opacity group-hover:opacity-100`}
                onClick={(t) => {
                  t.stopPropagation();
                  onPlay?.(track);
                }}
              >
                {active && playing ? (
                  <Qe1 className={`h-4 w-4 text-white`} />
                ) : (
                  <Ye className={`h-4 w-4 text-white`} />
                )}
              </button>
            </>
          )}
        </div>
      ) : null}
      {showCover ? (
        <AtComponent
          url={track.coverUrl}
          title={track.title}
          className={`h-10 w-10`}
          rounded={`rounded-lg`}
          iconClass={`h-4 w-4`}
        />
      ) : null}
      <div className={`min-w-0 flex-1`}>
        <p
          className={`truncate text-sm font-medium leading-5 ${active ? `text-white` : `text-white/90 group-hover:text-white`}`}
        >
          {track.title || `未知歌曲`}
        </p>
        <p className={`truncate text-xs leading-4 text-white/45`}>
          {track.artist || `未知歌手`}
          {track.album && track.album !== `未知专辑` ? ` · ${track.album}` : ``}
        </p>
      </div>
      {showAlbum ? (
        <div
          className={`hidden w-40 shrink-0 truncate text-xs text-white/40 xl:block 2xl:w-56`}
        >
          {track.album || ``}
        </div>
      ) : null}
      <div
        className={`w-11 shrink-0 text-right text-xs tabular-nums text-white/40`}
      >
        {track.duration ? jt(track.duration) : `--:--`}
      </div>
      <button
        type={`button`}
        aria-label={`更多操作`}
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-white/40 opacity-0 transition-all hover:bg-white/10 hover:text-white group-hover:opacity-100`}
        onClick={(t) => {
          t.stopPropagation();
          onMore?.(t, track);
        }}
      >
        <F className={`h-4 w-4`} />
      </button>
    </div>
  );
});
// ==== [基础组件 · 虚拟列表] 按 itemHeight 的虚拟滚动列表；支持 scrollToIndex 与 onScrollNearEnd。 ====
function FtComponent({
  items,
  itemHeight,
  renderItem,
  getKey,
  className = ``,
  overscan = 6,
  scrollToIndex = null,
  onScrollNearEnd = null,
}) {
  let cRef = E.useRef(null);
  let [l, setL] = E.useState(0);
  let [d, setD] = E.useState(480);
  let pRef = E.useRef(0);
  E.useEffect(() => {
    let cRef_current = cRef.current;
    if (!cRef_current) {
      return;
    }
    let t = () => {
      let cRef_current_clientHeight = cRef_current.clientHeight;
      if (cRef_current_clientHeight > 0) {
        setD(cRef_current_clientHeight);
      }
    };
    t();
    let n = null;
    if (typeof ResizeObserver !== "undefined") {
      n = new ResizeObserver(t);
      n.observe(cRef_current);
    }
    window.addEventListener(`resize`, t);
    return () => {
      if (n) {
        n.disconnect();
      }
      window.removeEventListener(`resize`, t);
    };
  }, []);
  E.useEffect(() => {
    let cRef_current = cRef.current;
    if (!cRef_current) {
      return;
    }
    let r = Math.max(0, items.length * itemHeight - cRef_current.clientHeight);
    if (cRef_current.scrollTop > r) {
      cRef_current.scrollTop = r;
      setL(r);
    }
  }, [items.length, itemHeight]);
  E.useEffect(() => {
    if (scrollToIndex == null || scrollToIndex < 0) {
      return;
    }
    let cRef_current = cRef.current;
    if (!cRef_current) {
      return;
    }
    let n = Math.max(
      0,
      scrollToIndex * itemHeight -
        cRef_current.clientHeight / 2 +
        itemHeight / 2,
    );
    cRef_current.scrollTop = n;
    setL(n);
  }, [scrollToIndex, itemHeight]);
  let onScroll = () => {
    let cRef_current = cRef.current;
    if (cRef_current) {
      pRef.current ||= requestAnimationFrame(() => {
        pRef.current = 0;
        let cRef_current_scrollTop = cRef_current.scrollTop;
        setL(cRef_current_scrollTop);
        if (
          onScrollNearEnd &&
          cRef_current_scrollTop + cRef_current.clientHeight >=
            cRef_current.scrollHeight - 400
        ) {
          onScrollNearEnd();
        }
      });
    }
  };
  E.useEffect(
    () => () => {
      if (pRef.current) {
        cancelAnimationFrame(pRef.current);
      }
    },
    [],
  );
  let { start, end } = E.useMemo(() => {
    let items_length = items.length;
    return {
      start: Math.max(0, Math.floor(l / itemHeight) - overscan),
      end: Math.min(items_length, Math.ceil((l + d) / itemHeight) + overscan),
    };
  }, [l, d, itemHeight, items.length, overscan]);
  let _ = [];
  for (let i = start; i < end; i += 1) {
    let a = items[i];
    let key = getKey ? getKey(a, i) : i;
    _.push(
      <div
        key={key}
        className={`absolute inset-x-0`}
        style={{
          top: i * itemHeight,
          height: itemHeight,
        }}
        data-index={i}
      >
        {renderItem(a, i)}
      </div>,
    );
  }
  return (
    <div
      ref={cRef}
      onScroll={onScroll}
      className={`relative overflow-y-auto overflow-x-hidden ${className}`}
    >
      <div
        className={`relative w-full`}
        style={{
          height: items.length * itemHeight,
        }}
      >
        {_}
      </div>
    </div>
  );
}
const It = `music-player:`;
function Lt(e, t) {
  try {
    let n = localStorage.getItem(It + e);
    if (n == null) {
      return t;
    }
    return JSON.parse(n);
  } catch {
    return t;
  }
}
function Rt(e, t) {
  try {
    localStorage.setItem(It + e, JSON.stringify(t));
    return true;
  } catch {
    return false;
  }
}
function zt() {
  try {
    let e = localStorage.getItem(`${It}volume`);
    if (e === null) {
      return null;
    }
    let t = parseFloat(e);
    if (Number.isFinite(t)) {
      return Math.min(1, Math.max(0, t));
    }
    return null;
  } catch {
    return null;
  }
}
function Bt(relPath) {
  if (!relPath) {
    return ``;
  }
  if (/^(file|https?|data):/i.test(relPath)) {
    return relPath;
  }
  let t = String(relPath).replace(/\\/g, `/`);
  if (!t.startsWith(`/`)) {
    t = `/${t}`;
  }
  return `file://${t
    .split(`/`)
    .map((e, t) => {
      if (t === 1 && /^[A-Za-z]:$/.test(e)) {
        return e;
      }
      return encodeURIComponent(e);
    })
    .join(`/`)}`;
}
function Vt(e) {
  return {
    ...e,
    source: `local`,
    neteaseId: null,
  };
}
function Ht(e, t = 400) {
  if (!e) {
    return null;
  }
  let n = String(e).replace(/^http:\/\//, `https://`);
  if (/music\.126\.net/.test(n)) {
    n = n.replace(/[?&]param=\d+y\d+/, ``);
    n += `${n.includes(`?`) ? `&` : `?`}param=${t}y${t}`;
  }
  return n;
}
function Ut(e) {
  let t = Number(e) || 0;
  if (t <= 0) {
    return 0;
  }
  if (t > 1000) {
    return t / 1000;
  }
  return t;
}
function Wt(e, t = {}) {
  if (!e) {
    return null;
  }
  let n = Array.isArray(e.ar)
    ? e.ar
    : Array.isArray(e.artists)
      ? e.artists
      : [];
  let r = e.al || e.album || {};
  let i =
    n
      .map((e) => e && e.name)
      .filter(Boolean)
      .join(` / `) || `未知歌手`;
  let coverUrl = Ht(
    e.coverUrl || r.picUrl || e.picUrl || null,
    t.coverSize || 400,
  );
  let o = Ut(Number(e.dt) || Number(e.duration) || 0);
  let neteaseId = Number(e.id);
  return {
    id: `ne:${neteaseId}`,
    source: `netease`,
    neteaseId,
    title: e.name || `未知歌曲`,
    artist: i,
    album: r.name || `未知专辑`,
    albumArtist: n[0] && n[0].name ? n[0].name : i,
    duration: o,
    coverUrl,
    src: null,
    relPath: null,
    fileName: null,
    year: null,
    genre: ``,
    trackNo: null,
    lyrics: null,
  };
}
function Gt(e) {
  if (e) {
    return {
      id: e.id,
      source: e.source,
      neteaseId: e.neteaseId ?? null,
      providerId: e.providerId ?? null,
      title: e.title || `未知歌曲`,
      artist: e.artist || `未知歌手`,
      album: e.album || ``,
      duration: Number(e.duration) || 0,
      coverUrl: e.coverUrl || null,
      relPath: e.relPath || null,
    };
  }
  return null;
}
function z(e, t) {
  if (!e) {
    return null;
  }
  if (e.source === `local`) {
    let n =
      t?.byId?.get(e.id) || (e.relPath ? t?.byPath?.get(e.relPath) : null);
    if (n) {
      return {
        ...n,
        source: `local`,
      };
    }
    return {
      ...e,
      source: `local`,
      src: e.src || Bt(e.relPath),
      lyrics: e.lyrics || null,
    };
  }
  if (
    e.source === `qishui` &&
    typeof e.coverUrl === `string` &&
    e.coverUrl.includes(`douyinpic.com/img/`) &&
    !e.coverUrl.includes(`~`) &&
    !e.coverUrl.includes(`?`)
  ) {
    return {
      ...e,
      coverUrl: `${e.coverUrl}~tplv-b829550vbb-crop-center:500:500.jpg`,
    };
  }
  return e;
}
let Kt = 0;
function B(e, type = `info`, n = 2400) {
  if (e) {
    Kt += 1;
    window.dispatchEvent(
      new CustomEvent(`app:toast`, {
        detail: {
          id: `t${Date.now()}_${Kt}`,
          message: String(e),
          type,
          duration: n,
        },
      }),
    );
  }
}
function qt(e) {
  if (e) {
    if (typeof e === `string`) {
      return e.startsWith(`apple:`);
    }
    return e.source === `apple` || String(e.id || ``).startsWith(`apple:`);
  }
  return false;
}
function Jt(e) {
  if (
    !e ||
    typeof e.id !== `string` ||
    typeof e.name !== `string` ||
    !Array.isArray(e.trackIds)
  ) {
    return null;
  }
  let t =
    e.trackRefs &&
    typeof e.trackRefs === `object` &&
    !Array.isArray(e.trackRefs)
      ? e.trackRefs
      : {};
  let n = [];
  for (let r of e.trackIds) {
    let e = String(r);
    if (!(!e || qt(e) || qt(t[e]) || n.includes(e))) {
      n.push(e);
    }
  }
  let r = {};
  for (let e of n) {
    if (t[e] && typeof t[e] === `object`) {
      r[e] = t[e];
    }
  }
  return {
    id: e.id,
    name: e.name,
    trackIds: n,
    trackRefs: r,
    createdAt: e.createdAt || Date.now(),
  };
}
function Yt(e, t) {
  if (!e || !Array.isArray(e.trackIds)) {
    return [];
  }
  let n = [];
  for (let r of e.trackIds) {
    let i = String(r);
    let a = t && t.byId ? t.byId.get(i) : null;
    if (a) {
      n.push(a);
      continue;
    }
    let o = e.trackRefs && e.trackRefs[i];
    if (o) {
      let e = z(o, t);
      if (e) {
        n.push(e);
      }
    }
  }
  return n;
}
// ==== [数据 · 本地歌单] 本地歌单 hook：读写 localStorage 的 localPlaylists，返回 playlists 与 createPlaylist 等 API。 ====
function useXt() {
  let [e, setE] = E.useState(() => {
    let e = Lt(`localPlaylists`, []);
    if (Array.isArray(e)) {
      return e.map(Jt).filter(Boolean);
    }
    return [];
  });
  E.useEffect(() => {
    Rt(`localPlaylists`, e);
  }, [e]);
  return {
    playlists: e,
    createPlaylist: E.useCallback(
      (n, r = []) => {
        let i =
          String(n || ``)
            .trim()
            .slice(0, 40) || `新建歌单 ${e.length + 1}`;
        let a = [];
        let o = {};
        for (let e of Array.isArray(r) ? r : []) {
          if (!e) {
            continue;
          }
          let t = typeof e === `object`;
          let n = String(t ? e.id : e);
          if (!(!n || qt(e) || a.includes(n))) {
            a.push(n);
            if (t) {
              o[n] = Gt(e);
            }
          }
        }
        let s = {
          id: `pl_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
          name: i,
          trackIds: a,
          trackRefs: o,
          createdAt: Date.now(),
        };
        setE((e) => [...e, s]);
        B(`已创建歌单「${i}」`);
        return s;
      },
      [e.length],
    ),
    renamePlaylist: E.useCallback((e, n) => {
      let r = String(n || ``)
        .trim()
        .slice(0, 40);
      if (r) {
        setE((t) =>
          t.map((t) => {
            if (t.id === e) {
              return {
                ...t,
                name: r,
              };
            }
            return t;
          }),
        );
        B(`已重命名为「${r}」`);
      }
    }, []),
    addToPlaylist: E.useCallback(
      (n, r) => {
        let i = e.find((e) => e.id === n);
        if (!i) {
          return;
        }
        let a = new Set(i.trackIds);
        let o = [];
        let s = {
          ...(i.trackRefs || {}),
        };
        for (let e of Array.isArray(r) ? r : []) {
          if (!e) {
            continue;
          }
          let t = typeof e === `object`;
          let n = String(t ? e.id : e);
          if (!(!n || qt(e) || a.has(n))) {
            a.add(n);
            o.push(n);
            if (t) {
              s[n] = Gt(e);
            }
          }
        }
        if (o.length === 0) {
          B(`歌曲已在歌单中`, `info`);
        } else {
          setE((e) =>
            e.map((e) => {
              if (e.id === n) {
                return {
                  ...e,
                  trackIds: [...e.trackIds, ...o],
                  trackRefs: s,
                };
              }
              return e;
            }),
          );
          B(`已添加到「${i.name}」`);
        }
      },
      [e],
    ),
    removeFromPlaylist: E.useCallback((e, n) => {
      let r = String(n);
      setE((t) =>
        t.map((t) => {
          if (t.id !== e) {
            return t;
          }
          let n = {
            ...(t.trackRefs || {}),
          };
          delete n[r];
          return {
            ...t,
            trackIds: t.trackIds.filter((e) => String(e) !== r),
            trackRefs: n,
          };
        }),
      );
    }, []),
    deletePlaylist: E.useCallback(
      (n) => {
        let r = e.find((e) => e.id === n);
        setE((e) => e.filter((e) => e.id !== n));
        if (r) {
          B(`已删除歌单「${r.name}」`);
        }
      },
      [e],
    ),
    clearAll: E.useCallback(() => {
      setE([]);
    }, []),
    removeLocalTracks: E.useCallback((e) => {
      let n = new Set((e || []).map(String));
      if (n.size !== 0) {
        setE((e) =>
          e.map((e) => {
            let t = e.trackIds.filter((e) => !n.has(String(e)));
            if (t.length === e.trackIds.length) {
              return e;
            }
            let r = {
              ...(e.trackRefs || {}),
            };
            for (let e of n) {
              delete r[e];
            }
            return {
              ...e,
              trackIds: t,
              trackRefs: r,
            };
          }),
        );
      }
    }, []),
  };
}
const Zt = new Intl.Collator(`zh-Hans-CN`, {
  numeric: true,
  sensitivity: `base`,
});
function Qt(tracks) {
  let map = new Map();
  for (let n of tracks || []) {
    let e = n.album || `未知专辑`;
    let r = n.albumArtist || n.artist || `未知歌手`;
    let i = `${e}|||${r}`;
    let a = map.get(i);
    if (!a) {
      a = {
        key: i,
        name: e,
        artist: r,
        coverUrl: null,
        year: null,
        duration: 0,
        tracks: [],
      };
      map.set(i, a);
    }
    a.tracks.push(n);
    if (!a.coverUrl && n.coverUrl) {
      a.coverUrl = n.coverUrl;
    }
    if (!a.year && n.year) {
      a.year = n.year;
    }
    a.duration += Number(n.duration) || 0;
  }
  let n = [...map.values()];
  for (let e of n) {
    e.tracks.sort(
      (e, t) =>
        (Number(e.trackNo) || 9999) - (Number(t.trackNo) || 9999) ||
        Zt.compare(e.fileName || e.title || ``, t.fileName || t.title || ``),
    );
    e.count = e.tracks.length;
  }
  n.sort((e, t) => Zt.compare(e.name, t.name));
  return n;
}
function $t(tracks) {
  let map = new Map();
  for (let n of tracks || []) {
    let e = n.artist || `未知歌手`;
    let r = map.get(e);
    if (!r) {
      r = {
        key: e,
        name: e,
        coverUrl: null,
        albums: new Set(),
        duration: 0,
        tracks: [],
      };
      map.set(e, r);
    }
    r.tracks.push(n);
    if (n.album) {
      r.albums.add(n.album);
    }
    if (!r.coverUrl && n.coverUrl) {
      r.coverUrl = n.coverUrl;
    }
    r.duration += Number(n.duration) || 0;
  }
  let n = [...map.values()];
  for (let e of n) {
    e.tracks.sort(
      (e, t) =>
        Zt.compare(e.album || ``, t.album || ``) ||
        (Number(e.trackNo) || 9999) - (Number(t.trackNo) || 9999) ||
        Zt.compare(e.title || ``, t.title || ``),
    );
    e.count = e.tracks.length;
    e.albumCount = e.albums.size;
  }
  n.sort((e, t) => Zt.compare(e.name, t.name));
  return n;
}
const en = [
  {
    value: `default`,
    label: `默认排序`,
  },
  {
    value: `title`,
    label: `按标题`,
  },
  {
    value: `artist`,
    label: `按歌手`,
  },
  {
    value: `album`,
    label: `按专辑`,
  },
  {
    value: `duration-desc`,
    label: `按时长 长→短`,
  },
  {
    value: `duration-asc`,
    label: `按时长 短→长`,
  },
  {
    value: `year-desc`,
    label: `按年份 新→旧`,
  },
  {
    value: `year-asc`,
    label: `按年份 旧→新`,
  },
];
function tn(e, t) {
  let n = [...(e || [])];
  let r = (e) => Number(e.duration) || 0;
  let i = (e) => {
    let t = Number(e.year);
    if (Number.isFinite(t) && t > 0) {
      return t;
    }
    return null;
  };
  switch (t) {
    case `title`:
      n.sort((e, t) => Zt.compare(e.title || ``, t.title || ``));
      break;
    case `artist`:
      n.sort(
        (e, t) =>
          Zt.compare(e.artist || ``, t.artist || ``) ||
          Zt.compare(e.album || ``, t.album || ``) ||
          (Number(e.trackNo) || 9999) - (Number(t.trackNo) || 9999),
      );
      break;
    case `album`:
      n.sort(
        (e, t) =>
          Zt.compare(e.album || ``, t.album || ``) ||
          (Number(e.trackNo) || 9999) - (Number(t.trackNo) || 9999) ||
          Zt.compare(e.title || ``, t.title || ``),
      );
      break;
    case `duration-desc`:
      n.sort((e, t) => r(t) - r(e));
      break;
    case `duration-asc`:
      n.sort((e, t) => r(e) - r(t));
      break;
    case `year-desc`:
      n.sort((e, t) => {
        let n = i(e);
        let r = i(t);
        if (n === null && r === null) {
          return 0;
        }
        if (n === null) {
          return 1;
        }
        if (r === null) {
          return -1;
        }
        return r - n;
      });
      break;
    case `year-asc`:
      n.sort((e, t) => {
        let n = i(e);
        let r = i(t);
        if (n === null && r === null) {
          return 0;
        }
        if (n === null) {
          return 1;
        }
        if (r === null) {
          return -1;
        }
        return n - r;
      });
  }
  return n;
}
function nn(e, t) {
  let n = String(t || ``)
    .trim()
    .toLowerCase();
  if (!n) {
    return e || [];
  }
  let r = n.split(/\s+/).filter(Boolean);
  return (e || []).filter((e) => {
    let t =
      `${e.title || ``} ${e.artist || ``} ${e.album || ``} ${e.fileName || ``}`.toLowerCase();
    return r.every((e) => t.includes(e));
  });
}
function rn(e, query, n = (e) => ``) {
  let r = String(query || ``)
    .trim()
    .toLowerCase();
  if (!r) {
    return e || [];
  }
  let i = r.split(/\s+/).filter(Boolean);
  return (e || []).filter((e) => {
    let t = `${e.name || ``} ${n(e)}`.toLowerCase();
    return i.every((e) => t.includes(e));
  });
}
const an = [
  {
    key: `tracks`,
    label: `所有`,
  },
  {
    key: `albums`,
    label: `专辑`,
  },
  {
    key: `artists`,
    label: `歌手`,
  },
  {
    key: `playlists`,
    label: `歌单`,
  },
];
// ==== [视图 · 本地音乐] 本地曲库列表、搜索与歌单栏视图。 ====
function On1Component({
  library,
  localPlaylists,
  view,
  onViewChange,
  activeKey,
  currentTrackId,
  playing,
  onPlayTrack,
  onTrackMore,
  onOpenCollection,
  onPlaylistMore,
  onPlayAll: hengPlayAll,
  hengImportMenu,
}) {
  let { tracks, ready, scan } = library;
  let { tab, query, sort } = view;
  let [_, set_] = E.useState(false);
  let [y, setY] = E.useState(``);
  let x = E.useMemo(() => Qt(tracks), [tracks]);
  let S = E.useMemo(() => $t(tracks), [tracks]);
  let ee = E.useMemo(
    () => tracks.reduce((acc, track) => acc + (Number(track.duration) || 0), 0),
    [tracks],
  );
  let C = E.useMemo(() => tn(nn(tracks, query), sort), [tracks, query, sort]);
  let w = E.useMemo(() => rn(x, query, (e) => e.artist), [x, query]);
  let T = E.useMemo(
    () => rn(S, query, (e) => e.tracks[0]?.album || ``),
    [S, query],
  );
  let D = E.useMemo(() => {
    let e = String(query || ``)
      .trim()
      .toLowerCase();
    let n = localPlaylists.playlists || [];
    if (e) {
      return n.filter((t) => t.name.toLowerCase().includes(e));
    }
    return n;
  }, [localPlaylists.playlists, query]);
  let te = () => {
    localPlaylists.createPlaylist(y);
    setY(``);
    set_(false);
  };
  let OComponent = (e, t, n) => (
    <div
      className={`flex flex-1 flex-col items-center justify-center gap-2 px-6 text-center`}
    >
      <div
        className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-white/[0.05] text-white/35`}
      >
        {e}
      </div>
      <p className={`text-sm text-white/60`}>{t}</p>
      {n ? (
        <p className={`text-xs leading-relaxed text-white/35`}>{n}</p>
      ) : null}
    </div>
  );
  return (
    <>
      <div className={`px-4 pb-2 pt-1`}>
        {tab === `playlists` ? null : (
          <div className={`relative`}>
            <At1
              className={`pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-white/30`}
            />
            <input
              value={query}
              onChange={(e) =>
                onViewChange({
                  query: e.target.value,
                })
              }
              placeholder={`搜索歌曲、专辑、歌手`}
              className={`w-full rounded-full border border-white/[0.07] bg-white/[0.05] py-2 pl-8 pr-8 text-[13px] text-white outline-none transition-colors placeholder:text-white/25 focus:border-white/20 focus:bg-white/[0.07]`}
            />
            {query ? (
              <button
                type={`button`}
                aria-label={`清空搜索`}
                onClick={() =>
                  onViewChange({
                    query: ``,
                  })
                }
                className={`absolute right-2.5 top-1/2 flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full text-white/35 hover:bg-white/10 hover:text-white`}
              >
                <Tt className={`h-3 w-3`} />
              </button>
            ) : null}
          </div>
        )}
        <div
          className={`mt-2 flex items-center gap-1 rounded-full border border-white/[0.07] bg-black/25 p-1`}
        >
          {an.map((e) => (
            <button
              key={e.key}
              type={`button`}
              onClick={() =>
                onViewChange({
                  tab: e.key,
                })
              }
              className={`flex-1 rounded-full px-2 py-1.5 text-xs font-medium transition-colors ${tab === e.key ? `bg-white/12 text-white` : `text-white/45 hover:text-white/80`}`}
            >
              {e.label}
            </button>
          ))}
        </div>
        {hengImportMenu}
        <button
          type={`button`}
          disabled={tracks.length === 0}
          onClick={hengPlayAll}
          className={`mt-2 flex w-full items-center justify-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium topglass disabled:opacity-40`}
        >
          <Ye className={`h-4 w-4 fill-current`} />
          {`全部播放`}
        </button>
        {tab === `tracks` ? (
          <div className={`mt-2 flex items-center justify-between gap-2`}>
            <span className={`pl-1 text-[11px] text-white/30`}>
              {C.length === tracks.length
                ? `共 ${tracks.length} 首`
                : `找到 ${C.length} 首`}
            </span>
            <select
              value={sort}
              onChange={(e) =>
                onViewChange({
                  sort: e.target.value,
                })
              }
              className={`cursor-pointer rounded-lg border border-white/[0.07] bg-white/[0.05] px-2 py-1 text-[11px] text-white/60 outline-none transition-colors hover:bg-white/10`}
              title={`排序方式`}
            >
              {en.map((e) => (
                <option
                  key={e.value}
                  value={e.value}
                  className={`bg-[#1b1b22]`}
                >
                  {e.label}
                </option>
              ))}
            </select>
          </div>
        ) : null}
        {tab === `playlists` ? (
          <div className={`relative mt-2`}>
            <At1
              className={`pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-white/30`}
            />
            <input
              value={query}
              onChange={(e) =>
                onViewChange({
                  query: e.target.value,
                })
              }
              placeholder={`搜索我的歌单`}
              className={`w-full rounded-full border border-white/[0.07] bg-white/[0.05] py-2 pl-8 pr-3 text-[13px] text-white outline-none transition-colors placeholder:text-white/25 focus:border-white/20 focus:bg-white/[0.07]`}
            />
          </div>
        ) : null}
      </div>
      {ready ? (
        tab === `tracks` ? (
          tracks.length === 0 ? (
            OComponent(
              <Be1 className={`h-5 w-5`} />,
              `还没有本地音乐`,
              `点左侧栏「导入歌曲」，选择音乐文件或文件夹`,
            )
          ) : C.length === 0 ? (
            OComponent(
              <At1 className={`h-5 w-5`} />,
              `没有匹配的歌曲`,
              `换个关键词试试`,
            )
          ) : (
            <FtComponent
              className={`min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-2 pb-2`}
              items={C}
              itemHeight={56}
              getKey={(e) => e.id}
              renderItem={(e, t) => (
                <Pt
                  track={e}
                  index={t}
                  showIndex={false}
                  showAlbum={false}
                  active={e.id === currentTrackId}
                  playing={playing}
                  onPlay={(e) => onPlayTrack(e, C)}
                  onMore={(t) => onTrackMore(t, e, C)}
                  onContextMenu={(t) => onTrackMore(t, e, C)}
                />
              )}
            />
          )
        ) : tab === `albums` ? (
          tracks.length === 0 ? (
            OComponent(
              <Pe1 className={`h-5 w-5`} />,
              `还没有专辑`,
              `导入本地音乐后自动按专辑归类`,
            )
          ) : w.length === 0 ? (
            OComponent(
              <At1 className={`h-5 w-5`} />,
              `没有匹配的专辑`,
              `换个关键词试试`,
            )
          ) : (
            <FtComponent
              className={`min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-2 pb-2`}
              items={w}
              itemHeight={64}
              getKey={(e) => e.key}
              renderItem={(e) => {
                let t = activeKey === `local:album:${e.key}`;
                return (
                  <button
                    type={`button`}
                    onClick={() => onOpenCollection(`album`, e)}
                    className={`flex h-full w-full items-center gap-3 rounded-xl px-2.5 text-left transition-colors ${t ? `bg-[rgb(var(--accent)/0.16)]` : `hover:bg-white/[0.06]`}`}
                  >
                    <AtComponent
                      url={e.coverUrl}
                      title={e.name}
                      className={`h-12 w-12 shrink-0`}
                      rounded={`rounded-lg`}
                    />
                    <div className={`min-w-0 flex-1`}>
                      <p
                        className={`truncate text-[13.5px] font-medium text-white/90`}
                      >
                        {e.name}
                      </p>
                      <p className={`mt-0.5 truncate text-xs text-white/40`}>
                        {e.artist}
                        {` · `}
                        {e.count}
                        {` 首`}
                      </p>
                    </div>
                  </button>
                );
              }}
            />
          )
        ) : tab === `artists` ? (
          tracks.length === 0 ? (
            OComponent(
              <_t className={`h-5 w-5`} />,
              `还没有歌手`,
              `导入本地音乐后自动按歌手归类`,
            )
          ) : T.length === 0 ? (
            OComponent(
              <At1 className={`h-5 w-5`} />,
              `没有匹配的歌手`,
              `换个关键词试试`,
            )
          ) : (
            <FtComponent
              className={`min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-2 pb-2`}
              items={T}
              itemHeight={64}
              getKey={(e) => e.key}
              renderItem={(e) => {
                let t = activeKey === `local:artist:${e.key}`;
                return (
                  <button
                    type={`button`}
                    onClick={() => onOpenCollection(`artist`, e)}
                    className={`flex h-full w-full items-center gap-3 rounded-xl px-2.5 text-left transition-colors ${t ? `bg-[rgb(var(--accent)/0.16)]` : `hover:bg-white/[0.06]`}`}
                  >
                    <AtComponent
                      url={e.coverUrl}
                      title={e.name}
                      className={`h-12 w-12 shrink-0`}
                      rounded={`rounded-full`}
                    />
                    <div className={`min-w-0 flex-1`}>
                      <p
                        className={`truncate text-[13.5px] font-medium text-white/90`}
                      >
                        {e.name}
                      </p>
                      <p className={`mt-0.5 truncate text-xs text-white/40`}>
                        {e.count}
                        {` 首 · `}
                        {e.albumCount}
                        {` 张专辑`}
                      </p>
                    </div>
                  </button>
                );
              }}
            />
          )
        ) : (
          <div className={`flex min-h-0 flex-1 flex-col`}>
            <div className={`px-3 pb-2`}>
              {_ ? (
                <div
                  className={`flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-3 py-2`}
                >
                  <input
                    autoFocus
                    value={y}
                    maxLength={40}
                    placeholder={`歌单名称，回车创建`}
                    onChange={(e) => setY(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === `Enter`) {
                        te();
                      }
                      if (e.key === `Escape`) {
                        set_(false);
                        setY(``);
                      }
                    }}
                    className={`min-w-0 flex-1 bg-transparent text-[13px] text-white outline-none placeholder:text-white/25`}
                  />
                  <button
                    type={`button`}
                    onClick={te}
                    className={`rounded-full bg-white/15 px-3 py-1 text-xs text-white transition-colors hover:bg-white/25`}
                  >{`创建`}</button>
                </div>
              ) : (
                <button
                  type={`button`}
                  onClick={() => set_(true)}
                  className={`flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-white/15 py-2 text-xs text-white/55 transition-colors hover:border-white/30 hover:bg-white/[0.04] hover:text-white`}
                >
                  <Ze className={`h-3.5 w-3.5`} />
                  {`新建自创歌单`}
                </button>
              )}
            </div>
            {D.length === 0 ? (
              OComponent(
                <Te className={`h-5 w-5`} />,
                query ? `没有匹配的歌单` : `还没有自创歌单`,
                query
                  ? `换个关键词试试`
                  : `新建歌单后，可以把喜欢的歌按自己的方式整理`,
              )
            ) : (
              <FtComponent
                className={`min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-2 pb-2`}
                items={D}
                itemHeight={60}
                getKey={(e) => e.id}
                renderItem={(t) => {
                  let n = activeKey === `local:playlist:${t.id}`;
                  let r = Yt(t, library.index)[0] || null;
                  return (
                    <div
                      role={`button`}
                      tabIndex={0}
                      onClick={() => onOpenCollection(`playlist`, t)}
                      onKeyDown={(e) => {
                        if (e.key === `Enter`) {
                          onOpenCollection(`playlist`, t);
                        }
                      }}
                      className={`group flex h-full w-full cursor-pointer items-center gap-3 rounded-xl px-2.5 text-left transition-colors ${n ? `bg-[rgb(var(--accent)/0.16)]` : `hover:bg-white/[0.06]`}`}
                    >
                      <AtComponent
                        url={r?.coverUrl}
                        title={t.name}
                        className={`h-11 w-11 shrink-0`}
                        rounded={`rounded-lg`}
                        iconClass={`h-5 w-5`}
                      />
                      <div className={`min-w-0 flex-1`}>
                        <p
                          className={`truncate text-[13.5px] font-medium text-white/90`}
                        >
                          {t.name}
                        </p>
                        <p className={`mt-0.5 truncate text-xs text-white/40`}>
                          {t.trackIds.length}
                          {` 首`}
                        </p>
                      </div>
                      <button
                        type={`button`}
                        aria-label={`歌单操作`}
                        onClick={(e) => {
                          e.stopPropagation();
                          onPlaylistMore(e, t);
                        }}
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white/35 opacity-0 transition-all hover:bg-white/10 hover:text-white group-hover:opacity-100`}
                      >
                        <F className={`h-4 w-4`} />
                      </button>
                    </div>
                  );
                }}
              />
            )}
          </div>
        )
      ) : (
        <div
          className={`flex flex-1 items-center justify-center gap-2 text-sm text-white/40`}
        >
          <Je1 className={`h-4 w-4 animate-spin`} />
          {`正在读取曲库…`}
        </div>
      )}
      {scan.active ? (
        <div
          className={`flex items-center gap-2 border-t border-white/[0.06] px-4 py-2.5 text-xs text-white/50`}
        >
          <Je1 className={`h-3.5 w-3.5 animate-spin`} />
          {scan.total > 0
            ? `正在扫描 ${scan.done}/${scan.total}`
            : `正在扫描音乐文件…`}
        </div>
      ) : (
        <div
          className={`border-t border-white/[0.06] px-4 py-2.5 text-[11px] text-white/30`}
        >
          {tracks.length > 0
            ? `${tracks.length} 首 · 总时长 ${Mt(ee)}`
            : `本地音乐`}
          {library.sourceName ? ` · ${library.sourceName}` : ``}
        </div>
      )}
    </>
  );
}
const sn = [
  {
    key: `liked`,
    label: `喜欢的音乐`,
  },
  {
    key: `created`,
    label: `创建的歌单`,
  },
  {
    key: `albums`,
    label: `收藏的专辑`,
  },
];
const cn = 60;
// ==== [状态组件] 通用的「加载中 / 加载失败 / 重试 / 空」状态行。 ====
function Ln1Component({ state, error, emptyText, onRetry }) {
  if (state === `loading`) {
    return (
      <div
        className={`flex items-center gap-2 px-3 py-3 text-xs text-white/35`}
      >
        <Je1 className={`h-3.5 w-3.5 animate-spin`} />
        {`加载中…`}
      </div>
    );
  }
  if (state === `error`) {
    return (
      <div
        className={`flex items-center gap-2 px-3 py-2.5 text-xs text-rose-300/80`}
      >
        <Se1 className={`h-3.5 w-3.5 shrink-0`} />
        <span className={`min-w-0 flex-1 truncate`} title={error || ``}>
          {error || `加载失败`}
        </span>
        <button
          type={`button`}
          onClick={onRetry}
          className={`flex shrink-0 items-center gap-1 rounded-full bg-white/10 px-2 py-1 text-[11px] text-white/80 hover:bg-white/20`}
        >
          <Tt1 className={`h-3 w-3`} />
          {`重试`}
        </button>
      </div>
    );
  }
  return <div className={`px-3 py-2.5 text-xs text-white/30`}>{emptyText}</div>;
}
function Un1Component({ coverUrl, title, subtitle, active, onClick }) {
  return (
    <button
      type={`button`}
      onClick={onClick}
      className={`flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-left transition-colors ${active ? `bg-[rgb(var(--accent)/0.16)]` : `hover:bg-white/[0.06]`}`}
    >
      <AtComponent
        url={coverUrl}
        title={title}
        className={`h-11 w-11 shrink-0`}
        rounded={`rounded-lg`}
        iconClass={`h-5 w-5`}
      />
      <div className={`min-w-0 flex-1`}>
        <p className={`truncate text-[13.5px] font-medium text-white/90`}>
          {title}
        </p>
        {subtitle ? (
          <p className={`mt-0.5 truncate text-xs text-white/40`}>{subtitle}</p>
        ) : null}
      </div>
    </button>
  );
}
function Dn1Component({ open, onToggle, icon, title, count, busy }) {
  return (
    <button
      type={`button`}
      onClick={onToggle}
      className={`flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left transition-colors hover:bg-white/[0.04]`}
    >
      <Ie1
        className={`h-3.5 w-3.5 shrink-0 text-white/35 transition-transform duration-200 ${open ? `` : `-rotate-90`}`}
      />
      <span className={`shrink-0 text-white/55`}>{icon}</span>
      <span
        className={`flex-1 truncate text-[13px] font-semibold text-white/85`}
      >
        {title}
      </span>
      {busy ? (
        <Je1 className={`h-3.5 w-3.5 animate-spin text-white/35`} />
      ) : null}
      {typeof count === `number` ? (
        <span className={`text-[11px] text-white/30`}>{count}</span>
      ) : null}
    </button>
  );
}
// ==== [视图 · 平台音乐] 已登录平台（网易云 / QQ / 汽水）的「我的音乐」视图。 ====
function Fn1Component({
  acct,
  view,
  onViewChange,
  activeKey,
  onOpenCollection,
  onPlayTrack,
  onTrackMore,
  currentTrackId,
  playing,
}) {
  let l = view || {
    tab: `liked`,
    query: ``,
    sections: {
      liked: true,
      subscribed: true,
      podcasts: true,
    },
  };
  let u = l.tab || `liked`;
  let d = l.query || ``;
  let f = l.sections || {
    liked: true,
    subscribed: true,
    podcasts: true,
  };
  let { account } = acct;
  let account_profile = account.profile;
  let h = (tab) =>
    onViewChange &&
    onViewChange({
      tab,
    });
  let g = (e) =>
    onViewChange &&
    onViewChange({
      sections: typeof e === `function` ? e(f) : e,
    });
  let _ = (e) =>
    g((t) => ({
      ...t,
      [e]: !t[e],
    }));
  let v = (query) => {
    if (onViewChange) {
      onViewChange({
        query,
      });
    }
    if (query.trim()) {
      g({
        liked: true,
        subscribed: true,
        podcasts: true,
      });
    }
  };
  let y = d.trim().toLowerCase();
  let b = acct.liked.data || [];
  let x = acct.createdPlaylists || [];
  let S = acct.subscribedPlaylists || [];
  let ee = acct.albums.data || [];
  let C = acct.podcasts.data || [];
  let w = E.useMemo(() => {
    if (y) {
      return b.filter((e) =>
        `${e.title || ``} ${e.artist || ``} ${e.album || ``}`
          .toLowerCase()
          .includes(y),
      );
    }
    return b;
  }, [b, y]);
  let T = E.useMemo(() => {
    if (y) {
      return S.filter((e) =>
        `${e.name || ``} ${e.creator || ``}`.toLowerCase().includes(y),
      );
    }
    return S;
  }, [S, y]);
  let D = E.useMemo(() => {
    if (y) {
      return C.filter((e) =>
        `${e.name || ``} ${e.djName || ``}`.toLowerCase().includes(y),
      );
    }
    return C;
  }, [C, y]);
  let te = E.useMemo(() => {
    if (y) {
      return x.filter((e) => `${e.name || ``}`.toLowerCase().includes(y));
    }
    return x;
  }, [x, y]);
  let O = E.useMemo(() => {
    if (y) {
      return ee.filter((e) =>
        `${e.name || ``} ${e.artist || ``}`.toLowerCase().includes(y),
      );
    }
    return ee;
  }, [ee, y]);
  if (!account.checked) {
    return (
      <div
        className={`flex flex-1 items-center justify-center gap-2 text-sm text-white/40`}
      >
        <Je1 className={`h-4 w-4 animate-spin`} />
        {`正在检查登录状态…`}
      </div>
    );
  }
  if (!account.loggedIn || !account_profile) {
    return (
      <div
        className={`flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center`}
      >
        <div
          className={`flex h-16 w-16 items-center justify-center rounded-full text-white shadow-xl`}
          style={{
            background: `linear-gradient(135deg, rgb(var(--accent)), rgb(var(--glow)))`,
          }}
        >
          <Pe1 className={`h-7 w-7`} />
        </div>
        <div>
          <p
            className={`text-[15px] font-semibold text-white`}
          >{`网易云音乐`}</p>
          <p
            className={`mt-1.5 text-xs leading-relaxed text-white/40`}
          >{`登录后在这里显示喜欢的音乐、创建的歌单、收藏的专辑与播客。`}</p>
        </div>
        <p
          className={`text-[11px] text-white/30`}
        >{`请点击右上角登录按钮登录`}</p>
      </div>
    );
  }
  let onClick = () =>
    onOpenCollection({
      source: `netease`,
      type: `liked`,
      id: `liked`,
      name: `我喜欢的音乐`,
      coverUrl:
        acct.likedPlaylist?.coverImgUrl || account_profile.avatarUrl || null,
      subtitle: account_profile.nickname || `网易云用户`,
      trackCount: b.length,
    });
  let A = w.slice(0, cn);
  return (
    <div className={`flex min-h-0 flex-1 flex-col`}>
      <div className={`px-4 pb-2`}>
        <div className={`relative`}>
          <At1
            className={`pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-white/30`}
          />
          <input
            value={d}
            onChange={(e) => v(e.target.value)}
            placeholder={
              u === `liked`
                ? `搜索喜欢的音乐、歌单、播客`
                : u === `created`
                  ? `搜索创建的歌单`
                  : `搜索收藏的专辑`
            }
            className={`w-full rounded-full border border-white/[0.07] bg-white/[0.05] py-2 pl-8 pr-8 text-[13px] text-white outline-none transition-colors placeholder:text-white/25 focus:border-white/20 focus:bg-white/[0.07]`}
          />
          {d ? (
            <button
              type={`button`}
              aria-label={`清空搜索`}
              onClick={() => v(``)}
              className={`absolute right-2.5 top-1/2 flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full text-white/35 hover:bg-white/10 hover:text-white`}
            >
              <Tt className={`h-3 w-3`} />
            </button>
          ) : null}
        </div>
      </div>
      <div className={`px-4 pb-2`}>
        <div
          className={`flex items-center gap-1 rounded-full border border-white/[0.07] bg-black/25 p-1`}
        >
          {sn.map((e) => (
            <button
              key={e.key}
              type={`button`}
              onClick={() => h(e.key)}
              className={`flex-1 whitespace-nowrap rounded-full px-1.5 py-1.5 text-xs font-medium transition-colors ${u === e.key ? `bg-white/12 text-white` : `text-white/45 hover:text-white/80`}`}
            >
              {e.label}
            </button>
          ))}
        </div>
      </div>
      <div className={`min-h-0 flex-1 overflow-y-auto px-2 pb-2`}>
        {u === `liked` ? (
          <div className={`flex flex-col gap-1`}>
            <Dn1Component
              open={f.liked}
              onToggle={() => _(`liked`)}
              icon=<Xe1 className={`h-3.5 w-3.5`} />
              title={`喜欢的音乐`}
              count={acct.liked.status === `ready` ? b.length : undefined}
              busy={acct.liked.status === `loading`}
            />
            {f.liked ? (
              <div className={`pl-1`}>
                {acct.liked.status === `loading` && b.length === 0 ? (
                  <Ln1Component state={`loading`} />
                ) : acct.liked.status === `error` ? (
                  <Ln1Component
                    state={`error`}
                    error={acct.liked.error}
                    onRetry={acct.loadLiked}
                  />
                ) : A.length === 0 ? (
                  <Ln1Component
                    state={`ready`}
                    emptyText={y ? `没有匹配的歌曲` : `还没有喜欢的歌曲`}
                  />
                ) : (
                  <>
                    {A.map((e, t) => (
                      <Pt
                        key={e.id}
                        track={e}
                        index={t}
                        showIndex={false}
                        showAlbum={false}
                        active={e.id === currentTrackId}
                        playing={playing}
                        onPlay={(e) => onPlayTrack && onPlayTrack(e, w)}
                        onMore={(t) => onTrackMore && onTrackMore(t, e, w)}
                        onContextMenu={(t) =>
                          onTrackMore && onTrackMore(t, e, w)
                        }
                      />
                    ))}
                    {w.length > 0 ? (
                      <button
                        type={`button`}
                        onClick={onClick}
                        className={`mt-1 flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-white/12 py-2 text-xs text-white/50 transition-colors hover:border-white/25 hover:bg-white/[0.04] hover:text-white`}
                      >
                        {w.length > cn
                          ? `查看全部 ${w.length} 首`
                          : `打开「我喜欢的音乐」完整列表`}
                      </button>
                    ) : null}
                  </>
                )}
              </div>
            ) : null}
            <Dn1Component
              open={f.subscribed}
              onToggle={() => _(`subscribed`)}
              icon=<Te className={`h-3.5 w-3.5`} />
              title={`收藏的歌单`}
              count={acct.playlists.status === `ready` ? S.length : undefined}
              busy={acct.playlists.status === `loading`}
            />
            {f.subscribed ? (
              <div className={`flex flex-col gap-0.5`}>
                {acct.playlists.status === `loading` && S.length === 0 ? (
                  <Ln1Component state={`loading`} />
                ) : acct.playlists.status === `error` ? (
                  <Ln1Component
                    state={`error`}
                    error={acct.playlists.error}
                    onRetry={acct.loadPlaylists}
                  />
                ) : T.length === 0 ? (
                  <Ln1Component
                    state={`ready`}
                    emptyText={y ? `没有匹配的歌单` : `还没有收藏的歌单`}
                  />
                ) : (
                  T.map((e) => (
                    <Un1Component
                      key={e.id}
                      coverUrl={e.coverImgUrl}
                      title={e.name}
                      subtitle={`${e.trackCount || 0} 首${e.creator ? ` · ${e.creator}` : ``}`}
                      active={activeKey === `netease:playlist:${e.id}`}
                      onClick={() =>
                        onOpenCollection({
                          source: `netease`,
                          type: `playlist`,
                          id: e.id,
                          name: e.name,
                          coverUrl: e.coverImgUrl || null,
                          subtitle: e.creator || account_profile.nickname || ``,
                          trackCount: e.trackCount || 0,
                        })
                      }
                    />
                  ))
                )}
              </div>
            ) : null}
            <Dn1Component
              open={f.podcasts}
              onToggle={() => _(`podcasts`)}
              icon=<$e className={`h-3.5 w-3.5`} />
              title={`收藏的播客`}
              count={acct.podcasts.status === `ready` ? C.length : undefined}
              busy={acct.podcasts.status === `loading`}
            />
            {f.podcasts ? (
              <div className={`flex flex-col gap-0.5`}>
                {acct.podcasts.status === `loading` && C.length === 0 ? (
                  <Ln1Component state={`loading`} />
                ) : acct.podcasts.status === `error` ? (
                  <Ln1Component
                    state={`error`}
                    error={acct.podcasts.error}
                    onRetry={acct.loadPodcasts}
                  />
                ) : D.length === 0 ? (
                  <Ln1Component
                    state={`ready`}
                    emptyText={y ? `没有匹配的播客` : `还没有收藏的播客`}
                  />
                ) : (
                  D.map((e) => (
                    <Un1Component
                      key={e.id}
                      coverUrl={e.picUrl}
                      title={e.name}
                      subtitle={`${e.djName || `播客`}${e.programCount ? ` · ${e.programCount} 期` : ``}`}
                      active={activeKey === `netease:podcast:${e.id}`}
                      onClick={() =>
                        onOpenCollection({
                          source: `netease`,
                          type: `podcast`,
                          id: e.id,
                          name: e.name,
                          coverUrl: e.picUrl || null,
                          subtitle: e.djName || `播客`,
                          trackCount: e.programCount || 0,
                        })
                      }
                    />
                  ))
                )}
              </div>
            ) : null}
          </div>
        ) : u === `created` ? (
          acct.playlists.status === `loading` && x.length === 0 ? (
            <Ln1Component state={`loading`} />
          ) : acct.playlists.status === `error` ? (
            <Ln1Component
              state={`error`}
              error={acct.playlists.error}
              onRetry={acct.loadPlaylists}
            />
          ) : te.length === 0 ? (
            <Ln1Component
              state={`ready`}
              emptyText={y ? `没有匹配的歌单` : `还没有创建的歌单`}
            />
          ) : (
            <div className={`flex flex-col gap-0.5`}>
              {te.map((e) => (
                <Un1Component
                  key={e.id}
                  coverUrl={e.coverImgUrl}
                  title={e.name}
                  subtitle={`${e.trackCount || 0} 首`}
                  active={activeKey === `netease:playlist:${e.id}`}
                  onClick={() =>
                    onOpenCollection({
                      source: `netease`,
                      type: `playlist`,
                      id: e.id,
                      name: e.name,
                      coverUrl: e.coverImgUrl || null,
                      subtitle: account_profile.nickname || ``,
                      trackCount: e.trackCount || 0,
                    })
                  }
                />
              ))}
            </div>
          )
        ) : acct.albums.status === `loading` && ee.length === 0 ? (
          <Ln1Component state={`loading`} />
        ) : acct.albums.status === `error` ? (
          <Ln1Component
            state={`error`}
            error={acct.albums.error}
            onRetry={acct.loadAlbums}
          />
        ) : O.length === 0 ? (
          <Ln1Component
            state={`ready`}
            emptyText={y ? `没有匹配的专辑` : `还没有收藏的专辑`}
          />
        ) : (
          <div className={`flex flex-col gap-0.5`}>
            {O.map((e) => (
              <Un1Component
                key={e.id}
                coverUrl={e.picUrl}
                title={e.name}
                subtitle={`${e.artist || `未知歌手`} · ${e.size || 0} 首`}
                active={activeKey === `netease:album:${e.id}`}
                onClick={() =>
                  onOpenCollection({
                    source: `netease`,
                    type: `album`,
                    id: e.id,
                    name: e.name,
                    coverUrl: e.picUrl || null,
                    subtitle: e.artist || ``,
                    trackCount: e.size || 0,
                  })
                }
              />
            ))}
          </div>
        )}
      </div>
      <div
        className={`flex items-center justify-between gap-2 border-t border-white/[0.06] px-4 py-2.5`}
      >
        <span
          className={`flex min-w-0 items-center gap-1 text-[11px] text-white/30`}
        >
          <Pe1 className={`h-3 w-3 shrink-0`} />
          {`网易云音乐`}
        </span>
        <span
          className={`shrink-0 text-[11px] text-white/30`}
        >{`音质在播放条切换`}</span>
      </div>
    </div>
  );
}
const pn = [
  {
    id: `netease`,
    name: `网易云`,
  },
  {
    id: `qq`,
    name: `QQ音乐`,
  },
  {
    id: `qishui`,
    name: `汽水音乐`,
  },
  {
    id: `multisource`,
    name: `多源歌单`,
  },
];
// ==== [组件 · 来源切换] 多源歌单 / 网易云 / QQ / 汽水的分段切换条。 ====
function Mn1Component({ provider, onChange, logged }) {
  return (
    <div className={`px-4 pb-2 pt-3`}>
      <div
        className={`grid grid-cols-[1fr_1.08fr_1.2fr_1.3fr] items-center gap-0.5 rounded-full border border-white/[0.07] bg-black/25 p-1`}
      >
        {pn.map((r) => {
          let i = provider === r.id;
          return (
            <button
              key={r.id}
              type={`button`}
              onClick={() => onChange(r.id)}
              className={`relative whitespace-nowrap rounded-full px-0.5 py-1.5 text-[11px] font-medium leading-4 transition-colors ${i ? `bg-white/12 text-white shadow-sm` : `text-white/45 hover:bg-white/[0.06] hover:text-white/80`}`}
              title={`${r.id === `multisource` ? `多源歌单（本地与在线混合）` : r.name}${logged && logged[r.id] ? `（已登录）` : ``}`}
            >
              {r.name}
              {logged && logged[r.id] ? (
                <span
                  className={`absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.8)]`}
                />
              ) : null}
            </button>
          );
        })}
      </div>
      <p
        className={`mt-2 px-1 text-[11px] text-white/30`}
      >{`在这里切换要播放哪家的歌单和歌曲`}</p>
    </div>
  );
}
const hn = {
  qq: {
    name: `QQ音乐`,
    badge: `Q`,
    accent: `linear-gradient(135deg,#22c55e,#0ea5e9)`,
    tip: `登录后在这里显示喜欢的音乐和歌单。`,
  },
  qishui: {
    name: `汽水音乐`,
    badge: `汽`,
    accent: `linear-gradient(135deg,#a3e635,#14b8a6)`,
    tip: `登录后在这里显示喜欢的音乐和歌单。`,
  },
};
function Gn1Component({ coverUrl, title, subtitle, active, onClick }) {
  return (
    <button
      type={`button`}
      onClick={onClick}
      className={`flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-left transition-colors ${active ? `bg-[rgb(var(--accent)/0.16)]` : `hover:bg-white/[0.06]`}`}
    >
      <AtComponent
        url={coverUrl}
        title={title}
        className={`h-11 w-11 shrink-0`}
        rounded={`rounded-lg`}
        iconClass={`h-5 w-5`}
      />
      <div className={`min-w-0 flex-1`}>
        <p className={`truncate text-[13.5px] font-medium text-white/90`}>
          {title}
        </p>
        {subtitle ? (
          <p className={`mt-0.5 truncate text-xs text-white/40`}>{subtitle}</p>
        ) : null}
      </div>
    </button>
  );
}
// ==== [状态组件] 平台列表的「加载中 / 加载失败 / 重试」状态。 ====
function NComponent({ state, error, onRetry, emptyText }) {
  if (state === `loading` || state === `idle`) {
    return (
      <div
        className={`flex items-center gap-2 px-3 py-3 text-xs text-white/35`}
      >
        <Je1 className={`h-3.5 w-3.5 animate-spin`} />
        {`加载中…`}
      </div>
    );
  }
  if (state === `error`) {
    return (
      <div
        className={`flex items-center gap-2 px-3 py-2.5 text-xs text-rose-300/80`}
      >
        <Se1 className={`h-3.5 w-3.5 shrink-0`} />
        <span className={`min-w-0 flex-1 truncate`} title={error || ``}>
          {error || `加载失败`}
        </span>
        <button
          type={`button`}
          onClick={onRetry}
          className={`flex shrink-0 items-center gap-1 rounded-full bg-white/10 px-2 py-1 text-[11px] text-white/80 hover:bg-white/20`}
        >
          <Tt1 className={`h-3 w-3`} />
          {`重试`}
        </button>
      </div>
    );
  }
  return <div className={`px-3 py-2.5 text-xs text-white/30`}>{emptyText}</div>;
}
// ==== [视图 · 平台歌单] 平台「我喜欢的音乐」与歌单列表。 ====
function Vn1Component({
  provider,
  account,
  lists,
  onLoadLiked,
  onLoadPlaylists,
  onOpenCollection,
  activeKey,
}) {
  let s = hn[provider];
  let c = (lists && lists.liked) || {
    status: `idle`,
    data: [],
    error: null,
  };
  let l = (lists && lists.playlists) || {
    status: `idle`,
    data: [],
    error: null,
  };
  let u = !!(account && account.loggedIn);
  E.useEffect(() => {
    if (u) {
      if (c.status === `idle`) {
        onLoadLiked(provider).catch(() => {});
      }
      if (l.status === `idle`) {
        onLoadPlaylists(provider).catch(() => {});
      }
    }
  }, [provider, u, c.status, l.status, onLoadLiked, onLoadPlaylists]);
  if (!account || !account.checked) {
    return (
      <div
        className={`flex flex-1 items-center justify-center gap-2 text-sm text-white/40`}
      >
        <Je1 className={`h-4 w-4 animate-spin`} />
        {`正在检查登录状态…`}
      </div>
    );
  }
  if (!u) {
    return (
      <div
        className={`flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center`}
      >
        <div
          className={`flex h-16 w-16 items-center justify-center rounded-2xl text-2xl font-bold text-black/80 shadow-xl`}
          style={{
            background: s.accent,
          }}
        >
          {s.badge}
        </div>
        <div>
          <h3 className={`text-[15px] font-semibold text-white/90`}>
            {s.name}
          </h3>
          <p className={`mt-1.5 text-xs leading-5 text-white/40`}>{s.tip}</p>
        </div>
        {account.error ? (
          <div className={`flex items-center gap-2 text-xs text-rose-300/80`}>
            <Se1 className={`h-3.5 w-3.5`} />
            {account.error}
          </div>
        ) : null}
        <p
          className={`text-[11px] text-white/30`}
        >{`请点击右上角登录按钮登录`}</p>
      </div>
    );
  }
  let d = c.data || [];
  let f = l.data || [];
  return (
    <div className={`flex min-h-0 flex-1 flex-col`}>
      <div className={`min-h-0 flex-1 overflow-y-auto px-2 pb-2`}>
        <div
          className={`px-2 pb-1 pt-2 text-[11px] font-semibold tracking-wide text-white/35`}
        >{`我的音乐`}</div>
        <Gn1Component
          coverUrl={null}
          title={`我喜欢的音乐`}
          subtitle={c.status === `ready` ? `${d.length} 首` : ` `}
          active={activeKey === `${provider}:liked:liked`}
          onClick={() =>
            onOpenCollection({
              source: provider,
              type: `liked`,
              id: `liked`,
              name: `我喜欢的音乐`,
              coverUrl: null,
              subtitle: s.name,
              trackCount: d.length,
            })
          }
        />
        {c.status === `error` ? (
          <NComponent
            state={`error`}
            error={c.error}
            onRetry={() => onLoadLiked(provider).catch(() => {})}
          />
        ) : null}
        <div className={`mt-2 flex items-center gap-2 px-2 py-2`}>
          <P className={`h-3.5 w-3.5 text-white/45`} />
          <span
            className={`flex-1 text-[13px] font-semibold text-white/85`}
          >{`歌单`}</span>
          {l.status === `loading` ? (
            <Je1 className={`h-3.5 w-3.5 animate-spin text-white/35`} />
          ) : null}
          {l.status === `ready` ? (
            <span className={`text-[11px] text-white/30`}>{f.length}</span>
          ) : null}
        </div>
        {l.status === `ready` && f.length === 0 ? (
          <NComponent state={`ready`} emptyText={`没有找到歌单`} />
        ) : null}
        {l.status === `loading` ||
        l.status === `idle` ||
        l.status === `error` ? (
          <NComponent
            state={l.status}
            error={l.error}
            onRetry={() => onLoadPlaylists(provider).catch(() => {})}
            emptyText={`没有找到歌单`}
          />
        ) : null}
        {l.status === `ready` ? (
          <div className={`flex flex-col gap-0.5`}>
            {f.map((t) => (
              <Gn1Component
                key={t.id}
                coverUrl={t.coverUrl}
                title={t.title}
                subtitle={`${t.ownerName || s.name} · ${t.count || 0} 首`}
                active={activeKey === `${provider}:playlist:${t.id}`}
                onClick={() =>
                  onOpenCollection({
                    source: provider,
                    type: `playlist`,
                    id: t.id,
                    ownerId: t.ownerId || ``,
                    name: t.title,
                    coverUrl: t.coverUrl || null,
                    subtitle: t.ownerName || s.name,
                    trackCount: t.count || 0,
                  })
                }
              />
            ))}
          </div>
        ) : null}
      </div>
      <div
        className={`flex items-center gap-1 border-t border-white/[0.06] px-4 py-2.5 text-[11px] text-white/30`}
      >
        <Xe1 className={`h-3 w-3`} />
        {s.name}
        {` · 数据来自你的账号`}
      </div>
    </div>
  );
}
const yn = {
  qq: {
    name: `QQ音乐`,
    bg: `linear-gradient(135deg,#22c55e,#0ea5e9)`,
    tip: `打开 QQ音乐 App，使用扫一扫登录`,
    hint: `请用 QQ音乐 App 扫描二维码`,
  },
  qishui: {
    name: `汽水音乐`,
    bg: `linear-gradient(135deg,#a3e635,#14b8a6)`,
    tip: `请打开汽水音乐 App，点首页右上角搜索，再点搜索框右边的「扫一扫」授权登录`,
    hint: `请用汽水音乐 App 扫码并确认（用抖音 App 扫会提示页面无法访问）`,
  },
};
const bn = window.electronAPI ? window.electronAPI.providers : null;
// ==== [弹窗 · 平台扫码登录] QQ 音乐 / 汽水音乐通用扫码登录弹窗；调用 providers.qrKey / qrCreate / qrCheck。 ====
function Xn1Component({ provider, open, onClose, onSuccess }) {
  let [i, setI] = E.useState(0);
  let [o, setO] = E.useState(`loading`);
  let [c, setC] = E.useState(``);
  let [u, setU] = E.useState(``);
  let [f, setF] = E.useState(``);
  let mRef = E.useRef(onClose);
  let hRef = E.useRef(onSuccess);
  mRef.current = onClose;
  hRef.current = onSuccess;
  E.useEffect(() => {
    if (!open || !provider || !bn) {
      return;
    }
    let n = true;
    let r = null;
    setO(`loading`);
    setC(``);
    setU(``);
    setF(``);
    let i = () => {
      if (r) {
        clearTimeout(r);
      }
      r = setTimeout(() => {
        if (n) {
          mRef.current?.();
        }
      }, 500);
    };
    (async () => {
      try {
        let t = await bn.qrKey(provider);
        let a = await bn.qrCreate(provider, t);
        if (!n) {
          return;
        }
        setC(a.imageUrl);
        setU(yn[provider]?.hint || `请用手机 App 扫描二维码`);
        setO(`waiting`);
        let o = async () => {
          if (n) {
            try {
              let a = await bn.qrCheck(provider, t);
              if (!n) {
                return;
              }
              if (a.state === `confirmed`) {
                setO(`success`);
                setU(`登录成功，正在读取账号…`);
                hRef.current?.(provider);
                i();
                return;
              }
              if (a.state === `scanned`) {
                setO(`scanned`);
                setU(`已扫描，请在手机上确认登录`);
              } else if (a.state === `expired`) {
                setO(`expired`);
                setF(`二维码已过期，请刷新`);
                return;
              } else if (a.state === `error`) {
                setO(`error`);
                setF(a.message || `扫码登录失败`);
                return;
              }
              r = setTimeout(o, 2000);
            } catch (error) {
              if (!n) {
                return;
              }
              setO(`error`);
              setF((error && error.message) || `检查扫码状态失败`);
            }
          }
        };
        r = setTimeout(o, 1500);
      } catch (error) {
        if (!n) {
          return;
        }
        setO(`error`);
        setF((error && error.message) || `获取二维码失败`);
      }
    })();
    return () => {
      n = false;
      if (r) {
        clearTimeout(r);
      }
    };
  }, [open, provider, i]);
  E.useEffect(() => {
    if (!open) {
      return;
    }
    let e = (e) => {
      if (e.key === `Escape`) {
        e.stopPropagation();
        mRef.current?.();
      }
    };
    window.addEventListener(`keydown`, e, true);
    return () => window.removeEventListener(`keydown`, e, true);
  }, [open]);
  if (!open || !provider) {
    return null;
  }
  let g = yn[provider] || yn.qq;
  let _ = o === `error` || o === `expired`;
  return (
    <div
      className={`fixed inset-0 z-[105] flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm`}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) {
          onClose?.();
        }
      }}
    >
      <div
        role={`dialog`}
        aria-modal={`true`}
        aria-label={`${g.name}登录`}
        className={`animate-rise-in relative w-full max-w-[400px] rounded-3xl border border-white/10 bg-[#15151b] p-6 shadow-[0_40px_120px_rgba(0,0,0,0.75)]`}
      >
        <button
          type={`button`}
          aria-label={`关闭`}
          onClick={onClose}
          className={`absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-white/50 transition-colors hover:bg-white/10 hover:text-white`}
        >
          <Tt className={`h-4 w-4`} />
        </button>
        <div className={`flex items-center gap-3`}>
          <div
            className={`flex h-10 w-10 items-center justify-center rounded-xl text-white shadow-lg`}
            style={{
              background: g.bg,
            }}
          >
            <Pt1 className={`h-5 w-5`} />
          </div>
          <div>
            <h2 className={`text-lg font-semibold text-white`}>
              {g.name}
              {`登录`}
            </h2>
            <p
              className={`mt-1 text-xs leading-5 ${provider === `qishui` ? `text-amber-200/80` : `text-white/45`}`}
            >
              {g.tip}
            </p>
          </div>
        </div>
        <div
          className={`mt-5 flex min-h-[248px] flex-col items-center justify-center rounded-2xl border border-white/[0.06] bg-black/20 p-4`}
        >
          {_ ? (
            <>
              <p className={`mb-4 text-center text-sm text-rose-300/85`}>{f}</p>
              <button
                type={`button`}
                onClick={() => setI((e) => e + 1)}
                className={`flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-white/85 hover:bg-white/15`}
              >
                <Tt1 className={`h-4 w-4`} />
                {`重新获取二维码`}
              </button>
            </>
          ) : o === `loading` || !c ? (
            <>
              <Je1 className={`h-6 w-6 animate-spin text-white/50`} />
              <p
                className={`mt-3 text-xs text-white/40`}
              >{`正在获取登录二维码…`}</p>
            </>
          ) : (
            <>
              <div className={`relative rounded-2xl bg-white p-2 shadow-lg`}>
                <img
                  src={c}
                  alt={`登录二维码`}
                  className={`h-48 w-48 object-contain`}
                  draggable={false}
                />
                {o === `success` ? (
                  <div
                    className={`absolute inset-0 flex items-center justify-center rounded-2xl bg-black/70 text-sm font-semibold text-emerald-300`}
                  >{`登录成功`}</div>
                ) : null}
              </div>
              <p
                className={`mt-3 text-center text-xs ${o === `scanned` ? `text-emerald-300` : `text-white/45`}`}
              >
                {u}
              </p>
            </>
          )}
        </div>
        <p
          className={`mt-3 text-center text-[11px] text-white/30`}
        >{`登录信息只保存在本机，用于读取你的歌单与播放音乐`}</p>
      </div>
    </div>
  );
}
const Sn = {
  local: `本地`,
  netease: `网易`,
  qq: `QQ`,
  qishui: `汽水`,
};
function Cn(e) {
  let t = [];
  for (let n of e) {
    let e = Sn[n.source] || `其他`;
    if (!t.includes(e)) {
      t.push(e);
    }
  }
  return t.join(` / `);
}
// ==== [视图 · 多源歌单] 本地与在线混合的歌单页：搜索、新建、打开、更多操作。 ====
function Wn1Component({
  localPlaylists,
  libraryIndex,
  activeKey,
  onOpenCollection,
  onPlaylistMore,
}) {
  let { playlists, createPlaylist } = localPlaylists;
  let [s, setS] = E.useState(``);
  let [l, setL] = E.useState(false);
  let [d, setD] = E.useState(``);
  let p = E.useMemo(() => {
    let e = String(s || ``)
      .trim()
      .toLowerCase();
    if (e) {
      return playlists.filter((t) => t.name.toLowerCase().includes(e));
    }
    return playlists;
  }, [playlists, s]);
  let m = () => {
    createPlaylist(d);
    setD(``);
    setL(false);
  };
  return (
    <>
      <div className={`px-4 pb-2 pt-1`}>
        <div
          className={`rounded-2xl border border-white/[0.07] bg-white/[0.045] px-3 py-2.5`}
        >
          <div
            className={`flex items-center gap-2 text-[13px] font-semibold text-white/85`}
          >
            <Te className={`h-4 w-4 text-white/50`} />
            {`多源歌单`}
            <span
              className={`ml-auto rounded-full bg-white/[0.07] px-2 py-0.5 text-[10px] font-normal text-white/40`}
            >
              {playlists.length}
              {` 个`}
            </span>
          </div>
          <p
            className={`mt-1.5 text-[11px] leading-relaxed text-white/40`}
          >{`本地、网易云、QQ、汽水音乐的歌曲都能放进同一个歌单，跨来源连续播放。`}</p>
        </div>
        <div className={`relative mt-2`}>
          <At1
            className={`pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-white/30`}
          />
          <input
            value={s}
            onChange={(e) => setS(e.target.value)}
            placeholder={`搜索我的多源歌单`}
            aria-label={`搜索我的多源歌单`}
            className={`w-full rounded-full border border-white/[0.07] bg-white/[0.05] py-2 pl-8 pr-8 text-[13px] text-white outline-none transition-colors placeholder:text-white/25 focus:border-white/20 focus:bg-white/[0.07]`}
          />
          {s ? (
            <button
              type={`button`}
              aria-label={`清空搜索`}
              onClick={() => setS(``)}
              className={`absolute right-2.5 top-1/2 flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full text-white/35 hover:bg-white/10 hover:text-white`}
            >
              <Tt className={`h-3 w-3`} />
            </button>
          ) : null}
        </div>
        <div className={`mt-2`}>
          {l ? (
            <div
              className={`flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-3 py-2`}
            >
              <input
                autoFocus
                value={d}
                maxLength={40}
                placeholder={`歌单名称，回车创建`}
                aria-label={`多源歌单名称`}
                onChange={(e) => setD(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === `Enter`) {
                    m();
                  }
                  if (e.key === `Escape`) {
                    setL(false);
                    setD(``);
                  }
                }}
                className={`min-w-0 flex-1 bg-transparent text-[13px] text-white outline-none placeholder:text-white/25`}
              />
              <button
                type={`button`}
                onClick={m}
                className={`rounded-full bg-white/15 px-3 py-1 text-xs text-white transition-colors hover:bg-white/25`}
              >{`创建`}</button>
            </div>
          ) : (
            <button
              type={`button`}
              onClick={() => setL(true)}
              className={`flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-white/15 py-2 text-xs text-white/55 transition-colors hover:border-white/30 hover:bg-white/[0.04] hover:text-white`}
            >
              <Ze className={`h-3.5 w-3.5`} />
              {`新建多源歌单`}
            </button>
          )}
        </div>
      </div>
      {p.length === 0 ? (
        <div
          className={`flex flex-1 flex-col items-center justify-center gap-2 px-6 pb-8 text-center`}
        >
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-white/[0.05] text-white/35`}
          >
            {s ? <At1 className={`h-5 w-5`} /> : <Te className={`h-5 w-5`} />}
          </div>
          <p className={`text-sm text-white/60`}>
            {s ? `没有匹配的歌单` : `还没有多源歌单`}
          </p>
          <p className={`text-xs leading-relaxed text-white/35`}>
            {s
              ? `换个关键词试试`
              : `新建歌单后，在任意歌曲的「更多操作」里加入它。本地和各家在线歌曲都能放进同一个歌单。`}
          </p>
        </div>
      ) : (
        <FtComponent
          className={`min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-2 pb-2`}
          items={p}
          itemHeight={60}
          getKey={(e) => e.id}
          renderItem={(e) => {
            let a = activeKey === `local:playlist:${e.id}`;
            let o = Yt(e, libraryIndex);
            let s = o[0] || null;
            let c = Cn(o);
            return (
              <div
                role={`button`}
                tabIndex={0}
                onClick={() => onOpenCollection(`playlist`, e)}
                onKeyDown={(t) => {
                  if (t.key === `Enter`) {
                    onOpenCollection(`playlist`, e);
                  }
                }}
                className={`group flex h-full w-full cursor-pointer items-center gap-3 rounded-xl px-2.5 text-left transition-colors ${a ? `bg-[rgb(var(--accent)/0.16)]` : `hover:bg-white/[0.06]`}`}
              >
                <AtComponent
                  url={s?.coverUrl}
                  title={e.name}
                  className={`h-11 w-11 shrink-0`}
                  rounded={`rounded-lg`}
                  iconClass={`h-5 w-5`}
                />
                <div className={`min-w-0 flex-1`}>
                  <p
                    className={`truncate text-[13.5px] font-medium text-white/90`}
                  >
                    {e.name}
                  </p>
                  <p
                    className={`mt-0.5 truncate text-xs text-white/40`}
                    title={c}
                  >
                    {e.trackIds.length}
                    {` 首`}
                    {c ? ` · ${c}` : ` · 空歌单`}
                  </p>
                </div>
                <button
                  type={`button`}
                  aria-label={`歌单操作`}
                  onClick={(t) => {
                    t.stopPropagation();
                    onPlaylistMore(t, e);
                  }}
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white/35 opacity-0 transition-all hover:bg-white/10 hover:text-white group-hover:opacity-100`}
                >
                  <F className={`h-4 w-4`} />
                </button>
              </div>
            );
          }}
        />
      )}
      <div
        className={`border-t border-white/[0.06] px-4 py-2.5 text-[11px] text-white/30`}
      >
        {playlists.length > 0
          ? `${playlists.length} 个自创歌单 · 本地与在线歌曲可以混放`
          : `自创歌单 · 本地与在线歌曲可以混放`}
      </div>
    </>
  );
}
const href_1 = new URL(`./assets/wechat-pay.png`, import.meta.url).href;
const href_2 = new URL(`./assets/alipay.png`, import.meta.url).href;
const Dn = [
  {
    id: `wechat`,
    name: `微信支付`,
    alt: `微信支付收款码`,
    image: href_1,
  },
  {
    id: `alipay`,
    name: `支付宝`,
    alt: `支付宝收款码`,
    image: href_2,
  },
];
// ==== [弹窗 · 支持作者] 「支持我」打赏弹窗：微信 / 支付宝收款码。 ====
function OnComponent({ open, onClose }) {
  E.useEffect(() => {
    if (!open) {
      return;
    }
    let n = (e) => {
      if (e.key === `Escape`) {
        e.stopPropagation();
        onClose?.();
      }
    };
    window.addEventListener(`keydown`, n, true);
    return () => window.removeEventListener(`keydown`, n, true);
  }, [open, onClose]);
  if (open) {
    return (
      <div
        className={`no-drag fixed inset-0 z-[110] flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm`}
        onMouseDown={(e) => {
          if (e.target === e.currentTarget) {
            onClose?.();
          }
        }}
      >
        <div
          role={`dialog`}
          aria-modal={`true`}
          aria-labelledby={`support-dialog-title`}
          className={`support-marquee support-marquee--window animate-rise-in relative w-full max-w-[740px] rounded-3xl border border-white/10 bg-[#15151b] p-6 shadow-[0_40px_120px_rgba(0,0,0,0.75)] sm:p-8`}
        >
          <button
            type={`button`}
            aria-label={`关闭`}
            onClick={onClose}
            className={`absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-white/50 transition-colors hover:bg-white/10 hover:text-white`}
          >
            <Tt className={`h-4 w-4`} />
          </button>
          <div className={`flex items-center gap-3 pr-8`}>
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-rose-400 to-pink-500 text-white shadow-lg`}
            >
              <Xe1 className={`h-5 w-5`} />
            </div>
            <div>
              <h2
                id={`support-dialog-title`}
                className={`text-lg font-semibold text-white`}
              >{`支持我`}</h2>
              <p
                className={`mt-0.5 text-xs text-white/45`}
              >{`如果您喜欢本播放器，请请我喝杯咖啡`}</p>
            </div>
          </div>
          <div className={`mt-6 grid grid-cols-2 items-end gap-4 sm:gap-5`}>
            {Dn.map((e) => (
              <figure
                key={e.id}
                className={`m-0 flex min-w-0 flex-col items-center gap-2.5`}
              >
                <div
                  className={`flex h-[min(50vh,430px)] w-full items-center justify-center`}
                >
                  <img
                    src={e.image}
                    alt={e.alt}
                    draggable={false}
                    className={`max-h-full max-w-full select-none rounded-2xl object-contain shadow-[0_18px_50px_rgba(0,0,0,0.55)] ring-1 ring-white/15`}
                  />
                </div>
                <figcaption
                  className={`text-xs font-medium tracking-wide text-white/60`}
                >
                  {e.name}
                </figcaption>
              </figure>
            ))}
          </div>
          <p
            className={`mt-5 text-center text-[11px] text-white/35`}
          >{`打开微信或支付宝，扫一扫即可支持 · 感谢你的支持`}</p>
        </div>
      </div>
    );
  }
  return null;
}
// ==== [视图 · 集合详情] 歌单 / 专辑 / 歌手 / 播客的曲目详情页（返回、重试、播放、更多）。 ====
function Kn1Component({
  collection,
  tracks,
  loading,
  error,
  onBack,
  onRetry,
  onPlayTrack,
  onPlayAll,
  onTrackMore,
  currentTrackId,
  playing,
}) {
  let [d, setD] = E.useState(``);
  let [p, setP] = E.useState(`default`);
  let h = E.useMemo(() => tn(nn(tracks || [], d), p), [tracks, d, p]);
  let g = E.useMemo(
    () =>
      (tracks || []).reduce(
        (acc, item) => acc + (Number(item.duration) || 0),
        0,
      ),
    [tracks],
  );
  let _ =
    collection?.coverUrl || (tracks && tracks[0] && tracks[0].coverUrl) || null;
  return (
    <div className={`flex min-h-0 flex-1 flex-col`}>
      <div className={`relative shrink-0`}>
        <div className={`relative z-10 flex items-center gap-2 px-8 pb-2 pt-4`}>
          <button
            type={`button`}
            onClick={onBack}
            className={`flex items-center gap-1 rounded-full bg-white/[0.06] px-3 py-1.5 text-xs text-white/65 transition-colors hover:bg-white/12 hover:text-white`}
          >
            <Oe1 className={`h-3.5 w-3.5`} />
            {`返回正在播放`}
          </button>
        </div>
        <div className={`relative z-10 flex items-end gap-6 px-8 pb-4 pt-1`}>
          <div className={`relative shrink-0`}>
            <div
              className={`absolute -inset-3 rounded-3xl opacity-60 blur-2xl`}
              style={{
                background: `linear-gradient(135deg, rgb(var(--accent)/0.55), rgb(var(--glow)/0.5))`,
              }}
            />
            <AtComponent
              url={_}
              title={collection?.name}
              className={`relative h-[168px] w-[168px] shadow-[0_24px_60px_rgba(0,0,0,0.55)] ring-1 ring-white/10`}
              rounded={`rounded-2xl`}
              iconClass={`h-12 w-12`}
            />
          </div>
          <div className={`min-w-0 flex-1 pb-1`}>
            <p
              className={`text-[11px] font-medium uppercase tracking-widest text-white/40`}
            >
              {{
                netease: `网易云音乐`,
                qq: `QQ音乐`,
                qishui: `汽水音乐`,
                local: `本地音乐`,
              }[collection?.source] || `本地音乐`}
              {` ·`}
              {` `}
              {{
                liked: `我喜欢的音乐`,
                playlist: `歌单`,
                album: `专辑`,
                artist: `歌手`,
                podcast: `播客`,
              }[collection?.type] || `集合`}
            </p>
            <h1
              className={`mt-1.5 line-clamp-2 text-[34px] font-bold leading-tight tracking-tight text-white`}
            >
              {collection?.name || `未命名`}
            </h1>
            <p className={`mt-2 truncate text-sm text-white/55`}>
              {collection?.subtitle || ``}
              {collection?.subtitle ? ` · ` : ``}
              {tracks
                ? `${tracks.length} 首`
                : collection?.trackCount
                  ? `${collection.trackCount} 首`
                  : ``}
              {tracks && tracks.length > 0 ? ` · ${Mt(g)}` : ``}
            </p>
            <div className={`mt-3.5 flex items-center gap-2.5`}>
              <button
                type={`button`}
                disabled={loading || !tracks || tracks.length === 0}
                onClick={() =>
                  tracks &&
                  tracks.length > 0 &&
                  (onPlayAll
                    ? onPlayAll(tracks)
                    : onPlayTrack(tracks[0], tracks))
                }
                className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-white shadow-lg transition-transform hover:scale-[1.03] active:scale-95 disabled:opacity-40 disabled:hover:scale-100`}
                style={{
                  background: `linear-gradient(135deg, rgb(var(--accent)), rgb(var(--glow)))`,
                }}
              >
                <Ye className={`h-4 w-4 fill-current`} />
                {`播放全部`}
              </button>
            </div>
          </div>
        </div>
        <div
          aria-hidden={`true`}
          className={`pointer-events-none absolute inset-x-0 bottom-0 h-40`}
          style={{
            background: `linear-gradient(to bottom, rgba(23,23,28,0) 0%, rgba(23,23,28,0.5) 55%, #17171c 100%)`,
          }}
        />
      </div>
      <div className={`flex min-h-0 flex-1 flex-col bg-[#17171c]`}>
        <div className={`flex items-center gap-3 px-8 pb-3 pt-4`}>
          <div className={`relative w-56 shrink-0`}>
            <At1
              className={`pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-white/30`}
            />
            <input
              value={d}
              onChange={(e) => setD(e.target.value)}
              placeholder={`搜索列表内歌曲`}
              className={`w-full rounded-full border border-white/[0.07] bg-white/[0.05] py-1.5 pl-8 pr-7 text-xs text-white outline-none transition-colors placeholder:text-white/25 focus:border-white/20`}
            />
            {d ? (
              <button
                type={`button`}
                aria-label={`清空搜索`}
                onClick={() => setD(``)}
                className={`absolute right-2 top-1/2 flex h-4 w-4 -translate-y-1/2 items-center justify-center rounded-full text-white/35 hover:text-white`}
              >
                <Tt className={`h-3 w-3`} />
              </button>
            ) : null}
          </div>
          <span className={`text-[11px] text-white/30`}>
            {d ? `找到 ${h.length} 首` : ``}
          </span>
          <div className={`flex-1`} />
          <select
            value={p}
            onChange={(e) => setP(e.target.value)}
            className={`cursor-pointer rounded-lg border border-white/[0.07] bg-white/[0.05] px-2 py-1 text-[11px] text-white/60 outline-none transition-colors hover:bg-white/10`}
            title={`排序方式`}
          >
            {en.map((e) => (
              <option key={e.value} value={e.value} className={`bg-[#1b1b22]`}>
                {e.label}
              </option>
            ))}
          </select>
        </div>
        {loading ? (
          <div
            className={`flex flex-1 flex-col items-center justify-center gap-2 text-sm text-white/40`}
          >
            <Je1 className={`h-5 w-5 animate-spin`} />
            {`正在加载歌曲…`}
          </div>
        ) : error ? (
          <div
            className={`flex flex-1 flex-col items-center justify-center gap-3 px-8 text-center`}
          >
            <Se1 className={`h-7 w-7 text-rose-300/70`} />
            <p className={`max-w-md text-sm text-white/60`}>{error}</p>
            {onRetry ? (
              <button
                type={`button`}
                onClick={onRetry}
                className={`flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-1.5 text-xs text-white/85 hover:bg-white/20`}
              >
                <Tt1 className={`h-3.5 w-3.5`} />
                {`重新加载`}
              </button>
            ) : null}
          </div>
        ) : h.length === 0 ? (
          <div
            className={`flex flex-1 items-center justify-center text-sm text-white/35`}
          >
            {d ? `没有匹配的歌曲` : `这个列表还没有歌曲`}
          </div>
        ) : (
          <FtComponent
            className={`min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-6 pb-3`}
            items={h}
            itemHeight={56}
            getKey={(e) => e.id}
            renderItem={(t, n) => (
              <Pt
                track={t}
                index={n}
                active={t.id === currentTrackId}
                playing={playing}
                onPlay={(e) => onPlayTrack(e, h)}
                onMore={(n) => onTrackMore(n, t, h, collection)}
                onContextMenu={(n) => onTrackMore(n, t, h, collection)}
              />
            )}
          />
        )}
      </div>
    </div>
  );
}
const An = /^\[(\d{1,3}):(\d{1,2})(?:[.:](\d{1,3}))?\]/;
const jn = /^\[[a-zA-Z#]+:.*\]$/;
function Mn(e, t, n) {
  let r = (n || ``).padEnd(3, `0`);
  return Number(e) * 60 + Number(t) + Number(r) / 1000;
}
function Nn(e) {
  if (!e || typeof e !== `string`) {
    return null;
  }
  let t = [];
  let n = [];
  let set = new Set();
  for (let i of e.split(/\r?\n/)) {
    let e = i.trim();
    if (!e || jn.test(e)) {
      continue;
    }
    let a = e;
    let o = false;
    while (true) {
      let e = An.exec(a);
      if (!e) {
        break;
      }
      o = true;
      a = a.slice(e[0].length);
      let time = Mn(e[1], e[2], e[3]);
      let i = a.trim();
      let s = `${time.toFixed(2)}|${i}`;
      if (!set.has(s)) {
        set.add(s);
        t.push({
          time,
          text: i,
        });
      }
    }
    if (!o) {
      let t = e.trim();
      if (t) {
        n.push(t);
      }
    }
  }
  let i = t.filter((e) => e.text !== ``).sort((e, t) => e.time - t.time);
  if (i.length > 0) {
    return {
      kind: `synced`,
      lines: i,
    };
  }
  if (n.length > 0) {
    return {
      kind: `plain`,
      lines: n,
    };
  }
  return null;
}
function Pn(e, t, n) {
  if (!e || !n || n <= 0) {
    return -1;
  }
  let r = Math.max(0, Math.min(1, t / n));
  return Math.min(e - 1, Math.floor(r * e));
}
const style = {
  "--lrc-row": `44px`,
  "--lrc-font": `16px`,
};
const In = 8;
let hengCurveY = (progress) => {
  let lo = 0;
  let hi = 1;
  let s = progress;
  for (let i = 0; i < 24; i++) {
    s = (lo + hi) / 2;
    let u = 1 - s;
    let bx = 3 * u * u * s * 0.22 + 3 * u * s * s * 0.36 + s * s * s;
    if (bx < progress) {
      lo = s;
    } else {
      hi = s;
    }
  }
  s = (lo + hi) / 2;
  let u = 1 - s;
  return 3 * u * u * s * 0.61 + 3 * u * s * s + s * s * s;
};
let hengScrollFrames = new WeakMap();
let hengCancelScroll = (el) => {
  if (!el) {
    return;
  }
  let id = hengScrollFrames.get(el);
  if (id !== undefined) {
    cancelAnimationFrame(id);
    hengScrollFrames.delete(el);
  }
};
let hengScrollWithCurve = (oRef_current, target) => {
  hengCancelScroll(oRef_current);
  let from = oRef_current.scrollTop;
  if (
    Math.abs(target - from) < 0.05 ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    oRef_current.scrollTop = target;
    return;
  }
  let start = performance.now();
  let duration = 660;
  let step = (now) => {
    let progress = Math.max(0, Math.min(1, (now - start) / duration));
    oRef_current.scrollTop = from + (target - from) * hengCurveY(progress);
    if (progress < 1) {
      hengScrollFrames.set(oRef_current, requestAnimationFrame(step));
    } else {
      hengScrollFrames.delete(oRef_current);
      oRef_current.scrollTop = target;
    }
  };
  hengScrollFrames.set(oRef_current, requestAnimationFrame(step));
};
let hengCenterRuns = [];
function hengCenterGeometry() {
  let p = document.querySelector(".heng-performer");
  if (!p) {
    return null;
  }
  let column = p.firstElementChild;
  let columnRect = column ? column.getBoundingClientRect() : null;
  let measure = (el) => {
    let range = document.createRange();
    range.selectNodeContents(el);
    let rect = range.getBoundingClientRect();
    return {
      rect,
      x: (rect.left + rect.right) / 2,
    };
  };
  let items = [];
  let h2Element = p.querySelector("h2");
  if (h2Element) {
    let m = measure(h2Element);
    if (m.rect.width > 0) {
      items.push({
        el: h2Element,
        ...m,
      });
    }
  }
  for (let el of p.querySelectorAll(".heng-lyric-shift")) {
    let leaf = el.firstElementChild;
    if (!leaf) {
      continue;
    }
    let m = measure(leaf);
    if (m.rect.width > 0) {
      items.push({
        el,
        leaf,
        ...m,
      });
    }
  }
  for (let leaf of p.querySelectorAll("[data-line]>span.line-clamp-2")) {
    let m = measure(leaf);
    if (m.rect.width > 0) {
      items.push({
        el: leaf,
        leaf,
        ...m,
      });
    }
  }
  return {
    p,
    items,
    column:
      column && columnRect
        ? {
            el: column,
            rect: columnRect,
          }
        : null,
  };
}
function hengAnimateCenter(before) {
  let after = hengCenterGeometry();
  if (
    !after ||
    !before ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }
  let previous = new Map(before.items.map((item) => [item.el, item.x]));
  for (let item of after.items) {
    let oldX = previous.get(item.el);
    if (oldX === undefined) {
      continue;
    }
    let dx = oldX - item.x;
    if (!Number.isFinite(dx) || Math.abs(dx) < 0.05) {
      continue;
    }
    hengCenterRuns.push(
      item.el.animate(
        [
          {
            translate: `${dx}px 0px`,
          },
          {
            translate: "0px 0px",
          },
        ],
        {
          duration: 660,
          easing: "cubic-bezier(.22,.61,.36,1)",
        },
      ),
    );
  }
  let beforeColumn = before.column;
  let afterColumn = after.column;
  if (beforeColumn && afterColumn && beforeColumn.el === afterColumn.el) {
    let dx = beforeColumn.rect.left - afterColumn.rect.left;
    let dy = beforeColumn.rect.top - afterColumn.rect.top;
    if (
      Number.isFinite(dx) &&
      Number.isFinite(dy) &&
      (Math.abs(dx) >= 0.05 || Math.abs(dy) >= 0.05)
    ) {
      hengCenterRuns.push(
        beforeColumn.el.animate(
          [
            {
              translate: `${dx}px ${dy}px`,
            },
            {
              translate: "0px 0px",
            },
          ],
          {
            duration: 660,
            easing: "cubic-bezier(.22,.61,.36,1)",
          },
        ),
      );
    }
  }
}
// ==== [视图 · 正在播放] 全屏播放页：封面手势、normal/cover 模式、歌词与动效。 ====
function LnComponent({
  player,
  hasLocal,
  onPlayAllLocal,
  dynamicCoverUrl = null,
  coverVideoRef = null,
}) {
  let [hengMode, setHengMode] = E.useState(`normal`);
  let hengImmersed = hengMode !== `normal`;
  let hengCoverMode = hengMode === `cover`;
  let [hengGesture, setHengGesture] = E.useState(`idle`);
  let hengGestureRef = E.useRef(`idle`);
  let hengCoverEl = E.useRef(null);
  let hengSpringRaf = E.useRef(0);
  let hengPointer = E.useRef(null);
  let hengKeyHeld = E.useRef(null);
  let hengPressStarted = E.useRef(0);
  let hengSpringTimer = E.useRef(0);
  let hengSwitchTimer = E.useRef(0);
  let hengOutgoingTimer = E.useRef(0);
  let hengPrevCover = E.useRef(null);
  let [hengOutgoing, setHengOutgoing] = E.useState(null);
  let hengCoverIdentity = `${player.currentTrack?.id || `none`}|${player.currentTrack?.coverUrl || ``}`;
  let hengCoverKey = `${hengCoverIdentity}|${dynamicCoverUrl || ``}`;
  E.useLayoutEffect(() => {
    let document_documentElement = document.documentElement;
    let before = hengCenterGeometry();
    for (let run of hengCenterRuns) {
      run.cancel();
    }
    hengCenterRuns.length = 0;
    document_documentElement.classList.toggle("heng-immersion", hengImmersed);
    document_documentElement.classList.toggle("heng-cover-mode", hengCoverMode);
    hengAnimateCenter(before);
  }, [hengImmersed, hengCoverMode]);
  E.useEffect(() => {
    if (hengMode === `normal`) {
      return;
    }
    let r = (r) => {
      if (r.key === `Escape`) {
        setHengMode(`normal`);
      }
    };
    window.addEventListener(`keydown`, r);
    return () => window.removeEventListener(`keydown`, r);
  }, [hengMode]);
  E.useLayoutEffect(() => {
    let hengPrevCover_current = hengPrevCover.current;
    let n = {
      trackId: player.currentTrack?.id ?? null,
      key: hengCoverKey,
      url: player.currentTrack?.coverUrl || null,
      videoUrl: dynamicCoverUrl || null,
      title: player.currentTrack?.title || ``,
    };
    if (hengPrevCover_current && hengPrevCover_current.trackId !== n.trackId) {
      setHengOutgoing(hengPrevCover_current);
      window.clearTimeout(hengOutgoingTimer.current);
      hengOutgoingTimer.current = window.setTimeout(() => {
        hengOutgoingTimer.current = 0;
        setHengOutgoing((n) => {
          if (n && n.trackId === hengPrevCover_current.trackId) {
            return null;
          }
          return n;
        });
      }, 790);
      hengPrevCover.current = n;
      return;
    }
    hengPrevCover.current = n;
  }, [hengCoverKey]);
  E.useEffect(
    () => () => {
      window.clearTimeout(hengSpringTimer.current);
      window.clearTimeout(hengSwitchTimer.current);
      window.clearTimeout(hengOutgoingTimer.current);
      cancelAnimationFrame(hengSpringRaf.current);
      hengCenterRuns.forEach((run) => run.cancel());
      hengCenterRuns = [];
      document.documentElement.classList.remove("heng-immersion");
      document.documentElement.classList.remove("heng-cover-mode");
    },
    [],
  );
  let hengSetGesture = (action) => {
    hengGestureRef.current = action;
    setHengGesture(action);
  };
  let hengStopSpring = () => {
    if (hengSpringRaf.current) {
      cancelAnimationFrame(hengSpringRaf.current);
      hengSpringRaf.current = 0;
    }
    let hengCoverEl_current = hengCoverEl.current;
    if (hengCoverEl_current) {
      hengCoverEl_current.style.transform = "";
    }
  };
  let hengStopTimers = () => {
    hengStopSpring();
    if (hengSpringTimer.current) {
      window.clearTimeout(hengSpringTimer.current);
      hengSpringTimer.current = 0;
    }
    if (hengSwitchTimer.current) {
      window.clearTimeout(hengSwitchTimer.current);
      hengSwitchTimer.current = 0;
    }
  };
  let hengBeginHold = () => {
    hengStopTimers();
    hengPressStarted.current = performance.now();
    hengSetGesture("pressed");
    hengSpringTimer.current = window.setTimeout(() => {
      hengSpringTimer.current = 0;
      if (hengGestureRef.current !== "pressed") {
        return;
      }
      hengPressStarted.current = -1;
      setHengMode((current) => {
        if (current === "cover") {
          return "normal";
        }
        return "cover";
      });
    }, 550);
  };
  let hengRelease = (toggleMode = false) => {
    let longPressed = hengPressStarted.current < 0;
    let heldLong =
      toggleMode &&
      (longPressed || performance.now() - hengPressStarted.current >= 550);
    if (hengSpringTimer.current) {
      window.clearTimeout(hengSpringTimer.current);
      hengSpringTimer.current = 0;
    }
    if (heldLong && !longPressed) {
      hengPressStarted.current = -1;
      setHengMode((current) => {
        if (current === "cover") {
          return "normal";
        }
        return "cover";
      });
    }
    let hengCoverEl_current = hengCoverEl.current;
    let reduced = !!(
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
    let startX = 0;
    if (
      hengCoverEl_current &&
      !reduced &&
      hengGestureRef.current === "pressed"
    ) {
      let computed = getComputedStyle(hengCoverEl_current);
      let matrix =
        computed.transform && computed.transform !== "none"
          ? new DOMMatrixReadOnly(computed.transform)
          : null;
      startX = matrix ? (matrix.a - 1) / 0.07 : NaN;
      if (!Number.isFinite(startX) || startX > -0.01) {
        startX = -1;
      }
      startX = Math.max(-1.02, Math.min(0, startX));
      hengCoverEl_current.style.transform = matrix
        ? computed.transform
        : `translateY(${-6 * startX}px) scale(${1 + 0.07 * startX})`;
    }
    hengSetGesture("releasing");
    cancelAnimationFrame(hengSpringRaf.current);
    hengSpringRaf.current = 0;
    if (reduced || !hengCoverEl_current) {
      hengSetGesture("idle");
    } else {
      const naturalFrequency = 16;
      const dampingRatio = 0.2;
      const angularFrequency =
        naturalFrequency * Math.sqrt(1 - dampingRatio * dampingRatio);
      const damping = dampingRatio * naturalFrequency;
      const sineCoefficient = (damping * startX) / angularFrequency;
      const timeSoften = 0.25;
      let startedAt = null;
      const stepSpring = (now) => {
        if (hengGestureRef.current !== "releasing") {
          hengSpringRaf.current = 0;
          return;
        }
        if (startedAt === null) {
          startedAt = now;
        }
        let elapsed = Math.max(0, (now - startedAt) / 1000);
        let phaseClock = elapsed / (1 + timeSoften * elapsed);
        let envelope = Math.abs(startX) * Math.exp(-damping * phaseClock);
        if (elapsed >= 2.3 || (elapsed > 0.1 && envelope < 0.012)) {
          hengSpringRaf.current = 0;
          hengCoverEl_current.style.transform = "";
          hengSetGesture("idle");
          return;
        }
        let springX =
          Math.exp(-damping * phaseClock) *
          (startX * Math.cos(angularFrequency * phaseClock) +
            sineCoefficient * Math.sin(angularFrequency * phaseClock));
        hengCoverEl_current.style.transform = `translateY(${(-6 * springX).toFixed(3)}px) scale(${(1 + 0.07 * springX).toFixed(5)})`;
        hengSpringRaf.current = requestAnimationFrame(stepSpring);
      };
      hengSpringRaf.current = requestAnimationFrame(stepSpring);
    }
    if (toggleMode && !heldLong) {
      hengSwitchTimer.current = window.setTimeout(() => {
        hengSwitchTimer.current = 0;
        if (hengGestureRef.current !== "pressed") {
          setHengMode((current) => {
            if (current === "pure") {
              return "normal";
            }
            return "pure";
          });
        }
      }, 300);
    }
  };
  E.useEffect(() => {
    if (hengGesture !== `pressed`) {
      return;
    }
    let finishPointer = (pointerId, allowToggle) => {
      if (hengPointer.current === null || pointerId !== hengPointer.current) {
        return;
      }
      hengPointer.current = null;
      try {
        hengCoverEl.current?.releasePointerCapture(pointerId);
      } catch {}
      hengRelease(allowToggle);
    };
    let r = () => {
      if (hengPointer.current === null && hengKeyHeld.current === null) {
        return;
      }
      hengPointer.current = null;
      hengKeyHeld.current = null;
      hengRelease(false);
    };
    let pointerUp = (t) => finishPointer(t.pointerId, true);
    let pointerCancel = (t) => finishPointer(t.pointerId, false);
    let keyUp = (t) => {
      if (hengKeyHeld.current === null || t.key !== hengKeyHeld.current) {
        return;
      }
      hengKeyHeld.current = null;
      hengRelease(true);
    };
    window.addEventListener(`blur`, r);
    window.addEventListener(`pointerup`, pointerUp);
    window.addEventListener(`pointercancel`, pointerCancel);
    window.addEventListener(`keyup`, keyUp);
    return () => {
      window.removeEventListener(`blur`, r);
      window.removeEventListener(`pointerup`, pointerUp);
      window.removeEventListener(`pointercancel`, pointerCancel);
      window.removeEventListener(`keyup`, keyUp);
    };
  }, [hengGesture]);
  let player_currentTrack = player.currentTrack;
  let oRef = E.useRef(null);
  let sRef = E.useRef(-1);
  let cRef = E.useRef(0);
  let lRef = E.useRef(-1);
  let player_lyrics = player.lyrics;
  let d =
    player_lyrics && player_lyrics.kind === `synced`
      ? player_lyrics.lines
      : null;
  let f =
    player_lyrics && player_lyrics.kind === `plain`
      ? player_lyrics.lines
      : null;
  let p = E.useMemo(() => {
    if (!d || d.length === 0) {
      return -1;
    }
    let t = -1;
    let n = player.currentTime || 0;
    for (let e = 0; e < d.length && d[e].time <= n; e += 1) {
      t = e;
    }
    return t;
  }, [d, player.currentTime]);
  let m = E.useMemo(() => {
    if (!f || f.length === 0) {
      return -1;
    }
    return Pn(
      f.length,
      player.currentTime || 0,
      player.duration || player_currentTrack?.duration || 0,
    );
  }, [f, player.currentTime, player.duration, player_currentTrack]);
  let h = (oRef_current, t, n, r) => {
    if (!oRef_current || t < 0 || n <= 0) {
      return;
    }
    let i = Array.from(oRef_current.querySelectorAll("[data-line]"));
    if (!i.length) {
      return;
    }
    let pure = document.documentElement.classList.contains("heng-immersion");
    let top;
    if (pure) {
      let active = i[Math.min(t, i.length - 1)];
      let room = Math.max(
        0,
        oRef_current.scrollHeight - oRef_current.clientHeight,
      );
      top = Math.max(
        0,
        Math.min(active.offsetTop + active.offsetHeight / 2 - 180, room),
      );
    } else {
      let a = i[0].offsetHeight || oRef_current.clientHeight / In;
      let o = Math.max(0, n - In);
      top = Math.min(Math.max(0, t - 4), o) * a;
    }
    if (r) {
      hengScrollWithCurve(oRef_current, top);
      return;
    }
    hengCancelScroll(oRef_current);
    try {
      oRef_current.scrollTo({
        top,
        behavior: "auto",
      });
    } catch {
      oRef_current.scrollTop = top;
    }
  };
  E.useEffect(() => {
    let oRef_current = oRef.current;
    if (!oRef_current) {
      return;
    }
    let count = d && d.length ? d.length : f && f.length ? f.length : 0;
    let t = p >= 0 ? p : m;
    if (t < 0 || !count) {
      return;
    }
    let id = window.requestAnimationFrame(() => h(oRef_current, t, count, 2));
    return () => window.cancelAnimationFrame(id);
  }, [hengImmersed]);
  E.useEffect(() => {
    sRef.current = p;
    let oRef_current = oRef.current;
    if (!(!oRef_current || p < 0 || Date.now() < cRef.current)) {
      h(oRef_current, p, d ? d.length : 0, true);
    }
  }, [p, d]);
  E.useEffect(() => {
    lRef.current = m;
    let oRef_current = oRef.current;
    if (!(!oRef_current || m < 0 || Date.now() < cRef.current)) {
      h(oRef_current, m, f ? f.length : 0, true);
    }
  }, [m, f]);
  E.useEffect(() => {
    let oRef_current = oRef.current;
    hengCancelScroll(oRef_current);
    if (oRef_current) {
      oRef_current.scrollTop = 0;
    }
    sRef.current = -1;
    lRef.current = -1;
  }, [player_currentTrack?.id]);
  let g = () => {
    hengCancelScroll(oRef.current);
    cRef.current = Date.now() + 2500;
  };
  if (!player_currentTrack) {
    let r = !player.queue || player.queue.length === 0;
    return (
      <div
        className={`relative flex min-h-0 flex-1 flex-col items-center justify-center gap-7 px-8`}
      >
        <div className={`relative`}>
          <div
            className={`absolute -inset-10 rounded-full opacity-60 blur-3xl`}
            style={{
              background: `radial-gradient(circle at 30% 30%, rgb(var(--accent)/0.5), transparent 60%), radial-gradient(circle at 70% 70%, rgb(var(--glow)/0.45), transparent 60%)`,
            }}
          />
          <div
            className={`relative flex h-[340px] w-[340px] items-center justify-center rounded-full bg-white/[0.05] shadow-[0_30px_100px_rgba(0,0,0,0.5)] ring-1 ring-white/[0.06]`}
          >
            <div
              className={`flex h-[280px] w-[280px] items-center justify-center rounded-full bg-white/[0.05] ring-1 ring-white/[0.05]`}
            >
              <div
                className={`flex h-[210px] w-[210px] items-center justify-center rounded-full bg-white/[0.06]`}
              >
                <P className={`h-24 w-24 text-white/20`} strokeWidth={1.2} />
              </div>
            </div>
          </div>
        </div>
        <div className={`text-center`}>
          <h2
            className={`text-2xl font-semibold text-white`}
          >{`音乐已就绪`}</h2>
          <p className={`mt-2 text-sm text-white/45`}>
            {r
              ? `点击播放，开始享受你的音乐`
              : `点击下方播放按钮，继续上次的播放队列`}
          </p>
        </div>
        <button
          type={`button`}
          onClick={() => {
            if (r) {
              onPlayAllLocal?.();
            } else {
              player.togglePlay();
            }
          }}
          className={`flex items-center gap-2 rounded-full px-7 py-3 text-sm font-medium text-white shadow-[0_12px_40px_rgb(var(--glow)/0.35)] transition-transform hover:scale-[1.04] active:scale-95`}
          style={{
            background: `linear-gradient(135deg, rgb(var(--accent)), rgb(var(--glow)))`,
          }}
        >
          <Ye className={`h-4 w-4 fill-current`} />
          {r ? `播放全部本地歌曲` : `继续播放`}
        </button>
        {r && !hasLocal ? (
          <p
            className={`text-xs text-white/30`}
          >{`还没有本地音乐，点左侧栏「导入歌曲」添加文件或文件夹`}</p>
        ) : null}
      </div>
    );
  }
  return (
    <div
      className={`@container flex min-h-0 flex-1 items-center justify-center gap-6 px-4 py-4 lg:flex-row lg:gap-10 lg:px-8 2xl:gap-16 2xl:px-14 heng-performer`}
    >
      <div
        className={`flex min-w-0 shrink-0 flex-col items-center justify-center`}
      >
        <div
          className={`relative isolate aspect-square w-[min(58vh,480px,42cqw)] max-w-full`}
        >
          <div
            className={`pointer-events-none absolute -inset-12 -z-10 rounded-[72px] opacity-80 blur-3xl`}
            style={{
              background: `radial-gradient(circle at 28% 28%, rgb(var(--accent)/0.8), transparent 64%), radial-gradient(circle at 72% 72%, rgb(var(--glow)/0.72), transparent 64%)`,
            }}
          />
          <div
            role={`button`}
            tabIndex={0}
            aria-label={
              hengMode === `cover`
                ? `退出封面播放`
                : hengMode === `pure`
                  ? `退出纯净播放，长按进入封面播放`
                  : `短按进入纯净播放，长按进入封面播放`
            }
            ref={hengCoverEl}
            aria-pressed={hengImmersed}
            onPointerDown={(t) => {
              if (
                (t.pointerType === `mouse` && t.button !== 0) ||
                hengPointer.current !== null ||
                hengKeyHeld.current !== null
              ) {
                return;
              }
              t.preventDefault();
              hengPointer.current = t.pointerId;
              try {
                t.currentTarget.setPointerCapture(t.pointerId);
              } catch {}
              hengBeginHold();
            }}
            onPointerUp={(t) => {
              if (hengPointer.current !== t.pointerId) {
                return;
              }
              hengPointer.current = null;
              try {
                t.currentTarget.releasePointerCapture(t.pointerId);
              } catch {}
              t.preventDefault();
              hengRelease(true);
            }}
            onPointerCancel={(t) => {
              if (hengPointer.current !== t.pointerId) {
                return;
              }
              hengPointer.current = null;
              t.preventDefault();
              hengRelease(false);
            }}
            onKeyDown={(t) => {
              if ((t.key === `Enter` || t.key === ` `) && !t.repeat) {
                t.preventDefault();
                if (
                  hengPointer.current === null &&
                  hengKeyHeld.current === null
                ) {
                  hengKeyHeld.current = t.key;
                  hengBeginHold();
                }
              }
            }}
            onKeyUp={(t) => {
              if (
                (t.key === `Enter` || t.key === ` `) &&
                hengKeyHeld.current === t.key
              ) {
                t.preventDefault();
                hengKeyHeld.current = null;
                hengRelease(true);
              }
            }}
            onClick={(t) => {
              if (
                t.detail === 0 &&
                hengPointer.current === null &&
                hengKeyHeld.current === null &&
                hengGestureRef.current === `idle`
              ) {
                hengBeginHold();
                hengRelease(true);
              }
            }}
            className={`heng-cover group/cover relative z-10 block h-full w-full cursor-pointer overflow-hidden rounded-[26px] bg-transparent shadow-[0_40px_110px_rgba(0,0,0,0.7)] ring-1 ring-white/15 outline-none focus-visible:ring-2 focus-visible:ring-white/80 ${hengGesture === `pressed` ? `heng-pressed` : hengGesture === `releasing` ? `heng-releasing` : ``}`}
          >
            {hengOutgoing ? (
              <span
                key={`out-${hengOutgoing.key}`}
                className={`pointer-events-none absolute inset-0 z-0 block overflow-hidden rounded-[26px]`}
                aria-hidden
              >
                <AtComponent
                  url={hengOutgoing.url}
                  videoUrl={hengOutgoing.videoUrl}
                  title={hengOutgoing.title}
                  className={`h-full w-full heng-cover-leave`}
                  rounded={`rounded-[26px]`}
                  iconClass={`h-20 w-20`}
                />
              </span>
            ) : null}
            <AtComponent
              key={hengCoverIdentity}
              url={player_currentTrack.coverUrl}
              videoUrl={dynamicCoverUrl}
              videoRef={coverVideoRef}
              title={player_currentTrack.title}
              className={`relative z-[1] h-full w-full heng-cover-enter`}
              rounded={`rounded-[26px]`}
              iconClass={`h-20 w-20`}
            />
          </div>
          {player.loading ? (
            <div
              className={`heng-loading absolute inset-x-0 bottom-0 z-20 flex items-center justify-center rounded-b-[26px] bg-black/55 py-2 text-xs text-white/80 backdrop-blur-sm`}
            >
              <Pe1 className={`mr-1.5 h-3.5 w-3.5 animate-spin`} />
              {`正在加载音频…`}
            </div>
          ) : null}
        </div>
        <div
          className={`heng-source relative z-20 mt-5 flex items-center justify-center`}
        >
          <span
            className={`flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-0.5 text-[11px] text-white/45`}
          >
            {[`netease`, `qq`, `qishui`].includes(
              player_currentTrack.source,
            ) ? (
              <Pe1 className={`h-3 w-3`} />
            ) : null}
            {{
              netease: `网易云音乐`,
              qq: `QQ音乐`,
              qishui: `汽水音乐`,
            }[player_currentTrack.source] || `本地音乐`}
          </span>
        </div>
      </div>
      <div
        className={`relative flex min-h-0 w-[min(460px,40cqw)] shrink-0 flex-col px-4 pb-5 pt-5`}
        style={style}
      >
        <div className={`heng-head mb-4 px-2`}>
          <h2
            className={`truncate text-[24px] font-bold tracking-tight text-white`}
            title={player_currentTrack.title}
          >
            {player_currentTrack.title || `未知歌曲`}
          </h2>
          <p
            className={`heng-artist mt-1.5 truncate text-[14px] text-white/55`}
            title={player_currentTrack.artist || `未知歌手`}
          >
            {player_currentTrack.artist || `未知歌手`}
          </p>
        </div>
        {player_lyrics ? (
          d ? (
            <div
              ref={oRef}
              onWheel={g}
              onTouchMove={g}
              className={`heng-lyrics lyrics-mask no-scrollbar relative overflow-y-auto px-1`}
              style={{
                height: `calc(var(--lrc-row) * 8)`,
              }}
            >
              {d.map((t, n) => {
                let r = n === p;
                return (
                  <button
                    key={`${t.time}-${n}`}
                    type={`button`}
                    data-line={n}
                    onClick={() => player.seek(t.time)}
                    className={`flex w-full items-center overflow-hidden rounded-2xl bg-transparent px-3 text-left transition-colors duration-300`}
                    style={{
                      height: `var(--lrc-row)`,
                    }}
                    title={`点击跳到这句`}
                  >
                    <span
                      className={`flex min-w-0 flex-1 flex-col justify-center`}
                    >
                      <span key={`m`} className={`heng-lyric-shift`}>
                        <span
                          className={`transition-all duration-300 ${t.tr ? `block truncate` : `line-clamp-2`} ${r ? `translate-x-1 font-semibold text-white` : `font-normal text-white/40`}`}
                          style={{
                            fontSize: `var(--lrc-font)`,
                            lineHeight: 1.16,
                          }}
                        >
                          {t.text || `♪`}
                        </span>
                      </span>
                      {t.tr ? (
                        <span key={`tr`} className={`heng-lyric-shift`}>
                          <span
                            className={`mt-0.5 block truncate text-[12px] leading-[16px] text-white/35`}
                          >
                            {t.tr}
                          </span>
                        </span>
                      ) : null}
                    </span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div
              ref={oRef}
              onWheel={g}
              onTouchMove={g}
              className={`heng-lyrics lyrics-mask no-scrollbar relative overflow-y-auto px-1`}
              style={{
                height: `calc(var(--lrc-row) * 8)`,
              }}
            >
              {f.map((e, t) => (
                <p
                  key={t}
                  data-line={t}
                  className={`flex w-full items-center rounded-2xl bg-transparent px-3 transition-all duration-500 ${t === m ? `translate-x-1 font-semibold text-white` : `font-normal text-white/40`}`}
                  style={{
                    height: `var(--lrc-row)`,
                    fontSize: `var(--lrc-font)`,
                    lineHeight: 1.16,
                  }}
                >
                  <span className={`heng-lyric-shift`}>
                    <span className={`line-clamp-2 w-full`}>{e || ` `}</span>
                  </span>
                </p>
              ))}
            </div>
          )
        ) : (
          <div
            className={`flex h-[calc(var(--lrc-row)*8)] flex-col items-center justify-center gap-2 text-center`}
          >
            <P className={`h-8 w-8 text-white/15`} />
            <p className={`text-sm text-white/40`}>{`暂无歌词`}</p>
            <p
              className={`text-xs text-white/25`}
            >{`纯音乐，或这首歌没有提供歌词`}</p>
          </div>
        )}
      </div>
    </div>
  );
}
// ==== [基础组件 · 滑块] 进度 / 音量共用的可拖动滑块，支持键盘。 ====
function RnComponent({
  value = 0,
  max = 1,
  min = 0,
  step = 0.01,
  onChange,
  onCommit,
  disabled = false,
  className = ``,
  trackClassName = ``,
  ariaLabel = `滑块`,
}) {
  let uRef = E.useRef(null);
  let [d, setD] = E.useState(false);
  let p = Number.isFinite(max) && max > min ? max : min + 1;
  let m = Math.min(1, Math.max(0, (Number.isFinite(value) ? value : 0) / p));
  let h = E.useCallback(
    (e) => {
      let uRef_current = uRef.current;
      if (!uRef_current) {
        return 0;
      }
      let i = uRef_current.getBoundingClientRect();
      let a = Math.min(1, Math.max(0, (e - i.left) / Math.max(1, i.width))) * p;
      let o = step > 0 ? Math.round(a / step) * step : a;
      return Math.min(p, Math.max(min, o));
    },
    [p, step, min],
  );
  let onPointerDown = (e) => {
    if (disabled || (e.button !== undefined && e.button !== 0)) {
      return;
    }
    e.preventDefault();
    let uRef_current = uRef.current;
    if (!uRef_current) {
      return;
    }
    try {
      uRef_current.setPointerCapture(e.pointerId);
    } catch {}
    setD(true);
    let n = h(e.clientX);
    if (onChange) {
      onChange(n);
    }
  };
  let onPointerMove = (e) => {
    if (!d || disabled) {
      return;
    }
    let t = h(e.clientX);
    if (onChange) {
      onChange(t);
    }
  };
  let v = (e) => {
    if (!d) {
      return;
    }
    setD(false);
    try {
      uRef.current?.releasePointerCapture(e.pointerId);
    } catch {}
    let t = h(e.clientX);
    if (onCommit) {
      onCommit(t);
    }
  };
  return (
    <div
      ref={uRef}
      role={`slider`}
      tabIndex={disabled ? -1 : 0}
      aria-label={ariaLabel}
      aria-valuemin={min}
      aria-valuemax={p}
      aria-valuenow={Number.isFinite(value) ? value : 0}
      aria-disabled={disabled}
      className={`group relative flex h-5 w-full flex-none items-center ${disabled ? `cursor-default opacity-50` : `cursor-pointer`} outline-none ${className}`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={v}
      onPointerCancel={v}
      onKeyDown={(t) => {
        if (disabled) {
          return;
        }
        let s = step > 0 ? Math.max(step * 10, 0.0001) : p * 0.05;
        let c = 0;
        if (t.key === `ArrowRight` || t.key === `ArrowUp`) {
          c = step > 0 ? step : s;
        }
        if (t.key === `ArrowLeft` || t.key === `ArrowDown`) {
          c = -(step > 0 ? step : s);
        }
        if (t.key === `PageUp`) {
          c = p * 0.1;
        }
        if (t.key === `PageDown`) {
          c = -p * 0.1;
        }
        if (t.key === `Home`) {
          c = -p;
        }
        if (t.key === `End`) {
          c = p;
        }
        if (!c) {
          return;
        }
        t.preventDefault();
        let l = Math.min(
          p,
          Math.max(min, (Number.isFinite(value) ? value : 0) + c),
        );
        if (onChange) {
          onChange(l);
        }
        if (onCommit) {
          onCommit(l);
        }
      }}
    >
      <div
        className={`relative h-1 w-full overflow-visible rounded-full bg-white/[0.12] ${trackClassName}`}
      >
        <div
          className={`absolute inset-y-0 left-0 rounded-full transition-[width] duration-75`}
          style={{
            width: `${m * 100}%`,
            background: `linear-gradient(90deg, rgb(var(--accent) / 0.75), rgb(var(--glow) / 0.95), rgb(var(--accent-2) / 0.9))`,
          }}
        />
        <div
          className={`absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_2px_10px_rgba(0,0,0,0.6)] transition-opacity duration-150 ${d ? `opacity-100 scale-110` : `opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100`}`}
          style={{
            left: `${m * 100}%`,
          }}
        />
      </div>
    </div>
  );
}
const zn = [`netease`, `qq`, `qishui`];
const Bn = {
  netease: `网易云音乐`,
  qq: `QQ音乐`,
  qishui: `汽水音乐`,
};
const Vn = [
  {
    value: `standard`,
    label: `标准`,
    detail: `128 kbps`,
    tier: `free`,
  },
  {
    value: `higher`,
    label: `较高`,
    detail: `192 kbps`,
    tier: `free`,
  },
  {
    value: `exhigh`,
    label: `极高`,
    detail: `320 kbps`,
    tier: `free`,
  },
  {
    value: `lossless`,
    label: `无损`,
    detail: `FLAC`,
    tier: `free`,
  },
  {
    value: `hires`,
    label: `Hi-Res`,
    detail: `高解析度 · 黑胶 VIP`,
    tier: `vip`,
  },
  {
    value: `jyeffect`,
    label: `高清臻音`,
    detail: `空间音频 · SVIP`,
    tier: `svip`,
  },
  {
    value: `sky`,
    label: `沉浸环绕声`,
    detail: `多声道环绕 · SVIP`,
    tier: `svip`,
  },
  {
    value: `jymaster`,
    label: `臻品母带`,
    detail: `超清母带 · SVIP`,
    tier: `svip`,
  },
];
const qq = [
  {
    value: `128`,
    label: `标准`,
    detail: `MP3 · 128 kbps`,
    tier: `free`,
  },
  {
    value: `320`,
    label: `HQ 高品质`,
    detail: `MP3 · 320 kbps`,
    tier: `free`,
  },
  {
    value: `flac`,
    label: `SQ 无损`,
    detail: `FLAC 无损`,
    tier: `free`,
  },
  {
    value: `ape`,
    label: `APE 无损`,
    detail: `APE 无损`,
    tier: `free`,
  },
  {
    value: `ogg_640`,
    label: `OGG 高码率`,
    detail: `OGG Vorbis`,
    tier: `svip`,
  },
  {
    value: `atmos_2`,
    label: `臻品音质`,
    detail: `FLAC · 立体声`,
    tier: `svip`,
  },
  {
    value: `atmos_51`,
    label: `臻品全景声 5.1`,
    detail: `FLAC · 5.1 声道`,
    tier: `svip`,
  },
  {
    value: `atmos_71`,
    label: `臻品全景声 7.1`,
    detail: `OGG Vorbis`,
    tier: `svip`,
  },
  {
    value: `master`,
    label: `臻品母带`,
    detail: `母带级 FLAC · SVIP`,
    tier: `svip`,
  },
];
const qishui = [
  {
    value: `medium`,
    label: `标准`,
    detail: `AAC · 约 64 kbps`,
    tier: `free`,
  },
  {
    value: `higher`,
    label: `高品`,
    detail: `AAC · 约 128 kbps`,
    tier: `free`,
  },
  {
    value: `highest`,
    label: `极高`,
    detail: `AAC · 约 256 kbps`,
    tier: `free`,
  },
  {
    value: `lossless`,
    label: `无损`,
    detail: `FLAC · 约 1.6 Mbps`,
    tier: `vip`,
  },
  {
    value: `hi_res`,
    label: `Hi-Res`,
    detail: `AAC · 约 320 kbps`,
    tier: `vip`,
  },
  {
    value: `spatial`,
    label: `空间音频`,
    detail: `AAC · 约 320 kbps`,
    tier: `vip`,
  },
];
const Wn = {
  netease: Vn,
  qq,
  qishui,
};
const Gn = {
  netease: `exhigh`,
  qq: `320`,
  qishui: `highest`,
};
const Kn = `qualityBySource`;
function qn(e) {
  if (e && e.isSvip) {
    return Vn;
  }
  if (e && e.isVip) {
    return Vn.filter((e) => e.tier !== `svip`);
  }
  return Vn.filter((e) => e.tier === `free`);
}
function Jn(e, t) {
  if (e === `netease`) {
    return qn(t);
  }
  let n = Wn[e] || [];
  let r = Boolean(t && (t.isSvip || t.membershipTier === `svip`));
  let i = Boolean(t && (t.isVip || t.membershipTier === `vip` || r));
  if (r) {
    return n;
  }
  if (i) {
    return n.filter((e) => e.tier !== `svip`);
  }
  return n.filter((e) => e.tier === `free`);
}
function Yn(e, t) {
  return (Wn[e] || []).some((e) => e.value === t);
}
function Xn() {
  let e = Lt(Kn, {});
  let t = Lt(`neteaseQuality`, null);
  let n = e && typeof e === `object` ? e : {};
  return {
    netease: Yn(`netease`, n.netease)
      ? n.netease
      : Yn(`netease`, t)
        ? t
        : Gn.netease,
    qq: Yn(`qq`, n.qq) ? n.qq : Gn.qq,
    qishui: Yn(`qishui`, n.qishui) ? n.qishui : Gn.qishui,
  };
}
function Zn(e, vip) {
  let n = e && typeof e === `object` ? e : {};
  let r = Jn(`netease`, vip);
  let i = Yn(`netease`, n.netease) ? n.netease : Gn.netease;
  if (!r.some((e) => e.value === i)) {
    i =
      r.find((e) => e.value === `lossless`)?.value ||
      r[r.length - 1]?.value ||
      Gn.netease;
  }
  return {
    netease: i,
    qq: Yn(`qq`, n.qq) ? n.qq : Gn.qq,
    qishui: Yn(`qishui`, n.qishui) ? n.qishui : Gn.qishui,
  };
}
function Qn(e) {
  if (e && typeof e === `object`) {
    Rt(Kn, e);
    if (Yn(`netease`, e.netease)) {
      Rt(`neteaseQuality`, e.netease);
    }
  }
}
const $n = Object.fromEntries(qq.map((e) => [e.value, e]));
const er = {
  medium: qishui[0],
  higher: qishui[1],
  highest: qishui[2],
  standard: qishui[0],
  high: {
    value: `high`,
    label: `高品`,
    detail: `AAC · 高品档`,
  },
  lossless: {
    value: `lossless`,
    label: `无损`,
    detail: `FLAC · 约 1.6 Mbps`,
  },
  hires: {
    value: `hires`,
    label: `Hi-Res`,
    detail: `Hi-Res 无损`,
  },
  hi_res: {
    value: `hi_res`,
    label: `Hi-Res`,
    detail: `AAC · 约 320 kbps`,
  },
  spatial: {
    value: `spatial`,
    label: `空间音频`,
    detail: `AAC · 约 320 kbps`,
  },
};
function tr(qualitySource, t) {
  if (!t) {
    return null;
  }
  if (qualitySource === `netease`) {
    let e = Vn.find((e) => e.value === t);
    if (e) {
      return {
        label: e.label,
        detail: e.detail,
      };
    }
    return null;
  }
  if (qualitySource === `qq`) {
    return $n[String(t)] || null;
  }
  return (qualitySource === `qishui` && er[t]) || null;
}
const nr = {
  order: {
    label: `顺序播放`,
    Icon: ke,
  },
  random: {
    label: `随机播放`,
    Icon: st,
  },
  one: {
    label: `单曲循环`,
    Icon: rt,
  },
};
// ==== [底部播放栏] 播放与切歌、进度、音量、音质菜单、队列 / 播放列表开关。 ====
function Rr1Component({
  player,
  queueOpen,
  onToggleQueue,
  playlistOpen: HengPlaylistOpen = false,
  onTogglePlaylist: HengTogglePlaylist = () => {},
  onShowNowPlaying,
  nowPlayingVisible,
  qualitySource = `netease`,
  quality = `exhigh`,
  qualityOptions,
  onQualityChange,
}) {
  let [l, setL] = E.useState(null);
  let [d, setD] = E.useState(false);
  let pRef = E.useRef(null);
  let player_currentTrack = player.currentTrack;
  let h =
    Array.isArray(qualityOptions) && qualityOptions.length > 0
      ? qualityOptions
      : Jn(qualitySource, {
          isVip: true,
          isSvip: true,
        });
  let g = h.length > 0 && typeof onQualityChange === `function`;
  let _ = Bn[qualitySource] || `当前平台`;
  let v =
    player.streamQuality &&
    player.streamQuality.trackId ===
      (player_currentTrack && player_currentTrack.id) &&
    player.streamQuality.source === qualitySource
      ? tr(qualitySource, player.streamQuality.value)
      : null;
  let y = h.find((e) => e.value === quality);
  let b = (v && v.label) || (y && y.label) || quality;
  let max = Math.max(
    0,
    player.duration ||
      (player_currentTrack && player_currentTrack.duration) ||
      0,
  );
  let value =
    l === null
      ? Math.min(player.currentTime || 0, max || player.currentTime || 0)
      : l;
  let ee =
    player.muted || player.volume === 0 ? Ct : player.volume < 0.5 ? yt : xt;
  let C = nr[player.playMode] || nr.order;
  let C_Icon = C.Icon;
  E.useEffect(() => {
    if (!g) {
      setD(false);
    }
  }, [g]);
  E.useEffect(() => {
    if (!d) {
      return;
    }
    let e = (e) => {
      if (pRef.current && !pRef.current.contains(e.target)) {
        setD(false);
      }
    };
    let t = (e) => {
      if (e.key === `Escape`) {
        setD(false);
      }
    };
    document.addEventListener(`pointerdown`, e);
    document.addEventListener(`keydown`, t);
    return () => {
      document.removeEventListener(`pointerdown`, e);
      document.removeEventListener(`keydown`, t);
    };
  }, [d]);
  return (
    <div
      className={`glass-bar relative z-20 shrink-0 border-t border-white/[0.13] px-5 pb-3 pt-1.5`}
    >
      <div className={`flex items-center gap-3`}>
        <span
          className={`w-11 shrink-0 text-right text-[11px] tabular-nums text-white/40`}
        >
          {jt(l === null ? player.currentTime : l)}
        </span>
        <RnComponent
          value={value}
          max={max}
          step={1}
          disabled={!player_currentTrack || max <= 0}
          ariaLabel={`播放进度`}
          className={`min-w-0 flex-1`}
          onChange={(e) => setL(e)}
          onCommit={(t) => {
            player.seek(t);
            setL(null);
          }}
        />
        <span
          className={`w-11 shrink-0 text-[11px] tabular-nums text-white/40`}
        >
          {jt(max)}
        </span>
      </div>
      <div className={`mt-1 flex items-center gap-3`}>
        <div className={`flex min-w-0 flex-1 items-center gap-3`}>
          <button
            type={`button`}
            onClick={onShowNowPlaying}
            title={nowPlayingVisible ? `正在播放` : `回到正在播放`}
            className={`group relative shrink-0 rounded-xl transition-transform hover:scale-105 ${nowPlayingVisible ? `` : `ring-2 ring-[rgb(var(--accent)/0.55)]`}`}
          >
            <AtComponent
              url={player_currentTrack?.coverUrl}
              title={player_currentTrack?.title || `未在播放`}
              className={`h-12 w-12 shadow-lg`}
              rounded={`rounded-xl`}
              iconClass={`h-5 w-5`}
              imgClassName={`animate-cover-in`}
            />
          </button>
          <div className={`min-w-0 flex-1`}>
            <button
              type={`button`}
              onClick={onShowNowPlaying}
              className={`block max-w-full truncate text-left text-[13.5px] font-semibold text-white/90 transition-colors hover:text-white`}
              title={player_currentTrack?.title || ``}
            >
              {player_currentTrack?.title || `未在播放`}
            </button>
            <p className={`mt-0.5 truncate text-xs text-white/40`}>
              {player_currentTrack
                ? `${player_currentTrack.artist || `未知歌手`}${player_currentTrack.album ? ` · ${player_currentTrack.album}` : ``}`
                : `选择一首歌开始播放`}
            </p>
          </div>
        </div>
        <div className={`flex shrink-0 items-center justify-center gap-1.5`}>
          <button
            type={`button`}
            aria-label={`播放模式：${C.label}`}
            title={`${C.label}（点击切换）`}
            onClick={player.cyclePlayMode}
            className={((e) =>
              `relative flex h-9 w-9 items-center justify-center rounded-full transition-all duration-200 ${e ? `text-[rgb(var(--accent))] bg-[rgb(var(--accent)/0.14)]` : `text-white/55 hover:bg-white/10 hover:text-white`}`)(
              player.playMode !== `order`,
            )}
          >
            {<C_Icon className={`h-[17px] w-[17px]`} />}
          </button>
          <button
            type={`button`}
            aria-label={`上一首`}
            title={`上一首`}
            onClick={() => player.prev()}
            disabled={!player_currentTrack}
            className={`flex h-9 w-9 items-center justify-center rounded-full text-white/75 transition-colors hover:bg-white/10 hover:text-white disabled:opacity-30`}
          >
            <Lt1 className={`h-[19px] w-[19px] fill-current`} />
          </button>
          <button
            type={`button`}
            aria-label={player.playing ? `暂停` : `播放`}
            title={player.playing ? `暂停（空格）` : `播放（空格）`}
            onClick={player.togglePlay}
            className={`mx-1 flex h-11 w-11 items-center justify-center rounded-full text-white shadow-[0_8px_28px_rgb(var(--glow)/0.45)] transition-transform hover:scale-105 active:scale-95`}
            style={{
              background: `linear-gradient(135deg, rgb(var(--accent)), rgb(var(--glow)))`,
            }}
          >
            {player.loading ? (
              <Je1 className={`h-5 w-5 animate-spin`} />
            ) : player.playing ? (
              <Qe1 className={`h-5 w-5 fill-current`} />
            ) : (
              <Ye className={`ml-0.5 h-5 w-5 fill-current`} />
            )}
          </button>
          <button
            type={`button`}
            aria-label={`下一首`}
            title={`下一首`}
            onClick={() => player.next()}
            disabled={!player_currentTrack}
            className={`flex h-9 w-9 items-center justify-center rounded-full text-white/75 transition-colors hover:bg-white/10 hover:text-white disabled:opacity-30`}
          >
            <Dt1 className={`h-[19px] w-[19px] fill-current`} />
          </button>
          <div className={`relative ml-1`} ref={pRef}>
            <button
              type={`button`}
              aria-label={`音质：${_} ${b}`}
              aria-haspopup={`menu`}
              aria-expanded={d}
              title={
                g ? `${_}音质：${b}（点击切换）` : `正在确认当前平台的音质选项`
              }
              onClick={() => g && setD((e) => !e)}
              disabled={!g}
              className={`flex h-9 shrink-0 items-center gap-1 rounded-full border px-3 text-xs font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-35 ${d ? `border-[rgb(var(--accent)/0.5)] bg-[rgb(var(--accent)/0.16)] text-[rgb(var(--accent))]` : `border-white/10 bg-white/[0.05] text-white/65 hover:bg-white/10 hover:text-white`}`}
            >
              <span className={`whitespace-nowrap`}>{b}</span>
              <Ie1
                className={`h-3 w-3 shrink-0 transition-transform duration-200 ${d ? `rotate-180` : ``}`}
              />
            </button>
            {d ? (
              <div
                role={`menu`}
                aria-label={`${_}音质`}
                className={`animate-fade-in absolute bottom-full right-0 z-50 mb-3 w-[268px] overflow-hidden rounded-2xl border border-white/10 bg-[#1c1c23]/95 p-1.5 shadow-[0_24px_70px_rgba(0,0,0,0.6)] backdrop-blur-2xl`}
              >
                <p
                  className={`px-2.5 pb-1.5 pt-1 text-[10px] font-medium uppercase tracking-[0.16em] text-white/30`}
                >
                  {_}
                  {`音质`}
                </p>
                {v ? (
                  <p
                    className={`px-2.5 pb-1.5 text-[11px] leading-4 text-white/55`}
                  >
                    {`当前歌曲实际：`}
                    {v.label}
                    {v.detail ? ` · ${v.detail}` : ``}
                  </p>
                ) : null}
                <div
                  className={`max-h-[min(520px,calc(100vh-190px))] overflow-y-auto`}
                >
                  {h.map((e) => {
                    let t = e.value === quality;
                    return (
                      <button
                        key={e.value}
                        type={`button`}
                        role={`menuitemradio`}
                        aria-checked={t}
                        onClick={() => {
                          if (onQualityChange) {
                            onQualityChange(e.value);
                          }
                          setD(false);
                        }}
                        className={`flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-left transition-colors ${t ? `bg-[rgb(var(--accent)/0.16)] text-white` : `text-white/70 hover:bg-white/[0.07] hover:text-white`}`}
                      >
                        <span className={`min-w-0 flex-1`}>
                          <span className={`flex items-center gap-1.5`}>
                            <span
                              className={`truncate text-[13px] font-medium`}
                            >
                              {e.label}
                            </span>
                            {e.tier === `free` ? null : (
                              <span
                                className={`shrink-0 rounded px-1 text-[9px] font-semibold leading-[14px] ${e.tier === `svip` ? `bg-amber-400/20 text-amber-300` : `bg-rose-400/15 text-rose-300`}`}
                              >
                                {e.tier === `svip` ? `SVIP` : `VIP`}
                              </span>
                            )}
                          </span>
                          {e.detail ? (
                            <span
                              className={`mt-0.5 block truncate text-[11px] text-white/35`}
                            >
                              {e.detail}
                            </span>
                          ) : null}
                        </span>
                        {t ? (
                          <Ne1
                            className={`h-4 w-4 shrink-0 text-[rgb(var(--accent))]`}
                          />
                        ) : null}
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : null}
          </div>
        </div>
        <div className={`flex min-w-0 flex-1 items-center justify-end gap-2`}>
          <button
            type={`button`}
            aria-label={player.muted ? `取消静音` : `静音`}
            title={player.muted ? `取消静音` : `静音`}
            onClick={player.toggleMute}
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white/55 transition-colors hover:bg-white/10 hover:text-white`}
          >
            {R.jsx(ee, {
              className: `h-[18px] w-[18px]`,
            })}
          </button>
          <div className={`hidden w-24 shrink-0 sm:block`}>
            <RnComponent
              value={player.muted ? 0 : player.volume}
              max={1}
              step={0.01}
              ariaLabel={`音量`}
              onChange={(t) => player.setVolume(t)}
            />
          </div>
          <button
            type={`button`}
            aria-label={`添加到歌单`}
            title={`添加到歌单`}
            onClick={HengTogglePlaylist}
            className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors ${HengPlaylistOpen ? `bg-[rgb(var(--accent)/0.16)] text-[rgb(var(--accent))]` : `text-white/55 hover:bg-white/10 hover:text-white`}`}
          >
            <De className={`h-[18px] w-[18px]`} />
          </button>
          <button
            type={`button`}
            aria-label={`播放队列`}
            title={`播放队列`}
            onClick={onToggleQueue}
            className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors ${queueOpen ? `bg-[rgb(var(--accent)/0.16)] text-[rgb(var(--accent))]` : `text-white/55 hover:bg-white/10 hover:text-white`}`}
          >
            <Te className={`h-[18px] w-[18px]`} />
            {player.queue.length > 0 ? (
              <span
                className={`absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[rgb(var(--accent))] px-1 text-[10px] font-semibold text-white`}
              >
                {player.queue.length > 99 ? `99+` : player.queue.length}
              </span>
            ) : null}
          </button>
        </div>
      </div>
    </div>
  );
}
// ==== [弹窗 · 添加到歌单] 把当前歌曲固定加入多源歌单；可新建 / 删除歌单。 ====
function HengAddToPlaylistPanel({
  open,
  onClose,
  playlists = [],
  libraryIndex,
  currentTrack,
  onCreatePlaylist,
  onAddCurrent,
  onDeletePlaylist,
}) {
  let [s, setS] = E.useState(false);
  let [l, setL] = E.useState(``);
  E.useEffect(() => {
    if (!open) {
      setS(false);
      setL(``);
    }
  }, [open]);
  let d = () => {
    onCreatePlaylist(l);
    setS(false);
    setL(``);
  };
  if (open) {
    return (
      <div
        role={`dialog`}
        aria-label={`添加到歌单`}
        className={`animate-rise-in absolute bottom-4 right-4 top-16 z-30 flex w-[320px] flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#111118]/90 shadow-[0_30px_90px_rgba(0,0,0,0.65)] backdrop-blur-2xl`}
      >
        <div className={`flex items-center gap-2 px-4 pb-2 pt-4`}>
          <De className={`h-4 w-4 text-[rgb(var(--accent))]`} />
          <h3 className={`flex-1 text-sm font-semibold text-white`}>
            {`添加到歌单`}
            <span className={`ml-1.5 text-xs font-normal text-white/35`}>
              {playlists.length}
            </span>
          </h3>
          <button
            type={`button`}
            aria-label={`关闭添加到歌单`}
            title={`关闭`}
            onClick={onClose}
            className={`flex h-8 w-8 items-center justify-center rounded-full text-white/45 transition-colors hover:bg-white/10 hover:text-white`}
          >
            <Tt className={`h-4 w-4`} />
          </button>
        </div>
        <div className={`px-4 pb-2`}>
          <div
            className={`rounded-xl border border-white/[0.07] bg-white/[0.04] px-3 py-2`}
          >
            <p
              className={`text-[10px] font-medium text-white/35`}
            >{`固定添加到当前歌曲`}</p>
            <p
              className={`mt-0.5 truncate text-xs font-medium ${currentTrack ? `text-white/80` : `text-white/35`}`}
              title={currentTrack?.title || ``}
            >
              {currentTrack?.title || `还没有正在播放的歌曲`}
            </p>
          </div>
        </div>
        <div className={`px-4 pb-2`}>
          {s ? (
            <div
              className={`flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-3 py-2`}
            >
              <input
                autoFocus
                value={l}
                maxLength={40}
                placeholder={`歌单名称，回车创建`}
                aria-label={`新歌单名称`}
                onChange={(e) => setL(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === `Enter`) {
                    d();
                  }
                  if (e.key === `Escape`) {
                    e.stopPropagation();
                    setS(false);
                    setL(``);
                  }
                }}
                className={`min-w-0 flex-1 bg-transparent text-[13px] text-white outline-none placeholder:text-white/25`}
              />
              <button
                type={`button`}
                onClick={d}
                className={`rounded-full bg-white/15 px-3 py-1 text-xs text-white transition-colors hover:bg-white/25`}
              >{`创建`}</button>
            </div>
          ) : (
            <button
              type={`button`}
              onClick={() => setS(true)}
              className={`flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-white/15 py-2 text-xs text-white/55 transition-colors hover:border-white/30 hover:bg-white/[0.04] hover:text-white`}
            >
              <Ze className={`h-3.5 w-3.5`} />
              {`创建歌单`}
            </button>
          )}
        </div>
        {playlists.length === 0 ? (
          <div
            className={`flex flex-1 flex-col items-center justify-center gap-2 px-6 pb-8 text-center`}
          >
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-white/[0.05] text-white/35`}
            >
              <Te className={`h-5 w-5`} />
            </div>
            <p className={`text-sm text-white/60`}>{`还没有多源歌单`}</p>
            <p className={`text-xs leading-relaxed text-white/35`}>
              {currentTrack
                ? `创建后会直接加入当前歌曲。`
                : `先播放一首歌，再回来把歌曲加入歌单。`}
            </p>
          </div>
        ) : (
          <FtComponent
            className={`min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-2 pb-3`}
            items={playlists}
            itemHeight={60}
            getKey={(e) => e.id}
            renderItem={(e) => {
              let a = Yt(e, libraryIndex);
              let h = a[0] || null;
              let s = Cn(a);
              return (
                <div
                  key={e.id}
                  className={`group relative flex h-full w-full items-center rounded-xl transition-colors hover:bg-white/[0.06]`}
                >
                  <button
                    key={`${e.id}-add`}
                    type={`button`}
                    onClick={() => onAddCurrent(e)}
                    title={
                      currentTrack
                        ? `将「${currentTrack.title}」添加到「${e.name}」`
                        : `先播放一首歌`
                    }
                    style={{
                      paddingRight: 46,
                    }}
                    className={`flex h-full w-full items-center gap-3 rounded-xl px-2.5 text-left`}
                  >
                    <AtComponent
                      url={h?.coverUrl}
                      title={e.name}
                      className={`h-11 w-11 shrink-0`}
                      rounded={`rounded-lg`}
                      iconClass={`h-5 w-5`}
                    />
                    <div className={`min-w-0 flex-1`}>
                      <p
                        className={`truncate text-[13.5px] font-medium text-white/90`}
                      >
                        {e.name}
                      </p>
                      <p
                        className={`mt-0.5 truncate text-xs text-white/40`}
                        title={s}
                      >
                        {e.trackIds.length}
                        {` 首`}
                        {s ? ` · ${s}` : ` · 空歌单`}
                      </p>
                    </div>
                  </button>
                  <button
                    key={`${e.id}-delete`}
                    type={`button`}
                    aria-label={`删除歌单「${e.name}」`}
                    title={`删除歌单`}
                    onClick={(t) => {
                      t.stopPropagation();
                      onDeletePlaylist(e);
                    }}
                    className={`absolute right-2 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-rose-300 opacity-0 transition-all hover:bg-rose-500/10 group-hover:opacity-100`}
                  >
                    <Ht1 className={`h-4 w-4`} />
                  </button>
                </div>
              );
            }}
          />
        )}
      </div>
    );
  }
  return null;
}
// ==== [面板 · 播放队列] 右侧播放队列：点播、移除、清空。 ====
function Ir1Component({
  open,
  onClose,
  queue,
  currentIndex,
  playing,
  onPlayAt,
  onRemove,
  onClear,
}) {
  if (open) {
    return (
      <div
        className={`animate-rise-in absolute bottom-4 right-4 top-16 z-30 flex w-[320px] flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#111118]/90 shadow-[0_30px_90px_rgba(0,0,0,0.65)] backdrop-blur-2xl`}
      >
        <div className={`flex items-center gap-2 px-4 pb-2 pt-4`}>
          <Te className={`h-4 w-4 text-[rgb(var(--accent))]`} />
          <h3 className={`flex-1 text-sm font-semibold text-white`}>
            {`播放队列`}
            <span className={`ml-1.5 text-xs font-normal text-white/35`}>
              {queue.length}
            </span>
          </h3>
          <button
            type={`button`}
            aria-label={`清空播放队列`}
            title={`清空播放队列`}
            disabled={queue.length === 0}
            onClick={onClear}
            className={`flex h-8 w-8 items-center justify-center rounded-full text-white/45 transition-colors hover:bg-white/10 hover:text-white disabled:opacity-25`}
          >
            <Ht1 className={`h-4 w-4`} />
          </button>
          <button
            type={`button`}
            aria-label={`关闭播放队列`}
            title={`关闭`}
            onClick={onClose}
            className={`flex h-8 w-8 items-center justify-center rounded-full text-white/45 transition-colors hover:bg-white/10 hover:text-white`}
          >
            <Tt className={`h-4 w-4`} />
          </button>
        </div>
        {queue.length === 0 ? (
          <div
            className={`flex flex-1 flex-col items-center justify-center gap-2 text-white/35`}
          >
            <Te className={`h-8 w-8 text-white/15`} />
            <p className={`text-sm`}>{`播放队列是空的`}</p>
            <p
              className={`text-xs text-white/25`}
            >{`从列表里点一首歌开始播放`}</p>
          </div>
        ) : (
          <FtComponent
            className={`min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-2 pb-3`}
            items={queue}
            itemHeight={56}
            getKey={(e, t) => `${e.id}::${t}`}
            scrollToIndex={null}
            renderItem={(e, t) => {
              let n = t === currentIndex;
              return (
                <div
                  role={`button`}
                  tabIndex={0}
                  onClick={() => onPlayAt(t)}
                  onKeyDown={(e) => {
                    if (e.key === `Enter`) {
                      onPlayAt(t);
                    }
                  }}
                  className={`group flex h-full w-full cursor-pointer items-center gap-2.5 rounded-xl px-2 text-left transition-colors ${n ? `bg-[rgb(var(--accent)/0.16)]` : `hover:bg-white/[0.06]`}`}
                >
                  <div
                    className={`flex w-5 shrink-0 items-center justify-center text-[11px] tabular-nums text-white/35`}
                  >
                    {n ? (
                      <div className={`eq ${playing ? `eq-playing` : ``}`}>
                        <span />
                        <span />
                        <span />
                      </div>
                    ) : (
                      t + 1
                    )}
                  </div>
                  <AtComponent
                    url={e.coverUrl}
                    title={e.title}
                    className={`h-9 w-9 shrink-0`}
                    rounded={`rounded-lg`}
                    iconClass={`h-4 w-4`}
                  />
                  <div className={`min-w-0 flex-1`}>
                    <p
                      className={`truncate text-[13px] font-medium ${n ? `text-[rgb(var(--accent-2))]` : `text-white/85`}`}
                    >
                      {e.title}
                    </p>
                    <p className={`mt-0.5 truncate text-[11px] text-white/40`}>
                      {e.artist || `未知歌手`}
                      {e.source === `netease`
                        ? ` · 网易云`
                        : e.source === `qq`
                          ? ` · QQ音乐`
                          : e.source === `qishui`
                            ? ` · 汽水音乐`
                            : ``}
                    </p>
                  </div>
                  <button
                    type={`button`}
                    aria-label={`从队列移除`}
                    title={`从队列移除`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onRemove(t);
                    }}
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white/35 opacity-0 transition-all hover:bg-white/15 hover:text-white group-hover:opacity-100`}
                  >
                    <Tt className={`h-3.5 w-3.5`} />
                  </button>
                </div>
              );
            }}
          />
        )}
      </div>
    );
  }
  return null;
}
const ar = (e) => {
  let t = e / 255;
  if (t <= 0.04045) {
    return t / 12.92;
  }
  return ((t + 0.055) / 1.055) ** 2.4;
};
function or(e, t, n) {
  let r = ar(e);
  let i = ar(t);
  let a = ar(n);
  let o = Math.cbrt(0.4122214708 * r + 0.5363325363 * i + 0.0514459929 * a);
  let s = Math.cbrt(0.2119034982 * r + 0.6806995451 * i + 0.1073969566 * a);
  let c = Math.cbrt(0.0883024619 * r + 0.2817188376 * i + 0.6299787005 * a);
  return [
    0.2104542553 * o + 0.793617785 * s - 0.0040720468 * c,
    1.9779984951 * o - 2.428592205 * s + 0.4505937099 * c,
    0.0259040371 * o + 0.7827717662 * s - 0.808675766 * c,
  ];
}
const sr = (lab, t) => {
  let n = lab[0] - t[0];
  let r = lab[1] - t[1];
  let i = lab[2] - t[2];
  return n * n + r * r + i * i;
};
function cr(e) {
  if (!e || !e.length) {
    return [];
  }
  let t = [];
  for (let n = 0; n < e.length; n += 4) {
    if (!(e[n + 3] < 200)) {
      t.push({
        rgb: [e[n], e[n + 1], e[n + 2]],
        lab: or(e[n], e[n + 1], e[n + 2]),
      });
    }
  }
  if (!t.length) {
    return [];
  }
  let n = Math.min(12, t.length);
  let r = 1592596868;
  let i = () => {
    r ^= r << 13;
    r ^= r >>> 17;
    r ^= r << 5;
    return (r >>> 0) / 4294967296;
  };
  let a = [t[Math.floor(i() * t.length)].lab.slice()];
  let o = new Float64Array(t.length);
  for (let e = 0; e < t.length; e += 1) {
    o[e] = sr(t[e].lab, a[0]);
  }
  while (a.length < n) {
    let e = 0;
    for (let n = 0; n < t.length; n += 1) {
      e += o[n];
    }
    let n = Math.floor(i() * e);
    let r = t.length - 1;
    for (let e = 0; e < t.length; e += 1) {
      n -= o[e];
      if (n <= 0) {
        r = e;
        break;
      }
    }
    let s = t[r].lab.slice();
    a.push(s);
    for (let e = 0; e < t.length; e += 1) {
      let n = sr(t[e].lab, s);
      if (n < o[e]) {
        o[e] = n;
      }
    }
  }
  let s = new Int16Array(t.length);
  for (let e = 0; e < 18; e += 1) {
    let e = a.map(() => [0, 0, 0, 0]);
    for (let n = 0; n < t.length; n += 1) {
      let r = 0;
      let i = Infinity;
      for (let e = 0; e < a.length; e += 1) {
        let o = sr(t[n].lab, a[e]);
        if (o < i) {
          i = o;
          r = e;
        }
      }
      s[n] = r;
      let o = e[r];
      o[0] += t[n].lab[0];
      o[1] += t[n].lab[1];
      o[2] += t[n].lab[2];
      o[3] += 1;
    }
    for (let t = 0; t < a.length; t += 1) {
      if (e[t][3]) {
        a[t] = [e[t][0] / e[t][3], e[t][1] / e[t][3], e[t][2] / e[t][3]];
      }
    }
  }
  let c = a.map((e, t) => ({
    lab: e.slice(),
    count: 0,
    sum: [0, 0, 0],
    rgb: [0, 0, 0],
    maxScore: 0,
  }));
  let l = (rgb) => {
    let t = Math.max(...rgb);
    let n = Math.min(...rgb);
    if (t) {
      return ((t - n) * t) / 65025;
    }
    return 0;
  };
  for (let e = 0; e < t.length; e += 1) {
    let n = c[s[e]];
    n.count += 1;
    for (let r = 0; r < 3; r += 1) {
      n.sum[r] += t[e].rgb[r];
    }
    n.maxScore = Math.max(n.maxScore, l(t[e].rgb));
  }
  let u = c.map(() => [0, 0, 0, 0]);
  for (let e = 0; e < t.length; e += 1) {
    let n = s[e];
    let r = c[n];
    if (r.maxScore > 0.22 && l(t[e].rgb) >= r.maxScore * 0.72) {
      let r = u[n];
      r[0] += t[e].rgb[0];
      r[1] += t[e].rgb[1];
      r[2] += t[e].rgb[2];
      r[3] += 1;
    }
  }
  for (let e = 0; e < c.length; e += 1) {
    let t = c[e];
    let n = u[e];
    t.rgb =
      t.maxScore > 0.22 && n[3]
        ? [n[0] / n[3], n[1] / n[3], n[2] / n[3]]
        : t.sum.map((e) => e / t.count);
  }
  let d = c.filter((e) => e.count > 0 && Math.max(...e.rgb) <= 56);
  if (d.length > 1) {
    let count = d.reduce((acc, item) => acc + item.count, 0);
    let rgb = [0, 1, 2].map(
      (t) => d.reduce((acc, item) => acc + item.rgb[t] * item.count, 0) / count,
    );
    let lab = or(...rgb);
    c = c
      .filter((e) => e.count > 0 && !d.includes(e))
      .concat([
        {
          count,
          rgb,
          lab,
        },
      ]);
    for (let e of c) {
      e.sum = e.rgb.map((t) => t * e.count);
    }
  }
  c = c.filter((e) => e.count > 0).sort((e, t) => t.count - e.count);
  let f = [];
  for (let e of c) {
    let t = f.find((t) => sr(t.lab, e.lab) < 0.002025);
    if (t) {
      let n = t.count + e.count;
      for (let r = 0; r < 3; r += 1) {
        t.lab[r] = (t.lab[r] * t.count + e.lab[r] * e.count) / n;
        t.rgb[r] = (t.rgb[r] * t.count + e.rgb[r] * e.count) / n;
      }
      t.count = n;
    } else {
      f.push({
        lab: e.lab.slice(),
        rgb: e.rgb.slice(),
        count: e.count,
      });
    }
  }
  f.sort((e, t) => t.count - e.count);
  return f
    .slice(0, 8)
    .map((e) => ({
      rgb: e.rgb.map((e) => Math.round(e)),
      share: e.count / t.length,
    }))
    .map((e) => ({
      rgb: e.rgb,
      share: e.share,
      pct: Math.round(e.share * 1000) / 10,
    }));
}
const map = new Map();
function ur(e) {
  return Math.min(1, Math.max(0, e));
}
function dr(e, t, n) {
  let r = (((e % 360) + 360) % 360) / 360;
  let i = ur(t);
  let a = ur(n);
  let o;
  let s;
  let c;
  if (i === 0) {
    c = a;
    s = a;
    o = a;
  } else {
    let e = a < 0.5 ? a * (1 + i) : a + i - a * i;
    let t = 2 * a - e;
    let n = (n) => {
      let r = n;
      if (r < 0) {
        r += 1;
      }
      if (r > 1) {
        --r;
      }
      if (r < 1 / 6) {
        return t + (e - t) * 6 * r;
      }
      if (r < 0.5) {
        return e;
      }
      if (r < 2 / 3) {
        return t + (e - t) * (2 / 3 - r) * 6;
      }
      return t;
    };
    o = n(r + 1 / 3);
    s = n(r);
    c = n(r - 1 / 3);
  }
  return [Math.round(o * 255), Math.round(s * 255), Math.round(c * 255)];
}
function fr(e, t, n) {
  let r = e / 255;
  let i = t / 255;
  let a = n / 255;
  let o = Math.max(r, i, a);
  let s = Math.min(r, i, a);
  let c = (o + s) / 2;
  let l = 0;
  let u = 0;
  let d = o - s;
  if (d > 0) {
    u = c > 0.5 ? d / (2 - o - s) : d / (o + s);
    l =
      o === r
        ? ((i - a) / d + (i < a ? 6 : 0)) / 6
        : o === i
          ? ((a - r) / d + 2) / 6
          : ((r - i) / d + 4) / 6;
  }
  return [l * 360, u, c];
}
function pr(e) {
  let primary = dr(e, 0.58, 0.6);
  let n = dr((e + 42) % 360, 0.5, 0.46);
  let r = dr((e + 14) % 360, 0.72, 0.68);
  return {
    primary,
    secondary: n,
    glow: r,
    swatches: [primary, n, r],
  };
}
const mr = {
  primary: [167, 139, 250],
  secondary: [56, 189, 248],
  glow: [139, 92, 246],
  swatches: [
    [167, 139, 250],
    [56, 189, 248],
    [139, 92, 246],
  ],
};
function hr(e = ``) {
  let t = String(e || `music`);
  let n = 2166136261;
  for (let e = 0; e < t.length; e += 1) {
    n ^= t.charCodeAt(e);
    n = Math.imul(n, 16777619);
  }
  return pr((n >>> 0) % 360);
}
function gr(e, t = 1) {
  if (!e) {
    return `rgba(255,255,255,0.2)`;
  }
  let [n, r, i] = e;
  if (t >= 1) {
    return `rgb(${n}, ${r}, ${i})`;
  }
  return `rgba(${n}, ${r}, ${i}, ${t})`;
}
function _r(dataUrl) {
  return new Promise((resolve, reject) => {
    let image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(Error(`图片加载失败`));
    image.src = dataUrl;
  });
}
const vr = 15;
const yr = 24;
const br = 45;
const xr = {
  primary: [184, 184, 190],
  secondary: [122, 122, 130],
  glow: [214, 214, 220],
};
function Sr(e, t) {
  let n = Math.abs(e - t) % 360;
  if (n > 180) {
    return 360 - n;
  }
  return n;
}
function Cr(e) {
  let [t, n, r] = fr(e.r / e.w, e.g / e.w, e.b / e.w);
  return dr(
    t,
    Math.min(0.82, Math.max(0.45, n)),
    Math.min(0.64, Math.max(0.44, r)),
  );
}
function wr(e) {
  if (!e || e.length === 0) {
    return null;
  }
  let map = new Map();
  let n = 0;
  let r = 0;
  let i = 0;
  let a = 0;
  for (let o = 0; o < e.length; o += 4) {
    if (e[o + 3] < 200) {
      continue;
    }
    let s = e[o];
    let c = e[o + 1];
    let l = e[o + 2];
    n += s;
    r += c;
    i += l;
    a += 1;
    let u = (Math.max(s, c, l) - Math.min(s, c, l)) / 255;
    let [d, f, p] = fr(s, c, l);
    if (u < 0.018 || p > 0.96) {
      continue;
    }
    let m =
      u * (0.25 + f) * (0.55 + 0.45 * (1 - Math.abs(p - 0.5) * 1.4)) + 0.008;
    let bin = Math.floor(d / vr) % yr;
    let g = map.get(bin);
    if (!g) {
      g = {
        w: 0,
        r: 0,
        g: 0,
        b: 0,
        count: 0,
        bin,
      };
      map.set(bin, g);
    }
    g.w += m;
    g.r += s * m;
    g.g += c * m;
    g.b += l * m;
    g.count += 1;
  }
  let o = [...map.values()].filter((e) => e.w > 0).sort((e, t) => t.w - e.w);
  if (o.length === 0) {
    if (a === 0) {
      return null;
    }
    let e = n / a;
    let t = r / a;
    let o = i / a;
    let s = (Math.max(e, t, o) - Math.min(e, t, o)) / 255;
    let [c, , l] = fr(e, t, o);
    if (s < 0.008) {
      let e = xr;
      return {
        primary: [...e.primary],
        secondary: [...e.secondary],
        glow: [...e.glow],
        swatches: [[...e.primary], [...e.secondary], [...e.glow]],
        flows: [
          {
            color: [...e.primary],
            share: 1,
          },
        ],
        neutralFallback: true,
      };
    }
    let u = c;
    let d = Math.min(0.5, Math.max(0.2, l * 1.5));
    let f = dr(u, d, 0.52);
    let p = dr((u + 34) % 360, d * 0.8, 0.44);
    let m = dr((u + 10) % 360, Math.min(0.55, d * 1.15), 0.58);
    return {
      primary: f,
      secondary: p,
      glow: m,
      swatches: [f, p, m],
      flows: [
        {
          color: f,
          share: 1,
        },
      ],
      neutralFallback: true,
    };
  }
  let s = o[0];
  let c = Cr(s);
  let [l, u, d] = fr(c[0], c[1], c[2]);
  let f = o
    .slice(1)
    .find((e) => Sr(e.bin * vr + vr / 2, l) >= br && e.w >= s.w * 0.1);
  let p = f
    ? Cr(f)
    : dr((l + 40) % 360, Math.min(0.62, Math.max(0.42, u)), Math.min(0.52, d));
  let m = dr((l + 10) % 360, 0.72, Math.min(0.72, Math.max(0.6, d + 0.08)));
  return {
    primary: c,
    secondary: p,
    glow: m,
    swatches: [c, p, m],
    flows: [
      {
        color: c,
        share: 1,
      },
    ],
  };
}
function Tr(e, t = 48) {
  let canvasElement = document.createElement(`canvas`);
  canvasElement.width = t;
  canvasElement.height = t;
  let r = canvasElement.getContext(`2d`, {
    willReadFrequently: true,
  });
  if (r) {
    r.drawImage(e, 0, 0, t, t);
    return r.getImageData(0, 0, t, t).data;
  }
  return null;
}
async function Er(e) {
  let window_electronAPI = window.electronAPI;
  if (!window_electronAPI || !window_electronAPI.imageDataUrl) {
    return null;
  }
  let n = await window_electronAPI.imageDataUrl(e);
  if (!n || !n.ok || !n.dataUrl) {
    return null;
  }
  let r = Tr(await _r(n.dataUrl), 96);
  if (r) {
    return {
      ...wr(r),
      areaInks: cr(r),
    };
  }
  return null;
}
function Dr(video, t = 48) {
  if (
    !video ||
    video.readyState < 2 ||
    !video.videoWidth ||
    !video.videoHeight
  ) {
    return null;
  }
  try {
    let n = Tr(video, t);
    if (!n) {
      return null;
    }
    let r = wr(n);
    if (!r) {
      return null;
    }
    let i = 0;
    let a = 0;
    for (let e = 0; e < n.length; e += 4) {
      if (n[e + 3] < 200) {
        continue;
      }
      let t = n[e + 3] / 255;
      i += (0.2126 * n[e] + 0.7152 * n[e + 1] + 0.0722 * n[e + 2]) * t;
      a += t;
    }
    return {
      palette: r,
      luma: a ? ur(i / a / 255) : 0,
    };
  } catch {
    return null;
  }
}
function Or(e, t) {
  let n = hr(t || e || `music`);
  if (!e) {
    return Promise.resolve(n);
  }
  if (map.has(e)) {
    return map.get(e);
  }
  let r = Er(e)
    .then((e) => e || n)
    .catch(() => n);
  map.set(e, r);
  return r;
}
const kr = (e, t, n) => Math.min(n, Math.max(t, e));
const Ar = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;
const jr = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform float uMotion;
uniform float uFlash;
uniform vec3 uP0; uniform vec3 uP1; uniform vec3 uP2; uniform vec3 uP3;
uniform vec3 uP4; uniform vec3 uP5; uniform vec3 uP6; uniform vec3 uP7;
uniform float uG1; uniform float uG2; uniform float uG3; uniform float uG4;
uniform float uG5; uniform float uG6; uniform float uG7;
uniform float uH1; uniform float uH2; uniform float uH3; uniform float uH4;
uniform float uH5; uniform float uH6; uniform float uH7;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float sum = 0.0, amp = 0.52;
  mat2 turn = mat2(0.80, 0.60, -0.60, 0.80);
  for (int i = 0; i < 4; i++) { sum += amp * noise(p); p = turn * p * 2.02 + vec2(3.1, 1.7); amp *= 0.5; }
  return sum / 0.975;
}
vec3 tone(vec3 body, float thick) {
  float k = smoothstep(0.0, 0.86, thick);
  vec3 deep = body * (0.36 + 0.10 * thick);
  vec3 rich = body * (1.02 + 0.035 * thick);
  vec3 c = mix(deep, rich, k);
  float gloss = smoothstep(0.55, 1.0, thick);
  return c + body * body * (0.075 * gloss);
}
void paint(float f, float g, float h, vec3 body, inout vec3 col) {
  float gate = clamp(g - 0.050 * uFlash * h, 0.05, 0.98);
  float m = smoothstep(gate - 0.048, gate + 0.048, f);
  float thick = smoothstep(gate - 0.02, gate + 0.21, f);
  col = mix(col, tone(body, thick), m);
}
void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
  float t = uTime * uMotion;
  vec2 p = uv * 2.12 + vec2(t * 0.031, -t * 0.024);
  float sway = sin(p.y * 1.45 + t * 0.045);
  float a = 0.26 * sway + 0.15 * sin(p.x * 1.13 - t * 0.038);
  mat2 rot = mat2(cos(a), -sin(a), sin(a), cos(a));
  p = rot * p;
  vec2 q = vec2(fbm(p + vec2(1.3, 2.1) + vec2(t * 0.030, -t * 0.021)), fbm(p + vec2(-2.4, .7) + vec2(-t * 0.026, t * 0.034)));
  vec2 r = vec2(fbm(p + 1.92 * q + vec2(3.7, 7.2) + vec2(t * 0.036, t * 0.014)), fbm(p + 1.92 * q + vec2(8.3, 1.8) - vec2(t * 0.022, t * 0.041)));
  vec2 w = p + 2.25 * r;
  float f0 = fbm(w * 1.04 + vec2(2.3, 6.1));
  float f1 = fbm(w * 1.37 + vec2(9.2, 1.3));
  float f2 = fbm(w * 1.52 + vec2(4.4, 7.8) + vec2(t*.026, -t*.02));
  float f3 = fbm(w * 1.29 + vec2(1.7, 3.9) + vec2(-t*.018, t*.027));
  float f4 = fbm(w * 1.62 + vec2(8.1, 5.2) + vec2(t*.021, t*.018));
  float f5 = fbm(w * 1.43 + vec2(3.3, 8.7) + vec2(-t*.025, -t*.016));
  float f6 = fbm(w * 1.71 + vec2(6.8, 3.2) + vec2(t*.024, -t*.022));
  float f7 = fbm(w * 1.35 + vec2(5.1, 1.1) + vec2(-t*.029, t*.019));
  float thickness = smoothstep(0.0, 0.42, f0);
  vec3 col = tone(uP0, thickness);
  paint(f1, uG1, uH1, uP1, col);
  paint(f2, uG2, uH2, uP2, col);
  paint(f3, uG3, uH3, uP3, col);
  paint(f4, uG4, uH4, uP4, col);
  paint(f5, uG5, uH5, uP5, col);
  paint(f6, uG6, uH6, uP6, col);
  paint(f7, uG7, uH7, uP7, col);
  float energy = dot(col, vec3(0.2126, 0.7152, 0.0722));
  float g = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5;
  col += g * (0.85 / 255.0) * smoothstep(0.012, 0.09, energy);
  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;
const jrLoop = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform float uMotion;
uniform float uFlash;
uniform vec3 uP0; uniform vec3 uP1; uniform vec3 uP2; uniform vec3 uP3;
uniform vec3 uP4; uniform vec3 uP5; uniform vec3 uP6; uniform vec3 uP7;
uniform float uG1; uniform float uG2; uniform float uG3; uniform float uG4;
uniform float uG5; uniform float uG6; uniform float uG7;
uniform float uH1; uniform float uH2; uniform float uH3; uniform float uH4;
uniform float uH5; uniform float uH6; uniform float uH7;

float loopW = 6.283185307179586 / 22.0;
float loopS = 0.0;
float loopC = 0.0;
// Each originally linear drift moves on the circle tangent to that drift at phase 0.
vec2 drift(vec2 v) { return (v * loopS + vec2(-v.y, v.x) * loopC) / loopW; }
float phase(float c) { return c * loopS / loopW; }
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float sum = 0.0, amp = 0.52;
  mat2 turn = mat2(0.80, 0.60, -0.60, 0.80);
  for (int i = 0; i < 4; i++) { sum += amp * noise(p); p = turn * p * 2.02 + vec2(3.1, 1.7); amp *= 0.5; }
  return sum / 0.975;
}
vec3 tone(vec3 body, float thick) {
  float k = smoothstep(0.0, 0.86, thick);
  vec3 deep = body * (0.36 + 0.10 * thick);
  vec3 rich = body * (1.02 + 0.035 * thick);
  vec3 c = mix(deep, rich, k);
  float gloss = smoothstep(0.55, 1.0, thick);
  return c + body * body * (0.075 * gloss);
}
void paint(float f, float g, float h, vec3 body, inout vec3 col) {
  float gate = clamp(g - 0.050 * uFlash * h, 0.05, 0.98);
  float m = smoothstep(gate - 0.048, gate + 0.048, f);
  float thick = smoothstep(gate - 0.02, gate + 0.21, f);
  col = mix(col, tone(body, thick), m);
}
void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
  float t = uTime * uMotion;
  float loopAngle = t * loopW;
  loopS = sin(loopAngle);
  loopC = 1.0 - cos(loopAngle);
  vec2 p = uv * 2.12 + drift(vec2(0.031, -0.024));
  float sway = sin(p.y * 1.45 + phase(0.045));
  float a = 0.26 * sway + 0.15 * sin(p.x * 1.13 - phase(0.038));
  mat2 rot = mat2(cos(a), -sin(a), sin(a), cos(a));
  p = rot * p;
  vec2 q = vec2(fbm(p + vec2(1.3, 2.1) + drift(vec2(0.030, -0.021))), fbm(p + vec2(-2.4, .7) + drift(vec2(-0.026, 0.034))));
  vec2 r = vec2(fbm(p + 1.92 * q + vec2(3.7, 7.2) + drift(vec2(0.036, 0.014))), fbm(p + 1.92 * q + vec2(8.3, 1.8) - drift(vec2(0.022, 0.041))));
  vec2 w = p + 2.25 * r;
  float f0 = fbm(w * 1.04 + vec2(2.3, 6.1));
  float f1 = fbm(w * 1.37 + vec2(9.2, 1.3));
  float f2 = fbm(w * 1.52 + vec2(4.4, 7.8) + drift(vec2(.026, -.02)));
  float f3 = fbm(w * 1.29 + vec2(1.7, 3.9) + drift(vec2(-.018, .027)));
  float f4 = fbm(w * 1.62 + vec2(8.1, 5.2) + drift(vec2(.021, .018)));
  float f5 = fbm(w * 1.43 + vec2(3.3, 8.7) + drift(vec2(-.025, -.016)));
  float f6 = fbm(w * 1.71 + vec2(6.8, 3.2) + drift(vec2(.024, -.022)));
  float f7 = fbm(w * 1.35 + vec2(5.1, 1.1) + drift(vec2(-.029, .019)));
  float thickness = smoothstep(0.0, 0.42, f0);
  vec3 col = tone(uP0, thickness);
  paint(f1, uG1, uH1, uP1, col);
  paint(f2, uG2, uH2, uP2, col);
  paint(f3, uG3, uH3, uP3, col);
  paint(f4, uG4, uH4, uP4, col);
  paint(f5, uG5, uH5, uP5, col);
  paint(f6, uG6, uH6, uP6, col);
  paint(f7, uG7, uH7, uP7, col);
  float energy = dot(col, vec3(0.2126, 0.7152, 0.0722));
  float g = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5;
  col += g * (0.85 / 255.0) * smoothstep(0.012, 0.09, energy);
  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;
const Mr = [
  {
    rgb: [0, 240, 228],
    share: 0.3,
  },
  {
    rgb: [255, 77, 185],
    share: 0.2,
  },
  {
    rgb: [112, 76, 255],
    share: 0.16,
  },
  {
    rgb: [255, 167, 66],
    share: 0.12,
  },
  {
    rgb: [48, 196, 112],
    share: 0.09,
  },
  {
    rgb: [34, 186, 255],
    share: 0.06,
  },
  {
    rgb: [255, 90, 99],
    share: 0.04,
  },
  {
    rgb: [252, 230, 150],
    share: 0.03,
  },
];
function Nr(e) {
  let t = kr(e, 0.00001, 0.99999);
  let n = [
    -39.69683028665376, 220.9460984245205, -275.9285104469687, 138.357751867269,
    -30.66479806614716, 2.506628277459239,
  ];
  let r = [
    -54.47609879822406, 161.5858368580409, -155.6989798598866,
    66.80131188771972, -13.28068155288572,
  ];
  let i = [
    -0.007784894002430293, -0.3223964580411365, -2.400758277161838,
    -2.549732539343734, 4.374664141464968, 2.938163982698783,
  ];
  let a = [
    0.007784695709041462, 0.3224671290700398, 2.445134137142996,
    3.754408661907416,
  ];
  if (t < 0.02425) {
    let e = Math.sqrt(-2 * Math.log(t));
    return (
      (((((i[0] * e + i[1]) * e + i[2]) * e + i[3]) * e + i[4]) * e + i[5]) /
      ((((a[0] * e + a[1]) * e + a[2]) * e + a[3]) * e + 1)
    );
  }
  if (t > 0.97575) {
    let e = Math.sqrt(-2 * Math.log(1 - t));
    return (
      -(((((i[0] * e + i[1]) * e + i[2]) * e + i[3]) * e + i[4]) * e + i[5]) /
      ((((a[0] * e + a[1]) * e + a[2]) * e + a[3]) * e + 1)
    );
  }
  let o = t - 0.5;
  let s = o * o;
  return (
    ((((((n[0] * s + n[1]) * s + n[2]) * s + n[3]) * s + n[4]) * s + n[5]) *
      o) /
    (((((r[0] * s + r[1]) * s + r[2]) * s + r[3]) * s + r[4]) * s + 1)
  );
}
function Pr(e, t, n) {
  let r = (r) => {
    let i = (r + e * 6) % 6;
    return Math.round((n - n * t * Math.max(0, Math.min(i, 4 - i, 1))) * 255);
  };
  return [r(5), r(3), r(1)];
}
function Fr(rgb) {
  let t = rgb[0] / 255;
  let n = rgb[1] / 255;
  let r = rgb[2] / 255;
  let i = Math.max(t, n, r);
  let a = i - Math.min(t, n, r);
  let o = i > 0 ? a / i : 0;
  if (a < 0.035 || o < 0.1) {
    return [t, n, r];
  }
  let s = 0;
  s =
    i === t
      ? (n - r) / a / 6
      : i === n
        ? ((r - t) / a + 2) / 6
        : ((t - n) / a + 4) / 6;
  let c = o > 0.68 ? 0.68 + (o - 0.68) * 0.34 : o;
  let l = i > 0.92 ? 0.92 + (i - 0.92) * 0.32 : i;
  return Pr((s + 1) % 1, c, l).map((e) => e / 255);
}
function Ir(e) {
  let t = [...(Array.isArray(e) && e.length ? e : Mr)]
    .sort((e, t) => t.share - e.share)
    .slice(0, 8);
  let colors = [];
  let shares = [];
  let gates = [0];
  let polarity = [];
  let o = 1;
  for (let e = 0; e < 8; e += 1) {
    let a = t[Math.min(e, t.length - 1)];
    let s = e < t.length ? a.share : 0;
    let c = Fr(a.rgb);
    colors.push(c);
    shares.push(e === 0 ? 1 : s);
    if (e > 0) {
      if (s > 0) {
        let e = kr(s / Math.max(0.000001, o), 0.0001, 0.9);
        gates.push(kr(0.625 + 0.036 * Nr(1 - e), 0.5, 0.79));
      } else {
        gates.push(1.2);
      }
      o = Math.max(0.000001, o - s);
    }
  }
  let s = colors.map((e) => 0.2126 * e[0] + 0.7152 * e[1] + 0.0722 * e[2]);
  let c = [];
  let l = 0;
  let u = 0;
  for (let e = 1; e < t.length; e += 1) {
    let t = colors[e];
    if (
      (Math.max(...t) > 0
        ? (Math.max(...t) - Math.min(...t)) / Math.max(...t)
        : 0) > 0.16
    ) {
      c.push(e);
      l += s[e] * shares[e];
      u += shares[e];
    }
  }
  if (c.length) {
    l /= u;
    for (let e = 0; e < 8; e += 1) {
      if (c.includes(e)) {
        polarity.push(kr((s[e] - l) / 0.16, -1, 1));
      } else if (t[e] && s[e] > 0.6) {
        polarity.push(0.65);
      } else if (t[e] && s[e] < 0.15) {
        polarity.push(-0.55);
      } else {
        polarity.push(0);
      }
    }
  } else {
    let e = [];
    let n = 0;
    let i = 0;
    for (let a = 1; a < t.length; a += 1) {
      e.push(a);
      n += s[a] * shares[a];
      i += shares[a];
    }
    n = i ? n / i : 0.5;
    for (let e = 0; e < 8; e += 1) {
      if (e > 0 && t[e]) {
        polarity.push(kr((s[e] - n) / 0.13, -1, 1));
      } else {
        polarity.push(0);
      }
    }
  }
  return {
    colors,
    shares,
    gates,
    polarity,
    rawInks: t.map((e) => ({
      rgb: [...e.rgb],
      share: e.share,
    })),
  };
}
// ==== [视觉 · 静态背景] 正在播放详情页使用的静态封面模糊背景。 ====
function LrComponent({ coverUrl }) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden`}
      aria-hidden={`true`}
      data-backdrop-engine={`static`}
    >
      <div className={`absolute inset-0 bg-[#07070b]`} />
      {coverUrl ? (
        <div className={`animate-backdrop-in absolute inset-0`}>
          <img
            src={coverUrl}
            alt={``}
            draggable={false}
            className={`absolute inset-[-12%] h-[124%] w-[124%] object-cover opacity-80 blur-[76px] saturate-[1.7] brightness-[1.05] scale-110`}
          />
          <img
            src={coverUrl}
            alt={``}
            draggable={false}
            className={`absolute inset-[-20%] h-[140%] w-[140%] object-cover opacity-35 blur-[140px] saturate-[1.9] rotate-6`}
          />
        </div>
      ) : null}
      <div
        className={`absolute inset-0 opacity-85 mix-blend-screen`}
        style={{
          background: `radial-gradient(60% 55% at 16% 22%, rgb(var(--accent) / 0.55), transparent 72%), radial-gradient(50% 50% at 86% 16%, rgb(var(--accent-2) / 0.42), transparent 75%), radial-gradient(65% 60% at 55% 108%, rgb(var(--glow) / 0.5), transparent 72%)`,
        }}
      />
      <div
        className={`absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_40%,transparent_38%,rgba(0,0,0,0.48)_100%)]`}
      />
      <div
        className={`absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/35 to-transparent`}
      />
      <div
        className={`absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/45 to-transparent`}
      />
    </div>
  );
}
const Rr = 0;
const zr = 31;
const Br = 2.6;
const Vr = 0.02;
function Hr(e, t, n) {
  let r = e.createShader(t);
  if (r) {
    e.shaderSource(r, n);
    e.compileShader(r);
    if (e.getShaderParameter(r, e.COMPILE_STATUS)) {
      return r;
    }
    console.warn(`[paintflow] shader compile failed`, e.getShaderInfoLog(r));
    e.deleteShader(r);
    return null;
  }
  return null;
}
function Ur(e) {
  let t = Hr(e, e.VERTEX_SHADER, Ar);
  let n = Hr(e, e.FRAGMENT_SHADER, jr);
  if (!t || !n) {
    return null;
  }
  let r = e.createProgram();
  e.attachShader(r, t);
  e.attachShader(r, n);
  e.linkProgram(r);
  e.deleteShader(t);
  e.deleteShader(n);
  if (e.getProgramParameter(r, e.LINK_STATUS)) {
    return r;
  }
  console.warn(`[paintflow] link failed`, e.getProgramInfoLog(r));
  e.deleteProgram(r);
  return null;
}
// ==== [视觉 · 取色背景] 按歌曲 palette 生成的径向渐变。 ====
function WrComponent({ palette }) {
  return (
    <div
      className={`absolute inset-0`}
      style={{
        background: `radial-gradient(85% 85% at 38% 44%, ${gr(
          palette?.primary || [110, 72, 175],
        )} 0%, #08080b 92%)`,
      }}
    />
  );
}
// ==== [视觉 · 流体背景] WebGL / Canvas 取色流体实现；初始化失败会回退。 ====
function GrComponent({ palette: palette_1, videoRef }) {
  let canvasRef = E.useRef(null);
  let paletteRef = E.useRef(palette_1);
  paletteRef.current = palette_1;
  let [fallback, setFallback] = E.useState(false);
  E.useEffect(() => {
    let canvas = canvasRef.current;
    if (!canvas) {
      setFallback(true);
      return;
    }
    let gl = null;
    const contextAttrs = {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      premultipliedAlpha: false,
      preserveDrawingBuffer: false,
      powerPreference: `high-performance`,
    };
    try {
      gl = canvas.getContext(`webgl`, contextAttrs);
    } catch {
      gl = null;
    }
    if (!gl) {
      setFallback(true);
      return;
    }
    function makeRenderer(g) {
      let program = Ur(g);
      if (!program) {
        return null;
      }
      let buffer = g.createBuffer();
      g.bindBuffer(g.ARRAY_BUFFER, buffer);
      g.bufferData(
        g.ARRAY_BUFFER,
        new Float32Array([-1, -1, 3, -1, -1, 3]),
        g.STATIC_DRAW,
      );
      let attr = g.getAttribLocation(program, `aPos`);
      g.enableVertexAttribArray(attr);
      g.vertexAttribPointer(attr, 2, g.FLOAT, false, 0, 0);
      let locs = {};
      let names = [
        `uRes`,
        `uTime`,
        `uMotion`,
        `uFlash`,
        `uP0`,
        `uP1`,
        `uP2`,
        `uP3`,
        `uP4`,
        `uP5`,
        `uP6`,
        `uP7`,
      ];
      for (let k = 1; k <= 7; k += 1) {
        names.push(`uG${k}`, `uH${k}`);
      }
      for (let name of names) {
        locs[name] = g.getUniformLocation(program, name);
      }
      return {
        g,
        program,
        buffer,
        locs,
      };
    }
    let primary = makeRenderer(gl);
    if (!primary) {
      setFallback(true);
      return;
    }
    let overlay = document.createElement(`canvas`);
    overlay.className = canvas.className;
    overlay.dataset.paintCanvasOverlay = `true`;
    overlay.setAttribute(`aria-hidden`, `true`);
    overlay.style.pointerEvents = `none`;
    overlay.style.opacity = `0`;
    overlay.style.visibility = `hidden`;
    canvas.parentElement.appendChild(overlay);
    let overlayGl = null;
    try {
      overlayGl = overlay.getContext(`webgl`, contextAttrs);
    } catch {
      overlayGl = null;
    }
    let secondary = overlayGl ? makeRenderer(overlayGl) : null;
    if (!secondary) {
      overlay.remove();
      overlay = null;
    }
    let renderers = [primary].concat(secondary ? [secondary] : []);
    let canvases = [canvas].concat(secondary ? [overlay] : []);
    const LOOP_SPAN = 18.8;
    const FADE_SECONDS = 1.2;
    let palette = null;
    let lastInk = null;
    let phaseClock = 0;
    let lastFrameAt = performance.now();
    let lastPublishedAt = 0;
    let lastDrawAt = 0;
    let lastLuma = null;
    let flash = 0;
    let videoAt = 0;
    let frames = 0;
    let raf = 0;
    let stopped = false;
    let reduced =
      window.matchMedia &&
      window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;
    function dimensions() {
      let rect = canvas.getBoundingClientRect();
      let w = Math.max(2, Math.min(1280, Math.round(rect.width)));
      let h = Math.max(
        2,
        Math.min(720, Math.round((w * rect.height) / Math.max(1, rect.width))),
      );
      for (let c of canvases) {
        if (c.width !== w || c.height !== h) {
          c.width = w;
          c.height = h;
        }
      }
      return [w, h];
    }
    function drawRenderer(rnd, phase, opacity) {
      let rnd_g = rnd.g;
      let rnd_locs = rnd.locs;
      let [w, h] = dimensions();
      rnd_g.viewport(0, 0, w, h);
      rnd_g.useProgram(rnd.program);
      rnd_g.uniform2f(rnd_locs.uRes, w, h);
      rnd_g.uniform1f(rnd_locs.uTime, phase);
      rnd_g.uniform1f(rnd_locs.uMotion, +!reduced);
      rnd_g.uniform1f(rnd_locs.uFlash, flash);
      for (let k = 0; k < 8; k += 1) {
        rnd_g.uniform3fv(rnd_locs[`uP${k}`], palette.colors[k]);
      }
      for (let k = 1; k <= 7; k += 1) {
        rnd_g.uniform1f(rnd_locs[`uG${k}`], palette.gates[k]);
        rnd_g.uniform1f(rnd_locs[`uH${k}`], palette.polarity[k]);
      }
      rnd_g.drawArrays(rnd_g.TRIANGLES, 0, 3);
      return opacity;
    }
    function frame(now) {
      if (stopped) {
        return;
      }
      raf = requestAnimationFrame(frame);
      if (Rr > 0 && now - lastFrameAt < Rr) {
        return;
      }
      let dt = Math.min(0.1, Math.max(0.001, (now - lastDrawAt) / 1000));
      lastFrameAt = now;
      lastDrawAt = now;
      let inks = paletteRef.current && paletteRef.current.areaInks;
      if (inks && inks !== lastInk) {
        lastInk = inks;
        palette = Ir(inks);
        canvas.dataset.paintInks = JSON.stringify(palette.rawInks);
        canvas.dataset.paintBody = JSON.stringify(
          palette.colors.map((c) => c.map((v) => Math.round(v * 255))),
        );
        canvas.dataset.paintGates = JSON.stringify(
          palette.gates.map((v) => +v.toFixed(3)),
        );
        canvas.dataset.paintPolarity = JSON.stringify(
          palette.polarity.map((v) => +v.toFixed(3)),
        );
      }
      if (!palette) {
        palette = Ir(null);
      }
      if (!reduced) {
        phaseClock += dt;
      }
      let video = videoRef.current;
      if (!reduced && video && now - lastPublishedAt >= zr) {
        lastPublishedAt = now;
        let sample = Dr(video, 32);
        if (sample && Number.isFinite(sample.luma)) {
          if (lastLuma === null) {
            lastLuma = sample.luma;
          }
          lastLuma += (sample.luma - lastLuma) * (1 - Math.exp(-0.096 / 1.35));
          let delta = sample.luma - lastLuma;
          let target =
            Math.abs(delta) > Vr
              ? Math.sign(delta) * (Math.abs(delta) - Vr) * Br
              : 0;
          let capped = Math.max(-0.8, Math.min(0.8, target));
          let tau = capped > flash ? 0.085 : 0.24;
          flash += (capped - flash) * (1 - Math.exp(-0.096 / tau));
          canvas.dataset.videoLuma = sample.luma.toFixed(4);
        }
      }
      if (reduced) {
        flash += (0 - flash) * 0.25;
      }
      if (!secondary) {
        let period = LOOP_SPAN * 2;
        let cycleTime = phaseClock % period;
        let phase = cycleTime <= LOOP_SPAN ? cycleTime : period - cycleTime;
        drawRenderer(primary, phase, 1);
      } else {
        let gen = Math.floor(phaseClock / LOOP_SPAN);
        let age = phaseClock - gen * LOOP_SPAN;
        let current = gen % 2;
        let fade = gen > 0 ? Math.min(1, age / FADE_SECONDS) : 1;
        let eased = fade * fade * (3 - 2 * fade);
        let curOpacity = gen > 0 ? eased : 1;
        if (reduced) {
          gen = 0;
          age = 0;
          current = 0;
          curOpacity = 1;
        }
        let other = 1 - current;
        let otherOpacity = 0;
        let otherPhase = 0;
        if (!reduced && gen > 0 && age < FADE_SECONDS) {
          otherOpacity = 1 - curOpacity;
          otherPhase = LOOP_SPAN + age;
        }
        let phases = [0, 0];
        let ops = [0, 0];
        phases[current] = age;
        ops[current] = curOpacity;
        if (otherOpacity > 0) {
          phases[other] = otherPhase;
          ops[other] = otherOpacity;
        }
        let paintFilter = ``;
        if (otherOpacity > 0) {
          let w = Math.sqrt(
            curOpacity * curOpacity + otherOpacity * otherOpacity,
          );
          let keep = 1 + 0.8 * (1 / w - 1);
          let lift = 0.52 + 0.48 * keep;
          let contrast = keep / lift;
          paintFilter = `contrast(${contrast.toFixed(3)}) brightness(${lift.toFixed(3)})`;
        }
        for (let k = 0; k < 2; k += 1) {
          if (ops[k] > 0) {
            drawRenderer(renderers[k], phases[k], ops[k]);
          }
          canvases[k].style.opacity = String(ops[k]);
          canvases[k].style.filter = paintFilter;
        }
        if (overlay) {
          overlay.style.visibility = ops[1] > 0 ? `visible` : `hidden`;
        }
        canvas.dataset.flowTime = age.toFixed(3);
        canvas.dataset.flowGeneration = String(gen);
        canvas.dataset.flowPhase = String(ops[0]);
        if (overlay) {
          overlay.dataset.flowTime = (
            otherOpacity > 0 ? otherPhase : 0
          ).toFixed(3);
          overlay.dataset.flowOpacity = String(ops[1]);
        }
      }
      frames += 1;
      if (frames % 15 === 0) {
        canvas.dataset.paintFrames = String(frames);
        canvas.dataset.flowFlash = flash.toFixed(3);
      }
    }
    function lost(event) {
      event.preventDefault();
      stopped = true;
      cancelAnimationFrame(raf);
      setFallback(true);
    }
    canvas.addEventListener(`webglcontextlost`, lost);
    if (overlay) {
      overlay.addEventListener(`webglcontextlost`, lost);
    }
    raf = requestAnimationFrame(frame);
    return () => {
      stopped = true;
      cancelAnimationFrame(raf);
      canvas.removeEventListener(`webglcontextlost`, lost);
      if (overlay) {
        overlay.removeEventListener(`webglcontextlost`, lost);
      }
      for (let rnd of renderers) {
        try {
          rnd.g.deleteBuffer(rnd.buffer);
          rnd.g.deleteProgram(rnd.program);
        } catch {}
      }
      canvas.style.opacity = ``;
      canvas.style.filter = ``;
      if (overlay) {
        overlay.remove();
      }
    };
  }, [videoRef]);
  return (
    <div
      className={`animate-backdrop-in pointer-events-none absolute inset-0 overflow-hidden bg-black`}
      aria-hidden={`true`}
      data-backdrop-engine={fallback ? `css-fallback` : `paintflow-webgl`}
    >
      {fallback ? (
        <WrComponent palette={palette_1} />
      ) : (
        <canvas
          ref={canvasRef}
          className={`absolute inset-0 block h-full w-full`}
          data-paint-canvas
        />
      )}
    </div>
  );
}
const PAINTFLOW_LOOP_SECONDS = 22;
function PaintflowLoop({
  palette: palette_1,
  videoRef = null,
  videoOn = false,
}) {
  let canvasRef = E.useRef(null);
  let paletteRef = E.useRef(palette_1);
  let videoOnRef = E.useRef(videoOn);
  videoOnRef.current = videoOn;
  paletteRef.current = palette_1;
  let [fallback, setFallback] = E.useState(false);
  E.useEffect(() => {
    let canvas = canvasRef.current;
    if (!canvas) {
      setFallback(true);
      return;
    }
    let gl = null;
    const contextAttrs = {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      premultipliedAlpha: false,
      preserveDrawingBuffer: false,
      powerPreference: `high-performance`,
    };
    try {
      gl = canvas.getContext(`webgl`, contextAttrs);
    } catch {
      gl = null;
    }
    if (!gl) {
      setFallback(true);
      return;
    }
    let program = null;
    try {
      let vs = Hr(gl, gl.VERTEX_SHADER, Ar);
      let fs = Hr(gl, gl.FRAGMENT_SHADER, jrLoop);
      if (vs && fs) {
        program = gl.createProgram();
        gl.attachShader(program, vs);
        gl.attachShader(program, fs);
        gl.linkProgram(program);
        gl.deleteShader(vs);
        gl.deleteShader(fs);
        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
          console.warn(
            `[paintflow] loop link failed`,
            gl.getProgramInfoLog(program),
          );
          gl.deleteProgram(program);
          program = null;
        }
      }
    } catch (e) {
      program = null;
    }
    if (!program) {
      setFallback(true);
      return;
    }
    let buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW,
    );
    let attr = gl.getAttribLocation(program, `aPos`);
    gl.enableVertexAttribArray(attr);
    gl.vertexAttribPointer(attr, 2, gl.FLOAT, false, 0, 0);
    let locs = {};
    let names = [
      `uRes`,
      `uTime`,
      `uMotion`,
      `uFlash`,
      `uP0`,
      `uP1`,
      `uP2`,
      `uP3`,
      `uP4`,
      `uP5`,
      `uP6`,
      `uP7`,
    ];
    for (let k = 1; k <= 7; k += 1) {
      names.push(`uG${k}`, `uH${k}`);
    }
    for (let name of names) {
      locs[name] = gl.getUniformLocation(program, name);
    }
    let palette = null;
    let lastInk = null;
    let looped = 0;
    let cycles = 0;
    let lastPublishedAt = 0;
    let lastDrawAt = performance.now();
    let lastLuma = null;
    let flash = 0;
    let frames = 0;
    let raf = 0;
    let stopped = false;
    let shownColors = null;
    let shownGates = null;
    let shownPolarity = null;
    let reduced =
      window.matchMedia &&
      window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;
    function dimensions() {
      let rect = canvas.getBoundingClientRect();
      let w = Math.max(2, Math.min(1280, Math.round(rect.width)));
      let h = Math.max(
        2,
        Math.min(720, Math.round((w * rect.height) / Math.max(1, rect.width))),
      );
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      return [w, h];
    }
    function frame(now) {
      if (stopped) {
        return;
      }
      raf = requestAnimationFrame(frame);
      if (Rr > 0 && now - lastDrawAt < Rr) {
        return;
      }
      let dt = Math.min(0.1, Math.max(0.001, (now - lastDrawAt) / 1000));
      lastDrawAt = now;
      let inks = paletteRef.current && paletteRef.current.areaInks;
      if (inks && inks !== lastInk) {
        lastInk = inks;
        palette = Ir(inks);
        canvas.dataset.paintInks = JSON.stringify(palette.rawInks);
        canvas.dataset.paintBody = JSON.stringify(
          palette.colors.map((c) => c.map((v) => Math.round(v * 255))),
        );
        canvas.dataset.paintGates = JSON.stringify(
          palette.gates.map((v) => +v.toFixed(3)),
        );
        canvas.dataset.paintPolarity = JSON.stringify(
          palette.polarity.map((v) => +v.toFixed(3)),
        );
        if (!shownColors) {
          shownColors = palette.colors.map((c) => c.slice());
          shownGates = palette.gates.slice();
          shownPolarity = palette.polarity.slice();
        }
      }
      if (!palette) {
        palette = Ir(null);
      }
      if (!shownColors) {
        shownColors = palette.colors.map((c) => c.slice());
        shownGates = palette.gates.slice();
        shownPolarity = palette.polarity.slice();
      }
      let hengMix = 1 - Math.exp(-dt / 0.2);
      for (let k = 0; k < 8; k += 1) {
        for (let c = 0; c < 3; c += 1) {
          shownColors[k][c] +=
            (palette.colors[k][c] - shownColors[k][c]) * hengMix;
        }
      }
      for (let k = 0; k < 8; k += 1) {
        shownGates[k] += (palette.gates[k] - shownGates[k]) * hengMix;
        shownPolarity[k] += (palette.polarity[k] - shownPolarity[k]) * hengMix;
      }
      if (!reduced) {
        lastDrawAt = now;
        let next = looped + dt;
        if (next >= PAINTFLOW_LOOP_SECONDS) {
          next -= PAINTFLOW_LOOP_SECONDS;
          cycles += 1;
        }
        looped = next;
      }
      if (
        videoOnRef.current &&
        !reduced &&
        videoRef &&
        videoRef.current &&
        now - lastPublishedAt >= zr
      ) {
        lastPublishedAt = now;
        let video = videoRef.current;
        let sample = Dr(video, 32);
        if (sample && Number.isFinite(sample.luma)) {
          if (lastLuma === null) {
            lastLuma = sample.luma;
          }
          lastLuma += (sample.luma - lastLuma) * (1 - Math.exp(-0.096 / 1.35));
          let delta = sample.luma - lastLuma;
          let target =
            Math.abs(delta) > Vr
              ? Math.sign(delta) * (Math.abs(delta) - Vr) * Br
              : 0;
          let capped = Math.max(-0.8, Math.min(0.8, target));
          let tau = capped > flash ? 0.085 : 0.24;
          flash += (capped - flash) * (1 - Math.exp(-0.096 / tau));
          canvas.dataset.videoLuma = sample.luma.toFixed(4);
        }
      }
      if (reduced) {
        flash += (0 - flash) * 0.25;
      }
      let [w, h] = dimensions();
      let l = locs;
      gl.viewport(0, 0, w, h);
      gl.useProgram(program);
      gl.uniform2f(l.uRes, w, h);
      gl.uniform1f(l.uTime, looped);
      gl.uniform1f(l.uMotion, +!reduced);
      gl.uniform1f(l.uFlash, flash);
      for (let k = 0; k < 8; k += 1) {
        gl.uniform3fv(l[`uP${k}`], shownColors[k]);
      }
      for (let k = 1; k <= 7; k += 1) {
        gl.uniform1f(l[`uG${k}`], shownGates[k]);
        gl.uniform1f(l[`uH${k}`], shownPolarity[k]);
      }
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      frames += 1;
      canvas.dataset.flowTime = looped.toFixed(4);
      canvas.dataset.flowGeneration = `loop`;
      canvas.dataset.flowCycles = String(cycles);
      if (frames % 15 === 0) {
        canvas.dataset.paintFrames = String(frames);
        canvas.dataset.flowFlash = flash.toFixed(3);
      }
    }
    function lost(event) {
      event.preventDefault();
      stopped = true;
      cancelAnimationFrame(raf);
      setFallback(true);
    }
    canvas.addEventListener(`webglcontextlost`, lost);
    raf = requestAnimationFrame(frame);
    return () => {
      stopped = true;
      cancelAnimationFrame(raf);
      canvas.removeEventListener(`webglcontextlost`, lost);
      try {
        gl.deleteBuffer(buffer);
        gl.deleteProgram(program);
      } catch {}
    };
  }, [videoRef]);
  return (
    <div
      className={`animate-backdrop-in pointer-events-none absolute inset-0 overflow-hidden bg-black`}
      aria-hidden={`true`}
      data-backdrop-engine={fallback ? `css-fallback` : `paintflow-webgl`}
      data-backdrop-motion={`closed-cycle`}
      data-loop-seconds={String(PAINTFLOW_LOOP_SECONDS)}
    >
      {fallback ? (
        <WrComponent palette={palette_1} />
      ) : (
        <canvas
          ref={canvasRef}
          className={`absolute inset-0 block h-full w-full`}
          data-paint-canvas
          data-paint-static={false}
        />
      )}
    </div>
  );
}
// ==== [视觉 · 背景选择] detail 时用静态封面背景，否则用 PaintflowLoop 流体；flowing 控制运行。 ====
function KrComponent({
  coverUrl = null,
  flowing = false,
  palette = null,
  videoRef = null,
  detail = false,
}) {
  if (detail) {
    return <LrComponent coverUrl={coverUrl} />;
  }
  return (
    <PaintflowLoop palette={palette} videoRef={videoRef} videoOn={flowing} />
  );
}
const qr = {
  info,
  success: M,
  error: Se1,
};
const Jr = {
  info: `text-sky-300`,
  success: `text-emerald-300`,
  error: `text-rose-300`,
};
// ==== [全局提示] Toast 容器：接收主进程通知并自动消失。 ====
function YrComponent() {
  let [e, setE] = E.useState([]);
  let nRef = E.useRef(new Map());
  E.useEffect(() => {
    let e = (e) => {
      setE((t) => t.filter((t) => t.id !== e));
      let r = nRef.current.get(e);
      if (r) {
        clearTimeout(r);
        nRef.current.delete(e);
      }
    };
    let r = (r) => {
      let i = (r && r.detail) || {};
      let a = i.id || `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      let o = {
        id: a,
        message: i.message || ``,
        type: i.type || `info`,
        duration: i.duration || 2400,
      };
      setE((e) => [...e.slice(-3), o]);
      let s = setTimeout(() => e(a), o.duration);
      nRef.current.set(a, s);
    };
    window.addEventListener(`app:toast`, r);
    let nRef_current = nRef.current;
    return () => {
      window.removeEventListener(`app:toast`, r);
      for (let e of nRef_current.values()) {
        clearTimeout(e);
      }
      nRef_current.clear();
    };
  }, []);
  return (
    <div
      className={`pointer-events-none fixed left-1/2 top-5 z-[120] flex -translate-x-1/2 flex-col items-center gap-2`}
    >
      {e.map((e) => {
        let t = qr[e.type] || info;
        return (
          <div
            key={e.id}
            className={`animate-toast-in pointer-events-auto flex max-w-[520px] items-center gap-2 rounded-full border border-white/10 bg-[#18181d]/95 px-4 py-2 text-sm text-white/90 shadow-[0_12px_40px_rgba(0,0,0,0.55)] backdrop-blur-xl`}
          >
            {R.jsx(t, {
              className: `h-4 w-4 shrink-0 ${Jr[e.type] || Jr.info}`,
            })}
            <span className={`truncate`}>{e.message}</span>
          </div>
        );
      })}
    </div>
  );
}
// ==== [基础组件 · 浮层菜单] 右键 / 更多操作的浮动菜单，自动定位防溢出。 ====
function XrComponent({ menu, onClose }) {
  let nRef = E.useRef(null);
  let [r, setR] = E.useState({
    left: -9999,
    top: -9999,
  });
  let aRef = E.useRef(onClose);
  aRef.current = onClose;
  E.useLayoutEffect(() => {
    if (!menu) {
      return;
    }
    let nRef_current = nRef.current;
    let r = nRef_current ? nRef_current.offsetWidth : 220;
    let a = nRef_current ? nRef_current.offsetHeight : 200;
    let menu_x = menu.x;
    let menu_y = menu.y;
    if (menu_x + r + 8 > window.innerWidth) {
      menu_x = Math.max(8, window.innerWidth - r - 8);
    }
    if (menu_y + a + 8 > window.innerHeight) {
      menu_y = Math.max(8, window.innerHeight - a - 8);
    }
    menu_x = Math.max(8, menu_x);
    menu_y = Math.max(8, menu_y);
    setR({
      left: menu_x,
      top: menu_y,
    });
  }, [menu]);
  E.useEffect(() => {
    if (!menu) {
      return;
    }
    let t = (e) => {
      if (!(nRef.current && nRef.current.contains(e.target))) {
        aRef.current?.();
      }
    };
    let r = (e) => {
      if (e.key === `Escape`) {
        aRef.current?.();
      }
    };
    let i = () => aRef.current?.();
    window.addEventListener(`mousedown`, t, true);
    window.addEventListener(`keydown`, r);
    window.addEventListener(`blur`, i);
    window.addEventListener(`resize`, i);
    window.addEventListener(`wheel`, i, {
      passive: true,
    });
    return () => {
      window.removeEventListener(`mousedown`, t, true);
      window.removeEventListener(`keydown`, r);
      window.removeEventListener(`blur`, i);
      window.removeEventListener(`resize`, i);
      window.removeEventListener(`wheel`, i);
    };
  }, [menu]);
  if (menu) {
    return (
      <div
        ref={nRef}
        className={`animate-fade-in fixed z-[100] min-w-[210px] max-w-[300px] rounded-xl border border-white/10 bg-[#1a1a20]/95 p-1.5 text-sm text-white/85 shadow-[0_20px_60px_rgba(0,0,0,0.65)] backdrop-blur-xl`}
        style={{
          left: r.left,
          top: r.top,
        }}
        onContextMenu={(e) => e.preventDefault()}
      >
        {menu.items.map((e, t) => {
          if (!e) {
            return null;
          }
          if (e.header) {
            return (
              <div
                key={`h-${t}`}
                className={`flex items-center gap-1.5 px-2.5 pb-1 pt-2 text-[11px] font-medium uppercase tracking-wide text-white/35`}
              >
                {e.icon ? <e.icon className={`h-3.5 w-3.5`} /> : null}
                {e.label}
              </div>
            );
          }
          let e_icon = e.icon;
          return (
            <div key={`${e.label}-${t}`}>
              {e.separatorBefore ? (
                <div className={`my-1 h-px bg-white/8`} />
              ) : null}
              <button
                type={`button`}
                disabled={e.disabled}
                onClick={() => {
                  if (!e.disabled) {
                    aRef.current?.();
                    e.onClick?.();
                  }
                }}
                className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left transition-colors ${e.disabled ? `cursor-default text-white/25` : e.danger ? `text-rose-300 hover:bg-rose-500/15` : `hover:bg-white/10`}`}
              >
                {e_icon ? (
                  R.jsx(e_icon, {
                    className: `h-4 w-4 shrink-0 opacity-80`,
                  })
                ) : (
                  <span className={`h-4 w-4 shrink-0`} />
                )}
                <span className={`flex-1 truncate`}>{e.label}</span>
              </button>
            </div>
          );
        })}
      </div>
    );
  }
  return null;
}
// ==== [弹窗 · 确认操作] 通用确认对话框，支持 danger 样式。 ====
function ZrComponent({
  open,
  title = `确认操作`,
  message = ``,
  confirmText = `确定`,
  cancelText = `取消`,
  danger = false,
  onConfirm,
  onCancel,
}) {
  let cRef = E.useRef(null);
  E.useEffect(() => {
    if (!open) {
      return;
    }
    let overflow = document.body.style.overflow;
    let n = (e) => {
      if (e.key === `Escape`) {
        e.preventDefault();
        e.stopPropagation();
        onCancel?.();
      } else if (e.key === `Enter`) {
        if (document.activeElement?.dataset?.role === `cancel`) {
          return;
        }
        e.preventDefault();
        onConfirm?.();
      }
    };
    window.addEventListener(`keydown`, n, true);
    let r = setTimeout(() => cRef.current?.focus(), 30);
    return () => {
      window.removeEventListener(`keydown`, n, true);
      clearTimeout(r);
      document.body.style.overflow = overflow;
    };
  }, [open, onConfirm, onCancel]);
  if (open) {
    return (
      <div
        className={`fixed inset-0 z-[110] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm`}
        onMouseDown={(e) => {
          if (e.target === e.currentTarget) {
            onCancel?.();
          }
        }}
      >
        <div
          className={`animate-rise-in w-full max-w-[400px] rounded-2xl border border-white/10 bg-[#16161b] p-5 shadow-[0_30px_90px_rgba(0,0,0,0.7)]`}
        >
          <div className={`flex items-start gap-3`}>
            <div
              className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${danger ? `bg-rose-500/15 text-rose-300` : `bg-white/10 text-white/80`}`}
            >
              <Se1 className={`h-5 w-5`} />
            </div>
            <div className={`min-w-0 flex-1`}>
              <h3 className={`text-base font-semibold text-white`}>{title}</h3>
              {message ? (
                <p className={`mt-1.5 text-sm leading-relaxed text-white/60`}>
                  {message}
                </p>
              ) : null}
            </div>
          </div>
          <div className={`mt-5 flex justify-end gap-2`}>
            <button
              type={`button`}
              data-role={`cancel`}
              onClick={onCancel}
              className={`rounded-lg bg-white/5 px-4 py-2 text-sm text-white/80 transition-colors hover:bg-white/10`}
            >
              {cancelText}
            </button>
            <button
              type={`button`}
              ref={cRef}
              onClick={onConfirm}
              className={`rounded-lg px-4 py-2 text-sm font-medium text-white shadow-lg transition-transform active:scale-[0.98] ${danger ? `bg-rose-500 hover:bg-rose-400` : `bg-[rgb(var(--accent))] hover:brightness-110`}`}
            >
              {confirmText}
            </button>
          </div>
        </div>
      </div>
    );
  }
  return null;
}
// ==== [弹窗 · 文本输入] 通用输入对话框（例如新建 / 重命名歌单）。 ====
function QrComponent({
  open,
  title = `请输入`,
  initialValue = ``,
  placeholder = ``,
  confirmText = `确定`,
  cancelText = `取消`,
  maxLength = 40,
  onConfirm,
  onCancel,
}) {
  let [l, setL] = E.useState(initialValue);
  let dRef = E.useRef(null);
  E.useEffect(() => {
    if (!open) {
      return;
    }
    setL(initialValue || ``);
    let t = setTimeout(() => {
      let dRef_current = dRef.current;
      if (dRef_current) {
        dRef_current.focus();
        dRef_current.select();
      }
    }, 30);
    return () => clearTimeout(t);
  }, [open, initialValue]);
  E.useEffect(() => {
    if (!open) {
      return;
    }
    let t = (e) => {
      if (e.key === `Escape`) {
        e.stopPropagation();
        onCancel?.();
      }
      if (e.key === `Enter`) {
        e.stopPropagation();
        let t = l.trim();
        if (t) {
          onConfirm?.(t);
        }
      }
    };
    window.addEventListener(`keydown`, t, true);
    return () => window.removeEventListener(`keydown`, t, true);
  }, [open, l, onConfirm, onCancel]);
  if (open) {
    return (
      <div
        className={`fixed inset-0 z-[110] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm`}
        onMouseDown={(e) => {
          if (e.target === e.currentTarget) {
            onCancel?.();
          }
        }}
      >
        <div
          className={`animate-rise-in w-full max-w-[360px] rounded-3xl border border-white/10 bg-[#18181f] p-5 shadow-[0_30px_100px_rgba(0,0,0,0.7)]`}
        >
          <div className={`flex items-center justify-between`}>
            <h3 className={`text-base font-semibold text-white`}>{title}</h3>
            <button
              type={`button`}
              aria-label={`关闭`}
              onClick={onCancel}
              className={`flex h-8 w-8 items-center justify-center rounded-full text-white/50 transition-colors hover:bg-white/10 hover:text-white`}
            >
              <Tt className={`h-4 w-4`} />
            </button>
          </div>
          <input
            ref={dRef}
            value={l}
            maxLength={maxLength}
            placeholder={placeholder}
            onChange={(e) => setL(e.target.value)}
            className={`mt-4 w-full rounded-xl border border-white/10 bg-white/[0.06] px-3.5 py-2.5 text-sm text-white outline-none transition-colors placeholder:text-white/25 focus:border-white/25`}
          />
          <div className={`mt-4 flex justify-end gap-2`}>
            <button
              type={`button`}
              onClick={onCancel}
              className={`rounded-full px-4 py-2 text-sm text-white/65 transition-colors hover:bg-white/10 hover:text-white`}
            >
              {cancelText}
            </button>
            <button
              type={`button`}
              onClick={() => {
                let e = l.trim();
                if (e) {
                  onConfirm?.(e);
                }
              }}
              disabled={!l.trim()}
              className={`rounded-full px-4 py-2 text-sm font-medium text-white shadow-lg transition-transform hover:scale-[1.02] active:scale-95 disabled:opacity-40`}
              style={{
                background: `linear-gradient(135deg, rgb(var(--accent)), rgb(var(--glow)))`,
              }}
            >
              {confirmText}
            </button>
          </div>
        </div>
      </div>
    );
  }
  return null;
}
const $r = window.electronAPI ? window.electronAPI.netease : null;
// ==== [组件 · 网易云扫码] 网易云二维码登录组件：轮询 electronAPI.netease 的二维码状态。 ====
function Ei1Component({ active = true, onSuccess, compact = false }) {
  let [r, setR] = E.useState(`loading`);
  let [a, setA] = E.useState(null);
  let [s, setS] = E.useState(``);
  let lRef = E.useRef(false);
  let uRef = E.useRef(null);
  let dRef = E.useRef(null);
  let fRef = E.useRef(onSuccess);
  fRef.current = onSuccess;
  let p = E.useCallback(() => {
    uRef.current &&= (clearInterval(uRef.current), null);
  }, []);
  let m = E.useCallback(
    (e) => {
      p();
      uRef.current = setInterval(async () => {
        if (lRef.current && $r) {
          try {
            let t = await $r.qrCheck(e);
            if (!lRef.current || dRef.current !== e) {
              return;
            }
            let n = t && t.code;
            switch (n) {
              case 803:
                p();
                if (t.profile) {
                  setR(`success`);
                  fRef.current?.(t.profile);
                } else {
                  setR(`error`);
                  setS(`登录成功但读取账号信息失败，请重试`);
                }
                break;
              case 800:
                p();
                setR(`expired`);
                break;
              default:
                setR(
                  n === 802
                    ? `scanned`
                    : (e) => {
                        if (e === `scanned`) {
                          return `waiting`;
                        }
                        return e;
                      },
                );
            }
          } catch (error) {
            if (!lRef.current || dRef.current !== e) {
              return;
            }
            p();
            setR(`error`);
            setS(
              (error && error.message) || `检查扫码状态失败，请刷新二维码重试`,
            );
          }
        }
      }, 2000);
    },
    [p],
  );
  let h = E.useCallback(async () => {
    p();
    setA(null);
    setS(``);
    setR(`loading`);
    if (!$r) {
      setR(`error`);
      setS(`登录服务不可用`);
    } else {
      try {
        let { key } = await $r.qrKey();
        if (!lRef.current) {
          return;
        }
        let { qrurl, qrimg } = await $r.qrCreate(key);
        if (!lRef.current) {
          return;
        }
        dRef.current = key;
        setA({
          qrurl,
          qrimg,
        });
        setR(`waiting`);
        m(key);
      } catch (error) {
        if (!lRef.current) {
          return;
        }
        setR(`error`);
        setS((error && error.message) || `获取二维码失败`);
      }
    }
  }, [m, p]);
  E.useEffect(() => {
    if (active) {
      lRef.current = true;
      h();
      return () => {
        lRef.current = false;
        p();
      };
    }
  }, [active, h, p]);
  let g = compact ? `h-[172px] w-[172px]` : `h-[216px] w-[216px]`;
  let _ =
    r === `scanned`
      ? `在手机上点「确认登录」`
      : r === `success`
        ? `登录成功，正在同步账号…`
        : r === `expired`
          ? `二维码已过期，点上方按钮刷新`
          : r === `error`
            ? `暂时拿不到二维码`
            : compact
              ? `用网易云音乐 App 扫一扫`
              : `打开网易云音乐 App → 扫一扫 → 扫描二维码`;
  return (
    <div className={`flex flex-col items-center`}>
      <div
        className={`relative flex ${g} items-center justify-center overflow-hidden rounded-2xl bg-white p-2 shadow-inner`}
      >
        {a && a.qrimg && (r === `waiting` || r === `scanned`) ? (
          <img
            src={a.qrimg}
            alt={`登录二维码`}
            draggable={false}
            className={`h-full w-full object-contain`}
          />
        ) : null}
        {r === `loading` && (
          <div className={`flex flex-col items-center gap-2 text-slate-500`}>
            <Je1 className={`h-7 w-7 animate-spin`} />
            <span className={`text-xs`}>{`正在生成二维码…`}</span>
          </div>
        )}
        {r === `scanned` && (
          <div
            className={`absolute inset-0 flex flex-col items-center justify-center gap-1.5 bg-black/70 text-white`}
          >
            <M className={`h-8 w-8 text-emerald-400`} />
            <span className={`text-sm font-medium`}>{`已扫码`}</span>
            <span
              className={`text-[11px] text-white/70`}
            >{`请在手机上确认`}</span>
          </div>
        )}
        {r === `success` && (
          <div
            className={`absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/75 text-white`}
          >
            <M className={`h-8 w-8 text-emerald-400`} />
            <span className={`text-sm font-medium`}>{`登录成功`}</span>
          </div>
        )}
        {r === `expired` && (
          <div
            className={`absolute inset-0 flex flex-col items-center justify-center gap-3 bg-white/95 text-slate-700`}
          >
            <span className={`text-sm font-medium`}>{`二维码已过期`}</span>
            <button
              type={`button`}
              onClick={h}
              className={`flex items-center gap-1.5 rounded-full bg-slate-900 px-4 py-1.5 text-xs text-white transition-colors hover:bg-slate-700`}
            >
              <Tt1 className={`h-3.5 w-3.5`} />
              {`刷新二维码`}
            </button>
          </div>
        )}
        {r === `error` && (
          <div
            className={`flex flex-col items-center gap-1.5 px-3 text-center text-slate-600`}
          >
            <span className={`text-sm font-medium`}>{`二维码加载失败`}</span>
            <span className={`line-clamp-2 text-[11px] text-slate-400`}>
              {s}
            </span>
            <button
              type={`button`}
              onClick={h}
              className={`mt-1 flex items-center gap-1.5 rounded-full bg-slate-900 px-4 py-1.5 text-xs text-white transition-colors hover:bg-slate-700`}
            >
              <Tt1 className={`h-3.5 w-3.5`} />
              {`重试`}
            </button>
          </div>
        )}
      </div>
      <p
        className={`mt-3 text-center text-xs leading-relaxed ${compact ? `max-w-[230px] text-white/45` : `text-white/50`}`}
      >
        {_}
      </p>
    </div>
  );
}
// ==== [弹窗 · 网易云登录] 网易云音乐扫码登录弹窗，内嵌 Ei1Component。 ====
function Ti1Component({ open, onClose, onSuccess }) {
  let rRef = E.useRef(false);
  let iRef = E.useRef(onClose);
  let aRef = E.useRef(onSuccess);
  let oRef = E.useRef(null);
  iRef.current = onClose;
  aRef.current = onSuccess;
  E.useEffect(() => {
    if (!open) {
      return;
    }
    rRef.current = true;
    let t = (e) => {
      if (e.key === `Escape`) {
        e.stopPropagation();
        iRef.current?.();
      }
    };
    window.addEventListener(`keydown`, t, true);
    return () => {
      rRef.current = false;
      if (oRef.current) {
        clearTimeout(oRef.current);
      }
      window.removeEventListener(`keydown`, t, true);
    };
  }, [open]);
  if (open) {
    return (
      <div
        className={`fixed inset-0 z-[105] flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm`}
        onMouseDown={(e) => {
          if (e.target === e.currentTarget) {
            onClose?.();
          }
        }}
      >
        <div
          className={`animate-rise-in relative w-full max-w-[380px] rounded-3xl border border-white/10 bg-[#15151b] p-6 shadow-[0_40px_120px_rgba(0,0,0,0.75)]`}
        >
          <button
            type={`button`}
            aria-label={`关闭`}
            onClick={onClose}
            className={`absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-white/50 transition-colors hover:bg-white/10 hover:text-white`}
          >
            <Tt className={`h-4 w-4`} />
          </button>
          <div className={`flex items-center gap-3`}>
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-xl text-white shadow-lg`}
              style={{
                background: `linear-gradient(135deg, rgb(var(--accent)), rgb(var(--glow)))`,
              }}
            >
              <Pt1 className={`h-5 w-5`} />
            </div>
            <div>
              <h2
                className={`text-lg font-semibold text-white`}
              >{`网易云音乐登录`}</h2>
              <p
                className={`text-xs text-white/45`}
              >{`使用网易云音乐 App 扫码`}</p>
            </div>
          </div>
          <div className={`mt-5 flex justify-center`}>
            <Ei1Component
              active={open}
              onSuccess={(e) => {
                aRef.current?.(e);
                if (oRef.current) {
                  clearTimeout(oRef.current);
                }
                oRef.current = setTimeout(() => {
                  if (rRef.current) {
                    iRef.current?.();
                  }
                }, 500);
              }}
            />
          </div>
          <p
            className={`mt-3 text-center text-[11px] text-white/30`}
          >{`登录信息只保存在本机，用于读取你的歌单与播放音乐`}</p>
        </div>
      </div>
    );
  }
  return null;
}
function ni(e) {
  if (e == null || e === ``) {
    return ``;
  }
  let t = Number(e);
  if (!Number.isFinite(t) || t < 0) {
    return ``;
  }
  if (t <= 0) {
    return `0 分钟`;
  }
  let n = t / 3600;
  if (n >= 100) {
    return `${Math.round(n)} 小时`;
  }
  if (n >= 1) {
    return `${n.toFixed(1)} 小时`;
  }
  return `${Math.max(1, Math.round(t / 60))} 分钟`;
}
function ri(acct) {
  if (acct.vip && acct.vip.label) {
    return acct.vip.label;
  }
  let t = acct.account && acct.account.profile;
  if (t) {
    if ((t.vipType || 0) >= 100) {
      return `SVIP`;
    }
    if ((t.vipType || 0) > 0) {
      return `VIP`;
    }
    return `普通用户`;
  }
  return ``;
}
const ii = {
  qq: {
    name: `QQ音乐`,
    badge: `Q`,
    bg: `linear-gradient(135deg,#22c55e,#0ea5e9)`,
  },
  qishui: {
    name: `汽水音乐`,
    badge: `汽`,
    bg: `linear-gradient(135deg,#a3e635,#14b8a6)`,
  },
};
function Ai1Component({ label, active }) {
  if (label) {
    return (
      <span
        className={`shrink-0 rounded px-1.5 py-0.5 text-[10px] font-semibold leading-none ${active === `yt` ? `bg-amber-400/20 text-amber-300` : active === `ext` ? `bg-sky-400/15 text-sky-300` : `bg-white/10 text-white/55`}`}
      >
        {label}
      </span>
    );
  }
  return null;
}
function Oi1Component({ label, bg: background }) {
  return (
    <div
      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-bold text-black/75 shadow-sm`}
      style={{
        background,
      }}
    >
      {label}
    </div>
  );
}
// ==== [弹窗 · 账号面板] 顶部「已登录 N 个平台」面板：查看 / 登录 / 退出 / 刷新各平台账号。 ====
function Si1Component({
  acct,
  providers,
  onNeteaseLogin,
  onProviderLogin,
  onProviderLogout,
  onLogout,
  onRefresh,
  onSupport,
}) {
  let [c, setC] = E.useState(false);
  let uRef = E.useRef(null);
  E.useEffect(() => {
    if (!c) {
      return;
    }
    let e = (e) => {
      if (
        !(
          uRef.current &&
          e.target instanceof Node &&
          uRef.current.contains(e.target)
        )
      ) {
        setC(false);
      }
    };
    let t = (e) => {
      if (e.key === `Escape`) {
        setC(false);
      }
    };
    document.addEventListener(`pointerdown`, e, true);
    window.addEventListener(`keydown`, t);
    return () => {
      document.removeEventListener(`pointerdown`, e, true);
      window.removeEventListener(`keydown`, t);
    };
  }, [c]);
  let d = !!(acct.account && acct.account.checked && acct.account.loggedIn);
  acct.account && acct.account.profile;
  let vipLabel = d ? ri(acct) : ``;
  let listenText = d ? ni(acct.listen && acct.listen.totalSeconds) : ``;
  let m = providers || {};
  let h = E.useMemo(() => {
    let e = [];
    if (d) {
      e.push({
        id: `netease`,
        vipLabel,
        listenText,
      });
    }
    for (let t of [`qq`, `qishui`]) {
      let n = m[t];
      if (n && n.loggedIn) {
        e.push({
          id: t,
          vipLabel: n.vipLabel || `普通用户`,
          listenText: ni(n.listenSeconds),
        });
      }
    }
    return e;
  }, [d, vipLabel, listenText, m]);
  let g = h[0];
  return (
    <div ref={uRef} className={`relative`}>
      <button
        type={`button`}
        onClick={() => {
          let e = !c;
          setC(e);
          if (e) {
            onRefresh?.();
          }
        }}
        aria-haspopup={`menu`}
        aria-expanded={c}
        title={h.length ? `查看已登录的音乐平台` : `登录音乐平台`}
        className={`flex h-8 items-center gap-1.5 rounded-full px-3 text-[12px] topglass`}
      >
        {g ? (
          <>
            <De1 className={`h-3.5 w-3.5 shrink-0 text-amber-300`} />
            <span
              className={`shrink-0 text-[11px] font-semibold text-white/85`}
            >
              {h.length > 1
                ? `已登录 ${h.length} 个平台`
                : g.vipLabel || `普通用户`}
            </span>
            {h.length === 1 ? (
              <>
                <span className={`text-white/25`}>{`·`}</span>
                <Le1 className={`h-3.5 w-3.5 shrink-0 text-white/45`} />
                <span
                  className={`max-w-[120px] truncate text-[11px] text-white/55`}
                >
                  {g.listenText || `时长未知`}
                </span>
              </>
            ) : null}
          </>
        ) : (
          <>
            <Ne className={`h-3.5 w-3.5`} />
            <span className={`font-medium`}>{`登录`}</span>
          </>
        )}
        <Ie1
          className={`h-3.5 w-3.5 shrink-0 text-white/35 transition-transform ${c ? `rotate-180` : ``}`}
        />
      </button>
      {c ? (
        <div
          role={`menu`}
          className={`animate-rise-in absolute right-0 top-[calc(100%+10px)] z-50 w-[380px] max-w-[calc(100vw-32px)] overflow-hidden rounded-3xl border border-white/12 bg-[#15151d]/95 shadow-[0_30px_90px_rgba(0,0,0,0.68)] backdrop-blur-2xl`}
        >
          <div className={`border-b border-white/[0.07] px-4 pb-2.5 pt-3.5`}>
            <p
              className={`text-[13px] font-semibold text-white/90`}
            >{`音乐账号`}</p>
            <p
              className={`mt-0.5 text-[11px] text-white/35`}
            >{`可同时登录多家平台，在左侧栏切换播放`}</p>
          </div>
          <div className={`max-h-[64vh] overflow-y-auto p-2`}>
            <div
              className={`flex items-center gap-2.5 rounded-2xl px-2 py-2.5 hover:bg-white/[0.04]`}
            >
              <Oi1Component
                label={`易`}
                bg={`linear-gradient(135deg,#fb7185,#e11d48)`}
              />
              <div className={`min-w-0 flex-1`}>
                <p
                  className={`text-[13px] font-medium text-white/90`}
                >{`网易云音乐`}</p>
                {d ? (
                  <div
                    className={`mt-1 flex flex-wrap items-center gap-1.5 text-[11px] text-white/45`}
                  >
                    <Ai1Component
                      label={vipLabel || `普通用户`}
                      active={`yt`}
                    />
                    <Le1 className={`h-3 w-3`} />
                    <span>
                      {listenText ? `累计听歌 ${listenText}` : `听歌时长未知`}
                    </span>
                  </div>
                ) : (
                  <p className={`mt-0.5 text-[11px] text-white/35`}>
                    {acct.account && acct.account.checked
                      ? `未登录`
                      : `正在检查登录状态…`}
                  </p>
                )}
              </div>
              {d ? (
                <button
                  type={`button`}
                  onClick={async () => {
                    setC(false);
                    await onLogout?.();
                  }}
                  className={`flex items-center gap-1 rounded-full bg-white/[0.06] px-2.5 py-1.5 text-[11px] text-white/55 hover:bg-white/10 hover:text-white`}
                >
                  <Fe className={`h-3 w-3`} />
                  {`退出`}
                </button>
              ) : (
                <button
                  type={`button`}
                  onClick={() => {
                    setC(false);
                    onNeteaseLogin?.();
                  }}
                  className={`flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-[11px] font-semibold text-black hover:bg-white/90`}
                >{`登录`}</button>
              )}
            </div>
            {[`qq`, `qishui`].map((e) => {
              let t = ii[e];
              let n = m[e] || {
                checked: false,
                loading: true,
                loggedIn: false,
              };
              return (
                <div
                  key={e}
                  className={`flex items-center gap-2.5 rounded-2xl px-2 py-2.5 hover:bg-white/[0.04]`}
                >
                  <Oi1Component label={t.badge} bg={t.bg} />
                  <div className={`min-w-0 flex-1`}>
                    <p className={`text-[13px] font-medium text-white/90`}>
                      {t.name}
                    </p>
                    {n.loggedIn ? (
                      <div
                        className={`mt-1 flex flex-wrap items-center gap-1.5 text-[11px] text-white/45`}
                      >
                        <Ai1Component
                          label={n.vipLabel || `普通用户`}
                          active={`ext`}
                        />
                        <Le1 className={`h-3 w-3`} />
                        <span>
                          {ni(n.listenSeconds)
                            ? `听歌时长 ${ni(n.listenSeconds)}`
                            : `听歌时长未知`}
                        </span>
                      </div>
                    ) : (
                      <p
                        className={`mt-0.5 flex items-center gap-1 text-[11px] text-white/35`}
                      >
                        {!n.checked || n.loading ? (
                          <>
                            <Je1 className={`h-3 w-3 animate-spin`} />
                            {`正在检查登录状态…`}
                          </>
                        ) : (
                          `未登录`
                        )}
                      </p>
                    )}
                  </div>
                  {n.loggedIn ? (
                    <button
                      type={`button`}
                      onClick={() => {
                        setC(false);
                        onProviderLogout?.(e);
                      }}
                      className={`flex items-center gap-1 rounded-full bg-white/[0.06] px-2.5 py-1.5 text-[11px] text-white/55 hover:bg-white/10 hover:text-white`}
                    >
                      <Fe className={`h-3 w-3`} />
                      {`退出`}
                    </button>
                  ) : (
                    <button
                      type={`button`}
                      disabled={!n.checked || n.loading}
                      onClick={() => {
                        setC(false);
                        onProviderLogin?.(e);
                      }}
                      className={`flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-[11px] font-semibold text-black hover:bg-white/90 disabled:cursor-not-allowed disabled:opacity-40`}
                    >{`登录`}</button>
                  )}
                </div>
              );
            })}
            <button
              type={`button`}
              onClick={() => {
                setC(false);
                onSupport?.();
              }}
              className={`mt-1 flex w-full items-center gap-2.5 rounded-2xl border-t border-white/[0.06] px-2 pb-2.5 pt-3 text-left transition-colors hover:bg-white/[0.06]`}
            >
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-rose-400/80 to-pink-500/80 text-white shadow-sm`}
              >
                <Xe1 className={`h-4 w-4`} />
              </span>
              <span className={`min-w-0 flex-1`}>
                <span
                  className={`block text-[13px] font-medium text-white/90`}
                >{`支持我`}</span>
                <span
                  className={`mt-0.5 block text-[11px] text-white/35`}
                >{`喜欢这个播放器，可以扫码请我喝杯咖啡`}</span>
              </span>
              <span
                className={`support-marquee inline-flex shrink-0 items-center rounded-full bg-[#241c2b] px-2.5 py-1 text-[11px] font-semibold text-white shadow-[0_0_18px_rgba(251,113,133,0.28)]`}
              >{`看看`}</span>
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
// ==== [菜单 · 导入歌曲] 「导入歌曲」下拉菜单：导入文件 / 文件夹、替换曲库、扫描中状态。 ====
function Ci1Component({
  onPickFiles,
  onPickFolder,
  onClear,
  scanning,
  hasTracks,
}) {
  let [a, setA] = E.useState(false);
  let sRef = E.useRef(null);
  E.useEffect(() => {
    if (!a) {
      return;
    }
    let e = (e) => {
      if (sRef.current && !sRef.current.contains(e.target)) {
        setA(false);
      }
    };
    let t = (e) => {
      if (e.key === `Escape`) {
        setA(false);
      }
    };
    window.addEventListener(`mousedown`, e, true);
    window.addEventListener(`keydown`, t);
    return () => {
      window.removeEventListener(`mousedown`, e, true);
      window.removeEventListener(`keydown`, t);
    };
  }, [a]);
  let c = (e, t) =>
    `flex w-full items-center gap-2.5 whitespace-nowrap rounded-xl px-3 py-2 text-left text-[13px] transition-colors disabled:opacity-35 ${t ? `` : `hover:bg-white/[0.08]`}`;
  let l = (e) => {
    setA(false);
    e();
  };
  return (
    <div ref={sRef} className={`relative mt-2 w-full`}>
      <button
        type={`button`}
        onClick={() => setA((e) => !e)}
        disabled={scanning}
        className={`flex w-full items-center justify-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium topglass topglass-import`}
      >
        {scanning ? (
          <Je1 className={`h-4 w-4 animate-spin`} />
        ) : (
          <Ge1 className={`h-4 w-4`} />
        )}
        {scanning ? `正在扫描…` : `导入歌曲`}
        {scanning ? null : (
          <Ie1
            className={`h-3.5 w-3.5 text-white/40 transition-transform ${a ? `rotate-180` : ``}`}
          />
        )}
      </button>
      {a ? (
        <div
          className={`animate-rise-in absolute left-0 top-[calc(100%+8px)] z-40 w-64 overflow-hidden rounded-2xl border border-white/10 bg-[#18181f]/95 p-1.5 shadow-[0_24px_70px_rgba(0,0,0,0.65)] backdrop-blur-2xl`}
        >
          <button
            type={`button`}
            className={`${c()} text-white/85`}
            onClick={() => l(onPickFiles)}
          >
            <Ge1 className={`h-4 w-4 shrink-0 text-white/50`} />
            {`导入歌曲文件`}
            <span
              className={`ml-auto shrink-0 text-[11px] text-white/30`}
            >{`mp3 / flac 等`}</span>
          </button>
          <button
            type={`button`}
            className={`${c()} text-white/85`}
            onClick={() => l(onPickFolder)}
          >
            <Ve1 className={`h-4 w-4 shrink-0 text-white/50`} />
            {`导入文件夹`}
            <span
              className={`ml-auto shrink-0 text-[11px] text-white/30`}
            >{`替换曲库`}</span>
          </button>
          <div className={`my-1 h-px bg-white/[0.06]`} />
          <button
            type={`button`}
            disabled={!hasTracks}
            className={`${c()} text-rose-300/90 ${hasTracks ? `hover:bg-rose-500/10` : ``}`}
            onClick={() => l(onClear)}
          >
            <Ht1 className={`h-4 w-4`} />
            {`清空音乐库`}
          </button>
        </div>
      ) : null}
    </div>
  );
}
// ==== [桥接] preload 通过 contextBridge 暴露的 window.electronAPI（IPC 到主进程）；下面是各平台引用。 ====
const window_electronAPI = window.electronAPI;
function useUi() {
  let [e, setE] = E.useState([]);
  let [n, setN] = E.useState(null);
  let [ready, setReady] = E.useState(false);
  let [o, setO] = E.useState({
    active: false,
    done: 0,
    total: 0,
  });
  let [c, setC] = E.useState(0);
  let uRef = E.useRef(e);
  uRef.current = e;
  let dRef = E.useRef(n);
  dRef.current = n;
  E.useEffect(() => {
    let e = null;
    if (window_electronAPI && window_electronAPI.onScanProgress) {
      e = window_electronAPI.onScanProgress((e) => {
        setO((t) => {
          if (t.active) {
            return {
              active: true,
              done: e.done,
              total: e.total,
            };
          }
          return t;
        });
      });
    }
    (async () => {
      try {
        let e = window_electronAPI
          ? await window_electronAPI.loadCache()
          : null;
        if (e && Array.isArray(e.tracks)) {
          setE(e.tracks.map(Vt));
          setN(e.sourceName || null);
          setC((e) => e + 1);
        }
      } catch {
        B(`读取曲库缓存失败`, `error`);
      } finally {
        setReady(true);
      }
    })();
    return () => {
      if (typeof e === `function`) {
        e();
      }
    };
  }, []);
  let f = E.useCallback(async (e, sourceName) => {
    setE(e);
    setN(sourceName);
    setC((e) => e + 1);
    try {
      if (window_electronAPI && window_electronAPI.updateCache) {
        await window_electronAPI.updateCache({
          tracks: e,
          sourceName,
        });
      }
    } catch {}
  }, []);
  let importFolder = E.useCallback(async () => {
    if (o.active || !window_electronAPI) {
      return;
    }
    let e = await window_electronAPI.pickFolder();
    if (e && !e.canceled && e.path) {
      setO({
        active: true,
        done: 0,
        total: 0,
      });
      try {
        let t = await window_electronAPI.scanPaths({
          dir: e.path,
        });
        if (t && t.error) {
          throw Error(t.error);
        }
        let n = ((t && t.tracks) || []).map(Vt);
        if (n.length === 0) {
          B(`这个文件夹里没有找到可识别的音乐文件`, `info`);
          return;
        }
        await f(n, e.path);
        let r = t && t.failed ? `（${t.failed} 首解析失败）` : ``;
        B(`已导入 ${n.length} 首歌曲${r}`);
      } catch (error) {
        B(`导入失败：${(error && error.message) || `未知错误`}`, `error`);
      } finally {
        setO({
          active: false,
          done: 0,
          total: 0,
        });
      }
    }
  }, [o.active, f]);
  let addPaths = E.useCallback(
    async (e) => {
      let files = (e || []).filter(Boolean);
      if (files.length !== 0 && !o.active && window_electronAPI) {
        setO({
          active: true,
          done: 0,
          total: 0,
        });
        try {
          let e = await window_electronAPI.scanPaths({
            files,
          });
          if (e && e.error) {
            throw Error(e.error);
          }
          let n = ((e && e.tracks) || []).map(Vt);
          if (n.length === 0) {
            B(`没有找到可导入的音乐文件`, `info`);
            return;
          }
          let r = new Map(uRef.current.map((e) => [e.id, e]));
          let i = 0;
          for (let e of n) {
            if (!r.has(e.id)) {
              i += 1;
            }
            r.set(e.id, e);
          }
          await f([...r.values()], dRef.current || `手动添加`);
          B(
            `已添加 ${i} 首歌曲${n.length > i ? `（${n.length - i} 首已存在，已刷新标签）` : ``}`,
          );
        } catch (error) {
          B(`添加失败：${(error && error.message) || `未知错误`}`, `error`);
        } finally {
          setO({
            active: false,
            done: 0,
            total: 0,
          });
        }
      }
    },
    [o.active, f],
  );
  let removeTrack = E.useCallback(
    async (e) => {
      let t = uRef.current.filter((t) => t.id !== e);
      await f(t, dRef.current);
    },
    [f],
  );
  let clearLibrary = E.useCallback(async () => {
    try {
      if (!window_electronAPI) {
        throw Error(`接口不可用`);
      }
      let e = await window_electronAPI.clearCache();
      if (!e || !e.ok) {
        throw Error((e && e.error) || `清理失败`);
      }
      setE([]);
      setN(null);
      setC((e) => e + 1);
      B(`已清空曲库与封面缓存`);
      return true;
    } catch (error) {
      B(`清空失败：${(error && error.message) || `未知错误`}`, `error`);
      return false;
    }
  }, []);
  return {
    tracks: e,
    sourceName: n,
    ready,
    scan: o,
    version: c,
    index: E.useMemo(() => {
      let byId = new Map();
      let byPath = new Map();
      for (let r of e) {
        byId.set(r.id, r);
        if (r.relPath) {
          byPath.set(r.relPath, r);
        }
      }
      return {
        byId,
        byPath,
        version: c,
      };
    }, [e, c]),
    importFolder,
    addPaths,
    removeTrack,
    clearLibrary,
  };
}
const netease = window.electronAPI.netease;
const fi = {
  status: `idle`,
  data: [],
  error: null,
};
function usePi() {
  let [e, setE] = E.useState({
    checked: false,
    loggedIn: false,
    profile: null,
  });
  let [n, setN] = E.useState(fi);
  let [liked, setLiked] = E.useState(fi);
  let [albums, setAlbums] = E.useState(fi);
  let [podcasts, setPodcasts] = E.useState(fi);
  let [vip, setVip] = E.useState(null);
  let [listen, setListen] = E.useState(null);
  let mRef = E.useRef(null);
  let h = E.useCallback(() => {
    setN(fi);
    setLiked(fi);
    setAlbums(fi);
    setPodcasts(fi);
    setVip(null);
    setListen(null);
  }, []);
  let loadExtras = E.useCallback(async (e) => {
    let t = e || (mRef.current && mRef.current.userId);
    if (t) {
      try {
        let e = await netease.extras(t);
        if (!mRef.current || Number(mRef.current.userId) !== Number(t)) {
          return;
        }
        setVip((e && e.vip) || null);
        setListen((e && e.listen) || null);
      } catch {}
    }
  }, []);
  let handleExpired = E.useCallback(() => {
    mRef.current = null;
    setE({
      checked: true,
      loggedIn: false,
      profile: null,
    });
    h();
    B(`网易云登录已过期，请重新登录`, `error`);
  }, [h]);
  let loadPlaylists = E.useCallback(async () => {
    let e = mRef.current && mRef.current.userId;
    if (e) {
      setN({
        status: `loading`,
        data: [],
        error: null,
      });
      try {
        let t = await netease.playlists(e);
        setN({
          status: `ready`,
          data: Array.isArray(t) ? t : [],
          error: null,
        });
      } catch (error) {
        if (error && error.needLogin) {
          handleExpired();
        }
        setN({
          status: `error`,
          data: [],
          error: (error && error.message) || `加载失败`,
        });
      }
    }
  }, [handleExpired]);
  let loadLiked = E.useCallback(async () => {
    let e = mRef.current && mRef.current.userId;
    if (e) {
      setLiked({
        status: `loading`,
        data: [],
        error: null,
      });
      try {
        let t = await netease.liked(e);
        let data = (Array.isArray(t) ? t : [])
          .map((e) => Wt(e))
          .filter(Boolean);
        setLiked({
          status: `ready`,
          data,
          error: null,
        });
      } catch (error) {
        if (error && error.needLogin) {
          handleExpired();
        }
        setLiked({
          status: `error`,
          data: [],
          error: (error && error.message) || `加载失败`,
        });
      }
    }
  }, [handleExpired]);
  let loadAlbums = E.useCallback(async () => {
    setAlbums({
      status: `loading`,
      data: [],
      error: null,
    });
    try {
      let e = await netease.albums();
      setAlbums({
        status: `ready`,
        data: Array.isArray(e) ? e : [],
        error: null,
      });
    } catch (error) {
      if (error && error.needLogin) {
        handleExpired();
      }
      setAlbums({
        status: `error`,
        data: [],
        error: (error && error.message) || `加载失败`,
      });
    }
  }, [handleExpired]);
  let loadPodcasts = E.useCallback(async () => {
    setPodcasts({
      status: `loading`,
      data: [],
      error: null,
    });
    try {
      let e = await netease.podcasts();
      setPodcasts({
        status: `ready`,
        data: Array.isArray(e) ? e : [],
        error: null,
      });
    } catch (error) {
      if (error && error.needLogin) {
        handleExpired();
      }
      setPodcasts({
        status: `error`,
        data: [],
        error: (error && error.message) || `加载失败`,
      });
    }
  }, [handleExpired]);
  let loadAll = E.useCallback(() => {
    loadPlaylists();
    loadLiked();
    loadAlbums();
    loadPodcasts();
  }, [loadPlaylists, loadLiked, loadAlbums, loadPodcasts]);
  E.useEffect(() => {
    let e = true;
    (async () => {
      try {
        let n = await netease.account();
        if (!e) {
          return;
        }
        if (n && n.loggedIn && n.profile) {
          mRef.current = n.profile;
          setE({
            checked: true,
            loggedIn: true,
            profile: n.profile,
          });
          if (n.extras) {
            setVip(n.extras.vip || null);
            setListen(n.extras.listen || null);
          } else {
            loadExtras(n.profile.userId);
          }
          loadAll();
        } else {
          setE({
            checked: true,
            loggedIn: false,
            profile: null,
          });
        }
      } catch {
        if (e) {
          setE({
            checked: true,
            loggedIn: false,
            profile: null,
          });
        }
      }
    })();
    return () => {
      e = false;
    };
  }, [loadAll, loadExtras]);
  E.useEffect(() => {
    if (!e.loggedIn) {
      return;
    }
    let t = () => {
      if (document.visibilityState !== `hidden`) {
        loadExtras();
      }
    };
    let n = window.setInterval(t, 30000);
    window.addEventListener(`focus`, t);
    document.addEventListener(`visibilitychange`, t);
    return () => {
      window.clearInterval(n);
      window.removeEventListener(`focus`, t);
      document.removeEventListener(`visibilitychange`, t);
    };
  }, [e.loggedIn, loadExtras]);
  let handleLoginSuccess = E.useCallback(
    (profile) => {
      if (profile) {
        mRef.current = profile;
        setE({
          checked: true,
          loggedIn: true,
          profile,
        });
        h();
        loadAll();
        loadExtras(profile.userId);
        B(`已登录：${profile.nickname || `网易云用户`}`);
      }
    },
    [loadAll, loadExtras, h],
  );
  let logout = E.useCallback(async () => {
    try {
      await netease.logout();
    } catch {}
    mRef.current = null;
    setE({
      checked: true,
      loggedIn: false,
      profile: null,
    });
    h();
    B(`已退出网易云账号`);
  }, [h]);
  return {
    account: e,
    vip,
    listen,
    playlists: n,
    liked,
    albums,
    podcasts,
    createdPlaylists: n.data.filter(
      (e) => !e.subscribed && Number(e.specialType) !== 5,
    ),
    subscribedPlaylists: n.data.filter((e) => e.subscribed),
    likedPlaylist: n.data.find((e) => Number(e.specialType) === 5) || null,
    loadExtras,
    loadPlaylists,
    loadLiked,
    loadAlbums,
    loadPodcasts,
    loadAll,
    handleLoginSuccess,
    handleExpired,
    logout,
  };
}
const mi = window.electronAPI ? window.electronAPI.providers : null;
const hi = () => ({
  checked: false,
  loading: false,
  loggedIn: false,
  nickname: ``,
  avatarUrl: ``,
  vipLabel: ``,
  listenSeconds: null,
  error: null,
});
const gi = {
  status: `idle`,
  data: [],
  error: null,
};
const _i = () => ({
  liked: {
    ...gi,
  },
  playlists: {
    ...gi,
  },
});
function useVi() {
  let [accounts, setAccounts] = E.useState({
    qq: hi(),
    qishui: hi(),
  });
  let [lists, setLists] = E.useState({
    qq: _i(),
    qishui: _i(),
  });
  let loadAccount = E.useCallback(async (e, n = false) => {
    if (mi) {
      setAccounts((t) => ({
        ...t,
        [e]: n
          ? {
              ...t[e],
              error: null,
            }
          : {
              ...t[e],
              loading: true,
              error: null,
            },
      }));
      try {
        let n = await mi.account(e);
        setAccounts((t) => ({
          ...t,
          [e]: {
            ...hi(),
            ...n,
            checked: true,
            loading: false,
            error: null,
          },
        }));
      } catch (error) {
        setAccounts((t) => ({
          ...t,
          [e]: {
            ...t[e],
            checked: true,
            loading: false,
            error: (error && error.message) || `登录状态检查失败`,
          },
        }));
      }
    }
  }, []);
  E.useEffect(() => {
    loadAccount(`qq`);
    loadAccount(`qishui`);
  }, [loadAccount]);
  E.useEffect(() => {
    let e = () => {
      if (document.visibilityState !== `hidden`) {
        loadAccount(`qq`, true);
        loadAccount(`qishui`, true);
      }
    };
    let t = window.setInterval(e, 30000);
    window.addEventListener(`focus`, e);
    document.addEventListener(`visibilitychange`, e);
    return () => {
      window.clearInterval(t);
      window.removeEventListener(`focus`, e);
      document.removeEventListener(`visibilitychange`, e);
    };
  }, [loadAccount]);
  let a = E.useCallback((e) => {
    setLists((t) => ({
      ...t,
      [e]: _i(),
    }));
  }, []);
  return {
    accounts,
    lists,
    loadAccount,
    loadLiked: E.useCallback(async (e) => {
      setLists((t) => ({
        ...t,
        [e]: {
          ...t[e],
          liked: {
            ...t[e].liked,
            status: `loading`,
            error: null,
          },
        },
      }));
      try {
        let t = await mi.liked(e);
        setLists((n) => ({
          ...n,
          [e]: {
            ...n[e],
            liked: {
              status: `ready`,
              data: Array.isArray(t) ? t : [],
              error: null,
            },
          },
        }));
        return t;
      } catch (error) {
        let i = (error && error.message) || `加载失败`;
        setLists((t) => ({
          ...t,
          [e]: {
            ...t[e],
            liked: {
              ...t[e].liked,
              status: `error`,
              error: i,
            },
          },
        }));
        if (error && error.needLogin) {
          setAccounts((t) => ({
            ...t,
            [e]: {
              ...hi(),
              checked: true,
            },
          }));
          B(
            `${e === `qq` ? `QQ音乐` : `汽水音乐`}登录已过期，请重新登录`,
            `error`,
          );
        }
        throw error;
      }
    }, []),
    loadPlaylists: E.useCallback(async (e) => {
      setLists((t) => ({
        ...t,
        [e]: {
          ...t[e],
          playlists: {
            ...t[e].playlists,
            status: `loading`,
            error: null,
          },
        },
      }));
      try {
        let t = await mi.playlists(e);
        setLists((n) => ({
          ...n,
          [e]: {
            ...n[e],
            playlists: {
              status: `ready`,
              data: Array.isArray(t) ? t : [],
              error: null,
            },
          },
        }));
        return t;
      } catch (error) {
        let i = (error && error.message) || `加载失败`;
        setLists((t) => ({
          ...t,
          [e]: {
            ...t[e],
            playlists: {
              ...t[e].playlists,
              status: `error`,
              error: i,
            },
          },
        }));
        if (error && error.needLogin) {
          setAccounts((t) => ({
            ...t,
            [e]: {
              ...hi(),
              checked: true,
            },
          }));
          B(
            `${e === `qq` ? `QQ音乐` : `汽水音乐`}登录已过期，请重新登录`,
            `error`,
          );
        }
        throw error;
      }
    }, []),
    loadPlaylistTracks: E.useCallback(
      async (e, t, n) => mi.playlistTracks(e, t, n),
      [],
    ),
    logout: E.useCallback(
      async (e) => {
        try {
          await mi.logout(e);
        } catch {}
        setAccounts((t) => ({
          ...t,
          [e]: {
            ...hi(),
            checked: true,
          },
        }));
        a(e);
        B(`已退出${e === `qq` ? `QQ音乐` : `汽水音乐`}账号`);
      },
      [a],
    ),
  };
}
const yi = window.electronAPI ? window.electronAPI.netease : null;
const bi = window.electronAPI ? window.electronAPI.providers : null;
const xi = [`order`, `random`, `one`];
function Si(lyrics) {
  if (lyrics) {
    if (typeof lyrics === `string`) {
      return lyrics;
    }
    if (Array.isArray(lyrics)) {
      return lyrics.map((e) => {
        if (typeof e === `string`) {
          return e;
        }
        return (e && ((e.syncText && e.syncText.lrc) || e.text || e.lrc)) || ``;
      }).join(`
`);
    }
    return lyrics.syncText?.lrc || lyrics.lrc || lyrics.text || ``;
  }
  return ``;
}
function Ci(e, t) {
  if (!e || e.kind !== `synced` || !t) {
    return e;
  }
  let n = Nn(t);
  if (!n || n.kind !== `synced`) {
    return e;
  }
  let map = new Map();
  for (let e of n.lines) {
    map.set(Math.round((e.time * 1000) / 60), e.text);
  }
  let lines = e.lines.map((e) => ({
    ...e,
    tr: map.get(Math.round((e.time * 1000) / 60)) || null,
  }));
  return {
    ...e,
    lines,
  };
}
function wi(e) {
  if (!e) {
    return null;
  }
  let t = [];
  for (let n of String(e).split(/\r?\n/)) {
    let e = /^\[(\d+),\d+\](.*)$/.exec(n.trim());
    if (!e) {
      continue;
    }
    let r = e[2]
      .replace(/<[^>]*>/g, ``)
      .replace(/\\n/g, ` `)
      .trim();
    if (r) {
      t.push({
        time: Number(e[1]) / 1000,
        text: r,
        tr: null,
      });
    }
  }
  if (t.length) {
    t.sort((e, t) => e.time - t.time);
    return {
      kind: `synced`,
      lines: t,
    };
  }
  return null;
}
function useTi({ libraryReady, index, qualityBySource = {} }) {
  let [r, setR] = E.useState([]);
  let [a, setA] = E.useState(-1);
  let [s, setS] = E.useState(`order`);
  let [l, setL] = E.useState(0.8);
  let [d, setD] = E.useState(false);
  let [playing, setPlaying] = E.useState(false);
  let [h, setH] = E.useState(false);
  let [currentTime, setCurrentTime] = E.useState(0);
  let [y, setY] = E.useState(0);
  let [lyrics, setLyrics] = E.useState(null);
  let [ee, setEe] = E.useState(null);
  let [w, setW] = E.useState(0);
  let [streamQuality, setStreamQuality] = E.useState(null);
  let O = E.useMemo(() => {
    let audio = new Audio();
    audio.preload = `auto`;
    return audio;
  }, []);
  let kRef = E.useRef(r);
  let ARef = E.useRef(a);
  let neRef = E.useRef(s);
  let reRef = E.useRef(qualityBySource);
  let ieRef = E.useRef(qualityBySource);
  let aeRef = E.useRef(l);
  let oeRef = E.useRef(d);
  let jRef = E.useRef(0);
  let MRef = E.useRef(0);
  let NRef = E.useRef(false);
  let seRef = E.useRef(0);
  let ceRef = E.useRef(false);
  let leRef = E.useRef(0);
  let ueRef = E.useRef(null);
  let deRef = E.useRef(index);
  deRef.current = index;
  let feRef = E.useRef(new Set());
  E.useEffect(() => {
    kRef.current = r;
  }, [r]);
  E.useEffect(() => {
    ARef.current = a;
  }, [a]);
  E.useEffect(() => {
    neRef.current = s;
  }, [s]);
  E.useEffect(() => {
    aeRef.current = l;
  }, [l]);
  E.useEffect(() => {
    oeRef.current = d;
  }, [d]);
  let currentTrack = a >= 0 && a < r.length ? r[a] : null;
  let meRef = E.useRef(currentTrack);
  meRef.current = currentTrack;
  E.useEffect(() => {
    reRef.current = qualityBySource;
    if (!ceRef.current) {
      ieRef.current = qualityBySource;
      return;
    }
    let e = ieRef.current || {};
    ieRef.current = qualityBySource;
    let meRef_current = meRef.current;
    if (
      meRef_current &&
      `source` in meRef_current &&
      (e[meRef_current.source] || ``) !==
        (qualityBySource[meRef_current.source] || ``)
    ) {
      MRef.current = jRef.current || 0;
      NRef.current = !O.paused;
      setW((e) => e + 1);
    }
  }, [qualityBySource, O]);
  E.useEffect(() => {
    O.volume = Math.min(1, Math.max(0, l));
    O.muted = d;
  }, [O, l, d]);
  let P = E.useCallback(() => {
    if (ceRef.current) {
      try {
        let e = kRef.current;
        let currentIndex = ARef.current;
        Rt(`player`, {
          refs: e.map((e) => Gt(e)),
          currentIndex,
          currentTime: Math.round((jRef.current || 0) * 10) / 10,
          playMode: neRef.current,
          shuffleSeen: [...feRef.current],
          repeat: neRef.current === `one` ? `one` : `off`,
          shuffle: neRef.current === `random`,
          volume: aeRef.current,
          muted: oeRef.current,
          savedAt: Date.now(),
        });
        leRef.current = Date.now();
      } catch {}
    }
  }, []);
  E.useEffect(() => {
    if (!libraryReady || ceRef.current) {
      return;
    }
    ceRef.current = true;
    let t = Lt(`player`, null);
    let n = [];
    let r = -1;
    let a = 0;
    let s = `order`;
    let l = zt() ?? 0.8;
    let d = false;
    let p = [];
    if (t && typeof t === `object`) {
      if (Array.isArray(t.shuffleSeen)) {
        p = t.shuffleSeen.filter(
          (e) => typeof e === `string` || typeof e === `number`,
        );
      }
      if (Array.isArray(t.refs)) {
        let e = 0;
        let i = Number.isFinite(t.currentIndex) ? t.currentIndex : 0;
        for (let r = 0; r < t.refs.length; r += 1) {
          let ref = t.refs[r];
          if (
            ref &&
            (ref.source === `apple` ||
              String(ref.id || ``).startsWith(`apple:`))
          ) {
            if (r < i) {
              e += 1;
            }
            continue;
          }
          let o = z(ref, deRef.current);
          if (o) {
            n.push(o);
          } else if (r < i) {
            e += 1;
          }
        }
        if (n.length > 0) {
          r = Math.min(Math.max(0, i - e), n.length - 1);
        }
      }
      if (Number.isFinite(t.currentTime) && t.currentTime >= 0) {
        a = t.currentTime;
      }
      if (xi.includes(t.playMode)) {
        s = t.playMode;
      } else if (t.repeat === `one`) {
        s = `one`;
      } else if (t.shuffle) {
        s = `random`;
      }
      if (Number.isFinite(t.volume)) {
        l = Math.min(1, Math.max(0, t.volume));
      }
      if (typeof t.muted === `boolean`) {
        d = t.muted;
      }
    }
    kRef.current = n;
    ARef.current = r;
    jRef.current = n.length ? a : 0;
    neRef.current = s;
    aeRef.current = l;
    oeRef.current = d;
    feRef.current = new Set(p);
    MRef.current = n.length ? a : 0;
    NRef.current = false;
    setR(n);
    setA(r);
    setS(s);
    setL(l);
    setD(d);
    setCurrentTime(n.length ? a : 0);
    setY((n.length && r >= 0 && n[r].duration) || 0);
    setW((e) => e + 1);
  }, [libraryReady]);
  E.useEffect(() => {
    if (s === `random` && currentTrack) {
      feRef.current.add(currentTrack.id);
    }
  }, [s, currentTrack]);
  E.useEffect(() => {
    if (!ceRef.current) {
      return;
    }
    let e = setTimeout(() => P(), 250);
    return () => clearTimeout(e);
  }, [r, a, s, l, d, P]);
  E.useEffect(() => {
    let e = () => P();
    window.addEventListener(`beforeunload`, e);
    return () => {
      window.removeEventListener(`beforeunload`, e);
      e();
    };
  }, [P]);
  E.useEffect(() => {
    let e = () => setPlaying(true);
    let t = () => {
      setPlaying(false);
      P();
    };
    let n = () => {
      jRef.current = O.currentTime || 0;
      setCurrentTime(jRef.current);
      if (Date.now() - leRef.current > 5000) {
        P();
      }
    };
    let r = () => {
      if (Number.isFinite(O.duration) && O.duration > 0) {
        setY(O.duration);
      }
      setH(false);
    };
    let i = () => setH(true);
    let a = () => setH(false);
    let o = () => {
      let meRef_current = meRef.current;
      if (
        meRef_current &&
        meRef_current.source === `netease` &&
        meRef_current.neteaseId &&
        yi &&
        typeof yi.scrobble === `function`
      ) {
        let t = Math.round(
          Number.isFinite(O.duration) && O.duration > 0
            ? O.duration
            : meRef_current.duration || 0,
        );
        if (t > 0) {
          yi.scrobble(meRef_current.neteaseId, t).catch(() => {});
        }
      }
      if (ueRef.current) {
        ueRef.current(true);
      }
    };
    let s = () => {
      if (!O.src) {
        return;
      }
      let meRef_current = meRef.current;
      setH(false);
      setPlaying(false);
      setEe(`音频文件读取失败`);
      B(
        `播放失败：${(meRef_current && meRef_current.title) || `未知歌曲`}（文件可能已移动或被删除）`,
        `error`,
      );
    };
    let c = window.setInterval(() => {
      if (O.paused || O.seeking) {
        return;
      }
      let e = O.currentTime || 0;
      if (!(Math.abs(e - jRef.current) < 0.04)) {
        jRef.current = e;
        setCurrentTime(e);
      }
    }, 100);
    O.addEventListener(`play`, e);
    O.addEventListener(`pause`, t);
    O.addEventListener(`timeupdate`, n);
    O.addEventListener(`loadedmetadata`, r);
    O.addEventListener(`durationchange`, r);
    O.addEventListener(`canplay`, a);
    O.addEventListener(`playing`, a);
    O.addEventListener(`waiting`, i);
    O.addEventListener(`ended`, o);
    O.addEventListener(`error`, s);
    return () => {
      window.clearInterval(c);
      O.removeEventListener(`play`, e);
      O.removeEventListener(`pause`, t);
      O.removeEventListener(`timeupdate`, n);
      O.removeEventListener(`loadedmetadata`, r);
      O.removeEventListener(`durationchange`, r);
      O.removeEventListener(`canplay`, a);
      O.removeEventListener(`playing`, a);
      O.removeEventListener(`waiting`, i);
      O.removeEventListener(`ended`, o);
      O.removeEventListener(`error`, s);
    };
  }, [O, P]);
  E.useEffect(() => {
    if (!ceRef.current) {
      return;
    }
    let e = kRef.current[a];
    let t = ++seRef.current;
    setEe(null);
    if (!e) {
      O.pause();
      try {
        O.removeAttribute(`src`);
        O.load();
      } catch {}
      setPlaying(false);
      setH(false);
      setLyrics(null);
      setStreamQuality(null);
      setCurrentTime(0);
      setY(0);
      return;
    }
    let NRef_current = NRef.current;
    NRef.current = false;
    setH(true);
    setLyrics(null);
    setStreamQuality(null);
    setY(e.duration || 0);
    let MRef_current = MRef.current;
    MRef.current = 0;
    jRef.current = MRef_current;
    setCurrentTime(MRef_current);
    let i = false;
    (async () => {
      let a = e.src || null;
      let o = null;
      let s = null;
      if (e.source === `netease`) {
        let p = (async () => {
          try {
            let t = await yi.lyric(e.neteaseId);
            return Ci(Nn(t && t.lrc), t && t.tlyric);
          } catch {
            return null;
          }
        })();
        if (!a) {
          let t = reRef.current?.netease || `exhigh`;
          let n = await yi.songUrl(e.neteaseId, t);
          a = n.url;
          s = {
            source: `netease`,
            value: n.level || t,
            br: n.br || 0,
          };
        }
        o = await p;
      } else if (e.source === `qq` || e.source === `qishui`) {
        if (!bi) {
          throw Error(`在线音乐接口不可用`);
        }
        let t = e.providerId || String(e.id || ``).replace(/^(qq|qs):/, ``);
        let p = (async () => {
          try {
            let n = await bi.lyric(e.source, t);
            if (e.source === `qq`) {
              return Ci(Nn(n && n.lyric), n && n.trans);
            }
            return wi(n && n.lyric);
          } catch {
            return null;
          }
        })();
        if (!a) {
          let n =
            reRef.current?.[e.source] ||
            (e.source === `qq` ? `320` : `highest`);
          let r = await bi.songUrl(e.source, t, n);
          a = r.url;
          s = {
            source: e.source,
            value: r.quality || n,
            br: r.bitrate || r.br || 0,
          };
          if (r.preview) {
            B(
              `《${e.title || e.name || `这首歌`}》目前只提供试听片段（平台仅返回了试听地址）`,
              `info`,
            );
          }
        }
        o = await p;
      } else {
        let t = e.lyrics;
        if (
          t &&
          typeof t === `object` &&
          !Array.isArray(t) &&
          Array.isArray(t.lines)
        ) {
          o =
            t.kind === `synced`
              ? {
                  kind: `synced`,
                  lines: t.lines
                    .filter((e) => e && Number.isFinite(Number(e.time)))
                    .map((e) => ({
                      time: Number(e.time),
                      text: String(e.text || ``),
                      tr: e.tr || null,
                    })),
                }
              : t.kind === `plain`
                ? {
                    kind: `plain`,
                    lines: t.lines.map((e) => {
                      if (typeof e === `string`) {
                        return e;
                      }
                      return String((e && e.text) || ``);
                    }),
                  }
                : null;
        } else if (
          t &&
          typeof t === `object` &&
          !Array.isArray(t) &&
          t.kind === `plain` &&
          typeof t.text === `string`
        ) {
          o = {
            kind: `plain`,
            lines: t.text
              .split(/\r?\n/)
              .map((e) => e.trim())
              .filter(Boolean),
          };
        } else {
          let t = Si(e.lyrics);
          o = t ? Nn(t) : null;
        }
      }
      if (!(i || t !== seRef.current)) {
        setLyrics(o);
        setStreamQuality(
          s
            ? {
                trackId: e.id,
                ...s,
              }
            : null,
        );
        if (!a) {
          throw Error(`没有可播放的音频地址`);
        }
        O.src = a;
        O.load();
        if (MRef_current > 0) {
          try {
            O.currentTime = MRef_current;
          } catch {
            MRef.current = MRef_current;
          }
        }
        if (NRef_current) {
          try {
            await O.play();
          } catch (error) {
            if (t !== seRef.current) {
              return;
            }
            if (error && error.name === `AbortError`) {
              setH(false);
              return;
            }
            setPlaying(false);
            let r = (error && error.message) || `播放失败`;
            setEe(r);
            B(`播放失败：${e.title}（${r}）`, `error`);
          }
        } else {
          setPlaying(false);
        }
        if (t === seRef.current) {
          setH(false);
        }
      }
    })().catch((n) => {
      if (i || t !== seRef.current) {
        return;
      }
      let r = (n && n.message) || `无法播放这首歌`;
      setEe(r);
      setH(false);
      setPlaying(false);
      setLyrics(null);
      setStreamQuality(null);
      B(`无法播放：${e.title}（${r}）`, `error`);
    });
    return () => {
      i = true;
    };
  }, [O, a, w]);
  E.useEffect(() => {
    let e = () => {
      let MRef_current = MRef.current;
      if (MRef_current > 0) {
        MRef.current = 0;
        try {
          O.currentTime = MRef_current;
        } catch {}
      }
    };
    O.addEventListener(`loadedmetadata`, e);
    return () => O.removeEventListener(`loadedmetadata`, e);
  }, [O]);
  let seek = E.useCallback(
    (e) => {
      let t = Number.isFinite(O.duration) && O.duration > 0 ? O.duration : y;
      let n = Math.min(Math.max(0, e), t || 0);
      try {
        O.currentTime = n;
      } catch {}
      jRef.current = n;
      setCurrentTime(n);
      P();
    },
    [O, y, P],
  );
  let seekBy = E.useCallback(
    (e) => {
      seek((jRef.current || 0) + e);
    },
    [seek],
  );
  let playAt = E.useCallback((e, t = {}) => {
    let kRef_current = kRef.current;
    if (!(e < 0 || e >= kRef_current.length)) {
      MRef.current = t.startTime || 0;
      NRef.current = true;
      ARef.current = e;
      setA(e);
      setW((e) => e + 1);
    }
  }, []);
  let playTrack = E.useCallback((e, t) => {
    if (!e) {
      return;
    }
    if (Array.isArray(t) && t.length > 0) {
      let n = t;
      let r = n.findIndex((t) => t.id === e.id);
      if (r < 0) {
        r = 0;
      }
      kRef.current = n;
      ARef.current = r;
      setR(n);
      setA(r);
      MRef.current = 0;
      NRef.current = true;
      setW((e) => e + 1);
      return;
    }
    let kRef_current = kRef.current;
    let r = kRef_current.findIndex((t) => t.id === e.id);
    if (r >= 0) {
      MRef.current = 0;
      NRef.current = true;
      ARef.current = r;
      setA(r);
      setW((e) => e + 1);
      return;
    }
    let a = [...kRef_current, e];
    kRef.current = a;
    ARef.current = a.length - 1;
    setR(a);
    setA(a.length - 1);
    MRef.current = 0;
    NRef.current = true;
    setW((e) => e + 1);
  }, []);
  let playList = E.useCallback(
    (e, t = 0) => {
      let n = Array.isArray(e) ? e.filter(Boolean) : [];
      if (n.length === 0) {
        return;
      }
      let r = Math.min(Math.max(0, t), n.length - 1);
      if (neRef.current === `random`) {
        let originalFirst = n[0];
        for (let t = n.length - 1; t > 0; t -= 1) {
          let r = Math.floor(Math.random() * (t + 1));
          [n[t], n[r]] = [n[r], n[t]];
        }
        if (n.length > 1 && n[0].id === originalFirst.id) {
          let t = 1 + Math.floor(Math.random() * (n.length - 1));
          [n[0], n[t]] = [n[t], n[0]];
        }
        r = 0;
      }
      feRef.current = new Set();
      if (neRef.current === `random`) {
        feRef.current.add(n[r].id);
      }
      kRef.current = n;
      ARef.current = r;
      jRef.current = 0;
      setR(n);
      setA(r);
      MRef.current = 0;
      NRef.current = true;
      setW((e) => e + 1);
      P();
    },
    [P],
  );
  let togglePlay = E.useCallback(() => {
    let kRef_current = kRef.current;
    if (meRef.current) {
      if (O.paused) {
        O.play().catch((e) => {
          if (!(e && e.name === `AbortError`)) {
            B(`播放失败：${(e && e.message) || `未知错误`}`, `error`);
          }
        });
      } else {
        O.pause();
      }
    } else if (kRef_current.length > 0) {
      playAt(0);
    }
  }, [O, playAt]);
  let next = E.useCallback(
    (e = false) => {
      let kRef_current = kRef.current;
      let ARef_current = ARef.current;
      if (kRef_current.length === 0) {
        return;
      }
      let neRef_current = neRef.current;
      if (e && neRef_current === `one`) {
        try {
          O.currentTime = 0;
        } catch {}
        O.play().catch(() => {});
        return;
      }
      let i;
      if (neRef_current === `random`) {
        let r = feRef.current;
        if (kRef_current[ARef_current]) {
          r.add(kRef_current[ARef_current].id);
        }
        let a = [];
        for (let e = 0; e < kRef_current.length; e += 1) {
          if (e !== ARef_current) {
            if (!r.has(kRef_current[e].id)) {
              a.push(e);
            }
          }
        }
        if (a.length === 0) {
          if (e) {
            setPlaying(false);
            jRef.current = 0;
            setCurrentTime(0);
            P();
          } else {
            B(`队列里的歌都随机播放过了，点「播放全部」重新开始`, `info`);
          }
          return;
        }
        i = a[Math.floor(Math.random() * a.length)];
        r.add(kRef_current[i].id);
      } else {
        i = ARef_current + 1;
        if (i >= kRef_current.length) {
          if (e && neRef_current === `order`) {
            setPlaying(false);
            jRef.current = 0;
            setCurrentTime(0);
            P();
            return;
          }
          i = 0;
        }
      }
      MRef.current = 0;
      NRef.current = true;
      ARef.current = i;
      setA(i);
      setW((e) => e + 1);
    },
    [O, P],
  );
  ueRef.current = next;
  let prev = E.useCallback(() => {
    let kRef_current = kRef.current;
    let ARef_current = ARef.current;
    if (kRef_current.length === 0) {
      return;
    }
    if ((jRef.current || 0) > 3) {
      seek(0);
      return;
    }
    let n = ARef_current <= 0 ? kRef_current.length - 1 : ARef_current - 1;
    MRef.current = 0;
    NRef.current = true;
    ARef.current = n;
    setA(n);
    setW((e) => e + 1);
  }, [seek]);
  let cyclePlayMode = E.useCallback(() => {
    setS((e) => xi[(xi.indexOf(e) + 1) % xi.length]);
  }, []);
  let setVolume = E.useCallback((e) => {
    let t = Math.min(1, Math.max(0, e));
    setL(t);
    try {
      localStorage.setItem(`music-player:volume`, String(t));
    } catch {}
    if (t > 0) {
      setD(false);
    }
  }, []);
  let toggleMute = E.useCallback(() => setD((e) => !e), []);
  let addToQueue = E.useCallback((e) => {
    let t = (Array.isArray(e) ? e : [e]).filter(Boolean);
    if (t.length === 0) {
      return;
    }
    let kRef_current = kRef.current;
    let r = new Set(kRef_current.map((e) => e.id));
    let a = t.filter((e) => !r.has(e.id));
    if (a.length === 0) {
      B(`歌曲已在播放队列中`, `info`);
      return;
    }
    let s = [...kRef_current, ...a];
    kRef.current = s;
    setR(s);
    if (ARef.current < 0) {
      setA(0);
      setW((e) => e + 1);
    }
    B(`已加入播放队列 ${a.length} 首`);
  }, []);
  let removeFromQueue = E.useCallback(
    (e) => {
      let kRef_current = kRef.current;
      if (e < 0 || e >= kRef_current.length) {
        return;
      }
      let n = e === ARef.current;
      let r = kRef_current.filter((t, n) => n !== e);
      kRef.current = r;
      setR(r);
      if (r.length === 0) {
        O.pause();
        try {
          O.removeAttribute(`src`);
          O.load();
        } catch {}
        ARef.current = -1;
        setA(-1);
        setPlaying(false);
        setH(false);
        setCurrentTime(0);
        setY(0);
        setLyrics(null);
        setStreamQuality(null);
      } else if (n) {
        let t = Math.min(e, r.length - 1);
        NRef.current = false;
        MRef.current = 0;
        ARef.current = t;
        setA(t);
        setW((e) => e + 1);
      } else if (e < ARef.current) {
        let e = ARef.current - 1;
        ARef.current = e;
        setA(e);
      }
    },
    [O],
  );
  let clearQueue = E.useCallback(() => {
    O.pause();
    try {
      O.removeAttribute(`src`);
      O.load();
    } catch {}
    kRef.current = [];
    ARef.current = -1;
    feRef.current = new Set();
    jRef.current = 0;
    MRef.current = 0;
    setR([]);
    setA(-1);
    setPlaying(false);
    setH(false);
    setCurrentTime(0);
    setY(0);
    setLyrics(null);
    setStreamQuality(null);
  }, [O]);
  let Ee = E.useCallback(
    (e) => {
      let kRef_current = kRef.current;
      let n = [];
      let r = -1;
      let a = 0;
      let s = false;
      kRef_current.forEach((t, i) => {
        if (t.source !== `local` || e(t)) {
          if (i === ARef.current) {
            r = n.length;
          }
          n.push(t);
        } else if (i < ARef.current) {
          a += 1;
        } else if (i === ARef.current) {
          s = true;
        }
      });
      if (n.length !== kRef_current.length || r !== ARef.current) {
        kRef.current = n;
        setR(n);
        if (n.length === 0) {
          clearQueue();
        } else if (s) {
          let e = Math.min(Math.max(0, ARef.current - a), n.length - 1);
          NRef.current = false;
          MRef.current = 0;
          ARef.current = e;
          setA(e);
          setW((e) => e + 1);
        } else {
          if (r >= 0 && r !== ARef.current) {
            ARef.current = r;
            setA(r);
          }
        }
      }
    },
    [clearQueue],
  );
  return {
    queue: r,
    currentTrack,
    currentIndex: a,
    playMode: s,
    volume: l,
    muted: d,
    playing,
    loading: h,
    currentTime,
    duration: y,
    lyrics,
    error: ee,
    streamQuality,
    playTrack,
    playList,
    playAt,
    togglePlay,
    next,
    prev,
    seek,
    seekBy,
    setVolume,
    toggleMute,
    cyclePlayMode,
    addToQueue,
    removeFromQueue,
    clearQueue,
    removeLocalTracks: E.useCallback(
      (e) => {
        let t = new Set(e);
        Ee((e) => !t.has(e.id));
      },
      [Ee],
    ),
  };
}
function useEi(coverUrl, t) {
  let n = () => {
    if (!coverUrl && !t) {
      return mr;
    }
    return hr(t || coverUrl || `music`);
  };
  let [r, setR] = E.useState(n);
  E.useEffect(() => {
    let r = true;
    setR(n());
    if (coverUrl) {
      Or(coverUrl, t).then((e) => {
        if (r) {
          setR(e);
        }
      });
    }
    return () => {
      r = false;
    };
  }, [coverUrl, t]);
  return r;
}
const Di = 600000;
const map_1 = new Map();
function useKi(e) {
  let songId = (e && e.source === `netease` && Number(e.neteaseId)) || 0;
  let n = window.electronAPI && window.electronAPI.netease;
  let [r, setR] = E.useState(() => ({
    songId: 0,
    url: null,
  }));
  E.useEffect(() => {
    let e = true;
    if (!songId || !n || typeof n.dynamicCover !== `function`) {
      setR({
        songId,
        url: null,
      });
      return;
    }
    let r = map_1.get(songId);
    if (r && Date.now() - r.fetchedAt < Di) {
      setR({
        songId,
        url: r.url,
      });
    } else {
      setR({
        songId,
        url: null,
      });
      n.dynamicCover(songId)
        .then((n) => {
          let r = n && typeof n.url === `string` && n.url ? n.url : null;
          map_1.set(songId, {
            url: r,
            fetchedAt: Date.now(),
          });
          if (e) {
            setR({
              songId,
              url: r,
            });
          }
        })
        .catch(() => {
          map_1.set(songId, {
            url: null,
            fetchedAt: Date.now(),
          });
          if (e) {
            setR({
              songId,
              url: null,
            });
          }
        });
      return () => {
        e = false;
      };
    }
  }, [songId, n]);
  if (r.songId === songId) {
    return r.url;
  }
  return null;
}
const window_electronAPI_1 = window.electronAPI;
const ji = window_electronAPI_1 && window_electronAPI_1.netease;
function Mi(e) {
  if (e) {
    if (e.source === `local`) {
      if (e.type === `playlist`) {
        return `local:playlist:${e.id}`;
      }
      return `local:${e.type}:${e.key}`;
    }
    return `${e.source}:${e.type}:${e.id}`;
  }
  return ``;
}
function Ni(e) {
  if (e && typeof e.clientX === `number` && (e.clientX || e.clientY)) {
    return {
      x: e.clientX,
      y: e.clientY,
    };
  }
  let t =
    e && e.currentTarget && e.currentTarget.getBoundingClientRect
      ? e.currentTarget.getBoundingClientRect()
      : null;
  if (t) {
    return {
      x: Math.round(t.right),
      y: Math.round(t.bottom),
    };
  }
  return {
    x: Math.round(window.innerWidth / 2),
    y: 120,
  };
}
// ==== [根组件] PiComponent：应用入口，管理本地曲库、平台账号、当前播放、队列、视图和全局弹窗。 ====
function PiComponent() {
  let e = E.useMemo(() => {
    let e = Lt(`ui`, {});
    if (e && typeof e === `object`) {
      return e;
    }
    return {};
  }, []);
  let [t, setT] = E.useState(e.sidebarOpen !== false);
  let [r, setR] = E.useState(e.sidebarMode === `account` ? `account` : `local`);
  let [a, setA] = E.useState(
    [`netease`, `qq`, `qishui`, `multisource`].includes(e.musicProvider)
      ? e.musicProvider
      : `netease`,
  );
  let [s, setS] = E.useState(() => {
    if (zn.includes(e.musicProvider)) {
      return e.musicProvider;
    }
    return `netease`;
  });
  let [l, setL] = E.useState(() => Xn());
  let [d, setD] = E.useState(null);
  let [p, setP] = E.useState(() => ({
    tab: [`tracks`, `albums`, `artists`, `playlists`].includes(e.tab)
      ? e.tab
      : `tracks`,
    query: typeof e.query === `string` ? e.query : ``,
    sort: typeof e.sort === `string` ? e.sort : `default`,
  }));
  let [h, setH] = E.useState(() => ({
    tab: [`liked`, `created`, `albums`].includes(e.accountTab)
      ? e.accountTab
      : `liked`,
    query: typeof e.accountQuery === `string` ? e.accountQuery : ``,
    sections: {
      liked: true,
      subscribed: true,
      podcasts: true,
      ...(e.accountSections && typeof e.accountSections === `object`
        ? e.accountSections
        : {}),
    },
  }));
  E.useEffect(() => {
    Rt(`ui`, {
      sidebarOpen: t,
      sidebarMode: r,
      musicProvider: a,
      tab: p.tab,
      query: p.query,
      sort: p.sort,
      accountTab: h.tab,
      accountQuery: h.query,
      accountSections: h.sections,
    });
  }, [t, r, a, p.tab, p.query, p.sort, h.tab, h.query, h.sections]);
  let library = useUi();
  let localPlaylists = useXt();
  let acct = usePi();
  let b = useVi();
  let { accounts, lists, loadAccount } = b;
  let qualityBySource = E.useMemo(() => Zn(l, acct.vip), [l, acct.vip]);
  let qualityOptions = E.useMemo(
    () => Jn(s, s === `netease` ? acct.vip : accounts[s]),
    [s, acct.vip, accounts],
  );
  let quality = qualityOptions.some((e) => e.value === qualityBySource[s])
    ? qualityBySource[s]
    : Gn[s] || qualityOptions[0]?.value || `exhigh`;
  let player = useTi({
    libraryReady: library.ready,
    index: library.index,
    qualityBySource,
  });
  let onQualityChange = E.useCallback(
    (e) => {
      setL((t) => {
        let n = {
          ...t,
          [s]: e,
        };
        Qn(n);
        return n;
      });
    },
    [s],
  );
  E.useEffect(() => {
    if (zn.includes(a)) {
      setS(a);
    }
  }, [a]);
  E.useEffect(() => {
    let e = player.currentTrack?.source;
    if (e && zn.includes(e)) {
      setS(e);
    }
  }, [player.currentTrack]);
  let [O, setO] = E.useState(null);
  let [A, setA_1] = E.useState(false);
  let [open, setOpen] = E.useState(false);
  let [ae, setAe] = E.useState(false);
  let [HengPlaylistOpen, HengSetPlaylistOpen] = E.useState(false);
  let [j, setJ] = E.useState(null);
  let [N, setN] = E.useState(null);
  let [ce, setCe] = E.useState(null);
  let [ue, setUe] = E.useState(false);
  let feRef = E.useRef(0);
  let peRef = E.useRef(null);
  let [me, setMe] = E.useState(true);
  let he = E.useCallback(async () => {
    let e = window_electronAPI_1 && window_electronAPI_1.window;
    if (e) {
      try {
        let t = await e.toggleFullscreen();
        if (typeof t === `boolean`) {
          setMe(t);
        }
      } catch {}
    }
  }, []);
  E.useEffect(() => {
    let e = window_electronAPI_1 && window_electronAPI_1.window;
    if (!e) {
      return;
    }
    let t = true;
    e.isFullscreen()
      .then((e) => {
        if (t) {
          setMe(!!e);
        }
      })
      .catch(() => {});
    let n = e.onFullscreenChange((e) => setMe(!!e));
    return () => {
      t = false;
      if (n) {
        n();
      }
    };
  }, []);
  E.useEffect(() => {
    if (!t) {
      return;
    }
    let e = (e) => {
      let peRef_current = peRef.current;
      if (
        !(
          peRef_current &&
          e.target instanceof Node &&
          peRef_current.contains(e.target)
        )
      ) {
        setT(false);
      }
    };
    document.addEventListener(`pointerdown`, e, true);
    return () => document.removeEventListener(`pointerdown`, e, true);
  }, [t]);
  let F = E.useMemo(() => {
    if (!O || O.source !== `local`) {
      return null;
    }
    if (O.type === `album`) {
      let e = Qt(library.tracks).find((e) => e.key === O.key);
      if (e) {
        return {
          exists: true,
          tracks: e.tracks,
        };
      }
      return {
        exists: false,
        tracks: [],
      };
    }
    if (O.type === `artist`) {
      let e = $t(library.tracks).find((e) => e.key === O.key);
      if (e) {
        return {
          exists: true,
          tracks: e.tracks,
        };
      }
      return {
        exists: false,
        tracks: [],
      };
    }
    if (O.type === `playlist`) {
      let e = localPlaylists.playlists.find((e) => e.id === O.id);
      if (e) {
        return {
          exists: true,
          tracks: Yt(e, library.index),
        };
      }
      return {
        exists: false,
        tracks: [],
      };
    }
    return {
      exists: false,
      tracks: [],
    };
  }, [O, library.tracks, library.index, localPlaylists.playlists]);
  E.useEffect(() => {
    if (O && O.source === `local` && F && !F.exists) {
      setO(null);
    }
  }, [O, F]);
  let I = O ? Mi(O) : ``;
  let geRef = E.useRef(acct);
  geRef.current = acct;
  let _eRef = E.useRef(new Map());
  let [ye, setYe] = E.useState(0);
  let [L, setL_1] = E.useState(null);
  E.useEffect(() => {
    _eRef.current.clear();
    if (acct.account.checked && !acct.account.loggedIn) {
      setO((e) => {
        if (e && e.source === `netease`) {
          return null;
        }
        return e;
      });
    }
  }, [
    acct.account.checked,
    acct.account.loggedIn,
    acct.account.profile && acct.account.profile.userId,
  ]);
  E.useEffect(() => {
    if (!O || O.source === `local`) {
      setL_1(null);
      return;
    }
    let e = Mi(O);
    if (_eRef.current.has(e)) {
      setL_1({
        key: e,
        status: `ready`,
        tracks: _eRef.current.get(e),
        error: null,
      });
      return;
    }
    let t = true;
    setL_1({
      key: e,
      status: `loading`,
      tracks: [],
      error: null,
    });
    (async () => {
      try {
        let n = geRef.current;
        let r = [];
        if (O.source === `netease`) {
          if (O.type === `liked`) {
            if (n.liked && n.liked.status === `ready`) {
              r = n.liked.data;
            } else {
              let e = n.account.profile && n.account.profile.userId;
              if (!e) {
                throw Error(`需要登录网易云账号`);
              }
              r = ((await ji.liked(e)) || []).map((e) => Wt(e)).filter(Boolean);
            }
          } else if (O.type === `playlist`) {
            r = ((await ji.playlistTracks(O.id)) || [])
              .map((e) => Wt(e))
              .filter(Boolean);
          } else if (O.type === `album`) {
            let e = await ji.albumTracks(O.id);
            r = ((e && e.songs) || []).map((e) => Wt(e)).filter(Boolean);
          } else {
            if (O.type === `podcast`) {
              r = ((await ji.radioPrograms(O.id, O.name)) || [])
                .map((e) => Wt(e))
                .filter(Boolean);
            }
          }
        } else {
          if (O.source === `qq` || O.source === `qishui`) {
            if (O.type === `liked`) {
              r = (await b.loadLiked(O.source)) || [];
            } else if (O.type === `playlist`) {
              r =
                (await b.loadPlaylistTracks(O.source, O.id, O.ownerId || ``)) ||
                [];
            }
          }
        }
        if (!t) {
          return;
        }
        _eRef.current.set(e, r);
        setL_1({
          key: e,
          status: `ready`,
          tracks: r,
          error: null,
        });
      } catch (error) {
        if (!t) {
          return;
        }
        if (
          O.source === `netease` &&
          error &&
          error.needLogin &&
          geRef.current &&
          geRef.current.handleExpired
        ) {
          geRef.current.handleExpired();
        }
        setL_1({
          key: e,
          status: `error`,
          tracks: [],
          error: (error && error.message) || `加载失败`,
        });
      }
    })();
    return () => {
      t = false;
    };
  }, [I, ye]);
  E.useEffect(() => {
    if (!O || (O.source !== `qq` && O.source !== `qishui`)) {
      return;
    }
    let e = accounts[O.source];
    if (e && e.checked && !e.loggedIn) {
      _eRef.current.clear();
      setO(null);
    }
  }, [O, accounts]);
  let Se = !!(L && L.key === I);
  let Ce = !!(O && O.source !== `local`);
  let we = O
    ? O.source === `local`
      ? (F && F.tracks) || []
      : Se
        ? L.tracks
        : []
    : [];
  let Ee = Ce && (!Se || L.status === `loading`);
  let Oe = Ce && Se && L.status === `error` ? L.error : null;
  let onRetry = E.useCallback(() => {
    if (O) {
      _eRef.current.delete(Mi(O));
      setYe((e) => e + 1);
    }
  }, [O]);
  let coverUrl = O
    ? O.coverUrl || (we[0] && we[0].coverUrl) || null
    : (player.currentTrack && player.currentTrack.coverUrl) || null;
  let je = O
    ? O.name
    : player.currentTrack
      ? `${player.currentTrack.title}|${player.currentTrack.artist}`
      : `music`;
  let MeRef = E.useRef(null);
  let dynamicCoverUrl = useKi(O ? null : player.currentTrack);
  let Pe = useEi(coverUrl, je);
  E.useEffect(() => {
    let document_documentElement = document.documentElement;
    document_documentElement.style.setProperty(
      `--accent-r`,
      String(Pe.primary[0]),
    );
    document_documentElement.style.setProperty(
      `--accent-g`,
      String(Pe.primary[1]),
    );
    document_documentElement.style.setProperty(
      `--accent-b`,
      String(Pe.primary[2]),
    );
    document_documentElement.style.setProperty(
      `--accent2-r`,
      String(Pe.secondary[0]),
    );
    document_documentElement.style.setProperty(
      `--accent2-g`,
      String(Pe.secondary[1]),
    );
    document_documentElement.style.setProperty(
      `--accent2-b`,
      String(Pe.secondary[2]),
    );
    document_documentElement.style.setProperty(`--glow-r`, String(Pe.glow[0]));
    document_documentElement.style.setProperty(`--glow-g`, String(Pe.glow[1]));
    document_documentElement.style.setProperty(`--glow-b`, String(Pe.glow[2]));
  }, [Pe]);
  let Fe = E.useCallback(() => {
    if (library.tracks.length === 0) {
      B(`还没有本地音乐，先导入歌曲`, `info`);
    } else {
      player.playList(library.tracks, 0);
    }
  }, [library.tracks, player]);
  let onOpenCollection_1 = E.useCallback(
    (e, t) => {
      if (e === `album`) {
        setO({
          source: `local`,
          type: `album`,
          key: t.key,
          name: t.name,
          subtitle: t.artist,
          coverUrl: t.coverUrl || null,
          trackCount: t.count || 0,
        });
      } else if (e === `artist`) {
        setO({
          source: `local`,
          type: `artist`,
          key: t.key,
          name: t.name,
          subtitle: t.albumCount ? `${t.albumCount} 张专辑` : `本地曲库歌手`,
          coverUrl: t.coverUrl || null,
          trackCount: t.count || 0,
        });
      } else if (e === `playlist`) {
        let e = Yt(t, library.index)[0] || null;
        setO({
          source: `local`,
          type: `playlist`,
          id: t.id,
          name: t.name,
          subtitle: `自创歌单`,
          coverUrl: e ? e.coverUrl : null,
          trackCount: t.trackIds.length,
        });
      }
    },
    [library.index],
  );
  let onOpenCollection = E.useCallback((e) => {
    setO(e);
  }, []);
  let Be = E.useCallback(
    async (e) => {
      await library.removeTrack(e.id);
      player.removeLocalTracks([e.id]);
      for (let t of localPlaylists.playlists) {
        if (t.trackIds.includes(e.id)) {
          localPlaylists.removeFromPlaylist(t.id, e.id);
        }
      }
      B(`已从曲库移除「${e.title}」`);
    },
    [library, localPlaylists, player],
  );
  let onTrackMore = E.useCallback(
    (e, t, n, r) => {
      let i = Ni(e);
      let a = [];
      a.push({
        label: `播放`,
        icon: Ye,
        onClick: () => player.playTrack(t, n),
      });
      a.push({
        label: `加入播放队列`,
        icon: De,
        onClick: () => player.addToQueue([t]),
      });
      a.push({
        header: `添加到自创歌单`,
        separatorBefore: true,
      });
      for (let e of localPlaylists.playlists) {
        a.push({
          label: e.name,
          icon: Te,
          onClick: () => localPlaylists.addToPlaylist(e.id, [t]),
        });
      }
      a.push({
        label: `新建歌单并添加`,
        icon: Ze,
        onClick: () =>
          setCe({
            title: `新建自创歌单`,
            initialValue: ``,
            placeholder: `给新歌单起个名字`,
            confirmText: `创建并添加`,
            onConfirm: (e) => localPlaylists.createPlaylist(e, [t]),
          }),
      });
      if (r && r.source === `local` && r.type === `playlist`) {
        a.push({
          label: `从歌单中移除`,
          icon: Tt,
          separatorBefore: true,
          onClick: () => {
            localPlaylists.removeFromPlaylist(r.id, t.id);
            B(`已从歌单移除「${t.title}」`);
          },
        });
      }
      if (t.source === `local`) {
        a.push({
          label: `在文件夹中显示`,
          icon: Ve1,
          separatorBefore: true,
          onClick: () => {
            if (window_electronAPI_1 && window_electronAPI_1.showInFolder) {
              window_electronAPI_1.showInFolder(t.relPath);
            }
          },
        });
        a.push({
          label: `从曲库移除`,
          icon: Ht1,
          danger: true,
          onClick: () =>
            setN({
              title: `从曲库移除`,
              message: `「${t.title}」将从曲库中移除，磁盘上的音乐文件不受影响。`,
              confirmText: `移除`,
              danger: true,
              onConfirm: () => Be(t),
            }),
        });
      }
      setJ({
        x: i.x,
        y: i.y,
        items: a,
      });
    },
    [localPlaylists, player, Be],
  );
  let onPlaylistMore = E.useCallback(
    (e, t) => {
      let n = Ni(e);
      setJ({
        x: n.x,
        y: n.y,
        items: [
          {
            label: `打开歌单`,
            icon: Te,
            onClick: () => onOpenCollection_1(`playlist`, t),
          },
          {
            label: `播放全部`,
            icon: Ye,
            onClick: () => {
              let e = Yt(t, library.index);
              if (e.length === 0) {
                B(`歌单里还没有歌曲`, `info`);
              } else {
                player.playList(e, 0);
              }
            },
          },
          {
            label: `重命名`,
            onClick: () =>
              setCe({
                title: `重命名歌单`,
                initialValue: t.name,
                placeholder: `歌单名称`,
                confirmText: `保存`,
                onConfirm: (e) => localPlaylists.renamePlaylist(t.id, e),
              }),
          },
          {
            label: `删除歌单`,
            icon: Ht1,
            danger: true,
            separatorBefore: true,
            onClick: () =>
              setN({
                title: `删除歌单`,
                message: `确定删除歌单「${t.name}」吗？歌单里的歌曲不会从曲库中移除。`,
                confirmText: `删除`,
                danger: true,
                onConfirm: () => {
                  localPlaylists.deletePlaylist(t.id);
                  setO((e) => {
                    if (
                      e &&
                      e.source === `local` &&
                      e.type === `playlist` &&
                      e.id === t.id
                    ) {
                      return null;
                    }
                    return e;
                  });
                },
              }),
          },
        ],
      });
    },
    [library.index, localPlaylists, onOpenCollection_1, player],
  );
  let onPickFiles = E.useCallback(async () => {
    if (!window_electronAPI_1) {
      return;
    }
    let e = await window_electronAPI_1.pickFiles();
    if (e && !e.canceled && e.paths && e.paths.length) {
      await library.addPaths(e.paths);
    }
  }, [library]);
  let onClear = E.useCallback(() => {
    if (library.tracks.length !== 0) {
      setN({
        title: `清空音乐库`,
        message: `将清空 ${library.tracks.length} 首本地歌曲的曲库记录和封面缓存。自创歌单里的线上歌曲会保留，本地歌曲会从歌单移除。磁盘上的音乐文件不受影响。`,
        confirmText: `清空`,
        danger: true,
        onConfirm: async () => {
          let e = library.tracks.map((e) => e.id);
          if (await library.clearLibrary()) {
            localPlaylists.removeLocalTracks(e);
            if (e.length) {
              player.removeLocalTracks(e);
            }
            setO((e) => {
              if (e && e.source === `local`) {
                return null;
              }
              return e;
            });
          }
        },
      });
    }
  }, [library, localPlaylists, player]);
  E.useEffect(() => {
    let e = (e) => {
      let t = e.dataTransfer && e.dataTransfer.types;
      if (t) {
        return Array.from(t).includes(`Files`);
      }
      return false;
    };
    let t = (t) => {
      if (e(t)) {
        t.preventDefault();
        feRef.current += 1;
        setUe(true);
      }
    };
    let n = (t) => {
      if (e(t)) {
        t.preventDefault();
        if (t.dataTransfer) {
          t.dataTransfer.dropEffect = `copy`;
        }
      }
    };
    let r = (t) => {
      if (e(t)) {
        feRef.current = Math.max(0, feRef.current - 1);
        if (feRef.current === 0) {
          setUe(false);
        }
      }
    };
    let i = (t) => {
      if (!e(t)) {
        return;
      }
      t.preventDefault();
      feRef.current = 0;
      setUe(false);
      let n = Array.from((t.dataTransfer && t.dataTransfer.files) || [])
        .map(
          (e) =>
            window_electronAPI_1 &&
            window_electronAPI_1.getPathForFile &&
            window_electronAPI_1.getPathForFile(e),
        )
        .filter(Boolean);
      if (n.length > 0) {
        library.addPaths(n);
      }
    };
    window.addEventListener(`dragenter`, t);
    window.addEventListener(`dragover`, n);
    window.addEventListener(`dragleave`, r);
    window.addEventListener(`drop`, i);
    return () => {
      window.removeEventListener(`dragenter`, t);
      window.removeEventListener(`dragover`, n);
      window.removeEventListener(`dragleave`, r);
      window.removeEventListener(`drop`, i);
    };
  }, [library]);
  E.useEffect(() => {
    let e = (e) => {
      let e_target = e.target;
      let r = e_target && e_target.tagName;
      if (
        !(
          r === `INPUT` ||
          r === `TEXTAREA` ||
          r === `SELECT` ||
          (e_target && e_target.isContentEditable)
        )
      ) {
        if (e.key === `F11`) {
          e.preventDefault();
          he();
        } else if (!(A || ce || N || j)) {
          if (e.code === `Space`) {
            e.preventDefault();
            player.togglePlay();
          } else if (
            e.code === `ArrowRight` &&
            !e.ctrlKey &&
            !e.metaKey &&
            !e.altKey
          ) {
            player.seekBy(5);
          } else if (
            e.code === `ArrowLeft` &&
            !e.ctrlKey &&
            !e.metaKey &&
            !e.altKey
          ) {
            player.seekBy(-5);
          } else if (e.key === `Escape`) {
            setAe(false);
            HengSetPlaylistOpen(false);
            setT(false);
          }
        }
      }
    };
    window.addEventListener(`keydown`, e);
    return () => window.removeEventListener(`keydown`, e);
  }, [player, A, ce, N, j, he]);
  let activeKey = I;
  let currentTrackId = player.currentTrack ? player.currentTrack.id : null;
  return (
    <div
      className={`relative flex h-screen w-screen overflow-hidden bg-[#0b0b10] text-white`}
    >
      <KrComponent
        palette={Pe}
        coverUrl={coverUrl}
        videoRef={MeRef}
        flowing={!!dynamicCoverUrl && !O}
        detail={!!O}
      />
      {O ? null : (
        <div
          className={`app-glass-layer pointer-events-none absolute inset-0 z-[1]`}
          aria-hidden={`true`}
        />
      )}
      <div
        ref={peRef}
        className={`no-drag absolute left-0 top-0 z-40 h-full w-[300px] overflow-hidden transition-transform duration-300 ease-out ${t ? `translate-x-0` : `pointer-events-none -translate-x-full`}`}
        aria-hidden={!t}
        inert={!t}
      >
        <Kt1Component
          mode={r}
          onModeChange={setR}
          onCollapse={() => setT(false)}
        >
          {r === `local` ? (
            <On1Component
              library={library}
              localPlaylists={localPlaylists}
              view={p}
              onViewChange={(e) =>
                setP((t) => ({
                  ...t,
                  ...e,
                }))
              }
              activeKey={activeKey}
              currentTrackId={currentTrackId}
              playing={player.playing}
              onPlayTrack={(e, t) => player.playTrack(e, t)}
              onTrackMore={onTrackMore}
              onOpenCollection={onOpenCollection_1}
              onPlaylistMore={onPlaylistMore}
              onPlayAll={Fe}
              hengImportMenu=<Ci1Component
                onPickFiles={onPickFiles}
                onPickFolder={library.importFolder}
                onClear={onClear}
                scanning={library.scan.active}
                hasTracks={library.tracks.length > 0}
              />
            />
          ) : (
            <div className={`flex min-h-0 flex-1 flex-col`}>
              <Mn1Component
                provider={a}
                onChange={(e) => {
                  if (e !== a) {
                    setA(e);
                    if (e === `multisource`) {
                      let e = player.currentTrack?.source;
                      if (e && zn.includes(e)) {
                        setS(e);
                      }
                    }
                    if (O) {
                      setO(null);
                    }
                  }
                }}
                logged={{
                  netease: !!(acct.account.checked && acct.account.loggedIn),
                  qq: !!(accounts.qq && accounts.qq.loggedIn),
                  qishui: !!(accounts.qishui && accounts.qishui.loggedIn),
                }}
              />
              {a === `netease` ? (
                <Fn1Component
                  acct={acct}
                  view={h}
                  onViewChange={(e) =>
                    setH((t) => ({
                      ...t,
                      ...e,
                    }))
                  }
                  activeKey={activeKey}
                  onOpenCollection={onOpenCollection}
                  onPlayTrack={(e, t) => player.playTrack(e, t)}
                  onTrackMore={onTrackMore}
                  currentTrackId={currentTrackId}
                  playing={player.playing}
                />
              ) : a === `multisource` ? (
                <Wn1Component
                  localPlaylists={localPlaylists}
                  libraryIndex={library.index}
                  activeKey={activeKey}
                  onOpenCollection={onOpenCollection_1}
                  onPlaylistMore={onPlaylistMore}
                />
              ) : (
                <Vn1Component
                  provider={a}
                  account={accounts[a]}
                  lists={lists[a]}
                  onLoadLiked={b.loadLiked}
                  onLoadPlaylists={b.loadPlaylists}
                  onOpenCollection={onOpenCollection}
                  activeKey={activeKey}
                />
              )}
            </div>
          )}
        </Kt1Component>
      </div>
      <div className={`relative z-10 flex min-w-0 flex-1 flex-col`}>
        <main className={`relative flex min-h-0 flex-1 flex-col`}>
          <div
            className={`flex shrink-0 items-center justify-between gap-3 px-5 pb-1 pt-3`}
          >
            <div
              className={`no-drag flex w-[280px] shrink-0 items-center gap-2`}
            >
              {t ? null : (
                <button
                  type={`button`}
                  aria-label={`展开侧边栏`}
                  title={`展开侧边栏`}
                  onClick={() => setT(true)}
                  className={`flex h-8 w-8 items-center justify-center rounded-full topglass topglass-round`}
                >
                  <Ge className={`h-4 w-4`} />
                </button>
              )}
              <span
                className={`select-none text-[11px] tracking-[0.18em] text-white/25`}
              >
                {O ? `集合` : `正在播放`}
              </span>
            </div>
            <div
              className={`drag-region min-h-8 min-w-8 flex-1 self-stretch`}
              aria-hidden={`true`}
            />
            <div className={`no-drag flex items-center gap-2`}>
              <Si1Component
                acct={acct}
                providers={accounts}
                onRefresh={() => {
                  acct.loadExtras();
                  loadAccount(`qq`, true);
                  loadAccount(`qishui`, true);
                }}
                onNeteaseLogin={() => setA_1(true)}
                onProviderLogin={(e) => setD(e)}
                onSupport={() => setOpen(true)}
                onProviderLogout={async (e) => {
                  await b.logout(e);
                  _eRef.current.clear();
                  setO((t) => {
                    if (t && t.source === e) {
                      return null;
                    }
                    return t;
                  });
                }}
                onLogout={async () => {
                  await acct.logout();
                  _eRef.current.clear();
                }}
              />
              <button
                type={`button`}
                aria-label={`设置`}
                title={`设置`}
                className={`flex h-8 w-8 items-center justify-center rounded-full topglass topglass-round`}
              >
                <svg
                  viewBox={`0 0 24 24`}
                  fill={`none`}
                  stroke={`currentColor`}
                  strokeWidth={1.8}
                  strokeLinecap={`round`}
                  strokeLinejoin={`round`}
                  aria-hidden={`true`}
                  focusable={`false`}
                  className={`h-4 w-4`}
                >
                  <path
                    d={`M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z`}
                  />
                  <circle cx={12} cy={12} r={3} />
                </svg>
              </button>
              {window_electronAPI_1 && window_electronAPI_1.window ? (
                <div className={`ml-1 flex items-center gap-0.5`}>
                  <button
                    type={`button`}
                    aria-label={`最小化`}
                    title={`最小化`}
                    onClick={() => window_electronAPI_1.window.minimize()}
                    className={`flex h-8 w-8 items-center justify-center topglass topglass-round`}
                  >
                    <Ve className={`h-4 w-4`} />
                  </button>
                  <button
                    type={`button`}
                    aria-label={me ? `退出全屏` : `全屏`}
                    title={me ? `退出全屏（F11）` : `全屏（F11）`}
                    onClick={he}
                    className={`flex h-8 w-8 items-center justify-center topglass topglass-round`}
                  >
                    {me ? (
                      <Ze1 className={`h-3.5 w-3.5`} />
                    ) : (
                      <Le className={`h-3.5 w-3.5`} />
                    )}
                  </button>
                  <button
                    type={`button`}
                    aria-label={`关闭`}
                    title={`关闭`}
                    onClick={() => window_electronAPI_1.window.close()}
                    className={`flex h-8 w-8 items-center justify-center topglass topglass-round topglass-close`}
                  >
                    <Tt className={`h-4 w-4`} />
                  </button>
                </div>
              ) : null}
            </div>
          </div>
          <div
            className={`relative flex min-h-0 flex-1 flex-col overflow-hidden`}
          >
            {O ? (
              <Kn1Component
                collection={O}
                tracks={we}
                loading={Ee}
                error={Oe}
                onBack={() => setO(null)}
                onRetry={onRetry}
                onPlayTrack={(e, t) => player.playTrack(e, t)}
                onPlayAll={(e) => player.playList(e, 0)}
                onTrackMore={onTrackMore}
                currentTrackId={currentTrackId}
                playing={player.playing}
              />
            ) : (
              <LnComponent
                player={player}
                hasLocal={library.tracks.length > 0}
                onPlayAllLocal={Fe}
                dynamicCoverUrl={dynamicCoverUrl}
                coverVideoRef={MeRef}
              />
            )}
            {ae || HengPlaylistOpen ? (
              <div
                aria-hidden
                className={`absolute inset-0 z-20`}
                onClick={() => {
                  setAe(false);
                  HengSetPlaylistOpen(false);
                }}
              />
            ) : null}
            <Ir1Component
              open={ae}
              onClose={() => setAe(false)}
              queue={player.queue}
              currentIndex={player.currentIndex}
              playing={player.playing}
              onPlayAt={(e) => player.playAt(e)}
              onRemove={(e) => player.removeFromQueue(e)}
              onClear={player.clearQueue}
            />
            <HengAddToPlaylistPanel
              open={HengPlaylistOpen}
              onClose={() => HengSetPlaylistOpen(false)}
              playlists={localPlaylists.playlists}
              libraryIndex={library.index}
              currentTrack={player.currentTrack}
              onCreatePlaylist={(e) =>
                localPlaylists.createPlaylist(
                  e,
                  player.currentTrack ? [player.currentTrack] : [],
                )
              }
              onAddCurrent={(e) => {
                if (player.currentTrack) {
                  localPlaylists.addToPlaylist(e.id, [player.currentTrack]);
                } else {
                  B(`还没有正在播放的歌曲，先播放一首歌`, `info`);
                }
              }}
              onDeletePlaylist={(playlist) => {
                setN({
                  title: `删除歌单`,
                  message: `确定删除歌单「${playlist.name}」吗？歌单里的歌曲不会从曲库中移除。`,
                  confirmText: `删除`,
                  danger: true,
                  onConfirm: () => {
                    localPlaylists.deletePlaylist(playlist.id);
                    setO((current) => {
                      if (
                        current &&
                        current.source === `local` &&
                        current.type === `playlist` &&
                        current.id === playlist.id
                      ) {
                        return null;
                      }
                      return current;
                    });
                  },
                });
              }}
            />
          </div>
        </main>
        <Rr1Component
          player={player}
          queueOpen={ae}
          onToggleQueue={() => {
            HengSetPlaylistOpen(false);
            setAe((e) => !e);
          }}
          playlistOpen={HengPlaylistOpen}
          onTogglePlaylist={() => {
            setAe(false);
            HengSetPlaylistOpen((e) => !e);
          }}
          onShowNowPlaying={() => setO(null)}
          nowPlayingVisible={!O}
          qualitySource={s}
          quality={quality}
          qualityOptions={qualityOptions}
          onQualityChange={onQualityChange}
        />
      </div>
      {ue ? (
        <div
          className={`pointer-events-none fixed inset-0 z-[120] flex items-center justify-center bg-black/60 backdrop-blur-sm`}
        >
          <div
            className={`flex flex-col items-center gap-3 rounded-3xl border-2 border-dashed border-white/25 bg-white/[0.04] px-16 py-12 text-center`}
          >
            <Ve1 className={`h-10 w-10 text-white/70`} />
            <p
              className={`text-lg font-semibold text-white/90`}
            >{`松开鼠标，把音乐加入曲库`}</p>
            <p
              className={`text-xs text-white/45`}
            >{`支持 mp3 / flac / m4a / wav / ogg 等格式，也可以拖入整个文件夹`}</p>
          </div>
        </div>
      ) : null}
      <Ti1Component
        open={A}
        onClose={() => setA_1(false)}
        onSuccess={acct.handleLoginSuccess}
      />
      <OnComponent open={open} onClose={() => setOpen(false)} />
      <Xn1Component
        provider={d}
        open={!!d}
        onClose={() => setD(null)}
        onSuccess={async (e) => {
          await loadAccount(e);
          _eRef.current.clear();
        }}
      />
      <ZrComponent
        open={!!N}
        title={N ? N.title : ``}
        message={N ? N.message : ``}
        confirmText={N ? N.confirmText : `确定`}
        danger={!!(N && N.danger)}
        onCancel={() => setN(null)}
        onConfirm={async () => {
          let e = N;
          setN(null);
          if (e && e.onConfirm) {
            await e.onConfirm();
          }
        }}
      />
      <QrComponent
        open={!!ce}
        title={ce ? ce.title : `请输入`}
        initialValue={ce ? ce.initialValue : ``}
        placeholder={ce ? ce.placeholder : ``}
        confirmText={ce ? ce.confirmText : `确定`}
        onCancel={() => setCe(null)}
        onConfirm={(e) => {
          let t = ce;
          setCe(null);
          if (t && t.onConfirm) {
            t.onConfirm(e);
          }
        }}
      />
      <XrComponent menu={j} onClose={() => setJ(null)} />
      <YrComponent />
    </div>
  );
}
// ==== [挂载] 把根组件挂到 index.html 的 #root。 ====
Et.createRoot(document.getElementById(`root`)).render(<PiComponent />);
