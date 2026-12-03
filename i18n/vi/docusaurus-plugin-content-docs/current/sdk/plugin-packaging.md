---
sidebar_position: 6
title: Đóng Gói & Triển Khai Plugin
---

# Đóng Gói & Triển Khai Plugin

PTView ứng dụng mô hình thực thi plugin cô lập, trong đó plugin khai báo qua file định nghĩa (`plugin.json`), cài đặt giao diện khởi chạy `IPTViewPlugin` (hoặc dùng chế độ tự động nạp `.dll` trực tiếp), và triển khai vào thư mục plugin của bàn làm việc.

---

## Cấu Trúc Thư Mục Plugin

Mỗi plugin được đặt trong một thư mục riêng biệt bên trong thư mục dữ liệu người dùng:

```text
%LocalAppData%\PTView\plugins\
└── <PluginId>\
    ├── plugin.json
    ├── MyTradingPack.dll
    └── (các thư viện phụ thuộc .dll nếu có)
```

---

## 1. Khởi Tạo File Khai Báo `plugin.json` (Schema v2)

File manifest cung cấp thông tin nhận diện, phiên bản, danh sách thành phần đóng góp (Zero-Load Discovery) và quyền hạn sandbox:

```json
{
  "schemaVersion": 2,
  "id": "com.mycompany.tradingpack",
  "name": "Bộ Chỉ Báo & Chiến Lược Nâng Cao",
  "version": "1.0.0",
  "minSdkVersion": "0.3.0",
  "description": "Bộ chỉ báo, chiến lược và khối Lego tùy biến cho PtView Workstation",
  "author": "Trader Systems",
  "homepageUrl": "https://example.com/tradingpack",
  "tags": ["trend", "momentum", "strategy"],
  "entryPointDll": "MyTradingPack.dll",
  "entryPointClass": "MyCompany.Plugins.EntryPlugin",
  "sourceProjectPath": "C:\\Users\\Dev\\Documents\\PTView\\IndicatorProjects\\MyTradingPack\\MyTradingPack.csproj",
  "contributes": {
    "indicators": ["MyCompany.SMA"],
    "strategies": ["MyCompany.Strategy.EmaCross"],
    "signalSources": ["MyCompany.Signal.Breakout"],
    "sizingModels": ["MyCompany.Sizing.CustomVol"],
    "bracketModels": ["MyCompany.Bracket.Chandelier"],
    "regimeFilters": ["MyCompany.Filter.SessionUtc"],
    "webhookFormatters": ["MyCompany.Webhook.CustomJson"]
  },
  "permissions": {
    "requiresNetwork": false,
    "requiresFileRead": false,
    "supportsHeadlessWorker": true
  }
}
```

### Giải Thích Các Trường Trong Manifest
- `schemaVersion` (tùy chọn, mặc định `1`): Đặt bằng `2` để dùng thêm `contributes` và `permissions`.
- `id` (bắt buộc): Mã định danh duy nhất (dạng tên miền ngược hoặc slug).
- `name` (bắt buộc): Tên hiển thị thân thiện trên giao diện.
- `version` (bắt buộc): Phiên bản theo chuẩn Semantic Versioning (`1.0.0`).
- `minSdkVersion` (tùy chọn): Phiên bản `PTView.SDK` tối thiểu cần để tương thích.
- `entryPointDll` (bắt buộc): File `.dll` chứa lớp cài đặt `IPTViewPlugin`.
- `entryPointClass` (tùy chọn): Tên lớp đầy đủ nếu trong file `.dll` có nhiều lớp triển khai plugin.
- `sourceProjectPath` (tùy chọn): Đường dẫn cục bộ tới file `.csproj` hoặc thư mục mã nguồn. Khi có trường này, PTView tự bật nút 1 chạm **Mở trong IDE** và **Build & Nạp lại** trên **Navigator**, **Indicator Manager** và **Strategy Lab**.
- `contributes` (tùy chọn, v2): Liệt kê trước mã thành phần (`indicators`, `strategies`, `signalSources`, `sizingModels`, `bracketModels`, `regimeFilters`, `webhookFormatters`) để kiểm tra catalog nhanh mà chưa cần nạp assembly.
- `permissions` (tùy chọn, v2): Khai báo `requiresNetwork`, `requiresFileRead` và `supportsHeadlessWorker` (mặc định `true` để hỗ trợ chạy Bot Worker 24/7).

