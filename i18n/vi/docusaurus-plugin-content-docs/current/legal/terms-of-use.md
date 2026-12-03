---
sidebar_position: 1
title: Điều Khoản Sử Dụng (EULA) & Miễn Trừ Rủi Ro
---

# Thỏa Thuận Giấy Phép Sử Dụng (EULA), Miễn Trừ Rủi Ro & Tuân Thủ

:::info Thông Tin Phiên Bản Quy Định
- **Phiên bản Quy định:** `1.2.0`
- **Ngày hiệu lực:** `24/11/2026`
- **Nguồn tài liệu:** Đồng bộ trực tiếp từ thỏa thuận pháp lý bên trong ứng dụng **PtView Workstation** (`LegalDocumentsCatalog`).
:::

---

## 1. Bản Quyền & Giấy Phép Sử Dụng Phần Mềm (EULA)

Bản quyền (c) 2026 PtView. Bảo lưu mọi quyền (All rights reserved).

**PtView Workstation** ("Phần mềm") là phần mềm thương mại có bản quyền, được cấp phép sử dụng cho bạn theo các điều khoản dưới đây (không phải chuyển nhượng quyền sở hữu mã nguồn):

- **Quyền sử dụng:** Khi bạn tuân thủ đầy đủ Thỏa thuận này, PTView cấp cho bạn quyền cá nhân, không độc quyền, không chuyển nhượng để cài đặt và vận hành Phần mềm trên máy tính cá nhân của bạn.
- **Các hành vi nghiêm cấm:** Bạn **không** được phép dịch ngược (`decompile`, `reverse engineer`), tháo gỡ mã nhị phân, chỉnh sửa trái phép, xóa bỏ thông tin bản quyền, hoặc tự ý đóng gói lại / bán lại bộ cài đặt Phần mềm dưới bất kỳ hình thức nào khi chưa có sự đồng ý bằng văn bản của PTView.
- **Mở rộng qua `PTView.SDK`:** Các chỉ báo (`Indicator`) hoặc Plugin được phát triển độc lập thông qua giao diện công khai `PTView.SDK` (giấy phép MIT) thuộc quyền sở hữu của tác giả viết plugin đó.
- **Điều phối Cấu hình từ xa & Khả dụng theo Khu vực:** Nhằm tuân thủ quy định pháp lý tại từng khu vực, điều khoản dịch vụ của từng sàn giao dịch và bảo đảm vận hành ổn định, Phần mềm định kỳ đồng bộ cấu hình được ký số (`PTV-RC1` qua Remote Care) để kích hoạt, giới hạn hoặc tạm dừng theo từng sàn, từng loại thị trường (`SPOT`, `PERP`, `INVERSE`, `FUTURES`), danh mục tin tức công khai mặc định hoặc thông báo bảo trì.

---

## 2. Tuyên Bố Miễn Trừ Rủi Ro Tài Chính, Giao Dịch & AI Copilot

