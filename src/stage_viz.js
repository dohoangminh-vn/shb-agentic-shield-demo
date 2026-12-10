/**
 * SHB Agentic Shield — Enterprise Banking Flow Visualizer (Left Column of View 1)
 * Zero cartoon characters, zero night-sky doodles, zero 3-beat buttons.
 * Renders final state immediately with crisp flowing directional arrows pointing into SHB SAHA (Right).
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.SHBDemoStage = factory();
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function statusClass(st, shieldOff) {
    if (shieldOff || st === "INACTIVE" || st === "BYPASSED") return "st-muted";
    if (st === "HIGH") return "st-danger";
    if (st === "WARN" || st === "NOTE" || st === "FAIL_OPEN") return "st-warn";
    return "st-ok";
  }

  function agentIconSvg(key) {
    if (key === "habit") {
      return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>`;
    }
    if (key === "graph") {
      return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="12" r="3"/><line x1="8.7" y1="7.3" x2="15.3" y2="10.7"/><line x1="8.7" y1="16.7" x2="15.3" y2="13.3"/></svg>`;
    }
    if (key === "compliance") {
      return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2L4 5.5V11.5C4 16.8 7.4 21.6 12 23C16.6 21.6 20 16.8 20 11.5V5.5L12 2Z"/><polyline points="9 12 11 14 15 10"/></svg>`;
    }
    return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`;
  }

  function renderStoryStage(containerEl, evalResult, opts = {}) {
    if (!containerEl || !evalResult) return;

    const inp = evalResult.input;
    const opsOutcome = opts.opsOutcome || null;
    const shieldOff = Boolean(inp.shieldDisabled) || evalResult.lane === "FAIL_OPEN";
    const isNormal = evalResult.interventionLevel === "NORMAL_PASS";
    const isWatch = evalResult.interventionLevel === "WATCH_NO_BLOCK";
    const isHold = evalResult.interventionLevel === "STRONG_HOLD";
    const isMild = evalResult.interventionLevel === "MILD_REMINDER";

    const flowTone =
      opsOutcome === "ALLOW_PASS" || isNormal
        ? "ok"
        : opsOutcome === "HOLD_VERIFY" || isHold || evalResult.interventionLevel === "NO_SHIELD_BYPASS"
          ? "danger"
          : isMild
            ? "warn"
            : isWatch
              ? "info"
              : "muted";

    const simoTag = inp.isKnownContact
      ? "TK đã lưu danh bạ"
      : inp.simoListed
        ? "Có trên SIMO"
        : "Chưa có trên SIMO";

    const outputArrowText =
      opsOutcome === "ALLOW_PASS"
        ? "Fraud Ops đã duyệt · Mở chuyển ngay"
        : opsOutcome === "HOLD_VERIFY"
          ? "Fraud Ops đã giữ · Đang xác minh"
          : opsOutcome === "CUSTOMER_SAFE"
            ? "Khách đã hủy · Tiền an toàn"
            : evalResult.outputArrowLabel;

    let explainText = evalResult.flowExplanationVi;
    if (opsOutcome === "ALLOW_PASS") {
      explainText = "Nhân viên Fraud Ops vừa bấm duyệt Cho qua — Không khóa oan: màn hình SHB SAHA bên phải lập tức mở trạng thái cho phép khách chuyển tiền ngay.";
    } else if (opsOutcome === "HOLD_VERIFY") {
      explainText = "Nhân viên Fraud Ops vừa xác nhận giữ lệnh & gọi xác minh: giao dịch tiếp tục được bảo vệ, số dư tài khoản khách hàng vẫn còn nguyên vẹn.";
    } else if (opsOutcome === "CUSTOMER_SAFE") {
      explainText = "Khách hàng đã chủ động dừng giao dịch ngay trên SHB SAHA — bảo vệ trọn vẹn số tiền trước khi rời tài khoản.";
    }

    const agentsMarkup = evalResult.agents
      .map((ag, idx) => {
        const cls = statusClass(ag.status, shieldOff);
        const arrow =
          idx < evalResult.agents.length - 1
            ? `<div class="flow-step-arrow tone-${flowTone}" aria-hidden="true">
                <svg viewBox="0 0 28 16" width="24" height="14">
                  <line x1="2" y1="8" x2="20" y2="8" class="anim-dash" stroke="currentColor" stroke-width="2.2" stroke-dasharray="4 3"/>
                  <polyline points="16,3 23,8 16,13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>`
            : "";
        return `
          <div class="agent-card ${cls}">
            <div class="agent-card-top">
              <span class="agent-icon">${agentIconSvg(ag.key)}</span>
              <span class="agent-name">${escapeHtml(ag.name)}</span>
            </div>
            <div class="agent-pill">${escapeHtml(ag.badge)}</div>
            <div class="agent-sub">${escapeHtml(ag.shortDesc)}</div>
          </div>
          ${arrow}
        `;
      })
      .join("");

    containerEl.innerHTML = `
      <div class="flow-enterprise">
        <!-- Layer 1: Transaction Context Strip -->
        <div class="flow-section">
          <div class="flow-sec-head">
            <span class="flow-sec-kicker">BƯỚC A · BỐI CẢNH GIAO DỊCH ĐẦU VÀO</span>
            <span class="lane-tag tone-${flowTone}">${escapeHtml(evalResult.fastLane.badge)}</span>
          </div>
          <div class="ctx-grid">
            <div class="ctx-cell">
              <span class="ctx-lbl">Người gửi</span>
              <b class="ctx-val">${escapeHtml(inp.senderShort)}</b>
            </div>
            <div class="ctx-cell">
              <span class="ctx-lbl">Giá trị lệnh</span>
              <b class="ctx-val">${escapeHtml(inp.amountFmt)}</b>
            </div>
            <div class="ctx-cell">
              <span class="ctx-lbl">Khung giờ</span>
              <b class="ctx-val">${escapeHtml(inp.habitMatchShort)}</b>
            </div>
            <div class="ctx-cell">
              <span class="ctx-lbl">Đối chiếu SIMO</span>
              <b class="ctx-val">${escapeHtml(simoTag)}</b>
            </div>
          </div>
        </div>

        <!-- Downward Animated Connector -->
        <div class="flow-down-connector tone-${flowTone}" aria-hidden="true">
          <svg viewBox="0 0 24 26" width="22" height="24">
            <line x1="12" y1="2" x2="12" y2="19" class="anim-dash" stroke="currentColor" stroke-width="2.4" stroke-dasharray="4 3"/>
            <polyline points="6,14 12,22 18,14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <span>Luồng 2 làn Sidecar (Không sửa Core Banking SHB)</span>
        </div>

        <!-- Layer 2: 4-Agent Pipeline with Flowing Arrows -->
        <div class="flow-section flow-agents-box">
          <div class="flow-sec-head">
            <span class="flow-sec-kicker">BƯỚC B · PHÂN TÍCH 4 TÁC NHÂN (HIỆN NGAY KẾT QUẢ)</span>
            <span class="flow-sec-meta">PII ẩn danh NĐ 13: <code>${escapeHtml(evalResult.senderHash)}</code></span>
          </div>
          <div class="agents-pipeline">
            ${agentsMarkup}
          </div>
        </div>

        <!-- Output Connector Row: Down to Explanation + Right Arrow into SHB SAHA -->
        <div class="flow-output-bridge tone-${flowTone}">
          <div class="bridge-left">
            <svg viewBox="0 0 24 22" width="18" height="18" aria-hidden="true">
              <line x1="12" y1="2" x2="12" y2="16" class="anim-dash" stroke="currentColor" stroke-width="2.4" stroke-dasharray="4 3"/>
              <polyline points="7,11 12,18 17,11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <span>Kết quả xử lý &amp; giải thích</span>
          </div>
          <div class="bridge-right">
            <span>${escapeHtml(outputArrowText)}</span>
            <svg viewBox="0 0 36 16" width="32" height="14" aria-hidden="true">
              <line x1="2" y1="8" x2="28" y2="8" class="anim-dash" stroke="currentColor" stroke-width="2.6" stroke-dasharray="5 3"/>
              <polyline points="23,3 31,8 23,13" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
        </div>

        <!-- Layer 3: Explicit Result Explanation & Final Decision Owner -->
        <div class="flow-explain-card tone-${flowTone}">
          <div class="flow-explain-text">${escapeHtml(explainText)}</div>
          <div class="flow-owner-row">
            <div class="fo-item">
              <span>Trạng thái SAHA</span>
              <b>${escapeHtml(opts.customerActionLabel || "Đang hiển thị kết quả")}</b>
            </div>
            <div class="fo-item">
              <span>Đẩy về Fraud Ops</span>
              <b>${escapeHtml(evalResult.opsReport.queueStatus)}</b>
            </div>
            <div class="fo-item fo-highlight">
              <span>Ai quyết định cuối?</span>
              <b>${escapeHtml(evalResult.finalDecisionOwner)}</b>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  return {
    renderStoryStage,
  };
});
