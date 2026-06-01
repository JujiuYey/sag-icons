import { defineConfig } from "rspress/config";
import path from "path";

export default defineConfig({
  root: "docs",
  title: "sag-icons",
  description: "支持多色调配色的 SVG 图标库",
  globalStyles: path.join(__dirname, "src/css/svg-icon.css"),
  themeConfig: {
    logo: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><rect width='24' height='24' rx='4' fill='%233b82f6'/><rect x='3' y='3' width='7' height='7' rx='1' fill='white'/><rect x='14' y='3' width='7' height='7' rx='1' fill='white' opacity='0.7'/><rect x='3' y='14' width='7' height='7' rx='1' fill='white' opacity='0.7'/></svg>",
    nav: [
      { text: "指南", link: "/guide/introduction" },
      { text: "图标", link: "/icons/nav" },
    ],
    sidebar: {
      "/guide/": [
        {
          text: "指南",
          items: [
            { text: "介绍", link: "/guide/introduction" },
            { text: "安装", link: "/guide/installation" },
            { text: "用法", link: "/guide/usage" },
            { text: "颜色状态", link: "/guide/color-states" },
          ],
        },
      ],
      "/icons/": [
        {
          text: "图标",
          items: [{ text: "导航图标", link: "/icons/nav" }],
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
  markdown: {
    theme: {
      light: "github-light",
      dark: "github-dark",
    },
  },
});
