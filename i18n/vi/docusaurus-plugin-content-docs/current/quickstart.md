---
sidebar_position: 1
slug: /quickstart
title: Bắt Đầu Nhanh Trong 5 Phút
---

# Hướng Dẫn Bắt Đầu Nhanh (5 Phút)

Lần đầu sử dụng **PtView Workstation**? Chỉ cần làm theo 5 bước đơn giản dưới đây để cài đặt, mở biểu đồ coin trực tiếp, gắn chỉ báo và chạy phân tích AI đầu tiên.

```mermaid
flowchart LR
    A["1. Tải & Cài Đặt"] --> B["2. Setup Wizard"]
    B --> C["3. Mở Biểu Đồ & Bố Cục"]
    C --> D["4. Chỉ Báo & Công Cụ Vẽ"]
    D --> E["5. Kết Nối AI Copilot"]
```

---

## Bước 1: Tải & Cài Đặt (Windows)

1. Truy cập **[Trang Phát Hành PTView](https://github.com/vntradesoft/ptview-releases/releases)** và chọn tải:
   - **`PTViewWorkstation-win-Setup.exe`** *(Khuyên dùng)* — Cài đặt 1-click, tự động cập nhật nền và tạo shortcut ngoài Desktop/Start Menu.
   - **`PTViewWorkstation-win-Portable.zip`** — Giải nén ra thư mục bất kỳ và chạy thẳng `PTView.Desktop.exe` (tiện mang theo USB hoặc máy công ty).
2. Chạy file cài đặt — không cần quyền Administrator.

:::tip Lưu ý nếu Windows SmartScreen hiện cảnh báo
Với các bản Beta mới phát hành, nếu Windows hiện hộp thoại **"Windows protected your PC"**, hãy bấm **More info** → **Run anyway**. Mã kiểm tra SHA-256 của mọi file đều được công khai trong `checksums-sha256.txt` ở mỗi bản phát hành.
:::

---

## Bước 2: Hoàn Tất Setup Wizard Lần Đầu

Khi mở ứng dụng lần đầu, **Setup Wizard** sẽ dẫn bạn qua 4 bước ngắn:
1. **Giao diện, Ngôn ngữ & Khu vực**: Chọn **Tiếng Việt** hoặc **English**, chọn **Quốc gia / Khu vực** (mặc định **Tự động phát hiện (Auto-Detect)** vị trí của bạn hoặc chọn thủ công từ ~249 quốc gia/vùng lãnh thổ toàn cầu), chọn giao diện (**Dark**, **Midnight OLED**, **CyberNavy**, **Light**) và màu nhấn (bao gồm **Monochrome** tự động thích ứng đen than ở Light và trắng dịu ở 3 giao diện tối).
2. **Điều khoản & Miễn trừ rủi ro**: Đọc và tick xác nhận cả 2 mục bắt buộc.
3. **Sàn giao dịch & Mặc định**: Xem lại và bật/tắt các sàn khả dụng theo cấu hình khu vực trong danh sách đa sàn mặc định.
4. **Hoàn tất**: Xem lại bản tóm tắt cấu hình (gồm cả Quốc gia / Khu vực đã chọn) và bấm **Finish** để vào thẳng bàn làm việc với trọn bộ tính năng — **miễn phí 100%**.

![Setup Wizard Khởi Tạo Lần Đầu](/img/screenshots/setup-wizard.png)

---

## Bước 3: Chọn Cặp Coin, Khung Giờ & Bố Cục Đa Biểu Đồ

1. **Đổi Sàn**: Chọn sàn ở góc trên bên trái thanh công cụ — bảng **Market Watch** (`Ctrl+M`) sẽ tự động đồng bộ theo sàn đang chọn.
2. **Tìm Mã Nhanh & Gắn Sao Yêu Thích (`Ctrl+K`)**: Nhấn `Ctrl+K` (hoặc bấm vào nút tên cặp coin trên toolbar), gõ `BTC`, `ETH`, `SOL` rồi chọn **Spot** hoặc **Perp**. Bấm biểu tượng ngôi sao (`★`) cạnh các cặp hay giao dịch ngay trong `Ctrl+K` hoặc **Market Watch** để ghim lên đầu và lọc nhanh bằng nút `★`.
3. **Đổi Khung Thời Gian**: Bấm nhanh `1m`, `5m`, `15m`, `30m`, `1h`, `4h`, `1d` trên thanh công cụ — hoặc bấm mũi tên `v` để ghim thêm khung giờ yêu thích.
4. **Chia Nhiều Biểu Đồ**: Bấm các nút bố cục trên toolbar để chia **1 Biểu đồ**, **2 Chia dọc/ngang**, **3 Biểu đồ**, hoặc **Lưới 2×2**.

![Giao Diện Chính PtView Workstation](/img/screenshots/workstation-main.png)

---

## Bước 4: Gắn Chỉ Báo & Vẽ Phân Tích Kỹ Thuật

- **Thêm Chỉ Báo (`Ctrl+I`)**: Nhấn `Ctrl+I`, gõ `EMA`, `RSI`, `MACD`, `Bollinger` rồi nhấn `Enter`; hoặc mở bảng **Navigator** (`Ctrl+Shift+N`) để kéo/gắn từ danh mục.
- **Vẽ Đường Xu Hướng / Vùng Giá**: Chọn công cụ ở **Thanh Công Cụ Vẽ bên trái biểu đồ** (Trend Line, Đường ngang, Vùng chữ nhật, Fibonacci). Bật **Magnet Mode** để bắt dính chính xác vào đỉnh/đáy nến.
- **Phóng To / Thu Nhỏ**: Cuộn chuột trên biểu đồ, kéo trực tiếp trục giá hoặc trục thời gian, hoặc giữ `Alt+Kéo chuột` để khoanh vùng phóng to (**Box Zoom**). Nhấn `Ctrl+0` để tự động căn lại toàn khung.

---

## Bước 5: Tùy Chọn — Bật Trợ Lý AI Copilot (`Ctrl+J`)

1. Vào **Tools → AI Settings** và bấm **Add** ở tab **AI Accounts** (xem hướng dẫn chi tiết từng bước cho Gemini Free, OpenAI, DeepSeek, hoặc Ollama offline tại **[Đăng Ký & Gắn API Key AI](app/ai-api-keys-setup.md)**).
2. *(Tùy chọn)* Tạo Bot Telegram nhận cảnh báo trong 2 phút: **[Tạo & Gắn Bot Telegram](app/telegram-bot-setup.md)**.
3. Nhấn `Ctrl+J` để mở bảng **AI Copilot** bên phải và chat bằng tiếng Việt tự nhiên:
   - *"Phân tích xu hướng H1 hiện tại và vẽ giúp mình vùng hỗ trợ/kháng cự chính."*
   - *"`/schedule` every 15m kiểm tra RSI và funding rate --notify"*

:::info Mặc Định An Toàn — Dữ Liệu Công Khai & Kho Khóa BYOK DPAPI Tùy Chọn
Mặc định, PTView và AI Copilot chỉ dùng dữ liệu thị trường công khai, vẽ/chú thích trên biểu đồ và mô phỏng Paper Trading mà **không cần API key sàn**. Nếu sau này bạn chủ động bật thực thi **Bot Console** (Testnet/Mainnet) hoặc truy vấn danh mục sàn chỉ đọc (`exchange_*`), khóa API chỉ được mã hóa cục bộ bằng **Windows DPAPI** kèm kiểm duyệt bắt buộc **Cấm quyền Rút tiền (Zero-Withdraw)**, và mọi thao tác bot ngoài Paper đều yêu cầu **Phê duyệt trực tiếp (Human Approval)** (không bao giờ gửi lên máy chủ PTView).
:::

