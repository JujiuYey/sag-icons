import { type IconName } from "./index";

/**
 * 图标中文标签。键名与 IconName 一一对应,缺失时回退为原 kebab-case。
 *
 * 命名原则:
 *   - 1~4 字短名,优先使用业界通用的中文称呼(如 "播放" 而非 "播放图标")
 *   - 业务图标保留业务语境(如 "工作台" 而非 "网格")
 *   - 不写 "图标"/"icon" 这类冗余后缀
 */
export const ICON_LABELS_ZH = {
  // base - 基础图标
  home: "首页",
  grid: "网格",
  bill: "账单",
  config: "配置",
  bookmark: "书签",
  "bookmark-one": "书签",
  book: "书本",
  inbox: "收件箱",
  "more-app": "更多应用",
  rss: "RSS",
  "more-two": "更多(圆)",

  // ui - 基础界面
  user: "用户",
  users: "用户组",
  mail: "邮件",
  message: "消息",
  calendar: "日历",
  clock: "时钟",
  bell: "铃铛",
  menu: "菜单",

  // nav - 导航业务
  brand: "品牌",
  content: "内容",
  "customer-service": "客服",
  "doc-progress": "文档进度",
  institution: "机构",
  "model-config": "模型配置",
  monitor: "监控",
  primer: "入门指南",
  "prompt-template": "提示模板",
  "publish-platform": "发布平台",
  "publish-record": "发布记录",
  "search-engine": "搜索引擎",
  settings: "设置",
  "sparkline-user": "用户趋势",
  "user-manage": "用户管理",
  workbench: "工作台",

  // files - 文件与媒体操作
  file: "文件",
  folder: "文件夹",
  image: "图片",
  download: "下载",
  upload: "上传",
  save: "保存",
  "save-one": "保存(一)",
  search: "搜索",
  setting: "齿轮",
  copy: "复制",

  // actions - 编辑与通用操作
  edit: "编辑",
  trash: "删除",
  cancel: "取消",
  plus: "新增",
  check: "勾选",
  close: "关闭",
  share: "分享",
  link: "链接",
  "chevron-right": "右箭头",
  "chevron-down": "下箭头",

  // media - 媒体与情感
  eye: "查看",
  heart: "收藏",
  star: "评分",
  music: "音乐",
  video: "视频",
  mic: "麦克风",
  "mic-off": "麦克风关",
  camera: "相机",
  play: "播放",
  pause: "暂停",
  "skip-forward": "快进",
  "skip-back": "快退",
  stop: "停止",
  volume: "音量",
  "volume-off": "静音",
  equalizer: "均衡器",

  // devices - 设备与连接
  laptop: "笔记本",
  mobile: "手机",
  tablet: "平板",
  screen: "显示器",
  printer: "打印机",
  mouse: "鼠标",
  keyboard: "键盘",
  "hard-drive": "硬盘",
  server: "服务器",
  battery: "电池",
  wifi: "无线网",
  bluetooth: "蓝牙",

  // status - 状态与反馈
  alert: "警告",
  info: "信息",
  help: "帮助",
  loader: "加载",
  success: "成功",
  error: "错误",
  notification: "通知",
  lock: "锁定",
} as const satisfies Record<IconName, string>;

export function getIconLabel(name: IconName): string {
  return ICON_LABELS_ZH[name];
}