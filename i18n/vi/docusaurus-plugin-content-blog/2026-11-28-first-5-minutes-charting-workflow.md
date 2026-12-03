---
slug: first-5-minutes-charting-workflow
title: "Từ con số 0 tới không gian đa biểu đồ đầu tiên trong 5 phút"
authors: [ptview-team]
tags: [getting-started, workflow]
description: "Hướng dẫn trực quan từ bước cài đặt PtView Workstation, hoàn tất Setup Wizard đến tạo Watchlist đa sàn, gắn chỉ báo và lên kèo Long/Short Position tự tính R:R."
---

Nếu bạn vừa cài đặt **PtView Workstation** lần đầu, bài viết này sẽ dẫn bạn đi qua đúng quy trình ngắn gọn nhất để thiết lập một không gian phân tích đa biểu đồ mượt mà chỉ trong chưa đầy 5 phút — không lo lạc giữa hàng tá menu.

![Màn hình Setup Wizard khi mở lần đầu](/img/screenshots/setup-wizard.png)

<!-- truncate -->

## Bước 1: Cài đặt & hoàn tất Setup Wizard

1. Tải **`PTViewWorkstation-win-Setup.exe`** từ [GitHub Releases](https://github.com/vntradesoft/ptview-releases/releases) và chạy trực tiếp (không cần quyền Administrator; phần mềm tự cập nhật nhẹ ở chế độ nền). Nếu thích bản di động không cài đặt, hãy tải **`PTViewWorkstation-win-Portable.zip`**, giải nén và mở `PTView.Desktop.exe`.
2. Ở lần mở đầu tiên, **Setup Wizard** sẽ dẫn bạn qua 4 bước nhanh:
   - **Ngôn ngữ & Giao diện**: Chọn **Tiếng Việt** hoặc **English**, để **Quốc gia / Khu vực** ở chế độ **Tự động nhận diện** (hoặc chọn thủ công), rồi chọn giao diện (**Dark**, **Midnight OLED**, **CyberNavy**, hoặc **Light**) cùng màu nhấn ưa thích.
   - **Điều khoản & Rủi ro**: Đọc và xác nhận điều khoản sử dụng và miễn trừ rủi ro giao dịch.
   - **Sàn giao dịch & Mặc định**: Bật/tắt các sàn bạn hay theo dõi trên thanh công cụ.
   - **Hoàn tất**: Vào thẳng bàn làm việc với trọn bộ tính năng — **miễn phí 100%**.

---

## Bước 2: Tìm cặp tiền (`Ctrl+K`) & tạo Watchlist Cá Nhân (`Ctrl+Shift+L`)

Thao tác tìm kiếm và ghim coin trên PTView rất nhanh bằng bàn phím:

- Nhấn **<kbd>Ctrl</kbd> + <kbd>K</kbd>** để mở hộp thoại **Tìm kiếm nhanh**, gõ mã như `BTC`, `ETH`, `SOL` và chọn **Spot** hoặc **Perp**.
- Bấm biểu tượng ngôi sao (**`★`**) bên cạnh các cặp hay đánh để ghim lên đầu danh sách.
- Mở **Watchlist Cá Nhân** (**<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>L</kbd>**) ở thanh dọc bên phải để theo dõi các cặp đến từ **nhiều sàn khác nhau** trong cùng một bảng kéo-thả tiện lợi.

![Hộp thoại tìm kiếm cặp tiền nhanh trên PtView](/img/screenshots/symbol-search.png)

---

## Bước 3: Bố cục đa biểu đồ & đồng bộ khung giờ

Bạn muốn xem điểm vào lệnh ở khung `15m` song song với xu hướng chính ở `4h`?

1. Bấm nút chọn **bố cục (layout)** trên thanh công cụ phía trên để đổi giữa **1 Biểu đồ**, **2 Chia đôi**, **3 Biểu đồ**, hoặc **Lưới 2×2**.
2. Bật **Symbol Sync** nếu muốn đổi mã ở một khung thì các khung còn lại trong lưới tự đổi theo.
3. Bật **Crosshair Sync** để khi rê chuột qua một cây nến, đường gióng thời gian ở các khung giờ khác cũng tự động bám theo chính xác.
4. Giữ **<kbd>Alt</kbd> + Kéo chuột** để phóng to chính xác một vùng giá (**Box Zoom**), và nhấn **<kbd>Ctrl</kbd> + <kbd>0</kbd>** để đưa biểu đồ về trạng thái vừa màn hình.
5. Cần tập trung tối đa? Nhấn **<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>Z</kbd>** để bật **Zen Mode**, ẩn toàn bộ thanh bên chỉ giữ lại biểu đồ thuần túy.

---

## Bước 4: Gắn chỉ báo (`Ctrl+I`) & lên kèo với công cụ `R:R`

![Thanh công cụ vẽ và khung Long/Short Position](/img/screenshots/drawing-tools.png)

1. **Thêm chỉ báo**: Nhấn **<kbd>Ctrl</kbd> + <kbd>I</kbd>**, gõ `EMA`, `RSI`, `MACD`, `SuperTrend` hoặc `Bollinger` rồi nhấn <kbd>Enter</kbd>. Bạn có thể bật/tắt hoặc sắp xếp lại bất kỳ lúc nào trong **Indicator Manager**.
2. **Vẽ các vùng giá quan trọng**: Chọn **Đường ngang**, **Đường xu hướng (Trend Line)**, **Vùng chữ nhật** hoặc **Fibonacci Thoái lui** ở thanh công cụ bên trái. Bật **Chế độ Nam châm (Magnet)** để tự động bắt dính vào đỉnh/đáy nến.
3. **Tính tỷ lệ R:R & khối lượng lệnh**: Chọn công cụ **Long Position** hoặc **Short Position** rồi đặt điểm Vào lệnh (Entry), Cắt lỗ (SL) và Chốt lời (TP). PTView tự tính trực tiếp tỷ lệ **`R:R`**, biên độ `%`, khối lượng gợi ý **`Qty`** — và hỗ trợ đẩy thẳng thành lệnh **Paper Trading** chỉ với 1 click!
4. **Phân tích vùng thanh khoản khối lượng**: Dùng **Fixed Range Volume Profile (`FRVP`)**, **Visible Range (`VRVP`)** hoặc **Session Volume Profile (`SVP`)** để làm rõ vùng giá trị `POC`, `VAH` và `VAL`.

![Demo bộ chỉ báo trên PtView Workstation](/img/screenshots/indicators-suite-demo.gif)

:::tip Bước tiếp theo gợi ý
Khi đã quen thao tác trên biểu đồ, bạn hãy xem tiếp quy trình tìm kèo toàn thị trường trong **[Quy trình săn kèo đa sàn: Screener + Heatmap + Breaking News](/blog/market-discovery-screener-heatmap-news)** hoặc đọc tài liệu đầy đủ tại [Hướng Dẫn Giao Diện Workstation](/app/workstation-ui).
:::
