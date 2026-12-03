---
sidebar_position: 7
title: Strategy Lab & Bot Console 24/7
---

# Phòng Thí Nghiệm Chiến Lược (Strategy Lab) & Bot Console 24/7

PTView tách biệt hoàn toàn **Nghiên cứu & Backtest** khỏi **Vận hành Đa Bot 24/7** thành hai cửa sổ đa màn hình độc lập để biểu đồ, vị thế, lệnh chờ, đường cong vốn và nhật ký không bao giờ chồng lấn lẫn nhau:

- **Strategy Lab (`QUANT LAB`)**: Backtest sát thực tế thị trường, Visual Playback 60fps, Data Window cạnh phải, đồ thị 2 đường Số dư/Tài sản + Buy & Hold, Tối ưu Grid + Walk-Forward, Monte Carlo, Danh mục đa coin, Quản lý Plugin C#, Tab Hướng dẫn tương tác và Trợ lý AI Copilot.
- **Bot Console (`LIVE EXECUTION`)**: Vận hành đồng thời nhiều Bot 24/7 (`Paper`, `Signal Webhook`, `Exchange Testnet`, `Exchange Mainnet`) với ví vốn cô lập `Allocation USD`, biểu đồ Live + chỉ báo chiến lược riêng, đường cong Balance/Equity thời gian thực, nút gạt phạm vi `[Bot đang chọn | Tất cả Bot]`, đóng khẩn từng vị thế, Cổng Reality Drift Gate, Chặn trùng cặp API (`Symbol Collision Guard`), Nhật ký Bot, Kiểm toán bảo mật, Sức khỏe Worker và nút đỏ **PANIC STOP ALL** cố định.

:::info Phi Lưu Ký, Đầy Đủ Tính Năng & Mặc Định An Toàn
- **Trọn Bộ Quant Lab & Đa Bot 24/7 Miễn Phí 100%**: Mọi bản cài đặt đều đi kèm đầy đủ backtest đơn mã & **Portfolio Backtest đa mã** (**đến 50.000 nến**), **Visual Playback 60fps**, **Tối ưu Grid & Walk-Forward**, **Monte Carlo**, nạp **plugin chiến lược C# `PTView.SDK` ngoài** và **vận hành Đa Bot 24/7** (Paper, Signal Webhook & API Sàn BYOK tùy chọn theo chính sách khu vực).
- **Cầu nối Signal Webhook** và tùy chọn **Thực thi API Sàn BYOK Cục bộ** (`Testnet/Demo` hoặc `Mainnet`) **mặc định TẮT hoàn toàn** và chỉ hoạt động khi bạn chủ động bật xác nhận rủi ro trong **Cài đặt → Chiến lược & Thực thi** đồng thời nằm trong danh mục khu vực/sàn/loại thị trường được hỗ trợ.
:::

![Tổng quan Strategy Lab: Biểu đồ 60fps, Thanh vẽ cách ly, Đường cong vốn, Ngăn Backtest 5 Tab và AI Copilot](/img/screenshots/strategy-lab-overview.png)

---

## 1. Cách Mở Strategy Lab & Bot Console Độc Lập

Bạn có thể mở song song cả hai cửa sổ trên hai màn hình khác nhau mà không làm nặng biểu đồ chính:

1. **Strategy Lab**: Nhấn nút **Strategy Lab** ở góc phải **Thanh công cụ chính (Main Toolbar)**, hoặc vào menu **Tệp (File) / Công cụ (Tools) → Phòng Thí Nghiệm Chiến Lược (Strategy Lab)...** (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>B</kbd>).
2. **Bot Console**: Nhấn nút **Bot Console** ở góc phải **Thanh công cụ chính** (có hiển thị huy hiệu xanh đếm số Bot đang chạy), nhấn vào thẻ **Bot đang chạy** trên **Thanh trạng thái (Status Bar)**, vào menu **Tệp (File) / Công cụ (Tools) → Bot Console (Vận hành Bot 24/7)...** (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>E</kbd>), hoặc nhấn trực tiếp nút **Triển khai Bot...** / **Bot Console (N)** ngay bên trong Strategy Lab.
3. **Worker Terminal Console (CLI)**: Vào **Tệp (File) / Công cụ (Tools) → Worker Terminal Console (CLI)...** để khởi chạy và giám sát Bot 24/7 trực tiếp trên dòng lệnh terminal — xem chi tiết tại [Worker Terminal Console & CLI](/app/worker-terminal-console).
4. **Khay hệ thống Windows (System Tray)**: Khi bật **Chạy ngầm 24/7** và đang có Bot hoạt động, bấm **`[X]`** sẽ thu gọn PTView xuống Khay hệ thống Windows. Nhấp đúp biểu tượng Khay hệ thống để mở thẳng **Bot Console**, hoặc nhấp chuột phải để dùng **PANIC STOP ALL** hay **Stop Worker & Exit PTView** (hoặc chọn **Tệp (File) → Thoát (Exit)** để tắt hẳn ứng dụng).

```mermaid
flowchart LR
    subgraph LAB ["Strategy Lab (Ctrl+Shift+B)"]
        A["1. Backtest Theo Khung Ngày"] --> B["2. Visual Playback 60fps"]
        B --> C["3. Tối Ưu & Monte Carlo"]
        C --> D["4. Danh Mục Đa Coin"]
    end
    D -->|"Triển khai Bot..."| E["5. Bot Console (Ctrl+Shift+E)<br/>Biểu Đồ Live Đa Bot, Đường Vốn & Chạy 24/7"]
```

---

## Phần I — Strategy Lab (`QUANT LAB`)

