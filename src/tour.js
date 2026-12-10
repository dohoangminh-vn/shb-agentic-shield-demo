/**
 * SHB Agentic Shield — Lightweight Zero-Dependency Spotlight Guided Tour
 * Dims surrounding UI and highlights 1 focused region at a time (Desktop + Mobile QR responsive).
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.SHBDemoTour = factory();
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const STORAGE_KEY = "shb_agentic_shield_tour_seen_v1";

  const DEFAULT_STEPS = [
    {
      selector: "#tourTargetScenario",
      title: "1. Chọn nhanh 5 trường hợp",
      body: "Bấm mũi tên ‹ › hoặc mở danh sách để so sánh từ giao dịch Bình thường đến Tạm giữ rủi ro cao.",
    },
    {
      selector: "#storyStageContainer",
      title: "2. Luồng 4 Tác nhân (Trái → Phải)",
      body: "Hệ thống phân tích ngầm theo chiều mũi tên và hiện kết quả tức thì — chạm từng tác nhân để xem chi tiết.",
    },
    {
      selector: "#phoneDevice",
      title: "3. Màn hình khách hàng SHB SAHA",
      body: "Giao dịch sạch chuyển thẳng không bật cảnh báo; chỉ khi có rủi ro mới nhắc nhẹ hoặc tạm giữ (0% điểm rủi ro, 0 chữ AI).",
    },
    {
      selector: "#btnViewOps",
      title: "4. Góc nhìn Ngân hàng (Fraud Ops)",
      body: "Chuyển sang đây để xem đồ thị dòng tiền 2 bước, hồ sơ ẩn danh NĐ 13 và quyền con người quyết định cuối.",
    },
  ];

  function createTour(options = {}) {
    const steps = options.steps || DEFAULT_STEPS;
    const onBeforeStart = typeof options.onBeforeStart === "function" ? options.onBeforeStart : null;
    const onFinish = typeof options.onFinish === "function" ? options.onFinish : null;

    let active = false;
    let index = 0;
    let rootEl = null;
    let spotlightEl = null;
    let popoverEl = null;

    function markSeen() {
      try {
        window.sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {
        // Ignore private browsing storage errors
      }
    }

    function hasSeen() {
      try {
        return window.sessionStorage.getItem(STORAGE_KEY) === "1";
      } catch {
        return false;
      }
    }

    function ensureDom() {
      if (rootEl) return;
      rootEl = document.createElement("div");
      rootEl.className = "tour-root hidden";
      rootEl.setAttribute("role", "dialog");
      rootEl.setAttribute("aria-modal", "true");
      rootEl.setAttribute("aria-label", "Hướng dẫn làm quen giao diện");
      rootEl.innerHTML = `
        <div class="tour-click-catcher" data-tour-dismiss="1"></div>
        <div class="tour-spotlight" id="tourSpotlightBox"></div>
        <div class="tour-popover" id="tourPopoverBox"></div>
      `;
      document.body.appendChild(rootEl);
      spotlightEl = rootEl.querySelector("#tourSpotlightBox");
      popoverEl = rootEl.querySelector("#tourPopoverBox");

      rootEl.querySelector("[data-tour-dismiss]").addEventListener("click", stop);
      window.addEventListener("resize", reposition);
      window.addEventListener("scroll", reposition, true);
      document.addEventListener("keydown", onKeyDown);
    }

    function onKeyDown(e) {
      if (!active) return;
      if (e.key === "Escape") {
        stop();
      } else if (e.key === "ArrowRight" || e.key === "Enter") {
        e.preventDefault();
        next();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        prev();
      }
    }

    function reposition() {
      if (!active || !rootEl) return;
      const step = steps[index];
      const target = step ? document.querySelector(step.selector) : null;
      if (!target) return;

      const rect = target.getBoundingClientRect();
      const pad = 6;
      const top = Math.max(4, rect.top - pad);
      const left = Math.max(4, rect.left - pad);
      const width = Math.min(window.innerWidth - 8, rect.width + pad * 2);
      const height = Math.min(window.innerHeight - 8, rect.height + pad * 2);

      spotlightEl.style.top = `${top}px`;
      spotlightEl.style.left = `${left}px`;
      spotlightEl.style.width = `${width}px`;
      spotlightEl.style.height = `${height}px`;

      // Compute smart non-clipping popover coordinates
      const popRect = popoverEl.getBoundingClientRect();
      const popW = popRect.width || Math.min(330, window.innerWidth - 24);
      const popH = popRect.height || 168;
      const margin = 14;

      let popTop;
      if (rect.bottom + margin + popH <= window.innerHeight - 10) {
        popTop = rect.bottom + margin;
      } else if (rect.top - margin - popH >= 10) {
        popTop = rect.top - margin - popH;
      } else {
        popTop = Math.max(12, window.innerHeight - popH - 14);
      }

      let popLeft = rect.left + rect.width / 2 - popW / 2;
      popLeft = Math.max(12, Math.min(window.innerWidth - popW - 12, popLeft));

      popoverEl.style.top = `${popTop}px`;
      popoverEl.style.left = `${popLeft}px`;
    }

    function renderStep() {
      const step = steps[index];
      const target = document.querySelector(step.selector);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "center" });
      }

      const dotsHtml = steps
        .map((_, idx) => `<span class="tour-dot ${idx === index ? "active" : ""}"></span>`)
        .join("");
      const isLast = index === steps.length - 1;

      popoverEl.innerHTML = `
        <div class="tour-pop-head">
          <span class="tour-step-badge">Bước ${index + 1}/${steps.length}</span>
          <button type="button" class="tour-skip-btn" id="btnTourSkip">Bỏ qua</button>
        </div>
        <h4 class="tour-pop-title">${step.title}</h4>
        <p class="tour-pop-body">${step.body}</p>
        <div class="tour-pop-foot">
          <div class="tour-dots" aria-hidden="true">${dotsHtml}</div>
          <div class="tour-nav-btns">
            ${index > 0 ? `<button type="button" class="tour-btn-ghost" id="btnTourPrev">← Trước</button>` : ""}
            <button type="button" class="tour-btn-primary" id="btnTourNext">${isLast ? "Bắt đầu trải nghiệm ✓" : "Tiếp →"}</button>
          </div>
        </div>
      `;

      popoverEl.querySelector("#btnTourSkip").addEventListener("click", stop);
      popoverEl.querySelector("#btnTourNext").addEventListener("click", next);
      const prevBtn = popoverEl.querySelector("#btnTourPrev");
      if (prevBtn) prevBtn.addEventListener("click", prev);

      // Position immediately + once again after smooth scroll settles
      requestAnimationFrame(() => {
        reposition();
        setTimeout(reposition, 220);
      });
    }

    function start(force = false) {
      if (!force && hasSeen()) return;
      ensureDom();
      if (onBeforeStart) onBeforeStart();
      active = true;
      index = 0;
      rootEl.classList.remove("hidden");
      renderStep();
    }

    function next() {
      if (index < steps.length - 1) {
        index += 1;
        renderStep();
      } else {
        stop();
      }
    }

    function prev() {
      if (index > 0) {
        index -= 1;
        renderStep();
      }
    }

    function stop() {
      if (!active) return;
      active = false;
      markSeen();
      if (rootEl) rootEl.classList.add("hidden");
      if (onFinish) onFinish();
    }

    return {
      start,
      stop,
      next,
      prev,
      isActive: () => active,
      steps,
    };
  }

  return {
    createTour,
    DEFAULT_STEPS,
  };
});
