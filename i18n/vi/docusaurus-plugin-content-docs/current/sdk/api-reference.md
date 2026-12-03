---
sidebar_position: 7
title: Tra Cứu API SDK Chi Tiết
---

# Bảng Tra Cứu API `PTView.SDK` Chi Tiết

Tài liệu tra cứu kỹ thuật toàn diện bao phủ toàn bộ namespace, interface, lớp cơ sở, record và enum công khai trong `PTView.SDK` (`.NET 10`, không phụ thuộc thư viện ngoài).

---

## 1. Các Hợp Đồng Chỉ Báo (`PTView.SDK.Indicators`)

### `IIndicator`
Giao diện cốt lõi mà mọi chỉ báo kỹ thuật triển khai (`IDisposable`):
- `IndicatorMetadata Metadata { get; }`: Siêu dữ liệu tĩnh mô tả định danh, tham số, nét vẽ, vùng tô và chính sách làm ấm / repaint v2.
- `void Initialize(IndicatorContext context)`: Khởi tạo ngữ cảnh làm việc và bộ đệm đầu ra (gọi lại khi đổi tham số).
- `void Reset()`: Làm sạch các bộ đệm tính toán và đặt lại trạng thái ban đầu.
- `void Calculate(IndicatorInput input)`: Tính toán giá trị cho cây nến tại chỉ số `input.CurrentIndex`.

### `IndicatorBase`
Lớp trừu tượng tiện ích cài đặt sẵn hành vi chung của `IIndicator`:
- `IndicatorContext? Context { get; }`: Ngữ cảnh runtime hiện tại.
- `IIndicatorBuffer? PrimaryOutputBuffer { get; }`: Bộ đệm của nét vẽ đầu tiên trong `Metadata.Plots`.
- `IReadOnlyList<IIndicator> ChildIndicators { get; }`: Danh sách chỉ báo con gắn kèm.
- `T GetParam<T>(string name, T defaultValue)`: Đọc giá trị tham số cấu hình tại runtime.
- `IIndicatorBuffer? GetPlotBuffer(string plotId)`: Lấy bộ đệm đầu ra của một nét vẽ.
- `IIndicatorBuffer RegisterBuffer(string id, IndicatorBufferType type, int capacity)`: Đăng ký bộ đệm phụ (`Calculations` hoặc `ColorIndex`).
- `TChild CreateChildIndicator<TChild>(string subId, params IndicatorParameter[] parameters)` / `AttachChildIndicator<TChild>(...)`: Tạo và lồng ghép chỉ báo con (tự động reset và dispose theo chỉ báo cha).
- `virtual void OnInit()`, `virtual void OnReset()`.

### `IndicatorMetadata`, `IndicatorPlot` & `IndicatorFill`
- `IndicatorMetadata.Create(id, name, shortName, description, type, parameters, plots, category, minValue, maxValue, guideLevels, iconKey, fills)`: Hàm khởi tạo định nghĩa chỉ báo (`IndicatorType.Overlay` hoặc `IndicatorType.SeparatePane`).
- Các thuộc tính v2 tùy chọn trên `IndicatorMetadata`: `Version`, `Author`, `Aliases`, `Tags`, `Schema` (`ParameterSchema?`), `WarmupPolicy` (`IndicatorWarmupPolicy?`), `RepaintPolicy` (`IndicatorRepaintPolicy`), `LocalizationKey`, `ResolvedSchema`, và `ToDescriptor(sourcePluginId)`.
- `IndicatorPlot`: Khai báo `Id`, `DisplayName`, `Style` (`PlotStyle`), `Color` (`ColorRgba`), `LineWidth`, cùng `ColorIndexPlotId` & `ColorPalette` tùy chọn.
- `IndicatorFill`: Tô vùng giữa hai đường `PlotId1` và `PlotId2` với `Color` và `BearishColor` tùy chọn.

### `IndicatorInput` & `IIndicatorBuffer`
- **`IndicatorInput`**:
  - `IReadOnlyList<Candle> Candles`: Danh sách nến lịch sử bất biến.
  - `int CurrentIndex`: Chỉ số cây nến hiện tại đang xử lý.
  - `bool IsIncremental`: `true` khi cập nhật tick cho nến đang hình thành; `false` khi quét chuỗi nến lịch sử.
  - `TimeFrame TimeFrame`: Khung thời gian hiện tại của biểu đồ.
  - `Candle? GetCandle(int barsAgo = 0)`: Đọc nến quá khứ cách hiện tại `barsAgo` nến.
