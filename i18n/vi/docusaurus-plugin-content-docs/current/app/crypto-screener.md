---
sidebar_position: 5.5
title: Bộ Lọc Coin (Crypto Screener)
---

# Bộ Lọc Coin (Crypto Screener)

Quét nhanh hàng trăm cặp tiền **Spot** và **USDT Perpetual** chỉ trong vài giây để tìm điểm phá vỡ (breakout), vùng quá bán, đột biến khối lượng và sự đồng thuận chỉ báo đa khung thời gian — ngay trong một tab chuyên biệt trên **PtView Workstation**.

:::tip Mở Không Giới Hạn Tab Screener Song Song
Bạn có thể mở **không giới hạn số tab Crypto Screener hoạt động độc lập song song** — ví dụ: 1 tab lọc Scalping 5m cạnh 1 tab lọc Swing 4H — hoàn toàn miễn phí mà không ảnh hưởng đến các tab Biểu đồ.
:::

![Giao diện Bộ Lọc Coin (Crypto Screener) với Filter Builder đa khung thời gian](/img/screenshots/crypto-screener.png)

---

## 1. Cách Mở Tab Crypto Screener

Bạn có thể mở tab Bộ Lọc Coin từ bất kỳ đâu trong PtView Workstation:

1. **Nút trên Thanh Tab** *(Nhanh nhất)*: Bấm **`🔍 Screener`** nằm ngay cạnh nút **`+`** (Tạo tab biểu đồ mới) ở góc phải thanh tab phía trên. Mỗi lần bấm sẽ mở thêm một tab Screener độc lập mới.
2. **Phím Tắt**: Nhấn <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>F</kbd> để chuyển nhanh tới tab Screener.
3. **Thanh Menu Trên**: Chọn **File → New Crypto Screener Tab** hoặc **View → Crypto Screener**.

Mỗi tab Screener hoạt động độc lập với sàn giao dịch, loại thị trường, bộ điều kiện lọc, preset đã lưu và chu kỳ tự động quét riêng — không làm ảnh hưởng đến các tab Biểu đồ, hình vẽ kỹ thuật hay chỉ báo bạn đang phân tích.

---

## 2. Giải Thích Các Nút Trên Thanh Công Cụ

| Thành Phần | Chức Năng | Gợi Ý Thiết Lập Ban Đầu |
|---|---|---|
| **Exchange** | Chọn sàn giao dịch muốn quét (Binance, Bybit, OKX...) | Chọn sàn có thanh khoản chính bạn hay theo dõi |
| **Market** | Chuyển giữa **`USDT Perp`** (Hợp đồng vĩnh cửu) và **`Spot`** | `USDT Perp` cho giao dịch ngắn hạn/động lượng |
| **TF** | Khung thời gian mặc định (`1m` đến `1w`) để tính chỉ báo | `1h` hoặc `4h` để hạn chế nhiễu |
| **Quote** | Lọc cặp theo đồng định giá (`USDT`, `USDC`, `BTC` hoặc `ALL`) | `USDT` |
| **Top** | Số cặp tối đa đi tiếp vào Giai đoạn 2 tính chỉ báo (`1–300`) | `100–150` (quét nhanh, tránh chạm giới hạn sàn) |
| **`▶ Scan` / `■ Stop`** | Chạy quét ngay lập tức hoặc hủy phiên quét đang chạy | Bấm `▶ Scan` sau khi chỉnh điều kiện |
| **Auto** | Chu kỳ tự động quét lại (`Off`, `15s`, `30s`, `1m`, `5m`) | `Off` hoặc `1m` khi theo dõi phiên sôi động |
| **`Presets ▾`** | Popup gọn gàng để **Load 1 chạm**, **Save** hoặc **Xóa** preset | Chọn 1 preset mẫu sẵn để bắt đầu ngay |
| **Nút `Bộ lọc (N)`** | Bật/tắt khu vực thiết lập điều kiện lọc ngang (kèm badge số lượng rule) | Thu gọn khi cần tập trung đọc bảng kết quả |
| **`🔍 Tìm mã...`** | Ô lọc tên coin tức thì ghim góc trên bên phải (<kbd>Ctrl</kbd> + <kbd>F</kbd>) | Lọc nhanh trực tiếp trên bảng không cần quét lại |

---

## 3. Cơ Chế Quét Thông Minh 2 Giai Đoạn

Để tốc độ quét luôn mượt mà ngay cả trên các sàn có hàng trăm cặp tiền, PTView áp dụng **luồng lọc tự động 2 giai đoạn**:

