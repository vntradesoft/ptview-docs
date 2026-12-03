---
sidebar_position: 5
title: AI Copilot & Lệnh Chat
---

# Trợ Lý AI Copilot & Lệnh Chat Nhanh

PTView tích hợp sẵn **AI Copilot** (<kbd>Ctrl</kbd> + <kbd>J</kbd>) ngay bên cạnh biểu đồ, giúp bạn phân tích cấu trúc giá, gắn chỉ báo, vẽ vùng hỗ trợ/kháng cự và đặt lịch theo dõi thị trường hoàn toàn bằng tiếng Việt hoặc tiếng Anh tự nhiên.

![Giao Diện AI Copilot Trên PTView](/img/screenshots/ai-copilot.png)

:::note Mặc Định An Toàn — Dữ Liệu Công Khai, Mô Phỏng Paper & Bắt Buộc Phê Duyệt (Human Approval)
Theo mặc định, AI Copilot chỉ dùng dữ liệu thị trường công khai, vẽ/chú thích biểu đồ và sổ cái **Paper Trading** giả lập 100% cục bộ (`paper_*`) mà **không cần API key sàn**. Nếu bạn chủ động bật **Kho Khóa BYOK Cục Bộ (Windows DPAPI)** trong **Bot Console / Cài đặt**, các công cụ `exchange_*` hoàn toàn ở chế độ **chỉ đọc** (bắt buộc kiểm tra **Cấm quyền Rút tiền / Zero-Withdraw**, mặc định TẮT đọc Mainnet), và mọi thao tác bot ngoài Paper qua `execution_manage_bot` (`SignalWebhook`, `Testnet`, `Mainnet`) luôn yêu cầu người dùng bấm **Phê duyệt trực tiếp (Human Approval)**.
:::

:::warning Giới Hạn AI & Miễn Trừ Rủi Ro
Mô hình AI có thể phát sinh sai số ("ảo giác") hoặc nhận định sai cấu trúc thị trường. Luôn tự kiểm chứng độc lập trước khi giao dịch — xem chi tiết tại [Miễn Trừ Rủi Ro Giao Dịch & AI Copilot](../legal/risk-and-ai-disclaimer.md).
:::

---

## 1. Cách Gắn API Key AI Lần Đầu (3 Bước Đơn Giản)

PTView theo mô hình **Bring Your Own Key (BYOK)** — bạn có thể dùng gói miễn phí từ Google hoặc chạy AI cục bộ hoàn toàn miễn phí trên máy:

