---
sidebar_position: 4
title: Phát Triển Chiến Lược SDK v3
---

# Phát Triển Chiến Lược Định Lượng (`PTView.SDK` v3)

`PTView.SDK` v3 cung cấp **Nền tảng Siêu dữ liệu Thống nhất** (`PTView.SDK.Metadata`, không phụ thuộc thư viện ngoài) cùng bộ API **`PTView.SDK.Strategies`** dạng mô-đun giúp bạn viết chiến lược C# chạy đồng nhất trên cả **Strategy Lab** (Backtest, Visual Playback 60fps, Tối ưu Grid / Walk-Forward, Monte Carlo, Danh mục đa coin) lẫn **Bot Console** (Đa Bot 24/7 Paper, Signal Webhook và BYOK tùy chọn).

:::tip Cách Bắt Đầu Nhanh Nhất (Xem Mã Nguồn Mẫu & 1 Chạm Clone Sang IDE)
Chọn bất kỳ chiến lược nào trong 5 chiến lược mẫu `MẪU HỌC TẬP / THAM KHẢO` ở **Strategy Lab** rồi bấm **Xem Code** để xem mã nguồn C# gốc, hoặc bấm **Clone & Sửa trong IDE** (hay **Xuất Mẫu SDK v3** ở **Tab 5 — Plugin**) để tự tạo dự án `.NET 10` tại `Documents\PTView\StrategyProjects\` kèm sẵn `PTView.SDK.dll`, `plugin.json` (`sourceProjectPath`), `.vscode/tasks.json` và tự động `PostBuild` hot-reload vào PTView. Bạn cũng có thể khai báo `Metadata.UsageTier` (`Custom`, `StudyReference`, `Production`) và `Metadata.UsageNotice` cho chiến lược của mình.
:::

---

## 1. Khai Báo Tham Số Bất Biến Với `ParameterSchema`

SDK v3 sử dụng các trường `ParameterDescriptor` bất biến bên trong `ParameterSchema`. Cửa sổ **Strategy Lab** sẽ tự động sinh thẻ tham số (gồm Raw Key, nhãn Group/Type/OPT, Mô tả, thanh trượt `Min / Step / Default / Max`, quy tắc ẩn/hiện động `ParameterVisibilityRule`, nút Reset riêng từng trường và miền quét Grid Search):

```csharp
using PTView.SDK.Metadata;

var schema = new ParameterSchema(
    schemaVersion: 2,
    parameters:
    [
        ParameterDescriptor.Int(
            key: "FastEma",
            displayName: "Chu kỳ EMA Nhanh",
            defaultValue: 20,
            min: 5,
            max: 100,
            step: 1,
            group: "Trend",
            description: "Đường trung bình động EMA nhanh xác định xu hướng ngắn hạn.",
            isOptimizable: true,
            optimizationHint: new ParameterOptimizationHint(10, 40, 5)),

        ParameterDescriptor.Int(
            key: "SlowEma",
            displayName: "Chu kỳ EMA Chậm",
            defaultValue: 50,
            min: 20,
            max: 250,
            step: 1,
            group: "Trend",
            description: "Đường EMA chậm xác định xu hướng chủ đạo.",
            isOptimizable: true,
            optimizationHint: new ParameterOptimizationHint(40, 120, 10)),

        ParameterDescriptor.Bool(
            key: "EnableHtfFilter",
            displayName: "Bật Lọc Xu Hướng Khung Lớn",
            defaultValue: true,
            group: "Filter",
            description: "Yêu cầu nến khung thời gian lớn đã đóng xác nhận cùng xu hướng."),

        ParameterDescriptor.TimeFrame(
            "HigherTimeFrame",
            "Khung Thời Gian Lớn",
            "4h",
            group: "Filter",
            description: "Khung thời gian lớn chống nhìn trước tương lai khi bật bộ lọc.",
            visibilityRule: new ParameterVisibilityRule("EnableHtfFilter", ["true"]))
    ],
    migrations:
    [
        new ParameterMigrationRule(TargetSchemaVersion: 2, OldKey: "FastLen", NewKey: "FastEma")
    ]);
```

---