:::warning Quan Trọng — Vui Lòng Đọc Kỹ Trước Khi Sử Dụng
- **Không phải Lời khuyên Đầu tư Tài chính:** Toàn bộ dữ liệu thị trường, biểu đồ nến, chỉ báo kỹ thuật, công cụ vẽ và các phản hồi phân tích từ trợ lý AI Copilot / MCP trong PTView chỉ phục vụ mục đích tra cứu thông tin, học tập và nghiên cứu kỹ thuật. Không có bất kỳ nội dung nào trong Phần mềm được xem là lời khuyên đầu tư, tư vấn tài chính hay khuyến nghị mua/bán.
- **Rủi ro Cao của Thị trường Tài sản Số:** Giao dịch tiền mã hóa (Crypto), giao ngay (Spot) và hợp đồng tương lai vĩnh cửu (`Perpetual Futures` / Đòn bẩy) tiềm ẩn rủi ro mất vốn rất lớn. Bạn hoàn toàn tự chịu trách nhiệm trước mọi quyết định giao dịch cũng như mọi khoản lãi/lỗ phát sinh.
- **Giới hạn của Trí tuệ Nhân tạo (AI Copilot):** Các mô hình ngôn ngữ lớn (Gemini, OpenAI, DeepSeek, Ollama...) có thể phát sinh sai số ("ảo giác" AI), nhận định sai cấu trúc thị trường hoặc vẽ các mốc Hỗ trợ/Kháng cự không chính xác. Người dùng bắt buộc phải tự kiểm chứng độc lập trước khi ra quyết định.
- **Mô phỏng Strategy Lab, Cầu nối Signal Webhook & Thực thi API Sàn BYOK Cục bộ Tùy chọn:** Mọi kết quả kiểm thử lịch sử (Backtest), tối ưu hóa tham số, Walk-Forward, Monte Carlo và giao dịch giả lập (Paper) chỉ mang tính mô phỏng tham khảo và không bảo đảm hiệu suất trong tương lai. Chức năng gửi tín hiệu Signal Webhook và thực thi qua API Sàn BYOK cục bộ (`Testnet/Demo` hoặc `Mainnet`) mặc định **TẮT hoàn toàn** và chỉ hoạt động phi lưu ký ngay trên máy của bạn khi bạn chủ động bật xác nhận rủi ro và thuộc khu vực/sàn/loại thị trường được chính sách cho phép. Mọi thao tác khởi chạy hoặc thay đổi bot ngoài chế độ Paper từ AI Copilot hay MCP đều bắt buộc Người dùng bấm **Phê duyệt trực tiếp (Human Approval)**. Bạn hoàn toàn tự chịu trách nhiệm đối với phân quyền khóa API, giới hạn rủi ro, độ trễ mạng, trượt giá và toàn bộ lệnh phát sinh.
- **Cung cấp Nguyên trạng ("AS IS"):** Dữ liệu giá thời gian thực và lịch sử phụ thuộc vào kết nối mạng và API công khai của các sàn giao dịch được hỗ trợ cho khu vực và phiên bản cài đặt của bạn. Danh sách sàn và loại thị trường khả dụng có thể thay đổi linh hoạt theo pháp luật từng khu vực và điều khoản của từng sàn. PTView không bảo đảm dữ liệu luôn liên tục hoặc không có độ trễ, và được miễn trừ toàn bộ trách nhiệm pháp lý đối với mọi thiệt hại trực tiếp hay gián tiếp phát sinh từ việc sử dụng Phần mềm.
- **Tuyên bố Độc lập với Sàn giao dịch:** PtView Workstation là phần mềm độc lập và không liên kết, không được bảo trợ, tài trợ hay là đối tác chính thức của bất kỳ sàn giao dịch tiền mã hóa bên thứ ba nào được kết nối hoặc hiển thị trong Phần mềm. Mọi tên gọi và nhãn hiệu sàn giao dịch thuộc quyền sở hữu của các bên tương ứng.
:::

---

## 3. Chính Sách Dữ Liệu, Thông Tin Xác Thực Cục Bộ & Quyền Riêng Tư

