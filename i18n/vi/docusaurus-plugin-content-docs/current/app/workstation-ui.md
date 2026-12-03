---
sidebar_position: 1
title: Giao Diện Workstation & Điều Hướng Biểu Đồ
---

# Giao Diện Workstation & Điều Hướng Biểu Đồ

PtView Workstation được bố trí thành các khu vực trực quan quen thuộc với Trader chuyên nghiệp. Mọi bảng điều khiển đều có thể ẩn/hiện, kéo chỉnh kích thước và tự động lưu lại giữa các phiên làm việc.

![Tổng Quan Giao Diện PtView Workstation](/img/screenshots/workstation-main.png)

---

## 1. Thanh Menu Trên Cùng & Thanh Công Cụ Chính (Toolbar)

![Thanh Menu và Thanh Công Cụ Chính](/img/screenshots/menu-and-toolbar.png)

### Thanh Menu Trên Cùng
| Menu | Chức Năng Chính |
|---|---|
| **File (Tệp)** | Tab làm việc mới (<kbd>Ctrl</kbd> + <kbd>T</kbd>), **Bộ Lọc Coin (Screener)** (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>F</kbd>), **Bản Đồ Nhiệt (Heatmap)** (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>H</kbd>), **Strategy Lab** (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>B</kbd>), **Bot Console 24/7** (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>E</kbd>), Thêm khung biểu đồ (<kbd>Ctrl</kbd> + <kbd>N</kbd>, kèm Menu con 5 loại chia bố cục <kbd>Alt</kbd> + <kbd>1..5</kbd>), Đóng Tab (<kbd>Ctrl</kbd> + <kbd>W</kbd>), Đóng khung biểu đồ (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>W</kbd>), Lưu Workspace (<kbd>Ctrl</kbd> + <kbd>S</kbd>), Nạp Workspace (<kbd>Ctrl</kbd> + <kbd>O</kbd>), Thoát (<kbd>Alt</kbd> + <kbd>F4</kbd>) |
| **View (Xem)** | Bật/tắt **Danh sách Theo dõi (Watchlist)** (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>L</kbd>), **Market Watch** (<kbd>Ctrl</kbd> + <kbd>M</kbd>), **Navigator** (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>N</kbd>), **Data Window** (<kbd>Ctrl</kbd> + <kbd>D</kbd>), **AI Copilot** (<kbd>Ctrl</kbd> + <kbd>J</kbd>), **Breaking News** (<kbd>Ctrl</kbd> + <kbd>B</kbd>), **Cảnh báo giá (Price Alerts)**, **Chế độ tập trung (Zen Mode)** (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>Z</kbd>), Toàn màn hình (<kbd>F11</kbd>) |
| **Insert (Chèn)** | Tìm & gắn Chỉ báo nhanh (<kbd>Ctrl</kbd> + <kbd>I</kbd>), Công cụ vẽ |
| **Charts (Biểu đồ)** | Chọn khung thời gian, Loại biểu đồ (`Nến` / `Thanh` / `Đường`), **Box Zoom** (<kbd>Alt</kbd> + Kéo chuột), Hoàn tác Zoom (<kbd>Alt</kbd> + <kbd>Z</kbd>), Phóng to / Thu nhỏ / Đặt lại |
| **Tools (Công cụ)** | **AI Settings**, **Chụp ảnh màn hình** (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd>), **Cài đặt / Options** (<kbd>Ctrl</kbd> + <kbd>P</kbd>) |
| **Help (Trợ giúp)** | Bảng Phím Tắt (<kbd>F1</kbd>), **Tài liệu hướng dẫn (Documentation)**, **PTView.SDK**, Mở thư mục Log, Xuất gói chẩn đoán `.zip`, **Xem giấy phép**, **Chính sách quyền riêng tư**, **Kiểm tra cập nhật / Khởi động lại để cập nhật**, Thông tin |

