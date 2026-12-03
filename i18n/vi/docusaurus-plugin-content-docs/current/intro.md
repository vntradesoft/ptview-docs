---
slug: /
sidebar_position: 1
title: Chào mừng đến với PtView Workstation
---

# Chào Mừng Đến Với PtView Workstation

**PTView** là phần mềm phân tích biểu đồ tiền mã hóa **miễn phí 100%, đầy đủ tính năng** chạy trực tiếp trên Windows, được thiết kế dành cho Trader muốn tốc độ mượt mà chuẩn ứng dụng desktop, kết nối dữ liệu thị trường công khai **đa sàn** (điều phối linh hoạt theo quy định pháp lý từng khu vực và điều khoản của sàn) và tích hợp sẵn trợ lý **AI Copilot** ngay cạnh biểu đồ — không lag trình duyệt, không cần cài thêm phần mềm trung gian.

![Giao diện PtView Workstation](/img/screenshots/workstation-main.png)

:::tip Lần đầu dùng PTView?
Xem ngay **[Hướng Dẫn Bắt Đầu Nhanh (5 Phút)](quickstart.md)** để tải app, chọn sàn, mở biểu đồ đầu tiên, gắn chỉ báo và kích hoạt AI Copilot chỉ trong vài bước đơn giản.
:::

---

## Những Điểm Nổi Bật Dành Cho Bạn

### 1. Biểu Đồ Mượt 60 FPS — Không Giật Lag Trình Duyệt
- Là ứng dụng Windows thuần (`.NET 10` WPF) dựng đồ họa trực tiếp, không nhúng trình duyệt web nên tiết kiệm RAM và cuộn nến cực kỳ mượt.
- Hỗ trợ **nhiều Tab làm việc (Multi-Tab)** và chia **tối đa 4 biểu đồ trong mỗi Tab** (`1 biểu đồ`, `2 chia đôi`, `3 biểu đồ`, `Lưới 2×2`), tích hợp **Đồng bộ mã (Sync Symbol)**, **Đồng bộ con trỏ 2 chiều (Sync Crosshair)** giữa các khung giờ và chụp ảnh 4K gắn watermark bằng <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd>.

### 2. Dữ Liệu Thời Gian Thực Đa Sàn Linh Hoạt
- Theo dõi nến, biến động 24h và sổ lệnh trên nhiều sàn giao dịch tiền mã hóa được hỗ trợ (`Spot`, `Perpetual`, `Inverse` và Hợp đồng kỳ hạn — khả dụng theo khu vực pháp lý và điều khoản của từng sàn).
- **Mặc định Dữ liệu Công khai & Kho Khóa BYOK Cục bộ Tùy chọn**: Mặc định kết nối trực tiếp dữ liệu thị trường công khai mà không cần đăng nhập hay API key sàn. Nếu bạn chủ động bật thực thi **Bot Console** (Testnet/Mainnet) hoặc công cụ MCP `exchange_*` chỉ đọc, khóa API được mã hóa cục bộ bằng **Windows DPAPI** kèm kiểm duyệt bắt buộc **Cấm quyền Rút tiền (Zero-Withdraw)** và **Phê duyệt trực tiếp (Human Approval)**.

### 3. Trợ Lý AI Copilot & Theo Dõi Tự Động (`/schedule`)
- Nhấn <kbd>Ctrl</kbd> + <kbd>J</kbd> để chat với AI ngay cạnh biểu đồ: hỏi xu hướng, tự động thêm EMA/RSI, kẻ vùng hỗ trợ/kháng cự.
- Dùng lệnh `/schedule` để hẹn AI tự kiểm tra thị trường định kỳ và gửi cảnh báo về **Telegram**.
- Kết nối thẳng với **VS Code Copilot**, **Cursor**, **Claude Desktop**, hoặc **Antigravity** qua **MCP Server (`140` chuẩn / `139` HTTP / `136` Stdio)** phủ toàn bộ biểu đồ, tab làm việc, chỉ báo, Paper Trading, backtest Strategy Lab, Bot 24/7 và đọc danh mục sàn Opt-in.

