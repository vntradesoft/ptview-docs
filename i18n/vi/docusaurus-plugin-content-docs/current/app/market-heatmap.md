---
sidebar_position: 5.6
title: Bản Đồ Nhiệt (Market Heatmap)
---

# Bản Đồ Nhiệt Thị Trường (Crypto Market Heatmap)

Quan sát toàn cảnh sức mạnh thị trường tiền mã hóa, dòng tiền luân chuyển và hiệu suất đa sàn chỉ trong một cái nhìn bằng biểu đồ khối tương tác **Squarified Treemap** ngay bên trong **PtView Workstation**.

:::tip Mở Không Giới Hạn Tab Heatmap Song Song
Bạn có thể mở **không giới hạn số tab Bản đồ nhiệt (Market Heatmap) song song** trên nhiều sàn và khung thời gian khác nhau — ví dụ: mở 1 tab Toàn thị trường `ALL · 24H` cạnh 1 tab `Binance Spot · 1H` — hoàn toàn miễn phí.
:::

![Giao diện Bản đồ nhiệt Thị trường (Crypto Market Heatmap) 2 cột với Treemap toàn chiều cao và Cột Lọc thu gọn được](/img/screenshots/market-heatmap.png)

---

## 1. Cách Mở Tab Market Heatmap

Bạn có thể mở Bản đồ nhiệt từ bất kỳ đâu trong PtView Workstation:

1. **Nút trên Thanh Tab** *(Nhanh nhất)*: Nhấn vào biểu tượng lưới **Heatmap** ngay bên cạnh nút **`🔍 Screener`** và dấu **`+`** ở góc trên bên phải thanh tab. Mỗi lần nhấn sẽ mở thêm một tab Heatmap độc lập với sàn, thị trường và khung thời gian riêng.
2. **Phím Tắt**: Nhấn <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>H</kbd> để mở hoặc chuyển nhanh đến tab Market Heatmap.
3. **Thanh Menu Trên**: Chọn **File → New Market Heatmap Tab** hoặc **View → Market Heatmap**.

---

## 2. Cách Đọc Treemap & Thanh Công Cụ Lọc

Mỗi ô hình chữ nhật (**tile**) đại diện cho một cặp giao dịch cụ thể trên từng sàn và từng loại thị trường (`BTC/USDT` trên Binance Perp, Binance Spot, OKX Swap hay Bybit Perp luôn tách biệt độc lập để không bao giờ bị ghi đè lẫn nhau):

- **Diện tích ô (`Kích thước` / `Size`)**: Tỷ lệ thuận với **Khối lượng Quote (24h)** *(mặc định theo thanh khoản)*, **Vốn hóa (USD)** (`Market Cap`) hoặc **Khối lượng Base (24h)**.
- **Màu sắc (`Màu sắc` & `Độ nhạy`)**: Tô màu theo **Biến động Giá %** *(xanh lá tăng, đỏ giảm, xám trung tính)* hoặc **Biến động Volume %**. Nút **`Độ nhạy`** (`Thấp ±15%`, `Vừa ±8%`, `Cao ±4%`, `Rất cao ±2%`) giúp điều chỉnh ngưỡng bão hòa màu phù hợp với biên độ phiên giao dịch.

### Cột Bộ Lọc & Tổng Quan Bên Phải (Thu Gọn Được)
Mặc định, khu vực **Bộ lọc & Thông tin** được bố trí gọn thành cột thứ 2 bên phải cạnh Treemap toàn chiều cao (kéo dãn `260–440 px`, hoặc bấm **`→`** trên tiêu đề để thu gọn thành thanh dọc mảnh **`36 px`** khi muốn xem Full Heatmap):