### Thanh Công Cụ Chính (Từ Trái Sang Phải)
1. **Chọn Sàn & Chip Cảnh Báo**: Chuyển nhanh giữa các sàn giao dịch được kích hoạt trong Cài đặt (tự động đồng bộ với bảng **Market Watch** và biểu đồ đang mở). Khi có lưu ý khu vực hoặc trạng thái sàn, một chip cảnh báo gọn sẽ hiện ngay cạnh bộ chọn sàn; các thông báo vận hành toàn cục hiển thị dạng **Remote Care Toast** giữ nguyên cho tới khi bạn đóng mà không chiếm diện tích biểu đồ.
2. **Tìm Mã Nhanh (<kbd>Ctrl</kbd> + <kbd>K</kbd>)**: Hiển thị cặp coin hiện tại + nhãn `Spot`/`Perp`. Bấm vào để tìm mọi cặp giao dịch trên tất cả các sàn, bấm ngôi sao (`★`) để gắn/bỏ yêu thích trực tiếp mà không đóng popup, hoặc bật nút lọc `★` để xem riêng các mã yêu thích.
3. **Cụm Khung Thời Gian**: Các nút bấm nhanh (`1m`, `5m`, `15m`, `30m`, `1h`, `4h`, `1d`) kèm nút mũi tên `v` để ghim thêm khung giờ tùy chọn (`3m`, `2h`, `6h`, `12h`, `3d`, `1w`, v.v.).
4. **Kiểu Biểu Đồ**: Chuyển nhanh giữa **Nến Nhật (Candlestick)**, **Biểu Đồ Thanh (Bar)** và **Biểu Đồ Đường (Line)**.
5. **Nút Chỉ Báo (<kbd>Ctrl</kbd> + <kbd>I</kbd>)**: Mở nhanh hộp thoại tìm và gắn chỉ báo kỹ thuật.
6. **Nút Replay (<kbd>Alt</kbd> + <kbd>R</kbd>)**: Bật chế độ **Bar Replay (Tua lại lịch sử nến & Backtest)** — click vào bất kỳ cây nến nào (hoặc chuột phải lên nến chọn **Tua lại từ nến này**) để cắt ẩn phần tương lai, bấm tiến/lùi từng nến (`-1` / `+1`) hoặc phát tự động `0.5×`..`10×` trong khi mọi chỉ báo và Volume Profile (`VRVP`/`SVP`) đồng bộ chuẩn xác không lộ dữ liệu tương lai.
7. **Cụm Điều Khiển Zoom**: **Box Zoom** (<kbd>Alt</kbd> + Kéo chuột), **Phóng to** (<kbd>Ctrl</kbd> + <kbd>+</kbd>), **Thu nhỏ** (<kbd>Ctrl</kbd> + <kbd>-</kbd>), và **Đặt lại Auto-Fit** (<kbd>Ctrl</kbd> + <kbd>0</kbd>).
8. **Chia Bố Cục Đa Biểu Đồ**: Nút `+` (<kbd>Ctrl</kbd> + <kbd>N</kbd>) và chuyển đổi nhanh giữa **1 Biểu đồ** (<kbd>Alt</kbd> + <kbd>1</kbd>), **2 Chia dọc** (<kbd>Alt</kbd> + <kbd>2</kbd>), **2 Chia ngang** (<kbd>Alt</kbd> + <kbd>3</kbd>), **3 Biểu đồ** (<kbd>Alt</kbd> + <kbd>4</kbd>), và **Lưới 2×2** (<kbd>Alt</kbd> + <kbd>5</kbd>).
9. **Strategy Lab, Bot Console & Nhóm Công Cụ Phải**: Mở nhanh **Strategy Lab** (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>B</kbd>) và **Bot Console 24/7** (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>E</kbd>, tự hiển thị chấm trạng thái xanh khi có bot đang chạy), cùng **Chụp ảnh màn hình** (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd>) và **Cài đặt** (<kbd>Ctrl</kbd> + <kbd>P</kbd>). Khi chuyển sang tab **Bộ Lọc Coin (Screener)** hoặc **Bản Đồ Nhiệt (Heatmap)**, cụm nút chỉnh biểu đồ sẽ tự ẩn gọn để nhường chỗ cho nhãn phân hệ và nút quay về **Biểu đồ**.