### 4. Kho Chỉ Báo Phong Phú & Mở Rộng Bằng `PTView.SDK`
- Tích hợp sẵn **hơn 40 chỉ báo phổ biến** (EMA, SMA, SuperTrend, Bollinger Bands, Ichimoku, RSI, MACD, VWAP, v.v.).
- Lập trình viên có thể viết thêm chỉ báo C# tùy biến bằng `PTView.SDK` chạy cô lập an toàn ngoài tiến trình chính.

---

## Tổng Quan Luồng Hoạt Động

```mermaid
flowchart LR
    Trader["Trader / Người Dùng"] --> UI["PTView Desktop App<br/>Biểu Đồ, Công Cụ Vẽ, Market Watch"]
    UI --> Market["Dữ Liệu Thị Trường<br/>Đa Sàn Linh Hoạt (WebSocket + REST)"]
    UI --> Indicators["Hệ Thống Chỉ Báo<br/>40+ Chỉ Báo Sẵn & Plugin SDK"]
    UI --> Copilot["AI Copilot & MCP<br/>140 Công Cụ Phân Tích & Danh Mục"]
    Copilot --> Alerts["Cảnh Báo Telegram & Thanh Trạng Thái"]
```

---

## Bạn Muốn Bắt Đầu Từ Đâu?

| Nhu cầu của bạn | Xem ngay tại đây |
|---|---|
| **Cài đặt & mở biểu đồ đầu tiên trong 5 phút** | [Bắt Đầu Nhanh Trong 5 Phút](quickstart.md) |
| **Xem trọn bộ tính năng, gói cài đặt & kênh Stable/Beta** | [Gói Cài Đặt & Kênh Cập Nhật](editions-and-channels.md) |
| **Làm chủ Market Watch, Navigator, Bar Replay & Zoom** | [Hướng Dẫn Giao Diện Workstation](app/workstation-ui.md) |
| **Quét thị trường Spot & Perp với chỉ báo đa khung giờ** | [Bộ Lọc Coin (Crypto Screener)](app/crypto-screener.md) |
| **Quan sát dòng tiền & độ rộng thị trường đa sàn** | [Bản Đồ Nhiệt (Market Heatmap)](app/market-heatmap.md) |
| **Luyện tập Paper Trading Live/Replay, Thi Quỹ & Nhật ký** | [Paper Trading, Thi Quỹ & Nhật Ký Giao Dịch](app/paper-trading-and-journal.md) |
| **Backtest chiến lược & vận hành Bot tự động 24/7** | [Strategy Lab & Bot Console 24/7](app/strategy-lab-and-bot-worker.md) |
| **Đọc tin tức nóng thời gian thực kèm tóm tắt AI** | [Tin Tức Nóng & Phân Tích AI](app/breaking-news.md) |
| **Đặt Cảnh Báo Giá & Chỉ Báo Kỹ Thuật (Biểu đồ, Âm thanh & Telegram)** | [Cảnh Báo Giá & Chỉ Báo](app/price-alerts.md) |
| **Cách lấy API Key Gemini / OpenAI / Ollama gắn vào AI** | [Đăng Ký & Gắn API Key AI](app/ai-api-keys-setup.md) |
| **Cách tạo Bot Telegram `@BotFather` nhận cảnh báo** | [Tạo & Gắn Bot Telegram](app/telegram-bot-setup.md) |
| **Sử dụng AI Copilot & Lệnh `/schedule`** | [AI Copilot & Lệnh Chat](app/ai-copilot.md) |
| **Sửa lỗi chặn mạng bằng Proxy hoặc xuất file Log hỗ trợ** | [Xử Lý Sự Cố & FAQ](app/troubleshooting-and-faq.md) |
| **Tự lập trình chỉ báo & chiến lược bằng C#** | [Hướng Dẫn PTView.SDK](sdk/getting-started.md) |
