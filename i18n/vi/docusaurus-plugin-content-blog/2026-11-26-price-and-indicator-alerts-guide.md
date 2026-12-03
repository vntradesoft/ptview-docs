---
slug: price-and-indicator-alerts-guide
date: 2026-11-26T18:00:00
title: "Không bỏ lỡ điểm phá vỡ hay giao cắt: Cảnh báo Giá & Chỉ báo trên Biểu đồ, Âm thanh & Telegram"
authors: [ptview-team]
tags: [alerts, workflow]
description: "Đặt không giới hạn Cảnh báo Giá nội bộ, kéo thả đường cảnh báo trực tiếp trên biểu đồ và tạo Cảnh báo Chỉ báo Kỹ thuật gửi qua Âm thanh, Toast & Telegram."
---

Khi đã xác định được vùng giá đẹp trên biểu đồ, bạn không nhất thiết phải dán mắt vào màn hình chờ giá chạy tới — và cũng không cần trả phí thuê bao hàng tháng chỉ để có cảnh báo giá không giới hạn.

**PtView Workstation** tặng sẵn **Cảnh báo Giá mục tiêu & Cảnh báo Chỉ báo Kỹ thuật không giới hạn** hoàn toàn miễn phí, tự theo dõi giá chạy nền kể cả khi bạn đóng tab biểu đồ và thông báo qua **Đường kẻ trên Chart**, **Popup Toast**, **Âm thanh tùy chỉnh** và **Telegram**.

![Đường cảnh báo giá trên biểu đồ và ngăn quản lý bên phải](/img/screenshots/price-alerts-workspace.png)

<!-- truncate -->

## 1. Ba cách tạo nhanh một Cảnh báo Giá

![Demo quy trình tạo và kích hoạt Cảnh báo Giá](/img/screenshots/price-alerts-demo.gif)

1. **Chuột phải trực tiếp lên biểu đồ** *(Nhanh nhất)*: Chuột phải đúng mức giá muốn canh rồi chọn **Add Alert at ...**. PTView tự điền cặp tiền, sàn, giá mục tiêu và gợi ý sẵn **Cắt lên (Crossing Up `↗`)** hoặc **Cắt xuống (Crossing Down `↘`)**.
2. **Chuyển từ đường Horizontal Line đã vẽ**: Vẽ **Đường ngang**, chọn màu sắc, nhấp đúp (hoặc bấm **Edit**) rồi bấm **Create Alert** — cảnh báo mới kế thừa cả đúng mức giá lẫn màu đường kẻ đó.
3. **Từ bảng Price Alerts**: Bấm biểu tượng **Chuông** trên thanh dọc bên phải (hoặc **View → Price Alerts**) rồi bấm **`+`**.

Bạn có thể chọn 5 điều kiện kích hoạt (**Crossing**, **Crossing Up**, **Crossing Down**, **Lớn hơn hoặc bằng**, **Nhỏ hơn hoặc bằng**), chỉnh nhanh theo `%` (`-5%`, `-1%`, `Current`, `+1%`, `+5%`), chọn **Chỉ 1 lần (Only Once)** hoặc **Lặp lại (Every Time)** với **Cooldown (`5–86.400s`)**, và đặt thời hạn (**Không hết hạn** tới **30 ngày**).

---

## 2. Kéo thả & quản lý đường cảnh báo trực tiếp trên biểu đồ

Mỗi cảnh báo đang hoạt động sẽ vẽ một đường nét đứt kèm nhãn giá trên trục Y và thẻ gọn dạng `🔔 ↗ +2.50% · Breakout`:

