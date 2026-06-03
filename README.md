# sag-icons

> 状态感知的多色调 SVG 图标库 · Web Components

<div align="center">

[![npm version](https://img.shields.io/npm/v/@jujiuyey/sag-icons.svg)](https://www.npmjs.com/package/@jujiuyey/sag-icons)
[![npm downloads](https://img.shields.io/npm/dm/@jujiuyey/sag-icons.svg)](https://www.npmjs.com/package/@jujiuyey/sag-icons)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

[📚 在线文档](https://jujiuyey.github.io/sag-icons/) · [🎨 图标预览](https://jujiuyey.github.io/sag-icons/icons/nav) · [📦 npm](https://www.npmjs.com/package/@jujiuyey/sag-icons)

</div>

一个 **Web Components** 图标库，专门为"**多色 + 状态感知**"UI 场景设计——侧边栏导航、Tab 栏、激活态指示器。

```tsx
import '@jujiuyey/sag-icons';
import '@jujiuyey/sag-icons/css/svg-icon.css';

<sag-icon name="workbench" />                   {/* 默认灰 */}
<sag-icon name="workbench" class="is-active" /> {/* 激活彩 */}
```

[Lucide]、[IconPark] 是"什么场景都能用"的通用库——我们不是。我们是"**为多色 + 状态场景做对的事**"的专项库。

[Lucide]: https://lucide.dev
[IconPark]: https://iconpark.oceanengine.com

---

## 为什么是 sag-icons

sag-icons 起源于 [geo-matrix-web] 项目内部的侧边栏图标需求。我们发现：

- 通用图标库（Lucide、IconPark）都是**单色**或**静态多色**
- "激活时变彩色"这个需求，通用库要么不支持，要么需要写一堆 CSS
- 跨框架的图标库（`react-lucide` / `vue-lucide`）维护成本高

sag-icons 解决这三点：

- **状态感知的多色调** — `is-active` 类切换颜色，CSS 自动接管
- **CSS 变量驱动** — 6 个变量换肤，不需要 props 传色
- **一个 Web Component 跨所有框架** — 不需要 `react-*` / `vue-*` 多包

[完整差异化分析 →](https://jujiuyey.github.io/sag-icons/guide/introduction)

[geo-matrix-web]: https://github.com

---

## 安装

```bash
npm install @jujiuyey/sag-icons
# 或 pnpm add @jujiuyey/sag-icons
# 或 yarn add @jujiuyey/sag-icons
```

---

## 快速开始

只需引入两样：主入口（注册 `<sag-icon>` 元素）+ CSS（驱动颜色状态）。

### React

```tsx
import '@jujiuyey/sag-icons';
import '@jujiuyey/sag-icons/css/svg-icon.css';

export default function Sidebar() {
  return (
    <nav>
      <sag-icon name="workbench" />
      <sag-icon name="settings" className="is-active" />
    </nav>
  );
}
```

### Vue 3

```vue
<script setup>
import '@jujiuyey/sag-icons';
import '@jujiuyey/sag-icons/css/svg-icon.css';
</script>

<template>
  <sag-icon name="workbench" />
  <sag-icon name="settings" :class="{ 'is-active': isActive }" />
</template>
```

### 原生 HTML / 其他框架

```html
<script type="module">
  import 'https://esm.sh/@jujiuyey/sag-icons';
  import 'https://esm.sh/@jujiuyey/sag-icons/css/svg-icon.css';
</script>

<sag-icon name="workbench"></sag-icon>
<sag-icon name="settings" class="is-active"></sag-icon>
```

> React Router / Vue Router 集成示例见 [在线文档 → 用法](https://jujiuyey.github.io/sag-icons/guide/usage)

---

## 状态切换

sag-icons 的核心特性。`<sag-icon>` 默认显示灰色，添加 `is-active` 类即激活为完整配色：

```html
<sag-icon name="workbench"></sag-icon>                   <!-- 灰色 -->
<sag-icon name="workbench" class="is-active"></sag-icon> <!-- 彩色 -->
```

激活态由你控制——可以接到路由激活、`:hover`、状态机任意来源。

---

## 颜色定制

通过覆盖 6 个 CSS 变量实现换肤：

```css
:root {
  --sag-icon-blue:    #3b82f6;
  --sag-icon-cyan:    #06b6d4;
  --sag-icon-green:   #22c55e;
  --sag-icon-amber:   #f59e0b;
  --sag-icon-white:   #ffffff;
  --sag-icon-default: #9ca3af;  /* 非激活灰色 */
}
```

无需 props、不需要 wrapper 组件，CSS 即真相。

---

## 图标列表

**78 个图标**，分 7 个类别。完整预览与每个图标的代码片段见 [图标浏览页](https://jujiuyey.github.io/sag-icons/icons/nav)：

| 类别 | 数量 | 链接 |
|------|------|------|
| 导航 | 16 | [查看](https://jujiuyey.github.io/sag-icons/icons/nav) |
| 基础界面 | 10 | [查看](https://jujiuyey.github.io/sag-icons/icons/ui) |
| 文件 | 7 | [查看](https://jujiuyey.github.io/sag-icons/icons/files) |
| 编辑操作 | 10 | [查看](https://jujiuyey.github.io/sag-icons/icons/actions) |
| 媒体 | 15 | [查看](https://jujiuyey.github.io/sag-icons/icons/media) |
| 设备 | 12 | [查看](https://jujiuyey.github.io/sag-icons/icons/devices) |
| 状态反馈 | 8 | [查看](https://jujiuyey.github.io/sag-icons/icons/status) |

---

## 我们的取舍

| 我们放弃 | 我们得到 |
|---------|---------|
| 1500+ 图标数量 | 风格聚焦、视觉一致 |
| 4 主题切换（IconPark） | 多色调的深度 |
| 按框架分包的"最佳实践" | 零学习成本 |

---

## 环境要求

- 现代浏览器（Chrome / Firefox / Safari / Edge 最新版）
- React 18+ / Vue 3+ / 任意支持自定义元素的框架
- TypeScript 4.5+（可选，但推荐获得 `<sag-icon>` JSX 类型补全）

---

## Roadmap

- [x] 78 个图标（7 个类别）
- [x] 文档站（Rspress）
- [x] npm 发布
- [ ] 箭头 / 文本格式 / 通讯 / 数据 / 商务 / 天气图标扩展
- [ ] 200+ 图标目标
- [ ] Figma 源文件
- [ ] 图标搜索 API

---

## 贡献

欢迎 PR 新的图标 / 修复 / 文档改进。提交前：

1. `pnpm install`
2. 在 `src/data/` 下新增图标 `.ts` 文件，遵循现有 `data-tone` 风格
3. 在 `src/data/categories.ts` 中加入对应分类
4. `pnpm typecheck && pnpm build:lib`
5. 在 docs 站预览（`pnpm dev`）

图标设计参考现有图标的 `blue/cyan/green/amber/white` 调色板与几何风格。

---

## License

MIT