## 2. Các Bề Mặt API Của `IStrategyContext` & Vòng Đời Chiến Lược

Kế thừa `StrategyBase` cho phép bạn truy cập trực tiếp **9** bề mặt chuẩn hóa (`Portfolio`, `Orders`, `Market`, `Indicators`, `Data`, `Components`, `Chart`, `State`, `Notify`, cùng `Context.Parameters`):

| Bề mặt (Surface) | Chức năng chính |
|---|---|
| **`Portfolio`** (`Context.Portfolio`) | `CashBalance`, `Equity`, `AvailableMargin`, `UsedMargin`, `TotalUnrealizedPnl`, `CurrentDrawdownPercent`, `HasOpenPosition`, `OpenPositions`, `OpenOrders`, `Balances`, `IsUserDataConnected`, cùng nhóm hàm truy vấn đa sàn `GetBalance(asset, exchange)`, `GetPositions(exchange, symbol)`, `GetOpenOrders(exchange, symbol)`, `IsExchangeUserDataConnected(exchange)` |
| **`Orders`** (`Context.Orders`) | `PlaceOrder(StrategyOrderRequest)`, `ModifyOrder(...)`, `CancelOrder(id)`, `CancelOrdersByTag(tag)`, `CancelAllOrders()`, `ClosePosition(...)`, `CloseAllPositions(...)`, `ModifyPositionBracket(sl, tp)`, `MoveStopToBreakeven()` |
| **`Market`** (`Context.Market`) | `Symbol`, `Exchange`, `MarketType`, `PrimaryTimeFrame`, `ExecutionMode`, `IsWarmingUp`, `BestBid`, `BestAsk`, `MarkPrice`, `SpreadBps`, `Instrument` (`TickSize`, `StepSize`, `MinQuantity`, `MinNotionalUsd`, `MakerFeeRate`, `TakerFeeRate`, `MaxLeverage`) |
| **`Indicators` & `Data`** | Gọi bất kỳ chỉ báo Built-in hoặc Custom `.dll` nào qua `Indicators.Create(...)`, gọi `.PlotOnChart(...)` để vẽ tự động trên cả biểu đồ Backtest của **Strategy Lab** lẫn biểu đồ Live từng Bot trong **Bot Console**, và gọi `Data.RequestSeries(tfCode)` để đọc nến khung lớn (MTF) chống nhìn trước tương lai |
| **`Components`** (`Context.Components`) | Tra cứu (`ListComponents(...)`) và khởi tạo bản thể cô lập riêng cho từng chiến lược từ các SDK module tích hợp hoặc plugin ngoài (`CreateSizingModel`, `CreateBracketModel`, `CreateRegimeFilter`, `CreateSignalSource`) — an toàn tuyệt đối khi chạy Grid Search song song hoặc nhiều Bot đồng thời |
| **`Chart`** (`Context.Chart`) | `DrawHorizontalLine(...)`, `DrawMarker(...)`, `DrawZone(...)`, `RemoveDrawing(...)`, `ClearDrawings()` — hiển thị trực tiếp trên biểu đồ nến của Strategy Lab |
| **`State` & `Notify`** | Lưu trạng thái tùy biến theo khóa (`State.Set<T>` / `State.TryGet<T>`), ghi nhật ký phân nhóm cấu trúc (`Notify.Debug`, `Notify.Info`, `Notify.Warn`, `Notify.Error`, `Notify.Log`), phát cảnh báo (`Notify.Alert`) và gửi tin nhắn Telegram 24/7 tới bot mặc định hoặc bot chỉ định theo tên (`Notify.SendTelegram`) |

