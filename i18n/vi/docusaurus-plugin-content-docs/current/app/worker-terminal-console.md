---
sidebar_position: 8
title: Worker Terminal Console & CLI
---

# Worker Terminal Console & CLI

Bên cạnh cửa sổ đồ họa **Bot Console**, PTView cung cấp **Worker Terminal Console & CLI** (`PTView.ExecutionWorker.exe`) siêu nhẹ giúp bạn khởi chạy, giám sát và điều khiển Bot giao dịch 24/7 trực tiếp trên Windows Terminal hoặc PowerShell mà không cần mở giao diện biểu đồ.

```mermaid
flowchart LR
    U["Trader / Terminal"] -->|"Dấu nhắc tương tác<br/>ptview>"| W["PTView.ExecutionWorker.exe<br/>(Động cơ Chiến lược 24/7)"]
    C["Terminal thứ 2 / Script"] -->|"Lệnh CLI từ xa<br/>ctl status / watch / panic"| W
    D["PTView Desktop<br/>(Giao diện Bot Console)"] <-->|"Gắn vào / Tách ra bất kỳ lúc nào"| W
```

:::info Phi Lưu Ký & Tuân Thủ Đầy Đủ Cài Đặt An Toàn
- Mọi Bot khởi chạy từ Terminal Console đều đi qua đúng bộ quy tắc an toàn, kho khóa API mã hóa cục bộ trên Windows và giới hạn rủi ro bạn đã thiết lập tại **PTView Desktop → Cài đặt → Chiến lược & Thực thi**.
- Kênh **Paper** luôn sẵn sàng 100% không rủi ro; các kênh **Webhook**, **Testnet** và **Mainnet** chỉ hoạt động khi bạn chủ động bật cho phép.
:::

---

## 1. Cách Mở Worker Terminal Console

Bạn có thể mở theo 2 cách:

1. **Mở trực tiếp từ PTView Desktop**: Vào **Tệp (File) → Worker Terminal Console (CLI)...** hoặc **Công cụ (Tools) → Worker Terminal Console (CLI)...**.
   - Nếu chưa có Worker chạy ngoài, PTView sẽ mở cửa sổ **Interactive Terminal Console** mới.
   - Nếu Worker ngoài đang chạy sẵn, PTView sẽ mở thẳng bảng giám sát trực tiếp **`ctl watch`** gắn vào tiến trình đó.
2. **Chạy trực tiếp từ Windows Terminal / PowerShell**:
   ```powershell
   PTView.ExecutionWorker.exe
   ```

---

## 2. Ba Chế Độ Hoạt Động