| Thành Phần | Chức Năng | Gợi Ý Sử Dụng |
|---|---|---|
| **Sàn (`Exchange`)** | Chọn **`Tất cả sàn`** (`ALL`) hoặc lọc riêng từng sàn (`Binance`, `OKX`, `Bybit`...) | Khi xem `ALL`, góc mỗi ô lớn tự động hiện huy hiệu sàn (`BIN`, `OKX`, `BYB`) |
| **Thị trường (`Market`)** | **`Futures (Perp)`**, **`Spot`** hoặc **`Tất cả thị trường`** | Tự động khớp theo các loại thị trường mà từng sàn đang bật hỗ trợ |
| **`1H` / `4H` / `24H` / `7D`** | Chuyển nhanh khung đo hiệu suất (cũng bấm chuyển nhanh được trên thanh thu gọn `36 px`) | `24H` chạy trực tiếp từ ticker không tốn API nến; `1H`, `4H`, `7D` tính chuẩn từ mốc nến lịch sử |
| **Kích thước (`Size`)** | Chọn tiêu chí tính diện tích ô (`Quote Vol`, `Market Cap`, `Base Vol`) | Ở chế độ `Market Cap`, các đồng coin chưa có dữ liệu vốn hóa xác thực sẽ được lọc gọn kèm thông báo |
| **Màu sắc / Độ nhạy** | Đổi giữa **Biến động Giá %** và **Biến động Volume %**, chỉnh ngưỡng bão hòa màu | Tăng độ nhạy lên `±4%` hoặc `±2%` khi thị trường đi ngang biên độ hẹp |
| **Lọc / Vol / Định giá / Số lượng** | Lọc theo `Tất cả`, `Tăng mạnh nhất`, `Giảm mạnh nhất`, `Chỉ mã tăng`, `Chỉ mã giảm`, Volume tối thiểu, đồng định giá và giới hạn `25–250` ô | Kết hợp với ô **Tìm kiếm** ghim sẵn (<kbd>Ctrl</kbd> + <kbd>F</kbd> tự mở lại cột nếu đang thu gọn) |

:::info Trung Thực Tuyệt Đối Theo Khung Thời Gian
Khác với các công cụ lấy tạm số biến động 24h điền thay cho khung ngắn, PTView **không bao giờ thay thế hiệu suất `1H`, `4H` hay `7D` bằng số `24H`**. Nếu sàn chưa đủ dữ liệu nến lịch sử hoặc tạm giới hạn tốc độ (HTTP 429), các ô thiếu mốc sẽ hiển thị rõ `N/A` cùng dải thông báo minh bạch.
:::

---

## 3. Thẻ Tổng Quan Thị Trường, Chế Độ Thu Gọn & Tương Tác

### Thẻ Tổng Quan & Độ Rộng Thị Trường (Market Overview)
Nằm ngay đầu cột **Bộ lọc & Thông tin** bên phải, thẻ tổng hợp trực tiếp các số liệu theo thời gian thực:
- **Thang màu (`-X%` → `0%` → `+X%`)** tự động đổi tông màu theo giao diện `Dark`, `Midnight`, `CyberNavy` hay `Light` *(vẫn giữ bản thu gọn gọn nhẹ ở thanh trạng thái đáy khi thu gọn cột lọc)*.
- Đếm số mã **Tăng / Giảm / Đứng giá**, **Tỷ lệ A/D**, **TB %**, **Trung vị %** (median) và **Tổng Vol 24h**.
- Bấm **`→`** ở tiêu đề cột bất kỳ lúc nào để thu gọn về **thanh dọc mảnh `36 px`** (hiện nút mở rộng, nút đổi nhanh Timeframe, nút làm mới và biểu tượng cảnh báo khi cần) để quan sát toàn bộ Heatmap.

### Tương Tác Chuột & Bàn Phím

![Tooltip chi tiết khi di chuột và thanh mở nhanh biểu đồ khi chọn ô trên Market Heatmap](/img/screenshots/market-heatmap-detail.png)

![Ảnh Động Quy Trình Bản Đồ Nhiệt (Market Heatmap): Hover Tooltip, Thu Gọn Full Canvas & AI](/img/screenshots/market-heatmap-demo.gif)

