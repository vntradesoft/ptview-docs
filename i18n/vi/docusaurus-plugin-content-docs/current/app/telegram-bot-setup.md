---
sidebar_position: 7
title: Tạo & Gắn Bot Telegram Nhận Thông Báo
---

# Hướng Dẫn Tạo & Gắn Bot Telegram Nhận Cảnh Báo

Chỉ mất 2 phút để tạo một Bot Telegram riêng miễn phí và gắn vào PTView — giúp bạn nhận báo cáo thị trường từ AI Copilot, cảnh báo từ lệnh `/schedule` và thông báo tín hiệu ngay trên điện thoại.

```mermaid
flowchart LR
    BF["1. Mở @BotFather<br/>Gửi lệnh /newbot"] --> Token["2. Copy Bot Token"]
    Token --> Start["3. Vào Chat Với Bot Mới<br/>Bấm Start / Gửi /start"]
    Start --> PT["4. PTView Settings -> Notifications<br/>Bấm + Add Bot"]
    PT --> Detect["5. Dán Token -> Auto Detect<br/>-> Test Connection -> Save"]
```

---

## Bước 1: Tạo Bot Mới Qua `@BotFather` Trên Telegram

1. Mở ứng dụng **Telegram** (trên điện thoại hoặc máy tính), tìm đúng tài khoản **`@BotFather`** (có dấu tích xanh chính chủ).
2. Bấm **Start** và gửi lệnh:
   ```text
   /newbot
   ```
3. **Đặt tên hiển thị** cho bot (ví dụ: `PTView Cảnh Báo Giá`).
4. **Đặt username** cho bot — bắt buộc kết thúc bằng chữ `bot` và không trùng với ai (ví dụ: `ptview_alert_myname_bot`).
5. `@BotFather` sẽ trả về một đoạn **HTTP API Token** dạng:
   ```text
   1234567890:AAHxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   ```
   Hãy copy lại đoạn Token này.

---

## Bước 2: Kích Hoạt Cuộc Trò Chuyện Với Bot (Rất Quan Trọng)

:::info Tại Sao Phải Nhắn `/start` Trước?
Telegram quy định Bot **không được phép tự nhắn tin cho bạn** nếu bạn chưa chủ động bấm Start nhắn cho Bot trước.
:::

- **Nếu muốn nhận thông báo riêng (DM)**: Bấm vào link `t.me/<username_bot_cua_ban>` trong tin nhắn của `@BotFather`, rồi bấm nút **Start** (hoặc gửi `/start`).
- **Nếu muốn nhận thông báo vào Nhóm (Group)**: Thêm con bot vừa tạo vào nhóm Telegram đó và gửi 1 tin nhắn bất kỳ (ví dụ `/start` hoặc `hello`) trong nhóm.

---

## Bước 3: Gắn Bot Vào PTView (`Settings → Notifications`)

1. Mở **Settings** (<kbd>Ctrl</kbd> + <kbd>P</kbd>) và chọn mục **Notifications** ở cột bên trái.

![Mục Notifications Trong Settings](/img/screenshots/notifications-settings.png)

2. Bấm nút **+ Add Bot** để mở hộp thoại thêm Bot Telegram.

![Hộp Thoại Thêm Bot Telegram](/img/screenshots/telegram-bot-dialog.png)

3. Dán **Bot Token** vừa lấy ở Bước 1 vào ô **Bot Token**.
4. Bấm nút **Auto Detect** (Tự động nhận diện) ở dòng **Chat ID**:
   - PTView tự đọc tin nhắn `/start` bạn vừa gửi, tự động điền **Alias** + **Chat ID**, và gửi ngay 1 tin nhắn xác nhận về Telegram của bạn!
5. *(Tùy chọn)* Bấm **Test Connection** bất kỳ lúc nào để kiểm tra kết nối (tự động đi qua HTTP/SOCKS5 Proxy nếu bạn đã bật trong **Settings → Network**).
6. Tick chọn **Enabled** (và **Set as Default** nếu muốn dùng bot này làm mặc định), rồi bấm **Save**.

---

## Bước 4: Dùng Ngay Cho Cảnh Báo Giá, Tin Tức Nóng AI, AI Copilot & `/schedule`

