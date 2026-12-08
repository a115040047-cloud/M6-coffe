# M6 咖啡廳官方網站 — 實作規劃書 (`implementation_plan.md`)

> **規劃階段**：Planning Mode（本階段嚴格不建立或修改任何 HTML / CSS / JS 程式碼）  
> **依據文件**：[PRD.md](./PRD.md)  
> **目標架構**：純前端多頁靜態網站（Standard HTML5 + Vanilla CSS3 + Vanilla JavaScript）

---

## 1. 專案多頁檔案目錄結構樹

依本次規劃指令要求之檔案清單，專案採**扁平根目錄結構**，確保於本機雙擊開啟或部署於任意子目錄皆可使用同層相對路徑（`./`）正常運作，且**確認絕無 `package.json`、`node_modules/` 或任何前端框架／打包建置工具檔案**（如 React、Vue、Angular、Svelte、Next.js、Vite、Webpack、Tailwind CSS、Bootstrap、jQuery）。

```text
M6-coffe/
├── index.html          # 首頁（雜誌風 Hero、招牌大塊蛋糕精選、網美空間、店規精華、門市摘要）
├── team.html           # 分頁二（對應規劃需求之頁面，詳見下方命名對照警示）
├── services.html       # 分頁三（對應規劃需求之頁面，詳見下方命名對照警示）
├── contact.html        # 分頁四（對應規劃需求之頁面，詳見下方命名對照警示）
├── style.css           # 全站單一共用樣式表（含 :root 色彩變數、排版系統與 RWD 斷點）
├── script.js           # 全站單一共用原生 JS（漢堡選單開合、菜單篩選／燈箱、空間放大、訂位防呆勾選）
├── PRD.md              # 既有產品需求規格書（保留不異動）
└── img/                # 網站專屬圖片素材資料夾（純靜態圖片資源）
```