| Chế độ | Câu lệnh | Phù hợp khi |
|---|---|---|
| **Interactive Console** *(mặc định)* | `PTView.ExecutionWorker.exe` | Chạy Bot trong cửa sổ terminal với dấu nhắc tương tác `ptview>` và bảng `watch` thời gian thực. |
| **Remote CLI (`ctl`)** | `PTView.ExecutionWorker.exe ctl <lệnh>` | Tra cứu trạng thái, xem log hoặc dừng Bot từ một cửa sổ PowerShell/script khác mà không mở thêm Worker mới. |
| **Chạy nền ẩn (`--headless`)** | `PTView.ExecutionWorker.exe --headless` | Chạy ngầm hoàn toàn 24/7 (nhật ký ghi tại `%LocalAppData%\PTView\logs\Execution\`). |

---

## 3. Các Lệnh Trong Terminal Tương Tác (`ptview>`)

Sau khi màn hình chào hiện ra, bạn có thể gõ trực tiếp các lệnh sau tại dấu nhắc `ptview>`:

### Kiểm Tra & Giám Sát
| Lệnh | Chức năng |
|---|---|
| `help` | Hiển thị toàn bộ danh sách lệnh và tham số. |
| `status` | Xem PID, thời gian hoạt động (Uptime), số Bot đang chạy, tổng Paper PnL, trạng thái Kill-Switch và sức khỏe hệ thống. |
| `bots` | Bảng danh sách tất cả Bot đang chạy / tạm dừng / đã dừng kèm kênh, cặp tiền, số nến, vị thế mở và lãi/lỗ thực tế. |
| `strategies` | Liệt kê toàn bộ chiến lược có sẵn (tích hợp sẵn & plugin ngoài). |
| `creds` | Liệt kê danh sách hồ sơ API sàn BYOK đã lưu cục bộ (Alias, ID, sàn, môi trường — tuyệt đối không in khóa bí mật). |
| `webhooks` | Liệt kê danh sách hồ sơ Webhook đã lưu cục bộ. |
| `positions [botId]` | Xem danh sách vị thế đang mở của tất cả Bot hoặc một Bot cụ thể. |
| `logs [botId] [limit]` | Xem nhật ký thực thi mới nhất (mặc định 30 dòng, tối đa 500). |
| `health [limit]` | Xem độ trễ gửi lệnh, tỷ lệ khớp lệnh, độ trễ dữ liệu thị trường và nhật ký kiểm toán đã che bí mật. |
| `watch [giây]` | Mở **Live Terminal Dashboard** tự động làm mới liên tục (mặc định mỗi 2 giây). Nhấn <kbd>Q</kbd> hoặc <kbd>Esc</kbd> để quay về dấu nhắc. |

### Khởi Chạy & Điều Khiển Bot
Lệnh `start` hỗ trợ đầy đủ cả **4 kênh thực thi** (`paper`, `webhook`, `testnet`, `mainnet`):

```text
start <strategyId> <symbol> [tùy chọn]
start --file <bot-spec.json>
```

| Tham số | Giá trị / Mặc định | Mô tả |
|---|---|---|
| `--channel`, `-c` | `paper` *(mặc định)*, `webhook`, `testnet`, `mainnet` | Kênh thực thi mục tiêu. |
| `--exchange`, `-e` | `Binance` *(mặc định)*, `Bybit`, `OKX`, ... | Tên sàn giao dịch. |
| `--market`, `-m` | `perp` *(mặc định)*, `spot`, `coinm` | Loại thị trường (`LinearPerpetual`, `Spot`, `InversePerpetual`). |
| `--tf` | `15m` *(mặc định)*, `1m`, `5m`, `1h`, `4h`, `1d` | Khung thời gian nến của chiến lược. |
| `--alloc` | `1000` *(mặc định)* | Vốn phân bổ cô lập (USD). |
| `--lev` | `3` *(mặc định)* | Đòn bẩy. |
| `--name` | *(tự động)* | Tên hiển thị tùy chỉnh cho Bot. |
| `--cred` | `<profileId hoặc alias>` | Hồ sơ API sàn đã lưu (dùng cho `testnet` / `mainnet`). |
| `--webhook` | `<url hoặc profileId>` | Địa chỉ Webhook hoặc tên/ID hồ sơ Webhook đã lưu (dùng cho `webhook`). |
| `--formatter` | `<formatterId>` | Tùy chọn bộ định dạng payload Webhook. |

#### Ví Dụ Nhanh
```powershell
# 1. Chạy thử Paper Bot trên Binance BTCUSDT khung 15m
start PTView.Strategy.EmaTrendPullback BTCUSDT --channel paper --tf 15m --alloc 1000 --lev 3

# 2. Chạy Webhook Bot bằng tên hồ sơ Webhook đã lưu
start PTView.Strategy.SuperTrendMomentum ETHUSDT --channel webhook --webhook MyOkxSignal

# 3. Chạy Testnet Bot bằng tên hồ sơ API sàn đã lưu
start PTView.Strategy.BollingerMeanReversion SOLUSDT --channel testnet --exchange Bybit --cred BybitDemo

# 4. Khởi chạy Bot từ tệp cấu hình JSON có sẵn
start --file C:\Bots\btc-trend.json
```

#### Điều Khiển Vòng Đời & Ngắt Khẩn Cấp
| Lệnh | Chức năng |
|---|---|
| `pause <botId>` | Tạm dừng Bot đang chạy (hỗ trợ gõ vài ký tự đầu của ID hoặc tên Bot). |
| `resume <botId>` | Cho Bot tạm dừng chạy tiếp. |
| `stop <botId>` | Dừng và gỡ Bot. |
| `close <botId> <positionId>` | Đóng thủ công một vị thế đang mở. |
| `panic [lý do]` | **PANIC STOP ALL** — dừng khẩn cấp toàn bộ Bot ngay lập tức. |
| `clear` | Xóa sạch màn hình terminal. |
| `exit` / `quit` | Dừng gọn Worker và thoát (hoặc nhấn <kbd>Ctrl</kbd> + <kbd>C</kbd>). |

---

## 4. Điều Khiển Từ Xa (`ctl`) & Tự Động Hóa Với `--json`

Bạn có thể mở một cửa sổ PowerShell / Windows Terminal thứ hai để kiểm tra hoặc ra lệnh cho Worker đang chạy ngầm mà không làm gián đoạn Bot:

```powershell
# Kiểm tra nhanh trạng thái
PTView.ExecutionWorker.exe ctl status

# Xuất JSON chuẩn máy đọc cho script hoặc hệ thống giám sát
PTView.ExecutionWorker.exe ctl bots --json
PTView.ExecutionWorker.exe ctl positions --json
PTView.ExecutionWorker.exe ctl logs --limit 50 --json

# Mở bảng giám sát tự động cập nhật
PTView.ExecutionWorker.exe ctl watch --interval 2

# Điều khiển Bot từ xa
PTView.ExecutionWorker.exe ctl pause bot-a1b2
PTView.ExecutionWorker.exe ctl resume bot-a1b2
PTView.ExecutionWorker.exe ctl stop bot-a1b2

# Ngắt khẩn cấp hoặc tắt gọn Worker
PTView.ExecutionWorker.exe ctl panic "Tam dung do bien dong manh"
PTView.ExecutionWorker.exe ctl shutdown
```

:::tip Đổi Tên Kênh Kết Nối Riêng (`--pipe`)
Nếu bạn muốn chạy nhiều Worker độc lập trên cùng một máy, hãy truyền cùng tham số `--pipe <tên-riêng>` cho cả Worker lẫn lệnh `ctl` (mặc định: `PTView.ExecutionWorker.v1`).
:::

---

## 5. Chế Độ Chạy Ngầm 24/7 & Cách Tắt Hẳn Ứng Dụng

Khi bật **Giữ tiến trình Strategy Worker chạy ngầm 24/7 ở Khay Hệ thống (System Tray)** trong **PTView Desktop** và đang có ít nhất 1 Bot hoạt động:

- **Khi bấm nút `[X]` trên cửa sổ chính**: PTView sẽ thu gọn xuống **Khay hệ thống Windows (System Tray)** (trên Windows 11 hãy kiểm tra thêm mũi tên mở rộng `^` ở góc phải thanh tác vụ) để các Bot tiếp tục chạy liên tục.
- **Để tắt hoàn toàn ứng dụng**: Chọn **Tệp (File) → Thoát (Exit)** trên thanh menu, hoặc nhấp chuột phải vào **biểu tượng PTView ở Khay hệ thống → Stop Worker & Exit PTView**. PTView sẽ dừng an toàn các Bot, lưu cấu hình và thoát sạch trong vài giây.
- **Khi tắt máy / đăng xuất Windows**: PTView tự nhận diện sự kiện tắt máy và thoát gọn gàng, không gây cản trở Windows.

:::info Tài Liệu Liên Quan
Để tìm hiểu về Backtest trực quan, Visual Playback 60fps và biểu đồ Live đa Bot, xem thêm tại [Strategy Lab & Bot Console 24/7](/app/strategy-lab-and-bot-worker).
:::
