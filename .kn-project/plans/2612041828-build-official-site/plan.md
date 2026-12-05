<!-- REMINDER: Relative Paths Only! No file:///c:/... -->
# Plan: 2612041828 - build-official-site
- Created: 2026-12-04
- Branch: feature/2612041828-build-official-site
- Issue: Aqutter/Aqutter.github.io#1
- Milestone: N/A（未指定）
- Base Branch: main
- Status: Awaiting Archive
- Completed: [Wait for Finish]

## Goals
1. 以 VitePress 建置 Aqutter 官方網站：客製首頁（品牌視覺、NativeView 圖層互動展示、安裝與快速開始、OTA 流程、平台支援矩陣）。
2. 自 `Aqutter/aqutter` 的 `docs/` 同步全部文件為文件站，含側邊欄與本地全文搜尋。
3. 透過 GitHub Actions 部署到 `https://aqutter.github.io/`。

## Acceptance / 驗收條件
- **G1 建置與文件完整**
  - 基準：不適用（新專案）
  - 驗收方式：`pnpm typecheck && pnpm build`；確認 `docs/.vitepress/dist/guide/` 下有 16 份文件的 html
  - 門檻：兩個指令退出碼皆 0、VitePress 回報 0 個死鏈、16 份文件全數產出
  - 禁止的捷徑：不得關閉 VitePress 死鏈檢查（`ignoreDeadLinks`）；不得手改同步後的文件
  - 實測：`pnpm typecheck`（`vue-tsc --noEmit`）exit 0、`pnpm build` exit 0（0 error/warn lines）、產出 16 份 guide HTML（2026-12-04 實測）
- **G2 瀏覽器實測**
  - 基準：不適用
  - 驗收方式：本機 `pnpm preview` 後以瀏覽器檢查桌面 1440px 與手機 375px：首頁、深淺色切換、互動元件、文件頁與搜尋
  - 門檻：0 個 console error、無橫向捲軸、互動元件皆可操作、搜尋能命中文件
  - 禁止的捷徑：不得只看建置成功就宣稱版面正確
  - 實測：桌面 1440×900 與手機 375×812 實測 0 console/network errors、0 橫向捲軸、深淺色/NativeView 展開與標籤錯開/安裝與快速開始分頁/16 份文件側欄與搜尋皆通過（2026-12-04/05 實測）

## Architecture
- 所有程式碼符合 `kn-project-code-style`（通用鐵則＋TypeScript：`const` 箭頭函式、型別具名、無 `any`、註解置於上一行、LF 換行）。
- 文件同步：`scripts/sync-docs.mjs` 清空並重建 `docs/guide/`，只做兩項確定性轉換（上層連結改絕對網址、裸角括號包成行內程式碼）；`docs/guide/` 被忽略，不入版控。
- 主題：`docs/.vitepress/theme/` 以設計代幣（`custom.css`）支援深色 OLED 預設與淺色；首頁由 6 個 Vue 元件組成。
- 部署：GitHub Actions 檢出本 repo 與 `Aqutter/aqutter`，同步文件後建置並部署到 GitHub Pages。

## Cross-Repo Scope
無（單一 repo：`Aqutter.github.io`；文件來源 `Aqutter/aqutter` 只被唯讀同步，不修改）。

## Contract / 介面契約
無（單一 repo、單一層）。

## Impact Files
- `package.json`、`tsconfig.json`、`pnpm-lock.yaml`、`pnpm-workspace.yaml`（允許 esbuild 安裝腳本）、`.gitignore`（新增 `_upstream-aqutter/`）(new) — 專案相依與設定。
- `scripts/sync-docs.mjs` (new) — 文件同步與轉換。
- `docs/.vitepress/config.ts`、`docs/index.md` (new) — 站台設定與首頁入口。
- `docs/.vitepress/theme/index.ts`、`custom.css` (new) — 主題與設計代幣。
- `docs/.vitepress/theme/components/*.vue`、`docs/.vitepress/theme/icons.ts`、`docs/.vitepress/theme/composables/useCopy.ts` (new) — 首頁元件、共用圖示與複製回饋。
- `docs/public/*` (new) — 標誌與 favicon。
- `.github/workflows/deploy.yml` (new) — Pages 部署。
- `README.md` (new) — 本機執行說明。

## Open Questions / 待確認事項
無。

## Manual Follow-ups / 人工收尾事項
- **[合併後]** 啟用 GitHub Pages — 到 `https://github.com/Aqutter/Aqutter.github.io/settings/pages` 把 Build and deployment 的 Source 設為「GitHub Actions」，再確認 Deploy workflow 成功並可開啟 `https://aqutter.github.io/` — 這是 repo 設定，需要人在 GitHub 上操作。

## Key Decisions
- **[Milestone / Base Branch]** 使用者選「不指定」，base 為 `main`。
- **[技術棧]** VitePress（使用者選擇）— 內建文件站、全文搜尋，可客製首頁。
- **[Repo]** 另開 `Aqutter/Aqutter.github.io` — 取得根網域，且不動 `Aqutter/aqutter` 的 `shell/` 與 manifest 契約。
- **[完成後]** commit + 開 PR（自動歸檔＋wiki，Rule 12 非互動鏈）。

## Git Completion Policy
- PR 一律以 `--base main` 顯式指定 base。
- 每個 commit 訊息與 PR body 含 `Closes #1`。
- Issue 關閉發生在合併後清理，不在歸檔當下。
- commit 一律自動；選 PR 時每個 Phase 收尾做一般 `git push` 備份，完成時 `git fetch` 後 `git rebase origin/main` 並 `git push --force-with-lease --force-if-includes`。
- PR/archive order: Archive automatically triggered on PR request

## References
- `Aqutter/aqutter` 的 `docs/`（文件正本）
