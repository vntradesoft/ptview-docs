---
slug: bar-replay-paper-trading-strategy-lab
title: "Kiểm chứng chiến lược trước khi vào tiền thật: Bar Replay, Paper Trading & Strategy Lab v2"
authors: [ptview-team]
tags: [backtesting, workflow]
description: "Luyện phản xạ đọc nến với Bar Replay không nhìn trước tương lai, quản lý lệnh giả lập & Thi Quỹ trong Paper Trading, và kiểm định hệ thống ở tốc độ 60 FPS với Strategy Lab v2."
---

Trader nào cũng từng gặp một mô hình nhìn lại quá khứ thì "quá rõ ràng", nhưng khi nến chạy thời gian thực lại dễ do dự hoặc đặt cắt lỗ sai chỗ.

**PtView Workstation** cung cấp ba lớp công cụ nối tiếp nhau để bạn rèn kỹ năng giao dịch tay lẫn kiểm định hệ thống định lượng **100% cục bộ, không rủi ro vốn thật** trước khi nghĩ tới giao dịch live.

![Thực hành tua lại nến với Bar Replay](/img/screenshots/bar-replay-demo.gif)

<!-- truncate -->

## 1. Rèn phản xạ đọc nến: Bar Replay (`Alt+R`)

Nhấn **<kbd>Alt</kbd> + <kbd>R</kbd>** trên bất kỳ biểu đồ nào để quay ngược về quá khứ và luyện tập mà hoàn toàn không lộ nến tương lai:

- **Cắt nến chuẩn không nhìn trước (Zero-Lookahead)**: Nến, chỉ báo và Volume Profile (`FRVP` / `VRVP`) chỉ tính toán đúng tới cây nến đang replay — không bị rò dữ liệu tương lai.
- **Điều khiển linh hoạt**: Kéo thanh trượt thời gian, bước từng cây **`-1` / `+1` nến**, hoặc phát tự động với dải tốc độ **`0.5×` đến `10×`**.
- **Hỏi AI Coach `@replay`**: Phân vân tại một vùng giá lịch sử? Gọi `@replay` trong **AI Copilot** (<kbd>Ctrl</kbd> + <kbd>J</kbd>) để AI phân tích bối cảnh đúng tại cây nến quá khứ đó.

---

## 2. Giao dịch giả lập & luyện Thi Quỹ: Paper Trading (`Ctrl+Shift+T`)

![Bàn giao dịch Paper Trading và Panel đặt lệnh bên phải](/img/screenshots/paper-trading-workspace.png)

Mở **Paper Order Panel** bên phải (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>T</kbd>) cùng bảng **Paper Trading & Journal** bên dưới để thực hành khớp lệnh sát thực tế:

- **Ba chế độ tài khoản tách biệt**:
  - **Live Paper (`$10,000`)**: Chạy theo giá thời gian thực trên mọi cặp bạn mở.
  - **Replay Backtest (`$10,000`)**: Tự động kích hoạt khi vào **Bar Replay** — đặc biệt khi bạn bấm **lùi nến (`Step Back -1`)**, số dư, vị thế và nhật ký giao dịch cũng **tua lùi chính xác theo thời gian**.
  - **Tài khoản Thi Quỹ (`🏆 Prop Challenge`)**: Mô phỏng kỷ luật quỹ cấp vốn (**`8%` Mục tiêu lợi nhuận**, **`5%` Lỗ tối đa ngày**, **`10%` Sụt giảm tối đa**, **`4` Ngày giao dịch tối thiểu**, **`2%` Rủi ro tối đa/lệnh**).
- **Chuẩn Spot vs. Perpetual & Tự tính khối lượng theo `%` Rủi ro**: Nhập SL và mức **Risk %** mong muốn (ví dụ `1%`), chuyển nhanh đơn vị hiển thị **`[Asset | Quote | Cont]`**, hoặc bấm đẩy lệnh trực tiếp từ khung **Long/Short Position (`R:R`)** vẽ sẵn trên biểu đồ.
- **Quản lý trực quan trên biểu đồ**: Kéo thả đường SL/TP ngay trên chart, dùng các nút **`[BE]`** (dời hòa vốn), **`[50%]`** (chốt nửa vị thế), **`[×]`**, và xem lại đường nét đứt **Entry → Exit** kèm thẻ PnL khi rê chuột.
- **Lịch PnL theo tháng & Nhật ký giao dịch**: Gắn thẻ chiến thuật và tâm lý (`Disciplined`, `FOMO`, `Revenge`), theo dõi `MFE/MAE` và phân tích hiệu suất theo từng ngày trong tab **Analytics**.

![Thống kê Paper Trading và Lịch PnL theo tháng](/img/screenshots/paper-trading-analytics.png)

---

## 3. Backtest hệ thống & Tối ưu hóa: Strategy Lab v2 (`Ctrl+Shift+B`)

Khi bạn muốn kiểm chứng một bộ quy tắc giao dịch qua hàng tháng hoặc hàng năm dữ liệu nến, nhấn **<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>B</kbd>** để mở **Strategy Lab v2** ở cửa sổ riêng:

![Chế độ chạy lại Backtest trực quan 60fps trong Strategy Lab](/img/screenshots/strategy-lab-visual-playback.png)

- **Mô phỏng khớp lệnh sát thực tế**: Bật **Bar Magnifier (4-Tick)** và **Next-Bar Open Fill** để mô phỏng thứ tự chạm SL/TP trong lòng nến chính xác, kèm **200 nến làm nóng (warmup)** tự động trước ngày bắt đầu (`7D`, `1M`, `3M`, `6M`, `1Y`, `YTD`, `Custom`).
- **Chế độ Visual Playback 60 FPS**: Quan sát từng điểm vào lệnh, SL/TP và đường cong Balance/Equity + Buy & Hold chạy từng nến (`0.5×` tới `50×`), hoặc bật **Tự tạm dừng khi có lệnh (Auto-Pause)** để kiểm tra chi tiết từng giao dịch.
- **Bộ công cụ kiểm định chuyên sâu**: Hỗ trợ **Grid Search & Walk-Forward Optimization**, kiểm tra độ bền với **Seeded Monte Carlo**, backtest **Danh mục đa cặp tiền (Multi-Symbol Portfolio)** — rồi bấm **`Deploy to Bot...`** để đưa sang **Bot Console** (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>E</kbd>) chạy thử nghiệm 24/7.

:::info An toàn mặc định
Paper Trading và Strategy Lab không bao giờ yêu cầu API key của sàn. Tín hiệu Webhook hay thực thi qua API sàn (`BYOK`) được tách riêng hoàn toàn trong **Bot Console**, mặc định **TẮT**, luôn kiểm tra quyền Không rút tiền (Zero-Withdraw) và yêu cầu Human Approval.
:::

:::tip Đọc hướng dẫn đầy đủ
Tham khảo chi tiết tại [Hướng dẫn Paper Trading & Prop Challenge](/app/paper-trading-and-journal) và [Strategy Lab & Bot Console 24/7](/app/strategy-lab-and-bot-worker).
:::
