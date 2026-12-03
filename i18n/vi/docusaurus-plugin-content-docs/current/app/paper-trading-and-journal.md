---
sidebar_position: 6
title: Paper Trading, Thi Quỹ & Nhật Ký Giao Dịch
---

# Mô Phỏng Paper Trading, Thi Quỹ Prop-Firm & Nhật Ký Giao Dịch

Thực hành vào lệnh, rèn kỷ luật quản trị vốn và luyện thi quỹ Prop-Firm ngay trên biểu đồ PTView với **dữ liệu thị trường thời gian thực đa sàn** hoặc **tua nến lịch sử Bar Replay** — hoàn toàn an toàn, không dùng tiền thật và không cần kết nối API giao dịch lên sàn.

![Khu Vực Paper Trading, Khung Đặt Lệnh Right-Dock và Biểu Đồ Trên PTView](/img/screenshots/paper-trading-workspace.png)

:::info Mô Phỏng Cục Bộ 100% — Không Tiền Thật Trong Paper Trading
Toàn bộ số dư ảo, lệnh chờ, Stop Loss, Take Profit và bảng điểm thi quỹ Prop-Firm trong Paper Trading đều được mô phỏng 100% cục bộ trên máy tính của bạn mà không có rủi ro tiền thật. Paper Trading không dùng khóa API sàn và không gửi lệnh ra sàn thật *(tính năng kết nối khóa BYOK cục bộ tùy chọn nằm tách biệt hoàn toàn trong **Bot Console** và luôn tắt mặc định)*.
:::

---

## 1. Mở Bảng Paper Trading & Chọn Tài Khoản Tách Biệt

Nhấn biểu tượng **Paper Trading** ở phần dưới Thanh hoạt động dọc phải (hoặc chuyển sang tab **Paper Trading & Journal** ở thanh dock đáy) để mở bảng quản lý, và nhấn <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>T</kbd> (hoặc bấm biểu tượng **Khung Đặt Lệnh** trên Thanh dọc phải) bất cứ lúc nào để mở **Khung Đặt Lệnh Right-Dock** ngay cạnh biểu đồ.

Sử dụng danh sách chọn tài khoản ở góc trên để tách bạch từng mục đích luyện tập:
- **Live Paper (`$10,000`)**: Khớp lệnh và theo dõi biến động theo giá thị trường trực tiếp trên nhiều cặp tiền cùng lúc, ngay cả khi bạn đang xem biểu đồ khác.
- **Replay Backtest (`$10,000`)**: Tự động kích hoạt mỗi khi bạn mở **Bar Replay**, giúp kết quả luyện tập quá khứ không bao giờ trộn lẫn với tài khoản thực hành trực tiếp.
- **Tài Khoản Thi Quỹ Prop-Firm** *(Bấm nút **`🏆 Prop Challenge`** để khởi tạo)*: Áp dụng chặt chẽ bộ luật thi quỹ gồm **Mục tiêu lợi nhuận `8%`**, **Lỗ tối đa ngày `5%`**, **Tổng sụt giảm tối đa `10%`**, **Tối thiểu `4` ngày giao dịch** và **Cảnh báo rủi ro tối đa `2%`/lệnh**.

---

## 2. Ba Cách Đặt Lệnh Nhanh Ngay Trên Biểu Đồ

PTView hỗ trợ đặt đầy đủ lệnh **Market**, **Limit** và **Stop Market** qua 3 thao tác trực quan:

### Cách 1: Đặt Lệnh 1-Click Từ Hộp Kèo Long / Short Position (`R:R`)
1. Chọn công cụ **Long Position** hoặc **Short Position** trên thanh công cụ vẽ bên trái để căn sẵn điểm vào lệnh, Take Profit và Stop Loss.
2. Khi khung Position đang được chọn, nhấn nút **`Paper Trade`** trên thanh công cụ nổi (hoặc nhấp chuột phải vào biểu đồ → **Execute Paper Order from Position Setup...**).
3. Hệ thống tự động nạp chuẩn xác giá Entry, Stop Loss, Take Profit và mức **Risk `%`** vào lệnh giả lập.

