# PhilAudio LAB

PhilAudio LAB 是一個部署於 GitHub Pages 的個人作品集、聲學研究與工程設計展示網站。網站聚焦於 Acoustic Engineering、Computational Design、Digital Manufacturing、CAD / CAE、3D Printing、AI-assisted Engineering 與 Electroacoustic Research。

目前 repository 名稱是 `PhilAudio-LAB`，因此 GitHub Pages 預期網址為：

```text
https://ponphil2023.github.io/PhilAudio-LAB/
```

## 技術架構

- Vite
- React
- TypeScript
- Tailwind CSS
- React Router
- GitHub Pages
- GitHub Actions

本專案使用 `HashRouter`，網址會呈現類似 `https://ponphil2023.github.io/PhilAudio-LAB/#/projects`。這能降低 GitHub Pages 重新整理子頁時發生 404 的風險。

## 資料夾結構

```text
src/
  components/       共用 UI 元件
  content/          網站主要內容資料
  pages/            路由頁面
  styles/           Tailwind 與全域樣式
  utils/            圖片與路徑 helper
content/
  pages/            未來 CMS 頁面內容預留
  projects/         未來 CMS 專案內容預留
  research/         未來 CMS 研究內容預留
public/
  images/           靜態圖片
docs/
  cms-setup.md      CMS 擴充說明
.github/workflows/
  deploy.yml        GitHub Pages Actions 部署流程
```

## 安裝

```bash
npm install
```

此資料夾也建立了 Python 虛擬環境 `.venv`，未來可用於內容轉換、圖片處理或 CMS migration script：

```powershell
.\.venv\Scripts\Activate.ps1
python --version
```

## 本機開發

```bash
npm run dev
```

Vite 會顯示本機開發網址，通常是：

```text
http://localhost:5173/
```

## Build

```bash
npm run build
```

產出會位於：

```text
dist/
```

## Preview

```bash
npm run preview
```

## GitHub Pages 部署

本專案已建立 `.github/workflows/deploy.yml`。當 push 到 `main` branch 時，GitHub Actions 會自動：

1. checkout repository
2. 安裝 Node.js LTS
3. 執行 `npm ci`
4. 執行 `npm run build`
5. 上傳 `dist`
6. 部署到 GitHub Pages

也可以在 GitHub Actions 頁面手動執行 `workflow_dispatch`。

## GitHub Pages 設定

到 GitHub repository：

```text
Settings → Pages → Build and deployment → Source → GitHub Actions
```

設定完成後，成功部署的網址預期為：

```text
https://ponphil2023.github.io/PhilAudio-LAB/
```

## Vite base path

因為目前 repository 名稱是：

```text
PhilAudio-LAB
```

所以 `vite.config.ts` 必須使用：

```ts
base: "/PhilAudio-LAB/"
```

若未來改成個人主站 repo：

```text
ponphil2023.github.io
```

則需要改成：

```ts
base: "/"
```

目前專案使用 `HashRouter`，不需要額外設定 `BrowserRouter basename`。若未來改用 `BrowserRouter`，project pages 應使用：

```tsx
<BrowserRouter basename="/PhilAudio-LAB">
```

若改為個人主站 repo，則改為：

```tsx
<BrowserRouter basename="/">
```

## React Router / HashRouter

GitHub Pages 是靜態託管，直接重新整理 `/projects/labcem` 這類子頁可能會找不到實體檔案。此專案使用 `HashRouter`，讓路由位於 `#/` 後方，以避免部署後子頁重新整理 404。

`public/404.html` 也提供基本 fallback，會轉回 `/PhilAudio-LAB/`。

## 新增專案

主要專案資料位於：

```text
src/content/projects.ts
```

新增一筆資料即可產生專案卡片與 detail route：

```ts
{
  slug: "new-project",
  title: "New Project",
  subtitle: "Short project subtitle.",
  category: "Acoustic Tool",
  description: "Project description.",
  tags: ["Tag A", "Tag B"],
  image: "/images/projects/new-project.jpg"
}
```

專案 detail 頁會使用：

```text
/#/projects/new-project
```

## 更新圖片

圖片建議放在：

```text
public/images/projects/
public/images/research/
```

在內容資料中使用以 `/images/...` 開頭的路徑。專案內的 `assetPath()` helper 會自動套用 Vite base path，避免部署到 `/PhilAudio-LAB/` 後圖片路徑失效。

## 修改網站基本資料

網站名稱、Email、GitHub、首頁描述與身份資訊位於：

```text
src/content/site.ts
```

導覽列位於：

```text
src/content/navigation.ts
```

研究方向位於：

```text
src/content/research.ts
```

## 未來接 Pages CMS / Decap CMS

目前第一階段使用 TypeScript 內容資料，方便快速部署與維護。未來可以改成：

- Markdown frontmatter
- JSON
- YAML
- Pages CMS
- Decap CMS

CMS 擴充說明請見：

```text
docs/cms-setup.md
```

建議先完成靜態網站部署，再進行 CMS schema 與內容格式轉換。

## 常見問題排除

### 部署後 CSS 或 JS 404

確認 `vite.config.ts`：

```ts
base: "/PhilAudio-LAB/"
```

若 repository 名稱或部署網址改變，需要同步修改 base path。

### 子頁重新整理 404

本專案預設使用 `HashRouter`，請確認網址中有 `#/`。例如：

```text
https://ponphil2023.github.io/PhilAudio-LAB/#/projects/labcem
```

### GitHub Actions 使用 npm ci 失敗

請先在本機執行：

```bash
npm install
```

確認產生 `package-lock.json` 後再 commit。

### GitHub Pages 沒有更新

確認：

1. `main` branch 已 push
2. GitHub Pages Source 設為 GitHub Actions
3. Actions workflow 沒有失敗
4. 網址為 `https://ponphil2023.github.io/PhilAudio-LAB/`