---

## 2. Hai Thanh Điều Hướng Dọc: Bảng Trái & Cột Tiện Ích Phải Hợp Nhất

PtView bố trí hai thanh dọc mảnh hai bên mép cửa sổ với **các nút icon vuông 36×36 gọn gàng kèm tooltip khi rê chuột**, giúp đóng/mở bảng ở chiều cao 100% mà không bóp nghẹt biểu đồ:

- **Thanh Tab Dọc Trái (`Watchlist`, `Market`, `Navigator`)**: Bấm icon tương ứng để mở bảng chiếm trọn **100% chiều cao** bên trái; bấm lại chính nút đang sáng để thu gọn về mép trái.
- **Thanh Hoạt Động Dọc Phải**:
  - **Nửa trên (Unified Right Dock — 1 khung chung)**: Chuyển đổi nhanh giữa **AI Copilot** (<kbd>Ctrl</kbd> + <kbd>J</kbd>), **Cảnh báo giá (Price Alerts)** (kèm huy hiệu số lượng đang bật) và **Khung Đặt Lệnh Paper (Paper Order Panel)** (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>T</kbd>) trong cùng một cột *(AI Copilot vẫn hỗ trợ bật ra cửa sổ riêng khi cần)*.
  - **Nửa dưới**: Nút bật/tắt **Giao dịch Giả lập & Nhật ký — Paper Trading & Journal** (bảng đáy 6 tab con gồm Vị thế, Lệnh chờ, Lịch sử lệnh, Nhật ký MFE/MAE, Thống kê 3 chế độ & Lịch nhiệt PnL theo tháng, và Hướng dẫn tương tác), **Tin Tức Nóng — Breaking News** (<kbd>Ctrl</kbd> + <kbd>B</kbd>, đồng bộ số tin chưa đọc với thanh trạng thái) và **Zen Mode** (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>Z</kbd>) để thu gọn toàn bộ bảng xung quanh — nhấn lại để khôi phục nguyên trạng kèm đúng kích thước từng cột bạn đã kéo.
- **Nút Bật/Tắt Data Window (<kbd>Ctrl</kbd> + <kbd>D</kbd>) Ngay Trên Thanh Tab**: Đặt gọn cạnh nút Heatmap trên **Workspace Tab Strip**, **Data Window** gắn trực tiếp bên cạnh khung biểu đồ giúp bạn vừa xem OHLCV & thông số chỉ báo, vừa mở song song AI Copilot, Price Alerts hoặc Khung Đặt Lệnh Paper.

### Danh Sách Theo Dõi Cá Nhân — Personal Watchlist (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>L</kbd>)

![Bảng Personal Watchlist](/img/screenshots/personal-watchlist.png)

- **Theo Dõi Đa Sàn Độc Lập**: Theo dõi song song nhiều cặp **Spot**, **Perp**, **Inverse**, **Futures** từ **OKX, Binance, Bybit, BingX**, v.v. trong cùng một danh sách. Việc bạn đổi sàn giao dịch trên toolbar hay trên biểu đồ **không bao giờ** làm mất hay ghi đè danh sách cá nhân.
- **Quản Lý Nhiều Watchlist**: Bấm hộp chọn danh sách và menu **`⋮`** để **Tạo Watchlist mới**, **Đổi tên Watchlist**, **Đặt làm Watchlist mặc định**, **Di chuyển lên/xuống** hoặc **Xóa Watchlist**.
- **4 Cách Thêm Cặp Nhanh Chóng**:
  1. Bấm dấu **`+`** ngay trên thanh Watchlist để tìm và thêm cặp từ mọi sàn đang bật.
  2. Bấm ngôi sao **`★`** bên **Market Watch** (hoặc **Tìm Mã Nhanh** <kbd>Ctrl</kbd> + <kbd>K</kbd>) để đồng bộ nhanh vào **Watchlist mặc định**.
  3. **Chuột phải** lên một dòng bất kỳ ở **Market Watch → Thêm vào Watchlist ▶** để chọn đúng danh sách muốn lưu.
  4. **Chuột phải** trực tiếp lên vùng **Biểu đồ → Thêm vào Watchlist ▶** để thêm hoặc gỡ nhanh cặp tiền đang xem.