![Căn Sẵn Entry, Stop Loss và Take Profit Bằng Long/Short Position Tool](/img/screenshots/drawing-tools.png)

### Cách 2: Nhấp Chuột Phải Đặt Lệnh Chờ Limit Tại Mức Giá Bất Kỳ
1. Di chuyển con trỏ chuột đến vùng giá bạn muốn đón lệnh trên biểu đồ.
2. Nhấp chuột phải và chọn **Paper Buy Limit @ \<Giá\>** hoặc **Paper Sell Limit @ \<Giá\>**.
3. Đường lệnh chờ sẽ xuất hiện ngay lập tức trên biểu đồ.

### Cách 3: Khung Đặt Lệnh Right-Dock Chuyên Biệt (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>T</kbd>)
Mở **Khung Đặt Lệnh Paper (Right-Dock Order Panel)** từ Thanh dọc phải (hoặc nút **`Order Panel`** trên thanh tiêu đề Paper Trading) để đặt lệnh song song ngay cạnh biểu đồ giống giao diện sàn chuyên nghiệp:
- **Chiều Lệnh & Loại Lệnh**: `Mua (Buy)` / `Bán (Sell)` (`Long` / `Short` với Perpetual) · `Market`, `Limit`, hoặc `StopMarket`.
- **Chuẩn Quy Tắc Spot vs. Perpetual**: Trên biểu đồ **Spot**, PTView tự động ẩn Đòn bẩy và nhãn Long/Short, chặn bán khống (anti-short), giữ trước khối lượng lệnh bán đang chờ và tự động áp `ReduceOnly` khi bán Spot. Trên biểu đồ **Perpetual / Futures**, hệ thống mở đầy đủ đòn bẩy `IsolatedPerp` (lên tới `50×`) và nhãn Long/Short hai chiều.
- **Tự Tính Khối Lượng Theo `% Risk` & Đổi Đơn Vị 1-Chạm (`Asset | Quote | Cont`)**: Nhập mức `Stop Loss` và phần trăm vốn chấp nhận rủi ro (ví dụ `1%` equity), hệ thống tự tính chính xác khối lượng cần vào. Dùng nút gạt nhanh **`[Asset | Quote | Cont]`** trên thanh tiêu đề (hoặc **Cài đặt → General**) để chuyển tức thì giữa **Coin/Asset** (mặc định, ví dụ `0.025 BTC`), **Giá trị Quote** (`1,625.00 USDT`) và **Hợp đồng** (`2.5 cont` cho Futures/Perp; Spot tự giữ theo Coin). Rê chuột lên bất kỳ ô **Qty** nào sẽ hiện đầy đủ cả 3 đơn vị quy đổi.
- **Chốt Lời Từng Phần & Bảo Vệ Lệnh**: Thiết lập `Stop Loss`, `Take Profit`, chốt lời bước 1 **`TP1` (đóng `50%` và tự động kéo SL về hòa vốn đã bù phí)**, hoặc **Trailing Stop** bám xu hướng.
- **Gắn Thẻ Chiến Lược & Tâm Lý**: Ghi chú setup (như `VolumeProfile_POC`, `SMC_OB`, `Breakout`) và trạng thái tâm lý (`Disciplined`, `FOMO`, `Revenge`) để thống kê lại trong Nhật ký.

---

## 3. Chỉnh Lệnh & Kéo Thả TP/SL Trực Tiếp Trên Biểu Đồ

Khi đã có lệnh chờ hoặc vị thế đang mở, mọi mức giá quan trọng đều hiển thị dạng đường tương tác trực quan:
- **Kéo Thả Dọc Để Sửa Giá**: Cầm kéo trực tiếp đường **Limit**, **Stop Loss** hoặc **Take Profit** lên xuống trên biểu đồ để thay đổi mức giá kèm xem trước số tiền USD và `%` lãi/lỗ dự kiến. Bật **Magnet** nếu muốn tự động hít sát đỉnh/đáy nến.
- **Kéo Từ Đường Entry Để Tạo Nhanh TP/SL**: Bấm giữ và kéo từ đường **Position Entry** lên hoặc xuống để gắn nhanh ngưỡng cắt lỗ hoặc chốt lời mới.
- **Nút Thao Tác Nhanh Ngay Trên Nhãn Lệnh**: Nhấn **`[BE]`** để dời SL về giá hòa vốn có bù phí giao dịch, **`[50%]`** để chốt ngay một nửa vị thế, hoặc **`[×]`** để đóng lệnh / hủy lệnh chờ tức thì.

