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
} as const;

export type IconName = keyof typeof ICON_PATHS;

export const ICON_NAMES = Object.keys(ICON_PATHS) as IconName[];

export function getIconPaths(name: string): string | undefined {
  return (ICON_PATHS as Record<string, string | undefined>)[name];
}