```mermaid
flowchart LR
    A["1. Chọn Sàn &amp; Loại Thị Trường<br/>(Spot hoặc USDT Perpetual)"] --> B["2. Giai Đoạn 1: Lọc Nhanh Thị Trường<br/>Giá, % 24h, Quote Volume &amp; Giới Hạn Top-N"]
    B --> C["3. Giai Đoạn 2: Tính Chỉ Báo Kỹ Thuật<br/>RSI, MACD, EMA, SMA, ATR, BB, Stoch, CCI"]
    C --> D["4. Bảng Kết Quả Trực Tiếp<br/>Đọc Số Liệu · Mở Chart · Watchlist · Cảnh Báo"]
```

![Ảnh Động Quy Trình Bộ Lọc Coin (Crypto Screener) Đa Khung Thời Gian](/img/screenshots/crypto-screener-demo.gif)

1. **Giai đoạn 1 (Lọc Nhanh Thị Trường)**: Chấm điểm giá, biên độ `% 24h` và giá trị giao dịch `Quote Volume 24h` trên toàn bộ cặp tiền chỉ trong vài mili-giây (không tốn request tải nến) và chọn ra nhóm thanh khoản tốt nhất theo ngưỡng **`Top`**.
2. **Giai đoạn 2 (Đánh Giá Chỉ Báo Kỹ Thuật)**: Tính toán điều kiện chỉ báo đơn khung hoặc đa khung thời gian bằng động cơ chỉ báo tích hợp kết hợp bộ nhớ đệm nến cục bộ và tự động điều tiết tốc độ gọi API theo quy định của từng sàn.

:::info Dữ Liệu Công Khai — An Toàn Tuyệt Đối Trên Máy
Giống như Biểu đồ PTView, Crypto Screener kết nối trực tiếp tới nguồn dữ liệu thị trường công khai từ máy tính Windows của bạn. Không bao giờ yêu cầu đăng nhập tài khoản sàn hay nhập API Key giao dịch.
:::

---

## 4. Tạo Bộ Lọc & Điều Kiện Đa Khung Thời Gian

Bấm nút **`Bộ lọc`** trên thanh công cụ trên cùng để mở ngăn kéo điều kiện lọc ngang (tự động thu gọn phần danh sách khi chưa có điều kiện nào và ôm vừa tối đa 3 điều kiện trước khi bật thanh cuộn dọc), kết hợp chỉ số thị trường và chỉ báo kỹ thuật:

1. **Chế độ khớp (`Match`)**: Chọn **`AND`** (thỏa mãn tất cả điều kiện đang bật) hoặc **`OR`** (chỉ cần thỏa ít nhất 1 điều kiện).
2. **`Closed candles only`**: Nên bật *(khuyến nghị)* để tính chỉ báo trên cây nến đã đóng gần nhất, tránh tín hiệu giả khi nến đang chạy; bỏ tích nếu muốn theo dõi tín hiệu ngay trong nến đang hình thành.
3. **Thêm điều kiện (`+ Add Condition`)**: Trên mỗi dòng điều kiện bạn có thể chỉnh:
   - **Ô tích (Checkbox)**: Bật/tắt tạm thời từng điều kiện mà không cần xóa.
   - **Vế trái (Left Operand)**: Chọn **Chỉ số thị trường** (`QuoteVolume24h`, `Change24hPercent`, `LastPrice`, `Volume24h`, `High24h`, `Low24h`) hoặc **Chỉ báo kỹ thuật** (`RSI`, `EMA`, `SMA`, `MACD`, `BANDS`, `ATR`, `Stochastic`, `CCI`) kèm **Period** & **Plot ID**.
   - **Khung thời gian riêng (Đa khung)**: Ghi đè khung giờ cho từng dòng (ví dụ: `RSI(14)` khung `1h` kết hợp `EMA(20) > EMA(50)` khung `4h`).
   - **Phép so sánh**: `GreaterThan` (`>`), `GreaterOrEqual` (`>=`), `LessThan` (`<`), `LessOrEqual` (`<=`), `Between`, `Outside`, `CrossingUp` (cắt lên), `CrossingDown` (cắt xuống), `Crossing`.
   - **Vế phải (Right Operand)**: So với giá trị cố định **`Value`** (vd `58`, `20000000`) hoặc so với một **Chỉ báo khác** (vd `EMA(50)`).

### 8 Chỉ Báo Kỹ Thuật Cốt Lõi

