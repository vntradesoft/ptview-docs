---
sidebar_position: 6
title: MCP Server & Danh Mục 140 Tools
---

# MCP Server Ngoài & Danh Mục 140 Công Cụ

PTView cho phép các AI agent bên ngoài (như **VS Code Copilot**, **Cursor**, **Claude Desktop** và **Antigravity**) kết nối trực tiếp vào dữ liệu thị trường, **Volume Profile (`POC`, `VAH/VAL`, `HVN/LVN`)**, chỉ báo, điều hướng biểu đồ & **Bar Replay backtest**, vẽ kỹ thuật (**bao gồm hộp kèo Long/Short Position `R:R` & FRVP**), **Mô phỏng Paper Trading & Lịch Sử Lệnh**, **Strategy Lab & Bot Console 24/7** (bao gồm danh sách phiên Backtest UI/MCP/đĩa, chi tiết giao dịch/lệnh, trạng thái thực tế & đối soát Bot live, tối ưu hóa, Monte Carlo và nhật ký Bot), **Danh Mục Sàn Live/Testnet Chỉ Đọc** (qua Kho khóa BYOK), cảnh báo giá & chỉ báo, **Bộ Lọc Coin (Crypto Screener)**, **Bản Đồ Nhiệt Thị Trường (Crypto Market Heatmap)**, quản lý không gian làm việc đa tab và thông báo Telegram thông qua chuẩn **Model Context Protocol (MCP)**.

:::warning Rào Chắn An Toàn, Quyền Đọc Sàn & Phê Duyệt Thủ Công
Các công cụ phân tích chỉ đọc, backtest và giả lập Paper chạy hoàn toàn cục bộ không động tới tiền thật. Nhóm công cụ **Danh mục Sàn (`exchange_*`)** là **100% Chỉ Đọc (Read-Only)** (không bao giờ đặt hay hủy lệnh), chấp nhận cả khóa Read-Only và Trade-Only trong Kho BYOK, và được kiểm soát bởi 2 công tắc tách biệt tại **Cài đặt → Kho Khóa API Sàn BYOK** hoặc **Cài đặt AI → MCP**: **Đọc sàn Testnet/Demo** (mặc định BẬT) và **Đọc sàn Mainnet/Live** (**mặc định TẮT**). Mọi thao tác thực thi Bot ngoài Paper qua `execution_manage_bot` (`SignalWebhook`, `ExchangeTestnet`, `ExchangeMainnet`) vẫn **mặc định TẮT**, chịu sự kiểm soát theo khu vực và **bắt buộc có xác nhận thủ công từ người dùng**. Luôn tự kiểm chứng độc lập và xem thêm tại [Miễn Trừ Rủi Ro Giao Dịch & AI Copilot](../legal/risk-and-ai-disclaimer.md).
:::

---

## 1. Hai Chế Độ Kết Nối

PTView hỗ trợ 2 cơ chế kết nối cho MCP client bên ngoài:

| Giao thức | Điểm kết nối | Số lượng Tool | Xác thực | Phù hợp với |
|---|---|---|---|---|
| **HTTP MCP Server nhúng** | `http://127.0.0.1:47821/mcp` | **139 active tools** *(trên bộ 140 định nghĩa)* | Bearer Token (`Authorization: Bearer <token>`) | VS Code Copilot, Cursor, Antigravity, HTTP JSON-RPC client |
| **Stdio MCP Server riêng** | `PTView.Mcp.exe` | **136 tools** | Cầu nối cục bộ tới `PTView.Desktop` | Claude Desktop và các host chỉ hỗ trợ stdio |

:::note Khác Biệt Giữa Chế Độ HTTP Nhúng & Stdio
- **Mở Toàn Bộ 140 Công Cụ MCP Đọc/Ghi Miễn Phí**: Các MCP Client ngoài có toàn quyền truy cập **bộ 140 công cụ MCP** (`139` HTTP / `136` Stdio trên 15 miền) — luôn tuân thủ các công tắc an toàn cục bộ và yêu cầu phê duyệt thủ công cho các thao tác Bot ngoài Paper.
- Cả hai chế độ đều dùng chung bộ công cụ biểu đồ, lớp phủ (`VRVP`/`SVP`), phân tích Volume Profile, chỉ báo, vẽ kỹ thuật (`draws_position`, `draws_volume_profile`), dữ liệu thị trường, cảnh báo giá & chỉ báo, quản lý đa tab, Screener, Heatmap và thông báo; riêng các lệnh điều khiển phiên/tài khoản (`workspace_get_session_snapshot`, `accounts_list`, `accounts_get_active`, `accounts_switch_active`) đi trực tiếp qua HTTP MCP Server nhúng và AI Copilot trong app, còn `indicators_list_session` nằm ở `PTView.Mcp.exe` (được thay thế bằng `indicators_get_chart` ở chế độ nhúng).
:::

---

## 2. Cấu hình HTTP MCP Server Nhúng

![Cấu Hình HTTP MCP Server Nhúng trong AI Settings](/img/screenshots/mcp-settings.png)

1. Mở **Cài đặt AI** trong PTView và chuyển sang tab **`MCP (AI agent)`**.
2. Tích bật **Enable HTTP MCP Server**.
3. Kiểm tra hoặc đổi **Port** (`1024–65535`, mặc định `47821`) và **Bearer Auth Token** (mặc định tự sinh chuỗi GUID 32 ký tự hex).
4. Bấm **Lưu** — `McpHttpServerService` khởi chạy ngay tại `http://127.0.0.1:<port>/mcp/`.
5. Copy đoạn JSON cấu hình hiển thị sẵn trong hộp thoại vào file cấu hình MCP client của bạn (ví dụ `.vscode/mcp.json` hoặc cấu hình MCP của Cursor):

