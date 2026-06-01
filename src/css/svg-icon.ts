/**
 * 多色调 CSS,作为字符串导出。
 * 运行时由 src/index.ts 注入到 <head>。
 *
 * 用 :root CSS 变量穿透 sag-icon 的子元素,
 * 让 [data-tone="blue"] 之类选择器能命中各色块。
 */
export const svgIconCss = `:root {
  --sag-icon-blue: #3b82f6;
  --sag-icon-cyan: #06b6d4;
  --sag-icon-green: #22c55e;
  --sag-icon-amber: #f59e0b;
  --sag-icon-white: #ffffff;

  /* 默认灰色（非激活态） */
  --sag-icon-default: #9ca3af;
}

sag-icon {
  display: inline-block;
  vertical-align: middle;
  width: 1.25rem;
  height: 1.25rem;
  color: var(--sag-icon-default);
  flex-shrink: 0;
  transition: color 160ms ease, filter 160ms ease;
}

sag-icon > svg {
  width: 100%;
  height: 100%;
  display: block;
}

sag-icon [data-tone] {
  color: currentColor;
  opacity: 0.8;
  transition: color 180ms ease, opacity 180ms ease;
}

/* 激活态：彩色 */
sag-icon.is-active {
  filter: saturate(1.08);
}

sag-icon.is-active [data-tone] {
  opacity: 1;
}

sag-icon.is-active [data-tone="blue"] {
  color: var(--sag-icon-blue);
}

sag-icon.is-active [data-tone="cyan"] {
  color: var(--sag-icon-cyan);
}

sag-icon.is-active [data-tone="green"] {
  color: var(--sag-icon-green);
}

sag-icon.is-active [data-tone="amber"] {
  color: var(--sag-icon-amber);
}

sag-icon.is-active [data-tone="white"] {
  color: var(--sag-icon-white);
}
`;