- **`IIndicatorBuffer`**:
  - `double? this[int index]`: Truy cập trực tiếp theo chỉ số nến.
  - `void SetValue(int index, double? value)`: Gán giá trị tại chỉ số nến (tự mở rộng; truyền `null` trong giai đoạn warmup).
  - `double? GetValue(int index)` / `double? GetLastValue()` / `void Clear()`.

---

## 2. Các Mô Hình Dữ Liệu Thị Trường (`PTView.SDK.Models`)

### `Candle` (`readonly record struct`)
- `long OpenTimeMs`, `decimal Open`, `decimal High`, `decimal Low`, `decimal Close`, `decimal Volume`, `bool IsClosed`, `DateTime OpenTimeUtc`.
- `Candle UpdateTick(decimal price, decimal addedVolume, bool isClosed)`: Tạo bản sao nến cập nhật theo tick giá mới.

### `CompactCandle` (`readonly record struct`, 48 bytes)
- Cấu trúc bộ nhớ 48 byte tối ưu (`OpenTimeMs`, `Open`, `High`, `Low`, `Close`, `Volume` dạng `double`) cho lưu trữ lịch sử nhị phân và vẽ đồ thị tốc độ cao.

### `TimeFrame` (`readonly record struct`)
- Các đối tượng tĩnh có sẵn: `OneMinute` (`1m`), `ThreeMinutes` (`3m`), `FiveMinutes` (`5m`), `FifteenMinutes` (`15m`), `ThirtyMinutes` (`30m`), `OneHour` (`1h`), `TwoHours` (`2h`), `FourHours` (`4h`), `SixHours` (`6h`), `TwelveHours` (`12h`), `OneDay` (`1d`), `OneWeek` (`1w`).
- `TimeFrame FromCode(string code)`: Phân tích chuỗi khung thời gian tùy ý (ví dụ `"45m"`, `"3d"`).

### `ColorRgba` (`readonly record struct`)
- Biểu diễn màu 32-bit (`byte R`, `byte G`, `byte B`, `byte A = 255`).
- Bảng màu chuẩn PtView: `PtBlue`, `PtOrange`, `PtAmber`, `PtPurple`, `PtGreen`, `PtRed`, `PtTeal`, `PtSalmon`, `PtYellow`, `PtMuted`, `PtCyan`, `PtBurgundy`.
- Hàm tiện ích: `FromHex(string)`, `FromRgb(r, g, b)`, `FromArgb(a, r, g, b)`, `WithOpacity(double)`.

---

## 3. Vòng Đời Plugin & Manifest (`PTView.SDK.Plugins`)

### `IPTViewPlugin` (`IDisposable`)
Điểm khởi chạy gốc của mỗi assembly plugin:
- `PluginMetadata Metadata { get; }`: `Id`, `Name`, `Version`, `Description`, `Author`, `IsBuiltIn`.
- `Task InitializeAsync(IPluginContext context, CancellationToken ct = default)`: Đăng ký chỉ báo, chiến lược, các khối Composable và webhook formatter.
- `Task StartAsync(CancellationToken ct = default)` / `Task StopAsync(CancellationToken ct = default)`.

### `IPluginContext`
Bề mặt đăng ký truyền vào `IPTViewPlugin.InitializeAsync`:
- `Version SdkVersion { get; }`: Phiên bản SDK runtime hiện tại của ứng dụng.
- `void RegisterIndicator<TIndicator>()` / `void RegisterIndicator(IndicatorMetadata metadata, Func<IIndicator> factory)`
- `void RegisterStrategy<TStrategy>()` / `void RegisterStrategy(StrategyMetadata metadata, Func<ITradingStrategy> factory)`
- `void RegisterSignalSource(ISignalSource signalSource)`
- `void RegisterSizingModel(IPositionSizingModel model)`
- `void RegisterBracketModel(IRiskBracketModel model)`
- `void RegisterRegimeFilter(IRegimeFilter filter)`
- `void RegisterWebhookFormatter(IWebhookPayloadFormatter formatter)`
- `void LogInfo(string message)` / `void LogError(string message, Exception? exception = null)`