```json
{
  "servers": {
    "ptview": {
      "type": "http",
      "url": "http://127.0.0.1:47821/mcp",
      "headers": {
        "Authorization": "Bearer <your-auth-token>"
      }
    }
  }
}
```

### HTTP Endpoints & JSON-RPC Methods
Mọi request phải kèm header `Authorization: Bearer <your-auth-token>`:
- **`GET /mcp/`**: Kiểm tra trạng thái hoạt động (`status`, `server`, `version`, `port`, `toolsCount`).
- **`POST /mcp/`**: JSON-RPC `2.0` (`protocolVersion: "2024-11-05"`) hỗ trợ `initialize`, `notifications/initialized`, `ping`, `tools/list` và `tools/call`.

---

## 3. Cấu hình Stdio MCP Server (`PTView.Mcp`)

Với các MCP client dùng stdio (như Claude Desktop), trỏ đường dẫn tới `PTView.Mcp.exe` khi `PTView.Desktop` đang chạy:

```json
{
  "mcpServers": {
    "ptview": {
      "command": "C:\\Path\\To\\PTView.Mcp.exe",
      "args": []
    }
  }
}
```

:::info Luôn Mở Sẵn PTView Desktop
`PTView.Mcp.exe` giao tiếp với giao diện desktop qua Named Pipe cục bộ (`GuiBridgeClient`), vì vậy `PTView.Desktop` phải đang mở trước khi gọi tool.
:::

---

## 4. Quy Ước Đặt Tên (`<domain>_<action>`)

Toàn bộ công cụ tuân theo chuẩn `<domain>_<action>` (`snake_case`, khớp `^[a-zA-Z0-9_-]{1,64}$`) chia thành 15 nhóm để tương thích hoàn toàn (không phát sinh cảnh báo dấu `.`) trên VS Code, Cursor, Claude Desktop, OpenAI và Gemini:
- `draws_*` (29) — Vẽ đối tượng kỹ thuật, vùng giá, Fibonacci, **vị thế Long/Short (`R:R`)**, **Fixed Range Volume Profile (`FRVP`)**, khóa và ẩn/hiện hình vẽ
- `indicators_*` (10) — Chỉ báo tích hợp sẵn & plugin tùy biến, đọc giá trị buffer
- `chart_*` (16) — Thu phóng, cuộn, thang giá, lớp phủ (`VRVP`/`SVP`), chuyển khung thời gian và **Bar Replay backtest**
- `market_*` (9) — Danh sách cặp giao dịch, ticker, nến OHLCV, sổ lệnh, funding, OI, tỷ lệ Long/Short và **Volume Profile (`POC`, `VAH/VAL`, `HVN/LVN`)**
- `intel_*` (7) — Chỉ số Fear & Greed, tổng quan thị trường, biến động, cơ bản coin, tin tức, tìm kiếm web
- `workspace_*` (14) — Quản lý tab làm việc (liệt kê, tạo, đổi tên, nhân bản, ghim/bỏ ghim, sắp xếp, đóng hàng loạt, mở lại tab vừa đóng), bố cục lưới grid, phiên biểu đồ, đổi cặp tiền/sàn và snapshot
- `accounts_*` (3) — Xem và chuyển đổi cấu hình tài khoản AI
- `notify_*` (1) — Gửi cảnh báo lên thanh trạng thái và Telegram Bot
- `alerts_*` (7) — Cảnh báo mức giá & chỉ báo kỹ thuật bền vững: liệt kê, lịch sử, tạo mới, chỉnh sửa, tạm dừng/bật lại/tái kích hoạt, xóa và dọn dẹp
- `screener_*` (12) — Bộ Lọc Coin (Crypto Screener): khám phá năng lực sàn/chỉ báo, kiểm tra điều kiện, chạy quét 2 giai đoạn, giải thích khớp lệnh, so sánh coin, quản lý preset và đồng bộ tab Screener
- `heatmap_*` (4) — Bản Đồ Nhiệt Thị Trường (Crypto Market Heatmap): snapshot đa sàn phân trang, thống kê độ rộng thị trường, nhóm dẫn đầu tăng/giảm/khối lượng và đồng bộ tab Heatmap
- `paper_*` (11) — Mô phỏng Paper Trading: danh sách tài khoản ảo, số dư/vị thế/lệnh chờ, **Lịch sử lệnh**, Nhật ký giao dịch MFE/MAE, thi quỹ Prop-Firm Challenge, đặt lệnh/TP-SL ảo và tự động chạy backtest
- `strategy_*` & `component_catalog_inspect` (9) — Tra cứu danh mục chiến lược/chỉ báo, chạy backtest đơn cặp & danh mục đa coin, **Danh sách & Chi tiết phiên Backtest** (đồng bộ UI, MCP và ổ đĩa), đo chỉ số định lượng & độ lệch Reality Drift, tối ưu Grid / Walk-Forward và chạy Monte Carlo
- `execution_*` (5) — Kiểm tra chính sách thực thi theo khu vực, điều khiển Bot 24/7, **Chi tiết danh mục Bot Live & Đối soát Sàn** (`execution_get_bot_details`), xem sức khỏe Worker & kiểm toán, và truy vấn **Nhật ký Bot đã che bí mật** (`execution_get_bot_logs`)
- `exchange_*` (3) — **100% Chỉ Đọc** trực tiếp tài khoản sàn Testnet/Demo và Mainnet (khi được bật opt-in): liệt kê cấu hình khóa an toàn, số dư/vị thế/lệnh chờ thực tế và lịch sử lệnh/khớp lệnh trên sàn

