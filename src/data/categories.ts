import { type IconName } from "./index";

/**
 * 图标按 9 大类分组,供侧边栏 / 预览页分类展示。
 *
 * 与 docs/icons/*.mdx 页面一一对应,新增图标时请同步更新对应分类。
 */
export const ICON_CATEGORIES = {
  /** 基础 - 最常用、最基础的图标 */
base: [
    "home",
    "grid",
    "bill",
    "config",
    "bookmark",
    "bookmark-one",
    "inbox",
    "book",
    "more-app",
    "rss",
    "more-two",
    "save",
    "save-one",
    "search",
    "setting",
  ],
  /** 基础界面 - 通用 UI 控件 */
  ui: [
    "user",
    "users",
    "mail",
    "message",
    "calendar",
    "clock",
    "bell",
    "menu",
  ],
  /** 导航业务图标 - 来自 geo-matrix-web 侧边栏 */
  nav: [
    "workbench",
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
  ],
  /** 文件与媒体操作 */
  files: [
    "file",
    "folder",
    "image",
    "download",
    "upload",
    "copy",
  ],
  /** 编辑与通用操作 */
  actions: [
    "edit",
    "trash",
    "cancel",
    "plus",
    "check",
    "close",
    "share",
    "link",
    "chevron-right",
    "chevron-down",
  ],
  /** 媒体 - 音视频播放与情感图标 */
  media: [
    "eye",
    "heart",
    "star",
    "music",
    "video",
    "mic",
    "mic-off",
    "camera",
    "play",
    "pause",
    "skip-forward",
    "skip-back",
    "stop",
    "volume",
    "volume-off",
    "equalizer",
  ],
  /** 设备 - 硬件与连接 */
  devices: [
    "laptop",
    "mobile",
    "tablet",
    "screen",
    "printer",
    "mouse",
    "keyboard",
    "hard-drive",
    "server",
    "battery",
    "wifi",
    "bluetooth",
  ],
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