- **Di chuột (Hover)**: Hiện hộp Tooltip nổi tự căn mép hiển thị Sàn, Cặp giao dịch, Loại thị trường, Giá gần nhất, Biến động khung, Biến động 24h, Biến động Volume, Cao/Thấp 24h, Base/Quote Volume, Vốn hóa (nếu có) và mốc thời gian cập nhật.
- **Click chuột trái**: Chọn ô coin và giữ nguyên trong tab Heatmap (viền highlight ô đang chọn, hiện nút mở nhanh **`Mở Biểu đồ`** ở thanh trạng thái phía dưới, đồng thời kích hoạt điều hướng bàn phím).
- **Double-Click (Nhấp đúp)**: Mở ngay biểu đồ của cặp coin đó trên đúng sàn và khung thời gian tương ứng.
- **`Ctrl` + Double-Click**: Mở đồng coin đó trong một **tab Biểu đồ mới**.
- **Chuột phải**: Hiện menu thao tác nhanh (**Mở Biểu đồ**, **Mở Tab Mới**, **Gắn sao Watchlist `★`**, **Thêm vào Watchlist ▶**, **Tạo Cảnh báo giá...**, **Sao chép Mã**).
- **Phím tắt ngay trong Heatmap**:
  - <kbd>←</kbd> <kbd>↑</kbd> <kbd>↓</kbd> <kbd>→</kbd>: Di chuyển chọn qua lại giữa các ô lân cận trên treemap.
  - <kbd>Enter</kbd> / <kbd>Ctrl</kbd> + <kbd>Enter</kbd>: Mở biểu đồ / mở tab mới cho ô đang chọn.
  - <kbd>Ctrl</kbd> + <kbd>F</kbd>: Nhảy nhanh vào ô tìm kiếm mã coin (<kbd>Enter</kbd> / <kbd>↓</kbd> nhảy xuống ô kết quả đầu tiên; <kbd>Esc</kbd> xóa từ khóa hoặc thoát ô tìm kiếm).
  - <kbd>Ctrl</kbd> + <kbd>C</kbd>: Sao chép mã coin đang chọn.
  - <kbd>Esc</kbd>: Bỏ chọn ô hiện tại.

:::note Cập Nhật Live Mượt Mà, Không Giật Bố Cục
PtView dùng chung luồng ticker WebSocket sẵn có của workstation (`Live WS` / `REST Cache`), gom lô cập nhật mỗi 300 ms và áp dụng ngưỡng chống giật vị trí ô để bản đồ không bị nhảy loạn xạ khi thị trường biến động từng giây.
:::

---

## 4. Phân Tích Heatmap Với AI Copilot & MCP

Nhờ **AI Copilot** (<kbd>Ctrl</kbd> + <kbd>J</kbd>) hoặc các MCP client ngoài (**VS Code Copilot**, **Cursor**, **Claude Desktop**, **Antigravity**) đọc trực tiếp số liệu từ động cơ Heatmap:

![Phân tích độ rộng thị trường trên Market Heatmap cùng AI Copilot và công cụ MCP](/img/screenshots/market-heatmap-ai.png)

### Bộ Lệnh 1 Chạm Trong AI Quick Ask
Mở **AI Copilot → Quick Ask** và chọn chip **`Bản đồ nhiệt` (`Heatmap`)**:
- **Đánh giá Tâm lý & Độ rộng Heatmap**: Tổng hợp số mã tăng/giảm, tỷ lệ A/D, so sánh trung bình với trung vị, biến động theo trọng số thanh khoản và nhóm dẫn dắt.
- **Altcoin có đang vượt trội BTC?**: So sánh biến động của BTC với mặt bằng Altcoin và chỉ ra các đồng tăng/giảm đi kèm khối lượng cao.
- **Mở Heatmap 4H & Tìm Mã Đột Biến**: Tự động mở/đồng bộ tab Heatmap Futures `4H` toàn sàn và tóm tắt top mã biến động mạnh nhất.

:::warning Chỉ Phục Vụ Nghiên Cứu — Miễn Trừ Rủi Ro AI & Giao Dịch
Số liệu Bản đồ nhiệt và phân tích của AI Copilot chỉ phục vụ mục đích quan sát thị trường và nghiên cứu kỹ thuật, không phải lời khuyên đầu tư tài chính và không tự động đặt lệnh. Xem chi tiết tại [Miễn Trừ Rủi Ro Giao Dịch & AI Copilot](../legal/risk-and-ai-disclaimer.md).
:::
