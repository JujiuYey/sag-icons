/// <reference types="vite/client" />
import { getIconPaths, type IconName } from "../data";

const OBSERVED_ATTRS = ["name"] as const;
const SVG_NS = "http://www.w3.org/2000/svg";

/**
 * `<sag-icon>` 自定义元素。
 *
 * 用法:
 *   <sag-icon name="brand"></sag-icon>
 *   <sag-icon name="brand" class="is-active"></sag-icon>
 *   <sag-icon name="customer-service" aria-label="客服"></sag-icon>
 *
 * 属性:
 *   name      — 必填,图标名(见 IconName 类型)
 *   class     — 直接透传,加 is-active 切到彩色态
 *
 * 其他 svg/svg 的可访问性属性会直接作用在内部 <svg> 上
 * (aria-label、role、tabindex 等)。
 */
export class SagIcon extends HTMLElement {
  static get observedAttributes(): readonly string[] {
    return OBSERVED_ATTRS;
  }

  private _svg: SVGSVGElement | null = null;
  private _hasRendered = false;

  connectedCallback(): void {
    this._render();
  }

  attributeChangedCallback(
    name: string,
    oldValue: string | null,
    newValue: string | null,
  ): void {
    if (oldValue === newValue) return;
    if ((OBSERVED_ATTRS as readonly string[]).includes(name)) {
      this._render();
    }
  }

  private _render(): void {
    const name = this.getAttribute("name");

    // 第一次渲染时,把当前 class 里的 sag-icon 加上
    if (!this._hasRendered) {
      this.classList.add("sag-icon");
    }

    if (!name) {
      this._clearSvg();
      this._hasRendered = true;
      return;
    }

    const paths = getIconPaths(name);
    if (!paths) {
      if (import.meta.env?.DEV) {
        console.warn(
          `[sag-icon] Unknown icon name: "${name}". Available: ${Object.keys(getIconPaths).join(", ")}`,
        );
      }
      this._clearSvg();
      this._hasRendered = true;
      return;
    }

    if (!this._svg) {
      this._svg = document.createElementNS(SVG_NS, "svg");
      this._svg.setAttribute("viewBox", "0 0 24 24");
      this._svg.setAttribute("fill", "none");
      this._svg.setAttribute("aria-hidden", "true");
      this._svg.setAttribute("focusable", "false");
      this.appendChild(this._svg);
    }

    this._svg.innerHTML = paths;
    this._hasRendered = true;
  }

  private _clearSvg(): void {
    if (this._svg) {
      this._svg.innerHTML = "";
    }
  }

  /**
   * 类型断言:在已知 name 是 IconName 的场景下使用,避免 as 散落各处。
   */
  static asIconName(name: string): IconName {
    return name as IconName;
  }
}
