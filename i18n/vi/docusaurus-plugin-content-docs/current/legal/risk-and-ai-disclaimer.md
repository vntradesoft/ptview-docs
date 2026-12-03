---
sidebar_position: 2
title: Miễn Trừ Rủi Ro Giao Dịch & AI Copilot
---

# Tuyên Bố Miễn Trừ Rủi Ro Giao Dịch & AI Copilot

:::info Đồng Bộ Nguồn Chính Sách
- **Phiên bản Quy định:** `1.2.0`
- **Ngày hiệu lực:** `24/11/2026`
- **Nguồn tài liệu:** Đồng bộ trực tiếp từ Mục 2 (*Tuyên bố Miễn trừ Rủi ro Tài chính, Giao dịch & AI Copilot*) trong **PtView Workstation** (`LegalDocumentsCatalog`).
:::

:::warning Quan Trọng — Vui Lòng Đọc Kỹ Trước Khi Sử Dụng Biểu Đồ, Chỉ Báo Hoặc AI
**PtView Workstation** là phần mềm công cụ phân tích biểu đồ và nghiên cứu kỹ thuật. Không có bất kỳ nội dung nào trong Phần mềm — bao gồm dữ liệu giá, chỉ báo kỹ thuật, công cụ vẽ, phản hồi từ **AI Copilot** hay **MCP Server** — cấu thành lời khuyên đầu tư, tư vấn tài chính, pháp lý hay thuế.
:::

---

## 1. Không Phải Lời Khuyên Đầu Tư Tài Chính

- Toàn bộ dữ liệu thị trường, biểu đồ nến, chỉ báo kỹ thuật, công cụ vẽ và các phản hồi phân tích từ trợ lý **AI Copilot / MCP** trong PTView chỉ phục vụ mục đích **tra cứu thông tin, học tập và nghiên cứu kỹ thuật**.
- PTView không đưa ra khuyến nghị mua, bán hay nắm giữ bất kỳ tài sản số nào, và không đánh giá mức độ phù hợp tài chính cá nhân của bạn.

## 2. Rủi Ro Cao Của Thị Trường Tài Sản Số

- Giao dịch tiền mã hóa (Crypto), giao ngay (Spot) và hợp đồng tương lai vĩnh cửu (`Perpetual Futures` / Đòn bẩy) tiềm ẩn **rủi ro mất vốn rất lớn** và không phù hợp với mọi nhà đầu tư.
- Đòn bẩy có thể khuếch đại cả lợi nhuận lẫn thua lỗ.
- **Bạn hoàn toàn tự chịu trách nhiệm** trước mọi quyết định giao dịch cũng như mọi khoản lãi/lỗ phát sinh.

## 3. Giới Hạn & Miễn Trừ Riêng Cho AI Copilot & MCP Tools

Khi sử dụng **AI Copilot** tích hợp hoặc kết nối **MCP Server** bên ngoài:

- **Ảo giác AI & Sai số phân tích:** Các mô hình ngôn ngữ lớn (Gemini, OpenAI, DeepSeek, Ollama hoặc endpoint tùy chỉnh) có thể phát sinh sai số ("ảo giác" AI), nhận định sai cấu trúc thị trường, hiểu nhầm đa khung thời gian hoặc vẽ các mốc Hỗ trợ/Kháng cự không chính xác.
- **Kiểm soát Người dùng & Bắt buộc Phê duyệt (Human Approval):** Mọi thao tác khởi chạy hoặc chỉnh sửa bot ngoài chế độ Paper (`Signal Webhook`, `Testnet`, hoặc `Mainnet`) từ AI Copilot trong app hay các endpoint MCP ngoài đều bắt buộc người dùng bấm **Phê duyệt trực tiếp (Human Approval)** và tuân thủ chính sách khu vực/sàn/loại thị trường. Bạn bắt buộc phải tự kiểm chứng độc lập giá thị trường, vùng kỹ thuật và thông số lệnh trước khi phê duyệt.
- **Kết nối theo mô hình BYOK (Bring Your Own Key):** Câu hỏi (prompt) và ngữ cảnh biểu đồ liên quan được gửi trực tiếp từ máy tính của bạn tới nhà cung cấp AI mà bạn tự cấu hình, tuân theo điều khoản và chính sách bảo mật của nhà cung cấp đó.
- **Strategy Lab, Signal Webhook & Thực thi API Sàn BYOK Cục bộ Tùy chọn:** Mọi kết quả Backtest, tối ưu hóa tham số, Walk-Forward, Monte Carlo và Live Paper chỉ là mô phỏng giả định. Chức năng Signal Webhook và Thực thi API Sàn BYOK cục bộ (`Testnet/Demo` hoặc `Mainnet`) mặc định **tắt hoàn toàn**, chỉ lưu khóa cục bộ mã hóa bằng Windows DPAPI với kiểm duyệt bắt buộc **Cấm quyền Rút tiền (Withdraw-Disabled)** và yêu cầu bật xác nhận rủi ro thủ công kèm chính sách 4D khu vực hợp lệ.

## 4. Cung Cấp Nguyên Trạng ("AS IS") & Độ Trễ Dữ Liệu Sàn

- Dữ liệu giá thời gian thực (WebSocket) và lịch sử phụ thuộc vào kết nối mạng và API công khai của các sàn giao dịch được hỗ trợ cho khu vực và phiên bản cài đặt của bạn.
- Danh sách sàn và loại thị trường (`Spot`, `Perpetual`, `Inverse`, `Delivery Futures`) có thể được kích hoạt, giới hạn hoặc tạm dừng linh hoạt nhằm tuân thủ quy định pháp lý tại từng khu vực và điều khoản dịch vụ của từng sàn.
- PTView không bảo đảm dữ liệu luôn liên tục, không gián đoạn hoặc không có độ trễ.
- PTView và tác giả được miễn trừ toàn bộ trách nhiệm pháp lý đối với mọi thiệt hại trực tiếp, gián tiếp, ngẫu nhiên hay hệ quả phát sinh từ việc sử dụng Phần mềm.

## 5. Tuyên Bố Độc Lập Với Sàn Giao Dịch

PtView Workstation là phần mềm độc lập và **không** liên kết, không được bảo trợ, tài trợ hay là đối tác chính thức của bất kỳ sàn giao dịch tiền mã hóa bên thứ ba nào được hỗ trợ hoặc hiển thị trong Phần mềm. Mọi tên gọi và nhãn hiệu sàn giao dịch thuộc quyền sở hữu của các bên tương ứng.

---

Xem đầy đủ thỏa thuận cấp phép và quy định tuân thủ tại Việt Nam tại [Điều khoản sử dụng (EULA)](./terms-of-use.md).
