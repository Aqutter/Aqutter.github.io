<!-- REMINDER: Relative Paths Only! No file:///c:/... -->
# Aqutter.github.io

Aqutter 框架的官方網站與文件站（`https://aqutter.github.io/`）：以 VitePress 建置，文件內容自 `Aqutter/aqutter` 的 `docs/` 同步，透過 GitHub Actions 部署到 GitHub Pages。

## 目前狀態

已完成 VitePress 官網首頁、文件同步腳本與 GitHub Pages 部署流程；詳見[官網架構](wiki/platform/site-architecture.md)。

## 保留鐵則

- **文件正本在 `Aqutter/aqutter/docs/`**：本 repo 不提交同步後的文件（`docs/guide/` 被忽略），建置前一律由同步腳本重新產生。
- **工作分支** `feature/<ID>-<描述>`，PR 併回 `main`。
- **每份計畫綁定一張 GitHub Issue。**

## 驗證

```bash
pnpm typecheck && pnpm build
```

## 全域規則

appFlow: false

## 版本紀錄

只記併回主幹，發佈狀態以 GitHub Release 為準。
