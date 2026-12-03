---
slug: introducing-ptview-workstation
title: "Giới thiệu PtView Workstation v0.7.0: Trạm Phân Tích Crypto Đa Sàn 60 FPS & Bộ Công Cụ Quant Trên Windows"
authors: [ptview-team]
tags: [announcement, getting-started]
description: "Khám phá PtView Workstation v0.7.0 — ứng dụng desktop Windows thuần cho phân tích biểu đồ crypto đa sàn, lọc coin, backtest, paper trading và AI Copilot không giật lag trình duyệt."
---

Phần lớn trader crypto đều từng gặp chung một giới hạn: biểu đồ trên trình duyệt bắt đầu chậm đi khi mở nhiều tab, cảnh báo thời gian thực hay lưới đa biểu đồ bị khóa sau các gói thuê bao hàng tháng, còn công cụ backtest lại nằm tách rời hoàn toàn khỏi danh sách theo dõi hằng ngày.

**PtView Workstation v0.7.0** ra đời để giải quyết trọn vẹn bài toán đó trên Windows — dưới dạng **ứng dụng desktop thuần (native)** đạt tốc độ khung hình mượt **60 FPS** trên nhiều sàn giao dịch, tích hợp sẵn Bộ lọc Coin, Bản đồ nhiệt thị trường, Tua lại nến Bar Replay, Paper Trading, Strategy Lab v2, Bot Console 24/7 và AI Copilot.

![Giao diện chính PtView Workstation](/img/screenshots/workstation-main.png)

<!-- truncate -->

## Vì sao ứng dụng Windows thuần tạo ra khác biệt?

Thay vì nhúng các trang web nặng nề vào tab trình duyệt, PtView dựng biểu đồ trực tiếp trên nền tảng Windows (`.NET 10` WPF):

- **Khởi động nhanh và kéo/zoom mượt 60 FPS**, ngay cả khi bạn bật đồng thời nhiều biểu đồ, Volume Profile và hàng loạt chỉ báo kỹ thuật.
- **Không gian làm việc đa tab & đa biểu đồ**: Chuyển nhanh giữa các bố cục `1 Biểu đồ`, `2 Chia đôi`, `3 Biểu đồ` và `Lưới 2×2` kèm **Đồng bộ Cặp tiền (Symbol Sync)** và **Đồng bộ Con trỏ 2D (Crosshair Sync)** giữa nhiều khung thời gian.
- **Mở lên là dùng ngay, không cần đăng nhập sàn**: Kết nối trực tiếp tới nguồn dữ liệu công khai của các sàn (`Spot`, `Perpetual`, `Inverse` và `Delivery` tùy sàn & khu vực) mà không đòi hỏi tài khoản sàn hay API key.

![Bố cục lưới đa biểu đồ trên PtView Workstation](/img/screenshots/multi-chart-grid-demo.gif)

---

## Trọn bộ hệ sinh thái trong phiên bản `v0.7.0`

PtView gom toàn bộ quy trình từ quan sát thị trường đến kiểm chứng chiến lược vào một phần mềm thống nhất:

| Nhóm tính năng | Bạn làm được gì? | Xem chi tiết |
|---|---|---|
| **Khám phá thị trường đa sàn** | Chuyển sàn linh hoạt, ghim cặp yêu thích vào **Watchlist Cá Nhân** (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>L</kbd>), quét Spot & Perp bằng **Crypto Screener** (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>F</kbd>) và nhìn dòng tiền qua **Market Heatmap** (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>H</kbd>). | [Crypto Screener](/app/crypto-screener) & [Market Heatmap](/app/market-heatmap) |
| **Biểu đồ chuyên sâu & Volume Profile** | Vẽ Trendline, Fibonacci, thiết lập kèo **Long/Short Position (`R:R`)** tự tính khối lượng, và phân tích **Volume Profile (`FRVP`, `VRVP`, `SVP`)** với các mốc `POC`, `VAH`, `VAL`. | [Công Cụ Vẽ Biểu Đồ](/app/drawing-tools) |
| **Luyện tập & Kiểm chứng chiến lược** | Tua lại nến **Bar Replay** (<kbd>Alt</kbd> + <kbd>R</kbd>), luyện giao dịch giả lập **Paper Trading & Thi Quỹ (Prop Challenge)** (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>T</kbd>), hoặc chạy backtest 60 FPS, Walk-Forward và Monte Carlo trong **Strategy Lab v2** (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>B</kbd>). | [Paper Trading](/app/paper-trading-and-journal) & [Strategy Lab](/app/strategy-lab-and-bot-worker) |
| **Bot Console 24/7 & Két BYOK nội bộ** | Vận hành nhiều bot (`Paper`, `Signal Webhook`, hoặc tùy chọn `Testnet/Mainnet`) trong cửa sổ độc lập (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>E</kbd>) với nút `PANIC STOP ALL`, mã hóa Windows DPAPI cục bộ và quy trình xác nhận Human Approval. | [Hướng dẫn Bot Console](/app/strategy-lab-and-bot-worker) |
| **AI Copilot & 134 Công cụ MCP** | Hỏi đáp với **AI Copilot** (<kbd>Ctrl</kbd> + <kbd>J</kbd>) bằng ngôn ngữ tự nhiên, hẹn giờ `/schedule` báo về Telegram, hoặc kết nối VS Code, Cursor, Claude Desktop qua MCP. | [AI Copilot](/app/ai-copilot) & [MCP Server](/app/mcp-server-and-tools) |
| **Tự viết Plugin C# (`PTView.SDK v0.3.0`)** | Lập trình chỉ báo và chiến lược bằng `.NET 10` thuần, chạy tách tiến trình an toàn và tự động nạp lại (hot-reload) ngay khi `dotnet build`. | [Làm quen PTView.SDK](/sdk/getting-started) |

![Chuyển đổi đa sàn trên PtView Workstation](/img/screenshots/multi-exchange-demo.gif)

---

## Miễn Phí 100% — Mở Khóa Trọn Bộ Tính Năng

**PtView Workstation hoàn toàn miễn phí 100%** — không cần thẻ thanh toán, không cần đăng ký tài khoản và không giới hạn tính năng. Mọi bản cài đặt đều đi kèm trọn bộ công cụ ngay khi mở:
- **Không gian & Biểu đồ không giới hạn**: Không giới hạn số tab làm việc, **lưới 4 biểu đồ**, không giới hạn chỉ báo mỗi biểu đồ, không giới hạn tab Screener & Heatmap đồng thời, **bộ nhớ 50.000 nến & Bar Replay sâu**, cùng đầy đủ **Volume Profile (`FRVP`, `VRVP`, `SVP`)**.
- **Cảnh báo, Quant Lab, AI & SDK**: Không giới hạn Cảnh báo Giá & Cảnh báo Chỉ báo Kỹ thuật, đầy đủ **Paper Trading & Prop-Firm Challenge**, **Strategy Lab & Bot Console 24/7**, tự xoay vòng đa tài khoản AI khi gặp giới hạn `429`, trọn bộ **công cụ MCP** và chạy plugin C# `PTView.SDK`.

:::tip Sẵn sàng trải nghiệm PtView?
Tải **`PTViewWorkstation-win-Setup.exe`** (hoặc bản giải nén chạy ngay `Portable.zip`) tại [GitHub Releases](https://github.com/vntradesoft/ptview-releases/releases), hoặc xem tiếp bài **[Hướng dẫn làm quen trong 5 phút](/blog/first-5-minutes-charting-workflow)**.
:::