:::tip Tương Thích Ngược Tên Công Cụ
Để đảm bảo tương thích ngược, cả HTTP MCP Server nhúng, Stdio MCP Server và AI Copilot nội bộ vẫn tự động ánh xạ các tên cũ dùng dấu chấm (`draws.horizontal_line`) hoặc hai gạch dưới (`draws__horizontal_line`) về tên chuẩn `<domain>_<action>` khi thực thi.
:::

---

## 5. Danh Mục Đầy Đủ 140 Công Cụ

### 5.1 Tự động hóa Vẽ Kỹ thuật (`draws_*` — 29 tools)
| Tên Tool | Loại | Mô tả |
|---|---|---|
| `draws_list` | Chỉ đọc | Liệt kê tất cả đối tượng vẽ đang có trên biểu đồ |
| `draws_horizontal_line` | Thao tác UI | Vẽ đường giá ngang (trên biểu đồ giá hoặc khung chỉ báo phụ) |
| `draws_vertical_line` | Thao tác UI | Vẽ đường mốc thời gian dọc |
| `draws_trend_line` | Thao tác UI | Vẽ đường xu hướng nối 2 điểm `(time, price)` |
| `draws_ray` | Thao tác UI | Vẽ tia xuất phát từ điểm đầu kéo dài vô hạn qua điểm thứ hai |
| `draws_extended_line` | Thao tác UI | Vẽ đường thẳng kéo dài vô hạn về cả 2 phía qua 2 điểm neo |
| `draws_trend_angle` | Thao tác UI | Vẽ đường xu hướng kèm góc nghiêng hiển thị theo độ |
| `draws_rectangle_zone` | Thao tác UI | Vẽ vùng hình chữ nhật tô màu (Order Block, FVG, Cung/Cầu) |
| `draws_text_annotation` | Thao tác UI | Đặt ghi chú văn bản tại tọa độ `(time, price)` |
| `draws_emoji_marker` | Thao tác UI | Đặt biểu tượng đánh dấu tín hiệu (vd 🎯, 🚀, ⚠️) lên biểu đồ |
| `draws_fib_retracement` | Thao tác UI | Vẽ Fibonacci thoái lui 2 điểm neo với mức & màu tùy chỉnh |
| `draws_fib_extension` | Thao tác UI | Vẽ Fibonacci mở rộng theo xu hướng 3 điểm neo |
| `draws_fib_time_zones` | Thao tác UI | Vẽ các đường chu kỳ thời gian Fibonacci dọc |
| `draws_fib_fan` | Thao tác UI | Vẽ quạt kháng cự tốc độ Fibonacci |
| `draws_fib_channel` | Thao tác UI | Vẽ kênh Fibonacci song song 3 điểm |
| `draws_ellipse` | Thao tác UI | Vẽ hình elip/tròn theo khung bao 2 điểm |
| `draws_triangle` | Thao tác UI | Vẽ tam giác khép kín 3 đỉnh |
| `draws_arrow` | Thao tác UI | Vẽ mũi tên định hướng từ điểm đầu tới điểm cuối |
| `draws_measurement` | Thao tác UI | Vẽ thước đo biến động giá, phần trăm và số thanh nến |
| `draws_position` | Thao tác UI | Vẽ hộp dự phóng vị thế Long hoặc Short kèm vùng TP/SL, `AccountSize`, `RiskPercent`, tỷ lệ `R:R` và khối lượng khuyến nghị (`Qty`) |
| `draws_volume_profile` | Thao tác UI | Vẽ Fixed Range Volume Profile (`FRVP`) qua khoảng thời gian/số nến chỉ định và trả về ngay `POC`, `VAH`, `VAL`, `TotalVolume` |
| `draws_modify` | Thao tác UI | Chỉnh sửa tọa độ, màu sắc, kiểu nét, chữ, `targetIndicatorId`, thông số Position/FRVP hoặc trạng thái khóa của hình vẽ có sẵn |
| `draws_remove` | Thao tác UI | Xóa một hình vẽ cụ thể theo ID |
| `draws_clear` | Thao tác UI | Xóa hàng loạt hình vẽ (`aiOnly=true` giữ lại nét vẽ thủ công của người dùng) |
| `draws_lock_all` | Thao tác UI | Khóa toàn bộ hình vẽ và bật nút Khóa trên thanh công cụ |
| `draws_unlock_all` | Thao tác UI | Mở khóa toàn bộ hình vẽ và tắt nút Khóa trên thanh công cụ |
| `draws_set_lock_state` | Thao tác UI | Đặt trực tiếp trạng thái khóa toàn bộ hình vẽ |
| `draws_hide_all` | Thao tác UI | Ẩn toàn bộ hình vẽ trên biểu đồ |
| `draws_show_all` | Thao tác UI | Hiện lại toàn bộ hình vẽ trên biểu đồ |

### 5.2 Chỉ báo Kỹ thuật (`indicators_*` — 10 tools)
| Tên Tool | Loại | Mô tả |
|---|---|---|
| `indicators_list_available` | Chỉ đọc | Liệt kê tất cả chỉ báo tích hợp & plugin tùy biến kèm tham số |
| `indicators_add` | Thao tác UI | Gắn chỉ báo tích hợp (`SMA`, `EMA`, `VWMA`, `RSI`, `MACD`, `BANDS`, `ATR`, `SUPERTREND`, `STOCHASTIC`, `OBV`) |
| `indicators_add_custom` | Thao tác UI | Gắn chỉ báo từ plugin ngoài đã nạp |
| `indicators_modify` | Thao tác UI | Cập nhật tham số, màu, độ dày, kiểu đường, mức tham chiếu, vùng tô hoặc hiển thị |
| `indicators_remove` | Thao tác UI | Gỡ một chỉ báo theo ID |
| `indicators_clear` | Thao tác UI | Xóa chỉ báo (`aiOnly=true` chỉ xóa chỉ báo do AI thêm) |
| `indicators_get_chart` | Chỉ đọc | Lấy danh sách chỉ báo đang gắn trên biểu đồ |
| `indicators_list_session` | Chỉ đọc | Liệt kê chỉ báo đã đăng ký của một session ID *(chỉ trên Stdio CLI)* |
| `indicators_get_value` | Chỉ đọc | Đọc giá trị mới nhất hoặc lùi nến (`shift=0,1,...`) của một buffer chỉ báo |
| `indicators_get_buffer_range` | Chỉ đọc | Lấy chuỗi giá trị lịch sử đã tính của một buffer chỉ báo |