### Các Hook Vòng Đời & Sự Kiện Tài Khoản Đa Sàn (UserDataTracker)
- `protected override void OnInit()` — Đọc `Context.Parameters`, đăng ký chỉ báo (`.PlotOnChart(...)`) và chuỗi dữ liệu đa khung (`Data.RequestSeries(...)`).
- `public override void OnWarmupCompleted()` — Kích hoạt một lần ngay khi hoàn tất làm ấm chỉ báo (warmup) và bước vào giai đoạn giao dịch chính thức.
- `public override void OnBar(in StrategyBarInput input)` / `OnTick(in StrategyTickInput input)` — Xử lý đóng nến và khớp lệnh chi tiết trong lòng nến.
- `public override void OnOrderEvent(in StrategyOrderEvent orderEvent)` — Kích hoạt khi lệnh được tạo, khớp một phần/toàn bộ, hủy hoặc bị từ chối (kèm `Exchange`, `Symbol`, `OrderPrice`, `FeeAsset`, `Source`).
- `public override void OnPositionEvent(in StrategyPositionEvent positionEvent)` — Kích hoạt khi vị thế mở mới, nhồi thêm, cập nhật, chốt một phần hoặc đóng hoàn toàn (kèm `Exchange`, `Symbol`, `UnrealizedPnl`, `LiquidationPrice`, `Leverage`, `StopLossPrice`, `TakeProfitPrice`).
- `public override void OnAccountEvent(in StrategyAccountEvent accountEvent)` — Kích hoạt khi số dư tài sản (`Available`, `Total`, `Locked`) hoặc `Equity` tài khoản thay đổi.
- `public override void OnTradeEvent(in StrategyUserTradeEvent tradeEvent)` — Kích hoạt cho từng lượt khớp lệnh riêng lẻ (`TradeId`, `OrderId`, `Price`, `Quantity`, `Fee`, `FeeAsset`, `IsMaker`, `Exchange`).
- `public override void OnUserDataConnectionChanged(in StrategyUserDataConnectionEvent connectionEvent)` — Kích hoạt khi luồng WebSocket riêng tư của sàn kết nối hoặc rớt mạng (`Exchange`, `StreamKind`, `IsConnected`).
- `OnFundingEvent(...)`, `OnTimer(...)`, `OnParametersUpdated(...)`, `OnStop(string reason)` — Xử lý thanh toán phí funding, cập nhật tham số nóng và dọn dẹp khi dừng bot.

:::info Đồng Nhất Đa Sàn Giữa Backtest, Paper & Tài Khoản Sàn Thực
- **Backtest & Live Paper**: Toàn bộ các sự kiện (`OnOrderEvent`, `OnPositionEvent`, `OnAccountEvent`, `OnTradeEvent`, `OnFundingEvent`, `OnStop`) đều được phát đồng bộ với `Source = StrategyEventSource.Simulated`.
- **Giao dịch thực tế (Testnet/Demo & Mainnet trên cả 29 sàn hỗ trợ)**: PTView tự động chạy `UserDataTracker` WebSocket riêng tư (dùng chung kết nối cho các bot cùng API Key và tự đối chiếu REST khi rớt mạng). Khi bot vừa khởi chạy, số dư/lệnh/vị thế hiện có sẽ được nạp ngầm vào `Context.Portfolio` mà **không** phát bão sự kiện cũ — chỉ các thay đổi mới sau khi chạy mới kích hoạt callback (`ExchangePush` / `ExchangePoll`).
- **Đặt/hủy lệnh phản ứng an toàn & Cầu chì Rủi ro riêng từng Bot**: Bạn có thể gọi thẳng `Orders.PlaceOrder`, `Orders.CancelOrder`, `Orders.ClosePosition` bên trong `OnOrderEvent`, `OnPositionEvent`, `OnAccountEvent` hoặc `OnTradeEvent`. Mọi thao tác đều đi qua hàng đợi hoãn (Deferred Queue), bộ lọc quản trị rủi ro và **Cầu chì tự ngắt (Circuit Breaker — tối đa 5 lệnh/callback và 5 vòng phản ứng liên tiếp)**. Các giới hạn quản trị rủi ro riêng từng Bot cấu hình trên Bot Console (`MaxOrderNotionalUsd`, `MaxDailyLossUsd`, `MaxDrawdownPercent`) mặc định tắt, không bao giờ chặn lệnh đóng/reduce-only/hủy, và luôn phát `OnOrderEvent` với `Status = "Rejected"` khi chặn lệnh mở mới để code chiến lược đồng bộ trạng thái nội bộ chính xác.
:::

### Ví Dụ: Bắt Sự Kiện Vị Thế, Số Dư & Khớp Lệnh Đa Sàn