### `PluginManifest` (Schema v2), `PluginContributesManifest` & `PluginPermissionsManifest`
- **`PluginManifest`**: `SchemaVersion` (`1` hoặc `2`), `Id`, `Name`, `Version`, `MinSdkVersion`, `Description`, `Author`, `HomepageUrl`, `Tags`, `EntryPointDll`, `EntryPointClass`, `SourceProjectPath` (đường dẫn cục bộ `.csproj` / thư mục để mở IDE & Build/Reload 1 chạm), `Dependencies`, `Contributes`, `Permissions`, cùng hàm `Validate(Version currentSdkVersion)`.
- **`PluginContributesManifest`**: Khai báo trước danh sách mã thành phần (Zero-Load Discovery) cho `Indicators`, `Strategies`, `SignalSources`, `SizingModels`, `BracketModels`, `RegimeFilters`, `WebhookFormatters`.
- **`PluginPermissionsManifest`**: `RequiresNetwork`, `RequiresFileRead`, `SupportsHeadlessWorker` (mặc định `true`).
- **`PluginLifecycleState`**: `Discovered`, `Loaded`, `Initialized`, `Active`, `Disabled`, `Failed`, `Unloaded`.

---

## 4. Các Hợp Đồng Chiến Lược Giao Dịch (`PTView.SDK.Strategies` — SDK v3)

### `ITradingStrategy` & `StrategyBase`
Kế thừa `StrategyBase` để xây dựng chiến lược chạy đồng nhất trên Backtest, Live Paper, Signal Webhook, Testnet và Mainnet (29 sàn hỗ trợ):
- `StrategyMetadata Metadata { get; }`: `Id`, `Name`, `ShortName`, `Description`, `Schema` (`ParameterSchema`), `Version`, `Author`, `Category`, `Aliases`, `Tags`, `Capabilities` (`StrategyCapabilities`), `Dependencies`, `StateSchemaVersion`, `LookaheadSafety`, `UsageTier` (`StrategyUsageTier`: `Custom`, `StudyReference`, `Production`), `UsageNotice`.
- `void Initialize(IStrategyContext context)` / `protected virtual void OnInit()`: Gắn ngữ cảnh thực thi và đăng ký chỉ báo / chuỗi đa khung.
- `void OnWarmupCompleted()`: Kích hoạt một lần ngay khi làm ấm chỉ báo xong.
- `void OnBar(in StrategyBarInput input)` / `void OnTick(in StrategyTickInput tick)`: Xử lý đóng nến và tick trong lòng nến.
- `void OnOrderEvent(in StrategyOrderEvent orderEvent)`: Sự kiện đặt lệnh, khớp lệnh, hủy hoặc bị từ chối (`Exchange`, `Symbol`, `OrderPrice`, `FeeAsset`, `Source`).
- `void OnPositionEvent(in StrategyPositionEvent positionEvent)`: Sự kiện mở vị thế, nhồi thêm, cập nhật, chốt một phần hoặc đóng hoàn toàn (`UnrealizedPnl`, `LiquidationPrice`, `Leverage`, `StopLossPrice`, `TakeProfitPrice`, `Source`).
- `void OnAccountEvent(in StrategyAccountEvent accountEvent)`: Cập nhật số dư tài sản (`Available`, `Total`, `Locked`) và `Equity` ký quỹ.
- `void OnTradeEvent(in StrategyUserTradeEvent tradeEvent)`: Chi tiết từng lượt khớp lệnh riêng lẻ (`TradeId`, `OrderId`, `Price`, `Quantity`, `Fee`, `FeeAsset`, `IsMaker`, `Exchange`, `Source`).
- `void OnUserDataConnectionChanged(in StrategyUserDataConnectionEvent connectionEvent)`: Thông báo khi luồng WebSocket riêng tư của sàn kết nối hoặc ngắt kết nối.
- `void OnFundingEvent(in StrategyFundingEvent fundingEvent)`, `void OnTimer(DateTimeOffset utcNow)`, `void OnParametersUpdated(ParameterValueBag updatedParameters)`, `void OnStop(string reason)`, `void Reset()`.

