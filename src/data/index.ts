import { brand } from "./brand";
import { content } from "./content";
import { customerService } from "./customer-service";
import { docProgress } from "./doc-progress";
import { institution } from "./institution";
import { modelConfig } from "./model-config";
import { monitor } from "./monitor";
import { primer } from "./primer";
import { promptTemplate } from "./prompt-template";
import { publishPlatform } from "./publish-platform";
import { publishRecord } from "./publish-record";
import { searchEngine } from "./search-engine";
import { settings } from "./settings";
import { sparklineUser } from "./sparkline-user";
import { userManage } from "./user-manage";
import { workbench } from "./workbench";
import { home } from "./home";
import { user } from "./user";
import { users } from "./users";
import { mail } from "./mail";
import { message } from "./message";
import { calendar } from "./calendar";
import { clock } from "./clock";
import { bell } from "./bell";
import { file } from "./file";
import { folder } from "./folder";
import { image } from "./image";
import { download } from "./download";
import { upload } from "./upload";
import { edit } from "./edit";
import { trash } from "./trash";
import { copy } from "./copy";
import { save } from "./save";
import { plus } from "./plus";
import { check } from "./check";
import { close } from "./close";
import { eye } from "./eye";
import { heart } from "./heart";
import { star } from "./star";
import { share } from "./share";
import { link } from "./link";
import { bookmark } from "./bookmark";
import { chevronRight } from "./chevron-right";
import { chevronDown } from "./chevron-down";
import { menu } from "./menu";
import { grid } from "./grid";
import { alert } from "./alert";
import { info } from "./info";
import { help } from "./help";
import { loader } from "./loader";
import { success } from "./success";
import { error } from "./error";
import { notification } from "./notification";
import { lock } from "./lock";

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
  user,
  users,
  mail,
  message,
  calendar,
  clock,
  bell,
  file,
  folder,
  image,
  download,
  upload,
  edit,
  trash,
  copy,
  save,
  plus,
  check,
  close,
  eye,
  heart,
  star,
  share,
  link,
  bookmark,
  "chevron-right": chevronRight,
  "chevron-down": chevronDown,
  menu,
  grid,
  alert,
  info,
  help,
  loader,
  success,
  error,
  notification,
  lock,
} as const;

export type IconName = keyof typeof ICON_PATHS;

export const ICON_NAMES = Object.keys(ICON_PATHS) as IconName[];

export function getIconPaths(name: string): string | undefined {
  return (ICON_PATHS as Record<string, string | undefined>)[name];
}

export { ICON_CATEGORIES, type CategoryKey } from "./categories";
