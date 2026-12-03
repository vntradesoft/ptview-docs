---
sidebar_position: 2
title: Dữ Liệu Thị Trường & Kết Nối Sàn
---

# Dữ Liệu Thị Trường Đa Sàn

PTView kết nối trực tiếp từ máy của bạn tới **nhiều sàn giao dịch tiền mã hóa được hỗ trợ** qua `CryptoClients.Net` để hiển thị nến, giá 24h và sổ lệnh thời gian thực qua **API dữ liệu công khai theo mặc định**.

---

## Phạm Vi Đa Sàn & Khả Dụng Theo Khu Vực

PTView hỗ trợ kết nối công khai cho các nhóm hợp đồng **Spot**, **Perpetual (`PERP`)**, **Inverse** và **Hợp đồng kỳ hạn (`FUTURES`)**. Tùy theo **quy định pháp lý từng khu vực, điều khoản dịch vụ của từng sàn và trạng thái vận hành**, danh sách sàn cùng loại thị trường khả dụng được điều phối linh hoạt qua cấu hình ký số Remote Care, đồng thời bạn có thể bật/tắt trong **Setup Wizard** hoặc **Settings → Exchanges**:

| Phạm Vi Thị Trường | Khả Dụng |
|---|---|
| **Spot / Perpetual / Inverse / Delivery** | Bật/tắt theo từng sàn hỗ trợ phù hợp quy định khu vực, điều khoản từng sàn và cài đặt cá nhân |

*Lưu ý: PtView Workstation là phần mềm độc lập, không liên kết hay được bảo trợ bởi bất kỳ sàn giao dịch bên thứ ba nào. Xem chi tiết tại [Điều khoản sử dụng](../legal/terms-of-use.md).*

---

## Cơ Chế Chia Sẻ Luồng Dữ Liệu & Giá Dùng Chung

Thay vì mở nhiều kết nối socket riêng hoặc gọi API lặp lại cho từng bảng, PTView gộp chung một nguồn dữ liệu nến và một nguồn giá ticker duy nhất cho cả biểu đồ, Market Watch, Personal Watchlist và Cảnh báo giá:

```mermaid
flowchart TD
    Ex["WebSocket & REST Công Khai Đa Sàn Hỗ Trợ"] --> Hub["Trung Tâm Dữ Liệu Dùng Chung<br/>(Không Trùng Kết Nối, Chống Quá Tải API)"]
    Hub --> C1["Các Khung Biểu Đồ<br/>(Nến & Tick Trực Tiếp)"]
    Hub --> PW["Personal Watchlist<br/>(Danh Sách Cá Nhân Đa Sàn)"]
    Hub --> MW["Bảng Market Watch<br/>(Bảng Giá Toàn Sàn Đang Chọn)"]
    Hub --> PA["Cảnh Báo Giá Mục Tiêu<br/>(Theo Dõi Vượt Ngưỡng Tức Thì)"]
```

- **Không Tốn Băng Thông Thừa**: Theo dõi cùng một cặp coin trên biểu đồ, **Personal Watchlist**, **Market Watch** và **Price Alerts** đều dùng chung một luồng cập nhật trực tiếp, tránh mở trùng kết nối hay dính giới hạn tần suất (HTTP 429).
- **Tự Động Bù Nến Thiếu (Gap Recovery)**: Khi rớt mạng hoặc đổi VPN, hệ thống tự phát hiện đoạn nến bị thiếu và tải bổ sung ngay khi có mạng lại.

---

## Sử Dụng Personal Watchlist, Market Watch & Tìm Kiếm Mã Nhanh

![Bảng Personal Watchlist](/img/screenshots/personal-watchlist.png)

- **Personal Watchlist (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>L</kbd>)**: Tự tạo nhiều danh sách theo dõi các cặp coin từ nhiều sàn và nhiều loại thị trường cạnh nhau. Khi bạn đổi sàn trên thanh công cụ, **Market Watch** chuyển theo sàn mới còn toàn bộ danh sách cá nhân vẫn được giữ nguyên vẹn. Chuột phải lên biểu đồ hoặc dòng bên Market Watch rồi chọn **Thêm vào Watchlist ▶** để lưu nhanh vào danh sách mong muốn.

![Bảng Market Watch](/img/screenshots/marketwatch-navigator.png)