```csharp
public override void OnPositionEvent(in StrategyPositionEvent pos)
{
    Notify.Log(
        $"[{pos.Exchange}] Vị thế {pos.EventKind}: {pos.Side} {pos.Quantity} {pos.Symbol} @ {pos.EntryPrice}",
        StrategyLogLevel.Info,
        title: pos.EventKind,
        category: StrategyLogCategory.Position);

    // Ví dụ: tự động hủy toàn bộ lệnh chờ còn sót lại ngay khi vị thế đã mở
    if (pos.EventKind == "PositionOpened" && Portfolio.GetOpenOrders(pos.Exchange, pos.Symbol).Count > 0)
    {
        Orders.CancelAllOrders();
    }
}

public override void OnAccountEvent(in StrategyAccountEvent account)
{
    var usdt = Portfolio.GetBalance("USDT", account.Exchange);
    if (usdt is { Available: < 50m })
    {
        Notify.Alert(
            title: "Số dư khả dụng thấp",
            message: $"[{account.Exchange}] USDT khả dụng chỉ còn {usdt.Value.Available:N2}.",
            severity: StrategyLogLevel.Warning,
            sendToTelegram: true,
            telegramBotAlias: "RiskBot");
    }
}

public override void OnTradeEvent(in StrategyUserTradeEvent trade)
{
    Notify.Log(
        $"[{trade.Exchange}] Khớp {trade.Side} {trade.Quantity} {trade.Symbol} @ {trade.Price} (Phí: {trade.Fee} {trade.FeeAsset}, Maker={trade.IsMaker})",
        StrategyLogLevel.Info,
        title: "TradeFill",
        category: StrategyLogCategory.Trade);
}

public override void OnUserDataConnectionChanged(in StrategyUserDataConnectionEvent conn)
{
    if (!conn.IsConnected)
    {
        Notify.Alert(
            title: "Mất kết nối luồng riêng tư",
            message: $"[{conn.Exchange}] Luồng {conn.StreamKind} vừa ngắt kết nối — đang dự phòng bằng REST.",
            severity: StrategyLogLevel.Warning,
            sendToTelegram: true);
    }
}
```

### Nhật Ký Cấu Trúc & Gửi Telegram Đa Bot (`Notify`)

Dùng `Context.Notify` (`Notify`) để gỡ lỗi không tốn RAM và gửi cảnh báo Telegram 24/7 ngay từ code chiến lược:

- **Chặn cấp phát chuỗi dư thừa với `Notify.IsDebugEnabled`**: Khi ghi log ở tần suất cao trong `OnBar` / `OnTick`, kiểm tra cờ trước khi ghép chuỗi:
  ```csharp
  if (Notify.IsDebugEnabled)
  {
      Notify.Debug($"Bar={input.CurrentIndex} EMA={fastNow:N2}/{slowNow:N2} RSI={rsiNow:N2}", title: "Indicators");
  }
  ```
- **Hàm ghi nhanh & Phân nhóm nhật ký (`Details`)**:
  - Dùng `Notify.Debug(msg, title, details)`, `Notify.Info(...)`, `Notify.Warn(...)`, `Notify.Error(...)` cho log nhóm `Strategy`, hoặc gọi `Notify.Log(message, level, title, category, details)` với bất kỳ `StrategyLogCategory` nào (`Strategy`, `Signal`, `Order`, `Position`, `Account`, `Trade`, `Connection`, `Funding`, `Telegram`, `System`, `Exception`).
  - Tham số tùy chọn `details` sẽ hiển thị trong ngăn Chi tiết/StackTrace của trình xem Log và lưu tự động (đã che bí mật) ra cả `.jsonl` lẫn `.log` căn cột trong thư mục phiên của chiến lược.
