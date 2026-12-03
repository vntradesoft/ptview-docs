---
sidebar_position: 4
title: Công Cụ Vẽ & Chú Thích
---

# Công Cụ Vẽ Kỹ Thuật & Chú Thích Biểu Đồ

PTView trang bị đầy đủ bộ công cụ vẽ ngay ở **Thanh Công Cụ Vẽ bên trái biểu đồ**, giúp bạn kẻ đường xu hướng, vùng cung/cầu, Fibonacci và ghi chú giao dịch mượt mà.

![Thanh Công Cụ Vẽ và Biểu Đồ](/img/screenshots/drawing-tools.png)

---

## 1. Các Nhóm Công Cụ Trên Thanh Vẽ

Nhấn <kbd>Alt</kbd> + <kbd>D</kbd> để ẩn/hiện nhanh Thanh Công Cụ Vẽ. Khi bấm chọn bất kỳ nét vẽ nào trên biểu đồ, một **Thanh Công Cụ Nổi (Floating Mini-Bar)** sẽ hiện ra để bạn đổi màu, nét đứt, độ dày, khóa hoặc xóa ngay lập tức.

| Nhóm Công Cụ | Chức Năng |
|---|---|
| **Con Trỏ Chữ Thập** | Chế độ mặc định xem giá/thời gian đồng bộ giữa các biểu đồ |
| **Đường Xu Hướng** | Trend Line, Tia (Ray), Đường kéo dài (Extended), Đường ngang, Đường dọc, Góc xu hướng |
| **Fibonacci** | Fibonacci Thoái Lui (Retracement), Mở Rộng (Extension), Vùng Thời Gian (Time Zones) |
| **Vùng Giá & Hình Học** | Hình chữ nhật (Order Block / FVG / Hỗ trợ-Kháng cự), Hình Elip, Tam giác |
| **Chữ & Ký Hiệu** | Chú thích chữ (Text), Biểu tượng cảm xúc (`🚀`, `⚠️`, `🎯`), Mũi tên |
| **Vị Thế Mua / Bán (Long / Short)** | Lên kèo giao dịch với vùng Chốt lời (TP), Cắt lỗ (SL), tự động tính tỷ lệ **R:R**, % PnL và **Khối lượng vào lệnh khuyến nghị (`Qty`)** |
| **Hồ Sơ Khối Lượng (FRVP, VRVP & SVP)** | Kéo **Fixed Range Volume Profile (FRVP)** qua nhịp sóng, hoặc bật **Visible Range Volume Profile (VRVP)** và **Session Volume Profile (SVP)** ngay trong menu nhóm trên Thanh Công Cụ Vẽ bên trái để soi `POC`, `VAH`, `VAL` và cụm thanh khoản Mua/Bán |
| **Thước Đo Giá & Cụm Zoom** | Đo mức biến động giá, **% tăng/giảm**, số cây nến và thời gian — nhóm gọn ngay cạnh **Box Zoom** (<kbd>Alt</kbd> + Kéo chuột) và **Hoàn tác Zoom** (<kbd>Alt</kbd> + <kbd>Z</kbd>) |
| **Nam Châm (Magnet Mode)** | Tự động bắt dính điểm vẽ chính xác vào râu nến (High/Low/Open/Close) gần nhất |
| **Khóa Tất Cả (Lock All)** | Khóa cố định toàn bộ nét vẽ để không bị kéo nhầm khi soi chart |
| **Cụm Quản Lý & Ẩn/Hiện Dưới Cùng** | Truy cập nhanh **Tùy chọn Ẩn** (nét vẽ/chỉ báo/lớp phủ), **Quản lý Chỉ báo**, **Quản lý Nét vẽ** (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>D</kbd>) và **Tùy chọn Xóa** |

---

## 2. Thao Tác Thực Tế Hay Dùng

### Kẻ Vùng Hỗ Trợ / Kháng Cự & Đặt Cảnh Báo Nhanh
1. Chọn công cụ **Rectangle Zone** (Hình chữ nhật) hoặc **Horizontal Line** (Đường ngang).
2. Bật biểu tượng **Nam Châm (Magnet Mode)** để điểm đặt tự bám sát đỉnh/đáy râu nến.
3. Kéo thả qua vùng giá cần đánh dấu, sau đó bấm vào vùng vừa vẽ để chỉnh màu nền và độ trong suốt.
4. Với mọi **Đường ngang (Horizontal Line)**, hãy bấm **Sửa** (hoặc nhấp đúp vào đường vẽ) rồi chọn **Tạo cảnh báo** để tạo nhanh [Cảnh báo mức giá](price-alerts.md) kế thừa đúng mức giá và màu sắc của đường đó.