| Chỉ Báo | Định Dạng Period | Plot ID Thường Dùng | Ví Dụ Điều Kiện |
|---|---|---|---|
| **RSI** | `14` | `rsi` | `RSI(14) < 30` (Quá bán), `RSI(14) > 58` (Động lượng tăng) |
| **EMA** | `20`, `50`, `200` | `ema` | `EMA(20) CrossingUp EMA(50)` |
| **SMA** | `20`, `50`, `200` | `sma` | `Close > SMA(200)` |
| **MACD** | `12,26,9` | `macd`, `signal`, `histogram` | `MACD histogram > 0` |
| **Bollinger Bands (`BANDS`)** | `20,2` | `upper`, `middle`, `lower` | `Close > BANDS upper` |
| **ATR** | `14` | `atr` | `ATR(14) > ngưỡng` |
| **Stochastic** | `14,3,3` | `k`, `d` | `Stochastic k CrossingUp d` |
| **CCI** | `20` | `cci` | `CCI(20) > 100` |

---

## 5. Popup Presets: Load 1 Chạm, Lưu & Xóa Nhanh

Bấm nút **`Presets: <tên hiện tại> ▾`** trên thanh công cụ để mở hộp thả xuống quản lý bộ lọc:

- **Load 1 chạm**: Nhấn trực tiếp vào bất kỳ dòng preset nào (preset mẫu có nhãn **`BUILT-IN`** hoặc preset do bạn tự lưu) để nạp toàn bộ sàn, khung giờ và điều kiện ngay lập tức.
- **Xóa Preset tự lưu**: Bấm nút **`✕`** nhỏ ở bên phải dòng preset tự lưu (preset `BUILT-IN` được bảo vệ không xóa nhầm).
- **Lưu bộ lọc hiện tại**: Gõ tên vào ô **`Enter preset name...`** phía dưới popup rồi nhấn <kbd>Enter</kbd> hoặc bấm **`Save`**. Nếu trùng tên preset tự lưu trước đó, ứng dụng sẽ cập nhật đè gọn gàng.

---

## 6. Cách Đọc & Diễn Giải Bảng Kết Quả

Bấm lại nút **`Bộ lọc`** (hoặc mũi tên thu gọn của ngăn kéo) bất kỳ lúc nào để ẩn phần điều kiện, giữ duy nhất 1 hàng công cụ gọn nhẹ phía trên bảng kết quả trực tiếp:

![Bảng Kết Quả Crypto Screener Toàn Màn Hình](/img/screenshots/crypto-screener-results.png)

### Hướng Dẫn Đọc Từng Cột Dữ Liệu

| Cột | Ý Nghĩa & Cách Đọc Nhanh |
|---|---|
| **`★` (Sao Watchlist)** | Sao vàng **`★`** cho biết mã đang nằm trong một trong các Watchlist cá nhân của bạn. Bấm trực tiếp để thêm/bỏ nhanh khỏi Watchlist mặc định. |
| **Symbol + Nhãn** | Tên cặp giao dịch chuẩn hóa (vd `SOL/USDT`) kèm nhãn **`Perp`** hoặc **`Spot`**. |
| **Exchange & TF** | Sàn vừa quét và khung thời gian chính của lần lọc (`1h`, `4h`...). |
| **Last Price** | Giá gần nhất — **vẫn tự động cập nhật trực tiếp theo thời gian thực** sau khi phiên quét kết thúc. |
| **`24h %`** | Biến động giá 24 giờ, tô màu **xanh (`+`)** cho mã tăng và **đỏ (`-`)** cho mã giảm. Nhấn tiêu đề cột để sắp xếp top tăng/giảm mạnh nhất. |
| **`Quote Vol 24h`** | Tổng giá trị giao dịch 24h tính theo đồng định giá (vd `$18.45B`, `$3.42B`). Đây là cột quan trọng nhất để kiểm tra thanh khoản USDT thực tế, tránh các coin thanh khoản mỏng dễ giật râu. |
| **`24h Volume`** | Khối lượng khớp lệnh 24h tính theo số lượng đồng coin cơ sở (vd `17.77M` SOL). |
| **Indicator Values** | Giá trị đo được thực tế của từng chỉ báo bạn đặt lọc — ví dụ `RSI(14): 71.8 \| EMA(20) 4h: 186.2 \| EMA(50) 4h: 178.9` — giúp bạn kiểm chứng ngay *vì sao* mã này lọt vào danh sách trước khi mở biểu đồ. |

### Cách Đọc Thanh Trạng Thái Phía Dưới (Footer)

Ở thanh dưới cùng của tab Screener có 2 cụm thông tin quan trọng:
- **Bên trái (`Matched 10 / 150 scanned (Stage 1: 150 qualified)`)**:
  - **Stage 1 qualified**: Số lượng cặp vượt qua bộ lọc thị trường (vd `QuoteVolume24h > 20M USDT`) trước khi tải nến.
  - **Scanned**: Số cặp được đưa vào Giai đoạn 2 tải nến và tính chỉ báo (tối đa bằng ngưỡng **`Top`** bạn chọn).
  - **Matched**: Số mã cuối cùng thỏa mãn **toàn bộ** điều kiện thị trường + chỉ báo.
