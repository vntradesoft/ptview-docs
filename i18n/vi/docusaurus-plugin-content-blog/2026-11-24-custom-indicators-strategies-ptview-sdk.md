---
slug: custom-indicators-strategies-ptview-sdk
title: "Dành cho Developer: Tự lập trình Indicator & Strategy bằng C# với PTView.SDK v0.3.0"
authors: [ptview-team]
tags: [sdk, backtesting]
description: "Viết chỉ báo kỹ thuật và chiến lược định lượng tùy biến bằng C# .NET 10 thuần không phụ thuộc ngoài, chạy tách tiến trình an toàn và tự động hot-reload ngay khi dotnet build."
---

Bạn muốn tự code các chỉ báo độc quyền hoặc chiến lược giao dịch định lượng bằng ngôn ngữ **C# (`.NET 10`)** ngay trong IDE quen thuộc (**VS Code**, **Cursor**, **Visual Studio**, **JetBrains Rider**) và thấy kết quả vẽ lên biểu đồ tức thì?

**`PTView.SDK v0.3.0`** là bộ thư viện hợp đồng (contract library) mã nguồn mở, không phụ thuộc ngoài của PtView Workstation — giúp mã nguồn của bạn chạy nhanh, nhất quán và tách biệt an toàn khỏi giao diện desktop.

![Demo chạy plugin SDK tùy chỉnh trên PtView Workstation](/img/screenshots/sdk-plugins-demo.gif)

<!-- truncate -->

## Điểm mạnh của `PTView.SDK`

1. **Không phụ thuộc thư viện ngoài (Zero External Dependencies)**: Chỉ dựa trên `.NET 10` thuần, không dính tới WPF, Windows Forms hay SDK kết nối sàn.
2. **Cách ly tiến trình (Out-of-Process Isolation)**: Plugin chạy trong tiến trình riêng biệt, giúp các phép tính nặng hay lỗi ngoại lệ không làm treo hoặc sập giao diện biểu đồ chính.
3. **Khởi tạo dự án 1 click & Hot-Reload trực tiếp**:
   - **Chỉ báo (Indicators)**: Chuột phải vào bất kỳ chỉ báo có sẵn nào trong **Navigator** → **Clone & Edit in IDE...** (hoặc **New Indicator (IDE)**).
   - **Chiến lược (Strategies)**: Chọn chiến lược mẫu trong **Strategy Lab** → **Clone & Edit in IDE** (hoặc **Export SDK v3 Template**).
   - Chỉnh code trong IDE và chạy `dotnet build` — PTView tự phát hiện file biên dịch mới, kiểm tra tương thích ABI và **tự động nạp lại (hot-reload) trên mọi biểu đồ lẫn Strategy Lab** mà không cần khởi động lại ứng dụng!

![Quản lý Plugin chiến lược trong Strategy Lab](/img/screenshots/strategy-lab-plugins.png)

---

## Ví dụ nhanh: Một Indicator C# tối giản (`IndicatorBase`)

Mỗi chỉ báo chỉ cần khai báo `OnInit()` để gắn bộ đệm hiển thị (plot buffer) và `Calculate(IndicatorInput input)` để tính toán tăng dần theo từng cây nến:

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
        description: "Computes (High + Low + Close) / 3 for each bar.",
        type: IndicatorType.Overlay,
        parameters: [],
        plots:
        [
            new IndicatorPlot(PlotTypical, "Typical Price", PlotStyle.Line, ColorRgba.PtCyan, lineWidth: 2)
        ],
        category: "Price Action");

    protected override void OnInit()
    {
        _outputBuffer = GetPlotBuffer(PlotTypical);
    }

    public override void Calculate(IndicatorInput input)
    {
        if (_outputBuffer == null) return;
        var candle = input.Candles[input.CurrentIndex];
        double typical = (double)(candle.High + candle.Low + candle.Close) / 3.0;
        _outputBuffer.SetValue(input.CurrentIndex, typical);
    }
}
```

---

## Strategy SDK v3: Viết một lần, chạy trên mọi môi trường

Với **`StrategyBase`** (`PTView.SDK v0.3.0`), cùng một mã nguồn chiến lược C# của bạn sẽ vận hành đồng bộ trên:

- **Strategy Lab v2** (Backtest theo khoảng ngày, Visual Playback 60 FPS, Grid Search, Walk-Forward, Monte Carlo và Danh mục đa cặp tiền)
- **Bot Console** (Chạy nền 24/7 ở chế độ Paper, Signal Webhook, Exchange Testnet hoặc Exchange Mainnet)
- **Các khối lắp ghép Composable Blocks** (`ISignalSource`, `IPositionSizingModel`, `IRiskBracketModel`, `IRegimeFilter`, `IWebhookPayloadFormatter`)

Nhờ cơ chế kiểm soát **zero-lookahead** nghiêm ngặt và khai báo `ParameterSchema`, toàn bộ thanh trượt tham số, dải tối ưu hóa `Min / Step / Max` và lớp hiển thị trên biểu đồ sẽ được PTView sinh tự động.

:::tip Bắt đầu lập trình ngay hôm nay
Đọc đầy đủ tài liệu **[Làm quen PTView.SDK](/sdk/getting-started)**, **[Phát triển Indicator](/sdk/indicator-development)**, **[Phát triển Strategy SDK v3](/sdk/strategy-development)** và **[Composable Blocks](/sdk/composable-blocks)** — hoặc xem mã nguồn mẫu tại [GitHub (`vntradesoft/ptview-sdk`)](https://github.com/vntradesoft/ptview-sdk).
:::
