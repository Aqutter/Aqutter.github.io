# Aqutter.github.io

[Aqutter](https://github.com/Aqutter/aqutter) 的官方網站與文件站：<https://aqutter.github.io/>

以 VitePress 建置。文件正本在 `Aqutter/aqutter` 的 `docs/`，本 repo 不提交同步後的文件，建置前一律重新同步。

## 本機執行

需要 Node.js 20 以上與 pnpm。本機預設把 `Aqutter/aqutter` 放在本 repo 的同層（`../aqutter`）。

```bash
pnpm install
```

```bash
pnpm dev
```

文件來源在別處時：

```bash
node scripts/sync-docs.mjs --source=<docs 目錄>
```

## 建置與檢查

```bash
pnpm typecheck
```

```bash
pnpm build
```

輸出在 `docs/.vitepress/dist/`，可用 `pnpm preview` 預覽。

## 部署

推到 `main` 後，GitHub Actions（`.github/workflows/deploy.yml`）會檢出 `Aqutter/aqutter`、同步文件、建置並部署到 GitHub Pages。第一次需要到 repo 的 Settings → Pages，把 Source 設為 GitHub Actions。

## 授權

Apache-2.0，見 [LICENSE](LICENSE)。