- **Bên phải (`Last Scan: HH:mm:ss (3.2s)`)**: Thời điểm hoàn tất lần quét gần nhất và tổng thời gian xử lý.

:::tip Xử Lý Khi Sàn Đang Quá Tải Giới Hạn API
Nếu sàn tạm thời giới hạn tần suất tải nến, thanh trạng thái sẽ báo kết quả một phần mà không làm treo ứng dụng. Bạn chỉ cần siết chặt thêm điều kiện **`QuoteVolume24h`** (vd `> 10,000,000`) hoặc giảm **`Top`** xuống `80–120` để chỉ quét các cặp thanh khoản tốt nhất.
:::

### Lọc Nhanh, Sắp Xếp & Thao Tác Từ Dòng Kết Quả

- **Lọc nhanh tên coin (`🔍 Tìm mã...`, <kbd>Ctrl</kbd> + <kbd>F</kbd>)**: Gõ trực tiếp mã coin (vd `SOL`, `BTC`, `SUI`) tại ô tìm kiếm ghim ở góc trên bên phải để lọc tức thì mà không cần quét lại sàn (<kbd>Esc</kbd> để xóa/thoát, <kbd>Enter</kbd> / <kbd>↓</kbd> chuyển xuống bảng).
- **Sắp xếp theo số thực**: Nhấn bất kỳ tiêu đề cột nào (`24h %`, `Quote Vol 24h`, `Last Price`, `Symbol`) để sắp xếp tăng/giảm.
- **Nhấp đúp (Double-Click) vào dòng**: Chuyển ngay tab Biểu đồ sang đúng cặp coin, sàn và khung thời gian đó.
- **`Ctrl` + Nhấp đúp**: Mở cặp coin đó sang một **tab Biểu đồ mới**.
- **Menu Chuột Phải**:
  - **Open in Active Chart** / **Open in New Chart Tab**
  - **Toggle Watchlist Star (`★`)** *(Watchlist mặc định)*
  - **Thêm vào Watchlist ▶** *(chọn trực tiếp bất kỳ Watchlist cá nhân nào trong danh sách của bạn)*
  - **Create Price Alert...** *(mở sẵn hộp thoại Tạo Cảnh Báo Giá điền sẵn mã & sàn)*
  - **Copy Symbol**

---

## 7. Quét Thị Trường Bằng Ngôn Ngữ Tự Nhiên Với AI Copilot, Quick Ask & MCP

Bạn có thể yêu cầu **AI Copilot** (<kbd>Ctrl</kbd> + <kbd>J</kbd>) hoặc các MCP client ngoài (**VS Code Copilot**, **Cursor**, **Claude Desktop**, **Antigravity**) lọc coin trực tiếp:

### Bộ Lệnh 1 Chạm Trong AI Quick Ask
Mở **AI Copilot → Quick Ask** và bấm chip danh mục **`Bộ lọc Coin` (`Screener`)** để dùng ngay 4 kịch bản mẫu:
- 🚀 **Quét Coin Breakout Động Lượng Mạnh** (`QuoteVolume24h > 10M`, `24h % > +3%`, `RSI(14) > 60` + so sánh top 5 mã dẫn đầu)
- 🧲 **Quét Coin Quá Bán RSI Hồi Kỹ Thuật** (`RSI(14) < 30` trên nhóm thanh khoản tốt + giải thích chi tiết top 3)
- ⚡ **Quét Xu Hướng EMA 20/50 & MACD** (kiểm tra điều kiện, chạy quét và đẩy kết quả thẳng lên tab Screener của bạn)
- 🎛️ **Chạy hoặc Quản lý Preset Bộ Lọc Coin** (liệt kê preset sẵn/tự lưu; luôn hỏi xác nhận trước khi lưu hoặc xóa)

### Ví Dụ Câu Lệnh Tự Do
- *"Tìm các cặp USDT Perpetual trên Binance có volume 24h trên 20 triệu USDT, RSI 1H dưới 35 và giá đóng cửa 4H trên EMA 200 — rồi mở kết quả lên tab Screener."*
- *"Giải thích vì sao SOL-USDT khớp bộ lọc hiện tại và so sánh top 5 kết quả đầu tiên."*

:::warning Chỉ Phục Vụ Nghiên Cứu — Miễn Trừ Rủi Ro AI & Giao Dịch
Kết quả lọc từ Crypto Screener và phân tích của AI Copilot chỉ phục vụ nghiên cứu kỹ thuật, không phải lời khuyên đầu tư tài chính và tuyệt đối không tự động đặt lệnh trên sàn. Xem đầy đủ tại [Miễn Trừ Rủi Ro Giao Dịch & AI Copilot](../legal/risk-and-ai-disclaimer.md).
:::
