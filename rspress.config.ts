import { defineConfig } from "rspress/config";
import { pluginShiki } from "@rspress/plugin-shiki";
import path from "path";

const icon = (paths: string) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`;

const ICONS = {
  base: icon(
    `<rect x="3" y="3" width="8" height="8" rx="1.5" />
     <rect x="13" y="3" width="8" height="8" rx="1.5" />
     <rect x="3" y="13" width="8" height="8" rx="1.5" />`,
  ),
  book: icon(
    `<path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v18H6.5A2.5 2.5 0 0 0 4 22.5v-18Z" />
     <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />`,
  ),
  nav: icon(
    `<path d="M3 11.5 12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1v-8.5Z" />`,
  ),
  ui: icon(
    `<rect x="3" y="3" width="7" height="7" rx="1" />
     <rect x="14" y="3" width="7" height="7" rx="1" />
     <rect x="14" y="14" width="7" height="7" rx="1" />
     <rect x="3" y="14" width="7" height="7" rx="1" />`,
  ),
  files: icon(
    `<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" />`,
  ),
  actions: icon(
    `<path d="m4 20 2-6 11-11a1.5 1.5 0 0 1 2.1 0l1.9 1.9a1.5 1.5 0 0 1 0 2.1L10 18H4Z" />`,
  ),
  media: icon(
    `<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
     <circle cx="12" cy="12" r="3.5" fill="currentColor" stroke="none" />`,
  ),
  devices: icon(
    `<rect x="4" y="5" width="16" height="11" rx="1.5" />
     <path d="M2 19h20" />`,
  ),
  status: icon(
    `<circle cx="12" cy="12" r="9" />
     <path d="M12 8v5" />`,
  ),
  home: icon(
    `<path d="M3 11.5 12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1v-8.5Z" />`,
  ),
  download: icon(
    `<path d="M12 3v13M6 11l6 6 6-6M4 21h16" />`,
  ),
  code: icon(
    `<path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 3l-4 18" />`,
  ),
  palette: icon(
    `<circle cx="13.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
     <circle cx="17.5" cy="10.5" r="1.5" fill="currentColor" stroke="none" />
     <circle cx="8.5" cy="7.5" r="1.5" fill="currentColor" stroke="none" />
     <circle cx="6.5" cy="12.5" r="1.5" fill="currentColor" stroke="none" />
     <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2Z" />`,
  ),
};

export default defineConfig({
  root: "docs",
  base: "/sag-icons/",
  title: "sag-icons",
  description: "支持多色调配色的 SVG 图标库",
  globalStyles: path.join(__dirname, "src/css/svg-icon.css"),
  logo: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><rect width='24' height='24' rx='4' fill='%233b82f6'/><rect x='3' y='3' width='7' height='7' rx='1' fill='white'/><rect x='14' y='3' width='7' height='7' rx='1' fill='white' opacity='0.7'/><rect x='3' y='14' width='7' height='7' rx='1' fill='white' opacity='0.7'/></svg>",
  themeConfig: {
    nav: [
      { text: "指南", link: "/guide/introduction" },
      { text: "图标", link: "/icons/nav" },
      { text: "教程", link: "/tutorial/01-intro" },
    ],
    sidebar: {
      "/guide/": [
        {
          text: "指南",
          tag: ICONS.book,
          items: [
            { text: "介绍", link: "/guide/introduction", tag: ICONS.home },
            { text: "安装", link: "/guide/installation", tag: ICONS.download },
            { text: "用法", link: "/guide/usage", tag: ICONS.code },
            { text: "颜色状态", link: "/guide/color-states", tag: ICONS.palette },
          ],
        },
      ],
      "/icons/": [
        {
          text: "图标",
          items: [
            { text: "基础", link: "/icons/base", tag: ICONS.base },
            { text: "基础界面", link: "/icons/ui", tag: ICONS.ui },
            { text: "导航", link: "/icons/nav", tag: ICONS.nav },
            { text: "文件", link: "/icons/files", tag: ICONS.files },
            { text: "编辑操作", link: "/icons/actions", tag: ICONS.actions },
            { text: "媒体", link: "/icons/media", tag: ICONS.media },
            { text: "设备", link: "/icons/devices", tag: ICONS.devices },
            { text: "状态反馈", link: "/icons/status", tag: ICONS.status },
          ],
        },
      ],
      "/tutorial/": [
        {
          text: "教程",
          tag: ICONS.code,
          items: [
            { text: "开篇", link: "/tutorial/01-intro", tag: ICONS.home },
            { text: "图标设计·Figma", link: "/tutorial/02-icon-design-figma", tag: ICONS.palette },
            { text: "图标设计·Path", link: "/tutorial/03-icon-design-path", tag: ICONS.code },
            { text: "包工程基础", link: "/tutorial/04-package-basics", tag: ICONS.base },
            { text: "Web Component 核心", link: "/tutorial/05-web-component", tag: ICONS.actions },
            { text: "CSS 多色调系统", link: "/tutorial/06-css-system", tag: ICONS.ui },
            { text: "类型系统", link: "/tutorial/07-types", tag: ICONS.files },
            { text: "构建与发布", link: "/tutorial/08-build-publish", tag: ICONS.download },
            { text: "发布后迭代", link: "/tutorial/09-iteration", tag: ICONS.devices },
          ],
        },
      ],
    },
    socialLinks: [
      {
        icon: "github",
        mode: "link",
        content: "https://github.com/JujiuYey/sag-icons",
      },
    ],
  },
  plugins: [
    pluginShiki({
      theme: "github-light",
      langs: ["tsx", "ts", "jsx", "js", "vue", "html", "css", "json", "bash", "md", "mdx"],
    }),
  ],
});