### 5.3 Điều hướng, Thu phóng & Bar Replay (`chart_*` — 16 tools)
| Tên Tool | Loại | Mô tả |
|---|---|---|
| `chart_get_zoom_state` | Chỉ đọc | Xem độ rộng nến, số nến hiển thị và vùng thời gian/giá hiện tại |
| `chart_zoom_in` | Thao tác UI | Phóng to nến trên biểu đồ |
| `chart_zoom_out` | Thao tác UI | Thu nhỏ nến để xem nhiều thanh hơn |
| `chart_reset_zoom` | Thao tác UI | Đặt lại mức thu phóng và cuộn về mặc định |
| `chart_set_zoom` | Thao tác UI | Đặt độ rộng nến chính xác (`2.0–50.0`) hoặc hệ số nhân `zoomFactor` |
| `chart_zoom_to_range` | Thao tác UI | Thu phóng theo số lượng `visibleCandles` hoặc khoảng `[startTime, endTime]` |
| `chart_zoom_to_area` | Thao tác UI | Phóng to vào vùng bao 2D theo thời gian và mức giá |
| `chart_set_price_scale` | Thao tác UI | Đặt giới hạn trục giá thủ công hoặc bật/tắt tự động co giãn |
| `chart_reset_price_scale` | Thao tác UI | Khôi phục tự động co giãn trục giá dọc |
| `chart_scroll` | Thao tác UI | Cuộn ngang theo số lượng nến, tới mốc thời gian hoặc về đầu/cuối |
| `chart_switch_timeframe` | Thao tác UI | Chuyển khung thời gian biểu đồ (`1m`, `3m`, `5m`, `15m`, `30m`, `1h`, `2h`, `4h`, `6h`, `12h`, `1d`, `1w`) |
| `chart_get_overlay_state` | Chỉ đọc | Xem trạng thái hiển thị & cấu hình lớp phủ (`VRVP`, `SVP`, đường giá hiện tại, tooltip, chỉ báo, hình vẽ) |
| `chart_set_overlay_visibility` | Thao tác UI | Bật/tắt và cấu hình lớp phủ biểu đồ (`showVolumeProfile`, `showSessionVolumeProfile`, `vrvpRowCount`, `vrvpValueAreaPercent`, đường giá, tooltip, chỉ báo, hình vẽ) |
| `chart_replay_get_state` | Chỉ đọc | Đọc trạng thái Bar Replay hiện tại (`isActive`, `isPlaying`, `speed`, `currentIndex`, `visibleBars`, `totalLiveBars`, `remainingBars`, `currentCandle` OHLCV) |
| `chart_replay_start` | Thao tác UI | Bật hoặc dời mốc cắt Bar Replay theo số nến lùi `lookbackBars`, mốc UTC `startTime`, hoặc chỉ số `barIndex` |
| `chart_replay_control` | Thao tác UI | Điều khiển phiên Replay (`step_forward`, `step_backward`, `play`, `pause`, `set_speed`, `exit`) với `steps` và `speed` (`0.5×–10×` bước `0.5×`) |

:::info Bảo Vệ Chống Nhìn Trộm Tương Lai Khi Chạy Bar Replay (Zero-Lookahead Guard)
Khi **Bar Replay** đang kích hoạt trên biểu đồ, hệ thống tự động khóa các công cụ phân tích AI và MCP theo mốc thời gian quá khứ:
- **Dữ liệu được kẹp đúng mốc quá khứ**: `market_get_ticker`, `market_get_candles`, `market_get_candles_from_time` (kể cả khi hỏi đa khung giờ như H4/D1 lúc đang Replay H1), `market_get_volume_profile`, `draws_volume_profile`, `market_get_sentiment_ratios`, `market_get_funding_rate`, `indicators_*`, `intel_get_volatility_metrics`, `intel_get_fear_greed_index` và `intel_get_crypto_news` chỉ trả dữ liệu từ mốc cắt trở về trước (nến khung lớn đang chạy dở được tổng hợp thuần từ các nến quá khứ, không chứa tick tương lai).
- **Nguồn chỉ có dữ liệu hiện tại được tạm khóa**: `market_get_order_book`, `market_get_open_interest`, `intel_get_global_overview`, `intel_get_coin_fundamentals`, `intel_search_web`, `screener_run` và `heatmap_get_*` được chặn tự động trong lúc biểu đồ đang Replay để giá live và biến động 24h hiện tại không làm lộ kết quả tương lai khi trader hoặc AI học phân tích.
:::

