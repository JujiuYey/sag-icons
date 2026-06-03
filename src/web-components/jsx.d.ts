/**
 * JSX / TSX 类型增强。
 *
 * 让 React / Solid / Preact 等使用 JSX 的项目也能在
 * <sag-icon /> 上获得类型提示和补全。
 *
 * 引入方式(任选其一):
 *   - tsconfig.json 的 compilerOptions.types 里加 "sag-icons/jsx"
 *   - 或在业务代码里 `import type {} from "@jujiuyey/sag-icons/jsx"`
 *
 * 注意:这只是类型声明,运行时不会注册元素。
 */
import type { IconName } from "../data";

declare global {
  namespace JSX {
    interface IntrinsicElements {
      "sag-icon": SagIconAttrs;
    }
  }
}

export interface SagIconAttrs {
  /** 图标名,见 IconName */
  name: IconName | (string & {});
  /** 透传 class,加 "is-active" 切到彩色态 */
  class?: string;
  /** 内联样式,可用于覆盖默认尺寸 */
  style?: import("react").CSSProperties;
  /** 无障碍标签(会应用到内部 <svg>) */
  "aria-label"?: string;
  "aria-hidden"?: "true" | "false";
  role?: string;
  tabIndex?: number;
  ref?: unknown;
}
