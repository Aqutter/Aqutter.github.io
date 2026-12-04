# Tasks for 2612041828

## Phase 1 — 專案骨架與文件同步
- [x] 新增 `package.json`、`tsconfig.json`，複製品牌資產到 `docs/public/`
- [x] 新增 `scripts/sync-docs.mjs`
- [x] 新增 `docs/.vitepress/config.ts`（導覽、側邊欄、搜尋）
- [x] `pnpm install` 並同步 16 份文件

## Phase 2 — 視覺系統、首頁與部署
- [x] 設計代幣 `custom.css` 與主題入口 `index.ts`
- [x] 首頁元件：Hero、NativeLayerDemo、FeatureBento、QuickstartTabs、ArchitectureStrip、PlatformMatrix
- [x] `docs/index.md` 與 `README.md`
- [x] `.github/workflows/deploy.yml`

## Phase 3 — 驗證
- [ ] `pnpm typecheck && pnpm build`（0 死鏈、16 份文件）
- [ ] 瀏覽器實測桌面與手機、深淺色、互動與搜尋
