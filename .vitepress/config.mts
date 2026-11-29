import { defineConfig, UserConfig } from "vitepress"
import { generateSidebar, withSidebar } from "vitepress-sidebar"
import tabsPlugin from "@red-asuka/vitepress-plugin-tabs"
import { VitePressSidebarOptions } from "vitepress-sidebar/types"

// https://vitepress.dev/reference/site-config
const viteConfig: UserConfig = {
  markdown: {
    math: true,
    config: (md) => {
      tabsPlugin(md)
    },
  },

  title: "LearnMindustryMod",
  description: "Mindustry Mod 百科全书",
  lang: "zh-CN",

  srcDir: "docs",
  lastUpdated: true,
  sitemap: {
    hostname: "https://learn-mindustry-mod.github.io",
  },

  rewrites: {
    "java/0-introduction/index.md": "java/index.md",
  },

  head: [
    ["link", { rel: "icon", href: "/favicon.ico" }]
  ],
  

  themeConfig: {
    search: {
      provider: 'local'
    },
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: "Java", link: "/java" },
      { text: "JavaScript", link: "/javascript" },
      { text: "Json", link: "/json" },
      { text: "贴图", link: "/sprite" },
    ],
  
    socialLinks: [
      {
        icon: "github",
        link: "https://github.com/learn-mindustry-mod/learn-mindustry-mod.github.io",
      },
    ],
    editLink: {
      pattern:
        "https://github.com/learn-mindustry-mod/learn-mindustry-mod.github.io/edit/master/docs/:path",
    },
  },
}
function generateNav(name:string):VitePressSidebarOptions{
  return{
  documentRootPath: "docs",
  scanStartPath: name,
  resolvePath: "/"+name+"/",
  useTitleFromFileHeading: true,
  useFolderTitleFromIndexFile: true,
  useFolderLinkFromIndexFile: true,
  includeRootIndexFile: true,
  manualSortFileNameByPriority: ["index.md"],
  includeEmptyFolder: true,
  excludePattern: ["imgs", "readme", "guideline", "reference", "templates"],
  }
}
export default defineConfig(withSidebar(viteConfig,
  [
    generateNav("java"),
    generateNav("json"),
    generateNav("javascript"),
    generateNav("sprite"),
  ])
)
