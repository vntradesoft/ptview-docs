---
slug: ai-copilot-schedule-and-mcp-automation
title: "Tự động hóa theo dõi thị trường với AI Copilot (/schedule), Telegram & 134 Công cụ MCP"
authors: [ptview-team]
tags: [ai-automation, workflow]
description: "Gắn model AI miễn phí hoặc Ollama nội bộ vào PtView, hỏi đáp trực tiếp trên biểu đồ, đặt lịch /schedule quét ngầm gửi Telegram và kết nối công cụ AI ngoài qua MCP."
---

Thay vì ngồi canh 5 màn hình chờ RSI quá bán hay funding rate đảo chiều, bạn có thể để **AI Copilot** trong **PtView Workstation** theo dõi biểu đồ và gửi thông báo ngay khi điều kiện xuất hiện.

Nhờ cơ chế **Bring Your Own Key (BYOK)**, bạn hoàn toàn chủ động chọn nhà cung cấp AI và chi phí — bắt đầu từ **$0** với gói miễn phí của Google Gemini hoặc chạy mô hình **Ollama** 100% offline trên máy tính cá nhân.

![AI Copilot thực thi công cụ trực tiếp trên biểu đồ](/img/screenshots/ai-copilot-demo.gif)

<!-- truncate -->

## Bước 1: Kết nối tài khoản AI trong 60 giây

1. Vào **Tools → AI Settings → AI Accounts** và bấm **Add Account**.
2. Chọn nhà cung cấp phù hợp:
   - **Google Gemini** *(Có gói miễn phí)*: Tạo API key tại [Google AI Studio](https://aistudio.google.com/apikey) và chọn model như `gemini-2.5-flash`.
   - **Ollama (Miễn phí & Offline 100%)**: Chạy `ollama serve` trên máy (`http://localhost:11434/v1`) để mọi dữ liệu hỏi đáp không rời khỏi PC của bạn.
   - **OpenAI, DeepSeek, OpenRouter hoặc Anthropic**: Dán API key và chọn model mong muốn.
3. Bấm **Test Connection → Save**. Bạn cũng có thể gắn nhiều tài khoản để PTView tự động xoay vòng dự phòng nếu một key gặp giới hạn `429`.

*(Xem hướng dẫn lấy key từng bước kèm ảnh tại [Đăng ký & Gắn API Key AI](/app/ai-api-keys-setup).)*

---

## Bước 2: Hỏi đáp trực tiếp theo ngữ cảnh biểu đồ (`Ctrl+J`)

Nhấn **<kbd>Ctrl</kbd> + <kbd>J</kbd>** để mở **AI Copilot**. Khi bật **Khóa Symbol** và **Khóa Timeframe**, AI tự động hiểu bạn đang xem cặp nào và khung giờ nào để bạn đặt câu hỏi tự nhiên ngay lập tức:

- *"Xác định các vùng hỗ trợ/kháng cự chính trên khung 1h hiện tại và vẽ thành khung chữ nhật giúp tôi."*
- *"Gắn thêm EMA 20, EMA 50 và RSI 14 rồi tóm tắt động lượng giá."*
- *"Đánh giá `@vrvp` (`POC`, `VAH`, `VAL`) và gợi ý một kịch bản Long/Short R:R hợp lý."*

Nếu muốn thao tác chỉ bằng 1 click, bấm nút **`⚡` Quick Ask** ngay trên thanh chat để mở **39 mẫu lệnh dựng sẵn** cho Phân tích kỹ thuật, Volume Profile, Bar Replay, Screener/Heatmap, Phái sinh (OI & Funding) và Tin tức nóng.

---

## Bước 3: Hẹn lịch chạy nền `/schedule` & báo về Telegram

Kết hợp **AI Copilot** với **Telegram Bot** cá nhân (tạo trong ~2 phút qua `@BotFather` — xem [Hướng dẫn Tạo & Gắn Bot Telegram](/app/telegram-bot-setup)) để phần mềm tự động kiểm tra thị trường định kỳ:

```text
/schedule every 15m kiểm tra RSI(14) và funding rate của BTC/USDT và ETH/USDT --notify
```

![Hộp thoại cấu hình Telegram Bot trong PtView](/img/screenshots/telegram-bot-dialog.png)

Mỗi khi đến lịch hoặc gặp tín hiệu đáng chú ý, PTView gửi ngay tin nhắn tóm tắt về Telegram — đồng thời có thể tự dịch và chuyển tiếp các bài **Breaking News** có điểm tác động cao.

---

## Bước 4: Kết nối công cụ AI bên ngoài qua MCP Server tích hợp

Nếu bạn đang làm việc hằng ngày trong **VS Code Copilot**, **Cursor**, **Claude Desktop** hoặc **Antigravity**, PtView mở sẵn **134 công cụ MCP chuẩn** (`133` công cụ qua HTTP / `130` công cụ qua **`PTView.Mcp.exe`** Stdio) thuộc 15 nhóm chức năng:

![Cài đặt MCP Server trong PtView Workstation](/img/screenshots/mcp-settings.png)

- Đọc dữ liệu nến thời gian thực, sổ lệnh, funding rate, open interest và Volume Profile.
- Điều khiển hình vẽ, chỉ báo, cảnh báo, Crypto Screener và Market Heatmap.
- Truy vấn hoặc chạy thử **Paper Trading**, backtest/Monte Carlo trong **Strategy Lab**, kiểm tra trạng thái **Bot Console 24/7** và đọc danh mục sàn (chỉ đọc, khi người dùng chủ động bật).

:::warning Cơ chế bảo vệ & Human Approval
Mặc định, AI và MCP chỉ làm việc với dữ liệu công khai, hình vẽ trên biểu đồ và Paper Trading nội bộ. Mọi thao tác kích hoạt bot ngoài Paper (`SignalWebhook`, `Testnet`, `Mainnet`) thông qua `execution_manage_bot` luôn bắt buộc **Human Approval** xác nhận trực tiếp trên ứng dụng desktop.
:::

:::tip Khám phá trọn bộ 134 công cụ MCP
Xem chi tiết toàn bộ câu lệnh tại [AI Copilot & Lệnh Chat](/app/ai-copilot) và [Tài liệu MCP Server & 134 Công cụ](/app/mcp-server-and-tools).
:::
