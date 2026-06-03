import { SagIcon } from "./sag-icon";

let registered = false;

/**
 * 注册 <sag-icon> 自定义元素。
 * 多次调用安全(幂等);在 SSR / 非浏览器环境下静默跳过。
 *
 * 一般用户不需要手动调用,直接 `import "@jujiuyey/sag-icons"` 即可。
 * 适合需要延迟注册 / 自定义 tag name 名称的高级场景。
 */
export function register(tagName: string = "sag-icon"): void {
  if (registered) return;
  if (typeof window === "undefined" || typeof customElements === "undefined") {
    return;
  }
  if (customElements.get(tagName)) {
    registered = true;
    return;
  }
  customElements.define(tagName, SagIcon);
  registered = true;
}

export { SagIcon } from "./sag-icon";
