---
title: "feat: Create @sag/icons icon library"
type: feat
status: active
date: 2026-06-01
---

# feat: Create @sag/icons Icon Library

## Overview

从 `geo-matrix-web` 的 `src/layout/sidebar/nav-icons.tsx` 抽取自定义 SVG 图标，独立成 `@sag/icons` npm 包，供多项目复用。

## Problem Frame

当前项目中的自定义 SVG 图标硬编码在 `geo-matrix-web` 中，无法被其他项目复用。需要提取为独立库，同时保留现有设计（`data-tone` 多色块、CSS 变量驱动颜色、响应式尺寸）。

## Requirements Trace

- R1. 包名 `@sag/icons`，支持 cjs + esm 双格式
- R2. 直接导入组件的使用方式（`import { WorkbenchIcon } from '@sag/icons'`）
- R3. 保留 `data-tone` 多色块设计，颜色由 CSS 变量驱动
- R4. 响应式尺寸支持（sidebar 折叠时图标放大）
- R5. geo-matrix-web 成功集成新包

## Scope Boundaries

- 仅迁移 `nav-icons.tsx` 中的图标，不新增图标
- 不做按名调用（`<Icon name="workbench" />`），保持直接组件导入
- 不做 npm 发布流程自动化（手动发布）

## Context & Research

### Source File

- `src/layout/sidebar/nav-icons.tsx` — 17 个图标函数 + `SidebarIcon` 基础组件

### Key Design Decisions

| 决策 | 选择 | 理由 |
|------|------|------|
| 包名 | `@sag/icons` | 用户指定 |
| 颜色方案 | CSS 变量 + `currentColor` fallback | 保持多色能力同时支持主题切换 |
| 基础组件名 | `SvgIcon` | 通用命名，区别于业务侧 `SidebarIcon` |
| 构建工具 | Vite | 快，天然支持 cjs + esm 输出 |
| TypeScript | 5.9+ | 与消费侧 geo-matrix-web 一致 |

### Color Token 设计

```css
/* 默认亮色主题 */
--sag-icon-blue: #3b82f6;
--sag-icon-cyan: #06b6d4;
--sag-icon-green: #22c55e;
--sag-icon-amber: #f59e0b;
--sag-icon-white: #ffffff;
```

### High-Level Technical Design

```
sag-icons/
├── src/
│   ├── lib/
│   │   ├── svg-icon.tsx      # 基础封装，承载 data-tone CSS 变量逻辑
│   │   ├── svg-icon.css       # color token 定义
│   │   └── types.ts           # SvgIconProps, IconComponent 类型
│   ├── icons/
│   │   ├── nav/              # 导航类图标
│   │   │   ├── WorkbenchIcon.tsx
│   │   │   ├── ContentIcon.tsx
│   │   │   ├── PrimerIcon.tsx
│   │   │   ├── MonitorIcon.tsx
│   │   │   ├── SettingsIcon.tsx
│   │   │   ├── ModelConfigIcon.tsx
│   │   │   ├── PromptTemplateIcon.tsx
│   │   │   ├── UserManageIcon.tsx
│   │   │   ├── SparklineUserIcon.tsx
│   │   │   ├── BrandIcon.tsx
│   │   │   ├── PublishPlatformIcon.tsx
│   │   │   ├── SearchEngineIcon.tsx
│   │   │   ├── InstitutionIcon.tsx
│   │   │   ├── DocProgressIcon.tsx
│   │   │   ├── CustomerServiceIcon.tsx
│   │   │   ├── PublishRecordIcon.tsx
│   │   │   └── index.ts       # 统一导出
│   │   └── index.ts           # icons 命名空间导出
│   └── index.ts               # 包主入口
├── package.json
├── tsconfig.json
├── tsconfig.build.json
├── vite.config.ts
└── dist/                      # 构建产物（.gitignore）
```

## Implementation Units

- [ ] **Unit 1: 项目脚手架初始化**

**Goal:** 创建 sag-icons 项目基础结构

**Requirements:** R1

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `tsconfig.build.json`
- Create: `vite.config.ts`
- Create: `.gitignore`

**Approach:**
- Vite 构建，输出 cjs + esm
- TypeScript 5.9，strict mode
- React 18 peer dependency

**Test scenarios:**
- Test expectation: none — 纯配置文件，无行为

**Verification:**
- `pnpm build` 成功，无产物输出报错

---

- [ ] **Unit 2: 基础组件 SvgIcon 实现**

**Goal:** 创建 `SvgIcon` 基础组件，承载 data-tone CSS 变量逻辑

**Requirements:** R3, R4

**Files:**
- Create: `src/lib/types.ts`
- Create: `src/lib/svg-icon.css`
- Create: `src/lib/svg-icon.tsx`
- Create: `src/index.ts`（主入口）

**Approach:**
- `SvgIcon` 组件接收 `children`，渲染 `<svg>` 外层
- `data-tone` 子元素通过 CSS 变量设置颜色：`color: var(--sag-icon-{tone})`
- 响应式 class 保留：`!size-5 group-data-[collapsible=icon]:!size-6`
- CSS 文件 export 颜色 token 变量

