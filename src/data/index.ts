import { brand } from "./icons/nav/brand";
import { content } from "./icons/nav/content";
import { customerService } from "./icons/nav/customer-service";
import { docProgress } from "./icons/nav/doc-progress";
import { institution } from "./icons/nav/institution";
import { modelConfig } from "./icons/nav/model-config";
import { monitor } from "./icons/nav/monitor";
import { primer } from "./icons/nav/primer";
import { promptTemplate } from "./icons/nav/prompt-template";
import { publishPlatform } from "./icons/nav/publish-platform";
import { publishRecord } from "./icons/nav/publish-record";
import { searchEngine } from "./icons/nav/search-engine";
import { settings } from "./icons/nav/settings";
import { sparklineUser } from "./icons/nav/sparkline-user";
import { userManage } from "./icons/nav/user-manage";
import { workbench } from "./icons/nav/workbench";
import { home } from "./icons/base/home";
import { grid } from "./icons/base/grid";
import { bill } from "./icons/base/bill";
import { config } from "./icons/base/config";
import { bookmark } from "./icons/base/bookmark";
import { bookmarkOne } from "./icons/base/bookmark-one";
import { book } from "./icons/base/book";
import { inbox } from "./icons/base/inbox";
import { moreApp } from "./icons/base/more-app";
import { rss } from "./icons/base/rss";
import { moreTwo } from "./icons/base/more-two";
import { user } from "./icons/ui/user";
import { users } from "./icons/ui/users";
import { mail } from "./icons/ui/mail";
import { message } from "./icons/ui/message";
import { calendar } from "./icons/ui/calendar";
import { clock } from "./icons/ui/clock";
import { bell } from "./icons/ui/bell";
import { menu } from "./icons/ui/menu";
import { file } from "./icons/files/file";
import { folder } from "./icons/files/folder";
import { image } from "./icons/files/image";
import { download } from "./icons/files/download";
import { upload } from "./icons/files/upload";
import { save } from "./icons/base/save";
import { saveOne } from "./icons/base/save-one";
import { search } from "./icons/base/search";
import { setting } from "./icons/base/setting";
import { copy } from "./icons/files/copy";
import { edit } from "./icons/actions/edit";
import { trash } from "./icons/actions/trash";
import { cancel } from "./icons/actions/cancel";
import { plus } from "./icons/actions/plus";
import { check } from "./icons/actions/check";
import { close } from "./icons/actions/close";
import { share } from "./icons/actions/share";
import { link } from "./icons/actions/link";
import { chevronRight } from "./icons/actions/chevron-right";
import { chevronDown } from "./icons/actions/chevron-down";
import { eye } from "./icons/media/eye";
import { heart } from "./icons/media/heart";
import { star } from "./icons/media/star";
import { music } from "./icons/media/music";
import { video } from "./icons/media/video";
import { mic } from "./icons/media/mic";
import { micOff } from "./icons/media/mic-off";
import { camera } from "./icons/media/camera";
import { play } from "./icons/media/play";
import { pause } from "./icons/media/pause";
import { skipForward } from "./icons/media/skip-forward";
import { skipBack } from "./icons/media/skip-back";
import { stop } from "./icons/media/stop";
import { volume } from "./icons/media/volume";
import { volumeOff } from "./icons/media/volume-off";
import { equalizer } from "./icons/media/equalizer";
import { laptop } from "./icons/devices/laptop";
import { mobile } from "./icons/devices/mobile";
import { tablet } from "./icons/devices/tablet";
import { screen } from "./icons/devices/screen";
import { printer } from "./icons/devices/printer";
import { mouse } from "./icons/devices/mouse";
import { keyboard } from "./icons/devices/keyboard";
import { hardDrive } from "./icons/devices/hard-drive";
import { server } from "./icons/devices/server";
import { battery } from "./icons/devices/battery";
import { wifi } from "./icons/devices/wifi";
import { bluetooth } from "./icons/devices/bluetooth";
import { alert } from "./icons/status/alert";
import { info } from "./icons/status/info";
import { help } from "./icons/status/help";
import { loader } from "./icons/status/loader";
import { success } from "./icons/status/success";
import { error } from "./icons/status/error";
import { notification } from "./icons/status/notification";
import { lock } from "./icons/status/lock";

/**
 * 全部图标的 inner SVG 内容。键名即 `<sag-icon name="..." />` 接受的合法值。
 * 使用 kebab-case 命名,与多词 HTML 属性风格保持一致。
 */
export const ICON_PATHS = {
  brand,
  content,
  "customer-service": customerService,
  "doc-progress": docProgress,
  institution,
  "model-config": modelConfig,
  monitor,
  primer,
  "prompt-template": promptTemplate,
  "publish-platform": publishPlatform,
  "publish-record": publishRecord,
  "search-engine": searchEngine,
  settings,
  "sparkline-user": sparklineUser,
  "user-manage": userManage,
  workbench,
  home,
  grid,
  bill,
  config,
  bookmark,
  "bookmark-one": bookmarkOne,
  book,
  inbox,
  "more-app": moreApp,
  rss,
  "more-two": moreTwo,
  user,
  users,
  mail,
  message,
  calendar,
  clock,
  bell,
  menu,
  file,
  folder,
  image,
  download,
  upload,
  edit,
  trash,
  cancel,
  copy,
  save,
  "save-one": saveOne,
  search,
  setting,
  plus,
  check,
  close,
  eye,
  heart,
  star,
  share,
  link,
  "chevron-right": chevronRight,
  "chevron-down": chevronDown,
  alert,
  info,
  help,
  loader,
  success,
  error,
  notification,
  lock,
  music,
  video,
  mic,
  "mic-off": micOff,
  camera,
  play,
  pause,
  "skip-forward": skipForward,
  "skip-back": skipBack,
  stop,
  volume,
  "volume-off": volumeOff,
  equalizer,
  laptop,
  mobile,
  tablet,
  screen,
  printer,
  mouse,
  keyboard,
  "hard-drive": hardDrive,
  server,
  battery,
  wifi,
  bluetooth,
} as const;

export type IconName = keyof typeof ICON_PATHS;

export const ICON_NAMES = Object.keys(ICON_PATHS) as IconName[];

export function getIconPaths(name: string): string | undefined {
  return (ICON_PATHS as Record<string, string | undefined>)[name];
}

export { ICON_CATEGORIES, type CategoryKey } from "./categories";
export { ICON_LABELS_ZH, getIconLabel } from "./labels";