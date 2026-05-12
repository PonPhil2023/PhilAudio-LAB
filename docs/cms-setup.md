# CMS 擴充規劃

GitHub Pages 是靜態網站託管服務，適合部署由 Vite、React 或其他前端工具產生的 HTML、CSS 與 JavaScript 檔案。

它不能直接提供 Google Sites 類型的即時拖拉編輯器。GitHub Pages 本身不包含後台、不提供登入式內容管理，也不會在伺服器端執行資料庫或 CMS 程式。

若未來希望接近 Google Sites 的編輯體驗，可以考慮 Pages CMS 或 Decap CMS。這類工具會把 GitHub repository 裡的 Markdown、JSON、YAML 與圖片當成內容來源，透過 Git commit 更新網站內容。

目前第一階段內容集中在：

```text
src/content/site.ts
src/content/navigation.ts
src/content/projects.ts
src/content/research.ts
```

未來第二階段可以把這些 TypeScript 資料改為 Markdown frontmatter 或 JSON：

```text
content/
  pages/
  projects/
  research/

public/
  images/
    projects/
    research/
```

建議流程：

1. 第一階段先完成 React 靜態網站與 GitHub Pages 部署。
2. 第二階段整理內容 schema，例如專案標題、分類、描述、tags、圖片欄位。
3. 第三階段導入 Pages CMS 或 Decap CMS，讓內容以 Markdown 或 JSON 管理。
4. 第四階段再加入圖片上傳、草稿流程、內容預覽與多人協作規則。

這樣可以先確保網站穩定上線，再逐步把內容維護體驗升級。

