/**
 * SHB Agentic Shield — Progressive-Disclosure Enterprise Flow Canvas (Left Panel)
 * Minimal visual weight: 1-line context strip -> 4 compact Agent chips (click for detail) -> crisp directional output.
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
      return `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>`;
    }
    if (key === "graph") {
      return `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="12" r="3"/><line x1="8.7" y1="7.3" x2="15.3" y2="10.7"/><line x1="8.7" y1="16.7" x2="15.3" y2="13.3"/></svg>`;
    }
    if (key === "compliance") {
      return `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2L4 5.5V11.5C4 16.8 7.4 21.6 12 23C16.6 21.6 20 16.8 20 11.5V5.5L12 2Z"/><polyline points="9 12 11 14 15 10"/></svg>`;
    }
    return `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`;
  }

  function renderStoryStage(containerEl, evalResult, opts = {}, onSelectAgent) {
    if (!containerEl || !evalResult) return;

    const inp = evalResult.input;
    const opsOutcome = opts.opsOutcome || null;
    const selectedKey = opts.selectedAgentKey || null;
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
      ? "TK đã lưu"
      : inp.simoListed
        ? "Có SIMO"
        : "Chưa có trên SIMO";

    const outputArrowText =
      opsOutcome === "ALLOW_PASS"
        ? "Fraud Ops đã duyệt · Mở chuyển ngay"
        : opsOutcome === "HOLD_VERIFY"
          ? "Fraud Ops đã giữ · Đang xác minh"
          : opsOutcome === "CUSTOMER_SAFE"
            ? "Khách đã hủy · Tiền an toàn"
            : opsOutcome === "CUSTOMER_SENT"
              ? "Khách đã chuyển tiền thành công"
              : evalResult.outputArrowLabel;

    let explainText = evalResult.flowExplanationVi;
    if (opsOutcome === "ALLOW_PASS") {
      explainText = "Nhân viên Fraud Ops duyệt Cho qua — Không khóa oan: màn hình SHB SAHA lập tức mở trạng thái cho phép khách chuyển tiền.";
    } else if (opsOutcome === "HOLD_VERIFY") {
      explainText = "Nhân viên Fraud Ops xác nhận giữ lệnh & gọi xác minh: tiền vẫn nguyên vẹn trong tài khoản khách hàng.";
    } else if (opsOutcome === "CUSTOMER_SAFE") {
      explainText = "Khách hàng chủ động hủy lệnh ngay trên SHB SAHA — bảo vệ trọn vẹn số dư trước khi tiền rời tài khoản.";
    } else if (opsOutcome === "CUSTOMER_SENT") {
      explainText = "Khách hàng đã xác nhận và hoàn tất chuyển tiền trực tiếp trên SHB SAHA — trải nghiệm liền mạch 0 ma sát.";
    }

    const selectedAgent = selectedKey ? evalResult.agents.find((a) => a.key === selectedKey) : null;

    const agentsMarkup = evalResult.agents
      .map((ag, idx) => {
        const cls = statusClass(ag.status, shieldOff);
        const isSel = selectedKey === ag.key;
        const arrow =
          idx < evalResult.agents.length - 1
            ? `<div class="flow-step-arrow tone-${flowTone}" aria-hidden="true">
                <svg viewBox="0 0 24 14" width="20" height="12">
                  <line x1="1" y1="7" x2="17" y2="7" class="anim-dash" stroke="currentColor" stroke-width="2" stroke-dasharray="4 3"/>
                  <polyline points="13,3 19,7 13,11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>`
            : "";
        return `
          <div class="agent-card ${cls} ${isSel ? "is-selected" : ""}" data-agent-key="${ag.key}" tabindex="0" role="button" aria-expanded="${isSel}" title="Bấm để xem chi tiết ${escapeHtml(ag.name)}">
            <div class="agent-card-top">
              <span class="agent-icon">${agentIconSvg(ag.key)}</span>
              <span class="agent-name">${escapeHtml(ag.name)}</span>
            </div>
            <div class="agent-pill">${escapeHtml(ag.badge)}</div>
          </div>
          ${arrow}
        `;
      })
      .join("");

    const detailLine = selectedAgent
      ? `<div class="agent-detail-drawer"><b>${escapeHtml(selectedAgent.name)}:</b> ${escapeHtml(selectedAgent.shortDesc)}</div>`
      : `<div class="agent-detail-hint">Chạm vào từng ô Tác nhân để xem chi tiết xử lý (ẩn danh PII NĐ 13: <code>${escapeHtml(evalResult.senderHash)}</code>)</div>`;

    containerEl.innerHTML = `
      <div class="flow-enterprise">
        <!-- Layer 1: Compact Single-Line Context Strip -->
        <div class="ctx-strip">
          <div class="ctx-strip-left">
            <span class="ctx-kicker">BỐI CẢNH</span>
            <span class="ctx-inline">${escapeHtml(inp.senderShort)}</span>
            <span class="ctx-dot">·</span>
            <b class="ctx-amt">${escapeHtml(inp.amountFmt)}</b>
            <span class="ctx-dot">·</span>
            <span class="ctx-inline">${escapeHtml(inp.habitMatchShort)}</span>
            <span class="ctx-dot">·</span>
            <span class="ctx-inline">${escapeHtml(simoTag)}</span>
          </div>
          <span class="lane-tag tone-${flowTone}">${escapeHtml(evalResult.fastLane.badge)}</span>
        </div>

        <!-- Clean Downward Arrow -->
        <div class="flow-down-connector tone-${flowTone}" aria-hidden="true">
          <svg viewBox="0 0 24 22" width="18" height="18">
            <line x1="12" y1="2" x2="12" y2="16" class="anim-dash" stroke="currentColor" stroke-width="2.2" stroke-dasharray="4 3"/>
            <polyline points="7,11 12,18 17,11" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <span>Luồng phân tích 4 Tác nhân (Sidecar · Không sửa Core SHB)</span>
        </div>

        <!-- Layer 2: Ultra-Clean 4-Agent Chips (Progressive Disclosure) -->
        <div class="flow-agents-box">
          <div class="agents-pipeline">
            ${agentsMarkup}
          </div>
          ${detailLine}
        </div>

        <!-- Output Arrow Row pointing into SHB SAHA -->
        <div class="flow-output-bridge tone-${flowTone}">
          <span class="bridge-label">Kết quả đẩy ra SHB SAHA</span>
          <div class="bridge-right">
            <span>${escapeHtml(outputArrowText)}</span>
            <svg viewBox="0 0 34 16" width="28" height="14" aria-hidden="true">
              <line x1="2" y1="8" x2="26" y2="8" class="anim-dash" stroke="currentColor" stroke-width="2.4" stroke-dasharray="5 3"/>
              <polyline points="21,3 29,8 21,13" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
        </div>

        <!-- Layer 3: Concise Explanation & Decision Owner -->
        <div class="flow-explain-card tone-${flowTone}">
          <div class="flow-explain-text">${escapeHtml(explainText)}</div>
          <div class="flow-owner-inline">
            <span><b>Ai quyết định cuối?</b> ${escapeHtml(evalResult.finalDecisionOwner)}</span>
            <span class="owner-sep">·</span>
            <span><b>Fraud Ops:</b> ${escapeHtml(evalResult.opsReport.queueStatus)}</span>
          </div>
        </div>
      </div>
    `;

    containerEl.querySelectorAll(".agent-card").forEach((card) => {
      const trigger = () => {
        const key = card.getAttribute("data-agent-key");
        if (typeof onSelectAgent === "function") onSelectAgent(key);
      };
      card.addEventListener("click", trigger);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          trigger();
        }
      });
    });
  }

  return {
    renderStoryStage,
  };
});