### Lịch Sử Giao Dịch Trực Quan & Đường Nối Vào–Ra Lệnh
Các lệnh đã đóng được vẽ trực tiếp trên biểu đồ giúp bạn đánh giá chất lượng điểm vào và điểm thoát chỉ trong một ánh nhìn:
- **Điểm Khớp Đúng Mức Giá & Đường Nối Lãi/Lỗ**: Mỗi lệnh đóng được nối từ đúng **giá vào lệnh** (mũi tên xanh `▲` cho Long, đỏ `▼` cho Short) tới đúng **giá đóng lệnh** (chấm tròn viền sắc nét) bằng đường nét đứt mảnh màu **xanh lá (lãi)** hoặc **đỏ (lỗ)**. Các lệnh chốt lời từng phần (`TP1`, `TP2`, đóng phần còn lại) tự động tỏa gọn từ cùng một điểm vào duy nhất.
- **Thẻ Thông Tin Khi Di Chuột (Hover)**: Rê chuột lên mũi tên vào lệnh, chấm thoát lệnh hoặc chính đường nối để làm nổi bật kèo đó và xem ngay thẻ chi tiết gồm **Chiều lệnh**, **Lãi/Lỗ ròng (`$` và `R`)**, **Giá vào → Giá ra**, **Lý do đóng**, **Thời gian giữ lệnh** và **Khối lượng** — mà không hề cản trở thao tác kéo thả SL/TP hay công cụ vẽ.
- **Tô Sáng & Focus Biểu Đồ Trực Tiếp Từ Mọi Bảng**: **Click 1 lần** vào bất kỳ dòng nào trong **Vị thế (Positions)**, **Lệnh chờ (Orders)** hay **Nhật ký (Trade Journal)** để làm nổi bật đường lệnh hoặc đường nối tương ứng mà không làm trôi vùng giá đang xem. **Nhấp đúp dòng** — hoặc bấm nút **Focus** (biểu tượng tâm ngắm) — để tự chuyển sang đúng cặp tiền nếu đang ở cặp khác, tự nạp thêm lịch sử nến (tối đa 3 lượt) nếu lệnh cũ hơn khung hiện tại, tự căn khung nhìn ôm trọn `Entry → Exit` (nhấn <kbd>Alt</kbd> + <kbd>Z</kbd> bất cứ lúc nào để quay lại góc nhìn cũ) và hiển thị vòng tiêu điểm ngắn tại đúng giá khớp. Khi đang mở **Bar Replay**, thao tác Focus luôn tôn trọng mốc thời gian Replay để không làm lộ nến tương lai.
- **3 Chế Độ Hiển Thị Linh Hoạt**: Nhấp chuột phải lên biểu đồ → **Lịch sử giao dịch (Trade History)** (hoặc mở **Cài đặt → Chart**) để bật/tắt **Hiển thị điểm khớp lệnh** và chọn chế độ **Đường nối vào–ra lệnh**: **Luôn hiển thị (Nét đứt mảnh)**, **Chỉ khi di chuột / Chọn lệnh** (giữ biểu đồ siêu sạch), hoặc **Tắt (Chỉ hiện điểm khớp)**. Khi thu nhỏ biểu đồ quá xa, điểm khớp tự động tối giản để tránh rối mắt.

---

## 4. Mô Phỏng Thi Quỹ Prop-Firm & Kỷ Luật Vốn