### 5.4 Dữ liệu Thị trường (`market_*` — 9 tools)
| Tên Tool | Loại | Mô tả |
|---|---|---|
| `market_get_instruments` | Chỉ đọc | Tra cứu cặp giao dịch và thông số hợp đồng từ cache catalog |
| `market_get_ticker` | Chỉ đọc | Lấy giá khớp gần nhất, bid/ask, cao/thấp 24h và khối lượng |
| `market_get_candles` | Chỉ đọc | Lấy chuỗi nến OHLCV gần nhất cho cặp tiền & khung thời gian |
| `market_get_candles_from_time` | Chỉ đọc | Lấy tối đa 300 nến OHLCV lịch sử kết thúc tại mốc ISO 8601 `endTime` |
| `market_get_funding_rate` | Chỉ đọc | Lấy funding rate hiện tại và dự kiến của hợp đồng vĩnh cửu |
| `market_get_open_interest` | Chỉ đọc | Lấy khối lượng hợp đồng mở (OI) hiện tại |
| `market_get_sentiment_ratios` | Chỉ đọc | Lấy tỷ lệ Long/Short và tỷ lệ khối lượng Taker Mua/Bán |
| `market_get_order_book` | Chỉ đọc | Lấy độ sâu sổ lệnh L2, chênh lệch spread và thanh khoản |
| `market_get_volume_profile` | Chỉ đọc | Tính Volume Profile (`POC`, `VAH`, `VAL`, Up/Down `DeltaVolume`, Top 5 cụm thanh khoản `HVN`/`LVN` và mảng `Rows`) theo vùng nhìn hiện tại, `lookbackBars` hoặc `[startTime..endTime]` |

### 5.5 Dữ liệu Thông minh & Tin tức (`intel_*` — 7 tools)
| Tên Tool | Loại | Mô tả |
|---|---|---|
| `intel_get_fear_greed_index` | Chỉ đọc | Lấy lịch sử chỉ số Sợ hãi & Tham lam (`1–30` ngày) |
| `intel_get_global_overview` | Chỉ đọc | Lấy tổng vốn hóa thị trường, khối lượng 24h, BTC.D và ETH.D |
| `intel_get_volatility_metrics` | Chỉ đọc | Tính biến động lịch sử (HV %), ATR và biên độ dao động 24h % |
| `intel_get_coin_fundamentals` | Chỉ đọc | Xem thứ hạng, vốn hóa, nguồn cung và thông số cơ bản của coin |
| `intel_get_crypto_news` | Chỉ đọc | Lấy các dòng tin tức crypto mới nhất kèm đánh giá cảm xúc |
| `intel_get_news_article_content` | Chỉ đọc | Trích xuất toàn văn nội dung từ URL bài báo crypto |
| `intel_search_web` | Chỉ đọc | Tìm kiếm web bên ngoài để điều tra tin tức vĩ mô hoặc sự kiện dự án |

### 5.6 Bàn làm việc, Tài khoản & Thông báo (`workspace_*`, `accounts_*`, `notify_*` — 18 tools)
| Tên Tool | Loại | Mô tả |
|---|---|---|
| `workspace_list_tabs` | Chỉ đọc | Liệt kê tất cả tab làm việc (`tabId`, tiêu đề, trạng thái ghim, chế độ lưới grid, danh sách chart con, trạng thái active) |
| `workspace_switch_tab` | Thao tác UI | Chuyển tab làm việc đang active theo `tabId`, tiêu đề hoặc số thứ tự tab (1-based) |
| `workspace_create_tab` | Thao tác UI | Mở một tab làm việc mới kèm tùy chọn `symbol`, `exchange`, `timeframe` và `title` |
| `workspace_close_tab` | Thao tác UI | Đóng một tab làm việc theo `tabId`, số thứ tự hoặc tiêu đề (tab đã ghim cần `force=true`; từ chối đóng tab cuối cùng) |
| `workspace_close_tabs` | Thao tác UI | Đóng hàng loạt tab theo phạm vi (`all`, `others`, `left`, `right`, `by_kind`, `by_ids`), tự bảo vệ tab đã ghim và tạo tab mặc định sạch nếu đóng hết |
| `workspace_rename_tab` | Thao tác UI | Đặt hoặc xóa tiêu đề tùy chỉnh cho tab làm việc (truyền rỗng/null để khôi phục tiêu đề tự động) |
| `workspace_duplicate_tab` | Thao tác UI | Nhân bản một tab làm việc (Biểu đồ, Screener hoặc Heatmap) giữ nguyên bố cục, chỉ báo, nét vẽ và cấu hình |
| `workspace_pin_tab` | Thao tác UI | Ghim hoặc bỏ ghim tab làm việc (tab đã ghim giữ ở bên trái và được bảo vệ khỏi đóng nhầm / đóng hàng loạt) |
| `workspace_move_tab` | Thao tác UI | Sắp xếp lại vị trí tab trong nhóm đã ghim / chưa ghim theo `targetIndex` (1-based) hoặc `direction` (`left`, `right`, `first`, `last`) |
| `workspace_reopen_closed_tab` | Thao tác UI | Mở lại tab làm việc vừa đóng gần nhất từ lịch sử phiên hiện tại |
| `workspace_set_layout` | Thao tác UI | Đổi bố cục lưới của tab active (`Single`, `SplitVertical`, `SplitHorizontal`, `Grid3`, `Grid2x2`) |
| `workspace_switch_symbol` | Thao tác UI | Đổi cặp giao dịch (`symbol`) và tùy chọn chuyển đổi sàn cung cấp dữ liệu trong nhóm sàn hỗ trợ ngay trên phiên biểu đồ hiện tại |
| `workspace_list_sessions` | Chỉ đọc | Liệt kê tất cả phiên biểu đồ đang mở trên toàn bộ tab (`sessionId`, sàn, cặp tiền, khung thời gian, tiêu đề tab) |
| `workspace_get_session_snapshot` | Chỉ đọc | Lấy snapshot tổng hợp gồm phiên, chỉ báo đang gắn và trạng thái zoom *(chỉ có trên HTTP / AI Copilot)* |
| `accounts_list` | Chỉ đọc | Liệt kê danh sách tài khoản AI đã cấu hình *(chỉ có trên HTTP / AI Copilot)* |
| `accounts_get_active` | Chỉ đọc | Lấy thông tin tài khoản AI đang kích hoạt *(chỉ có trên HTTP / AI Copilot)* |
| `accounts_switch_active` | Đổi trạng thái | Chuyển tài khoản AI đang dùng theo tên hoặc ID *(chỉ có trên HTTP / AI Copilot)* |
| `notify_send` | Thông báo | Gửi cảnh báo lên thanh trạng thái và kênh Telegram Bot định dạng HTML |

