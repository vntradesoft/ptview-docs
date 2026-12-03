---
slug: market-discovery-screener-heatmap-news
title: "Quy trình săn kèo đa sàn: Kết hợp Crypto Screener, Market Heatmap & Breaking News"
authors: [ptview-team]
tags: [workflow, getting-started]
description: "Phối hợp Bản đồ nhiệt thị trường, Bộ lọc Coin 2 tầng và Tin tức nóng tóm tắt bằng AI để phát hiện các cặp Spot và Perpetual có động lượng đẹp trong vài phút."
---

Mở tay từng cặp trong hơn 100 đồng coin mỗi sáng vừa tốn thời gian vừa dễ bỏ lỡ điểm vào đẹp nhất.

Trong **PtView Workstation**, ba công cụ khám phá thị trường phối hợp mượt mà ngay trong một cửa sổ desktop duy nhất, giúp bạn đi từ **bức tranh dòng tiền toàn thị trường → danh sách coin đạt chuẩn kỹ thuật → kiểm tra tin tức tác động** chỉ trong chưa đầy hai phút.

![Quy trình quét đa khung thời gian trên Crypto Screener](/img/screenshots/crypto-screener-demo.gif)

<!-- truncate -->

```mermaid
flowchart LR
    A["1. Market Heatmap (Ctrl+Shift+H)<br/>Đọc độ rộng &amp; dòng tiền toàn thị trường"] --> B["2. Crypto Screener (Ctrl+Shift+F)<br/>Lọc Spot/Perp theo điều kiện đa khung"]
    B --> C["3. Breaking News (Ctrl+B)<br/>Kiểm tra chất xúc tác &amp; điểm tác động AI"]
    C --> D["4. Mở Biểu Đồ &amp; Đặt Cảnh Báo<br/>Soi vùng giá và theo dõi"]
```

---

## Bước 1: Quan sát độ rộng thị trường trên Market Heatmap (`Ctrl+Shift+H`)

Hãy nhìn toàn cảnh trước khi đi vào chi tiết. Nhấn **<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>H</kbd>** để mở **Crypto Market Heatmap**:

1. Chọn **`All Exchanges`** hoặc lọc riêng một sàn cụ thể, kèm loại thị trường **`Futures (Perp)`** hoặc **`Spot`**.
2. Chuyển đổi nhanh giữa các khung **`1H`**, **`4H`**, **`24H`** và **`7D`** để xem dòng tiền đang xoay trục vào nhóm nào (`24H` cập nhật trực tiếp theo ticker; `1H`, `4H`, `7D` tính từ dữ liệu nến lịch sử thực tế).
3. Xem thẻ **Tổng quan thị trường (Market Overview Card)** gồm số mã **Tăng / Giảm / Đi ngang**, tỷ lệ **A/D Ratio** và **Median %** để phân biệt thị trường tăng lan tỏa hay chỉ kéo vài mã vốn hóa lớn.
4. **Nhấp đúp** vào bất kỳ ô coin nào nổi bật để mở thẳng biểu đồ của sàn và khung giờ tương ứng — hoặc nhấn **<kbd>Ctrl</kbd> + Nhấp đúp** để mở sang một tab biểu đồ mới.

![Khám phá dòng tiền với Crypto Market Heatmap](/img/screenshots/market-heatmap-demo.gif)

---

## Bước 2: Lọc chính xác tín hiệu kỹ thuật trong Crypto Screener (`Ctrl+Shift+F`)

Tiếp theo, nhấn **<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>F</kbd>** để mở **Crypto Screener**:

1. **Chọn phạm vi quét**: Chọn **Sàn**, **Thị trường** (`USDT Perp` hoặc `Spot`), **Khung giờ** (`15m`, `1h`, `4h`...) và giới hạn **Top** cặp thanh khoản cao nhất (`100–150` giúp quét rất nhanh).
2. **Dùng Preset có sẵn hoặc tự tạo luật đa khung giờ**: Bấm **`Filters`** để kết hợp chỉ số thị trường (`QuoteVolume24h`, `Change24hPercent`) với 8 nhóm chỉ báo (`RSI`, `EMA`, `SMA`, `MACD`, `BANDS`, `ATR`, `Stochastic`, `CCI`) — hỗ trợ ghi đè khung thời gian từng dòng (ví dụ: `EMA(20) > EMA(50)` trên `4h` kết hợp `RSI(14) < 40` trên `1h`).
3. **Giữ tùy chọn `Closed candles only` (Chỉ nến đã đóng)** để tránh nhiễu tín hiệu khi nến đang chạy, rồi bấm **`▶ Scan`** (hoặc bật **Auto** làm mới tự động mỗi `1m` / `5m`).
4. **Thao tác ngay trên bảng kết quả**: Nhấp đúp để mở chart, thêm vào **Watchlist Cá Nhân**, hoặc chuột phải tạo **Cảnh báo Giá / Chỉ báo** tức thì.

:::tip Mở Không Giới Hạn Tab Screener & Heatmap Song Song
Bạn có thể mở **không giới hạn số tab Screener và Heatmap chạy song song** — tách biệt hoàn toàn với các tab Biểu đồ — ví dụ vừa chạy bộ lọc scalp `5m`, vừa chạy bộ lọc swing `4H` cạnh Bản đồ nhiệt `24H` đa sàn, hoàn toàn miễn phí 100%.
:::

---

## Bước 3: Kiểm tra tin tức nóng trong Breaking News (`Ctrl+B`)

Trước khi bấm lệnh theo điểm phá vỡ hoặc bắt hồi, hãy kiểm tra xem đồng coin đó có đang chịu tác động từ tin tức hay không. Nhấn **<kbd>Ctrl</kbd> + <kbd>B</kbd>** để mở ngăn **Breaking News** ngay dưới biểu đồ:

![Đọc toàn văn bài báo, tóm tắt AI và chuyển tiếp Telegram trong Breaking News](/img/screenshots/breaking-news-demo.gif)

- Chọn bộ lọc **`Chart`** để chỉ hiện các tin nhắc tới đồng coin bạn đang mở, hoặc chọn **`Breaking`** để lọc tin khẩn cấp có tác động mạnh.
- Bấm vào tiêu đề để đọc **toàn văn bài viết** ngay trong ứng dụng mà không cần mở trình duyệt ngoài.
- Khi đã kết nối tài khoản AI (kể cả gói Gemini miễn phí hoặc Ollama nội bộ), bạn có thể bấm **Dịch & Phân tích AI** để lấy bản dịch tiếng Việt, **3–5 gạch đầu dòng cốt lõi**, **Điểm tác động (1–10)** và **Góc nhìn giao dịch** — hoặc tự động đẩy tin quan trọng về Telegram.

:::note Đọc hướng dẫn chuyên sâu
Xem toàn bộ tùy chọn cấu hình tại [Hướng dẫn Crypto Screener](/app/crypto-screener), [Market Heatmap](/app/market-heatmap) và [Breaking News](/app/breaking-news).
:::