- **Bật/Tắt Market Watch (<kbd>Ctrl</kbd> + <kbd>M</kbd>)**: Tự động đồng bộ theo sàn đang chọn trên thanh công cụ chính. Lọc nhanh theo **Yêu thích (`★`)**, loại thị trường (chỉ hiển thị những loại sàn đang chọn hỗ trợ và đang bật như **SPOT**, **PERP**, **INVERSE**, **FUTURES**), hoặc bấm kính lúp để gõ lọc tên coin tức thì mà không làm gián đoạn luồng giá trực tiếp.
- **Gắn Sao Yêu Thích (`★`)**: Bấm biểu tượng ngôi sao trực tiếp ở đầu mỗi dòng trong **Market Watch** hoặc **Tìm Mã Nhanh (<kbd>Ctrl</kbd> + <kbd>K</kbd>)** (hoặc **chuột phải → Đánh dấu Yêu thích**). Các mã đã gắn sao sẽ được ghim lên đầu danh sách và tự động đồng bộ 2 chiều với **Watchlist mặc định**.
- **Menu Chuột Phải**: Mở nhanh mã ở biểu đồ hiện tại hoặc tab mới, gắn/bỏ yêu thích, sao chép tên cặp, hoặc ẩn/hiện cột (`Last`, `24h %`, `24h High`, `24h Low`, `24h Vol`, `Exchange`).
- **Tìm Mã Nhanh (<kbd>Ctrl</kbd> + <kbd>K</kbd>)**: Chuyển nhanh sang bất kỳ cặp nào trên tất cả các sàn đang bật. Bạn có thể bấm gắn sao nhiều mã liên tiếp mà không bị đóng popup, hoặc bật nút lọc `★` để chỉ xem danh sách yêu thích; bộ lọc loại thị trường tự cập nhật ngay khi đổi sàn.

![Tìm Kiếm Mã Giao Dịch Nhanh](/img/screenshots/symbol-search.png)

---

## Tùy Chỉnh Market Type Riêng Từng Sàn & Proxy Mạng

1. Mở **Settings** (<kbd>Ctrl</kbd> + <kbd>P</kbd>) → **Exchanges**.
2. Tick bật/tắt những sàn bạn muốn hiển thị trong Market Watch và thanh tìm kiếm nhanh.
3. Ngay bên dưới tên mỗi sàn, bạn có thể tick bật/tắt riêng từng loại thị trường (**SPOT**, **PERP**, **INVERSE**, **FUTURES**). Mỗi sàn chỉ hiển thị đúng những loại thị trường mà sàn đó thực sự hỗ trợ.
4. Nếu muốn áp dụng nhanh hàng loạt cho mọi sàn có hỗ trợ, dùng 4 tùy chọn ở thẻ **Loại công cụ giao dịch** bên dưới rồi bấm **Save**.
5. Nếu mạng nội bộ hoặc nhà mạng chặn kết nối sàn, bật **HTTP / SOCKS5 Proxy**, nhập Host & Port và bấm **Save** — hiệu lực tức thì không cần khởi động lại app.

:::note Tạm Khóa Bảo Trì Theo Loại Thị Trường
Nếu một loại thị trường của sàn hiện nhãn `(Locked)` trong **Settings → Exchanges** hoặc báo chú thích bảo trì trên thanh công cụ, mảng thị trường đó đang tạm giới hạn từ Remote Care. Các tab biểu đồ đang mở sẵn vẫn được giữ nguyên nét vẽ kỹ thuật, còn danh sách tìm kiếm và Market Watch tạm ẩn loại đó cho tới khi hoạt động lại bình thường.
:::

:::tip Mặc Định Dữ Liệu Công Khai — Kho Khóa BYOK Cục Bộ DPAPI Tùy Chọn
Mọi chức năng xem biểu đồ nến, sổ lệnh L2, Funding Rate và Open Interest đều dùng **API công khai của sàn mà không cần API key**. Nếu bạn chủ động kích hoạt thực thi trên **Bot Console** (`Testnet/Demo` hoặc `Mainnet`) hay truy vấn danh mục sàn chỉ đọc qua công cụ MCP `exchange_*`, PTView cung cấp **Kho Khóa BYOK Cục Bộ** mã hóa bằng **Windows DPAPI** (`CurrentUser`), tự động từ chối khóa có quyền **Rút tiền (Zero-Withdraw)** và bắt buộc **Phê duyệt trực tiếp (Human Approval)** cho mọi thao tác bot ngoài Paper. Khóa sàn, khóa AI và Token Telegram tuyệt đối không bao giờ được gửi về máy chủ PTView.
:::
