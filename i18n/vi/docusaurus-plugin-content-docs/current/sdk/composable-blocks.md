---
sidebar_position: 5
title: Khối Lego Lắp Ghép & Webhook
---

# Khối Lego Lắp Ghép & Webhook Formatters

Thay vì phải viết nguyên một chiến lược giao dịch nguyên khối từ đầu, `PTView.SDK` cho phép bạn xây dựng — và gọi dùng trực tiếp ngay bên trong plugin C# `StrategyBase` qua **`Components`** (`IStrategyContext.Components`) — các **Khối SDK Module** và **Webhook Formatter** chạy đồng nhất giữa Backtest trong Strategy Lab và Bot Console 24/7.

```mermaid
flowchart LR
    Signal["ISignalSource (Tín hiệu vào/thoát)"] --> Filter["IRegimeFilter (Lọc phiên / xu hướng)"]
    Filter --> Bracket["IRiskBracketModel (SL / Multi-TP / Trail)"]
    Bracket --> Sizing["IPositionSizingModel (Tính khối lượng)"]
    Sizing --> Exec["Khớp lệnh hoặc IWebhookPayloadFormatter"]
```

| Interface | `ComponentKind` | Vai Trò | Hàm Đăng Ký | Gọi Trong `StrategyBase` |
|---|---|---|---|---|
| `ISignalSource` | `SignalBlock` | Phát tín hiệu vào/thoát lệnh Long/Short trên từng nến | `context.RegisterSignalSource(...)` | `Components.CreateSignalSource(id, cfg)` |
| `IRegimeFilter` | `RegimeFilter` | Cho phép hoặc chặn lệnh mới (theo phiên giờ, ADX, biến động, chuỗi thua) | `context.RegisterRegimeFilter(...)` | `Components.CreateRegimeFilter(id, cfg)` |
| `IRiskBracketModel` | `RiskBracketModel` | Tính SL/TP ban đầu, chốt lời nhiều mốc, trailing stop hoặc cắt theo thời gian | `context.RegisterBracketModel(...)` | `Components.CreateBracketModel(id, cfg)` |
| `IPositionSizingModel` | `PositionSizingModel` | Tính khối lượng lệnh theo vốn, khoảng cách SL hoặc độ biến động ATR | `context.RegisterSizingModel(...)` | `Components.CreateSizingModel(id)` |
| `IWebhookPayloadFormatter` | `WebhookFormatter` | Chuyển `WebhookSignalEnvelope` sang chuỗi JSON/text tùy chỉnh cho dịch vụ ngoài | `context.RegisterWebhookFormatter(...)` | Chọn trực tiếp ở ngăn Deploy Bot |

### 7 SDK Module Tích Hợp Sẵn Gọi Trực Tiếp Qua `Components`

