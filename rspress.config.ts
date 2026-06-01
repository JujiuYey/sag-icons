import { defineConfig } from "rspress/config";
import path from "path";

export default defineConfig({
  root: "docs",
  title: "sag-icons",
  description:
    "Framework-agnostic SVG icon library with multi-tone color support",
  globalStyles: path.join(__dirname, "src/css/svg-icon.css"),
  themeConfig: {
    logo: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><rect width='24' height='24' rx='4' fill='%233b82f6'/><rect x='3' y='3' width='7' height='7' rx='1' fill='white'/><rect x='14' y='3' width='7' height='7' rx='1' fill='white' opacity='0.7'/><rect x='3' y='14' width='7' height='7' rx='1' fill='white' opacity='0.7'/></svg>",
    nav: [
      { text: "Guide", link: "/guide/introduction" },
      { text: "Icons", link: "/icons/nav" },
    ],
    sidebar: {
      "/guide/": [
        {
          text: "Guide",
          items: [{ text: "Introduction", link: "/guide/introduction" }],
        },
      ],
      "/icons/": [
        {
          text: "Icons",
          items: [{ text: "Nav Icons", link: "/icons/nav" }],
        },
      ],
    },
  },
  markdown: {
    theme: {
      light: "github-light",
      dark: "github-dark",
    },
  },
});
