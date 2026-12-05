# 2612041828 - build-official-site

- Created: 2026-12-04 18:28 / Archived: 2026-12-05 10:28
- Issue: Aqutter/Aqutter.github.io#1
- Milestone: N/A / Base Branch: main

## Summary
以 VitePress 建置 Aqutter 官方網站與文件站，提供客製首頁（品牌視覺、NativeView 圖層互動展示、快速開始、Ed25519 OTA 流程與平台矩陣），並透過同步腳本把 `Aqutter/aqutter` 的 16 份文件整合為含本地搜尋的文件站與 GitHub Pages 自動部署流程。

## Cross-Repo Scope
無（單一 repo：`Aqutter.github.io`；文件來源 `Aqutter/aqutter` 僅唯讀同步）。

## Key Decisions
- **[Milestone / Base Branch]** 未指定 milestone，base 為 `main`。
- **[技術棧]** 選用 VitePress `1.6.4` + TypeScript — 內建文件站與本地搜尋，同時支援客製 Vue 首頁元件。
- **[Repo]** 另開 `Aqutter/Aqutter.github.io` — 取得根網域且不更動 `Aqutter/aqutter` 的 `shell/` 與 manifest 契約。
- **[完成後]** commit + 開 PR（自動歸檔＋wiki，Rule 12 非互動鏈）。

## Acceptance Results
- G1 建置與文件完整：typecheck 與 build 皆退出碼 0、0 死鏈、16 份文件 → `vue-tsc --noEmit` 與 `vitepress build` 皆退出碼 0、0 錯誤／警告、16 份 guide HTML 全數產出，通過
- G2 瀏覽器實測：桌面 1440px 與手機 375px、0 console error、無橫向捲軸、互動與搜尋可用 → 兩尺寸實測 0 console/network errors、0 橫向捲軸、深淺色／NativeView 展開與標籤／分頁／16 份文件側欄與搜尋皆通過，通過

## Deviations
- `package.json` 的 `typecheck` 改為 `vue-tsc --noEmit`（純 `tsc` 無法解析 `.vue` 匯入）；新增 `pnpm-workspace.yaml` 允許 `esbuild` 安裝腳本；`.gitignore` 新增 `_upstream-aqutter/`；首頁額外抽出 `icons.ts`、`useCopy.ts`、`Icon.vue`、`SectionHead.vue` 以消除重複邏輯。

## Impact Files
- `package.json`、`tsconfig.json`、`pnpm-lock.yaml`、`pnpm-workspace.yaml`、`.gitignore` (new) — 專案相依、型別檢查與忽略規則。
- `scripts/sync-docs.mjs` (new) — 自 `Aqutter/aqutter/docs` 同步並轉換 16 份文件。
- `docs/.vitepress/config.ts`、`docs/index.md`、`docs/public/*` (new) — 站台設定、品牌資產與首頁入口。
- `docs/.vitepress/theme/custom.css`、`index.ts`、`icons.ts`、`composables/useCopy.ts`、`components/*.vue` (new) — 深淺色設計代幣與 6 區塊首頁元件。
- `.github/workflows/deploy.yml`、`README.md` (new) — GitHub Pages 自動建置部署流程與本機說明。

## Wiki Changes

| 頁面 | 日期 | 版本 | 變動 | Issue | PR |
|---|---|---|---|---|---|
| `platform/site-architecture.md` | 2026-12-05 | — | 建立 | [#1](https://github.com/Aqutter/Aqutter.github.io/issues/1) | — |