### `StrategyBarInput` (`readonly struct`) & `StrategyTickInput`
- **`StrategyBarInput`**: `CurrentIndex`, `CurrentBar`, `AvailableBars`, `GetCandle(barsAgo)` (ném `ArgumentOutOfRangeException` nếu `barsAgo < 0`), `Open/High/Low/Close/Volume/OpenTime(barsAgo)`, `HighestHigh(length, startBarsAgo)`, `LowestLow(length, startBarsAgo)`, `TryGetIndicatorValue(plotKey, barsAgo, out value)`.
- **`StrategyTickInput`**: `(TimestampMs, Price, Volume, ParentBarIndex, FormingBar, IsSyntheticIntrabarTick)`.

### `StrategyOrderRequest` & Các Bề Mặt Của `IStrategyContext`
- **`StrategyOrderRequest`**: `Side` (`Long`/`Short`), `Type` (`Market`/`Limit`/`StopMarket`/`StopLimit`), `Quantity`, `RiskPercent`, `LimitPrice`, `StopTriggerPrice`, `StopLossPrice`, `TakeProfitPrice`, `TargetSteps` (`StrategyTargetStep[]`), `AutoBreakevenAtR`, `TrailingStopBps`, `TimeInForce`, `ReduceOnly`, `ClientOrderTag`, `SetupTag`, `Comment`.
- **`Portfolio` (`IStrategyPortfolioView`)**: `Equity`, `CashBalance`, `AvailableMargin`, `UsedMargin`, `TotalUnrealizedPnl`, `DailyRealizedPnl`, `CurrentDrawdownPercent`, `HasOpenPosition`, `PrimaryPositionSide`, `PrimaryPositionQuantity`, `PrimaryPositionEntryPrice`, `OpenPositions`, `OpenOrders`, `Balances`, `IsUserDataConnected`, cùng nhóm hàm đa sàn `GetBalance(asset, exchange)`, `GetPositions(exchange, symbol)`, `GetOpenOrders(exchange, symbol)`, `GetPositionById(positionId)`, `IsExchangeUserDataConnected(exchange)`.
- **`Orders` (`IStrategyOrderApi`)**: `PlaceOrder(in StrategyOrderRequest)`, `ModifyOrder(...)`, `CancelOrder(orderId)`, `CancelOrdersByTag(tag)`, `CancelAllOrders()`, `ClosePosition(closePercent, reason, positionId)`, `CloseAllPositions(reason)`, `ModifyPositionBracket(sl, tp, positionId)`, `MoveStopToBreakeven(positionId)`.
- **`Market` (`IStrategyMarketView`)**: `Exchange`, `Symbol`, `MarketType`, `PrimaryTimeFrame`, `Granularity`, `ExecutionMode`, `IsWarmingUp`, `UtcNow`, `Instrument` (`StrategyInstrumentInfo`), `BestBid`, `BestAsk`, `MarkPrice`, `SpreadBps`.
- **`Indicators` (`IStrategyIndicatorFactory` → `IStrategyIndicatorHandle`)**: `Create(idOrAlias, parameters, timeFrameCode, symbol)`; handle cung cấp `IsReady`, `WarmupBars`, `TryGetValue`, `GetValueOrDefault`, `CrossesAbove`, `CrossesBelow`, `CrossesAboveLevel`, `CrossesBelowLevel`, và `.PlotOnChart(colorHex, pane, customLabel)`.
- **`Data` (`IStrategyDataProvider` → `IStrategySeriesHandle`)**: `PrimarySeries` và `RequestSeries(timeFrameCode, symbol)` cho chuỗi nến đa khung thời gian / đa mã không nhìn trước.
- **`Chart` (`IStrategyChartApi`)**: `DrawMarker`, `DrawHorizontalLine`, `DrawZone`, `RemoveDrawing`, `ClearDrawings`.
- **`State` (`IStrategyStateStore`)**: Lưu trữ key-value bền vững (`Set<T>`, `TryGet<T>`, `Remove`, `Clear`) xuyên suốt các lần khởi động lại bot 24/7.