### Tự Động Hot-Reload Sau Khi Build & Kiểm Tra Tương Thích ABI SDK
Các dự án được tạo bằng nút **Clone & Sửa trong IDE** hoặc **Tạo Indicator (IDE)** đều tích hợp sẵn MSBuild target tự động sao chép `.dll`, `.pdb` và `plugin.json` vào `%LocalAppData%\PTView\Plugins\<PluginId>\` sau mỗi lần biên dịch. PTView nạp DLL mà không khóa tệp trên ổ đĩa, tự động khám phá toàn bộ plugin lúc khởi động và hot-reload tức thì cả chiến lược lẫn **chỉ báo đang vẽ trên biểu đồ** ngay khi bạn chạy `dotnet build` (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>B</kbd>).

:::info Kiểm Tra Tương Thích ABI `PTView.SDK` Tự Động
Trước khi nạp bất kỳ file `.dll` bên ngoài nào, PTView tự động đối chiếu metadata biên dịch với chuẩn `PTView.SDK` hiện hành (`v0.3.0`). Nếu plugin được build theo phiên bản SDK cũ không tương thích, PTView sẽ chặn an toàn kèm hướng dẫn build lại thay vì gây lỗi runtime, và tự gỡ/nạp lại mượt mà ngay khi bạn biên dịch hoặc cài đặt bản mới.
:::

---

## 2. Triển Khai Interface `IPTViewPlugin`

Một file `.dll` duy nhất có thể đăng ký đồng thời Chỉ báo, Chiến lược giao dịch, các khối Composable Lego và Webhook Formatter thông qua `IPluginContext`:

```csharp
using PTView.SDK.Plugins;

namespace MyCompany.Plugins;

public sealed class EntryPlugin : IPTViewPlugin
{
    private IPluginContext? _context;

    public PluginMetadata Metadata { get; } = new(
        Id: "com.mycompany.tradingpack",
        Name: "Bộ Chỉ Báo & Chiến Lược Nâng Cao",
        Version: new Version(1, 0, 0),
        Description: "Bộ sưu tập chỉ báo, chiến lược và mô-đun tùy biến",
        Author: "Trader Systems",
        IsBuiltIn: false);

    public Task InitializeAsync(IPluginContext context, CancellationToken ct = default)
    {
        _context = context;

        // 1. Đăng ký chỉ báo kỹ thuật
        context.RegisterIndicator<CustomSimpleMovingAverage>();

        // 2. Đăng ký chiến lược giao dịch
        context.RegisterStrategy<EmaCrossoverStrategy>();

        // 3. Đăng ký thêm các khối Composable Lego & Webhook Formatter (tùy chọn)
        // context.RegisterSignalSource(new BreakoutSignalSource());
        // context.RegisterSizingModel(new CustomVolSizingModel());
        // context.RegisterBracketModel(new ChandelierBracketModel());
        // context.RegisterRegimeFilter(new SessionUtcFilter());
        // context.RegisterWebhookFormatter(new CustomJsonWebhookFormatter());

        context.LogInfo("Đã đăng ký thành công chỉ báo và chiến lược vào hệ thống.");
        return Task.CompletedTask;
    }

    public Task StartAsync(CancellationToken ct = default)
    {
        _context?.LogInfo("Plugin đã được kích hoạt.");
        return Task.CompletedTask;
    }

    public Task StopAsync(CancellationToken ct = default)
    {
        _context?.LogInfo("Plugin đã tạm dừng.");
        return Task.CompletedTask;
    }

    public void Dispose()
    {
        // Giải phóng tài nguyên unmanaged nếu có
    }
}
```

:::tip Tự Động Khám Phá File `.dll` Độc Lập (Standalone Auto-Discovery)
Nếu bạn chỉ cần thử nghiệm nhanh một chỉ báo hoặc chiến lược đơn lẻ, bạn không bắt buộc viết `IPTViewPlugin` hay `plugin.json`. Chỉ cần chọn file `.dll` biên dịch tại **Strategy Lab → Tab 5 (Plugin) → Cài .DLL** — PTView sẽ tự động tìm và đăng ký mọi lớp `IIndicator` và `ITradingStrategy` bên trong assembly và cho phép bấm **Reload** nạp lại nóng ngay sau mỗi lần sửa code.
:::

---

## 3. Cơ Chế Cô Lập Tiến Trình (`PluginWorker`)

PTView bảo vệ bàn làm việc của bạn trước các rủi ro từ mã nguồn bên ngoài:
- **Kiến Trúc Hộp Cát (Sandbox)**: Khi chạy các plugin bên ngoài, bàn làm việc sẽ khởi chạy một tiến trình con riêng biệt (`PTView.PluginWorker.exe`).
- **Lớp Giáp Bảo Vệ Ứng Dụng**: Nếu một chỉ báo bên thứ ba gặp lỗi bộ nhớ `StackOverflowException` hoặc bị crash, chỉ có tiến trình worker con bị dừng lại. Ứng dụng bàn làm việc chính vẫn giữ nguyên toàn bộ các tab đồ thị và kết nối lệnh đang mở, đồng thời hiển thị hộp thoại đề xuất khởi động lại worker mà không làm mất phiên làm việc của bạn.