## 2. Backtest Theo Khung Ngày, Đường Vốn 2 Đường & Tham Số Động

Strategy Lab sở hữu thanh công cụ 1 dòng gọn gàng phía trên và **Trình Kiểm Tra Tham Số Động** ở cột bên trái:

1. **Chọn Sàn, Loại thị trường & Mã cặp tiền chuẩn**: Chọn bất kỳ sàn và loại thị trường nào (`PERP`, `SPOT`, `INVERSE`, `FUTURES`), sau đó bấm trực tiếp vào **nút Chọn Mã (Symbol Picker)** để tìm kiếm cặp tiền đã xác thực — hệ thống tự động định dạng đúng chuẩn sàn (ví dụ `BTCUSDT` cho Binance hoặc `BTC-USDT-SWAP` cho OKX).
2. **Chọn Khung ngày hoặc Số nến**: Chọn nhanh `7D`, `1M`, `3M`, `6M`, `1Y`, `YTD`, `Custom` (bộ chọn lịch `Từ ngày → Đến ngày`), hoặc số nến cố định (`Bars`). Hệ thống tự động tải phân trang lịch sử và nạp thêm **200 nến làm ấm (warmup)** trước ngày bắt đầu để các chỉ báo EMA, RSI, ATR ổn định ngay từ nến đầu tiên.
3. **Bật Mô Phỏng Khớp Lệnh Thực Tế**: Giữ bật cả 2 nút **Bar Magnifier (4-Tick)** và **Next-Bar Open Fill** để mô phỏng sát thứ tự chạm Cắt lỗ / Chốt lời trong lòng nến và loại bỏ sai số khớp giá đóng cửa ảo.
4. **Tinh Chỉnh Tham Số & Chia Sẻ Preset JSON**: Mỗi thẻ tham số hiển thị đầy đủ Raw Key, mô tả, nhãn kiểu dữ liệu (`INT`, `DBL`, `BOOL`, `TF`, `ENUM`), nhãn `OPT` (tham gia quét Grid), thang `Min / Step / Def / Max` và nút **Khôi phục (Reset)** riêng từng trường. Khu vực **Presets** hỗ trợ Lưu, Nạp, Xuất file `.json` và Nhập `.json` để sao lưu hoặc chia sẻ cấu hình.
5. **Đồ Thị 2 Đường Số Dư (Balance) & Tài Sản (Equity) + Buy & Hold**: Ngay dưới biểu đồ nến, so sánh đường Tài sản thực (**Equity**) với Số dư đã chốt (**Balance**) và đường tham chiếu **Buy & Hold** (có trục Tiền Y, trục Thời gian X và đường vốn gốc nét đứt). Rê chuột dọc đồ thị để xem tức thì mốc thời gian, Balance, Equity, PnL và Drawdown qua con trỏ crosshair.
6. **Chạy, Dừng Giữ Kết Quả & Dọn Sạch Phiên (Clean All)**:
   - Nhấn **Backtest** (hoặc bật **Auto-Run** để tự động tính lại ngay khi kéo thanh trượt).
   - Nhấn nút **Stop** màu đỏ bất kỳ lúc nào khi đang tải lịch sử dài hoặc đang mô phỏng — toàn bộ nến, lệnh, chỉ số và đường cong vốn tính đến đúng cây nến dừng đều được giữ nguyên và mọi vị thế mở được đóng sạch gọn gàng.
   - Nhấn nút **Chổi (Clean All)** để dọn sạch biểu đồ, đường cong vốn, bảng lệnh, KPI, Tối ưu hóa và Monte Carlo chỉ với 1 bấm mà vẫn giữ nguyên bộ tham số đang chỉnh và hoàn toàn không ảnh hưởng các Bot đang chạy ở **Bot Console**.