### Lên Kèo Giao Dịch & Tính Khối Lượng Với Công Cụ Long / Short Position
1. Bấm chọn công cụ **Vị thế Mua (Long Position)** hoặc **Vị thế Bán (Short Position)** trên Thanh Công Cụ Vẽ bên trái.
2. Click vào cây nến điểm vào lệnh (**Entry**) và kéo ngang ra — PTView sẽ tự động tạo khung vị thế tỷ lệ chuẩn **R:R 1:2.0** dựa theo biên độ biến động hiện tại (`1.5× ATR(14)`).
3. Kéo từng điểm neo **Chốt lời (TP)**, **Cắt lỗ (SL)** hoặc **Entry** để xem thông số `R:R`, `% Lợi nhuận`, `% Rủi ro` và **Khối lượng vào lệnh khuyến nghị (`Qty`)** nhảy theo thời gian thực.
4. Nhấp đúp vào khung vị thế để nhập **Quy mô vốn ($)** và **% Rủi ro mỗi lệnh** của riêng bạn.

### Phân Tích Vùng Thanh Khoản Với Bộ 3 Volume Profile (FRVP, VRVP & SVP)
Cả 3 công cụ Volume Profile đều được gom chung tại menu flyout **Vị thế & Volume Profile** trên **Thanh Công Cụ Vẽ bên trái** với bộ icon chuyên biệt cho từng loại:
1. **Fixed Range Volume Profile (FRVP)**: Click vào nến bắt đầu và nến kết thúc của nhịp sóng/vùng tích lũy cần đo; nhấp đúp để chỉnh **Số hàng (Row Count 8–200)**, **Value Area (%)** và **Kéo dài POC sang phải (Extend POC Right)**.
2. **Visible Range Volume Profile (VRVP)**: Bật/tắt biểu đồ phân bổ khối lượng theo toàn bộ vùng nến đang hiển thị trên màn hình (bám lề phải, tự động cập nhật `POC`, `VAH`, `VAL` khi cuộn/zoom).
3. **Session Volume Profile (SVP)**: Bật/tắt biểu đồ phân bổ khối lượng chia tự động theo từng phiên giao dịch (Phiên Ngày / Tuần / Tháng tùy khung thời gian) để theo dõi sự dịch chuyển của vùng giá trị qua các phiên.
4. Trong **AI Copilot**, bạn có thể gõ `/vp` (`/vp on`, `/vp svp`, `/vp draw 100`) hay đính kèm `@vrvp` / `@svp` để AI tự động tìm các cụm thanh khoản dày (**HVN**), khoảng trống thanh khoản (**LVN**) và chấm điểm hợp lưu với kèo `@Position`.

### Đo % Tăng / Giảm & Số Cây Nến
1. Chọn biểu tượng **Thước Đo (Measurement)** trên thanh vẽ bên trái.
2. Kéo từ điểm vào lệnh đến điểm chốt lời / cắt lỗ — PTView sẽ hiển thị ngay chênh lệch giá, **% thay đổi**, **số thanh nến** và **khoảng thời gian**.

### Quản Lý Toàn Bộ Nét Vẽ (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>D</kbd>)

![Hộp Thoại Quản Lý Nét Vẽ (Drawing Manager)](/img/screenshots/drawing-manager.png)

- **Chỉnh sửa / Di chuyển**: Bấm chọn đối tượng để kéo các nút điều chỉnh; giữ <kbd>Ctrl</kbd> khi kéo để nhân bản nhanh.
- **Xóa nhanh**: Chọn nét vẽ và nhấn <kbd>Delete</kbd>, hoặc mở **Drawing Manager** (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>D</kbd>) để bật/tắt hiển thị, khóa hoặc xóa hàng loạt.

:::tip Nhờ AI Copilot Vẽ Giúp Bạn
Khi mở **AI Copilot** (<kbd>Ctrl</kbd> + <kbd>J</kbd>), bạn có thể nhắn: *"Đánh dấu vùng hỗ trợ 64,200–64,600 bằng khung chữ nhật xanh và kẻ giúp mình Fibonacci từ đáy gần nhất."*
:::