- **Gửi Telegram đa bot trực tiếp (`Notify.SendTelegram` & `Notify.Alert`)**:
  ```csharp
  // Gửi qua bot Telegram đã cấu hình cho Bot Live (hoặc bot mặc định trong Cài đặt -> Chiến lược & Thực thi)
  Notify.SendTelegram("Xác nhận Breakout", $"Long {Market.Symbol} @ {close:N2}");

  // Chỉ định cứng gửi qua đúng 1 Telegram bot theo tên (Alias) kèm bảng thông số
  Notify.SendTelegram(new StrategyTelegramMessage(
      Title: "Kèo độ tin cậy cao",
      Message: $"<b>{Market.Symbol}</b> vượt kháng cự @ <code>{close:N2}</code>",
      Level: StrategyLogLevel.Info,
      BotAlias: "VipSignalsBot",
      Fields: new Dictionary<string, string>
      {
          ["Khung giờ"] = Market.PrimaryTimeFrame.Code,
          ["RSI(14)"] = $"{rsiNow:N2}"
      }));
  ```

:::warning Quy Tắc An Toàn Định Tuyến & Chạy Thử Khi Backtest
- **Không tự ý chuyển sang bot khác khi chỉ định sai tên**: Nếu code C# chỉ định rõ `telegramBotAlias: "VipSignalsBot"` nhưng bot đó không tồn tại hoặc đang bị tắt trong **Cài đặt → Thông báo**, PTView sẽ ghi cảnh báo `Warning` và **tuyệt đối không** âm thầm chuyển tin sang bot/nhóm Telegram khác.
- **An toàn khi Backtest**: Trong lúc Backtest tại Strategy Lab, `Notify.SendTelegram` và `Notify.Alert(..., sendToTelegram: true)` không gọi mạng ra ngoài mà chỉ ghi dòng xem trước `[Backtest Dry-Run]` ở nhóm `Telegram` để bạn kiểm tra nội dung trước khi chạy thật.
- **Chống spam tự động**: Các tin Telegram chạy thực tế được giới hạn tốc độ theo từng bot (burst 5 tin, tối đa 10 tin/phút) và tiếp tục hoạt động 24/7 ngay cả khi đóng cửa sổ ứng dụng chính.
:::

---

## 3. Mã Nguồn Chiến Lược Hoàn Chỉnh (`StrategyBase`)

Ví dụ sau khớp chính xác với dự án mẫu đã kiểm chứng tại `plugins/Examples/SampleRsiTrendStrategy/RsiTrendPullbackStrategy.cs`:

