import { type IconName } from "./index";

/**
 * 图标按 6 大类分组,供侧边栏 / 预览页分类展示。
 *
 * 与 docs/icons/*.mdx 页面一一对应,新增图标时请同步更新对应分类。
 */
export const ICON_CATEGORIES = {
  /** 导航业务图标 - 来自 geo-matrix-web 侧边栏 */
  nav: [
    "brand",
    "content",
    "customer-service",
    "doc-progress",
    "institution",
    "model-config",
    "monitor",
    "primer",
    "prompt-template",
    "publish-platform",
    "publish-record",
    "search-engine",
    "settings",
    "sparkline-user",
    "user-manage",
    "workbench",
  ],
  /** 基础界面 - 通用 UI 控件 */
  ui: [
    "home",
    "user",
    "users",
    "mail",
    "message",
    "calendar",
    "clock",
    "bell",
    "menu",
    "grid",
  ],
  /** 文件与媒体操作 */
  files: [
    "file",
    "folder",
    "image",
    "download",
    "upload",
    "save",
    "copy",
  ],
  /** 编辑与通用操作 */
  actions: [
    "edit",
    "trash",
    "plus",
    "check",
    "close",
    "share",
    "link",
    "bookmark",
    "chevron-right",
    "chevron-down",
  ],
  /** 媒体与情感 */
  media: ["eye", "heart", "star"],
  /** 状态与反馈 */
  status: [
    "alert",
    "info",
    "help",
    "loader",
    "success",
    "error",
    "notification",
    "lock",
  ],
} as const satisfies Record<string, readonly IconName[]>;

export type CategoryKey = keyof typeof ICON_CATEGORIES;