Tại **Ngăn giao dịch Backtest 5 Tab phía dưới (Bottom Dock)**, bạn theo dõi trọn vẹn **Vị thế**, **Lệnh chờ**, **Lịch sử lệnh**, **Lệnh mô phỏng & MFE/MAE** và **Nhật ký chiến lược** kèm thanh tóm tắt Equity / Số dư / Lãi lỗ chưa chốt và nút gạt đơn vị khối lượng 1-chạm **`[Asset | Quote | Cont]`** — tách biệt 100% với các Bot đang chạy thực tế:
- **Đồng Bộ Đơn Vị Khối Lượng Toàn Hệ Thống**: Chuyển nhanh giữa **Coin/Asset** (mặc định, ví dụ `0.025 BTC`), **Giá trị Quote** (`1,625.00 USDT`) và **Hợp đồng** (`2.5 cont`) để toàn bộ bảng lệnh, nhãn trên biểu đồ, khung Position `R:R`, nhật ký Backtest, nhật ký Bot Live và cảnh báo Telegram đồng bộ tức thì (không cần khởi động lại Bot). Rê chuột lên bất kỳ ô **Qty** nào để xem bảng quy đổi cả 3 đơn vị.
- **Trình Xem Nhật Ký Hiệu Năng Cao**: Đọc mượt hàng chục nghìn dòng log với bộ lọc cấp độ/nhóm sự kiện, tìm kiếm thường & Regex (<kbd>Ctrl</kbd> + <kbd>F</kbd>, <kbd>F3</kbd> / <kbd>Shift</kbd> + <kbd>F3</kbd>) hỗ trợ **Tô sáng tại chỗ** hoặc **Chỉ hiện dòng khớp**, xuống dòng thông minh Word-Wrap (<kbd>Alt</kbd> + <kbd>Z</kbd>), bôi đen sao chép nhiều dòng (<kbd>Ctrl</kbd> + <kbd>C</kbd>), thanh bản đồ lỗi Minimap, ngăn xem Chi tiết/StackTrace và **bấm trực tiếp `#BarIndex` để nhảy biểu đồ tới đúng cây nến**.
- **Thư Mục Chiến Lược Thống Nhất & Mở Bằng Trình Soạn Thảo Ngoài**: Mỗi phiên làm việc được lưu gọn theo cấu trúc thư mục (`session.json`, `.jsonl` và `.log` căn cột dễ đọc) trong **Thư mục dữ liệu chiến lược** (`%LocalAppData%\PTView\strategies\`, tùy chỉnh được tại **Cài đặt → Chiến lược & Thực thi**). Bấm **Mở bằng Editor** (mặc định **Notepad** của Windows, hoặc chọn **VS Code**, **Notepad++**, **Cursor**, **Rider** hay bất kỳ tệp `.exe` tùy chọn nào trong Cài đặt) hoặc **Mở thư mục phiên** để xem log ngoài PTView.

---

## 3. Chế Độ Visual Backtest Playback (60fps)

Quan sát chiến lược vào/ra lệnh từng cây nến để kiểm chứng độ chuẩn xác của điểm vào, điểm cắt lỗ và quản trị vị thế:

![Chế độ Visual Backtest Playback 60fps với Thanh Playback, Đường Entry/SL/TP và Vị thế đang mở](/img/screenshots/strategy-lab-visual-playback.png)

1. **Hai Cách Bắt Đầu**: Bật nút **Visual Mode** trên thanh công cụ trước khi nhấn **Backtest**, hoặc chạy nhanh trước rồi nhấn nút **Replay** bên cạnh bất cứ lúc nào để phát lại toàn bộ phiên vừa chạy.
2. **Điều Khiển Thanh Playback**: Thanh Playback gọn gàng phía trên biểu đồ hỗ trợ **Phát / Tạm dừng**, tiến/lùi **+1 / -1 nến**, 7 mức tốc độ (**`0.5x` đến `50x`**) và thanh trượt tua nhanh tới bất kỳ thời điểm nào.
3. **Nhảy Thẳng Giữa Các Lệnh & Tự Tạm Dừng**: Bấm **Lệnh Trước / Lệnh Sau** để bỏ qua đoạn thị trường đi ngang, hoặc bật nút **Chuông (Auto-Pause on Trade)** để tự động tạm dừng ngay tại mỗi lần vào lệnh và chốt lời/cắt lỗ.
4. **Đồng Bộ Toàn Màn Hình 60fps**: Nến, chỉ báo, các đường ngang **Entry / SL / TP**, điểm mở lệnh tự động nối thành **đường nét đứt Xanh/Đỏ Entry → Exit** ngay khi lệnh đóng, đường cong Equity/Balance tăng tiến cùng các tab Vị thế, Lệnh chờ và Khớp lệnh đều cập nhật đồng bộ mượt mà.

---

## 4. Thanh Công Cụ Vẽ Cách Ly, Data Window & Bàn Giao 1-Chạm Sang Bot Console

Biểu đồ nến gốc trong Strategy Lab cung cấp đầy đủ bộ công cụ phân tích kỹ thuật nhưng được cách ly hoàn toàn khỏi cửa sổ chính lẫn các Bot đang chạy thực tế:

- **Thanh Công Cụ Vẽ Cách Ly**: Nhấn icon **Cây bút** trên thanh công cụ để bật/tắt dải công cụ vẽ bên trái biểu đồ (**Trendline**, **Fibonacci**, **Hình chữ nhật / Hình học**, **Công cụ Long/Short Position**, **Volume Profile**, **Thước đo**, **Chú thích chữ**, **Nam châm Magnet**, **Khóa**, **Ẩn** và **Xóa**). Toàn bộ hình vẽ trong Strategy Lab được lưu riêng trong RAM và không bao giờ ghi đè hay xóa hình vẽ ở cửa sổ biểu đồ chính.
- **Data Window Cạnh Phải (<kbd>Ctrl</kbd> + <kbd>D</kbd>)**: Nhấn <kbd>Ctrl</kbd> + <kbd>D</kbd> (hoặc chuột phải trên biểu đồ) để mở bảng Data Window bên cạnh phải — hiển thị **Nến OHLCV** ở trên cùng, tiếp theo là các chỉ báo **Overlay** và **Sub-pane** theo đúng thứ tự xuất hiện trên biểu đồ.
- **Menu Chuột Phải Đầy Đủ & Đường Nối Lịch Sử Giao Dịch**: Nhấp chuột phải lên biểu đồ để bật/tắt **Volume**, **Visible Range Volume Profile (VRVP)**, **Session Volume Profile**, **Đường giá hiện tại**, **Lịch sử giao dịch** (bật/tắt điểm khớp và đổi chế độ đường nối Entry→Exit giữa **Luôn hiện**, **Khi di chuột / Chọn** hoặc **Tắt**), **Data Window**, đổi nhanh khung thời gian, tải lại dữ liệu hoặc mở **Visual Replay**. Rê chuột lên bất kỳ đường nối lệnh nào để xem nhanh thẻ PnL / R-Multiple / lý do đóng. **Click 1 lần** vào bất kỳ dòng nào trong **Vị thế**, **Lệnh chờ**, **Lịch sử lệnh** hoặc **Lệnh mô phỏng** để tô sáng trên biểu đồ, hoặc **nhấp đúp dòng** / bấm nút **Focus** (biểu tượng tâm ngắm) để tự chuyển về tab **Biểu đồ**, tự căn khung nhìn ôm trọn `Entry → Exit` (hoặc tự tua **Visual Playback** tới đúng cây nến đó) kèm vòng tiêu điểm tại đúng giá khớp (nhấn <kbd>Alt</kbd> + <kbd>Z</kbd> để hoàn tác zoom).
- **Bàn Giao 1-Chạm `Triển khai Bot...`**: Khi đã ưng ý với kết quả Backtest, nhấn nút **Triển khai Bot...** trên thanh công cụ (hoặc nút **Bot Console (N)** trên thanh tiêu đề cửa sổ) để đẩy nguyên chiến lược, sàn, cặp tiền, khung giờ và bộ tham số sang cửa sổ **Bot Console** tách biệt.

---

## 5. Bộ Chỉ Số Định Lượng, Tối Ưu Hóa, Monte Carlo & Danh Mục Đa Coin

### Bộ Chỉ Số Định Lượng Backtest (Tab 2)
Đánh giá hơn 20 chỉ số rủi ro chuyên sâu cho bản Backtest gốc:
- **Sinh Lời Hiệu Chỉnh Rủi Ro**: `Sharpe Ratio`, `Sortino Ratio`, `Calmar Ratio`, `Recovery Factor` và `Ulcer Index`.
- **Lợi Thế Thống Kê & Đi Vốn**: Chỉ số `SQN` (Van Tharp), `Expectancy (R)`, khuyến nghị `Half-Kelly %` và `Exposure %`.
- **Rủi Ro Đuôi & Biên Độ Dao Động**: `VaR 95%`, `CVaR 95%`, xác suất cháy tài khoản `Risk of Ruin %` và `MFE / MAE` trung bình.
- **Lưu Mốc Gốc Cho Live Drift Gate**: Mọi phiên Backtest hoàn tất đều tự động lưu mốc chỉ số gắn mã `StrategySnapshotHash` để cửa sổ **Bot Console** đối chiếu **Độ lệch Thực tế (Reality Drift)** với các Bot đang chạy (bạn có thể bấm thẻ chuyển tiếp ngay tại Tab 2 để mở thẳng **Bot Console**).

### Tối Ưu Grid Song Song, Walk-Forward & Monte Carlo (Tab 3)

![Tối ưu Grid song song, Walk-Forward và Biểu đồ quạt Monte Carlo trong Strategy Lab](/img/screenshots/strategy-lab-optimize.png)

1. Chọn mục tiêu tối ưu (`SharpeRatio`, `CalmarRatio`, `SystemQualityNumber`, `ProfitFactor`, hoặc `NetProfitUsd`) và bấm **Chạy Grid + Walk-Forward** để quét song song các tham số đánh dấu `OPT`.
2. Theo dõi chỉ số **Walk-Forward Efficiency (`WFE %`)** — mức trên `50%` cho thấy chiến lược giữ phong độ ổn định trên vùng dữ liệu chưa từng thấy. Bấm nút **Dấu tích** ở bất kỳ dòng kết quả nào để nạp ngay bộ tham số đó.
3. Bấm **Chạy Monte Carlo** để xáo trộn hàng trăm kịch bản chuỗi lệnh theo Seed cố định, quan sát dải vốn **`P5 / P50 / P95`** cùng **Xác suất Vượt Quỹ Prop-Firm (%)**.

### Kiểm Thử Danh Mục Đa Đồng Coin (Tab 4)
Kiểm chứng xem chiến lược có hoạt động ổn định trên toàn thị trường hay không:
- Dùng **Bộ Chọn Chip Đa Mã (Multi-Symbol Chip Picker)** để tìm và chọn tối đa **20 cặp tiền** chuẩn theo sàn, hoặc bấm nạp nhanh **Top Majors** / từ **Watchlist** hiện tại.
- Nhấn **Chạy Danh Mục** để xem đường cong vốn tổng hợp, Sharpe tổng và bảng đóng góp lãi/lỗ từng đồng coin.

---

## 6. Chiến Lược Mẫu Học Tập, Xem Mã Nguồn C# & Quản Lý Plugin Ngoài (SDK v3)

Cả 5 chiến lược tích hợp sẵn đều gắn nhãn **`MẪU HỌC TẬP / THAM KHẢO`** (`STUDY / REFERENCE`) vì chúng được thiết kế làm ví dụ học tập SDK và kiểm thử, không phải bot thương mại tối ưu sẵn cho tiền thật:

- **Xem Mã Nguồn C# Trực Tiếp Trong Ứng Dụng**: Chọn bất kỳ chiến lược mẫu nào ở cột trái (hoặc chọn Chiến lược / Chỉ báo trong **Tab 5 — Plugin → Component Catalog**) rồi bấm **Xem Code** để đọc toàn bộ mã nguồn C# có tô màu cú pháp, sao chép nhanh hoặc lưu tệp `.cs`.
- **1 Chạm `Clone & Sửa trong IDE`**: Bấm **Clone & Sửa trong IDE** để nhân bản chiến lược mẫu thành project `.NET 10` độc lập tại `Documents\PTView\StrategyProjects\` (đã kèm sẵn `PTView.SDK.dll`, `plugin.json`, `.vscode/tasks.json` và cơ chế tự động copy DLL vào `%LocalAppData%\PTView\Plugins` sau khi build) rồi tự động mở thẳng bằng **VS Code**, **Cursor**, **Windsurf**, **JetBrains Rider** hoặc **Visual Studio**.
- **Biên Dịch & Tự Động Hot-Reload**: Nhấn <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>B</kbd> (hoặc chạy `dotnet build`) trong IDE — hoặc bấm nút **Build & Nạp lại** ngay trong Strategy Lab — PTView sẽ tự động nạp lại chiến lược mới mà không cần khởi động lại ứng dụng.
- **Chốt Chặn An Toàn Trên Bot Console**: Chiến lược mẫu chạy thoải mái trong Strategy Lab và kênh **Paper / Testnet**, nhưng khi triển khai sang **Mainnet** hoặc **Signal Webhook**, Bot Console hiển thị khung cảnh báo nổi bật và yêu cầu bạn tick xác nhận rủi ro trước khi khởi chạy.

![Trình Quản Lý Plugin Chiến Lược Ngoài và Trình Kiểm Tra JSON Parameter Schema](/img/screenshots/strategy-lab-plugins.png)

1. Mở **Tab 5 — Plugin** (hoặc bấm nút **Nạp .DLL** ngay cạnh ô chọn chiến lược ở cột trái).
2. Bấm **Nạp .DLL** hoặc **Nạp Thư mục** (`plugin.json` + `.dll`). Hệ thống tự sao chép gói vào `%LocalAppData%\PTView\Plugins` để tự động nạp sẵn ở mọi lần mở ứng dụng sau.
3. Quản lý trực tiếp từng dòng plugin: **Mở trong IDE**, **Build & Nạp lại**, **Bật / Tắt**, **Tải lại nóng (Hot-Reload)**, **Mở thư mục Plugins** trong Explorer hoặc **Gỡ bỏ** an toàn.
4. Bấm nút **Xuất Mẫu SDK v3** (icon Khối lập phương) để tạo dự án C# `StrategyBase` mới kèm tự động triển khai và mở thẳng trong IDE.
5. Kiểm tra toàn bộ Chiến lược, Chỉ báo, Bộ định dạng Webhook và các **`SDK MODULE`** tái sử dụng (*Quản lý khối lượng*, *Khung SL / TP*, *Lọc trạng thái*) ở bảng Component Catalog bên dưới — kèm cấu trúc **JSON Parameter Schema**, nút **Xem Code / Clone sang IDE** và nút **Chép C#** 1 chạm cho các SDK module.

:::tip Tự Viết Plugin Chiến Lược C#
Xem hướng dẫn lập trình chi tiết từng bước tại [Phát Triển Chiến Lược SDK v3](/sdk/strategy-development).
:::

---

## 7. Tab Hướng Dẫn Tương Tác (Tab 6) & Trợ Lý AI Copilot

### Tab Hướng Dẫn Tương Tác Đa Ngôn Ngữ & Smart Linkers (Tab 6)
Cần tra cứu nhanh ngay khi đang nghiên cứu? Mở **Tab 6 — Hướng dẫn** ngay bên trong Strategy Lab:

![Tab Hướng Dẫn Tương Tác Đa Ngôn Ngữ tích hợp nút Smart Action Linkers trong Strategy Lab](/img/screenshots/strategy-lab-guide.png)

- **Chuyển Ngôn Ngữ Tức Thì (`VI ↔ EN`)**: Tự động cập nhật nội dung hướng dẫn theo ngôn ngữ PTView đang chọn mà không cần khởi động lại cửa sổ.
- **Tìm Kiếm Nhanh**: Lọc trực tiếp qua 8 chủ đề thực chiến, các bước hướng dẫn đánh số rõ ràng và hộp Mẹo chuyên sâu.
- **Nút Thao Tác Thông Minh (Smart Action Linkers)**: Mỗi chủ đề đi kèm các nút bấm 1-chạm giúp chuyển thẳng tới đúng Tab/Dock, chạy Backtest, bật Visual Playback, triển khai sang **Bot Console**, mở **AI Copilot**, nạp `.DLL`, xuất mẫu SDK v3 hoặc mở đúng trang tài liệu trực tuyến theo ngôn ngữ hiện tại.

### Trợ Lý AI Strategy Copilot Tích Hợp Sẵn
Bấm nút **AI** trên thanh công cụ phía trên của Strategy Lab để bật/tắt khung chat **AI Copilot** đầy đủ ở cạnh phải — nhờ AI đánh giá các chỉ số Backtest, chỉ ra vùng sụt giảm vốn, gợi ý khoảng tham số cần tối ưu hoặc so sánh các phiên bản chiến lược ngay tại chỗ.

---

## Phần II — Cửa Sổ Bot Console Chuyên Biệt (`LIVE EXECUTION`)

## 8. Vận Hành Đa Bot 24/7, Biểu Đồ Live, Webhook & BYOK DPAPI

Nhấn **Triển khai Bot...** ngay trong Strategy Lab — hoặc mở trực tiếp **Bot Console** qua **Tệp (File) → Bot Console** (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>E</kbd>) hay nút mở nhanh trên **Thanh Công Cụ Chính (Main Toolbar)** (kèm chấm xanh báo số Bot đang chạy) — để vận hành nhiều Bot song song trên không gian riêng sạch sẽ (nút mở nhanh **Strategy Lab** luôn nằm gọn trên thanh tiêu đề cửa sổ):

![Cửa Sổ Bot Console 24/7 Kèm Biểu Đồ Live, Đường Cong Vốn và 7 Tab Quản Trị](/img/screenshots/bot-console-overview.png)

1. **Đội Hình Đa Bot, Ví Vốn Cô Lập (`Allocation USD`) & Quay Lại Strategy Lab**:
   - Cột trái **Đội hình Bot** hiển thị toàn bộ Bot (`Đang chạy`, `Tạm dừng`, `Lỗi`, `Đã ngắt khẩn`) kèm thanh lọc trạng thái (`Tất cả`, `Đang chạy`, `Tạm dừng`, `Lỗi`), huy hiệu kênh (`PAPER`, `WEBHOOK`, `TESTNET`, `MAINNET`), lãi/lỗ riêng và nút nhanh **Tạm dừng / Tiếp tục / Dừng / Mở trong Strategy Lab**.
   - Mỗi Bot sở hữu sổ lệnh cô lập khởi tạo đúng bằng số vốn **Allocation USD** và đòn bẩy bạn cấp; lỗi ở một Bot được cô lập tại chỗ và không làm gián đoạn các Bot khác.
   - Bấm **Mở trong Strategy Lab** trên bất kỳ thẻ Bot nào để nạp lại nguyên chiến lược, cặp tiền, khung giờ và bộ tham số sang Strategy Lab kiểm chứng lại.
2. **Biểu Đồ Live Theo Bot, Chỉ Báo Chiến Lược & Data Window (<kbd>Ctrl</kbd> + <kbd>D</kbd>)**:
   - Chọn bất kỳ Bot nào ở cột trái để biểu đồ Live bên phải chuyển ngay sang đúng sàn, cặp tiền, khung giờ, tự động tái tạo các đường chỉ báo của chiến lược (`.PlotOnChart(...)`), đồng thời vẽ đường **Entry / SL / TP** chỉ đọc kèm **đường nối nét đứt Lãi/Lỗ Entry → Exit** và thẻ thông tin khi rê chuột. **Click 1 lần** vào bất kỳ dòng nào trong **Vị thế Live**, **Lệnh chờ Live** hoặc **Khớp lệnh Bot** để tô sáng trên biểu đồ, hoặc **nhấp đúp dòng** / bấm nút **Focus** (tâm ngắm) để căn khung nhìn trực tiếp vào lệnh đó (ngay cả khi đang ở chế độ `[Tất cả Bot]` — Bot Console tự động chuyển sang đúng Bot đích và chờ nạp biểu đồ xong rồi Focus). Chuột phải → **Lịch sử giao dịch** để chỉnh chế độ đường nối (`Luôn hiện` / `Khi di chuột / Chọn` / `Tắt`).
   - Nhấn <kbd>Ctrl</kbd> + <kbd>D</kbd> (hoặc bấm nút Data Window — mặc định thu gọn để tối ưu độ rộng biểu đồ) để xem thông số OHLCV và giá trị từng đường chỉ báo ngay cạnh biểu đồ Live, kèm nút chuyển kiểu **Nến / Thanh / Đường** và **Chụp ảnh màn hình** ngay trên thanh tiêu đề biểu đồ.
3. **Đồ Thị 2 Đường Số Dư & Tài Sản Thời Gian Thực + Cổng Reality Drift Gate**:
   - Ngay bên dưới là **Đồ thị 2 đường Số dư (Balance) & Tài sản (Equity)** cập nhật trực tiếp theo giá mark-to-market kèm hover crosshair (theo Bot đang chọn hoặc gộp toàn đội), được lưu bền trong tiến trình Worker 24/7 nên đóng app mở lại vẫn nối tiếp liền mạch.
   - Thanh **Reality Drift Gate** đối chiếu Win Rate, Drawdown và trượt giá thực tế của Bot với bản Backtest gốc đã lưu từ Strategy Lab thông qua mã `StrategySnapshotHash`.
4. **7 Tab Sổ Lệnh & Quản Trị Bot Kèm Nút Gạt `[Bot đang chọn | Tất cả Bot]`**:
   - Gạt nhanh giữa **Bot đang chọn** (soi chi tiết không bị trôi) và **Tất cả Bot** (tổng hợp toàn đội kèm cột `Bot`) trên 7 tab:
     - **Vị thế Live** (kèm PnL cập nhật liên tục và nút **Đóng** riêng từng vị thế để tất toán thủ công tức thì),
     - **Lệnh chờ Live**,
     - **Khớp lệnh Bot**,
     - **Nhật ký Bot**: Trình xem log hiệu năng cao cho phép bật/tắt nóng **Debug** / **Trace sự kiện**, đổi nóng kênh **Bot Telegram**, bấm **Tải log cũ hơn** từ ổ đĩa, tìm kiếm/Regex/tô sáng, Word-Wrap (<kbd>Alt</kbd> + <kbd>Z</kbd>), bôi đen copy (<kbd>Ctrl</kbd> + <kbd>C</kbd>), tự cuộn thông minh, **Mở bằng Editor** và **Mở thư mục phiên**,
     - **Nhật ký Kiểm toán** (mọi khóa bí mật tự động che thành `***`),
     - **Sức khỏe Worker** (độ trễ gửi lệnh, số lệnh chấp nhận/từ chối, chống trùng tín hiệu, độ trễ feed, lỗi liên tiếp), và
     - **Thông tin Bot**: Thông số tổng quan, chỉnh **Vốn & Đòn bẩy** (khi không có vị thế/lệnh mở), chỉnh nóng **Quản trị Rủi ro Bot** bất kỳ lúc nào, thiết lập **Nhật ký & Telegram**, và **cập nhật nóng Tham số đầu vào** không cần khởi động lại.
5. **Quản Trị Rủi Ro Riêng Từng Bot (Tùy Chọn — Cầu Chì Tự Động Tạm Dừng)**:
   - Mở mục **Quản trị Rủi ro Bot (Tùy chọn)** trong ngăn **Triển khai Bot** — hoặc chỉnh nóng bất cứ lúc nào trong tab **Thông tin Bot** — để thiết lập giới hạn an toàn độc lập cho từng Bot: **Giá trị lệnh tối đa (USD)**, **Lỗ ngày tối đa (USD)**, **Drawdown tối đa (%)**, cùng tùy chọn **Tự đóng vị thế mở khi chạm ngưỡng** (mặc định tắt).
   - Bỏ trống các ô nếu muốn tắt để code chiến lược toàn quyền quản lý. Cầu chì **không bao giờ chặn** lệnh đóng vị thế, reduce-only hay SL/TP; khi chạm ngưỡng Lỗ ngày hoặc Drawdown, Bot sẽ tự động tạm dừng kèm huy hiệu **`RISK PAUSE`** trên thẻ Đội hình Bot (bấm **Tiếp tục / Resume** sẽ tự đặt lại mốc Đỉnh vốn và Lỗ ngày về mức Equity hiện tại).
6. **Định Tuyến Telegram Riêng Từng Bot & 4 Kênh Thực Thi**:
   - Trong ngăn **Triển khai Bot** (mục **Nhật ký & Định tuyến Telegram**) hoặc ngay trên thanh **Nhật ký Bot**, bạn có thể bật/tắt thông báo Telegram riêng cho từng Bot và chọn dùng Bot Telegram mặc định của Chiến lược hoặc chỉ định một Bot Telegram cụ thể. Thông báo vẫn gửi 24/7 ngay cả khi đóng cửa sổ chính.
   - Chọn **`Paper`** (chạy thử miễn phí 100%), **`SignalWebhook`** (hỗ trợ OKX Signal Bot, Bybit, 3Commas, Custom HMAC-SHA256), **`ExchangeTestnet`** (Demo sàn), hoặc **`ExchangeMainnet`** (khóa API chỉ giao dịch, mã hóa cục bộ trên Windows kèm kiểm tra tự động cấm quyền Rút tiền & Chuyển khoản nội bộ).
   - **Chặn Trùng Cặp API (`Symbol Collision Guard`)**: Tự động ngăn khởi chạy 2 Bot Testnet/Mainnet dùng cùng 1 API Key trên cùng 1 cặp tiền để tránh 2 Bot phát lệnh trái chiều tự hủy vị thế của nhau trên sàn.
7. **Chạy Ngầm 24/7 Ở Khay Hệ Thống, Terminal Console, Hướng Dẫn Nhanh (<kbd>F1</kbd>) & Nút `PANIC STOP ALL` Cố Định**:
   - Bật nút **Chạy ngầm 24/7** trên thanh công cụ Bot Console để Bot tiếp tục hoạt động ở Khay hệ thống Windows khi bấm **`[X]`** đóng PTView. Để thoát hoàn toàn ứng dụng, chọn **Tệp (File) → Thoát (Exit)** hoặc nhấp chuột phải biểu tượng Khay hệ thống → **Stop Worker & Exit PTView**.
   - Muốn điều khiển siêu nhẹ trên dòng lệnh? Mở **Tệp (File) / Công cụ (Tools) → Worker Terminal Console (CLI)...** (xem thêm [Worker Terminal Console & CLI](/app/worker-terminal-console)).
   - Bấm nút **`?`** (hoặc nhấn phím <kbd>F1</kbd>) bất cứ lúc nào để mở **Hướng dẫn nhanh Bot Console** song ngữ gọn nhẹ kèm nút hành động 1-chạm và liên kết tài liệu trực tuyến.
   - Nhấn nút đỏ **DỪNG HẾT (PANIC STOP ALL)** — hoặc nhấp chuột phải biểu tượng Khay hệ thống — bất kỳ lúc nào để ngắt khẩn cấp toàn bộ Bot.

---

## 9. Thư Mục Chiến Lược Thống Nhất, Trình Xem Log Hiệu Năng Cao, Mở Bằng IDE & Telegram Đa Bot 24/7

Mọi phiên Backtest trong **Strategy Lab** và Bot chạy thực tế trong **Bot Console** đều dùng chung thư mục lưu trữ gọn gàng, trình xem nhật ký mượt mà, mở tệp bằng trình soạn thảo ngoài và hệ thống thông báo Telegram đa bot 24/7:

### 9.1 Thư Mục Chiến Lược Thống Nhất (`%LocalAppData%\PTView\strategies\`)
PTView sắp xếp mọi phiên Backtest và Bot Live thành từng thư mục riêng biệt (bạn có thể đổi sang ổ đĩa khác bất kỳ lúc nào tại **Cài đặt → Chiến lược & Thực thi → Thư mục Chiến lược, Nhật ký & IDE Ngoài**):

```text
strategies/
└── <strategy-id>/
    ├── backtest/
    │   └── <timestamp>_<symbol>_<tf>_<id>/
    │       ├── session.json        # Thông tin phiên & tham số (đã che bí mật)
    │       ├── trades.json         # Danh sách lệnh đóng (AI/MCP đọc trực tiếp)
    │       ├── orders.json         # Lịch sử vòng đời lệnh (AI/MCP đọc trực tiếp)
    │       ├── positions.json      # Vị thế mở & lệnh chờ cuối phiên
    │       ├── equity.json         # Đường cong vốn theo nến
    │       ├── logs.jsonl          # Nhật ký cấu trúc để truy vấn
    │       └── logs.log            # Nhật ký văn bản căn cột mở thẳng bằng Notepad / IDE
    └── <paper | testnet | live | webhook>/
        └── <bot-id>/
            ├── session.json
            ├── logs-YYYYMMDD.jsonl # Nhật ký cấu trúc theo ngày
            └── logs-YYYYMMDD.log   # Nhật ký căn cột theo ngày
```

- **Bảo mật & Giới hạn dung lượng**: Mọi khóa API, Bearer token và chuỗi bí mật đều tự động che thành `***` trước khi ghi xuống đĩa. Bạn có thể đặt giới hạn MB mỗi ngày, số phiên Backtest giữ lại cho mỗi chiến lược và số ngày tự xóa log cũ (`7`–`90` ngày) trong **Cài đặt → Chiến lược & Thực thi**, hoặc xem tổng dung lượng tại **Cài đặt → Nâng cao → Chẩn đoán**.

### 9.2 Trình Xem Nhật Ký Hiệu Năng Cao & Phím Tắt
Cả **Nhật ký chiến lược** (Strategy Lab) lẫn **Nhật ký Bot** (Bot Console) đều tải mượt hàng chục nghìn dòng mà tốn rất ít bộ nhớ:
- **Tìm kiếm & Bộ lọc**: Lọc theo cấp độ (`Debug`, `Info`, `Warning`, `Error`) và nhóm sự kiện (`Strategy`, `Signal`, `Order`, `Position`, `Account`, `Trade`, `Connection`, `Funding`, `Telegram`, `System`, `Exception`). Nhấn <kbd>Ctrl</kbd> + <kbd>F</kbd> để tìm thường, phân biệt hoa/thường hoặc **Regex**, nhảy giữa các kết quả bằng <kbd>F3</kbd> / <kbd>Shift</kbd> + <kbd>F3</kbd>, và chuyển đổi **Tô sáng tại chỗ** (giữ nguyên ngữ cảnh) hoặc **Chỉ hiện dòng khớp**.
- **Sao chép, Word-Wrap & Minimap**: Kéo bôi đen nhiều dòng và bấm <kbd>Ctrl</kbd> + <kbd>C</kbd> để sao chép chính xác, bấm <kbd>Ctrl</kbd> + <kbd>A</kbd> để chọn toàn bộ, bật/tắt xuống dòng thông minh với <kbd>Alt</kbd> + <kbd>Z</kbd>, quan sát vạch lỗi/cảnh báo trên thanh **Minimap** bên phải và mở ngăn **Chi tiết / StackTrace** ở phía dưới.
- **Nhảy Tới Cây Nến (Strategy Lab)**: Bấm trực tiếp vào nhãn `#BarIndex` ở đầu dòng log Backtest để cuộn biểu đồ (và đồng bộ Visual Playback) tới đúng cây nến đó.
- **Điều khiển nóng (Bot Console)**: Bật/tắt **Debug** hoặc **Trace sự kiện** ngay khi Bot đang chạy không cần khởi động lại, bấm **Tải log cũ hơn** từ ổ đĩa, hoặc xuất ra `.log`, `.jsonl`, `.csv`.

### 9.3 Cấu Hình Tách Biệt Trình Xem Log & IDE Lập Trình C# Ưa Thích
PTView tách bạch hoàn toàn **trình mở tệp `.log`** và **IDE mở dự án C#** trong **Cài đặt → Chiến lược & Thực thi**:
- **Trình Xem Nhật Ký Ngoài (tệp `.log`)**: Mặc định mở bằng **Notepad** (hoặc chọn **Mặc định hệ thống**, **Notepad++**, **VS Code**, **Cursor**, **Windsurf**, **JetBrains Rider**, **Sublime Text**, hay bất kỳ `.exe` tùy chọn với `{file}`, `{line}`, `{dir}`) khi bấm **Mở bằng Editor** trên thanh nhật ký.
- **IDE Lập Trình C# Ưa Thích (Chiến Lược & Chỉ Báo)**: Mặc định ở chế độ **Auto** (tự chọn IDE lập trình tốt nhất cài trên máy trong số **VS Code**, **Cursor**, **Windsurf**, **JetBrains Rider**, **Visual Studio**, **Notepad++**, **Sublime Text**), hoặc chọn cố định đúng IDE yêu thích (`Custom` hỗ trợ tham số `{dir}`, `{csproj}`, `{file}`) hoặc `Explorer` — kèm nút **Thử IDE** kiểm tra ngay trong Cài đặt.

### 9.4 Định Tuyến Telegram Đa Bot 24/7 Theo 4 Tầng
Phân tách rạch ròi Telegram Bot dùng cho cảnh báo chung, chiến lược, từng Bot Live cụ thể hoặc tín hiệu riêng trong code C#:

```mermaid
flowchart LR
    T1["1. Code Chiến Lược<br/>Chỉ định telegramBotAlias"] -->|"Không chỉ định"| T2["2. Bot Console<br/>Gán Bot Telegram riêng từng Bot"]
    T2 -->|"Dùng mặc định"| T3["3. Cài Đặt<br/>Bot Telegram mặc định của Chiến lược"]
    T3 -->|"Chưa đặt"| T4["4. Cài Đặt<br/>Bot Telegram mặc định toàn cục"]
```

:::warning Quy Tắc An Toàn Định Tuyến & Hoạt Động 24/7
- **Không bao giờ gửi nhầm sang bot khác**: Nếu code chiến lược hoặc Bot Live chỉ định đích danh một tên Bot Telegram (ví dụ `"VipSignalsBot"`) nhưng bot đó không tồn tại hoặc đang tắt, PTView sẽ ghi cảnh báo `Warning` và **tuyệt đối không** âm thầm chuyển sang bot/nhóm Telegram khác.
- **Hoạt động 24/7 ngay cả khi đóng cửa sổ chính**: Khi bật **Chạy ngầm 24/7**, thông báo Telegram của Bot Live vẫn tiếp tục gửi bình thường và tự chống spam theo từng bot.
- **An toàn khi Backtest**: Trong lúc chạy Backtest, mọi lệnh gửi Telegram đều chạy ở chế độ xem trước `[Backtest Dry-Run]` trong tab **Nhật ký chiến lược** và không gửi tin nhắn thật ra ngoài.
:::