1. Nếu chưa thêm tài khoản nào, khung **AI Copilot** sẽ hiển thị nút **Cấu hình tài khoản AI** để mở nhanh **Tools → AI Settings → AI Accounts**.
2. Bấm **Add Account**, chọn nhà cung cấp và dán API Key của bạn:
   - **Google Gemini (Có gói miễn phí)**: Tạo key miễn phí tại [Google AI Studio](https://aistudio.google.com/apikey), chọn model `gemini-2.5-flash`.
   - **OpenAI / DeepSeek / OpenRouter / Anthropic**: Chọn nhà cung cấp, dán API Key và chọn model.
   - **Ollama (Miễn phí & Offline 100%)**: Chạy `ollama serve` trên máy, điền URL `http://localhost:11434/v1` và chọn model đã tải.
3. Bấm **Test Connection** → **Save**. Bạn có thể thêm nhiều tài khoản để PTView tự động chuyển dự phòng (failover) nếu 1 key hết hạn mức.

![Hộp Thoại Cài Đặt AI Settings](/img/screenshots/ai-settings.png)

:::tip Hướng Dẫn Chi Tiết Từng Bước
- Chưa có API key? Xem **[Đăng Ký & Gắn API Key AI](./ai-api-keys-setup.md)** (chi tiết từng bước từ Google AI Studio, OpenAI, DeepSeek, OpenRouter tới Ollama offline).
- Muốn nhận cảnh báo về điện thoại? Xem **[Tạo & Gắn Bot Telegram](./telegram-bot-setup.md)**.
:::

---

## 2. Luồng Hoạt Động Giữa AI Copilot & Biểu Đồ

![Ảnh Động AI Copilot Tương Tác Biểu Đồ & Xoay Vòng Đa Tài Khoản](/img/screenshots/ai-copilot-demo.gif)

```mermaid
sequenceDiagram
    participant User as Trader
    participant AI as AI Copilot
    participant Tools as MCP Tools (139)
    participant Chart as Biểu Đồ PTView

    User->>AI: "Đánh dấu vùng hỗ trợ quanh 64,500 và chuyển sang H1"
    AI->>Tools: draws_rectangle_zone(y1=64200, y2=64600)
    Tools->>Chart: Vẽ khung vùng giá trên biểu đồ
    AI->>Tools: chart_switch_timeframe(timeframe="1h")
    Tools->>Chart: Chuyển khung H1 và tải nến
    AI->>User: "Đã chuyển sang H1 và đánh dấu vùng hỗ trợ 64,200 - 64,600."
```

---

## 3. Các Tính Năng Tiện Ích Trong Khung Chat

### Nhận Biết Bàn Làm Việc & Khóa Ngữ Cảnh Tự Động
AI tự động bám theo toàn bộ ngữ cảnh tab làm việc và biểu đồ bạn đang mở:
- **Nhận diện Tab & Bố Cục Lưới**: AI biết bạn đang đứng ở tab nào (ví dụ `Tab 1/3: "BTC MTF"`, `Lưới: SplitVertical, 2 biểu đồ`) và có thể đổi trực tiếp cặp giao dịch/sàn trong danh sách sàn đang bật trên biểu đồ hiện tại, chuyển tab, tạo tab mới hoặc đổi layout theo yêu cầu tự nhiên.
- **Khóa Symbol (Bật)**: Bạn chỉ cần hỏi *"RSI hiện tại bao nhiêu?"* mà không cần gõ lặp lại `BTC/USDT`.
- **Khóa Timeframe (Bật)**: Mặc định phân tích khung giờ đang mở; bỏ tick nếu muốn AI đọc đa khung (`15m`, `1h`, `4h`, `1d`).

### Thanh Công Cụ Khung Chat: Menu `+`, Chọn Model & Thống Kê Token Tháng
Ngay dưới ô nhập chat, bạn có thể thao tác nhanh mà không cần rời khung trò chuyện:
- **Menu Hành Động Nhanh (`+`)**: Mở nhanh danh sách **Lệnh (`/`)**, **Đính kèm Ngữ cảnh (`@` — như `@chart`, `@orderbook`, `@vrvp`, `@svp`, `@replay`, `@paper`, `@FixedRangeVolumeProfile-1`, `@Position-1`, `@tab1`)**, **Công cụ MCP (`#` — đầy đủ 139 công cụ hoạt động thuộc bộ 140 công cụ trên 15 miền như `#market_get_candles`, `#market_get_volume_profile`, `#draws_volume_profile`, `#draws_position`, `#paper_get_account`, `#paper_place_order`, `#paper_list_order_history`, `#paper_run_strategy_backtest`, `#strategy_run_backtest`, `#execution_manage_bot`, `#exchange_get_balances`, `#chart_replay_start`, `#chart_replay_control`, `#indicators_add`, `#alerts_create`, `#screener_run`, `#heatmap_get_summary`)**, Mẫu Hỏi Nhanh (`⚡ Quick Ask` — tùy biến trong AI Settings → Quick Ask), và Khóa Ngữ Cảnh (Symbol / Timeframe Lock).
- **Chọn Nhanh Model (Model Picker)**: Bấm vào tên model ở chân ô nhập để đổi model ngay lập tức (hỗ trợ danh sách gợi ý sẵn lẫn tự động quét model từ API của nhà cung cấp).
- **Thống Kê Token Tháng (Monthly Usage)**: Bấm vào chỉ số token để xem tổng lượng token đã dùng trong tháng và chi tiết theo từng nhà cung cấp.

### Mẫu Hỏi Nhanh (`⚡ Quick Ask`)
Nhấn nút **`⚡`** trên thanh công cụ chat để mở **39 mẫu câu lệnh tích hợp sẵn** — bao phủ từ phân tích kỹ thuật, **Volume Profile (`POC`, `VAH/VAL`, `HVN/LVN`)**, **lên kèo Long/Short Position `R:R`**, **Bar Replay backtesting mù**, phái sinh (OI/funding/Long-Short), tự động gắn & quét chỉ báo, vẽ Fibonacci/vùng cung-cầu, Screener & Market Heatmap, đọc tin tức nóng, tổng quan workspace đến tạo & rà soát cảnh báo giá:
- **Tìm nhanh**: Lọc theo **Phạm vi** (*Không gian* / *Toàn cục* / *Tất cả*), **Nhóm** (*PTKT & Chart*, *Phái sinh*, *Chỉ báo*, *Vẽ Chart*, *Volume Profile*, *Screener & Heatmap*, *Tin & Dữ liệu*, *Không gian*, *Cảnh báo*), hoặc gõ từ khóa / tên `#tool` vào ô tìm kiếm.
- **Tùy biến riêng**: Tạo, sửa hoặc sắp xếp mẫu cá nhân trong **AI Settings → Quick Ask**; hỗ trợ biến `{symbol}` và `{timeframe}` để tự động điền theo biểu đồ đang mở.

### Theo Dõi Tự Động Theo Lịch (`/schedule`)
Hẹn AI tự kiểm tra thị trường định kỳ và gửi thông báo về **Telegram** hoặc thanh trạng thái:
- **Lặp vô hạn**: `/schedule every 15m kiểm tra RSI và các vùng hỗ trợ --notify`
- **Chạy N lần (`--repeat` / `xN`)**: `/schedule every 30m --repeat 3 theo dõi funding rate và OI`
- **Hẹn 1 lần (`in` / `once`)**: `/schedule in 10m kiểm tra đóng nến H4 --notify`
- **Quản lý lịch**: `/schedule list`, `/schedule run 1`, `/schedule pause all`, `/schedule resume all`, `/schedule cancel 1`

:::info An Toàn Khi Chạy Nền
Mọi tác vụ `/schedule` đều chạy ở **chế độ chỉ đọc (read-only)** — AI chỉ đọc giá, funding, chỉ báo và gửi cảnh báo, tuyệt đối không tự ý vẽ thêm hay đổi bố cục biểu đồ của bạn. Tùy chỉnh cấu hình scheduler tại **AI Settings → Common**.
:::

---

## 4. Bảng Tra Cứu Đầy Đủ 24 Lệnh `/`

Gõ `/` trong ô nhập chat để mở bảng gợi ý lệnh nhanh:

### Phân Tích Biểu Đồ & Volume Profile
| Lệnh | Viết Tắt | Chức Năng |
|---|---|---|
| `/vp [on\|off\|toggle\|svp\|draw\|position]` | `/vrvp`, `/frvp`, `/svp`, `/profile` | Bật/tắt VRVP hoặc SVP, tự động vẽ FRVP theo sóng, hoặc phân tích thanh khoản Volume Profile hợp lưu kèo Position |
| `/replay [bars\|step [n]\|back [n]\|play\|pause\|speed <x>\|cut\|coach\|off]` | `/bar-replay`, `/backtest` | Bật/điều khiển Bar Replay (`Alt+R`, hỗ trợ tua sâu tới `50.000` nến ở tốc độ `0.5×–10×`) hoặc nhờ AI phân tích không lộ dữ liệu tương lai |
| `/paper [status\|coach\|journal\|backtest\|challenge]` | `/paper-trade`, `/journal`, `/challenge` | Kiểm tra tài khoản Paper Trading ảo, phân tích hiệu suất `MFE/MAE` & kỷ luật `R-Multiple` trong Nhật ký, xem tiến độ thi quỹ Prop-Firm hoặc chạy nhanh Auto-Backtest |

:::info Backtest Mù & Chống Rò Rỉ Dữ Liệu Tương Lai (Zero-Lookahead)
Khi **Bar Replay** đang chạy trên biểu đồ, AI Copilot tự động khóa ngữ cảnh phân tích về đúng cây nến lịch sử tại mốc cắt (ngay cả khi bạn không gõ `@replay`). Mọi truy vấn nến đa khung giờ (`market_get_candles*`), Volume Profile (`market_get_volume_profile`, `draws_volume_profile`), chỉ báo (`indicators_*`), biến động (`intel_get_volatility_metrics`), funding rate lịch sử (`market_get_funding_rate`), Fear & Greed và tin tức đều được chặn ở mốc cắt Replay; các nguồn dữ liệu chỉ có giá hiện tại (`market_get_order_book`, `market_get_open_interest`, `intel_get_global_overview`, `intel_get_coin_fundamentals`, `intel_search_web`, Screener/Heatmap live) được tạm khóa để cả bạn và AI rèn luyện phân tích công tâm mà không lộ nến tương lai.
:::

### Quản Lý Phiên Chat & Lịch Hẹn
| Lệnh | Viết Tắt | Chức Năng |
|---|---|---|
| `/new` | `/n` | Tạo phiên chat mới |
| `/clear` | `/cls`, `/c` | Xóa sạch tin nhắn trong phiên hiện tại |
| `/resume [id\|title]` | `/open` | Quay lại một phiên chat cũ |
| `/rename <new_title>` | `/title` | Đổi tên phiên chat |
| `/delete` | `/del`, `/rm` | Xóa phiên chat hiện tại |
| `/export [md\|json] [path]` | `/save`, `/dump` | Xuất lịch sử chat ra Markdown hoặc JSON |
| `/compact [instructions]` | `/summarize` | Tóm tắt ngữ cảnh để tiết kiệm token |
| `/schedule [every\|in\|list\|run\|pause\|resume\|cancel]` | `/cron`, `/timer` | Lập lịch, tạm dừng, chạy thử hoặc hủy tác vụ AI chạy nền |

### Điều Khiển Phản Hồi & Thông Báo
| Lệnh | Viết Tắt | Chức Năng |
|---|---|---|
| `/stop` | `/abort`, `/cancel` | Dừng ngay quá trình AI đang trả lời |
| `/retry` | `/r`, `/regen` | Gửi lại yêu cầu vừa rồi |
| `/notify [on\|off\|status\|bot <alias>]` | `/telegram`, `/tg` | Bật/tắt hoặc kiểm tra kênh Telegram Bot |

### Công Cụ & Tự Động Duyệt
| Lệnh | Viết Tắt | Chức Năng |
|---|---|---|
| `/tools [filter]` | `/mcp` | Liệt kê toàn bộ 139 công cụ MCP hoạt động (bộ 140 công cụ trên 15 miền) hoặc lọc theo từ khóa |
| `/autoapprove [on\|off]` | `/approve` | Bật/tắt tự động duyệt các thao tác vẽ/chỉnh biểu đồ |

### Hệ Thống, Tài Khoản & Token
| Lệnh | Viết Tắt | Chức Năng |
|---|---|---|
| `/help [command]` | `/h`, `/?` | Xem hướng dẫn lệnh `/` |
| `/status` | `/info` | Xem tài khoản AI, model, biểu đồ và trạng thái Telegram |
| `/scope` | — | Xem cặp coin & khung giờ đang khóa |
| `/account [ai\|tele [target]]` | `/acc` | Xem hoặc đổi tài khoản AI / Bot Telegram đang dùng |
| `/model [model_id\|reset]` | `/m` | Đổi tạm model cho phiên chat hiện tại |
| `/context` | `/ctx` | Xem mức sử dụng bộ nhớ ngữ cảnh (token) |
| `/usage` | `/tokens`, `/stats` | Thống kê lượng token đã tiêu thụ |
| `/logs [lines]` | `/log` | Xem nhanh log AI & MCP gần nhất |

---

## 5. Ví Dụ Câu Lệnh Mẫu Để Thử Ngay

- *"Thêm đường EMA 20 màu vàng, EMA 50 màu xanh dương và RSI(14) ở bên dưới."*
- *"Phân tích Volume Profile khung H4 (`POC`, `VAH`, `VAL`, `HVN/LVN`) rồi dựng giúp mình kèo Long/Short Position tỷ lệ R:R tối thiểu 1:2."*
- *"Vẽ Fixed Range Volume Profile cho con sóng đẩy gần nhất khung H1 và kéo dài đường POC sang phải."*
- *"Bật Bar Replay lùi 80 nến (`@replay`) và huấn luyện mình đọc kèo mà không tiết lộ nến tương lai."*
- *"Kiểm tra Nhật ký `@paper` gần đây theo hiệu suất `MFE/MAE` và đánh giá mức độ an toàn so với luật thi quỹ Prop-Firm Challenge."*
- *"`/paper backtest` — chạy tự động chiến lược giao cắt EMA trên biểu đồ H1 đang mở rồi tóm tắt Win Rate, Profit Factor và Max Drawdown."*
- *"Tìm đỉnh và đáy rõ nhất trên khung H4 rồi vẽ Fibonacci Retracement giúp mình."*
- *"Chỉ số Fear & Greed hôm nay và Funding Rate BTC trên sàn đang xem là bao nhiêu?"*
- *"Phân tích nhanh cấu trúc xu hướng khung H1 và gửi tóm tắt về Telegram cho mình."*
- *"Đặt cảnh báo giá cao hơn thị trường 2% trên biểu đồ hiện tại và gửi báo về Telegram."*
- *"Liệt kê toàn bộ cảnh báo giá đang chạy và tạm dừng các cảnh báo của ETH-USDT."*
- *"Chuyển biểu đồ hiện tại sang hợp đồng Perpetual của BTC/USDT trên một sàn đang bật rồi xem giá hiện tại giúp mình."*
- *"Chuyển sang tab 2 và đổi layout sang 2 biểu đồ dọc."*
- *"Mở tab mới cho SOL-USDT-SWAP khung 4h đặt tên là 'Solana Watch'."*

:::tip Kết Nối AI Bên Ngoài (VS Code, Cursor, Claude)
Bạn muốn kết nối **VS Code Copilot**, **Cursor**, **Claude Desktop**, hoặc **Antigravity** vào PTView? Xem **[Hướng Dẫn MCP Server & Danh Mục 140 Tools](./mcp-server-and-tools.md)** (`139` HTTP & Copilot / `136` Stdio trên 15 miền).
:::