```csharp
using PTView.SDK.Metadata;
using PTView.SDK.Models;
using PTView.SDK.Strategies;

namespace SampleRsiTrendStrategy;

public sealed class RsiTrendPullbackStrategy : StrategyBase
{
    private IStrategyIndicatorHandle? _fastEma;
    private IStrategyIndicatorHandle? _slowEma;
    private IStrategyIndicatorHandle? _rsi;
    private IStrategyIndicatorHandle? _atr;
    private IStrategySeriesHandle? _htfSeries;

    private double _rsiPullbackThreshold = 45.0;
    private decimal _atrStopMult = 1.8m;
    private decimal _rewardRiskRatio = 2.2m;
    private double _riskPercent = 1.0;
    private bool _enableHtfFilter = true;

    public override StrategyMetadata Metadata { get; } = new(
        id: "example.strategy.rsi_trend_pullback",
        name: "RSI Trend Pullback (External SDK v3)",
        shortName: "RSI Pullback",
        description: "Xu hướng EMA kép + điểm kéo ngược RSI + lọc khung lớn chống nhìn trước + SL/TP theo ATR tự dời hòa vốn.",
        schema: new ParameterSchema(1,
        [
            ParameterDescriptor.Int("FastEma", "EMA Nhanh", 20, min: 5, max: 100, step: 1, group: "Trend", isOptimizable: true),
            ParameterDescriptor.Int("SlowEma", "EMA Chậm", 50, min: 20, max: 250, step: 1, group: "Trend", isOptimizable: true),
            ParameterDescriptor.Int("RsiPeriod", "Chu kỳ RSI", 14, min: 5, max: 30, step: 1, group: "Momentum"),
            ParameterDescriptor.Double("RsiPullbackThreshold", "Ngưỡng Pullback RSI", 45.0, min: 20.0, max: 60.0, step: 1.0, group: "Momentum"),
            ParameterDescriptor.Double("AtrStopMultiplier", "Hệ số SL theo ATR", 1.8, min: 0.5, max: 5.0, step: 0.1, group: "Risk", unit: "x ATR"),
            ParameterDescriptor.Double("RewardRiskRatio", "Tỷ lệ R:R", 2.2, min: 1.0, max: 6.0, step: 0.2, group: "Risk", unit: "R"),
            ParameterDescriptor.Double("RiskPercent", "Rủi ro % / Lệnh", 1.0, min: 0.25, max: 5.0, step: 0.25, group: "Risk", unit: "%"),
            ParameterDescriptor.Bool("EnableHtfFilter", "Lọc Xu Hướng Khung Lớn", true, group: "Filter"),
            ParameterDescriptor.TimeFrame("HigherTimeFrame", "Khung Lớn", "4h", group: "Filter",
                visibilityRule: new ParameterVisibilityRule("EnableHtfFilter", ["true"]))
        ]),
        version: "1.0.0",
        author: "PTView SDK Samples");

    protected override void OnInit()
    {
        int fast = Context.Parameters.GetInt("FastEma", 20);
        int slow = Context.Parameters.GetInt("SlowEma", 50);
        int rsiPeriod = Context.Parameters.GetInt("RsiPeriod", 14);
        _rsiPullbackThreshold = Context.Parameters.GetDouble("RsiPullbackThreshold", 45.0);
        _atrStopMult = (decimal)Context.Parameters.GetDouble("AtrStopMultiplier", 1.8);
        _rewardRiskRatio = (decimal)Context.Parameters.GetDouble("RewardRiskRatio", 2.2);
        _riskPercent = Context.Parameters.GetDouble("RiskPercent", 1.0);
        _enableHtfFilter = Context.Parameters.GetBool("EnableHtfFilter", true);
        string htfCode = Context.Parameters.GetString("HigherTimeFrame", "4h");

        _fastEma = Indicators
            .Create("EMA", ParameterValueBag.FromPairs(("Period", fast)))
            .PlotOnChart(colorHex: "#38BDF8", pane: StrategyPlotPane.PriceOverlay, customLabel: $"EMA({fast})");

        _slowEma = Indicators
            .Create("EMA", ParameterValueBag.FromPairs(("Period", slow)))
            .PlotOnChart(colorHex: "#F59E0B", pane: StrategyPlotPane.PriceOverlay, customLabel: $"EMA({slow})");

        _rsi = Indicators
            .Create("RSI", ParameterValueBag.FromPairs(("Period", rsiPeriod)))
            .PlotOnChart(colorHex: "#A855F7", pane: null, customLabel: $"RSI({rsiPeriod})");

        _atr = Indicators.Create("ATR", ParameterValueBag.FromPairs(("Period", 14)));
        _htfSeries = _enableHtfFilter ? Data.RequestSeries(htfCode) : null;
    }

    public override void OnWarmupCompleted()
    {
        State.Set("SignalsCount", 0);
        Notify.Alert("Sample Plugin Sẵn Sàng", $"Khởi tạo trên {Market.Exchange}:{Market.Symbol} ({Market.PrimaryTimeFrame.Code}).");
    }

    public override void OnBar(in StrategyBarInput input)
    {
        if (_fastEma is not { IsReady: true } || _slowEma is not { IsReady: true } ||
            _rsi is not { IsReady: true } || _atr is not { IsReady: true })
            return;

        if (!_fastEma.TryGetValue(0, 0, out double fastNow) ||
            !_slowEma.TryGetValue(0, 0, out double slowNow) ||
            !_rsi.TryGetValue(0, 0, out double rsiNow) ||
            !_rsi.TryGetValue(0, 1, out double rsiPrev) ||
            !_atr.TryGetValue(0, 0, out double atrVal) || atrVal <= 0.0)
            return;

        if (Portfolio.HasOpenPosition)
            return;

        // Chỉ đọc nến khung lớn đã đóng hoàn tất (Zero-Lookahead)
        bool htfLongOk = !_enableHtfFilter || _htfSeries is not { AvailableBars: >= 2 } ||
                         _htfSeries.GetCandle(0).Close >= _htfSeries.GetCandle(1).Close;

        decimal close = input.CurrentBar.Close;
        if (fastNow > slowNow && htfLongOk && rsiPrev <= _rsiPullbackThreshold && rsiNow > _rsiPullbackThreshold)
        {
            decimal slDist = Math.Max(close * 0.003m, (decimal)atrVal * _atrStopMult);
            decimal sl = Math.Max(0.0001m, close - slDist);
            decimal tp = close + (slDist * _rewardRiskRatio);

            Orders.PlaceOrder(new StrategyOrderRequest(
                Side: StrategySignalSide.Long,
                Type: StrategyOrderType.Market,
                RiskPercent: _riskPercent,
                StopLossPrice: sl,
                TakeProfitPrice: tp,
                AutoBreakevenAtR: 1.0m,
                SetupTag: "RsiPullback_Long"));

            int count = State.TryGet<int>("SignalsCount", out var prev) ? prev + 1 : 1;
            State.Set("SignalsCount", count);
            Chart.DrawMarker(input.CurrentBar.OpenTimeMs, close, $"L#{count}", StrategyMarkerKind.ArrowUp, "#10B981");
            Notify.Info($"Tín hiệu Long #{count} @ {close:N2} (SL {sl:N2}, TP {tp:N2})", title: "LongSignal");
        }
    }
}
```