### `IStrategyNotifyApi`, `StrategyLogCategory`, `StrategyLogEntry` & `StrategyTelegramMessage`
- **Ngưỡng ghi log & Kiểm tra hiệu năng**: `MinLogLevel` (`Debug`, `Info`, `Warning`, `Error`) và `IsDebugEnabled` (kiểm tra trước khi ghép chuỗi Debug trên mỗi nến).
- **Nhật ký cấu trúc**: `Log(message, level, title, category, details)` và các hàm rút gọn `Debug`, `Info`, `Warn`, `Error`.
  - **`StrategyLogCategory`**: `Strategy`, `Signal`, `Order`, `Position`, `Account`, `Trade`, `Connection`, `Funding`, `Telegram`, `System`, `Exception`.
  - **`StrategyLogEntry`**: `(TimestampMs, Level, Category, Title, Message, BarIndex, IsAlert, Details)`.
- **Cảnh báo & Telegram 24/7 Đa Bot**: `Alert(title, message, severity, sendToTelegram, telegramBotAlias, details)` và `SendTelegram(in StrategyTelegramMessage)` / `SendTelegram(title, message, level, telegramBotAlias, fields)`. Khi chỉ định `telegramBotAlias`, hệ thống áp dụng quy tắc không tự fallback; trong Backtest, mọi lệnh Telegram chỉ ghi bản xem trước không gọi mạng.

---

## 5. Siêu Dữ Liệu Thống Nhất & Schema Tham Số (`PTView.SDK.Metadata`)

### `ParameterSchema`, `ParameterDescriptor` & `ParameterValueBag`
- **`ParameterDescriptor`**: Định nghĩa tham số bất biến gồm `Key`, `DisplayName`, `Kind` (`ParameterValueKind`: `Int`, `Double`, `Decimal`, `Bool`, `String`, `Enum`, `TimeFrame`, `Symbol`, `PriceSource`, `IndicatorPlotRef`, `ColorHex`, `SecretRef`), `DefaultRawValue`, `Group`, `Unit`, `Min`/`Max`/`Step`/`Precision`, `Options` (`ParameterOption[]`), `IsOptimizable`, `OptimizationHint` (`ParameterOptimizationHint`), `IsHotReloadable`, `AffectsWarmup`, `VisibilityRule` (`ParameterVisibilityRule`).
  - Các hàm factory tĩnh: `ParameterDescriptor.Int(...)`, `.Double(...)`, `.Decimal(...)`, `.Bool(...)`, `.String(...)`, `.Enum(...)`, `.TimeFrame(...)`, `.Symbol(...)`, `.ColorHex(...)`.
- **`ParameterSchema`**: Bộ chứa tham số có đánh phiên bản (`SchemaVersion`, `Parameters`, `Migrations` qua `ParameterMigrationRule`) hỗ trợ `NormalizeAndValidate(...)`.
- **`ParameterValueBag`**: Bộ chứa giá trị runtime bất biến (`Empty`, `FromDictionary`, `FromPairs`) với các hàm đọc định kiểu `GetInt`, `GetDouble`, `GetDecimal`, `GetBool`, `GetString`, `GetEnum<TEnum>`, `Get<T>`, `TryGetRaw`, và `ToCanonicalString()`.

### Descriptors, Chính Sách Warmup, Repaint & Hashing
- **`ComponentKind`**: `Indicator`, `Strategy`, `SignalBlock`, `PositionSizingModel`, `RiskBracketModel`, `RegimeFilter`, `WebhookFormatter`.
- **`IndicatorWarmupPolicy`**: `Fixed(bars, confirmationLagBars)`, `LinearWindow(minBars, extraBars)`, `RecursiveSmoothing(minBars)`, `ComputeRequiredBars(schema, values)`.
- **`IndicatorRepaintPolicy`**: `NonRepaintingClosedBar`, `IntrabarDynamicUntilClose`, `ConfirmedLaggingPivot`, `RepaintsHistoryWarning`.
- **`StrategyCapabilities`**: Khai báo `SupportedMarketTypes`, `DirectionSupport` (`Bidirectional`/`LongOnly`/`ShortOnly`), `SupportedGranularities` (`BarCloseOnly`/`SyntheticIntrabarTicks`/`SubTimeFrameMagnifier`/`LiveTickStream`), `UsesMultiTimeFrame`, `UsesMultipleSymbols`, `SupportsLiveHotReload`, `OrderTypesUsed`.
- **`ComponentDescriptor`**, **`IndicatorDescriptor`**, **`StrategyDescriptor`**, **`PlotDescriptor`** (`PlotSemanticRole`, `PlotValueScale`), **`ComponentDependency`**, và **`ComponentSnapshotHasher.ComputeStrategySnapshotHash(...)`**.