- **Kéo-Thả Sắp Xếp & Thứ Tự Tùy Chỉnh**: Kéo thả từng dòng để sắp xếp thứ tự ưu tiên theo ý thích. Nếu bạn bấm tiêu đề cột (**Symbol**, **Last**, **24h %**) để sắp xếp tạm thời, hãy chọn **Chuột phải → Khôi phục thứ tự tùy chỉnh** bất cứ lúc nào để quay lại thứ tự kéo-thả đã lưu.
- **Mở Biểu Đồ & Tạo Cảnh Báo Giá Ngay**: **Nhấp đúp** để mở cặp lên biểu đồ chính (hoặc giữ <kbd>Ctrl</kbd> + Nhấp đúp / **Chuột phải → Mở ở tab mới / khung mới**), hoặc **Chuột phải → Tạo Cảnh báo Giá...** với thông số sàn, loại thị trường và giá hiện tại được điền sẵn.

### Market Watch (<kbd>Ctrl</kbd> + <kbd>M</kbd>)

![Bảng Market Watch](/img/screenshots/marketwatch-navigator.png)

- **Đồng Bộ Sàn & Lọc Thị Trường**: Hiển thị toàn bộ cặp đang giao dịch của sàn được chọn trên thanh công cụ chính (tên sàn hiển thị ngay bên cạnh tiêu đề tab **Thị trường**). Lọc nhanh theo **Yêu thích (`★`)** hoặc loại thị trường (**ALL**, **SPOT**, **PERP**, **INVERSE**, **FUTURES**).
- **Gắn Sao Yêu Thích (`★`) & Thêm Vào Watchlist**: Bấm biểu tượng ngôi sao ở đầu mỗi dòng (hoặc **chuột phải → Đánh dấu Yêu thích**) để ghim mã lên đầu bảng và đồng bộ 2 chiều với **Watchlist mặc định** lẫn **Tìm Mã Nhanh (<kbd>Ctrl</kbd> + <kbd>K</kbd>)**; hoặc chọn **Chuột phải → Thêm vào Watchlist ▶** để lưu vào danh sách riêng.
- Bấm biểu tượng kính lúp để gõ lọc tên cặp tức thì mà không làm gián đoạn luồng giá trực tiếp.
- Hiển thị **Giá gần nhất**, **Thay đổi 24h %** (nhấp nháy xanh/đỏ theo tick), cùng các cột Cao/Thấp/Khối lượng 24h (chuột phải vào bảng hoặc tiêu đề cột để bật/tắt).
- **Nhấp đúp** vào một dòng để mở ngay trên biểu đồ đang chọn, hoặc **chuột phải → Mở ở tab mới / khung biểu đồ mới**.

### Navigator (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>N</kbd>)
- Liệt kê theo danh mục toàn bộ **hơn 40 chỉ báo tích hợp sẵn** và các plugin `PTView.SDK` đã cài (**Trend**, **Oscillators**, **Volatility**, **Volume**, **Bill Williams**).
- **Nhấp đúp** hoặc **chuột phải → Gắn vào biểu đồ** để thêm nhanh lên chart.

---

## 3. Khung Biểu Đồ, Phóng To (Zoom) & Data Window