### 5.7 Cảnh Báo Giá & Chỉ Báo Kỹ Thuật (`alerts_*` — 7 tools)
| Tên Tool | Loại | Mô tả |
|---|---|---|
| `alerts_list` | Chỉ đọc | Liệt kê cảnh báo giá & cảnh báo chỉ báo kỹ thuật đã lưu (lọc theo `exchange`, `symbol`, `status`, `search`), kèm giá hiện tại, `%` khoảng cách và giá trị chỉ báo live *(dùng được trong `/schedule`)* |
| `alerts_get_history` | Chỉ đọc | Xem lịch sử các lần cảnh báo giá và chỉ báo đã kích hoạt gần nhất *(dùng được trong `/schedule`)* |
| `alerts_create` | Đổi trạng thái | Tạo mới cảnh báo giá (`targetPrice` / `offsetPercent`) hoặc **Cảnh báo Chỉ báo Kỹ thuật** (`kind="Indicator"`, `indicatorId`, `timeFrame`, `comparisonMode`, `evaluationTiming`, `targetValue`, `secondaryIndicatorId`), tự điền cặp/sàn/khung giờ theo biểu đồ đang mở |
| `alerts_modify` | Đổi trạng thái | Sửa giá/ngưỡng mục tiêu (hoặc `%` lệch), tham số/khung giờ chỉ báo, điều kiện, cooldown lặp, màu đường, ẩn/hiện đường trên biểu đồ (`isVisibleOnChart`), ghi chú hoặc kênh thông báo |
| `alerts_set_status` | Đổi trạng thái | Đổi trạng thái cảnh báo: `pause` (tạm dừng), `resume` (bật lại) hoặc `rearm` (kích hoạt lại) |
| `alerts_remove` | Đổi trạng thái | Xóa vĩnh viễn 1 cảnh báo giá theo ID |
| `alerts_clear` | Đổi trạng thái | Dọn sạch các cảnh báo đã hoàn tất (`completed`), lịch sử kích hoạt (`history`) hoặc toàn bộ (`all`) |

### 5.8 Bộ Lọc Coin (`screener_*` — 12 tools)
| Tên Tool | Loại | Mô tả |
|---|---|---|
| `screener_get_capabilities` | Chỉ đọc | Khám phá danh sách sàn đang bật, loại thị trường (`Spot` / `LinearPerpetual`), khung thời gian, trường dữ liệu, toán tử so sánh, chỉ báo đã đăng ký và giới hạn quét |
| `screener_validate_conditions` | Chỉ đọc | Kiểm tra tính hợp lệ của cây điều kiện `AND`/`OR` cục bộ mà không gọi API sàn, trả về mô tả chuẩn hóa, số nến warmup và ước lượng chi phí gọi API |
| `screener_run` | Chỉ đọc (Quét) | Thực thi phiên quét 2 giai đoạn từ điều kiện trực tiếp hoặc `presetId` đã lưu, trả về `scanId` cùng trang kết quả đầu tiên (kiểm soát đồng thời & phân trang giới hạn) |
| `screener_get_scan_status` | Chỉ đọc | Kiểm tra tiến độ, phần trăm hoàn thành và số cặp coin khớp của một phiên `scanId` |
| `screener_get_results` | Chỉ đọc | Lấy trang kết quả đã sắp xếp (tối đa `50` dòng/trang) kèm thống kê tổng hợp cho phiên `scanId` đã hoàn tất |
| `screener_cancel_scan` | Chỉ đọc (Điều khiển) | Hủy một phiên quét Crypto Screener đang chạy theo `scanId` |
| `screener_explain_symbol` | Chỉ đọc | Giải thích chi tiết vì sao một cặp coin đạt hoặc không đạt từng điều kiện dựa trên giá và giá trị chỉ báo đo được thực tế |
| `screener_compare_symbols` | Chỉ đọc | So sánh trực tiếp 2 đến 10 cặp coin trong cùng phiên quét theo chỉ số thị trường, giá trị chỉ báo và cặp dẫn đầu từng tiêu chí |
| `screener_list_presets` | Chỉ đọc | Liệt kê các preset mẫu có sẵn và preset do người dùng tự lưu (tùy chọn kèm cây điều kiện chi tiết) |
| `screener_save_preset` | Đổi trạng thái (`confirm=true`) | Tạo mới hoặc cập nhật preset Screener lưu trên máy — bắt buộc có xác nhận từ người dùng (`confirm=true`) |
| `screener_delete_preset` | Đổi trạng thái (`confirm=true`) | Xóa vĩnh viễn preset do người dùng tự lưu theo ID (bảo vệ preset mẫu) — bắt buộc có xác nhận (`confirm=true`) |
| `screener_apply_to_workspace` | Thao tác UI | Mở hoặc cập nhật tab Crypto Screener trong PTView theo cấu hình và kết quả `scanId` vừa quét |

