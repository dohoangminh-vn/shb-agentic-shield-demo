# SHB Agentic Shield — Pre-SIMO Interactive Demo (Future Banker 2026)

[![Live Demo](https://img.shields.io/badge/Live_Demo-GitHub_Pages-F36F21?style=flat-square&logo=githubpages&logoColor=white)](https://dohoangminh-vn.github.io/shb-agentic-shield-demo/)
[![Stack](https://img.shields.io/badge/Stack-HTML_%7C_CSS_%7C_Vanilla_JS-0F172A?style=flat-square&logo=javascript&logoColor=F7DF1E)](#project-structure)

**SHB Agentic Shield** là bản demo trải nghiệm tương tác (*Pre-SIMO Behavioral Warning*) xây dựng cho cuộc thi **Future Banker 2026**, minh họa luồng phát hiện giao dịch đáng ngờ theo cơ chế đa bước có con người quyết định cuối (*Human-in-the-Loop*).

> Interactive browser prototype illustrating a Pre-SIMO agentic fraud-defense workflow with behavioral suspicion reasoning, 2-hop transaction-flow graphs, human-in-the-loop final decisioning, and Decree 13 PII-hashed JSON audit records.

---

## Live Demo

👉 **[https://dohoangminh-vn.github.io/shb-agentic-shield-demo/](https://dohoangminh-vn.github.io/shb-agentic-shield-demo/)**

## Key Features / Tính năng minh họa

1. **Lý do nghi ngờ & Lịch sử (`src/stage_viz.js`)**: Phân tích bất thường hành vi và bối cảnh lịch sử giao dịch theo từng giai đoạn xử lý.
2. **Đồ thị dòng tiền 2 bước (`src/graph_viz.js`)**: Trực quan hóa mạng lưới luân chuyển dòng tiền 2-hop giữa các tài khoản liên quan.
3. **Con người quyết định cuối (`src/app.js`, `src/scenarios.js`)**: Giao diện cho kiểm soát viên/người dùng xem xét cảnh báo và ra quyết định cuối cùng theo từng kịch bản.
4. **Hồ sơ giải trình Audit JSON (NĐ 13 đã băm PII)**: Xem và kiểm tra nhật ký giải trình dạng JSON tuân thủ băm dữ liệu cá nhân.
5. **Chế độ hướng dẫn tương tác (`src/tour.js`)**: Tour dẫn giải trực quan giúp người xem trải nghiệm nhanh toàn bộ luồng demo.

## Project Structure

```text
shb-agentic-shield-demo/
├── index.html          # Main application layout & Audit JSON modal
├── styles.css          # Enterprise UI styling
├── .nojekyll           # Static GitHub Pages marker
└── src/
    ├── scenarios.js    # Fraud & normal transaction demo scenarios
    ├── stage_viz.js    # Behavioral reasoning & stage pipeline visualization
    ├── graph_viz.js    # 2-hop money-flow graph renderer
    ├── tour.js         # Guided interactive walkthrough
    └── app.js          # State management & UI event wiring
```

## Run Locally

Đây là ứng dụng web tĩnh thuần HTML/CSS/JavaScript (không cần bước build):

```bash
git clone https://github.com/dohoangminh-vn/shb-agentic-shield-demo.git
cd shb-agentic-shield-demo
python -m http.server 8000
```

Sau đó mở trình duyệt tại `http://localhost:8000`.