![Khu Vực Biểu Đồ, Zoom và Data Window](/img/screenshots/chart-zoom.png)

### Thao Tác Phóng To / Thu Nhỏ & Kéo Trục Linh Hoạt
- **Cuộn Con Lăn Chuột**: Phóng to / thu nhỏ trục thời gian ngay tại vị trí con trỏ.
- **Kéo Trục Giá (Bên Phải)**: Kéo giãn hoặc nén biên độ giá theo chiều dọc; nhấp đúp vào trục giá (hoặc bấm nút `A`) để tự động căn khít (**Auto-Fit**).
- **Kéo Trục Thời Gian (Bên Dưới)**: Kéo giãn hoặc thu hẹp khoảng cách các cây nến.
- **Box Zoom (<kbd>Alt</kbd> + Kéo Chuột)**: Bật nút Box Zoom trên toolbar (hoặc giữ phím <kbd>Alt</kbd> và khoanh một vùng chữ nhật trên chart) để phóng to đúng vùng giá đang quan tâm. Nhấn <kbd>Alt</kbd> + <kbd>Z</kbd> để lùi lại 1 bước zoom hoặc <kbd>Ctrl</kbd> + <kbd>0</kbd> để đặt lại toàn bộ.
- **Cảm Ứng Đa Điểm (Multi-Touch)**: Chụm/tách hai ngón tay để phóng to/thu nhỏ trục thời gian, vuốt để cuộn biểu đồ hoặc kéo trục giá có quán tính mượt mà, và chạm đúp trên màn hình cảm ứng để đặt lại/căn khít.

### Cửa Sổ Dữ Liệu Số — Data Window (<kbd>Ctrl</kbd> + <kbd>D</kbd>)
- Hiển thị chính xác giá trị tại cây nến con trỏ đang trỏ vào: **Open**, **High**, **Low**, **Close**, **Volume**, kèm giá trị số trực tiếp của từng đường chỉ báo đang chạy trên chart.

### Chế Độ Tua Lại Nến — Bar Replay Backtesting (<kbd>Alt</kbd> + <kbd>R</kbd>)

![Ảnh Động Quy Trình Bar Replay & Backtest Từng Nến](/img/screenshots/bar-replay-demo.gif)

- **Cắt Lịch Sử Không Lộ Tương Lai**: Bấm nút **Replay** trên thanh công cụ chính (hoặc nhấn <kbd>Alt</kbd> + <kbd>R</kbd>), rê chuột lên cây nến bất kỳ để xem đường cắt màu xanh ngọc kèm vùng mờ tương lai rồi click để cắt — hoặc **chuột phải lên bất kỳ cây nến nào → Tua lại từ nến này** để bắt đầu ngay.
- **Thanh Nổi Kéo Thả & Thanh Trượt Thời Gian (Timeline Slider)**: Giữ chuột vào **tay nắm `::`** (hoặc vùng tiêu đề) trên thanh nổi **REPLAY** để kéo di chuyển tới bất kỳ vị trí nào trên biểu đồ (nhấp đúp tay nắm để đưa về vị trí mặc định), kéo hoặc click trực tiếp lên **thanh slide trượt** bên dưới để tua nhanh qua các cây nến lịch sử, và bấm pill tốc độ **`1× ▾`** để chỉnh mượt tốc độ từ `0.5×` đến `10×` bằng thanh trượt hoặc mốc nhanh.
- **Đồng Bộ Nến, Chỉ Báo & Volume Profile**: Trên thanh **REPLAY** nổi ở đáy biểu đồ, bạn có thể bấm lùi (`-1`), tiến (`+1`) từng nến hoặc chạy tự động với tốc độ `0.5×` đến `10×`. Mọi chỉ báo (`EMA`, `RSI`, `MACD`…) và lớp phủ Volume Profile (`VRVP` / `SVP`) đều cập nhật khớp từng nến, trong khi nến thời gian thực vẫn được lưu ngầm để tự khôi phục khi bạn bấm **Thoát**.
- **Luyện Backtest Mù Với AI**: Gõ `/replay` hoặc đính kèm `@replay` trong AI Copilot để AI đóng vai huấn luyện viên phân tích chuẩn tại đúng mốc cắt mà không tiết lộ diễn biến tương lai.