- **Lưu trữ Cục bộ (Local-First):** Toàn bộ bố cục Workspace, hình vẽ trên biểu đồ, cấu hình chỉ báo cũng như **khóa API nhà cung cấp AI** và **Token Bot Telegram** do bạn tự thiết lập đều được lưu trữ hoàn toàn cục bộ trên máy tính cá nhân (`%LocalAppData%\PTView` hoặc thư mục `data\` của bản Portable).
- **Kết nối Trực tiếp & Kho Khóa BYOK Cục bộ Mã hóa Windows DPAPI (Không Lưu Khóa Trên Máy Chủ):** Theo mặc định, Phần mềm chỉ kết nối tới API dữ liệu thị trường công khai của các sàn hỗ trợ và điểm cuối AI hoặc Telegram bạn tự cấu hình. Nếu bạn chủ động kích hoạt tùy chọn Thực thi API Sàn BYOK cục bộ (`Testnet/Demo` hoặc `Mainnet`), khóa API của bạn chỉ được mã hóa cục bộ bằng **Windows DPAPI** (phạm vi `CurrentUser`) trong thư mục dữ liệu cá nhân, tách biệt tuyệt đối giữa Testnet và Mainnet, đồng thời tự động từ chối mọi khóa có quyền **Rút tiền (Withdraw)** hoặc **Chuyển khoản nội bộ**. PTView tuyệt đối không gửi, trung chuyển hay lưu giữ API key sàn, khóa API AI, Token Telegram hay workspace của bạn trên bất kỳ máy chủ PTView nào.
- **Đồng bộ Cấu hình Remote Care & Nhật ký Thiết bị (`https://remote-care.ptview.app`; Mặc định bật, Có thể tắt):** Để nhận gói cấu hình ký số, quy tắc tuân thủ theo khu vực và thông báo bảo trì, Phần mềm định kỳ gửi các thông số kỹ thuật phi định danh cá nhân gồm: mã định danh phần cứng giả danh (`MachineId` dạng `PTM-...`), phiên bản app, kênh build đang chạy (`Stable`/`Beta`), hệ điều hành, ngôn ngữ giao diện, số bản sửa đổi cấu hình đang áp dụng, tên các sàn đang bật và số nguồn tin đang bật. Kênh này tuyệt đối không gửi khóa API AI, Token Telegram, workspace hay thông tin liên hệ cá nhân. Bạn có thể tắt đồng bộ thiết bị và check-in bất kỳ lúc nào tại **Cài đặt → Chung → Quyền riêng tư & Chẩn đoán** hoặc **Trợ giúp → Hỗ trợ từ xa (Remote Care)...** để ngừng gửi `MachineId`, thông số hệ điều hành và ẩn thông báo banner; Phần mềm chỉ tải gói chính sách tuân thủ chung ẩn danh (`anon=1`, không kèm mã định danh thiết bị) hoặc dùng bản lưu cục bộ khi ngoại tuyến.
- **Gửi Gói Chẩn đoán Hỗ trợ Tự nguyện (`Help → Remote Care & Support...`):** Chỉ khi bạn chủ động bấm gửi yêu cầu hỗ trợ trong hộp thoại Remote Care, Phần mềm mới tải lên mô tả sự cố, tóm tắt môi trường và tối đa `180` dòng nhật ký gần nhất (đã được `SecretRedactor` tự động che khóa API AI, Token Telegram, mật khẩu và đường dẫn người dùng) để cấp mã theo dõi (`CARE-...`) chuyển tới bộ phận hỗ trợ PTView.
- **Báo cáo Sự cố Ẩn danh (Sentry; Có thể tắt):** Theo mặc định, PTView gửi báo cáo lỗi ẩn danh (crash stack trace và lỗi nền) về Sentry sau khi đã tự động xóa địa chỉ IP, thông tin định danh máy, khóa xác thực và đường dẫn tên người dùng. Bạn có thể tắt bất kỳ lúc nào tại **Cài đặt → Chung → Quyền riêng tư & Chẩn đoán**.
- **Lưu vết Chấp thuận Quy định (Consent Audit Trail):** Khi bạn nhấn Đồng ý với Thỏa thuận này trong ứng dụng (hoặc khi quy định được cập nhật lên phiên bản mới), hệ thống sẽ ghi nhận một bản ghi kiểm toán cục bộ (gồm thời gian UTC, phiên bản chính sách, mã băm SHA-256 của văn bản và chữ ký toàn vẹn) vào tệp nhật ký tuân thủ để làm căn cứ xác thực pháp lý.
- **Liên hệ về Quyền riêng tư:** Mọi thắc mắc liên quan đến dữ liệu hoặc [Chính sách Quyền riêng tư](./privacy-policy.md) vui lòng gửi về [support@ptview.app](mailto:support@ptview.app).

---

## 4. Định Danh Pháp Lý Sản Phẩm & Tuân Thủ

- **Định danh Sản phẩm:** PtView Workstation là sản phẩm phần mềm công cụ phân tích kỹ thuật và biểu đồ thị trường thuộc nhóm ngành Xuất bản và Bán lẻ Phần mềm (Mã ngành VSIC `6201`). Phần mềm **không phải** là dịch vụ tài chính, chứng khoán, trung gian thanh toán hay sàn giao dịch tiền tệ.
- **Mô hình Phi Lưu ký (Non-Custodial):** Phần mềm không giữ tiền, không mở tài khoản giao dịch và không nhận ủy thác đầu tư dưới bất kỳ hình thức nào.

---

## 5. Thông Tin Liên Hệ, Hỗ Trợ & Kênh Chính Thức

- **Trang chủ chính thức:** [https://ptview.app](https://ptview.app)
- **Tài liệu hướng dẫn:** [https://docs.ptview.app](https://docs.ptview.app)
- **Email Hỗ trợ & Pháp lý:** [support@ptview.app](mailto:support@ptview.app)
- **Theo dõi lỗi (Issues):** [https://github.com/vntradesoft/ptview-releases/issues](https://github.com/vntradesoft/ptview-releases/issues)
