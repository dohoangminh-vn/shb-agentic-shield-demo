(function () {
  "use strict";

  const {
    PRESET_SCENARIOS,
    escapeHtml,
    getScenarioById,
    evaluateTransaction,
  } = window.SHBDemoScenarios;
  const { renderStoryStage } = window.SHBDemoStage;
  const { renderMiniGraphSvg } = window.SHBDemoGraph;
  const { createTour } = window.SHBDemoTour;

  const state = {
    activeView: "saha", // saha | ops | split
    scenarioId: "colan_strong_hold",
    selectedAgentKey: null,
    dailyAlerts: 1,
    maxDailyAlerts: 3,
    abandonedLegitCount: 0,
    killSwitch: false,
    opsOutcome: null,
    customerActionLabel: "Đang hiển thị màn hình SHB SAHA",
    opsDecisionLabel: "Chờ rà soát",
    sessionEvents: [],
    currentEval: null,
  };

  const el = {
    workspace: document.getElementById("mainWorkspace"),
    screenSaha: document.getElementById("screenSaha"),
    screenOps: document.getElementById("screenOps"),
    opsAlertBadge: document.getElementById("opsAlertBadge"),
    btnStartTour: document.getElementById("btnStartTour"),
    // Compact Stepper
    btnPrevScenario: document.getElementById("btnPrevScenario"),
    btnNextScenario: document.getElementById("btnNextScenario"),
    btnScenarioMenu: document.getElementById("btnScenarioMenu"),
    stepperIdxText: document.getElementById("stepperIdxText"),
    stepperNameText: document.getElementById("stepperNameText"),
    scenarioDropdown: document.getElementById("scenarioDropdown"),
    // Stage + Bridge
    storyStageContainer: document.getElementById("storyStageContainer"),
    stageBridgeArrow: document.getElementById("stageBridgeArrow"),
    // Phone
    phoneModePill: document.getElementById("phoneModePill"),
    phoneTimeClock: document.getElementById("phoneTimeClock"),
    phoneResultView: document.getElementById("phoneResultView"),
    phoneOutcomeView: document.getElementById("phoneOutcomeView"),
    // Screen 2 Ops
    opsContextBar: document.getElementById("opsContextBar"),
    opsQueueChip: document.getElementById("opsQueueChip"),
    opsReasonChips: document.getElementById("opsReasonChips"),
    opsQuotaInline: document.getElementById("opsQuotaInline"),
    opsHabitMeta: document.getElementById("opsHabitMeta"),
    opsHistoryList: document.getElementById("opsHistoryList"),
    miniGraphContainer: document.getElementById("miniGraphContainer"),
    miniGraphCaption: document.getElementById("miniGraphCaption"),
    opsSyncStatusBox: document.getElementById("opsSyncStatusBox"),
    opsSessionEvents: document.getElementById("opsSessionEvents"),
    btnOpsKillSwitch: document.getElementById("btnOpsKillSwitch"),
    opsKsBtnText: document.getElementById("opsKsBtnText"),
    btnOpenAuditModal: document.getElementById("btnOpenAuditModal"),
    btnDownloadAudit: document.getElementById("btnDownloadAudit"),
    auditModalBackdrop: document.getElementById("auditModalBackdrop"),
    btnCloseAuditModal: document.getElementById("btnCloseAuditModal"),
    auditJsonPre: document.getElementById("auditJsonPre"),
    // Next-Step Story Nudge
    nudgeHintText: document.getElementById("nudgeHintText"),
    btnNextNudge: document.getElementById("btnNextNudge"),
    nudgeBtnText: document.getElementById("nudgeBtnText"),
    toastContainer: document.getElementById("toastContainer"),
  };

  let currentNudgeAction = null;

  function showToast(msg) {
    const div = document.createElement("div");
    div.className = "toast";
    div.textContent = msg;
    el.toastContainer.appendChild(div);
    setTimeout(() => div.remove(), 2500);
  }

  function pushSessionEvent(actor, text) {
    const now = new Date();
    const hhmm = now.toTimeString().slice(0, 5);
    state.sessionEvents.unshift({ time: hhmm, actor, text });
    if (state.sessionEvents.length > 6) state.sessionEvents.pop();
  }

  function setView(view) {
    state.activeView = view;
    document.querySelectorAll(".view-btn").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-view") === view);
    });
    el.workspace.classList.remove("mode-saha", "mode-ops", "mode-split");
    el.workspace.classList.add(`mode-${view}`);

    if (view === "saha") {
      el.screenSaha.classList.remove("hidden");
      el.screenOps.classList.add("hidden");
    } else if (view === "ops") {
      el.screenSaha.classList.add("hidden");
      el.screenOps.classList.remove("hidden");
    } else {
      el.screenSaha.classList.remove("hidden");
      el.screenOps.classList.remove("hidden");
    }
    renderNextNudge();
  }

  function selectScenario(scenId) {
    state.scenarioId = scenId;
    state.selectedAgentKey = null;
    state.opsOutcome = null;
    state.killSwitch = false;
    state.sessionEvents = [];
    state.customerActionLabel =
      scenId === "normal_day_green" || scenId === "watchlist_night_fp"
        ? "Màn xác nhận chuyển bình thường"
        : "Đang xem màn hình SHB SAHA";
    state.opsDecisionLabel =
      scenId === "colan_strong_hold"
        ? "Chờ nhân viên duyệt"
        : scenId === "normal_day_green"
          ? "Không cần can thiệp"
          : "Ghi nhận hậu kiểm";
    el.phoneOutcomeView.classList.add("hidden");
    closeDropdown();
    renderAll();
  }

  function closeDropdown() {
    el.scenarioDropdown.classList.add("hidden");
    el.btnScenarioMenu.setAttribute("aria-expanded", "false");
  }

  function renderScenarioStepper() {
    const idx = Math.max(0, PRESET_SCENARIOS.findIndex((s) => s.id === state.scenarioId));
    const current = PRESET_SCENARIOS[idx];
    const cleanName = current.tabLabel.replace(/^\d+\.\s*/, "");
    const toneMap = {
      normal_day_green: "tone-ok",
      watchlist_night_fp: "tone-info",
      colan_mild_warn: "tone-warn",
      colan_strong_hold: "tone-danger",
      no_shield_baseline: "tone-muted",
    };

    el.stepperIdxText.textContent = `${idx + 1}/${PRESET_SCENARIOS.length}`;
    el.stepperIdxText.className = `stepper-idx ${toneMap[current.id] || ""}`;
    el.stepperNameText.textContent = cleanName;

    el.scenarioDropdown.innerHTML = PRESET_SCENARIOS.map((s, i) => {
      const isActive = s.id === state.scenarioId;
      return `
        <button type="button" class="stepper-opt ${isActive ? "active" : ""}" data-scen-id="${s.id}" role="option" aria-selected="${isActive}">
          <div class="stepper-opt-top">
            <span>${escapeHtml(s.tabLabel)}</span>
            <span style="font-size:11px;color:#64748b;">${i + 1}/5</span>
          </div>
          <div class="stepper-opt-sub">${escapeHtml(s.shortTitle)}</div>
        </button>
      `;
    }).join("");

    el.scenarioDropdown.querySelectorAll(".stepper-opt").forEach((btn) => {
      btn.addEventListener("click", () => selectScenario(btn.getAttribute("data-scen-id")));
    });
  }

  function renderNextNudge() {
    if (state.activeView === "saha") {
      if (state.scenarioId === "colan_strong_hold") {
        el.nudgeHintText.textContent = "Đã thấy SHB SAHA tạm giữ bảo vệ — xem phía Ngân hàng xử lý tiếp:";
        el.nudgeBtnText.textContent = "Sang Góc nhìn Ngân hàng (Fraud Ops)";
        currentNudgeAction = () => setView("ops");
      } else if (state.scenarioId === "normal_day_green") {
        el.nudgeHintText.textContent = "Giao dịch sạch chuyển thẳng không bật cảnh báo — so sánh khi có rủi ro cao:";
        el.nudgeBtnText.textContent = "Xem Trường hợp 4/5: Tạm giữ bảo vệ";
        currentNudgeAction = () => selectScenario("colan_strong_hold");
      } else {
        el.nudgeHintText.textContent = "So sánh với giao dịch thông thường không gây phiền khách:";
        el.nudgeBtnText.textContent = "Xem Trường hợp 1/5: Bình thường";
        currentNudgeAction = () => selectScenario("normal_day_green");
      }
    } else if (state.activeView === "ops") {
      el.nudgeHintText.textContent = "Muốn thấy thao tác duyệt của nhân viên đồng bộ ngay trên app khách?";
      el.nudgeBtnText.textContent = "Mở Chế độ Song song 2 chiều";
      currentNudgeAction = () => setView("split");
    } else {
      el.nudgeHintText.textContent = "Thử bấm 'Cho qua' bên trái để thấy app bên phải mở ngay, hoặc xem luồng 4 Tác nhân:";
      el.nudgeBtnText.textContent = "Quay lại Luồng 4 Tác nhân (SAHA)";
      currentNudgeAction = () => setView("saha");
    }
  }

  function renderPhoneView(res) {
    const inp = res.input;
    const ui = res.customerUi;
    el.phoneTimeClock.textContent = inp.timeLabel;

    const pillLabels = {
      STANDARD_CONFIRM: "0 cảnh báo",
      STANDARD_WATCH: "Không chặn",
      MILD_REMINDER: "Nhắc nhẹ",
      STRONG_HOLD: "Tạm giữ bảo vệ",
      NO_SHIELD_LOSS: "Chưa bật Shield",
      FAIL_OPEN: "Fail-open 24/7",
      THROTTLED: "Giới hạn nhắc",
    };
    el.phoneModePill.textContent = pillLabels[ui.mode] || "SHB SAHA";
    el.phoneModePill.className = `phone-status-pill tone-${ui.tone || "neutral"}`;

    el.phoneOutcomeView.classList.add("hidden");
    el.phoneResultView.classList.remove("hidden");

    const opsSyncBanner =
      state.opsOutcome === "ALLOW_PASS"
        ? `<div class="ops-sync-pill">✓ Ngân hàng đã duyệt mở — Có thể chuyển ngay</div>`
        : state.opsOutcome === "HOLD_VERIFY"
          ? `<div class="ops-sync-pill is-hold">☎ Ngân hàng đã giữ lệnh &amp; đang gọi xác minh</div>`
          : "";

    if (ui.mode === "STANDARD_CONFIRM" || ui.mode === "STANDARD_WATCH" || ui.mode === "FAIL_OPEN") {
      const badgeText =
        ui.mode === "STANDARD_CONFIRM"
          ? "Chuyển bình thường · 0 cảnh báo"
          : ui.mode === "STANDARD_WATCH"
            ? "Không bị chặn · Chuyển ngay"
            : "Luồng chuẩn 24/7 (Fail-open)";
      el.phoneResultView.innerHTML = `
        ${opsSyncBanner}
        <div class="std-confirm-head">
          <div class="std-confirm-kicker">Xác nhận chuyển khoản</div>
          <div class="std-confirm-amount">${escapeHtml(inp.amountFmt)}</div>
          <span class="std-confirm-badge ${ui.mode === "STANDARD_WATCH" ? "is-info" : ""}">${escapeHtml(badgeText)}</span>
        </div>

        <div class="std-detail-list">
          <div class="std-row"><span>Tài khoản nguồn</span><b>${escapeHtml(inp.senderShort)}</b></div>
          <div class="std-row"><span>Người nhận</span><b>${escapeHtml(inp.receiverName)}</b></div>
          <div class="std-row"><span>Ngân hàng</span><b>${escapeHtml(inp.receiverMeta || "SHB")}</b></div>
          <div class="std-row"><span>Phí giao dịch</span><b>Miễn phí (0 đ)</b></div>
        </div>

        <div class="std-hint">${escapeHtml(ui.reassuranceVi)}</div>

        <div class="phone-actions">
          <button type="button" class="phone-btn-primary" id="btnPhonePrimary">${escapeHtml(ui.primaryCta)}</button>
        </div>
      `;
      bindPhoneButtons(res);
      return;
    }

    const simoShort = inp.simoListed ? "Có trên SIMO" : "Chưa có SIMO";
    const bulletsHtml = (ui.shortBullets || []).map((b) => `<li>${escapeHtml(b)}</li>`).join("");

    // Replace cluttered secondary boxes with clean subtle text links
    const secondaryLinks = ui.showCallButtons
      ? `<div class="phone-secondary-links">
          <button type="button" class="phone-text-link" id="btnCallHotline">${escapeHtml(ui.callHotlineCta)}</button>
          <span class="link-sep" aria-hidden="true">·</span>
          <button type="button" class="phone-text-link" id="btnPhoneSecondary">${escapeHtml(ui.secondaryCta)}</button>
        </div>`
      : ui.secondaryCta
        ? `<div class="phone-secondary-links">
            <button type="button" class="phone-text-link" id="btnPhoneSecondary">${escapeHtml(ui.secondaryCta)}</button>
          </div>`
        : "";

    el.phoneResultView.innerHTML = `
      <div class="tx-summary-card">
        <div>
          <div class="tx-meta">${escapeHtml(inp.senderShort)} · <b>${escapeHtml(inp.timeLabel)}</b></div>
          <div class="tx-amount">${escapeHtml(inp.amountFmt)}</div>
          <div class="tx-meta">Đến: <b>${escapeHtml(inp.receiverName)}</b></div>
        </div>
        <div class="tx-simo-pill">${escapeHtml(simoShort)}</div>
      </div>

      ${opsSyncBanner}

      <div class="alert-card tone-${ui.tone}">
        <div class="alert-headline">${escapeHtml(ui.headline)}</div>
        <ul class="alert-bullets">${bulletsHtml}</ul>
        ${ui.reassuranceVi ? `<div class="alert-reassure">${escapeHtml(ui.reassuranceVi)}</div>` : ""}
        ${ui.pauseQuestionVi ? `<div class="pause-question-box">“${escapeHtml(ui.pauseQuestionVi)}”</div>` : ""}
      </div>

      <div class="phone-actions">
        <button type="button" class="phone-btn-primary ${ui.tone === "danger" ? "is-danger" : ""}" id="btnPhonePrimary">${escapeHtml(ui.primaryCta)}</button>
        ${secondaryLinks}
      </div>

      <div class="phone-foot-note">
        <span>${escapeHtml(ui.nonAccusatoryNote)}</span>
        <b>${escapeHtml(ui.quotaLabel)}</b>
      </div>
    `;

    bindPhoneButtons(res);
  }

  function showPhoneOutcome(iconClass, iconChar, title, desc, custLabel, opsLabel, opsOutcome) {
    state.customerActionLabel = custLabel;
    if (opsLabel) state.opsDecisionLabel = opsLabel;
    if (opsOutcome) state.opsOutcome = opsOutcome;
    pushSessionEvent("SHB SAHA", custLabel);

    el.phoneResultView.classList.add("hidden");
    el.phoneOutcomeView.classList.remove("hidden");
    el.phoneOutcomeView.innerHTML = `
      <div class="outcome-box">
        <div class="outcome-icon ${iconClass}">${iconChar}</div>
        <h3 style="margin:0;color:#0B2545;font-size:16px;">${escapeHtml(title)}</h3>
        <p style="margin:0;color:#475569;font-size:12.5px;line-height:1.45;">${escapeHtml(desc)}</p>
        <button type="button" class="phone-text-link" id="btnBackToAlert">← Quay lại màn hình trước</button>
      </div>
    `;
    document.getElementById("btnBackToAlert").addEventListener("click", () => {
      state.opsOutcome = null;
      el.phoneOutcomeView.classList.add("hidden");
      el.phoneResultView.classList.remove("hidden");
      renderStageAndBridge(state.currentEval);
      renderOpsScreen(state.currentEval);
    });

    renderStageAndBridge(state.currentEval);
    renderOpsScreen(state.currentEval);
  }

  function bindPhoneButtons(res) {
    const ui = res.customerUi;
    const primaryBtn = document.getElementById("btnPhonePrimary");
    if (primaryBtn) {
      primaryBtn.addEventListener("click", () => {
        if (ui.mode === "NO_SHIELD_LOSS") {
          selectScenario("colan_strong_hold");
          return;
        }
        if (ui.mode === "MILD_REMINDER" || ui.mode === "STRONG_HOLD") {
          showPhoneOutcome(
            "safe",
            "✓",
            `Đã hủy lệnh · Giữ trọn ${res.input.amountFmt}`,
            "Số dư vẫn nguyên vẹn trong tài khoản SHB của Quý khách.",
            "Khách tự bấm Hủy giữ tiền",
            "Khách tự hủy an toàn",
            "CUSTOMER_SAFE"
          );
        } else {
          showPhoneOutcome(
            "safe",
            "✓",
            `Chuyển tiền thành công ${res.input.amountFmt}`,
            `Đã chuyển đến ${res.input.receiverName} qua SHB SAHA (0 ma sát).`,
            "Đã xác nhận chuyển tiền thành công",
            ui.mode === "STANDARD_WATCH" ? "Khách đã chuyển · Hậu kiểm sạch" : "Thông suốt",
            "CUSTOMER_SENT"
          );
        }
      });
    }

    const secondaryBtn = document.getElementById("btnPhoneSecondary");
    if (secondaryBtn) {
      secondaryBtn.addEventListener("click", () => {
        if (ui.mode === "STRONG_HOLD") {
          showPhoneOutcome(
            "warn",
            "!",
            "Đã chuyển cán bộ SHB xác minh",
            "Hồ sơ đã đồng bộ ngay sang Bàn làm việc Fraud Ops để nhân viên kiểm tra cuối.",
            "Khách chọn 'Xác minh tiếp' → Chờ Ops",
            "Chờ Fraud Ops duyệt mở"
          );
        } else {
          showPhoneOutcome(
            "safe",
            "✓",
            `Quý khách xác nhận chuyển ${res.input.amountFmt}`,
            "Mức nghi ít tôn trọng quyền tự quyết sau khi khách đã dừng kiểm tra.",
            "Khách xác nhận vẫn chuyển",
            "Hậu kiểm: Khách tự chuyển",
            "CUSTOMER_SENT"
          );
        }
      });
    }

    const hotlineBtn = document.getElementById("btnCallHotline");
    if (hotlineBtn) {
      hotlineBtn.addEventListener("click", () => {
        showPhoneOutcome(
          "call",
          "☎",
          "Đang kết nối Tổng đài SHB 1900 5454 22",
          "Hồ sơ giao dịch đã đồng bộ sẵn trên màn hình Fraud Ops để hỗ trợ ngay.",
          "Khách gọi Tổng đài 1900 5454 22",
          "Đang nối máy tổng đài & Ops"
        );
      });
    }
  }

  function renderStageAndBridge(res) {
    renderStoryStage(
      el.storyStageContainer,
      res,
      {
        opsOutcome: state.opsOutcome,
        selectedAgentKey: state.selectedAgentKey,
      },
      (agentKey) => {
        state.selectedAgentKey = state.selectedAgentKey === agentKey ? null : agentKey;
        renderStageAndBridge(res);
      }
    );
    const tone =
      state.opsOutcome === "ALLOW_PASS" || state.opsOutcome === "CUSTOMER_SENT" || res.interventionLevel === "NORMAL_PASS"
        ? "ok"
        : state.opsOutcome === "HOLD_VERIFY" || res.interventionLevel === "STRONG_HOLD" || res.interventionLevel === "NO_SHIELD_BYPASS"
          ? "danger"
          : res.interventionLevel === "MILD_REMINDER"
            ? "warn"
            : "info";
    el.stageBridgeArrow.className = `stage-bridge-arrow tone-${tone}`;
    el.opsAlertBadge.classList.toggle("hidden", !res.opsReport.allowOpsDecision);
  }

  function renderOpsScreen(res) {
    const inp = res.input;
    const habit = inp.senderHabit || {
      typicalHours: "07:00 – 20:00",
      avgAmountLabel: "1,5 – 2 triệu",
      offHoursCount30d: 0,
      recentHistory: [],
    };

    el.opsContextBar.innerHTML = `
      <span>Mã GD: <code>${escapeHtml(res.auditRecord.tx_id)}</code></span>
      <span>PII ẩn danh (NĐ 13): <code>${escapeHtml(res.senderHash)}</code> → <code>${escapeHtml(res.receiverHash)}</code></span>
      <span>SIMO: <b>${inp.simoListed ? "Có trên DS" : "Chưa có"}</b></span>
      <span>TT 53: <b>Nhóm Trung bình (chỉ cảnh báo)</b></span>
    `;

    el.opsQueueChip.textContent = res.opsReport.queueStatus;
    el.opsQueueChip.className = `ops-chip tone-${res.opsReport.queueTone || "muted"}`;

    el.opsReasonChips.innerHTML = (res.opsReport.taggedReasons || [])
      .map(
        (r) => `
      <div class="reason-row tone-${r.tone || "muted"}">
        <span class="reason-tag">${escapeHtml(r.agent)}</span>
        <span>${escapeHtml(r.text)}</span>
      </div>`
      )
      .join("");

    el.opsQuotaInline.textContent = `· Nhắc: ${state.dailyAlerts}/${state.maxDailyAlerts} · Bỏ dở: ${state.abandonedLegitCount}`;

    el.opsHabitMeta.innerHTML = `
      <div class="habit-stat"><div class="lbl">Giờ quen</div><div class="val">${escapeHtml(habit.typicalHours)}</div></div>
      <div class="habit-stat"><div class="lbl">Mức TB</div><div class="val">${escapeHtml(habit.avgAmountLabel)}</div></div>
      <div class="habit-stat"><div class="lbl">Ngoài giờ 30d</div><div class="val">${habit.offHoursCount30d} lần</div></div>
    `;

    el.opsHistoryList.innerHTML = (habit.recentHistory || [])
      .map(
        (h) => `
      <div class="hist-row">
        <span><b>${escapeHtml(h.time)}:</b> ${escapeHtml(h.desc)}</span>
        <span class="hist-status">${escapeHtml(h.status)}</span>
      </div>`
      )
      .join("");

    renderMiniGraphSvg(el.miniGraphContainer, res, (node) => {
      if (node) el.miniGraphCaption.innerHTML = `<b>${escapeHtml(node.label)}:</b> ${escapeHtml(node.detail)}`;
    });

    el.opsSyncStatusBox.innerHTML = `
      <b>Ai quyết định cuối?</b> ${escapeHtml(res.finalDecisionOwner)}<br/>
      <b>Khách (SAHA):</b> ${escapeHtml(state.customerActionLabel)}<br/>
      <b>Quyết định Ops:</b> ${escapeHtml(state.opsDecisionLabel)}
    `;

    el.btnOpsKillSwitch.classList.toggle("active", state.killSwitch);
    el.opsKsBtnText.textContent = state.killSwitch
      ? "Đang Ngắt AI (Bật lại)"
      : "Ngắt AI (Fail-open)";

    const events = state.sessionEvents.length
      ? state.sessionEvents
      : [{ time: inp.timeLabel, actor: "Multi-Agent", text: res.opsReport.queueStatus }];
    el.opsSessionEvents.innerHTML = events
      .slice(0, 4)
      .map((ev) => `<div><b>[${escapeHtml(ev.time)}] ${escapeHtml(ev.actor)}:</b> ${escapeHtml(ev.text)}</div>`)
      .join("");

    const fullAudit = {
      ...res.auditRecord,
      customer_latest_action: state.customerActionLabel,
      human_ops_decision: state.opsDecisionLabel,
    };
    el.auditJsonPre.textContent = JSON.stringify(fullAudit, null, 2);
  }

  function renderAll() {
    const input = getScenarioById(state.scenarioId);
    const res = evaluateTransaction(input, {
      dailyAlerts: state.dailyAlerts,
      maxDailyAlerts: state.maxDailyAlerts,
      abandonedLegitCount: state.abandonedLegitCount,
      killSwitch: state.killSwitch,
    });
    state.currentEval = res;

    renderScenarioStepper();
    renderStageAndBridge(res);
    renderPhoneView(res);
    renderOpsScreen(res);
    renderNextNudge();
  }

  const tour = createTour({
    onBeforeStart: () => {
      closeDropdown();
      setView("saha");
    },
  });

  function initEventListeners() {
    document.querySelectorAll(".view-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        closeDropdown();
        setView(btn.getAttribute("data-view"));
      });
    });

    el.btnStartTour.addEventListener("click", () => tour.start(true));

    el.btnPrevScenario.addEventListener("click", () => {
      const idx = PRESET_SCENARIOS.findIndex((s) => s.id === state.scenarioId);
      const prevIdx = (idx - 1 + PRESET_SCENARIOS.length) % PRESET_SCENARIOS.length;
      selectScenario(PRESET_SCENARIOS[prevIdx].id);
    });

    el.btnNextScenario.addEventListener("click", () => {
      const idx = PRESET_SCENARIOS.findIndex((s) => s.id === state.scenarioId);
      const nextIdx = (idx + 1) % PRESET_SCENARIOS.length;
      selectScenario(PRESET_SCENARIOS[nextIdx].id);
    });

    el.btnScenarioMenu.addEventListener("click", (e) => {
      e.stopPropagation();
      const hidden = el.scenarioDropdown.classList.toggle("hidden");
      el.btnScenarioMenu.setAttribute("aria-expanded", String(!hidden));
    });

    document.addEventListener("click", (e) => {
      if (!el.scenarioDropdown.contains(e.target) && !el.btnScenarioMenu.contains(e.target)) {
        closeDropdown();
      }
    });

    el.btnNextNudge.addEventListener("click", () => {
      if (typeof currentNudgeAction === "function") {
        currentNudgeAction();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });

    el.btnOpsKillSwitch.addEventListener("click", () => {
      state.killSwitch = !state.killSwitch;
      state.opsOutcome = null;
      pushSessionEvent(
        "Công tắc ngắt",
        state.killSwitch ? "BẬT Fail-open (Điều 22 TT 53)" : "Khôi phục SHB Agentic Shield"
      );
      state.opsDecisionLabel = state.killSwitch ? "Đang ngắt AI (Fail-open)" : "Hoạt động bình thường";
      renderAll();
      showToast(state.killSwitch ? "Đã bật Ngắt AI (Fail-open TT 53)." : "Đã bật lại SHB Agentic Shield.");
    });

    document.querySelectorAll("[data-ops-action]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const act = btn.getAttribute("data-ops-action");
        state.opsOutcome = act;
        if (act === "ALLOW_PASS") {
          state.opsDecisionLabel = "Duyệt: Cho qua — Không khóa oan";
          state.customerActionLabel = "Ngân hàng đã duyệt mở chuyển ngay";
          pushSessionEvent("Fraud Ops", "Cho qua — Không khóa oan");
          showToast("Đã duyệt cho qua — đồng bộ mở trên SHB SAHA.");
        } else if (act === "HOLD_VERIFY") {
          state.opsDecisionLabel = "Giữ lệnh & Gọi xác minh";
          state.customerActionLabel = "Đang xác minh qua điện thoại với SHB";
          pushSessionEvent("Fraud Ops", "Xác nhận giữ lệnh & gọi xác minh");
          showToast("Đã giữ lệnh & khởi tạo gọi xác minh khách hàng.");
        }
        renderStageAndBridge(state.currentEval);
        renderPhoneView(state.currentEval);
        renderOpsScreen(state.currentEval);
      });
    });

    el.btnOpenAuditModal.addEventListener("click", () => {
      el.auditModalBackdrop.classList.remove("hidden");
    });
    el.btnCloseAuditModal.addEventListener("click", () => {
      el.auditModalBackdrop.classList.add("hidden");
    });
    el.auditModalBackdrop.addEventListener("click", (e) => {
      if (e.target === el.auditModalBackdrop) {
        el.auditModalBackdrop.classList.add("hidden");
      }
    });

    el.btnDownloadAudit.addEventListener("click", () => {
      const data = {
        ...state.currentEval.auditRecord,
        customer_latest_action: state.customerActionLabel,
        human_ops_decision: state.opsDecisionLabel,
      };
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `audit_${data.tx_id}.json`;
      a.click();
      URL.revokeObjectURL(url);
    });
  }

  initEventListeners();
  renderAll();
  // Auto-start 4-step Spotlight Tour once on first visit to prevent first-load overwhelm
  setTimeout(() => tour.start(false), 260);
})();