---

## 4. Đóng Gói Thành Plugin Ngoài (`IPTViewPlugin` & `plugin.json`)

Khai báo lớp triển khai `IPTViewPlugin` để đăng ký đồng thời một hoặc nhiều Chiến lược, Chỉ báo và Bộ định dạng Webhook trong cùng 1 tệp `.dll`:

```csharp
using PTView.SDK.Plugins;

namespace SampleRsiTrendStrategy;

public sealed class RsiTrendPullbackPlugin : IPTViewPlugin
{
    public PluginMetadata Metadata { get; } = new(
        Id: "example.quant.rsi_trend_pullback",
        Name: "RSI Trend Pullback (External Sample)",
        Version: new Version(1, 0, 0),
        Description: "Plugin chiến lược SDK v3 kết hợp xu hướng EMA kép, điểm kéo ngược RSI và quản trị vốn ATR.",
        Author: "PTView SDK Samples",
        IsBuiltIn: false);

    public Task InitializeAsync(IPluginContext context, CancellationToken ct = default)
    {
        context.RegisterStrategy<RsiTrendPullbackStrategy>();
        context.LogInfo("SampleRsiTrendStrategy plugin initialized and registered.");
        return Task.CompletedTask;
    }

    public Task StartAsync(CancellationToken ct = default) => Task.CompletedTask;
    public Task StopAsync(CancellationToken ct = default) => Task.CompletedTask;
    public void Dispose() { }
}
```

Tạo thêm tệp khai báo `plugin.json` nằm cạnh tệp `.dll` biên dịch:

```json
{
  "schemaVersion": 2,
  "id": "example.quant.rsi_trend_pullback",
  "name": "RSI Trend Pullback (External Sample)",
  "version": "1.0.0",
  "minSdkVersion": "0.2.0",
  "author": "PTView SDK Samples",
  "description": "Plugin chiến lược C# độc lập minh họa PTView.SDK v3.",
  "entryPointDll": "SampleRsiTrendStrategy.dll"
}
```

---

## 5. Biên Dịch, Nạp Vào Strategy Lab & Tải Lại Nóng (Hot-Reload)

1. Biên dịch dự án với target `net10.0` tham chiếu `PTView.SDK`:
   ```powershell
   dotnet build -c Release
   ```
2. Mở **Strategy Lab → Tab 5 (Plugin)** và bấm **Nạp .DLL** (chọn `bin\Release\net10.0\YourStrategy.dll`) hoặc **Nạp Thư mục** (chọn thư mục chứa `plugin.json` và `.dll`).
3. PTView tự sao chép gói vào `%LocalAppData%\PTView\Plugins` — chiến lược sẽ xuất hiện ngay trong danh sách chọn và tự động tải ở mọi lần khởi động sau.
4. Khi chỉnh sửa và biên dịch lại mã nguồn, chỉ cần bấm nút **Reload** trên dòng plugin trong **Tab 5 (Plugin)** để cập nhật nóng mà không cần tắt mở lại ứng dụng.