Bấm **`🏆 Prop Challenge`** để bắt đầu một kỳ thi mô phỏng:
- Thanh trạng thái **Prop-Firm HUD** hiển thị trực tiếp **Lỗ trong ngày so với ngưỡng `5%`**, **Tổng Drawdown so với ngưỡng `10%`**, **Tiến độ mục tiêu lợi nhuận `8%`** và **Số ngày đã giao dịch hợp lệ**.
- Mốc tính lỗ theo ngày tự động reset vào **00:00 UTC**.
- Nếu tài khoản chạm giới hạn **Max Daily Loss** hoặc **Max Total Drawdown**, hệ thống sẽ tự động thanh lý toàn bộ vị thế và hủy lệnh chờ đúng như quy tắc khắt khe của các quỹ thật.

---

## 5. Luyện Tập Bar Replay Với Khả Năng Tua Ngược Thời Gian Chuẩn Xác

Kết hợp **Bar Replay** (<kbd>Alt</kbd> + <kbd>R</kbd>) cùng Paper Trading để thực hành đọc hành động giá mà không biết trước tương lai:

![Luyện Tập Khớp Lệnh Qua Tính Năng Bar Replay](/img/screenshots/bar-replay.png)

- Ở mỗi cây nến tiến tới, lệnh chờ, Stop Loss, Take Profit, Trailing Stop và biên độ dao động `MFE/MAE` đều được kiểm tra tuần tự (mặc định ưu tiên kiểm tra Stop Loss trước Take Profit nếu một cây nến quét cả hai chiều).
- **Lùi Nến Phục Hồi Đúng Lịch Sử**: Khi bạn bấm **`Lùi (-1 nến)`** hoặc kéo thanh thời gian Replay về quá khứ, số dư tài khoản Replay, vị thế mở, lệnh chờ và nhật ký cũng quay ngược nguyên trạng về đúng cây nến đó — không bao giờ bị lỗi cộng dồn sai số.

---

## 6. Nhật Ký Định Lượng, Thống Kê 3 Chế Độ & Cài Đặt Paper Trading

**6 tab con** trong khu vực Paper Trading giúp bạn quản trị và đánh giá hiệu suất giao dịch toàn diện:
1. **Vị thế (Positions)**: Theo dõi vị thế đang mở, PnL tạm tính, đòn bẩy *(tự ẩn ở Spot)*, giá thanh lý dự kiến, `R-Multiple` hiện tại và các nút thao tác `[BE]` / `50%` / `Close`.
2. **Lệnh chờ (Orders)**: Quản lý danh sách lệnh chờ `Limit` / `Stop Market` đang hoạt động.
3. **Lịch sử lệnh (Order History)**: Tra cứu tới 2.000 lệnh đã kết thúc (`Filled`, `Cancelled`, `Rejected`, `Expired`) kèm giá khớp, phí, lý do từ chối, ô tìm kiếm nhanh, đồng bộ tua ngược khi chạy Bar Replay và nhấp đúp để chuyển thẳng tới biểu đồ cặp tiền đó.
4. **Nhật ký (Trade Journal)**: Xem chi tiết mọi lệnh đã đóng kèm **Net PnL**, **Phí giao dịch**, **`R-Multiple`**, **Phiên giao dịch** (`Á`, `Âu`, `Mỹ`), chỉ số **MFE / MAE** và **Capture Efficiency %** (bạn đã chốt được bao nhiêu phần trăm so với mức lãi đỉnh của kèo).
5. **Thống kê & Lịch — 3 Chế Độ Chuyển Đổi (Analytics & Calendar)**:
   - **Tổng quan (Overview)**: Thẻ KPI chuẩn định lượng (Net Profit, Win Rate kèm thanh Long/Short, Profit Factor, Expectancy theo `USD` & `R`, Max Drawdown) cùng Đường cong vốn (Equity Curve).
   - **Phân tích sâu (Breakdowns)**: Chẩn đoán hành vi (đếm lệnh **từng lãi trên `+1R` nhưng gồng thành lỗ**) và bảng đối chiếu chi tiết theo **Phiên Á/Âu/Mỹ**, **Setup Tag** và **Cặp tiền**.
   - **Lịch nhiệt (Calendar)**: **Lịch nhiệt PnL theo tháng (Monthly PnL Heatmap Calendar)** kèm tổng kết từng tuần, ngày tốt nhất/tệ nhất, nút nhảy về **Hôm nay**, bấm chọn ngày để lọc thẳng sang Nhật ký và nút xuất **`CSV`** 1-chạm.
