---
sidebar_position: 3
title: Chỉ Báo Kỹ Thuật & Phân Tích
---

# Chỉ Báo Kỹ Thuật & Phân Tích Biểu Đồ

PtView Workstation tích hợp sẵn **hơn 40 chỉ báo kỹ thuật phổ biến**, tính toán theo thời gian thực ngay trên từng tick nến mà vẫn giữ CPU nhẹ nhàng.

![Tìm Kiếm Chỉ Báo Nhanh và Navigator](/img/screenshots/indicators-browser.png)

---

## 1. Hai Cách Thêm Chỉ Báo Lên Biểu Đồ

1. **Tìm Chỉ Báo Nhanh (<kbd>Ctrl</kbd> + <kbd>I</kbd>)**: Nhấn <kbd>Ctrl</kbd> + <kbd>I</kbd> hoặc bấm nút **Indicators** trên thanh công cụ, gõ tên như `EMA`, `RSI`, `MACD`, `SuperTrend` rồi nhấn <kbd>Enter</kbd>.
2. **Bảng Navigator (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>N</kbd>)**: Duyệt danh sách theo nhóm (**Trend**, **Oscillators**, **Volatility**, **Volume**, **Bill Williams**, và **Plugin ngoài**), sau đó nhấp đúp để gắn lên biểu đồ.

:::tip Không Giới Hạn Chỉ Báo, Plugin SDK & Cảnh Báo
Bạn có thể gắn **không giới hạn số lượng chỉ báo** trên mỗi biểu đồ, nạp trực tiếp plugin C# `PTView.SDK` bên ngoài kèm Live Hot-Reload và tạo **Cảnh báo Chỉ báo Kỹ thuật** (`🔔`) chỉ với 1 chạm — hoàn toàn miễn phí.
:::

---

## 2. Quản Lý, Kéo-Thả Thứ Tự & Tùy Biến Màu Sắc

![Hộp Thoại Quản Lý Chỉ Báo (Indicator Manager)](/img/screenshots/indicator-manager.png)

Mở **Indicator Manager** ngay từ danh sách chỉ báo trên biểu đồ:
- **Kéo-Thả Sắp Xếp Thứ Tự**: Kéo thả để đổi thứ tự các khung chỉ báo phụ (ví dụ đưa RSI lên trên MACD).
- **Tạo Cảnh Báo 1 Chạm (`🔔`)**: Di chuột lên tên chỉ báo trên biểu đồ hoặc tiêu đề khung chỉ báo phụ (như RSI, MACD) và bấm nút **Chuông vàng (`🔔`)** để mở sẵn hộp thoại tạo cảnh báo với đầy đủ tham số hiện tại (xem **[Cảnh Báo Giá & Chỉ Báo](price-alerts.md)**).
- **Chỉnh Tham Số & Giao Diện**: Nhấp đúp trực tiếp lên đường chỉ báo (hoặc bấm biểu tượng bánh răng) để sửa chu kỳ, hệ số, nguồn giá (`Close`, `Open`, `High`, `Low`, `HL2`, `HLC3`), độ dày nét, kiểu nét, từng đường mức tham chiếu và độ mờ vùng tô mây/dải (Ichimoku Cloud, Bollinger Bands).
- **Đồng Bộ Màu Volume Theo Nến & Bảng Màu Đa Trạng Thái**: Mặc định cột **Volume** tự động khớp màu với bộ màu nến đang dùng (kể cả nến rỗng). Với các chỉ báo nhiều trạng thái (như SuperTrend, Awesome Oscillator, Gator, TRIX), bạn có thể bật/tắt **Sync colors with chart candles** hoặc chọn màu riêng cho từng trạng thái.
- **Chỉ Báo Lồng Ghép (Child Indicator)**: Có thể gắn thêm đường trung bình động (như EMA/SMA) tính trực tiếp trên giá trị của một chỉ báo khác (ví dụ EMA mượt hóa đường RSI).
- **Ẩn / Hiện Tạm Thời**: Bấm biểu tượng con mắt để ẩn tạm đường chỉ báo mà không mất cấu hình đã chỉnh.

---

## 3. Các Nhóm Chỉ Báo Tích Hợp Sẵn