Ngay sau khi bật Bot Telegram, bạn có thể dùng đồng bộ cho **Cảnh báo mức giá**, **Tin tức Nóng AI**, **Paper Trading**, **Chiến lược & Bot Live 24/7**, và **AI Copilot**:
- **Cảnh báo mức giá (Price Alerts)**: Các cảnh báo giá bật kênh Telegram sẽ tự động gửi về bot bạn vừa thiết lập (nếu bạn chỉ bật 1 bot, PTView tự chọn làm mặc định; nếu bật từ 2 bot trở lên, bạn có thể chỉ định 1 bot dùng riêng cho cảnh báo giá trong **Cài đặt → Thông báo → Cảnh báo mức giá mục tiêu**). Xem thêm **[Cảnh Báo Mức Giá](price-alerts.md)**.
- **Tin tức Nóng AI (Breaking News)**: Tự động dùng AI tóm tắt, dịch sang ngôn ngữ bạn chọn và gửi các bản tin quan trọng về Telegram (tùy chỉnh ngưỡng tác động mặc định từ **Cao**, lọc theo Watchlist, chọn bot riêng cho Tin tức khi có nhiều bot, hoặc bấm gửi ngay từng bài báo bất kỳ). Xem thêm **[Tin Tức Nóng & Phân Tích AI](breaking-news.md)**.
- **Thông báo Paper Trading**: Bật thông báo Telegram khi khớp lệnh giả lập, chạm TP/SL hoặc thanh lý trong **Cài đặt → Paper Trading** (đồng bộ 2 chiều với **Cài đặt → Thông báo**). Xem thêm **[Paper Trading & Nhật Ký](paper-trading-and-journal.md)**.
- **Chiến lược & Bot Live 24/7**: Bật thông báo Telegram cho Chiến lược & Bot tại **Cài đặt → Thông báo** (hoặc **Cài đặt → Chiến lược & Thực thi**) để chọn một bot mặc định riêng cho chiến lược — hoặc gắn riêng từng Bot Telegram cho mỗi Bot đang chạy trong **Bot Console** (và hỗ trợ chỉ định thẳng tên bot từ code C# qua `Notify.SendTelegram(..., telegramBotAlias)`). Thông báo hoạt động liên tục 24/7 kể cả khi bạn đóng cửa sổ chính. Xem thêm **[Strategy Lab & Bot Console 24/7](strategy-lab-and-bot-worker.md)**.

Mở **AI Copilot** (<kbd>Ctrl</kbd> + <kbd>J</kbd>) và thử các lệnh sau:
- Kiểm tra trạng thái bot: `/notify status`
- Bật gửi thông báo Telegram cho phiên chat hiện tại: `/notify on`
- Đổi giữa nhiều bot (nếu gắn nhiều kênh): `/notify bot <tên_alias>`
- Hẹn AI tự canh chart và báo về Telegram định kỳ:
  ```text
  /schedule every 15m kiểm tra RSI(14) và funding rate BTCUSDT --notify
  ```

:::tip Nếu Bấm `Auto Detect` Không Tìm Thấy Chat ID
1. Mở lại khung chat với Bot trên Telegram và gửi lại `/start`.
2. Quay lại PTView bấm **Auto Detect** ngay sau đó vài giây.
3. Nếu mạng nhà bạn bị chặn kết nối Telegram, hãy bật HTTP/SOCKS5 Proxy trước tại **Settings → Network**.
:::

---

## Bước 5: Chọn Bot Telegram Riêng Cho Chiến Lược & Bot Live 24/7

Khi bạn gắn từ 2 Bot Telegram trở lên (ví dụ `PersonalAlerts`, `VipSignalsBot` và `RiskWatchdogBot`), PTView hỗ trợ phân luồng thông báo chiến lược theo 4 tầng rõ ràng:

1. **Thiết lập Bot mặc định riêng cho Chiến lược (`Cài đặt → Thông báo` hoặc `Cài đặt → Chiến lược & Thực thi`)**:
   - Bật công tắc **Thông báo Telegram cho Chiến lược & Bot**.
   - Chọn **Bot Telegram mặc định cho Chiến lược** và tích chọn các nhóm sự kiện tự động gửi (**Tín hiệu giao dịch**, **Lỗi / Crash Bot**, **Cảnh báo Watchdog Worker**).
2. **Chọn Bot Telegram riêng cho từng Bot Live (`Bot Console`)**:
   - Khi triển khai Bot mới trong **Bot Console**, mở mục **Nhật ký & Định tuyến Telegram** để bật/tắt Telegram riêng cho Bot đó và chọn tên Bot Telegram đích.
   - Bạn có thể **đổi nóng** kênh Telegram của Bot đang chạy ngay trên thanh công cụ **Nhật ký Bot** mà không cần tắt Bot.
3. **Chỉ định cứng trong code chiến lược C# (`Notify.SendTelegram` / `Notify.Alert`)**:
   - Chiến lược tự viết có thể chỉ định gửi thẳng tới một tên Bot Telegram cụ thể (ví dụ `telegramBotAlias: "RiskWatchdogBot"`).
   - **Quy tắc an toàn**: Nếu tên Bot được chỉ định cứng không tồn tại hoặc đang tắt, PTView ghi cảnh báo `Warning` và **tuyệt đối không** tự động chuyển sang bot/nhóm Telegram khác.
4. **Hoạt động liên tục 24/7**:
   - Thông báo Telegram của Bot Live vẫn tiếp tục gửi 24/7 khi bật **Chạy ngầm 24/7** kể cả lúc bạn đóng cửa sổ PTView, kèm cơ chế tự chống spam theo từng bot.