**Patterns to follow:**
- 源文件 `nav-icons.tsx` 的 `SidebarIcon` 封装逻辑

**Test scenarios:**
- Happy path: 传入 children，svg 外层正确渲染，data-tone 元素颜色继承 CSS 变量
- Edge case: 无 children 时渲染空 svg，无报错
- Edge case: 自定义 className 正确合并

**Verification:**
- `SvgIcon` 在任意 React 项目中可正常渲染
- `data-tone` 元素颜色由 CSS 变量决定，而非 hardcoded

---

- [ ] **Unit 3: 迁移 17 个导航图标**

**Goal:** 将 `nav-icons.tsx` 中的所有图标迁移到 sag-icons

**Requirements:** R2, R3

**Files:**
- Create: `src/icons/nav/WorkbenchIcon.tsx`
- Create: `src/icons/nav/ContentIcon.tsx`
- Create: `src/icons/nav/PrimerIcon.tsx`
- Create: `src/icons/nav/MonitorIcon.tsx`
- Create: `src/icons/nav/SettingsIcon.tsx`
- Create: `src/icons/nav/ModelConfigIcon.tsx`
- Create: `src/icons/nav/PromptTemplateIcon.tsx`
- Create: `src/icons/nav/UserManageIcon.tsx`
- Create: `src/icons/nav/SparklineUserIcon.tsx`
- Create: `src/icons/nav/BrandIcon.tsx`
- Create: `src/icons/nav/PublishPlatformIcon.tsx`
- Create: `src/icons/nav/SearchEngineIcon.tsx`
- Create: `src/icons/nav/InstitutionIcon.tsx`
- Create: `src/icons/nav/DocProgressIcon.tsx`
- Create: `src/icons/nav/CustomerServiceIcon.tsx`
- Create: `src/icons/nav/PublishRecordIcon.tsx`
- Create: `src/icons/nav/index.ts`
- Create: `src/icons/index.ts`

**Approach:**
- 每个文件一个图标，导出函数组件
- 内部使用 `SvgIcon` 而非硬编码 SVG 外层
- `data-tone` 属性保留，颜色表达式改为 CSS 变量 `var(--sag-icon-{tone})` + `fill="currentColor"` fallback
- `stroke` 属性元素保留 stroke 特有属性（`strokeLinecap`, `strokeWidth` 等）

**Patterns to follow:**
- 源文件 `nav-icons.tsx` 每个 icon 函数的 SVG path 数据

**Test scenarios:**
- Happy path: 每个图标渲染出对应的 SVG 形状
- Happy path: 所有图标可同时导入，无命名冲突

**Verification:**
- `pnpm build` 后所有图标类型正确导出
- 每个图标在 dev 环境中可预览

---

- [ ] **Unit 4: geo-matrix-web 集成**

**Goal:** 将 geo-matrix-web 从本地 nav-icons 切换到 @sag/icons 包

**Requirements:** R5

**Files:**
- Modify: `package.json`（添加 `@sag/icons` 依赖）
- Modify: `src/layout/sidebar/nav-icons.tsx`（替换为 re-export 或删除）
- Modify: `src/layout/sidebar/menu.ts`（调整 import 路径）

**Approach:**
- 通过 `file:../sag-icons` 或 npm link 引用本地包进行联调
- 确认 `data-tone` 颜色在 geo-matrix-web 的 Tailwind 主题下正常显示
- 确认 sidebar 折叠场景下图标尺寸响应正确

**Test scenarios:**
- Happy path: 启动 geo-matrix-web dev server，侧边栏图标正常显示
- Edge case: sidebar 折叠/展开时图标尺寸切换正常
- Edge case: 暗黑模式下颜色正确

**Verification:**
- geo-matrix-web 启动无报错
- 所有导航图标正常渲染
- 折叠状态图标尺寸正确

---

## System-Wide Impact

- **geo-matrix-web:** 侧边栏图标从本地文件切换到 npm 包，import 路径变更
- **样式:** `data-tone` 颜色从 `currentColor` 改为 CSS 变量，需确保 sag-icons 的 CSS 被正确导入

## Risks & Mitigation

| Risk | Mitigation |
|------|------------|
| CSS 变量未加载导致图标无色 | 在消费侧 App 入口或组件库入口 import `svg-icon.css` |
| 本地 file: 引用调试复杂 | 先用 npm pack 验证产物正确性 |
| 暗黑模式颜色覆盖 | 确保 geo-matrix-web 主题正确注入 CSS 变量 |

## Documentation / Operational Notes

- README.md 说明 CSS 变量导入方式：`import '@sag/icons/css/svg-icon.css'`
- 每个图标组件可单独导入，减少 bundle size

## Verification Commands

```bash
# sag-icons
cd ~/Projects/sag-icons
pnpm install
pnpm build
pnpm typecheck

# geo-matrix-web
cd ~/Projects/jujiuyey/xtj-work/geo-matrix/geo-matrix-web
pnpm dev
```