### 5.9 Bản Đồ Nhiệt Thị Trường (`heatmap_*` — 4 tools)
| Tên Tool | Loại | Mô tả |
|---|---|---|
| `heatmap_get_snapshot` | Chỉ đọc | Lấy snapshot Bản đồ nhiệt thị trường đã chuẩn hóa và phân trang (`1–100`/trang) qua nhiều sàn Spot/Futures kèm hiệu suất chuẩn xác khung `1H`/`4H`/`24H`/`7D` |
| `heatmap_get_summary` | Chỉ đọc | Trả về thống kê độ rộng thị trường (`Advancing`, `Declining`, `Unchanged`, `AdvanceDeclineRatio`), biến động trung bình/trung vị/theo trọng số volume, phân bổ theo sàn và cờ `SectorMetadataAvailable` |
| `heatmap_get_leaders` | Chỉ đọc | Liệt kê top dẫn đầu theo `TopGainers`, `TopLosers`, `HighestVolume` và biến động `VolumeChangePercent` mạnh nhất |
| `heatmap_apply_to_workspace` | Thao tác UI | Mở, chuyển tới hoặc cập nhật tab Bản đồ nhiệt Thị trường trong PTView theo sàn, loại thị trường, khung giờ và chỉ số màu/kích thước được yêu cầu |

![Phân tích độ rộng thị trường trên Market Heatmap cùng AI Copilot và các công cụ MCP heatmap_*](/img/screenshots/market-heatmap-ai.png)

### 5.10 Giao Dịch Giả Lập, Thi Quỹ Prop-Firm & Auto-Backtester (`paper_*` — 11 tools)
| Tên Tool | Loại | Mô tả |
|---|---|---|
| `paper_list_accounts` | Chỉ đọc | Liệt kê tất cả tài khoản Paper Trading ảo (`Live`, `Replay`, `PropChallenge`) kèm số dư, equity, số lượng vị thế mở, lệnh chờ, lệnh đóng và lịch sử lệnh |
| `paper_get_account` | Chỉ đọc | Xem số dư, equity, tiến độ thi quỹ Prop-Firm Challenge, vị thế đang mở (`MFE/MAE`) và lệnh chờ của tài khoản ảo (hỗ trợ lọc theo `symbol`, `exchange`, `marketType`) |
| `paper_list_order_history` | Chỉ đọc | Liệt kê lịch sử lệnh ảo đã kết thúc (`Filled`, `Cancelled`, `Rejected`, `Expired`) kèm giá khớp, phí, lý do từ chối, thẻ setup, bộ lọc và phân trang (`offset`/`limit`) |
| `paper_list_journal` | Chỉ đọc | Truy vấn lịch sử Nhật ký Giao dịch ảo kèm `R-Multiple`, `MFE/MAE`, `Capture Efficiency %`, `TradingSession`, `SetupTags` và `EmotionTag` (hỗ trợ lọc theo cặp tiền, sàn, chiều lệnh, setup tag, khoảng thời gian và phân trang) |
| `paper_get_analytics` | Chỉ đọc | Tính toán thống kê hiệu suất định lượng (`Win Rate`, `Profit Factor`, `Expectancy`, `Max Drawdown`, `Average MFE/MAE`, số lệnh lãi quay đầu thành lỗ, và phân tích theo Phiên Á/Âu/Mỹ, Setup Tag, Symbol) |
| `paper_place_order` | Giả lập | Đặt lệnh ảo `Market`, `Limit`, hoặc `StopMarket` kèm tự tính khối lượng theo `% Risk`, `StopLoss`, `TakeProfit`, và chốt lời từng phần `TP1` + Auto-Breakeven *(tôn trọng Zero-Lookahead Guard khi bật Bar Replay)* |
| `paper_modify_tpsl` | Giả lập | Chỉnh sửa `StopLoss`, `TakeProfit`, `TrailingStopBps`, hoặc dời SL về hòa vốn (`moveToBreakeven: true`) |
| `paper_close_position` | Giả lập | Đóng một phần (`25%`, `50%`) hoặc toàn bộ (`100%`) vị thế ảo đang mở, hoặc hủy lệnh chờ |
| `paper_configure_account` | Giả lập | Tạo mới hoặc cấu hình tài khoản Paper / tài khoản **Thi Quỹ Prop-Firm Challenge** (`MaxDailyLossPercent`, `MaxDrawdownPercent`, `ProfitTargetPercent`, `MinTradingDays`) |
| `paper_reset_account` | Giả lập (`confirm=true`) | Khôi phục tài khoản ảo về số dư ban đầu và xóa lịch sử lệnh — bắt buộc `confirm=true` |
| `paper_run_strategy_backtest` | Backtest | Chạy tự động chiến lược giao cắt EMA + quản trị vốn R-Multiple trên toàn bộ lịch sử nến của biểu đồ hiện tại và trả về báo cáo phân tích định lượng |

