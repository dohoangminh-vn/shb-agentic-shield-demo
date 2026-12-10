/**
 * SHB Agentic Shield — Pure Business Logic & 5 Banking Scenarios
 * Neutral enterprise banking profiles (no cartoon persona, no voice prompt, zero fabricated metrics).
 * Dual-compatible: browser <script src> and Node require() for unit tests.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.SHBDemoScenarios = factory();
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const PRESET_SCENARIOS = [
    {
      id: "normal_day_green",
      tabLabel: "1. Bình thường",
      shortTitle: "Giao dịch bình thường · Khớp thói quen",
      txId: "TX_SAHA_0915_NORM",
      senderName: "Khách hàng cá nhân · TK •••• 8018",
      senderShort: "TK •••• 8018",
      senderId: "SHB_CUST_8018",
      senderBalanceVnd: 48500000,
      receiverName: "Nguyễn Thị Mai",
      receiverMeta: "SHB · Đã lưu danh bạ",
      receiverId: "SHB_TRUSTED_4412",
      amountVnd: 1800000,
      transferNote: "Chuyen khoan chi tieu gia dinh",
      hour: 9,
      minute: 15,
      habitMatchShort: "09:15 · Khớp giờ quen",
      simoListed: false,
      receiverNew: false,
      receiverAgeLabel: "TK lâu năm (> 4 năm)",
      receiverBurstIn: false,
      receiverFastExit: false,
      isKnownContact: true,
      shieldDisabled: false,
      senderHabit: {
        typicalHours: "07:00 – 20:00",
        avgAmountLabel: "1,5 – 2 triệu",
        offHoursCount30d: 0,
        recentHistory: [
          { time: "Tuần trước · 09:05", desc: "Nguyễn Thị Mai · 1.500.000 đ", status: "Thông suốt" },
          { time: "Tháng trước · 10:12", desc: "Nguyễn Thị Mai · 2.000.000 đ", status: "Thông suốt" },
        ],
      },
    },
    {
      id: "watchlist_night_fp",
      tabLabel: "2. Theo dõi",
      shortTitle: "Ngoài giờ quen · Thanh toán viện phí hợp lệ",
      txId: "TX_SAHA_2230_WATCH",
      senderName: "Khách hàng cá nhân · TK •••• 4420",
      senderShort: "TK •••• 4420",
      senderId: "SHB_CUST_4420",
      senderBalanceVnd: 74200000,
      receiverName: "Phòng khám Đa khoa An Bình",
      receiverMeta: "Ngân hàng khác · Mở 22 ngày",
      receiverId: "SHB_CLINIC_02",
      amountVnd: 8500000,
      transferNote: "Dong tam ung vien phi",
      hour: 22,
      minute: 30,
      habitMatchShort: "22:30 · Ngoài giờ quen",
      simoListed: false,
      receiverNew: true,
      receiverAgeLabel: "TK mở 22 ngày",
      receiverBurstIn: false,
      receiverFastExit: false,
      isKnownContact: false,
      shieldDisabled: false,
      senderHabit: {
        typicalHours: "08:00 – 21:00",
        avgAmountLabel: "~2,5 triệu",
        offHoursCount30d: 1,
        recentHistory: [
          { time: "Tuần trước · 21:15", desc: "Nhà thuốc An Khang · 1.900.000 đ", status: "Thông suốt" },
          { time: "10 ngày trước · 14:40", desc: "Thanh toán học phí · 4.500.000 đ", status: "Thông suốt" },
        ],
      },
    },
    {
      id: "colan_mild_warn",
      tabLabel: "3. Nhắc nhẹ",
      shortTitle: "Nghi ít · Nhắc nhẹ để khách tự cân nhắc",
      txId: "TX_SAHA_2345_MILD",
      senderName: "Khách hàng cá nhân · TK •••• 8018",
      senderShort: "TK •••• 8018",
      senderId: "SHB_CUST_8018",
      senderBalanceVnd: 48500000,
      receiverName: "Nguyễn Văn Tuấn",
      receiverMeta: "Ngân hàng khác · Mở 6 ngày",
      receiverId: "SHB_NEW_MULE_09",
      amountVnd: 9200000,
      transferNote: "Chuyen tien xac minh ho so",
      hour: 23,
      minute: 45,
      habitMatchShort: "23:45 · Lệch thói quen",
      simoListed: false,
      receiverNew: true,
      receiverAgeLabel: "TK mới 6 ngày",
      receiverBurstIn: true,
      receiverFastExit: false,
      isKnownContact: false,
      shieldDisabled: false,
      senderHabit: {
        typicalHours: "07:00 – 20:00",
        avgAmountLabel: "1,5 – 2 triệu",
        offHoursCount30d: 0,
        recentHistory: [
          { time: "Hôm qua · 09:20", desc: "Nguyễn Thị Mai · 1.500.000 đ", status: "Thông suốt" },
          { time: "3 ngày trước · 15:10", desc: "Thanh toán tiền điện · 820.000 đ", status: "Thông suốt" },
        ],
      },
    },
    {
      id: "colan_strong_hold",
      tabLabel: "4. Tạm giữ",
      shortTitle: "Nghi nhiều · Tạm giữ bảo vệ & chuyển Fraud Ops",
      txId: "TX_SAHA_2345_HOLD",
      senderName: "Khách hàng cá nhân · TK •••• 8018",
      senderShort: "TK •••• 8018",
      senderId: "SHB_CUST_8018",
      senderBalanceVnd: 48500000,
      receiverName: "Nguyễn Văn Tuấn",
      receiverMeta: "Ngân hàng khác · Mở 6 ngày",
      receiverId: "SHB_NEW_MULE_09",
      amountVnd: 9200000,
      transferNote: "Chuyen tien xac minh ho so",
      hour: 23,
      minute: 45,
      habitMatchShort: "23:45 · Lệch thói quen",
      simoListed: false,
      receiverNew: true,
      receiverAgeLabel: "TK mới 6 ngày",
      receiverBurstIn: true,
      receiverFastExit: true,
      isKnownContact: false,
      shieldDisabled: false,
      senderHabit: {
        typicalHours: "07:00 – 20:00",
        avgAmountLabel: "1,5 – 2 triệu",
        offHoursCount30d: 0,
        recentHistory: [
          { time: "Hôm qua · 09:20", desc: "Nguyễn Thị Mai · 1.500.000 đ", status: "Thông suốt" },
          { time: "3 ngày trước · 15:10", desc: "Thanh toán tiền điện · 820.000 đ", status: "Thông suốt" },
        ],
      },
    },
    {
      id: "no_shield_baseline",
      tabLabel: "5. Chưa có Shield",
      shortTitle: "Đối chứng · Lỗ hổng khi chưa bật lớp Pre-SIMO",
      txId: "TX_SAHA_2345_NOSHIELD",
      senderName: "Khách hàng cá nhân · TK •••• 8018",
      senderShort: "TK •••• 8018",
      senderId: "SHB_CUST_8018",
      senderBalanceVnd: 48500000,
      receiverName: "Nguyễn Văn Tuấn",
      receiverMeta: "Ngân hàng khác · Mở 6 ngày",
      receiverId: "SHB_NEW_MULE_09",
      amountVnd: 9200000,
      transferNote: "Chuyen tien xac minh ho so",
      hour: 23,
      minute: 45,
      habitMatchShort: "23:45 · Lệch thói quen",
      simoListed: false,
      receiverNew: true,
      receiverAgeLabel: "TK mới 6 ngày",
      receiverBurstIn: true,
      receiverFastExit: true,
      isKnownContact: false,
      shieldDisabled: true,
      senderHabit: {
        typicalHours: "07:00 – 20:00",
        avgAmountLabel: "1,5 – 2 triệu",
        offHoursCount30d: 0,
        recentHistory: [
          { time: "Hôm qua · 09:20", desc: "Nguyễn Thị Mai · 1.500.000 đ", status: "Thông suốt" },
        ],
      },
    },
  ];

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatVnd(amount) {
    const num = Number(amount) || 0;
    return Math.round(num).toLocaleString("vi-VN") + " đ";
  }

  function formatShortVnd(amount) {
    const num = Number(amount) || 0;
    if (num >= 1000000) {
      const m = num / 1000000;
      const text = Number.isInteger(m) ? String(m) : m.toFixed(1).replace(".", ",");
      return `${text}tr`;
    }
    return `${Math.round(num / 1000)}k`;
  }

  function formatTime(hour, minute) {
    const hh = String(Math.max(0, Math.min(23, Number(hour) || 0))).padStart(2, "0");
    const mm = String(Math.max(0, Math.min(59, Number(minute) || 0))).padStart(2, "0");
    return `${hh}:${mm}`;
  }

  function maskAccountId(accountId) {
    const str = String(accountId || "UNKNOWN");
    let h1 = 0x811c9dc5;
    let h2 = 0x9e3779b9;
    for (let i = 0; i < str.length; i += 1) {
      const ch = str.charCodeAt(i);
      h1 ^= ch;
      h1 = Math.imul(h1, 0x01000193) >>> 0;
      h2 = Math.imul(h2 ^ ch, 0x85ebca6b) >>> 0;
    }
    const hex = (h1.toString(16).padStart(4, "0") + h2.toString(16).padStart(4, "0"))
      .slice(0, 8)
      .toUpperCase();
    return `HASH_${hex}`;
  }

  function getScenarioById(id) {
    return PRESET_SCENARIOS.find((s) => s.id === id) || PRESET_SCENARIOS[3];
  }

  function evaluateTransaction(input, config = {}) {
    const dailyAlerts = Math.max(1, Number(config.dailyAlerts || 1));
    const maxDailyAlerts = Math.max(1, Number(config.maxDailyAlerts || 3));
    const abandonedLegitCount = Math.max(0, Number(config.abandonedLegitCount || 0));
    const killSwitch = Boolean(config.killSwitch);

    const amountVnd = Math.max(10000, Number(input.amountVnd || 0));
    const hour = Number(input.hour ?? 23);
    const minute = Number(input.minute ?? 45);
    const timeLabel = formatTime(hour, minute);
    const amountFmt = formatVnd(amountVnd);
    const amountShort = formatShortVnd(amountVnd);

    const isOffHours = hour >= 22 || hour <= 5;
    const isNearBiometric = amountVnd >= 8000000 && amountVnd < 10000000;
    const receiverNew = Boolean(input.receiverNew);
    const receiverBurstIn = Boolean(input.receiverBurstIn);
    const receiverFastExit = Boolean(input.receiverFastExit);
    const isKnownContact = Boolean(input.isKnownContact);
    const simoListed = Boolean(input.simoListed);
    const shieldDisabled = Boolean(input.shieldDisabled);

    const senderHash = maskAccountId(input.senderId || input.senderName);
    const receiverHash = maskAccountId(input.receiverId || input.receiverName);

    const habitSignals = [];
    const taggedReasons = [];
    if (isOffHours) {
      const typical = input.senderHabit?.typicalHours || "07:00–20:00";
      habitSignals.push(`Ngoài khung giờ quen (${timeLabel} vs ${typical})`);
      taggedReasons.push({ agent: "Thói quen", tone: "warn", text: `Ngoài khung giờ quen (${timeLabel})` });
    }
    if (isNearBiometric) {
      habitSignals.push(`${amountShort} sát ngưỡng 10tr (QĐ 2345)`);
      taggedReasons.push({ agent: "Thói quen", tone: "warn", text: `${amountShort} sát ngưỡng 10tr (QĐ 2345)` });
    }

    const graphSignals = [];
    if (!simoListed && (receiverNew || receiverBurstIn || receiverFastExit)) {
      graphSignals.push("Chưa có trên SIMO");
    }
    if (receiverNew) {
      const lbl = input.receiverAgeLabel || "TK mới mở";
      graphSignals.push(lbl);
      taggedReasons.push({
        agent: "Dòng tiền",
        tone: receiverBurstIn || receiverFastExit ? "danger" : "info",
        text: `${lbl} · Chưa có trên SIMO`,
      });
    }
    if (receiverBurstIn) {
      graphSignals.push("Nhận dồn nhiều nguồn");
      taggedReasons.push({
        agent: "Dòng tiền",
        tone: receiverFastExit ? "danger" : "warn",
        text: receiverFastExit ? "Vào dồn nhiều nguồn & thoát ngay" : "Nhận dồn nhiều nguồn lạ",
      });
    } else if (receiverFastExit) {
      graphSignals.push("Thoát tiền nhanh 2-hop");
      taggedReasons.push({ agent: "Dòng tiền", tone: "danger", text: "Chuyển thoát gấp 2-hop" });
    }

    let lane = "FAST_PATH_ONLY";
    let interventionLevel = "NORMAL_PASS";
    if (shieldDisabled) {
      lane = "NO_SHIELD";
      interventionLevel = "NO_SHIELD_BYPASS";
    } else if (killSwitch) {
      lane = "FAIL_OPEN";
      interventionLevel = "FAIL_OPEN";
    } else if ((receiverBurstIn && receiverFastExit) || (isOffHours && receiverBurstIn && receiverFastExit)) {
      lane = "DEEP_LANE_MULTI_AGENT";
      interventionLevel = "STRONG_HOLD";
    } else if (receiverBurstIn || (isOffHours && receiverFastExit)) {
      lane = "DEEP_LANE_MULTI_AGENT";
      interventionLevel = "MILD_REMINDER";
    } else if (habitSignals.length > 0 && receiverNew && !isKnownContact) {
      lane = "DEEP_LANE_MONITOR";
      interventionLevel = "WATCH_NO_BLOCK";
    }

    const suppressedByFatigue = interventionLevel === "MILD_REMINDER" && dailyAlerts > maxDailyAlerts;
    const humanGateRequired = interventionLevel === "STRONG_HOLD";

    let fastLane = {
      name: "Làn Nhanh",
      status: "APPROVED",
      badge: "ĐI THẲNG · 0 MA SÁT",
    };

    let agents = [];
    if (shieldDisabled) {
      fastLane = { name: "Luồng cũ", status: "BYPASSED", badge: "CHƯA BẬT SHIELD" };
      agents = [
        { key: "habit", name: "1. Thói quen", status: "INACTIVE", badge: "KHÔNG KÍCH HOẠT", shortDesc: "Không phân tích lệch thói quen" },
        { key: "graph", name: "2. Dòng tiền", status: "INACTIVE", badge: "KHÔNG KÍCH HOẠT", shortDesc: "Không soi gom–thoát Pre-SIMO" },
        { key: "compliance", name: "3. Tuân thủ", status: "INACTIVE", badge: "KHÔNG PHANH", shortDesc: "Dưới 10tr & chưa lên SIMO" },
        { key: "explainer", name: "4. Giải thích", status: "INACTIVE", badge: "BỎ QUA", shortDesc: "Lệnh đi thẳng qua Core Banking" },
      ];
    } else if (killSwitch) {
      fastLane = { name: "Fail-open", status: "FAIL_OPEN", badge: "NGẮT AI (ĐIỀU 22)" };
      agents = [
        { key: "habit", name: "1. Thói quen", status: "BYPASSED", badge: "ĐÃ NGẮT", shortDesc: "Tạm ngừng theo Kill-switch" },
        { key: "graph", name: "2. Dòng tiền", status: "BYPASSED", badge: "ĐÃ NGẮT", shortDesc: "Tạm ngừng theo Kill-switch" },
        { key: "compliance", name: "3. Tuân thủ", status: "FAIL_OPEN", badge: "ĐIỀU 22 OK", shortDesc: "Ghi Audit Log bật Fail-open" },
        { key: "explainer", name: "4. Giải thích", status: "BYPASSED", badge: "LUỒNG CHUẨN", shortDesc: "Mở thông suốt dịch vụ 24/7" },
      ];
    } else if (interventionLevel === "NORMAL_PASS") {
      agents = [
        { key: "habit", name: "1. Thói quen", status: "OK", badge: "KHỚP LỊCH SỬ", shortDesc: "Đúng khung giờ & hạn mức quen" },
        { key: "graph", name: "2. Dòng tiền", status: "OK", badge: "TK TIN CẬY", shortDesc: "Người nhận đã lưu danh bạ" },
        { key: "compliance", name: "3. Tuân thủ", status: "OK", badge: "0 CẢNH BÁO", shortDesc: "Không chen thông báo thừa" },
        { key: "explainer", name: "4. Giải thích", status: "OK", badge: "CHUYỂN NGAY", shortDesc: "Hiện màn xác nhận SAHA chuẩn" },
      ];
    } else {
      fastLane = {
        name: "Làn Sâu (4 Tác nhân)",
        status: "ESCALATED",
        badge: "KIỂM TRA NGỮ CẢNH",
      };
      const a1Status = habitSignals.length > 0 ? (interventionLevel === "WATCH_NO_BLOCK" ? "NOTE" : "WARN") : "OK";
      const a2Status = receiverFastExit ? "HIGH" : receiverBurstIn ? "WARN" : "OK";
      agents = [
        {
          key: "habit",
          name: "1. Thói quen",
          status: a1Status,
          badge: isOffHours ? "LỆCH KHUNG GIỜ" : isNearBiometric ? "SÁT MỐC 10TR" : "ỔN ĐỊNH",
          shortDesc: isNearBiometric ? "Ngoài giờ quen · Sát mốc 10tr" : "Khớp lịch sử gần đây",
        },
        {
          key: "graph",
          name: "2. Dòng tiền",
          status: a2Status,
          badge: receiverFastExit ? "GOM & THOÁT GẤP" : receiverBurstIn ? "NHẬN DỒN NGUỒN" : "DÒNG TIỀN SẠCH",
          shortDesc: receiverFastExit
            ? "TK mới gom nhiều nguồn & rút ngay"
            : receiverBurstIn
              ? "TK mới nhận dồn nhiều nguồn lạ"
              : "Không có dấu hiệu tẩu tán",
        },
        {
          key: "compliance",
          name: "3. Tuân thủ",
          status: interventionLevel === "STRONG_HOLD" ? "HIGH" : "PASS",
          badge: interventionLevel === "STRONG_HOLD"
            ? "TẠM GIỮ · ĐIỀU 5"
            : suppressedByFatigue
              ? `CHỐNG NHỜN ${dailyAlerts}/${maxDailyAlerts}`
              : interventionLevel === "MILD_REMINDER"
                ? `NHẮC NHẸ ${dailyAlerts}/${maxDailyAlerts}`
                : "KHÔNG KHÓA OAN",
          shortDesc: `Băm PII ${senderHash} (NĐ 13)`,
        },
        {
          key: "explainer",
          name: "4. Giải thích",
          status: interventionLevel === "STRONG_HOLD" ? "HIGH" : "PASS",
          badge: interventionLevel === "WATCH_NO_BLOCK" ? "HẬU KIỂM NHẸ" : "0% AI · ĐẨY OPS",
          shortDesc:
            interventionLevel === "WATCH_NO_BLOCK"
              ? "Mở thông trên SAHA · Ghi hậu kiểm"
              : "Tách đầu ra SAHA & Fraud Ops",
        },
      ];
    }

    let customerUi;
    let opsReport;
    let finalDecisionOwner;
    let finalDecisionRule;
    let flowExplanationVi;
    let outputArrowLabel;

    if (shieldDisabled) {
      customerUi = {
        mode: "NO_SHIELD_LOSS",
        tone: "danger",
        headline: "Giao dịch đi thẳng (Chưa bật Shield)",
        shortBullets: ["Dưới ngưỡng sinh trắc học 10tr (QĐ 2345)", "TK nhận chưa có trong danh sách SIMO"],
        singleReasonVi: "Dưới 10 triệu và chưa có trên SIMO nên luồng cũ cho giao dịch đi qua ngay.",
        pauseQuestionVi: "",
        reassuranceVi: "Không có lớp phanh hành vi — nếu bị dụ chuyển gấp, tiền đã rời khỏi tài khoản.",
        nonAccusatoryNote: "Minh họa lỗ hổng trước khi SIMO kịp cập nhật.",
        quotaLabel: "",
        primaryCta: "Chuyển sang kịch bản có Shield (Mục 4)",
        secondaryCta: "",
        showCallButtons: false,
      };
      opsReport = {
        queueStatus: "KHÔNG CÓ CẢNH BÁO TRƯỚC",
        queueTone: "muted",
        bankSummary: "Ngân hàng chỉ biết khi khách gọi báo mất tiền.",
        reasonsForOps: [
          "Lệnh dưới ngưỡng 10tr (QĐ 2345).",
          "TK nhận chưa có trên SIMO.",
        ],
        taggedReasons: [
          { agent: "Lỗ hổng", tone: "danger", text: "Dưới 10tr · Chưa trên SIMO → Đi thẳng không phanh" },
        ],
        allowOpsDecision: false,
      };
      finalDecisionOwner = "Không có bước phanh kịp thời";
      finalDecisionRule = "Lệnh đi thẳng qua Core Banking.";
      flowExplanationVi =
        "Đối chứng khoảng trống hiện tại: Giao dịch 9,2 triệu nằm dưới ngưỡng sinh trắc học 10 triệu và tài khoản nhận chưa lên SIMO nên luồng cũ không có cảnh báo sớm.";
      outputArrowLabel = "Đi thẳng không cảnh báo";
    } else if (killSwitch) {
      customerUi = {
        mode: "FAIL_OPEN",
        tone: "neutral",
        headline: "Xác nhận chuyển tiền (Luồng chuẩn)",
        shortBullets: [],
        singleReasonVi: `Giao dịch ${amountFmt} đi qua luồng xác nhận chuẩn của SHB SAHA (Fail-open).`,
        pauseQuestionVi: "",
        reassuranceVi: "Đang bật chế độ dự phòng Điều 22 — dịch vụ 24/7 vẫn thông suốt.",
        nonAccusatoryNote: "Luồng chuẩn SHB & SIMO hoạt động bình thường.",
        quotaLabel: "Fail-open",
        primaryCta: "Xác nhận chuyển tiền",
        secondaryCta: "",
        showCallButtons: false,
      };
      opsReport = {
        queueStatus: "ĐÃ NGẮT AI (FAIL-OPEN)",
        queueTone: "danger",
        bankSummary: "Vận hành đang bật Công tắc ngắt khẩn cấp (Điều 22 TT 53).",
        reasonsForOps: ["Đã bật Công tắc ngắt an toàn (Điều 22 TT 53)."],
        taggedReasons: [{ agent: "Điều 22", tone: "warn", text: "Công tắc ngắt bật — mở thông luồng chuẩn 24/7" }],
        allowOpsDecision: true,
      };
      finalDecisionOwner = "Bộ phận Vận hành / Fraud Ops";
      finalDecisionRule = "Nhân viên chủ động ngắt/bật lớp cảnh báo (Điều 22 TT 53).";
      flowExplanationVi =
        "Chế độ Fail-open (Điều 22 TT 53): Toàn bộ 4 Tác nhân ngắt tức thì, trả màn hình SHB SAHA về quy trình xác nhận chuẩn để dịch vụ 24/7 không bao giờ nghẽn.";
      outputArrowLabel = "Trả về luồng chuẩn 24/7";
    } else if (interventionLevel === "NORMAL_PASS") {
      customerUi = {
        mode: "STANDARD_CONFIRM",
        tone: "success",
        headline: "Xác nhận chuyển tiền",
        shortBullets: [],
        singleReasonVi: "Giao dịch khớp thói quen hằng ngày, chuyển bình thường không có cảnh báo.",
        pauseQuestionVi: "",
        reassuranceVi: "Không xuất hiện hộp cảnh báo — Quý khách bấm xác nhận để chuyển ngay.",
        nonAccusatoryNote: "Phí giao dịch: Miễn phí (0 đ)",
        quotaLabel: `Nhắc hôm nay: 0/${maxDailyAlerts}`,
        primaryCta: "Xác nhận chuyển tiền",
        secondaryCta: "",
        showCallButtons: false,
      };
      opsReport = {
        queueStatus: "SẠCH · ĐI THẲNG LÀN NHANH",
        queueTone: "success",
        bankSummary: "Không đẩy việc thừa sang Fraud Ops.",
        reasonsForOps: ["Khớp khung giờ quen.", "Người nhận quen thuộc đã lưu danh bạ."],
        taggedReasons: [{ agent: "Làn Nhanh", tone: "ok", text: "Khớp thói quen & TK đã lưu — Đi thẳng 0 ma sát" }],
        allowOpsDecision: false,
      };
      finalDecisionOwner = "Khách hàng (Chuyển thẳng)";
      finalDecisionRule = "Giao dịch sạch đi qua Làn Nhanh, không can thiệp.";
      flowExplanationVi =
        "Giải thích màn hình bình thường: Khi giao dịch khớp thói quen, hệ thống chạy ngầm hoàn toàn và KHÔNG bật hộp cảnh báo — màn hình SHB SAHA bên phải giữ nguyên giao diện xác nhận chuẩn để khách bấm chuyển tiền được ngay.";
      outputArrowLabel = "0 cảnh báo · Chuyển được ngay";
    } else if (interventionLevel === "WATCH_NO_BLOCK") {
      customerUi = {
        mode: "STANDARD_WATCH",
        tone: "info",
        headline: "Xác nhận chuyển tiền",
        shortBullets: [],
        singleReasonVi: "Không có dấu hiệu gom–thoát tiền nên không khóa oan giao dịch viện phí.",
        pauseQuestionVi: "",
        reassuranceVi: "Quý khách kiểm tra đúng tên đơn vị nhận và bấm xác nhận chuyển ngay.",
        nonAccusatoryNote: "Chống khóa oan ngoài giờ hành chính.",
        quotaLabel: `Nhắc hôm nay: 0/${maxDailyAlerts}`,
        primaryCta: "Xác nhận chuyển tiền",
        secondaryCta: "",
        showCallButtons: false,
      };
      opsReport = {
        queueStatus: "HẬU KIỂM · KHÔNG CHẶN",
        queueTone: "info",
        bankSummary: "Không chặn nhầm trên SAHA; chỉ đưa vào danh sách theo dõi hậu kiểm.",
        reasonsForOps: [...habitSignals, "TK nhận sạch, không có dấu hiệu tẩu tán."],
        taggedReasons,
        allowOpsDecision: true,
      };
      finalDecisionOwner = "Khách chuyển ngay · Ops hậu kiểm";
      finalDecisionRule = "Không khóa oan giao dịch cấp thiết ngoài giờ.";
      flowExplanationVi =
        "Giải thích chống khóa oan: Dù lệch giờ và sát ngưỡng 10 triệu, Tác nhân Dòng tiền xác nhận TK phòng khám không gom–thoát gấp → SHB SAHA vẫn hiển thị màn hình chuyển bình thường cho khách thanh toán kịp thời, Fraud Ops chỉ hậu kiểm nhẹ.";
      outputArrowLabel = "Không chặn · Chuyển bình thường";
    } else if (suppressedByFatigue) {
      customerUi = {
        mode: "THROTTLED",
        tone: "neutral",
        headline: "Xác nhận chuyển tiền",
        shortBullets: [`Đã chạm trần nhắc ${dailyAlerts}/${maxDailyAlerts} lần/ngày`],
        singleReasonVi: "Kìm bật thông báo lặp ở mức nghi ít để tránh nhờn cảnh báo.",
        pauseQuestionVi: "",
        reassuranceVi: "Quý khách vui lòng kiểm tra kỹ tên người nhận trước khi xác nhận.",
        nonAccusatoryNote: "Cơ chế chống nhờn cảnh báo.",
        quotaLabel: `Nhắc: ${dailyAlerts}/${maxDailyAlerts}`,
        primaryCta: "Xác nhận chuyển tiền",
        secondaryCta: "Hủy giao dịch",
        showCallButtons: false,
      };
      opsReport = {
        queueStatus: "CHỐNG NHỜN · THEO DÕI",
        queueTone: "warning",
        bankSummary: "Chạm trần nhắc/ngày ở mức nghi ít.",
        reasonsForOps: [...habitSignals, ...graphSignals],
        taggedReasons,
        allowOpsDecision: true,
      };
      finalDecisionOwner = "Khách hàng (Đang bật chống nhờn)";
      finalDecisionRule = "Tác nhân Tuân thủ tự kìm nhắc lặp ở mức nhẹ.";
      flowExplanationVi =
        "Chống nhờn cảnh báo: Đã vượt ngưỡng số lần nhắc tối đa trong ngày ở mức nghi ít nên hệ thống không bật lại hộp cảnh báo lặp, chỉ ghi hậu kiểm.";
      outputArrowLabel = "Kìm nhắc lặp · Chuyển tiếp";
    } else if (interventionLevel === "MILD_REMINDER") {
      customerUi = {
        mode: "MILD_REMINDER",
        tone: "warning",
        headline: "Kiểm tra lại trước khi chuyển",
        shortBullets: [
          `Giao dịch lúc ${timeLabel}, khác khung giờ quen thường ngày`,
          "Tài khoản nhận mới mở và vừa nhận tiền từ nhiều nguồn",
        ],
        singleReasonVi: "Giao dịch khác thói quen và TK nhận mới mở đang nhận dồn từ nhiều nguồn.",
        pauseQuestionVi: "Có ai đang gọi điện thúc giục Quý khách chuyển gấp khoản tiền này không?",
        reassuranceVi: "Dừng lại vài giây kiểm tra giúp bảo vệ tài sản của Quý khách.",
        nonAccusatoryNote: "Chỉ lưu ý kiểm tra, không kết tội người nhận.",
        quotaLabel: `Nhắc ${dailyAlerts}/${maxDailyAlerts}`,
        primaryCta: "Dừng lại để kiểm tra",
        secondaryCta: "Tôi quen người nhận, vẫn chuyển",
        showCallButtons: false,
      };
      opsReport = {
        queueStatus: "NHẮC NHẸ · THEO DÕI",
        queueTone: "warning",
        bankSummary: "Bật nhắc nhẹ trên SAHA cho khách tự quyết + gửi theo dõi về Fraud Ops.",
        reasonsForOps: [...habitSignals, ...graphSignals],
        taggedReasons,
        allowOpsDecision: true,
      };
      finalDecisionOwner = "Khách hàng tự quyết định cuối";
      finalDecisionRule = "Mức nghi ít: trao quyền tự quyết cho khách sau câu hỏi dừng.";
      flowExplanationVi =
        "Cảnh báo mức Vàng (Nghi ít): Tài khoản nhận có dấu hiệu nhận dồn nguồn lạ nhưng chưa thoát tiền gấp → SHB SAHA bật thẻ nhắc nhẹ kèm 1 câu hỏi dừng (0% rủi ro, 0 chữ AI) để khách tự quyết định.";
      outputArrowLabel = "Nhắc nhẹ (0% · 0 chữ AI)";
    } else {
      customerUi = {
        mode: "STRONG_HOLD",
        tone: "danger",
        headline: "Tạm giữ lệnh để bảo vệ tiền",
        shortBullets: [
          `Giao dịch lúc ${timeLabel}, lệch khung giờ quen & sát mốc 10 triệu`,
          "Tài khoản nhận mới mở 6 ngày, chưa có trên danh sách SIMO",
          "Tài khoản nhận đang gom nhiều nguồn và chuyển thoát gấp",
        ],
        singleReasonVi: "Hội tụ lệch thói quen và dòng tiền gom–thoát gấp ở tài khoản mới mở chưa lên SIMO.",
        pauseQuestionVi: "Có ai đang gọi điện thúc giục Quý khách chuyển gấp khoản tiền này không?",
        reassuranceVi: "Ngân hàng tạm giữ lệnh ít phút — tiền vẫn còn nguyên trong tài khoản của Quý khách.",
        nonAccusatoryNote: "Tạm giữ bảo vệ tài sản, không kết luận vội.",
        quotaLabel: `Bảo vệ ${dailyAlerts}/${maxDailyAlerts}`,
        primaryCta: "Hủy lệnh, giữ tiền an toàn",
        secondaryCta: "Xác minh tiếp",
        callHotlineCta: "Gọi Tổng đài SHB",
        showCallButtons: true,
      };
      opsReport = {
        queueStatus: "ƯU TIÊN CAO · CHỜ DUYỆT",
        queueTone: "danger",
        bankSummary: "Đẩy hồ sơ ẩn danh sang Fraud Ops để nhân viên kiểm soát cuối (Điều 5 TT 53).",
        reasonsForOps: [...habitSignals, ...graphSignals],
        taggedReasons,
        allowOpsDecision: true,
      };
      finalDecisionOwner = "Khách tự hủy hoặc Fraud Ops duyệt";
      finalDecisionRule = "Con người quyết định cuối theo Điều 5 TT 53.";
      flowExplanationVi =
        "Cảnh báo mức Đỏ (Nghi nhiều): Hội tụ đồng thời lệch thói quen + dòng tiền gom & thoát gấp chưa lên SIMO → SHB SAHA tạm giữ lệnh bảo vệ (0% rủi ro, 0 chữ AI), đồng thời đẩy hồ sơ ẩn danh (NĐ 13) sang Fraud Ops kiểm soát cuối.";
      outputArrowLabel = "Tạm giữ bảo vệ + Đẩy Ops";
    }

    const auditRecord = {
      tx_id: input.txId || "TX_SAHA_DEMO",
      timestamp_local: timeLabel,
      sender_hash: senderHash,
      receiver_hash: receiverHash,
      amount_vnd: amountVnd,
      simo_status: simoListed ? "LISTED" : "NOT_LISTED",
      lane,
      intervention_level: interventionLevel,
      final_decision_owner: finalDecisionOwner,
      tt53_controls: {
        risk_group: "Nhóm Trung bình (Điều 4 TT 53)",
        pii_masked_nd13: true,
        daily_alert_count: dailyAlerts,
        max_daily_alerts: maxDailyAlerts,
        suppressed_by_fatigue_guard: suppressedByFatigue,
        human_gate_required: humanGateRequired,
        kill_switch_active: killSwitch,
        abandoned_legit_tx_count: abandonedLegitCount,
      },
      reasons_for_ops: opsReport.reasonsForOps,
    };

    return {
      input: { ...input, amountVnd, amountFmt, amountShort, hour, minute, timeLabel },
      lane,
      interventionLevel,
      fastLane,
      agents,
      customerUi,
      opsReport,
      finalDecisionOwner,
      finalDecisionRule,
      flowExplanationVi,
      outputArrowLabel,
      senderHash,
      receiverHash,
      auditRecord,
    };
  }

  return {
    PRESET_SCENARIOS,
    escapeHtml,
    formatVnd,
    formatShortVnd,
    formatTime,
    maskAccountId,
    getScenarioById,
    evaluateTransaction,
  };
});
