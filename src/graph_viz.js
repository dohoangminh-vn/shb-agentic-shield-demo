/**
 * SHB Agentic Shield — Compact Embedded 2-Hop Cashflow Mini-Graph (Enterprise Fintech SVG)
 * Clean non-overlapping node pills with flowing directional transfer animations.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.SHBDemoGraph = factory();
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  function escapeXml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function buildMiniGraphModel(evalResult) {
    const inp = evalResult.input;
    const isNormal = evalResult.interventionLevel === "NORMAL_PASS";
    const isWatch = evalResult.interventionLevel === "WATCH_NO_BLOCK";
    const isMild = evalResult.interventionLevel === "MILD_REMINDER" || evalResult.interventionLevel === "THROTTLED";
    const isHold = evalResult.interventionLevel === "STRONG_HOLD" || evalResult.interventionLevel === "NO_SHIELD_BYPASS";

    const senderShort = inp.senderShort || "TK Gửi";
    const receiverShort = isNormal ? "TK Đã lưu" : isWatch ? "Phòng khám" : "TK Nhận Mới";

    const nodes = [
      {
        id: "sender",
        x: 74,
        y: 120,
        label: senderShort,
        sub: inp.amountShort || inp.amountFmt,
        role: isNormal ? "normal" : "sender",
        detail: `${inp.senderName} chuyển ${inp.amountFmt} lúc ${inp.timeLabel}.`,
      },
      {
        id: "receiver",
        x: 240,
        y: 120,
        label: receiverShort,
        sub: isNormal ? "Tin cậy" : "Chưa SIMO",
        role: isHold ? "danger" : isMild ? "warn" : isWatch ? "info" : "normal",
        detail: isNormal
          ? "Tài khoản nhận quen thuộc đã lưu danh bạ."
          : isWatch
            ? "Tài khoản mở 22 ngày, dòng tiền sạch, không nhận dồn."
            : "Tài khoản mới mở 6 ngày, chưa nằm trên SIMO.",
      },
    ];

    const edges = [
      {
        from: "sender",
        to: "receiver",
        tone: isHold ? "danger" : isMild ? "warn" : isWatch ? "info" : "normal",
        animated: true,
      },
    ];

    if (inp.receiverBurstIn) {
      nodes.push(
        {
          id: "src_a",
          x: 74,
          y: 44,
          label: "Nguồn lạ A",
          sub: "Vào dồn",
          role: "warn",
          detail: "Tài khoản lạ khác vừa chuyển sát 10tr vào cùng TK nhận.",
        },
        {
          id: "src_b",
          x: 74,
          y: 196,
          label: "Nguồn lạ B",
          sub: "Vào dồn",
          role: "warn",
          detail: "Nhiều nguồn khác nhau đổ dồn vào cùng TK mới mở.",
        }
      );
      edges.push(
        { from: "src_a", to: "receiver", tone: isHold ? "danger" : "warn", animated: true },
        { from: "src_b", to: "receiver", tone: isHold ? "danger" : "warn", animated: true }
      );
    }

    if (inp.receiverFastExit) {
      nodes.push(
        {
          id: "exit_1",
          x: 358,
          y: 66,
          label: "TK Trung gian",
          sub: "Thoát ngay",
          role: "danger",
          detail: "Tiền vừa nhận lập tức được chuyển tiếp sang TK trung gian.",
        },
        {
          id: "exit_2",
          x: 418,
          y: 174,
          label: "Rút nhanh",
          sub: "2-hop",
          role: "danger",
          detail: "Chuỗi thoát tiền nhanh 2 bước để tẩu tán.",
        }
      );
      edges.push(
        { from: "receiver", to: "exit_1", tone: "danger", animated: true },
        { from: "exit_1", to: "exit_2", tone: "danger", animated: true }
      );
    }

    return { nodes, edges };
  }

  function renderMiniGraphSvg(containerEl, evalResult, onNodeSelect) {
    if (!containerEl) return;
    const { nodes, edges } = buildMiniGraphModel(evalResult);
    const nodeMap = new Map(nodes.map((n) => [n.id, n]));

    const toneColors = {
      normal: "#16A34A",
      info: "#0284C7",
      warn: "#D97706",
      danger: "#DC2626",
      sender: "#0B2545",
    };

    const edgeMarkup = edges
      .map((edge) => {
        const a = nodeMap.get(edge.from);
        const b = nodeMap.get(edge.to);
        const stroke = toneColors[edge.tone] || "#475569";
        const d = `M ${a.x} ${a.y} L ${b.x} ${b.y}`;
        const pulse = edge.animated
          ? `<circle r="3.8" fill="#FFFFFF" stroke="${stroke}" stroke-width="2"><animateMotion dur="${
              edge.tone === "danger" ? "1.35s" : "2.1s"
            }" repeatCount="indefinite" path="${d}" /></circle>`
          : "";
        return `
          <g>
            <path d="${d}" stroke="${stroke}" stroke-width="${edge.tone === "danger" ? 2.2 : 1.9}" stroke-dasharray="${
          edge.tone === "normal" ? "none" : "6 4"
        }" fill="none" marker-end="url(#mg-arrow-${edge.tone})"></path>
            ${pulse}
          </g>
        `;
      })
      .join("");

    const nodeMarkup = nodes
      .map((n) => {
        const fill = toneColors[n.role] || "#0B2545";
        const r = n.id === "receiver" ? 15 : 12;
        const pillW = Math.max(82, n.label.length * 7.1 + 16);
        const pillY = n.y + r + 5;
        return `
          <g class="mini-graph-node" data-node-id="${n.id}" tabindex="0" role="button" aria-label="${escapeXml(n.label)}" style="cursor:pointer;">
            <circle cx="${n.x}" cy="${n.y}" r="${r + 4}" fill="${fill}" opacity="0.14"></circle>
            <circle cx="${n.x}" cy="${n.y}" r="${r}" fill="${fill}" stroke="#FFFFFF" stroke-width="2.2"></circle>
            <rect x="${n.x - pillW / 2}" y="${pillY}" width="${pillW}" height="19" rx="6" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.4"></rect>
            <text x="${n.x}" y="${pillY + 13}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0F172A">${escapeXml(n.label)}</text>
            <text x="${n.x}" y="${pillY + 30}" text-anchor="middle" font-size="9.5" font-weight="600" fill="#64748B">${escapeXml(n.sub)}</text>
          </g>
        `;
      })
      .join("");

    containerEl.innerHTML = `
      <svg viewBox="0 0 480 252" class="mini-graph-svg" role="img" aria-label="Ô đồ thị dòng tiền 2 bước">
        <defs>
          ${Object.entries(toneColors)
            .map(
              ([tone, col]) => `
            <marker id="mg-arrow-${tone}" viewBox="0 0 10 10" refX="21" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="${col}"></path>
            </marker>`
            )
            .join("")}
        </defs>
        ${edgeMarkup}
        ${nodeMarkup}
      </svg>
    `;

    containerEl.querySelectorAll(".mini-graph-node").forEach((el) => {
      const handler = () => {
        const node = nodeMap.get(el.getAttribute("data-node-id"));
        if (node && typeof onNodeSelect === "function") onNodeSelect(node);
      };
      el.addEventListener("mouseenter", handler);
      el.addEventListener("click", handler);
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handler();
        }
      });
    });

    if (typeof onNodeSelect === "function") {
      onNodeSelect(nodeMap.get("receiver"));
    }
  }

  return {
    buildMiniGraphModel,
    renderMiniGraphSvg,
  };
});
