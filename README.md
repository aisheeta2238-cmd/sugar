# 蜜語手作烘焙 Sugar & Whisk HK（靜態多頁網站）

專為香港特色蛋糕小店設計的純 HTML + CSS + JavaScript 靜態網站，無需任何前端框架或建置步驟，可直接上傳 GitHub 並部署至 Vercel 綁定自訂網域。

## 檔案結構

```text
sugar-whisk-hk/
├── index.html          # 首頁（品牌主張、人氣精選、訂購流程）
├── products.html       # 產品頁（6 款招牌蛋糕、分類篩選、ItemList JSON-LD）
├── about.html          # 自我介紹頁（品牌故事、食材堅持、交收與保存須知）
├── sitemap.xml         # 搜尋引擎網站地圖
├── robots.txt          # 爬蟲規則與 Sitemap 指引
├── vercel.json         # Vercel 部署與快取設定
├── css/
│   └── style.css       # 全站響應式樣式表
├── js/
│   └── main.js         # WhatsApp 落單連結生成 & GTM dataLayer 事件追蹤
└── images/             # 全站圖片資料夾
```

## 上線前 3 個必改設定

1. **更新正式 WhatsApp 電話號碼**：
   - 開啟 `js/main.js`，將第 17 行的 `const SHOP_WHATSAPP_NUMBER = "85265420000";` 改為你的真實 11 位數字號碼（例如 `"85265421234"`）。
   - 同時把 HTML 頁尾顯示文字 `6542-xxxx` 換成真實電話。

2. **換上你的自訂網域（SEO Canonical & Sitemap）**：
   - 全專案搜尋 `https://www.sugarwhiskhk.com`，一次過替換為你在 Vercel 綁定的正式網址（涵蓋 `index.html`、`products.html`、`about.html`、`sitemap.xml` 及 `robots.txt`）。

3. **啟用 Google Tag Manager (GTM) 並串接 GA4**：
   - 在 3 個 `.html` 檔案的 `<head>` 與 `<body>` 開頭，取消 GTM 程式碼的註解，並將 `GTM-XXXXXXX` 換成你的容器 ID。
   - 網站已內建點擊任何 WhatsApp 按鈕時自動推送以下事件至 `window.dataLayer`：
     - **事件名稱 (Event Name)**：`whatsapp_click`
     - **事件參數 (Data Layer Variables)**：`button_location`、`product_name`、`product_price`、`page_path`
   - 只需在 GTM 後台建立「自訂事件觸發條件 (`whatsapp_click`)」並連結至 **GA4 事件代碼**，即可追蹤每款蛋糕的 WhatsApp 落單轉換率。