PTView tích hợp sẵn 7 SDK module (gắn nhãn **`SDK MODULE`** kèm nút **Chép C#** 1 chạm tại **Strategy Lab → Tab 5 Plugin → Component Catalog**):

| Mã Component (`Id`) | Loại (`Kind`) | Chức Năng |
|---|---|---|
| `PTView.Sizing.FixedRiskPercent` | `PositionSizingModel` | Tính khối lượng lệnh sao cho khoảng cách SL đúng bằng `%` rủi ro trên vốn |
| `PTView.Sizing.HalfKelly` | `PositionSizingModel` | Tính khối lượng theo Half-Kelly có giới hạn trần `maxRiskCapPct` |
| `PTView.Sizing.AtrVolatilityTarget` | `PositionSizingModel` | Chuẩn hóa khối lượng nghịch đảo theo biến động ATR |
| `PTView.Bracket.AtrMultiTp` | `RiskBracketModel` | SL theo bội số ATR + chốt một phần TP1 tự dời hòa vốn + TP cuối & trailing |
| `PTView.Bracket.StructureSwing` | `RiskBracketModel` | SL theo đỉnh/đáy swing N nến + tùy chọn thoát theo thời gian (`maxBarsInTrade`) |
| `PTView.Filter.SessionUtc` | `RegimeFilter` | Giới hạn vào lệnh theo giờ UTC (`startHourUtc..endHourUtc`) và bỏ cuối tuần |
| `PTView.Filter.AdxRegime` | `RegimeFilter` | Lọc sức mạnh xu hướng trong khoảng `minAdx..maxAdx` |

```csharp
// Ví dụ: Gọi dùng trực tiếp các SDK module tích hợp hoặc plugin ngoài ngay trong StrategyBase
private IRegimeFilter? _sessionFilter;
private IRiskBracketModel? _bracket;
private IPositionSizingModel? _sizer;
private ParameterValueBag _filterCfg = ParameterValueBag.Empty;
private ParameterValueBag _bracketCfg = ParameterValueBag.Empty;
private ParameterValueBag _sizingCfg = ParameterValueBag.Empty;

protected override void OnInit()
{
    _filterCfg = ParameterValueBag.FromPairs(("startHourUtc", 7), ("endHourUtc", 21), ("skipWeekends", true));
    _bracketCfg = ParameterValueBag.FromPairs(("atrPeriod", 14), ("atrSlMult", 1.8m), ("tp1R", 1.2m), ("finalTpR", 2.5m));
    _sizingCfg = ParameterValueBag.FromPairs(("riskPct", 1.0));

    // Mỗi lần gọi trả về 1 bản thể cô lập riêng — an toàn tuyệt đối khi chạy Grid Search song song & đa Bot
    _sessionFilter = Components.CreateRegimeFilter("PTView.Filter.SessionUtc", _filterCfg);
    _bracket = Components.CreateBracketModel("PTView.Bracket.AtrMultiTp", _bracketCfg);
    _sizer = Components.CreateSizingModel("PTView.Sizing.FixedRiskPercent");
}

public override void OnBar(in StrategyBarInput input)
{
    var side = StrategySignalSide.Long; // Điều kiện tín hiệu của bạn
    if (_sessionFilter is not null && !_sessionFilter.AllowEntry(side, in input, _filterCfg, out _))
        return;

    decimal entry = input.Close(0);
    var plan = _bracket!.ComputeInitialBracket(side, entry, in input, _bracketCfg);
    decimal qty = _sizer!.ComputeQuantity(
        new PositionSizingInput(Portfolio.Equity, Portfolio.AvailableMargin, entry, plan.StopLossPrice, 3m),
        _sizingCfg);

    Orders.PlaceOrder(new StrategyOrderRequest(
        Side: side,
        Quantity: qty,
        StopLossPrice: plan.StopLossPrice,
        TakeProfitPrice: plan.TakeProfitPrice,
        TargetSteps: plan.TargetSteps,
        AutoBreakevenAtR: plan.AutoBreakevenAtR));
}
```

---

## 1. Khối Tín Hiệu Vào/Thoát Lệnh (`ISignalSource`)

Triển khai `ISignalSource` để đóng gói một bộ quy tắc tín hiệu độc lập có thể ghép cặp với bất kỳ khối quản lý vốn, cắt lỗ hay bộ lọc nào:

```csharp
using PTView.SDK.Metadata;
using PTView.SDK.Strategies;

namespace MyTradingBlocks;

public sealed class RsiReboundSignalBlock : ISignalSource
{
    public const string ComponentId = "MyBlocks.Signal.RsiRebound";

    private IStrategyIndicatorHandle? _rsi;
    private double _oversold = 30.0;
    private double _overbought = 70.0;

    public ComponentDescriptor Descriptor { get; } = new(
        Id: ComponentId,
        Kind: ComponentKind.SignalBlock,
        Name: "RSI Rebound Signal",
        ShortName: "RSI_REBOUND",
        Description: "Phát tín hiệu Long khi RSI cắt lên lại vùng quá bán và thoát lệnh khi chạm quá mua.",
        Version: "1.0.0",
        Author: "Trader Dev",
        Category: "Mean Reversion",
        Aliases: ["RSI_REBOUND"],
        Tags: ["rsi", "signal", "rebound"],
        Schema: new ParameterSchema(1,
        [
            ParameterDescriptor.Int("rsiPeriod", "Chu kỳ RSI", 14, min: 5, max: 50, group: "Signal"),
            ParameterDescriptor.Double("oversold", "Ngưỡng Quá Bán", 30.0, min: 10.0, max: 45.0, group: "Signal"),
            ParameterDescriptor.Double("overbought", "Ngưỡng Quá Mua", 70.0, min: 55.0, max: 90.0, group: "Signal")
        ]),
        IsBuiltIn: false);

    public void Initialize(IStrategyContext context, ParameterValueBag parameters)
    {
        int period = parameters.GetInt("rsiPeriod", 14);
        _oversold = parameters.GetDouble("oversold", 30.0);
        _overbought = parameters.GetDouble("overbought", 70.0);
        _rsi = context.Indicators.Create("RSI", ParameterValueBag.FromPairs(("Period", period)));
    }

    public SignalEvaluationResult Evaluate(in StrategyBarInput input)
    {
        if (_rsi is not { IsReady: true })
            return SignalEvaluationResult.None;

        if (!_rsi.TryGetValue(0, 0, out double now) || !_rsi.TryGetValue(0, 1, out double prev))
            return SignalEvaluationResult.None;

        if (prev <= _oversold && now > _oversold)
            return new SignalEvaluationResult(StrategySignalSide.Long, Confidence: 0.85, ReasonTag: "RsiOversoldRebound");

        if (now >= _overbought)
            return new SignalEvaluationResult(null, ShouldExitLong: true, ReasonTag: "RsiOverboughtExit");

        return SignalEvaluationResult.None;
    }
}
```

---

## 2. Bộ Lọc Phiên / Trạng Thái Thị Trường (`IRegimeFilter`)

Triển khai `IRegimeFilter` để lọc lệnh theo khung giờ UTC, sức mạnh xu hướng, trạng thái bó hẹp biến động hoặc giới hạn chuỗi lệnh thua:

```csharp
using PTView.SDK.Metadata;
using PTView.SDK.Strategies;

namespace MyTradingBlocks;

public sealed class LondonNewYorkSessionFilter : IRegimeFilter
{
    public const string ComponentId = "MyBlocks.Filter.LondonNySession";

    public ComponentDescriptor Descriptor { get; } = new(
        Id: ComponentId,
        Kind: ComponentKind.RegimeFilter,
        Name: "Lọc Phiên London & New York (UTC)",
        ShortName: "LDN_NY",
        Description: "Chỉ cho phép mở lệnh mới trong khung giờ UTC thanh khoản cao.",
        Version: "1.0.0",
        Author: "Trader Dev",
        Category: "Session Filter",
        Aliases: ["LONDON_NY"],
        Tags: ["session", "utc", "filter"],
        Schema: new ParameterSchema(1,
        [
            ParameterDescriptor.Int("startHourUtc", "Giờ Bắt Đầu (UTC)", 7, min: 0, max: 23, group: "Session"),
            ParameterDescriptor.Int("endHourUtc", "Giờ Kết Thúc (UTC)", 21, min: 0, max: 23, group: "Session")
        ]),
        IsBuiltIn: false);

    public void Initialize(IStrategyContext context, ParameterValueBag parameters) { }

    public bool AllowEntry(
        StrategySignalSide proposedSide,
        in StrategyBarInput input,
        ParameterValueBag parameters,
        out string? blockReason)
    {
        int start = parameters.GetInt("startHourUtc", 7);
        int end = parameters.GetInt("endHourUtc", 21);
        int hour = input.OpenTime().UtcDateTime.Hour;

        bool inWindow = start <= end
            ? hour >= start && hour <= end
            : hour >= start || hour <= end;

        if (inWindow)
        {
            blockReason = null;
            return true;
        }

        blockReason = $"Ngoài khung giờ giao dịch UTC ({start:D2}:00-{end:D2}:00).";
        return false;
    }
}
```

---

## 3. Khối Quản Lý Rủi Ro & Cắt Lỗ / Chốt Lời (`IRiskBracketModel`)

Triển khai `IRiskBracketModel` để tính SL/TP ban đầu, chốt lời nhiều tầng, tự động dời hòa vốn (auto-breakeven), trailing stop hoặc thoát lệnh theo số nến (time stop):

```csharp
using PTView.SDK.Metadata;
using PTView.SDK.Strategies;

namespace MyTradingBlocks;

public sealed class SwingStopAndTimeExitBracket : IRiskBracketModel
{
    public const string ComponentId = "MyBlocks.Bracket.SwingAndTimeStop";

    public ComponentDescriptor Descriptor { get; } = new(
        Id: ComponentId,
        Kind: ComponentKind.RiskBracketModel,
        Name: "Swing Stop + Time Exit Bracket",
        ShortName: "SWING_TIME",
        Description: "Đặt SL theo đỉnh/đáy N nến gần nhất, chốt lời 2R và tự thoát sau số nến tối đa.",
        Version: "1.0.0",
        Author: "Trader Dev",
        Category: "Risk & Brackets",
        Aliases: ["SWING_TIME"],
        Tags: ["stop-loss", "swing", "time-stop"],
        Schema: new ParameterSchema(1,
        [
            ParameterDescriptor.Int("swingLookback", "Số Nến Tìm Đỉnh/Đáy", 10, min: 3, max: 100, group: "Bracket"),
            ParameterDescriptor.Double("rewardRisk", "Tỷ Lệ Reward / Risk (R)", 2.0, min: 1.0, max: 6.0, unit: "R", group: "Bracket"),
            ParameterDescriptor.Int("maxBarsInTrade", "Số Nến Giữ Lệnh Tối Đa", 48, min: 5, max: 500, group: "Bracket")
        ]),
        IsBuiltIn: false);

    public void Initialize(IStrategyContext context, ParameterValueBag parameters) { }

    public RiskBracketPlan ComputeInitialBracket(
        StrategySignalSide side,
        decimal entryPrice,
        in StrategyBarInput input,
        ParameterValueBag parameters)
    {
        int lookback = parameters.GetInt("swingLookback", 10);
        decimal rr = (decimal)parameters.GetDouble("rewardRisk", 2.0);

        if (side == StrategySignalSide.Long)
        {
            decimal sl = Math.Min(input.LowestLow(lookback), entryPrice * 0.995m);
            decimal risk = Math.Max(entryPrice * 0.002m, entryPrice - sl);
            decimal tp = entryPrice + (risk * rr);
            return new RiskBracketPlan(StopLossPrice: sl, TakeProfitPrice: tp, AutoBreakevenAtR: 1.0m);
        }
        else
        {
            decimal sl = Math.Max(input.HighestHigh(lookback), entryPrice * 1.005m);
            decimal risk = Math.Max(entryPrice * 0.002m, sl - entryPrice);
            decimal tp = Math.Max(0.0001m, entryPrice - (risk * rr));
            return new RiskBracketPlan(StopLossPrice: sl, TakeProfitPrice: tp, AutoBreakevenAtR: 1.0m);
        }
    }

    public RiskBracketPlan? UpdateActiveBracket(
        StrategySignalSide side,
        decimal entryPrice,
        decimal? currentStopLoss,
        decimal? currentTakeProfit,
        int barsInTrade,
        in StrategyBarInput input,
        ParameterValueBag parameters)
    {
        int maxBars = parameters.GetInt("maxBarsInTrade", 48);
        if (barsInTrade >= maxBars)
        {
            return new RiskBracketPlan(
                StopLossPrice: currentStopLoss,
                TakeProfitPrice: currentTakeProfit,
                ForceExitNow: true,
                ExitReason: $"TimeStop({maxBars} bars)");
        }

        return null;
    }
}
```

---

## 4. Khối Quản Lý Khối Lượng Lệnh (`IPositionSizingModel`)

Triển khai `IPositionSizingModel` để tính linh hoạt số lượng tài sản cơ sở dựa trên vốn chủ sở hữu, khoảng cách SL, đòn bẩy hoặc độ biến động ATR:

```csharp
using PTView.SDK.Metadata;
using PTView.SDK.Strategies;

namespace MyTradingBlocks;

public sealed class FixedNotionalSizingModel : IPositionSizingModel
{
    public const string ComponentId = "MyBlocks.Sizing.FixedNotionalUsd";

    public ComponentDescriptor Descriptor { get; } = new(
        Id: ComponentId,
        Kind: ComponentKind.PositionSizingModel,
        Name: "Khối Lượng Cố Định (USD)",
        ShortName: "FIXED_USD",
        Description: "Phân bổ giá trị danh nghĩa USD cố định cho mỗi lệnh, tự giới hạn theo sức mua khả dụng.",
        Version: "1.0.0",
        Author: "Trader Dev",
        Category: "Position Sizing",
        Aliases: ["FIXED_USD"],
        Tags: ["sizing", "notional"],
        Schema: new ParameterSchema(1,
        [
            ParameterDescriptor.Decimal("notionalUsd", "Giá Trị Lệnh (USD)", 250m, min: 10m, max: 100_000m, step: 10m, unit: "USD", group: "Sizing")
        ]),
        IsBuiltIn: false);

    public decimal ComputeQuantity(in PositionSizingInput input, ParameterValueBag parameters)
    {
        if (input.EntryPrice <= 0m)
            return 0m;

        decimal targetUsd = parameters.GetDecimal("notionalUsd", 250m);
        decimal maxUsd = input.AvailableCash * Math.Max(1m, input.Leverage);
        decimal effectiveUsd = Math.Min(targetUsd, maxUsd);
        return Math.Round(effectiveUsd / input.EntryPrice, 4);
    }
}
```

---

## 5. Bộ Định Dạng Signal Webhook (`IWebhookPayloadFormatter`)

Triển khai `IWebhookPayloadFormatter` để kết nối Signal Webhook Bot của PTView với bất kỳ nền tảng thực thi bên thứ ba hoặc máy chủ REST tùy chỉnh nào:

```csharp
using System.Text.Json;
using PTView.SDK.Metadata;
using PTView.SDK.Strategies;

namespace MyTradingBlocks;

public sealed class CustomDeskWebhookFormatter : IWebhookPayloadFormatter
{
    public const string ComponentId = "MyBlocks.Webhook.CustomDesk";

    public ComponentDescriptor Descriptor { get; } = new(
        Id: ComponentId,
        Kind: ComponentKind.WebhookFormatter,
        Name: "Custom Desk JSON Webhook",
        ShortName: "DESK_JSON",
        Description: "Đóng gói tín hiệu chiến lược thành chuẩn JSON gọn nhẹ cho máy chủ giao dịch nội bộ.",
        Version: "1.0.0",
        Author: "Trader Dev",
        Category: "Webhooks",
        Aliases: ["DESK_JSON"],
        Tags: ["webhook", "json"],
        Schema: new ParameterSchema(1,
        [
            ParameterDescriptor.String("accountTag", "Nhãn Tài Khoản", "main-desk", group: "Webhook")
        ]),
        IsBuiltIn: false);

    public string ContentType => "application/json";

    public string FormatPayload(in WebhookSignalEnvelope envelope, ParameterValueBag parameters)
    {
        var payload = new
        {
            signal_id = envelope.SignalId,
            timestamp_ms = envelope.TimestampUtcMs,
            account = parameters.GetString("accountTag", "main-desk"),
            exchange = envelope.Exchange,
            symbol = envelope.Symbol,
            action = envelope.Action,
            side = envelope.Side.ToString().ToLowerInvariant(),
            price = envelope.ReferencePrice,
            qty = envelope.Quantity,
            sl = envelope.StopLossPrice,
            tp = envelope.TakeProfitPrice,
            token = envelope.SignalTokenPlaceholder
        };

        return JsonSerializer.Serialize(payload);
    }
}
```

:::warning Tuyệt Đối Không Hardcode Bí Mật Trong Webhook Formatter
Luôn truyền `envelope.SignalTokenPlaceholder` (hoặc dùng `ParameterDescriptor.SecretRef(...)`). PTView sẽ tự thay thế token thật từ kho lưu trữ mã hóa cục bộ đúng tại thời điểm gửi HTTP để khóa bí mật không bao giờ lộ trong log hay file preset JSON.
:::

---

## 6. Đăng Ký Tất Cả Các Khối Trong `IPTViewPlugin`

Đăng ký đồng thời toàn bộ khối lắp ghép và webhook formatter bên trong `InitializeAsync`:

```csharp
using PTView.SDK.Plugins;

namespace MyTradingBlocks;

public sealed class MyTradingBlocksPlugin : IPTViewPlugin
{
    public PluginMetadata Metadata { get; } = new(
        Id: "com.mycompany.tradingblocks",
        Name: "Bộ Khối Lắp Ghép Chiến Lược Tùy Biến",
        Version: new Version(1, 0, 0),
        Description: "Các khối tín hiệu, bộ lọc, SL/TP, quản lý vốn và webhook tái sử dụng cho PtView.",
        Author: "Trader Dev",
        IsBuiltIn: false);

    public Task InitializeAsync(IPluginContext context, CancellationToken ct = default)
    {
        context.RegisterSignalSource(new RsiReboundSignalBlock());
        context.RegisterRegimeFilter(new LondonNewYorkSessionFilter());
        context.RegisterBracketModel(new SwingStopAndTimeExitBracket());
        context.RegisterSizingModel(new FixedNotionalSizingModel());
        context.RegisterWebhookFormatter(new CustomDeskWebhookFormatter());

        context.LogInfo("Đã đăng ký thành công 5 khối Composable.");
        return Task.CompletedTask;
    }

    public Task StartAsync(CancellationToken ct = default) => Task.CompletedTask;
    public Task StopAsync(CancellationToken ct = default) => Task.CompletedTask;
    public void Dispose() { }
}
```

:::tip Bước Tiếp Theo
Xem [Đóng Gói & Triển Khai Plugin](plugin-packaging.md) để khai báo mục `contributes` trong `plugin.json` (schema v2) và cài đặt / nạp lại nóng file `.dll` trực tiếp tại **Strategy Lab → Tab 5 (Plugin)**.
:::