---

## 6. Các SDK Module Lắp Ghép & Webhook Formatters (`PTView.SDK.Strategies`)

Đăng ký các mô-đun tái sử dụng qua `IPluginContext` và khởi tạo trực tiếp trong bất kỳ chiến lược C# nào thông qua **`IStrategyContext.Components`** (`StrategyBase.Components`):

- **`IStrategyComponentProvider`** (`Context.Components` / `StrategyBase.Components`):
  - `IReadOnlyList<ComponentDescriptor> ListComponents(ComponentKind? kind = null)`
  - `IPositionSizingModel? CreateSizingModel(string idOrAlias)`
  - `IRiskBracketModel? CreateBracketModel(string idOrAlias, ParameterValueBag? parameters = null)` — trả về bản thể cô lập đã gọi `Initialize(...)`.
  - `IRegimeFilter? CreateRegimeFilter(string idOrAlias, ParameterValueBag? parameters = null)` — trả về bản thể cô lập đã gọi `Initialize(...)`.
  - `ISignalSource? CreateSignalSource(string idOrAlias, ParameterValueBag? parameters = null)` — trả về bản thể cô lập đã gọi `Initialize(...)`.
- **`ISignalSource`** (`ComponentKind.SignalBlock`):
  - `ComponentDescriptor Descriptor { get; }`
  - `void Initialize(IStrategyContext context, ParameterValueBag parameters)`
  - `SignalEvaluationResult Evaluate(in StrategyBarInput input)` → `(EntrySide, ShouldExitLong, ShouldExitShort, Confidence, ReasonTag)`
- **`IPositionSizingModel`** (`ComponentKind.PositionSizingModel`):
  - `ComponentDescriptor Descriptor { get; }`
  - `decimal ComputeQuantity(in PositionSizingInput input, ParameterValueBag parameters)` — nhận `AccountEquity`, `AvailableCash`, `EntryPrice`, `StopLossPrice`, `Leverage`, `HistoricalWinRate`, `HistoricalPayoffRatio`, `CurrentAtr`.
- **`IRiskBracketModel`** (`ComponentKind.RiskBracketModel`):
  - `ComponentDescriptor Descriptor { get; }`
  - `void Initialize(IStrategyContext context, ParameterValueBag parameters)`
  - `RiskBracketPlan ComputeInitialBracket(StrategySignalSide side, decimal entryPrice, in StrategyBarInput input, ParameterValueBag parameters)`
  - `RiskBracketPlan? UpdateActiveBracket(StrategySignalSide side, decimal entryPrice, decimal? currentStopLoss, decimal? currentTakeProfit, int barsInTrade, in StrategyBarInput input, ParameterValueBag parameters)`
- **`IRegimeFilter`** (`ComponentKind.RegimeFilter`):
  - `ComponentDescriptor Descriptor { get; }`
  - `void Initialize(IStrategyContext context, ParameterValueBag parameters)`
  - `bool AllowEntry(StrategySignalSide proposedSide, in StrategyBarInput input, ParameterValueBag parameters, out string? blockReason)`
- **`IWebhookPayloadFormatter`** (`ComponentKind.WebhookFormatter`):
  - `ComponentDescriptor Descriptor { get; }`
  - `string ContentType => "application/json";`
  - `string FormatPayload(in WebhookSignalEnvelope envelope, ParameterValueBag parameters)` — định dạng `WebhookSignalEnvelope` (`SignalId`, `TimestampUtcMs`, `BotId`, `StrategyId`, `Exchange`, `MarketType`, `Symbol`, `TimeFrame`, `Action`, `Side`, `ReferencePrice`, `Quantity`, `StopLossPrice`, `TakeProfitPrice`, `SignalTokenPlaceholder`, `Comment`).
