---
sidebar_position: 1
title: Bắt Đầu với PTView.SDK
---

# Bắt Đầu với `PTView.SDK`

`PTView.SDK` là bộ thư viện hợp đồng (contract library) chính thức, hoàn toàn không phụ thuộc thư viện bên ngoài trên `.NET 10`, dùng để lập trình **Chỉ báo phân tích kỹ thuật**, **Chiến lược giao dịch định lượng (SDK v3)**, **Các khối Lego lắp ghép**, **Webhook Formatters** và plugin cô lập cho **PtView Workstation**.

---

## Chọn Lộ Trình Phát Triển

| Bạn Muốn Xây Dựng Gì? | Hợp Đồng Cốt Lõi | Nơi Thực Thi | Tài Liệu Đề Xuất |
|---|---|---|---|
| **Chỉ báo kỹ thuật tùy biến** | `IndicatorBase` / `IIndicator` | Biểu đồ, Cảnh báo, Screener, Strategy Lab, Bot Console | [Phát Triển Chỉ Báo](indicator-development.md) |
| **Chiến lược giao dịch định lượng** | `StrategyBase` / `ITradingStrategy` | Strategy Lab (Backtest, Tối ưu, Monte Carlo, Danh mục) & Bot Console (24/7 Live/Paper/Webhook) | [Phát Triển Chiến Lược](strategy-development.md) |
| **Khối Lego & Webhook Formatter** | `ISignalSource`, `IPositionSizingModel`, `IRiskBracketModel`, `IRegimeFilter`, `IWebhookPayloadFormatter` | Bộ lắp ghép chiến lược Composable & Signal Webhook | [Khối Lego Lắp Ghép](composable-blocks.md) & [Tra Cứu API](api-reference.md) |

---

## Các Nguyên Tắc Thiết Kế Cốt Lõi

1. **Zero Phụ Thuộc Bên Ngoài**: `PTView.SDK` hoàn toàn không phụ thuộc vào WPF, Windows Forms, Newtonsoft.Json hay các thư viện mạng của sàn giao dịch. Thư viện nhắm tới chuẩn C# thuần túy trên `.NET 10`.
2. **Xác Định & Chống Nhìn Trước Tương Lai**: Chỉ báo tính toán gia tăng qua `Calculate(IndicatorInput input)`; chiến lược chạy đồng nhất trên Backtest, Paper và Live với cơ chế chống rò rỉ dữ liệu tương lai tuyệt đối.
3. **Cô Lập Tiến Trình & Live Hot-Reload**: Plugin tự động nạp sẵn khi khởi động từ `%LocalAppData%\PTView\Plugins`. Mỗi khi biên dịch lại dự án Indicator hoặc Strategy, PTView tự động hot-reload trên **Strategy Lab**, **Navigator** và **vẽ lại trực tiếp mọi biểu đồ đang mở** mà không cần khởi động lại ứng dụng.

:::tip Cách Bắt Đầu Nhanh Nhất (Không Cần Tạo Tay `.csproj` / `plugin.json`)
- **Chỉ báo (Indicator)**: Nhấp chuột phải bất kỳ chỉ báo nào trong hơn 40 chỉ báo tích hợp sẵn ở **Navigator** → **Xem Code (C#)** hoặc **Clone & Sửa trong IDE...** (hoặc bấm **Tạo Indicator (IDE)** trên Navigator / Indicator Manager). Dự án được tạo sẵn tại `Documents\PTView\IndicatorProjects\` kèm `PTView.SDK.dll`, `PostBuild` auto-deploy và `.vscode/tasks.json`.
- **Chiến lược (Strategy)**: Chọn bất kỳ chiến lược mẫu nào trong **Strategy Lab** → bấm **Xem Code** hoặc **Clone & Sửa trong IDE** (hoặc **Xuất Mẫu SDK v3** tại Tab 5). Dự án được tạo sẵn tại `Documents\PTView\StrategyProjects\` và tự mở ngay bằng **VS Code**, **Cursor**, **Windsurf**, **JetBrains Rider** hoặc **Visual Studio**.
:::

---

## Cài Đặt & Tạo Dự Án Đầu Tiên

### Yêu Cầu Môi Trường
- Cài đặt [.NET 10 SDK](https://dotnet.microsoft.com/download/dotnet/10.0).
- Trình biên dịch: Visual Studio 2026, JetBrains Rider, hoặc Visual Studio Code kèm C# Dev Kit.

### 1. Tạo Dự Án Class Library
Mở cửa sổ dòng lệnh (Terminal hoặc PowerShell) và gõ lệnh:

```powershell
dotnet new classlib -n MyTradingIndicators -f net10.0
cd MyTradingIndicators
```

### 2. Cài Đặt Gói NuGet `PTView.SDK`

```powershell
dotnet add package PTView.SDK
```

Hoặc thêm trực tiếp vào file `.csproj`:
```xml
<ItemGroup>
  <PackageReference Include="PTView.SDK" Version="0.3.0" />
</ItemGroup>
```

---

## Viết Chỉ Báo Mẫu: Typical Price Indicator

Dưới đây là mã nguồn hoàn chỉnh của một chỉ báo tính toán mức giá tiêu biểu Typical Price `(High + Low + Close) / 3`:

```csharp
using PTView.SDK.Indicators;
using PTView.SDK.Models;

namespace MyTradingIndicators;

public sealed class TypicalPriceIndicator : IndicatorBase
{
    public const string Id = "MyIndicators.TypicalPrice";
    public const string PlotTypical = "typical";

    private IIndicatorBuffer? _outputBuffer;

    public override IndicatorMetadata Metadata { get; } = IndicatorMetadata.Create(
        id: Id,
        name: "Typical Price Indicator",
        shortName: "TypPrice",
        description: "Tính toán mức giá trung bình của Đỉnh, Đáy và Đóng cửa cho mỗi cây nến.",
        type: IndicatorType.Overlay,
        parameters: [],
        plots:
        [
            new IndicatorPlot(PlotTypical, "Giá Tiêu Biểu", PlotStyle.Line, ColorRgba.PtCyan, lineWidth: 2)
        ],
        category: "Price Action");

    protected override void OnInit()
    {
        _outputBuffer = GetPlotBuffer(PlotTypical);
    }

    public override void Calculate(IndicatorInput input)
    {
        if (_outputBuffer == null)
            return;

        int index = input.CurrentIndex;
        var candle = input.Candles[index];
        double typical = (double)(candle.High + candle.Low + candle.Close) / 3.0;

        _outputBuffer.SetValue(index, typical);
    }
}
```

---

## Các Bước Tiếp Theo

- Xem [Hướng Dẫn Phát Triển Chỉ Báo](indicator-development.md) để tìm hiểu cách thêm tham số cấu hình, màu sắc và bộ đệm dữ liệu.
- Khám phá [Kỹ Thuật Chỉ Báo Nâng Cao](advanced-indicators.md) để lồng ghép các chỉ báo con và bộ đệm đổi màu linh hoạt.
- Xây dựng hệ thống giao dịch tự động hoàn chỉnh tại [Phát Triển Chiến Lược SDK v3](strategy-development.md).
- Đọc [Đóng Gói & Triển Khai Plugin](plugin-packaging.md) để đóng gói và nạp nóng plugin vào PtView Workstation.
- Tra cứu toàn bộ các interface và kiểu dữ liệu trong [Bảng Tra Cứu API SDK](api-reference.md).