### 5.11 Strategy Lab & Vận Hành Bot 24/7 (`strategy_*`, `execution_*` — 14 tools)
| Tên Tool | Loại | Mô tả |
|---|---|---|
| `component_catalog_inspect` | Chỉ đọc | Tra cứu toàn bộ Chiến lược, Chỉ báo, khối Sizing/Risk/Regime và Bộ định dạng Webhook kèm JSON Parameter Schema |
| `strategy_list` | Chỉ đọc | Liệt kê tất cả chiến lược C# tích hợp & plugin ngoài trong Strategy Lab cùng tham số mặc định và khóa tối ưu |
| `strategy_run_backtest` | Backtest | Chạy backtest Strategy Lab thực tế (Bar Magnifier, trượt giá ATR, phí funding, đa khung chống nhìn trước), lưu dữ liệu phiên xuống đĩa và trả về bộ chỉ số định lượng + `runId` |
| `strategy_run_portfolio_backtest` | Backtest | Chạy backtest Danh mục đa coin tối đa 20 cặp tiền kèm đóng góp lãi/lỗ, Sharpe, drawdown từng đồng coin và `runId` |
| `strategy_list_backtest_runs` | Chỉ đọc | Liệt kê các phiên Backtest đơn cặp và Danh mục gần đây đồng bộ giữa giao diện Strategy Lab, lệnh gọi MCP và lịch sử đã lưu trên ổ đĩa (lọc theo `strategyId`, `symbol`, `origin`) |
| `strategy_get_backtest_details` | Chỉ đọc | Truy xuất chi tiết bất kỳ phiên Backtest nào (từ UI, MCP hay ổ đĩa): danh sách lệnh đóng, lịch sử đặt/khớp lệnh, vị thế/lệnh chờ còn lại, đường cong vốn và nhật ký chiến lược (có lọc & phân trang) |
| `strategy_get_metrics_and_drift` | Chỉ đọc | Đọc chỉ số định lượng Backtest và đánh giá Độ lệch Thực tế (Reality Drift) & mức sẵn sàng của Bot Live so với mốc gốc |
| `strategy_optimize` | Tối ưu hóa | Quét Grid Search song song trên các tham số tối ưu kèm tùy chọn kiểm định Walk-Forward (`WFE %`) |
| `strategy_run_monte_carlo` | Mô phỏng | Chạy Monte Carlo Bootstrap theo seed cố định trả về dải vốn `P5/P50/P95`, Risk of Ruin % và xác suất vượt quỹ Prop-Firm % |
| `execution_get_policy` | Chỉ đọc | Kiểm tra quyền khả dụng theo khu vực và trạng thái bật/tắt người dùng trên 4 kênh `Paper`, `SignalWebhook`, `ExchangeTestnet`, `ExchangeMainnet` |
| `execution_manage_bot` | Đổi trạng thái *(Cần xác nhận nếu ngoài Paper)* | Quản lý vòng đời Bot 24/7 (`status`, `start`, `pause`, `resume`, `stop`, `hot_update`, `panic_stop_all`); trạng thái `status` kèm vốn phân bổ, đòn bẩy, PnL tạm tính và số vị thế/lệnh chờ |
| `execution_get_bot_details` | Chỉ đọc | Xem chi tiết trạng thái danh mục của một hoặc tất cả Bot đang chạy: số dư, vị thế mở, lệnh chờ, lịch sử đóng lệnh, khớp lệnh thực từ sàn, đường cong vốn và báo cáo đối soát lệch vị thế giữa sổ dự phòng với sàn thật |
| `execution_get_health_and_logs` | Chỉ đọc | Xem sức khỏe Worker 24/7 (độ trễ, lệnh chấp nhận/từ chối, độ trễ dữ liệu, lỗi liên tiếp) và nhật ký Kiểm toán đã che bí mật |
| `execution_get_bot_logs` | Chỉ đọc | Truy vấn **Nhật ký Bot đã lưu trên đĩa (đã che bí mật)** lọc theo `botId`, `minLevel` (`Debug`/`Info`/`Warning`/`Error`), `category` (`Strategy`, `Signal`, `Order`, `Position`, `Account`, `Trade`, `Connection`, `Funding`, `Telegram`, `System`, `Exception`), `searchText` và `limit` — bao gồm `BarIndex` và chi tiết StackTrace lỗi |

### 5.12 Danh Mục Sàn Giao Dịch Live & Testnet (`exchange_*` — 3 tools Chỉ Đọc)
| Tên Tool | Loại | Mô tả |
|---|---|---|
| `exchange_list_profiles` | Chỉ đọc | Liệt kê các hồ sơ API sàn BYOK đã xác thực trong Kho khóa cục bộ (chỉ trả metadata an toàn — khóa đã che, sàn, môi trường, chế độ `ReadOnly`/`TradeOnly` và trạng thái cho phép AI đọc; tuyệt đối không lộ khóa bí mật) |
| `exchange_get_account_state` | Chỉ đọc | Đọc trực tiếp số dư tài sản, vị thế đang mở và lệnh đang chờ từ tài khoản sàn Testnet/Demo hoặc Mainnet (hỗ trợ cả khóa Read-Only lẫn Trade-Only; ưu tiên cache trực tuyến khi đang kết nối hoặc gọi REST với bộ đệm 5 giây) |
| `exchange_list_history` | Chỉ đọc | Đọc lịch sử lệnh đã khớp/đã hủy và lịch sử khớp lệnh chi tiết (fills) trực tiếp từ tài khoản sàn Testnet/Demo hoặc Mainnet (hỗ trợ lọc theo cặp tiền, loại thị trường, khoảng thời gian và giới hạn số dòng) |

:::tip Cách Bật Quyền Đọc Sàn An Toàn Cho AI/MCP
1. Tại **Cài đặt → Chiến lược & Thực thi → Kho Khóa API Sàn BYOK**, bạn có thể lưu riêng API Key **Chỉ Đọc (Read-Only)** (tắt Rút tiền, tắt Chuyển khoản, tắt Giao dịch) chỉ để theo dõi danh mục và cho AI phân tích — PTView tự động chặn khóa Read-Only khỏi mọi thao tác đặt lệnh của Bot.
2. Bật/tắt quyền đọc của AI/MCP bất cứ lúc nào tại **Cài đặt → Kho Khóa API Sàn BYOK** hoặc **Cài đặt AI → MCP (AI agent)**:
   - **Cho phép AI/MCP đọc tài khoản sàn Testnet/Demo**: Mặc định **BẬT**.
   - **Cho phép AI/MCP đọc tài khoản sàn Mainnet/Live (Chỉ đọc)**: Mặc định **TẮT** — chỉ chủ động bật khi bạn muốn AI/MCP kiểm tra số dư, vị thế hoặc lịch sử khớp lệnh thật.
:::


