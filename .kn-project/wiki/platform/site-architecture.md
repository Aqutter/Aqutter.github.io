# 官網架構

## Summary
Aqutter 官方網站與文件站採用 VitePress 建置，首頁為客製 Vue 3 元件，文件內容在建置前由同步腳本從主倉庫唯讀拉取並轉換，避免兩處重複維護。

## 運作方式

```json diagram
{
  "type": "flow",
  "title": "文件同步與部署流程",
  "direction": "LR",
  "nodes": [
    { "id": "upstream", "label": "主倉庫文件" },
    { "id": "sync", "label": "同步與轉換", "code": "../../../scripts/sync-docs.mjs" },
    { "id": "build", "label": "VitePress 建置", "code": "../../../docs/.vitepress/config.ts" },
    { "id": "pages", "label": "GitHub Pages", "code": "../../../.github/workflows/deploy.yml" }
  ],
  "edges": [
    { "from": "upstream", "to": "sync", "label": "16 份 markdown" },
    { "from": "sync", "to": "build", "label": "寫入 guide" },
    { "from": "build", "to": "pages", "label": "上傳靜態產物" }
  ]
}
```

![文件同步與部署流程](site-architecture.圖1.svg)

1. 部署工作流程先檢出本倉庫與主倉庫文件目錄。
2. 同步腳本清空目標目錄後複製全部文件，把指向上層目錄的相對連結改為 GitHub 絕對網址，並將非 HTML 標籤的裸角括號包成行內程式碼。
3. 型別檢查通過後執行靜態建置，將產物上傳並部署至 GitHub Pages。

來源：1. [sync-docs.mjs](../../../scripts/sync-docs.mjs)　2. [config.ts](../../../docs/.vitepress/config.ts)　3. [deploy.yml](../../../.github/workflows/deploy.yml)

## 首頁與外觀

| 項目 | 規格 |
|---|---|
| 預設外觀 | 深色模式（支援淺色切換） |
| 核心展示 | NativeView 三層堆疊互動（穿透／鏡像／展開） |
| 搜尋 | VitePress 內建本地全文搜尋 |

來源：1. [custom.css](../../../docs/.vitepress/theme/custom.css)　2. [NativeLayerDemo.vue](../../../docs/.vitepress/theme/components/NativeLayerDemo.vue)

---
[🏠 Wiki](../index.md)