![Giao Diện Thanh Điều Khiển Bar Replay Trên Biểu Đồ](/img/screenshots/bar-replay.png)

:::tip Tua Lịch Sử Sâu & Chạy Song Song Nhiều Biểu Đồ
Bar Replay hỗ trợ cắt lùi sâu trên toàn bộ đệm lên đến **50.000 nến**, tốc độ phát linh hoạt từ **`0.5×` đến `10×`**, và chạy **nhiều biểu đồ Bar Replay song song** trên các tab hoặc khung chia khác nhau.
:::

### Tab Làm Việc (Multi-Tab), Đồng Bộ Trong Tab & Tự Động Lưu
- **Nhiều Tab Làm Việc (Workspace Tabs)**: Tách riêng không giới hạn không gian theo dõi (ví dụ: Tab `BTC Đa Khung`, Tab `Altcoins`).
  - Bấm dấu **`+`** bên phải thanh Tab (hoặc nhấn <kbd>Ctrl</kbd> + <kbd>T</kbd>, hoặc giữ **<kbd>Ctrl</kbd> + Nhấp đúp** một mã trong **Market Watch**) để mở Tab mới.
  - **Nhấp đúp** vào tiêu đề Tab để đổi tên trực tiếp (<kbd>Enter</kbd> để lưu, <kbd>Esc</kbd> để hủy), **nhấn chuột giữa** vào tab chưa ghim để đóng nhanh, **kéo-thả** (hoặc nhấn <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>PgUp</kbd>/<kbd>PgDn</kbd>) để sắp xếp thứ tự tab, hoặc **chuột phải** lên Tab (hay mở menu **Thao tác Tab**) để **Ghim / Bỏ ghim**, **Đổi tên Tab**, **Nhân bản Tab**, **Đóng các tab khác**, **Đóng tab bên trái/phải**, **Đóng tất cả** và **Mở lại tab vừa đóng** (<kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>T</kbd>). Các tab đã ghim luôn nằm gọn bên trái và được bảo vệ khỏi thao tác đóng nhầm hoặc đóng hàng loạt.
- **Đồng Bộ Mã & Con Trỏ 2 Chiều Trong Tab**: Khi Tab đang chia 2–4 biểu đồ, 2 nút icon vuông sẽ hiện ở góc phải thanh Tab (và trong menu chuột phải trên Tab):
  - **Đồng bộ mã (Sync Symbol — icon mắt xích):** Khi bật, đổi cặp coin ở 1 ô sẽ tự động đổi theo ở các ô còn lại trong cùng Tab nhưng **vẫn giữ nguyên khung thời gian và chỉ báo riêng từng ô** — rất tiện khi soi đa khung (`1D / 4H / 1H / 15m`). Mặc định tắt để bạn mở nhiều cặp coin khác nhau trong cùng 1 Tab.
  - **Đồng bộ con trỏ (Sync Crosshair — icon tâm ngắm):** Khi bật, rê chuột ở 1 ô sẽ đồng bộ **đường dọc thời gian** sang tất cả các ô trong Tab và đồng bộ cả **đường ngang giá** sang các ô đang xem cùng mã coin.
- **Tự Động Lưu & Khôi Phục**: Toàn bộ các tab, bố cục lưới, trạng thái đồng bộ, mã coin, khung giờ, chỉ báo và nét vẽ được tự động lưu khi đóng ứng dụng và khôi phục nguyên trạng ở lần mở sau.
- Hỗ trợ **4 giao diện** (**Dark**, **Midnight OLED**, **CyberNavy**, **Light**) tùy chọn trong **Settings → Appearance**.
