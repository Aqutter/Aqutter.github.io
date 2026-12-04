import { defineConfig } from 'vitepress'

const SITE_URL = 'https://aqutter.github.io/'
const REPO_URL = 'https://github.com/Aqutter/aqutter'
const FONTS_URL = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&family=Noto+Sans+TC:wght@400;500;700&display=swap'

/** 側邊欄項目：路徑對應 docs/guide/ 下同步後的文件。 */
interface GuideItem {
  readonly text: string
  readonly slug: string
}

const toSidebarItems = (items: readonly GuideItem[]) => items.map(({ text, slug }) => ({ text, link: `/guide/${slug}` }))

const GETTING_STARTED: readonly GuideItem[] = [
  { text: '快速開始', slug: 'getting-started' },
  { text: '設定檔', slug: 'config' },
  { text: 'CLI 指令', slug: 'cli' },
  { text: '環境變數', slug: 'environment' },
]

const CORE: readonly GuideItem[] = [
  { text: 'Native view 鏡像與穿透', slug: 'nativeview' },
  { text: '內建原生功能', slug: 'native-features' },
  { text: 'Plugin 開發', slug: 'plugins' },
  { text: '熱更新（OTA）', slug: 'hot-update' },
  { text: '通道效能', slug: 'channel-performance' },
]

const RELEASE: readonly GuideItem[] = [
  { text: '建置、Flavor 與簽章', slug: 'build-and-signing' },
  { text: '發佈清單', slug: 'releases' },
]

const PLATFORMS: readonly GuideItem[] = [
  { text: 'Android', slug: 'android' },
  { text: 'iOS', slug: 'ios' },
  { text: 'macOS', slug: 'macos' },
  { text: 'Windows', slug: 'windows' },
  { text: 'Linux', slug: 'linux' },
]

export default defineConfig({
  lang: 'zh-TW',
  title: 'Aqutter',
  description: '把既有網頁專案展翼成原生 App：Flutter 殼、NativeView 穿透合成、Ed25519 簽章 OTA 與 pub.dev 生態。',
  appearance: 'dark',
  cleanUrls: true,
  lastUpdated: false,
  head: [
    ['link', { rel: 'icon', href: '/favicon.ico' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    ['link', { rel: 'stylesheet', href: FONTS_URL }],
    ['meta', { name: 'theme-color', content: '#050914' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:title', content: 'Aqutter — 把既有網頁展翼成原生 App' }],
    ['meta', { property: 'og:description', content: 'Flutter 殼、NativeView 穿透合成、Ed25519 簽章 OTA 與 pub.dev 生態。' }],
    ['meta', { property: 'og:url', content: SITE_URL }],
    ['meta', { property: 'og:image', content: `${SITE_URL}aqutter-logo.png` }],
  ],
  themeConfig: {
    logo: '/aqutter-logo.webp',
    siteTitle: 'Aqutter',
    nav: [
      { text: '快速開始', link: '/guide/getting-started', activeMatch: '/guide/(getting-started|config|cli|environment)' },
      { text: '核心機制', link: '/guide/nativeview', activeMatch: '/guide/(nativeview|native-features|plugins|hot-update|channel-performance)' },
      { text: '平台', link: '/guide/android', activeMatch: '/guide/(android|ios|macos|windows|linux)' },
      { text: 'GitHub', link: REPO_URL },
    ],
    sidebar: {
      '/guide/': [
        { text: '開始使用', items: toSidebarItems(GETTING_STARTED) },
        { text: '核心機制', items: toSidebarItems(CORE) },
        { text: '建置與發佈', items: toSidebarItems(RELEASE) },
        { text: '平台佈線', items: toSidebarItems(PLATFORMS) },
      ],
    },
    socialLinks: [{ icon: 'github', link: REPO_URL }],
    outline: { label: '本頁目錄', level: [2, 3] },
    docFooter: { prev: '上一篇', next: '下一篇' },
    darkModeSwitchLabel: '外觀',
    lightModeSwitchTitle: '切換為淺色',
    darkModeSwitchTitle: '切換為深色',
    sidebarMenuLabel: '選單',
    returnToTopLabel: '回到頂端',
    editLink: {
      // 函式會被序列化進瀏覽器端程式，不能引用外層常數，網址必須寫在函式內
      pattern: ({ filePath }) => `https://github.com/Aqutter/aqutter/edit/main/docs/${filePath.replace(/^guide\//, '')}`,
      text: '在 GitHub 上編輯此頁',
    },
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜尋文件', buttonAriaLabel: '搜尋文件' },
          modal: {
            displayDetails: '顯示詳細列表',
            resetButtonTitle: '清除查詢',
            backButtonTitle: '關閉搜尋',
            noResultsText: '找不到結果',
            footer: { selectText: '選取', navigateText: '切換', closeText: '關閉' },
          },
        },
      },
    },
    footer: {
      message: '以 Apache License 2.0 釋出',
      copyright: 'Copyright © 2026 Aqutter',
    },
  },
})