- **Kéo thả chỉnh giá trực tiếp**: Rê chuột lên đường cảnh báo hoặc thẻ `🔔` (con trỏ đổi thành `↕`), kéo lên/xuống để xem trước mức giá mới và khoảng cách `%` theo thời gian thực (tự bắt dính đỉnh/đáy nếu bật **Magnet Mode**), thả chuột để lưu đồng bộ trên mọi biểu đồ.
- **Ẩn đường kẻ mà vẫn canh ngầm**: Bấm biểu tượng **Con mắt** trên từng thẻ cảnh báo (hoặc **Hide All Alert Lines** trong menu `⋮`) để biểu đồ gọn gàng trong khi cảnh báo nền vẫn chạy bình thường.
- **Bật/tắt kênh báo nhanh & Chế độ thu gọn**: Tích chọn riêng **`Toast`**, **`Sound`**, **`TG`** ngay trên từng thẻ, chuyển sang **Compact View** để xem nhiều cảnh báo gấp ~3 lần, hoặc mở **Lịch sử kích hoạt (`🕒`)** bất kỳ lúc nào.

---

## 3. Cảnh báo Chỉ báo Kỹ thuật

![Demo quy trình Cảnh báo Chỉ báo Kỹ thuật](/img/screenshots/indicator-alerts-demo.gif)

Bạn có thể đặt cảnh báo cho **hơn 40 chỉ báo tích hợp sẵn** lẫn plugin **`PTView.SDK` tùy chỉnh** trên mọi khung giờ (`1m`–`1w`):

- **Tạo 1 click từ biểu đồ**: Rê chuột vào tên chỉ báo trên biểu đồ (như `EMA(20)`, `Bollinger Bands`, `SuperTrend`) hoặc tiêu đề khung phụ (`RSI(14)`, `MACD`) rồi bấm biểu tượng **Chuông vàng (`🔔`)**.
- **Ba chế độ so sánh linh hoạt**:
  - **Chỉ báo vs Giá trị**: Ví dụ `RSI(14) ↗ 70` hoặc `MACD Histogram ≥ 0`
  - **Giá vs Chỉ báo**: Ví dụ `Close ↗ EMA(200)` hoặc `Close × SuperTrend`
  - **Chỉ báo vs Chỉ báo**: Ví dụ `EMA(20) ↗ EMA(50)` hoặc `MACD ↗ Signal`
- **Đóng nến (On Bar Close) vs. Trong lòng nến (Intrabar)**: Mặc định khuyến nghị **On Bar Close** để lọc nhiễu râu nến phá vỡ giả, hoặc bật **Real-Time (Intrabar)** kèm cooldown lặp lại.

:::info Dùng Chung Luồng Dữ Liệu Thông Minh
Khi đặt nhiều Cảnh báo Chỉ báo trên cùng cặp tiền và khung giờ, hệ thống tự dùng chung một luồng nến trực tiếp cực nhẹ, hiển thị giá trị live (`Now: ...`) ngay trong bảng Cảnh báo và tự động lưu bền vững qua các lần mở lại app.
:::

---

## 4. Tùy chỉnh Âm thanh, Telegram riêng & AI Copilot

![Cài đặt Cảnh báo Giá trong phần Notifications](/img/screenshots/price-alerts-settings.png)

- **Cài đặt thông báo (<kbd>Ctrl</kbd> + <kbd>P</kbd> → Notifications → Price Target Alerts)**: Tùy chỉnh Toast góc màn hình (có nút **Open Chart** nhảy thẳng về chart), chọn file âm thanh `.wav` / `.mp3` riêng, và chỉ định **1 Bot Telegram chuyên biệt** cho Cảnh báo Giá nếu bạn dùng từ 2 bot trở lên.
- **Hỏi AI Copilot (<kbd>Ctrl</kbd> + <kbd>J</kbd>)**: Tạo hoặc quản lý cảnh báo bằng câu nói tự nhiên — ví dụ: *"Cảnh báo khi BTCUSDT tăng 2.5% so với giá hiện tại"* hoặc *"Báo tôi khi đóng nến 15m mà RSI(14) cắt lên 70"*.

:::tip Xem tài liệu chi tiết
Tra cứu đầy đủ điều kiện so sánh, quy tắc chọn Bot Telegram và lệnh MCP tại **[Hướng dẫn Cảnh báo Giá & Chỉ báo](/app/price-alerts)** và **[Tạo & Gắn Bot Telegram](/app/telegram-bot-setup)**.
:::