> [!WARNING]
> **規格檔案命名衝突警示（Prompt 指令 vs. `PRD.md` §5.2）**  
> 本次指令指定檔案為 `index.html`, `team.html`, `services.html`, `contact.html`, `img/`；然而 [PRD.md](./PRD.md#L130-L143) §5.2 定義之檔案為 `index.html`, `menu.html`, `space.html`, `visit.html`, `images/`。  
> 在未確認最終檔名前，本計畫書第 3 節將**完整保留 `PRD.md` 的 4 大頁面功能規格**，並提供對應映射關係；**請於第 5 節提問中確認最終採用的檔名與圖片資料夾名稱**後再行開發。

---

## 2. 全站色彩計畫與 `style.css` 的 `:root` CSS 變數及 RWD 媒體查詢斷點規劃

### 2.1 全站色彩計畫（Retro Bistro 復古歐風摩登小館）

嚴格以 [PRD.md](./PRD.md#L50-L57) 規定之 **3 個核心 HEX 色票**為主軸，其餘邊框線條、次要文字與懸停狀態皆由核心色透過透明度與微調明度衍生，維持高對比與報刊雜誌質感：

| 角色定位 | CSS 變數名稱 | 色值 / 衍生定義 | 應用情境 |
| :--- | :--- | :--- | :--- |
| **主背景底色** | `--color-bg` | `#FAF6F0` | 全站燕麥奶油白背景、Modal 燈箱底色 |
| **主文字與品牌深色** | `--color-ink` | `#3B2820` | 標題、內文、Logo、主要邊框、頁尾深色區塊 |
| **主按鈕 CTA 強調色** | `--color-accent` | `#C87D55` | 「立即訂位 (`inline`)」主 CTA、重點標籤、互動選中態 |
| **次要文字層次（衍生）** | `--color-ink-muted` | `rgba(59, 40, 32, 0.72)` | 副標題、份量／甜度說明、頁尾次要資訊 |
| **雜誌 `1px` 細框線（衍生）** | `--color-border` | `rgba(59, 40, 32, 0.2)` | 報刊風區塊分隔線、店規卡片框線、導覽列底線 |
| **深框線強調（衍生）** | `--color-border-strong` | `rgba(59, 40, 32, 0.45)` | 表單勾選框、篩選按鈕外框、聚焦外框 |
| **卡片微襯底（衍生）** | `--color-surface` | `rgba(255, 255, 255, 0.55)` | 菜單卡片、店規公告卡、問卷引導卡 |
| **CTA 懸停深色（衍生）** | `--color-accent-hover` | `#B06842` | 按鈕 `:hover` / `:focus-visible` 回饋色 |
| **遮罩層（衍生）** | `--color-overlay` | `rgba(59, 40, 32, 0.65)` | 單品詳情 Modal 與空間大圖燈箱背景遮罩 |

### 2.2 `style.css` 的 `:root` CSS 變數區塊設計

```css
:root {
  /* 核心品牌色票（PRD §3.2） */
  --color-bg: #FAF6F0;
  --color-ink: #3B2820;
  --color-accent: #C87D55;

  /* 衍生層次與框線變數 */
  --color-ink-muted: rgba(59, 40, 32, 0.72);
  --color-border: rgba(59, 40, 32, 0.2);
  --color-border-strong: rgba(59, 40, 32, 0.45);
  --color-surface: rgba(255, 255, 255, 0.55);
  --color-accent-hover: #B06842;
  --color-overlay: rgba(59, 40, 32, 0.65);
  --color-on-accent: #FAF6F0;

  /* 雜誌畫報感字體系統 */
  --font-serif: "Noto Serif TC", "Playfair Display", Georgia, "Times New Roman", serif;
  --font-sans: "Noto Sans TC", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;

  /* 佈局尺寸與間距 */
  --container-max: 1200px;
  --nav-height: 72px;
  --mobile-cta-height: 64px;
  --space-xs: 0.5rem;
  --space-sm: 1rem;
  --space-md: 1.5rem;
  --space-lg: 2.5rem;
  --space-xl: 4rem;
  --border-thin: 1px solid var(--color-border);
  --radius-sm: 4px;
  --transition-base: 0.25s ease;
}
```

### 2.3 RWD 媒體查詢斷點規劃（嚴格對齊 `PRD.md` §5.3）

全站排版採用 **Flexbox** 與 **CSS Grid** 實作，依規格設定三大斷點邏輯：

| 斷點名稱 | 媒體查詢條件 | 佈局與元件行為規劃 |
| :--- | :--- | :--- |
| **手機版強制單欄斷點** | `@media (max-width: 767px)` | 1. 所有多欄網格（招牌蛋糕、菜單卡片、空間 3 區、不對稱圖文、頁尾欄位）強制收斂為**單欄垂直排版**（`grid-template-columns: 1fr`）。<br>2. 頂部主導覽列連結收合為**漢堡選單（Hamburger Menu）**，點擊後向下／側邊展開。<br>3. 頁面底部固定顯示「**立即訂位 (`inline`)**」浮動 CTA 列（`position: fixed; bottom: 0`）。<br>4. `<footer>` 底部設定 `padding-bottom: calc(var(--space-lg) + var(--mobile-cta-height))`，確保頁尾導流連結不被浮動列遮擋。 |
| **平板／桌機斷點** | `@media (min-width: 768px)` | 1. 啟用 Flexbox / CSS Grid 多欄網格佈局（如菜單 2～3 欄、空間 3 區並排或 2 欄交錯）。<br>2. 頂部顯示完整水平導覽列（Logo + 4 分頁連結 + 右側「立即訂位」CTA）。<br>3. 隱藏漢堡選單按鈕與手機底部固定浮動列。 |
| **寬版雜誌容器斷點** | `@media (min-width: 1024px)` | 1. 主要內容區限制於 `max-width: var(--container-max)`（`1200px`）水平置中，搭配較寬裕留白。<br>2. 啟用雜誌畫報風**不對稱圖文比例**（如 `grid-template-columns: 1.25fr 1fr`）與 3 欄展示網格，強化視覺衝擊與閱讀節奏。 |

---

## 3. 4 個分頁的區塊拆解、跨頁導航架構與 `script.js` 選單開合規劃

### 3.1 跨頁導航 (`Navbar`) 與全站共用元件架構

全站 4 頁共用相同結構之 `<header>`、`<footer>` 與手機版底部浮動列，所有內部跳轉皆嚴格使用**同層相對路徑 `./`**：

- **頂部導覽列 (`<header class="site-header">` > `<nav class="navbar">`)**：
  1. **品牌 Logo**（`<a href="./index.html" class="brand-logo">`）：M6 咖啡廳標誌，點擊返回首頁。
  2. **手機版漢堡按鈕**（`<button type="button" class="nav-toggle" aria-expanded="false" aria-controls="primary-nav" aria-label="開啟導覽選單">`）：僅於 `<= 767px` 顯示。
  3. **導覽連結清單**（`<ul id="primary-nav" class="nav-links">`）：包含 4 個分頁連結，當前頁面加上 `.is-active` 與 `aria-current="page"`：
     - 首頁：`./index.html`
     - 分頁二：`./team.html`（或依確認後改為 `./menu.html`）
     - 分頁三：`./services.html`（或依確認後改為 `./space.html`）
     - 分頁四：`./contact.html`（或依確認後改為 `./visit.html`）
  4. **最右側主 CTA 按鈕**：`<a href="[INLINE_URL]" target="_blank" rel="noopener noreferrer" class="btn-cta">立即訂位</a>`（外連 `inline` 線上訂位系統）。
- **頁尾 (`<footer class="site-footer">`)**：
  - 門市摘要（營業時間、地址摘要、低消提醒）、版權聲明。
  - 外部導流連結區：「**LINE 點餐（外帶／自取）**」與「**顧客回饋問卷（Google 表單）**」。
- **手機版底部固定浮動列 (`<div class="mobile-sticky-cta">`)**：
  - 僅於 `max-width: 767px` 顯示，固定「**立即訂位 (`inline`)**」高對比大按鈕，方便 IG 導流之手機訪客單手點擊。

---

### 3.2 4 個分頁的區塊拆解（`<main>` 與 `<section>` 階層）

> [!NOTE]
> 以下拆解同時標註 **Prompt 指定檔名** 與 **PRD §4 對應職責**，確保 `PRD.md` 所有內容與互動規格 100% 落實，不因檔名待定而遺漏任何區塊。

#### 頁面 1：首頁 (`./index.html`)
由上至下包含 5 個語意 `<section>`：
1. **`<section class="hero">` — 滿版雜誌風 Hero Banner**
   - `<h1>` 報刊襯線風大字主標、副標（浪漫網美空間氛圍 × 單塊 NT$250 大塊蛋糕）。
   - 滿版情境主視覺圖 + 主要轉換按鈕「**立即訂位（外連 `inline`）**」與次要導覽「瀏覽蛋糕菜單」。
2. **`<section class="featured-cakes">` — 招牌大塊蛋糕精選**
   - 雜誌畫報網格展示 3～4 款主力大塊蛋糕（強調切片份量感與單塊約 NT$250 可直接折抵低消）。
   - 區塊底部附「查看完整菜單與飲品」按鈕導向菜單分頁。
3. **`<section class="editorial-space">` — 網美空間不對稱畫報圖文**
   - 採用 `1.25fr : 1fr` 不對稱圖文排版（桌機交錯），呈現復古歐風摩登小館與 2～4 人閨蜜聚會打卡氛圍。
   - 附「探索空間實景與訂位須知」按鈕導向空間分頁。
4. **`<section class="house-rules">` — 必讀店規精華公告卡**
   - 以 `1px` 細線框復古卡片醒目條列三大店規，降低 IG 客服私訊量：
     - 每人低消 **NT$250**（可點蛋糕折抵）
     - 假日客滿用餐限時 **90 分鐘**
     - **不開放**預留特定蛋糕口味，亦**不提供**蠟燭與盤飾寫字服務
5. **`<section class="store-overview">` — 門市資訊與導流入口區**
   - 門市地址摘要、每日營業時間與雙入口按鈕（前往 `inline` 訂位／前往門市交通與集點頁）。

#### 頁面 2：蛋糕與飲品菜單頁（Prompt：`./team.html` ↔ PRD：`./menu.html`）
> *備註：若最終決定保留 `team.html` 且需包含咖啡／甜點團隊介紹，可於頂部增設品牌主理人／烘焙團隊引言區塊，下接 PRD 完整菜單互動系統。*
1. **`<section class="page-banner">` — 菜單頁首與外帶導流**
   - 頁面標題、低消折抵說明（單塊約 NT$250 蛋糕即達每人低消），並於頂部配置「**LINE 點餐（外帶／自取）**」CTA 按鈕。
2. **`<section class="menu-controls">` — 原生 JS 即時分類與條件篩選列**
   - **分類切換按鈕群**：`全部` / `大塊蛋糕` / `義式咖啡` / `無咖啡因`
   - **輔助條件篩選標籤**：`單品即達 $250 低消` / `店內人氣必點`
3. **`<section class="menu-grid">` — 3 大品項卡片陳列區**
   - 使用 `<article class="menu-card">` 呈現大塊蛋糕（約 NT$250）、義式咖啡（NT$180–200）、無咖啡因茶飲與氣泡飲（NT$180–200），支援 JS 即時篩選顯示與空狀態提示。
4. **`<section class="menu-takeout-cta">` — 頁面底部外帶導流區**
   - 再次配置「**LINE 點餐（外帶／自取）**」CTA 按鈕，承接瀏覽完畢之外帶訪客。
5. **全域共用彈窗 `<div id="item-modal" class="modal" role="dialog" aria-modal="true" hidden>`（頁面內掛載）**
   - 點擊任一 `<article class="menu-card">` 開啟原生 JS 單品詳情燈箱，顯示：高解析大圖、品項名稱與價格、份量說明（切片大小／甜度指標）、風味介紹，支援關閉鈕、遮罩點擊與 `Esc` 鍵關閉。

#### 頁面 3：空間實景與訂位須知頁（Prompt：`./services.html` ↔ PRD：`./space.html`）
1. **`<section class="page-banner">` — 空間美學頁首**
   - 介紹復古歐風摩登小館（Retro Bistro）設計語彙與 2～4 人聚會／慶生座位設計。
2. **`<section class="space-gallery">` — 3 區空間拍照與座位實景展示**
   - 雜誌感網格呈現 3 個代表性區域（1. 窗邊採光打卡區、2. 歐風雙人木桌區、3. 2～4 人慶生聚會座位區），點擊圖片可透過原生 JS 放大預覽。
3. **`<section class="reservation-checklist">` — 訂位前防呆確認勾選清單**
   - 以細線框卡片條列 3 項強制確認勾選框（Checkbox）：
     1. 我已知悉「每人低消 NT$250，可點大塊蛋糕折抵」
     2. 我已知悉「假日客滿用餐限時 90 分鐘」
     3. 我已知悉「現場不預留蛋糕口味，亦無提供蠟燭／寫字服務」
   - 互動邏輯：未全數勾選前，「前往 `inline` 線上訂位」按鈕呈現鎖定／提示狀態；3 項全數勾選後立即解鎖按鈕並允許點擊跳轉 `inline`。

#### 頁面 4：門市交通與集點問卷頁（Prompt：`./contact.html` ↔ PRD：`./visit.html`）
1. **`<section class="page-banner">` — 門市交通與營業資訊頁首**
   - 門市位置標題與來店前快速須知。
2. **`<section class="location-guide">` — 門市地址、交通指引與地圖**
   - 雙欄（手機單欄）排版：左側展示詳細地址、捷運／公車／停車路線指引、每日營業時間與 IG／電話；右側放置 Google 地圖嵌入框（或導航外部連結按鈕）。
3. **`<section class="stamp-card-rules">` — 紙本集點小卡規則專區**
   - 復古小卡視覺框明確標示為店內**實體紙本小卡**（非線上集點）：**單次消費滿 NT$300 集 1 點，集滿 5 點可兌換 NT$180 飲品乙杯**。
4. **`<section class="feedback-survey">` — 顧客回饋問卷入口**
   - 醒目細線框引導卡片，導向 **Google 表單**填寫用餐體驗回饋，並補充「LINE 點餐（外帶／自取）」輔助連結。

---

### 3.3 外部共用 `script.js` 規劃（原生 Vanilla JavaScript）

`script.js` 以 `DOMContentLoaded` 為單一進入點，依各頁 DOM 元素存在與否安全初始化各模組（避免跨頁缺元素報錯）：

1. **基礎導覽列選單開合模組（全站 4 頁共用 — `initNavbar()`）**
   - 選取 `.nav-toggle` 與 `#primary-nav`。
   - 點擊漢堡按鈕時切換選單 `.is-open` 類別，並同步切換 `aria-expanded`（`"true"` / `"false"`）與按鈕無障礙標籤。
   - **自動收合與防呆機制**：
     - 點擊任一導覽連結後自動收合選單（避免同頁錨點或過場殘留）。
     - 按下鍵盤 `Escape` 鍵時關閉已開啟的手機版選單，並將焦點歸還給 `.nav-toggle`。
     - 監聽 `window.matchMedia('(min-width: 768px)')` 變化，當視窗由手機寬度切換至平板／桌機寬度時，自動移除 `.is-open` 並重設 `aria-expanded="false"`。
2. **菜單即時篩選模組（菜單頁專屬 — `initMenuFilter()`）**
   - 支援「分類按鈕（單選）」與「輔助條件標籤（可組合切換）」雙重條件即時過濾 `.menu-card` 的 `data-category` 與 `data-tags`，無需重新整理頁面。
3. **單品詳情 Modal 燈箱與空間放大預覽模組（`initModal()` / `initSpaceLightbox()`）**
   - 點擊菜單卡片讀取該品項 `data-*` 屬性或對應資料，動態填入 Modal 並顯示；支援點擊關閉按鈕、點擊半透明遮罩或按 `Esc` 關閉。空間頁圖片點擊同理放大預覽。
4. **訂位前防呆 3 項勾選解鎖模組（空間／訂位須知頁專屬 — `initBookingGate()`）**
   - 監聽 3 個必要 Checkbox 的 `change` 事件；僅當 3 項全為 `checked` 時，移除訂位 CTA 按鈕的鎖定態（`aria-disabled="false"` / `.is-unlocked`）並更新提示文案。

---

## 4. 網站所需生成的專屬圖片素材清單

所有圖片建議採用復古歐風摩登小館（Retro Bistro）攝影調性：溫潤木質色調、自然窗光或暖黃室內微光、燕麥奶油與深棕視覺協調感，存放於指定圖片資料夾（`./img/` 或 `./images/`）。

| 序號 | 建議檔名 | 應用頁面與區塊 | 畫面描述 | 長寬比 (Aspect Ratio) |
| :--- | :--- | :--- | :--- | :--- |
| 1 | `hero-bistro-cake.webp` | 首頁 Hero Banner | 復古歐風咖啡廳木桌上擺放一塊切面厚實、層次分明的法式千層／巴斯克大塊蛋糕與手沖咖啡，背景為暖光吊燈、木質百葉窗與微柔焦浪漫小館氛圍。 | `16:9`（桌機滿版橫式） |
| 2 | `cake-mille-crepe.webp` | 首頁精選／菜單頁 | 特寫極具份量感的大塊伯爵茶法式千層蛋糕，金黃焦糖蛋皮層層堆疊鮮奶油，置於復古花邊白瓷盤上，木質桌面搭配銀叉。 | `4:5`（雜誌直式卡片） |
| 3 | `cake-basque.webp` | 首頁精選／菜單頁 | 流心質地的焦香厚切巴斯克乳酪蛋糕，表面微焦深琥珀色，切面濕潤滑順，旁佐少量海鹽與乾燥迷迭香點綴。 | `4:5` |
| 4 | `cake-choco-chiffon.webp` | 首頁精選／菜單頁 | 高挑鬆軟的黑巧克力生乳戚風大塊切片，頂部淋上濃郁甘納許與脆片，呈現單塊 NT$250 的飽滿視覺份量。 | `4:5` |
| 5 | `cake-strawberry-tart.webp` | 首頁精選／菜單頁 | 季節限定草莓卡士達塔大塊切片（或鮮奶油蛋糕），鮮紅草莓切面搭配微酥塔皮，柔和窗光照射下具高食慾感。 | `4:5` |
| 6 | `drink-espresso-latte.webp` | 菜單頁（義式咖啡） | 復古玻璃杯或陶瓷杯盛裝之冰拿鐵／熱拿鐵，細緻奶泡拉花與深烘濃縮咖啡漸層，置於紅磚木桌或大理石小圓桌。 | `4:5` |
| 7 | `drink-sparkling-tea.webp` | 菜單頁（無咖啡因） | 晶瑩透明高腳杯盛裝的粉橘色果香氣泡飲／花草冷泡茶，杯緣綴以新鮮柑橘片與薄荷葉，陽光折射氣泡光影。 | `4:5` |
| 8 | `space-window-corner.webp` | 首頁畫報／空間頁第 1 區 | **窗邊採光打卡區**：復古木框大窗灑入午後暖陽，亞麻窗簾、藤編椅與小圓木桌，桌上有雜誌與咖啡，極具 IG 限動打卡感。 | `3:2` |
| 9 | `space-couple-table.webp` | 空間頁第 2 區 | **歐風雙人木桌區**：深胡桃木色雙人對坐小桌、復古黃銅桌燈、牆面掛置歐風報刊海報與乾燥花束，展現微大人約會氣氛。 | `3:2` |
| 10 | `space-group-seating.webp` | 首頁畫報／空間頁第 3 區 | **2～4 人慶生聚會座位區**：寬敞復古皮質沙發卡座與長木桌，模擬 2～4 人聚會分食多塊蛋糕與飲品的溫馨熱鬧桌面佈局。 | `3:2` |
| 11 | `stamp-card-preview.webp` | 門市與集點頁 | 復古燕麥色厚磅紙質「M6 紙本集點小卡」實體俯拍示意圖，印有深棕襯線字體與 5 格可愛咖啡／蛋糕蓋章印記，旁放木質印章。 | `4:3` |

*(註：上述皆優先規劃以 `.webp` 兼顧高畫質與網頁載入速度；若圖片生成工具輸出 `.png` 或 `.jpg`，將於生成後依實際副檔名統一轉換或對齊引用路徑。)*

---

## 5. 規格未定義清楚或衝突細節提問清單

為確保進入實作階段後能一次到位且完全符合期待，請協助確認以下 **6 項關鍵細節**：

1. **【最優先】4 個分頁檔名與圖片資料夾命名衝突確認**
   - 本次指示限定檔名為 `index.html`, `team.html`, `services.html`, `contact.html` 與 `img/`；而現有 [PRD.md](./PRD.md#L130-L143) §5.2 規定為 `index.html`, `menu.html`, `space.html`, `visit.html` 與 `images/`。
   - **請問應採行哪一種方案？**
     - **方案 A（依 PRD.md 語意）**：使用 `index.html`、`menu.html`、`space.html`、`visit.html` 與 `images/`。
     - **方案 B（嚴格依本次 Prompt 檔名）**：使用 `index.html`、`team.html`、`services.html`、`contact.html` 與 `img/`。若選方案 B，請確認對應方式：例如 `services.html` 承載菜單與點餐服務、`contact.html` 承載門市交通／集點與問卷，以及 `team.html` 是要承載「空間實景與訂位須知」，還是要額外設計「主理人／烘焙團隊介紹 + 空間實景」？

2. **外部系統正式導流網址（PRD §6-1）**
   - `inline` 線上訂位 URL、`LINE 點餐（外帶／自取）` URL、`Google 表單` 顧客回饋問卷 URL 目前皆尚未提供。
   - 實作階段是否先以結構化佔位連結（如 `https://inline.app/` 或 `#placeholder-inline` 搭配明確註解與提示）開發，待上線前再統一替換？

3. **門市基本資料與地圖嵌入資訊（PRD §6-2）**
   - 確切的門市地址、每日營業時間與公休日、聯絡電話、官方 Instagram 帳號（`@...`）、捷運／公車／停車路線文案，以及 Google 地圖嵌入所需的座標或 `<iframe>` URL 目前尚未定義。
   - 開發階段是否先使用符合情境的模擬佔位資料（如台北大安／中山區巷弄模擬地址與標準營業時間）？

4. **菜單實際品項數量與詳細文案（PRD §6-3）**
   - PRD 僅定義 3 大分類價格區間（大塊蛋糕約 NT$250、義式咖啡 NT$180–200、無咖啡因茶飲與氣泡飲 NT$180–200），尚未指定各分類共有幾款、正式品名、切片尺寸／甜度指標與哪幾款掛載「店內人氣必點」標籤。
   - 開發階段建議先設計 **8～10 款**結構化範例品項（例如 4 款大塊蛋糕 + 3 款義式咖啡 + 3 款無咖啡因飲品）以充分展示篩選與 Modal 燈箱功能，請問是否可行？

5. **雜誌襯線字體引入方式（外部 Google Fonts vs. 純離線系統字體）**
   - [PRD.md](./PRD.md#L47-L48) 強調「報刊／雜誌感大字襯線感標題」。請問是否允許在 HTML `<head>` 透過 `<link>` 引入 Google Fonts（如 `Noto Serif TC`、`Playfair Display`）以呈現精緻雜誌感，抑或要求完全離線零外部 CDN 請求（僅使用系統預設襯線字體）？

6. **圖片素材產生方式**
   - 目前專案目錄尚無 `img/` 或 `images/` 資料夾與實拍照片。待計畫核可進入開發時，是否先由 AI 圖片生成工具依據第 4 節清單產出全套一致風格的 Retro Bistro 示意圖檔，待店方攝影圖檔到位後再行替換？