| Nhóm | Các Chỉ Báo Tiêu Biểu |
|---|---|
| **Xu Hướng (Trend)** | SMA, EMA, DEMA, TEMA, Hull Moving Average (HMA), VWMA, SuperTrend, Parabolic SAR, Ichimoku Cloud, Alligator |
| **Dao Động (Oscillators)** | RSI, MACD, Stochastic, Stochastic RSI, CCI, Awesome Oscillator (AO), Accelerator Oscillator (AC), DeMarker, Momentum, Williams %R |
| **Biến Động (Volatility)** | Bollinger Bands, Bollinger BandWidth, Donchian Channels, Keltner Channels, ATR, Moving Average Envelopes |
| **Khối Lượng (Volume)** | On-Balance Volume (OBV), Volume Spike, Money Flow Index (MFI), Accumulation/Distribution, VWAP |
| **Bill Williams** | Fractals, Gator Oscillator, Market Facilitation Index |

---

## 4. Xem Mã Nguồn Chỉ Báo, Plugin Tự Viết & Tự Vẽ Lại Biểu Đồ (Live Hot-Reload)

Bạn muốn tham khảo công thức gốc của chỉ báo hoặc tự chỉnh sửa thuật toán bằng C#? Toàn bộ hơn 40 chỉ báo tích hợp sẵn (bao gồm **EMA**, **RSI**, **MACD**, **Ichimoku**, **SuperTrend**, **HMA**, **VWMA**, **Donchian Channels**, **Williams %R**...) đều hỗ trợ xem mã nguồn trực tiếp và nhân bản sang IDE chỉ với 1 chạm:

1. **Xem Mã Nguồn C# Ngay Trong App**: Nhấp chuột phải bất kỳ chỉ báo nào trong bảng **Navigator** — hoặc bấm biểu tượng **Code (`{}`)** ngay trên dòng chỉ báo trong **Indicator Manager** — để mở trình xem mã nguồn có đánh số dòng và tô màu cú pháp.
2. **Clone & Sửa Trong IDE**: Chuột phải chỉ báo tích hợp sẵn rồi chọn **Clone & Sửa trong IDE...** (hoặc bấm **Tạo Indicator (IDE)** trên tiêu đề Navigator / chân hộp thoại Indicator Manager). PTView tự sinh dự án `.NET 10` độc lập tại `Documents\PTView\IndicatorProjects\` — tự động đóng gói kèm toàn bộ chỉ báo con phụ thuộc vào thư mục `Dependencies/` đối với các chỉ báo tổ hợp (như `SuperTrend → ATR` hay `TRIX → TEMA → EMA`) để biên dịch chạy ngay không lỗi — và mở thẳng bằng **IDE Lập Trình C# Ưa Thích** của bạn (cấu hình riêng trong **Cài đặt → Chiến lược & Thực thi**; mặc định tự chọn **VS Code**, **Cursor**, **Windsurf**, **JetBrains Rider** hoặc **Visual Studio**).
3. **Cài Đặt & Quản Lý Plugin Ngoài**: Bấm nút **Cài Plugin** ngay trên Navigator hoặc Indicator Manager để nạp tệp `.dll` vào `%LocalAppData%\PTView\Plugins`. Các plugin đã cài tự động được nạp sẵn mỗi khi mở PTView và hiển thị nhãn **`CUSTOM`** gọn nhẹ — nhấp chuột phải để **Mở trong IDE**, **Build & Nạp lại**, **Tải lại** hoặc **Gỡ bỏ**.
4. **Biểu Đồ Tự Vẽ Lại Tức Thì (Live Chart Hot-Reload)**: Khi chỉ báo tùy biến của bạn đang gắn trên một hoặc nhiều biểu đồ, chỉ cần sửa công thức trong IDE rồi bấm <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>B</kbd> (`dotnet build`). PTView sẽ tự nạp bản DLL mới và **tính toán, vẽ lại biểu đồ trực tiếp ngay lập tức** mà vẫn giữ nguyên tham số, màu sắc và khung phụ bạn đang dùng.

:::tip Tự Viết Chỉ Báo Kỹ Thuật Với `PTView.SDK`
Xem hướng dẫn lập trình chi tiết tại [Phát Triển Chỉ Báo Kỹ Thuật](/sdk/indicator-development) và [Đóng Gói & Triển Khai Plugin](/sdk/plugin-packaging).
:::

:::tip Nhờ AI Copilot Gắn Chỉ Báo Nhanh
Khi mở **AI Copilot** (<kbd>Ctrl</kbd> + <kbd>J</kbd>), bạn có thể gõ: *"Thêm EMA 20 màu xanh dương, EMA 50 màu vàng và RSI 14 ở khung dưới"* — AI sẽ tự gắn và chỉnh màu đúng theo yêu cầu.
:::
