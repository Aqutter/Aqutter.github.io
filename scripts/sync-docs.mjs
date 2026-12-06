#!/usr/bin/env node
// 把 Aqutter/aqutter 的 docs/ 同步到 docs/guide/，並做兩項確定性轉換，讓 VitePress 能編譯且零死鏈。
// 零執行期相依；用法見 --help。

import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = resolve(SCRIPT_DIR, '..')
const TARGET_DIR = join(REPO_ROOT, 'docs', 'guide')
const DEFAULT_SOURCE = resolve(REPO_ROOT, '..', 'aqutter', 'docs')
const UPSTREAM_TREE = 'https://github.com/Aqutter/aqutter/tree/main/'
const SOURCE_ENV = 'AQUTTER_DOCS_DIR'

const FENCE = '```'
const HELP = `用法：node scripts/sync-docs.mjs [--source=<目錄>] [-h|--help]

把 Aqutter/aqutter 的 docs/ 同步到 docs/guide/（先清空再複製），並轉換：
  1. 指向上層目錄的連結 ](../x) 改成 GitHub 上的絕對網址
  2. 非 HTML 標籤的裸角括號（例如 <name>）包成行內程式碼，避免被當成 Vue 元件編譯

參數：
  --source=<目錄>   文件來源目錄（預設環境變數 ${SOURCE_ENV}，再退回 ../aqutter/docs）
  -h, --help        顯示本說明

前置準備：來源目錄必須存在（本機請把 Aqutter/aqutter 放在本 repo 的同層）。

範例：
  node scripts/sync-docs.mjs
  node scripts/sync-docs.mjs --source=_upstream-aqutter/docs

退出碼：0 成功；1 來源目錄不存在或沒有任何文件；2 參數錯誤。
`

// 標準 HTML 標籤不需要轉換
const HTML_TAGS = new Set([
  'a', 'b', 'br', 'code', 'details', 'div', 'em', 'hr', 'i', 'img', 'kbd', 'li', 'ol', 'p', 'pre',
  'span', 'strong', 'sub', 'summary', 'sup', 'table', 'td', 'th', 'tr', 'ul',
])
const PARENT_LINK = /\]\(\.\.\/([^)]*)\)/g
const RAW_ANGLE = /<([A-Za-z_\u4e00-\u9fff][^>\s]*)>/g
const INLINE_CODE = /(`[^`]*`)/

/** 轉換單一行（已確定不在程式碼區塊內）：行內程式碼片段保持原樣。 */
const transformLine = (line) => line
  .split(INLINE_CODE)
  .map((part) => {
    if (part.startsWith('`')) {
      return part
    }
    const withLinks = part.replace(PARENT_LINK, (_, rest) => `](${UPSTREAM_TREE}${rest})`)
    return withLinks.replace(RAW_ANGLE, (whole, tag) => (HTML_TAGS.has(tag.toLowerCase()) || /^https?:/i.test(tag) ? whole : `\`${whole}\``))
  })
  .join('')

/** 轉換整份 markdown：圍欄程式碼區塊內的內容不動。 */
export const transformMarkdown = (text) => {
  let inFence = false
  return text
    .split('\n')
    .map((line) => {
      if (line.trimStart().startsWith(FENCE)) {
        inFence = !inFence
        return line
      }
      return inFence ? line : transformLine(line)
    })
    .join('\n')
}

const parseSource = (argv) => {
  const flag = argv.find((arg) => arg.startsWith('--source='))
  return resolve(flag ? flag.slice('--source='.length) : (process.env[SOURCE_ENV] ?? DEFAULT_SOURCE))
}

const main = () => {
  const argv = process.argv.slice(2)
  if (argv.includes('-h') || argv.includes('--help')) {
    console.log(HELP)
    return 0
  }
  const unknown = argv.filter((arg) => !arg.startsWith('--source='))
  if (unknown.length > 0) {
    console.error(`未知參數：${unknown.join(' ')}\n\n${HELP}`)
    return 2
  }
  const source = parseSource(argv)
  if (!existsSync(source)) {
    console.error(`[sync-docs] 來源目錄不存在：${source}`)
    return 1
  }
  const files = readdirSync(source).filter((name) => name.endsWith('.md'))
  if (files.length === 0) {
    console.error(`[sync-docs] 來源目錄沒有任何 .md：${source}`)
    return 1
  }
  rmSync(TARGET_DIR, { recursive: true, force: true })
  mkdirSync(TARGET_DIR, { recursive: true })
  for (const name of files) {
    const text = readFileSync(join(source, name), 'utf8')
    writeFileSync(join(TARGET_DIR, name), transformMarkdown(text))
  }
  // 圖片等非 md 資源一併複製，維持文件內的相對引用有效
  const assetsDir = join(source, 'assets')
  if (existsSync(assetsDir)) {
    const target = join(TARGET_DIR, 'assets')
    mkdirSync(target, { recursive: true })
    for (const name of readdirSync(assetsDir)) {
      copyFileSync(join(assetsDir, name), join(target, name))
    }
  }
  console.log(`[sync-docs] 已同步 ${files.length} 份文件：${source} → docs/guide/`)
  return 0
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.exit(main())
}
