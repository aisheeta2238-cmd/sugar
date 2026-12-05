/**
 * 蜜語手作烘焙 Sugar & Whisk HK - 主互動與數據追蹤腳本
 * 包含：
 * 1. GTM dataLayer 自訂事件 (whatsapp_click) -> 供 GA4 接收
 * 2. WhatsApp wa.me 動態預填訊息連結生成
 * 3. 手機版選單開關 & 產品分類篩選
 */

(function () {
  "use strict";

  // 確保全域 dataLayer 已初始化
  window.dataLayer = window.dataLayer || [];

  // 商店 WhatsApp 號碼（注意：正式上線前請把 0000 改為真實後4位數字）
  const SHOP_WHATSAPP_NUMBER = "85265420000";

  /**
   * 推送 whatsapp_click 事件至 GTM dataLayer
   * @param {Object} payload 事件參數
   */
  function trackWhatsAppClick(payload) {
    const eventData = {
      event: "whatsapp_click",
      page_path: window.location.pathname,
      page_title: document.title,
      button_location: payload.location || "unknown",
      product_name: payload.productName || "一般查詢",
      product_price: payload.productPrice || "",
      click_timestamp: new Date().toISOString()
    };

    window.dataLayer.push(eventData);

    // 開發測試階段可於 Console 檢視觸發情況
    if (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1") {
      console.log("[GTM dataLayer push]", eventData);
    }
  }

  /**
   * 綁定所有帶 data-wa-btn 屬性的 WhatsApp 落單／查詢按鈕
   */
  function initWhatsAppButtons() {
    const waButtons = document.querySelectorAll("[data-wa-btn]");

    waButtons.forEach((btn) => {
      const productName = btn.getAttribute("data-product") || "";
      const productPrice = btn.getAttribute("data-price") || "";
      const location = btn.getAttribute("data-location") || "page_button";
      const customMessage = btn.getAttribute("data-message") || "";

      // 自動生成預填 WhatsApp 訊息
      let messageText = customMessage;
      if (!messageText) {
        if (productName) {
          messageText = `你好！我想訂購「${productName}」（${productPrice}），請問邊日可以取餅？`;
        } else {
          messageText = "你好！我想查詢手作蛋糕訂購及檔期資料。";
        }
      }

      const waUrl = `https://wa.me/${SHOP_WHATSAPP_NUMBER}?text=${encodeURIComponent(messageText)}`;
      btn.setAttribute("href", waUrl);
      btn.setAttribute("target", "_blank");
      btn.setAttribute("rel", "noopener noreferrer");

      btn.addEventListener("click", function () {
        trackWhatsAppClick({
          location: location,
          productName: productName || "一般查詢",
          productPrice: productPrice
        });
      });
    });
  }

  /**
   * 手機版漢堡選單切換
   */
  function initMobileMenu() {
    const menuBtn = document.getElementById("mobileMenuBtn");
    const navLinks = document.getElementById("navLinks");

    if (!menuBtn || !navLinks) return;

    menuBtn.addEventListener("click", function () {
      const isOpen = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  /**
   * 產品頁分類篩選功能
   */
  function initProductFilter() {
    const filterBtns = document.querySelectorAll(".filter-btn");
    const productCards = document.querySelectorAll(".product-card[data-category]");

    if (!filterBtns.length || !productCards.length) return;

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", function () {
        filterBtns.forEach((b) => b.classList.remove("active"));
        this.classList.add("active");

        const selectedCategory = this.getAttribute("data-filter");

        productCards.forEach((card) => {
          const cardCategory = card.getAttribute("data-category");
          if (selectedCategory === "all" || cardCategory === selectedCategory) {
            card.classList.remove("hidden");
          } else {
            card.classList.add("hidden");
          }
        });
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initWhatsAppButtons();
    initMobileMenu();
    initProductFilter();
  });
})();