6. **Hướng dẫn tương tác (Interactive Guide)**: Cẩm nang song ngữ (VI / EN) tích hợp sẵn gồm **7 chủ đề có ô tìm kiếm**, nút thao tác thông minh mở thẳng bảng/công cụ liên quan và chế độ mở rộng khung đọc.

![Bảng Thống Kê và Lịch Nhiệt PnL Theo Tháng Trong Paper Trading](/img/screenshots/paper-trading-analytics.png)

### Cài Đặt Paper Trading & Thông Báo (`Settings → Paper Trading`)
Mở **Cài đặt (<kbd>Ctrl</kbd> + <kbd>P</kbd>) → Paper Trading** để thiết lập rào chắn rủi ro mặc định, tách riêng **phí Maker / Taker (`bps`)**, trượt giá, quy tắc khớp trong nến (`Ưu tiên Stop Loss` hay `Take Profit`), cùng công tắc **Toast, Âm thanh & Telegram** khi khớp lệnh, chạm TP/SL hoặc thanh lý (đồng bộ 2 chiều với tab **Cài đặt → Thông báo**).

:::tip Backtest Chiến Lược Tự Động & Vận Hành Đa Bot 24/7
Sử dụng 2 nút mở nhanh ở góc phải **Thanh công cụ chính (Main Toolbar)** (hoặc menu **Tệp / Công cụ**) khi bạn muốn tự động hóa chiến lược vượt ra ngoài giao dịch giả lập thủ công:
- **`Strategy Lab`** (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>B</kbd>): Mở cửa sổ nghiên cứu & backtest tách biệt với đúng sàn, cặp tiền và khung thời gian đang xem (chiến lược tích hợp sẵn, plugin C# xem tại [Phát Triển Chiến Lược Với PTView.SDK](../sdk/strategy-development.md), phát lại trực quan 60fps, tối ưu hóa, Monte Carlo và danh mục đa coin).
- **`Bot Console`** (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>E</kbd>): Mở cửa sổ vận hành đa Bot 24/7 độc lập để theo dõi các Bot Paper, Signal Webhook hoặc BYOK cục bộ mà không chồng lấn với biểu đồ chính. Xem chi tiết tại [Strategy Lab & Bot Console 24/7](./strategy-lab-and-bot-worker.md).
:::

---

## 7. Huấn Luyện Viên AI Trade Coach (`/paper` & `@paper`)

Bấm **`🤖 AI Coach`** (hoặc gõ `/paper` trong khung **AI Copilot**) để AI phân tích trực tiếp dựa trên lịch sử giao dịch thật trên máy của bạn:
- `/paper` hoặc `/paper coach`: Đánh giá Win Rate, Profit Factor, Expectancy, hiệu suất giữ lãi `MFE/MAE` và cảnh báo tiến độ thi quỹ Prop-Firm.
- `/paper backtest`: Chạy nhanh chiến lược giao cắt EMA + R-Multiple trên cặp tiền đang mở và tóm tắt kết quả định lượng.
- Gõ **`@paper`** trong bất kỳ câu hỏi nào để đính kèm ngay số dư, các vị thế đang mở và thống kê nhật ký cho AI phân tích.

:::tip Trọn Bộ Paper Trading Miễn Phí 100%
Tạo tối đa **10 tài khoản giả lập** (bao gồm **Thi Quỹ Prop-Firm**), quản lý **không giới hạn** vị thế mở, lệnh chờ, Lịch sử lệnh và Nhật ký giao dịch tự lưu trữ theo năm, dùng đòn bẩy lên tới **`50×`** (`IsolatedPerp`) kèm **TP1 + Auto-BE**, tùy biến phí Maker/Taker & trượt giá (`bps`), xem đầy đủ **MFE/MAE**, Lịch nhiệt PnL & xuất **`CSV`**, chạy auto-backtest **50.000 nến** và sử dụng trọn bộ **11 công cụ MCP `paper_*`** — tất cả đều miễn phí 100%.
:::
