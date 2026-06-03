/**
 * @jujiuyey/sag-icons
 *
 * 跨框架 SVG 图标库(Web Components 实现)。
 * 用法: `import "@jujiuyey/sag-icons"` 即可,无需 import 任何组件。
 */
import { svgIconCss } from "./css/svg-icon";
import { register } from "./web-components/register";

// 注入多色调 CSS(只注入一次,去重)
const STYLE_ID = "sag-icons-styles";
function injectStyles(): void {
  if (typeof document === "undefined") return;
  if (document.getElementById(STYLE_ID)) return;

  const styleEl = document.createElement("style");
  styleEl.id = STYLE_ID;
  styleEl.textContent = svgIconCss;
  document.head.appendChild(styleEl);
}

injectStyles();
register();

export { SagIcon, register } from "./web-components/register";
export type { IconName } from "./data";
export type { SagIconAttrs } from "./web-components/jsx";
export { ICON_PATHS, ICON_NAMES, getIconPaths } from "./data";
export { svgIconCss } from "./css/svg-icon";
