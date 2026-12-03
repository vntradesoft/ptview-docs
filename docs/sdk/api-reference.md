---
sidebar_position: 7
title: SDK API Reference
---

# `PTView.SDK` API Reference

A comprehensive technical reference covering all public namespaces, interfaces, base classes, records, and enums in `PTView.SDK` (`.NET 10`, zero external dependencies).

---

## 1. Indicator Contracts (`PTView.SDK.Indicators`)

### `IIndicator`
Core interface implemented by all technical indicators (`IDisposable`):
- `IndicatorMetadata Metadata { get; }`: Static metadata describing identity, parameters, plots, fills, and v2 warmup/repaint policies.
- `void Initialize(IndicatorContext context)`: Called on setup and whenever parameters change.
- `void Reset()`: Clears internal calculation buffers and state.
- `void Calculate(IndicatorInput input)`: Computes indicator output for bar `input.CurrentIndex`.

### `IndicatorBase`
Convenient abstract base class implementing `IIndicator`:
- `IndicatorContext? Context { get; }`: Bound runtime context.
- `IIndicatorBuffer? PrimaryOutputBuffer { get; }`: Buffer for the first plot in `Metadata.Plots`.
- `IReadOnlyList<IIndicator> ChildIndicators { get; }`: Scoped child indicator instances.
- `T GetParam<T>(string name, T defaultValue)`: Retrieves runtime parameter value.
- `IIndicatorBuffer? GetPlotBuffer(string plotId)`: Retrieves buffer registered for a plot.
- `IIndicatorBuffer RegisterBuffer(string id, IndicatorBufferType type, int capacity)`: Registers an auxiliary `Calculations` or `ColorIndex` buffer.
- `TChild CreateChildIndicator<TChild>(string subId, params IndicatorParameter[] parameters)` / `AttachChildIndicator<TChild>(...)`: Composes scoped child indicators (auto-reset and auto-disposed).
- `virtual void OnInit()`, `virtual void OnReset()`.

### `IndicatorMetadata`, `IndicatorPlot` & `IndicatorFill`
- `IndicatorMetadata.Create(id, name, shortName, description, type, parameters, plots, category, minValue, maxValue, guideLevels, iconKey, fills)`: Factory for indicator definitions (`IndicatorType.Overlay` or `IndicatorType.SeparatePane`).
- Optional v2 properties on `IndicatorMetadata`: `Version`, `Author`, `Aliases`, `Tags`, `Schema` (`ParameterSchema?`), `WarmupPolicy` (`IndicatorWarmupPolicy?`), `RepaintPolicy` (`IndicatorRepaintPolicy`), `LocalizationKey`, `ResolvedSchema`, and `ToDescriptor(sourcePluginId)`.
- `IndicatorPlot`: Plot `Id`, `DisplayName`, `Style` (`PlotStyle`), `Color` (`ColorRgba`), `LineWidth`, optional `ColorIndexPlotId` & `ColorPalette`.
- `IndicatorFill`: Shaded region between `PlotId1` and `PlotId2` with `Color` and optional `BearishColor`.

### `IndicatorInput` & `IIndicatorBuffer`
- **`IndicatorInput`**:
  - `IReadOnlyList<Candle> Candles`: Immutable candlestick history.
  - `int CurrentIndex`: Active bar index being evaluated.
  - `bool IsIncremental`: `true` when updating the live forming bar; `false` during historical backfill.
  - `TimeFrame TimeFrame`: Active chart timeframe.
  - `Candle? GetCandle(int barsAgo = 0)`: Relative historical lookup.
- **`IIndicatorBuffer`**:
  - `double? this[int index]`: Direct index accessor.
  - `void SetValue(int index, double? value)`: Sets value at index (auto-expands; pass `null` during warmup).
  - `double? GetValue(int index)` / `double? GetLastValue()` / `void Clear()`.

---

## 2. Market Data Models (`PTView.SDK.Models`)

### `Candle` (`readonly record struct`)
- `long OpenTimeMs`, `decimal Open`, `decimal High`, `decimal Low`, `decimal Close`, `decimal Volume`, `bool IsClosed`, `DateTime OpenTimeUtc`.
- `Candle UpdateTick(decimal price, decimal addedVolume, bool isClosed)`: Returns an updated candle snapshot for a live tick.

### `CompactCandle` (`readonly record struct`, 48 bytes)
- Compact binary layout (`OpenTimeMs`, `Open`, `High`, `Low`, `Close`, `Volume` as `double`) for zero-alloc history caching and chart rendering.

### `TimeFrame` (`readonly record struct`)
- Predefined instances: `OneMinute` (`1m`), `ThreeMinutes` (`3m`), `FiveMinutes` (`5m`), `FifteenMinutes` (`15m`), `ThirtyMinutes` (`30m`), `OneHour` (`1h`), `TwoHours` (`2h`), `FourHours` (`4h`), `SixHours` (`6h`), `TwelveHours` (`12h`), `OneDay` (`1d`), `OneWeek` (`1w`).
- `TimeFrame FromCode(string code)`: Parses arbitrary timeframe strings (e.g., `"45m"`, `"3d"`).

### `ColorRgba` (`readonly record struct`)
- 32-bit RGBA color (`byte R`, `byte G`, `byte B`, `byte A = 255`).
- PtView palette: `PtBlue`, `PtOrange`, `PtAmber`, `PtPurple`, `PtGreen`, `PtRed`, `PtTeal`, `PtSalmon`, `PtYellow`, `PtMuted`, `PtCyan`, `PtBurgundy`.
- Helpers: `FromHex(string)`, `FromRgb(r, g, b)`, `FromArgb(a, r, g, b)`, `WithOpacity(double)`.

---

## 3. Plugin Lifecycle & Manifest (`PTView.SDK.Plugins`)

### `IPTViewPlugin` (`IDisposable`)
Root entry-point contract for plugin assemblies:
- `PluginMetadata Metadata { get; }`: `Id`, `Name`, `Version`, `Description`, `Author`, `IsBuiltIn`.
- `Task InitializeAsync(IPluginContext context, CancellationToken ct = default)`: Registers indicators, strategies, composable blocks, and webhook formatters.
- `Task StartAsync(CancellationToken ct = default)` / `Task StopAsync(CancellationToken ct = default)`.

### `IPluginContext`
Host registration surface passed to `IPTViewPlugin.InitializeAsync`:
- `Version SdkVersion { get; }`: Active host SDK runtime version.
- `void RegisterIndicator<TIndicator>()` / `void RegisterIndicator(IndicatorMetadata metadata, Func<IIndicator> factory)`
- `void RegisterStrategy<TStrategy>()` / `void RegisterStrategy(StrategyMetadata metadata, Func<ITradingStrategy> factory)`
- `void RegisterSignalSource(ISignalSource signalSource)`
- `void RegisterSizingModel(IPositionSizingModel model)`
- `void RegisterBracketModel(IRiskBracketModel model)`
- `void RegisterRegimeFilter(IRegimeFilter filter)`
- `void RegisterWebhookFormatter(IWebhookPayloadFormatter formatter)`
- `void LogInfo(string message)` / `void LogError(string message, Exception? exception = null)`

### `PluginManifest` (Schema v2), `PluginContributesManifest` & `PluginPermissionsManifest`
- **`PluginManifest`**: `SchemaVersion` (`1` or `2`), `Id`, `Name`, `Version`, `MinSdkVersion`, `Description`, `Author`, `HomepageUrl`, `Tags`, `EntryPointDll`, `EntryPointClass`, `SourceProjectPath` (optional local `.csproj` / folder path for 1-click IDE & Build/Reload), `Dependencies`, `Contributes`, `Permissions`, and `Validate(Version currentSdkVersion)`.
- **`PluginContributesManifest`**: Zero-load discovery IDs for `Indicators`, `Strategies`, `SignalSources`, `SizingModels`, `BracketModels`, `RegimeFilters`, `WebhookFormatters`.
- **`PluginPermissionsManifest`**: `RequiresNetwork`, `RequiresFileRead`, `SupportsHeadlessWorker` (default `true`).
- **`PluginLifecycleState`**: `Discovered`, `Loaded`, `Initialized`, `Active`, `Disabled`, `Failed`, `Unloaded`.

---

## 4. Trading Strategy Contracts (`PTView.SDK.Strategies` — SDK v3)

### `ITradingStrategy` & `StrategyBase`
Inherit from `StrategyBase` to write strategies that run identically across Backtest, Live Paper, Signal Webhook, Testnet, and Mainnet (29 supported exchanges):
- `StrategyMetadata Metadata { get; }`: `Id`, `Name`, `ShortName`, `Description`, `Schema` (`ParameterSchema`), `Version`, `Author`, `Category`, `Aliases`, `Tags`, `Capabilities` (`StrategyCapabilities`), `Dependencies`, `StateSchemaVersion`, `LookaheadSafety`, `UsageTier` (`StrategyUsageTier`: `Custom`, `StudyReference`, `Production`), `UsageNotice`.
- `void Initialize(IStrategyContext context)` / `protected virtual void OnInit()`: Binds context and registers indicators/series.
- `void OnWarmupCompleted()`: Invoked once right after indicator warmup finishes.
- `void OnBar(in StrategyBarInput input)` / `void OnTick(in StrategyTickInput tick)`: Bar-close and intrabar/live tick callbacks.
- `void OnOrderEvent(in StrategyOrderEvent orderEvent)`: Order placed, partially/fully filled, cancelled, or rejected (`Exchange`, `Symbol`, `OrderPrice`, `FeeAsset`, `Source`).
- `void OnPositionEvent(in StrategyPositionEvent positionEvent)`: Position opened, scaled, updated, partially closed, or closed (`UnrealizedPnl`, `LiquidationPrice`, `Leverage`, `StopLossPrice`, `TakeProfitPrice`, `Source`).
- `void OnAccountEvent(in StrategyAccountEvent accountEvent)`: Asset balance (`Available`, `Total`, `Locked`) and margin `Equity` updates.
- `void OnTradeEvent(in StrategyUserTradeEvent tradeEvent)`: Per-fill execution records (`TradeId`, `OrderId`, `Price`, `Quantity`, `Fee`, `FeeAsset`, `IsMaker`, `Exchange`, `Source`).
- `void OnUserDataConnectionChanged(in StrategyUserDataConnectionEvent connectionEvent)`: Private exchange WebSocket stream connect/disconnect notifications.
- `void OnFundingEvent(in StrategyFundingEvent fundingEvent)`, `void OnTimer(DateTimeOffset utcNow)`, `void OnParametersUpdated(ParameterValueBag updatedParameters)`, `void OnStop(string reason)`, `void Reset()`.

### `StrategyBarInput` (`readonly struct`) & `StrategyTickInput`
- **`StrategyBarInput`**: `CurrentIndex`, `CurrentBar`, `AvailableBars`, `GetCandle(barsAgo)` (throws `ArgumentOutOfRangeException` if `barsAgo < 0`), `Open/High/Low/Close/Volume/OpenTime(barsAgo)`, `HighestHigh(length, startBarsAgo)`, `LowestLow(length, startBarsAgo)`, `TryGetIndicatorValue(plotKey, barsAgo, out value)`.
- **`StrategyTickInput`**: `(TimestampMs, Price, Volume, ParentBarIndex, FormingBar, IsSyntheticIntrabarTick)`.

### `StrategyOrderRequest` & `IStrategyContext` Surfaces
- **`StrategyOrderRequest`**: `Side` (`Long`/`Short`), `Type` (`Market`/`Limit`/`StopMarket`/`StopLimit`), `Quantity`, `RiskPercent`, `LimitPrice`, `StopTriggerPrice`, `StopLossPrice`, `TakeProfitPrice`, `TargetSteps` (`StrategyTargetStep[]`), `AutoBreakevenAtR`, `TrailingStopBps`, `TimeInForce`, `ReduceOnly`, `ClientOrderTag`, `SetupTag`, `Comment`.
- **`Portfolio` (`IStrategyPortfolioView`)**: `Equity`, `CashBalance`, `AvailableMargin`, `UsedMargin`, `TotalUnrealizedPnl`, `DailyRealizedPnl`, `CurrentDrawdownPercent`, `HasOpenPosition`, `PrimaryPositionSide`, `PrimaryPositionQuantity`, `PrimaryPositionEntryPrice`, `OpenPositions`, `OpenOrders`, `Balances`, `IsUserDataConnected`, plus multi-exchange helpers `GetBalance(asset, exchange)`, `GetPositions(exchange, symbol)`, `GetOpenOrders(exchange, symbol)`, `GetPositionById(positionId)`, `IsExchangeUserDataConnected(exchange)`.
- **`Orders` (`IStrategyOrderApi`)**: `PlaceOrder(in StrategyOrderRequest)`, `ModifyOrder(...)`, `CancelOrder(orderId)`, `CancelOrdersByTag(tag)`, `CancelAllOrders()`, `ClosePosition(closePercent, reason, positionId)`, `CloseAllPositions(reason)`, `ModifyPositionBracket(sl, tp, positionId)`, `MoveStopToBreakeven(positionId)`.
- **`Market` (`IStrategyMarketView`)**: `Exchange`, `Symbol`, `MarketType`, `PrimaryTimeFrame`, `Granularity`, `ExecutionMode`, `IsWarmingUp`, `UtcNow`, `Instrument` (`StrategyInstrumentInfo`), `BestBid`, `BestAsk`, `MarkPrice`, `SpreadBps`.
- **`Indicators` (`IStrategyIndicatorFactory` → `IStrategyIndicatorHandle`)**: `Create(idOrAlias, parameters, timeFrameCode, symbol)`; handle provides `IsReady`, `WarmupBars`, `TryGetValue`, `GetValueOrDefault`, `CrossesAbove`, `CrossesBelow`, `CrossesAboveLevel`, `CrossesBelowLevel`, and `.PlotOnChart(colorHex, pane, customLabel)`.
- **`Data` (`IStrategyDataProvider` → `IStrategySeriesHandle`)**: `PrimarySeries` and `RequestSeries(timeFrameCode, symbol)` for zero-lookahead MTF / cross-symbol OHLCV bars.
- **`Chart` (`IStrategyChartApi`)**: `DrawMarker`, `DrawHorizontalLine`, `DrawZone`, `RemoveDrawing`, `ClearDrawings`.
- **`State` (`IStrategyStateStore`)**: Persistent key-value storage (`Set<T>`, `TryGet<T>`, `Remove`, `Clear`) across 24/7 bot restarts.

### `IStrategyNotifyApi`, `StrategyLogCategory`, `StrategyLogEntry` & `StrategyTelegramMessage`
- **Severity & Hot-Path Guard**: `MinLogLevel` (`Debug`, `Info`, `Warning`, `Error`) and `IsDebugEnabled` (check before formatting high-frequency debug strings).
- **Structured Logging**: `Log(message, level, title, category, details)` and shorthands `Debug`, `Info`, `Warn`, `Error`.
  - **`StrategyLogCategory`**: `Strategy`, `Signal`, `Order`, `Position`, `Account`, `Trade`, `Connection`, `Funding`, `Telegram`, `System`, `Exception`.
  - **`StrategyLogEntry`**: `(TimestampMs, Level, Category, Title, Message, BarIndex, IsAlert, Details)`.
- **Alerts & 24/7 Multi-Bot Telegram**: `Alert(title, message, severity, sendToTelegram, telegramBotAlias, details)` and `SendTelegram(in StrategyTelegramMessage)` / `SendTelegram(title, message, level, telegramBotAlias, fields)`. Explicit `telegramBotAlias` follows a strict no-fallback rule; during backtests, Telegram dispatches record a non-HTTP dry-run preview log.

---

## 5. Unified Metadata & Parameter Schema (`PTView.SDK.Metadata`)

### `ParameterSchema`, `ParameterDescriptor` & `ParameterValueBag`
- **`ParameterDescriptor`**: Immutable parameter definition with `Key`, `DisplayName`, `Kind` (`ParameterValueKind`: `Int`, `Double`, `Decimal`, `Bool`, `String`, `Enum`, `TimeFrame`, `Symbol`, `PriceSource`, `IndicatorPlotRef`, `ColorHex`, `SecretRef`), `DefaultRawValue`, `Group`, `Unit`, `Min`/`Max`/`Step`/`Precision`, `Options` (`ParameterOption[]`), `IsOptimizable`, `OptimizationHint` (`ParameterOptimizationHint`), `IsHotReloadable`, `AffectsWarmup`, `VisibilityRule` (`ParameterVisibilityRule`).
  - Static factory helpers: `ParameterDescriptor.Int(...)`, `.Double(...)`, `.Decimal(...)`, `.Bool(...)`, `.String(...)`, `.Enum(...)`, `.TimeFrame(...)`, `.Symbol(...)`, `.ColorHex(...)`.
- **`ParameterSchema`**: Versioned parameter container (`SchemaVersion`, `Parameters`, `Migrations` via `ParameterMigrationRule`) with `NormalizeAndValidate(...)` and legacy projection.
- **`ParameterValueBag`**: Immutable runtime parameter bag (`Empty`, `FromDictionary`, `FromPairs`) with typed accessors `GetInt`, `GetDouble`, `GetDecimal`, `GetBool`, `GetString`, `GetEnum<TEnum>`, `Get<T>`, `TryGetRaw`, and deterministic `ToCanonicalString()`.

### Descriptors, Warmup, Repaint & Hashing
- **`ComponentKind`**: `Indicator`, `Strategy`, `SignalBlock`, `PositionSizingModel`, `RiskBracketModel`, `RegimeFilter`, `WebhookFormatter`.
- **`IndicatorWarmupPolicy`**: `Fixed(bars, confirmationLagBars)`, `LinearWindow(minBars, extraBars)`, `RecursiveSmoothing(minBars)`, `ComputeRequiredBars(schema, values)`.
- **`IndicatorRepaintPolicy`**: `NonRepaintingClosedBar`, `IntrabarDynamicUntilClose`, `ConfirmedLaggingPivot`, `RepaintsHistoryWarning`.
- **`StrategyCapabilities`**: Declares `SupportedMarketTypes`, `DirectionSupport` (`Bidirectional`/`LongOnly`/`ShortOnly`), `SupportedGranularities` (`BarCloseOnly`/`SyntheticIntrabarTicks`/`SubTimeFrameMagnifier`/`LiveTickStream`), `UsesMultiTimeFrame`, `UsesMultipleSymbols`, `SupportsLiveHotReload`, `OrderTypesUsed`.
- **`ComponentDescriptor`**, **`IndicatorDescriptor`**, **`StrategyDescriptor`**, **`PlotDescriptor`** (`PlotSemanticRole`, `PlotValueScale`), **`ComponentDependency`**, and **`ComponentSnapshotHasher.ComputeStrategySnapshotHash(...)`**.

---

## 6. Composable SDK Modules & Webhook Formatters (`PTView.SDK.Strategies`)

Register pluggable modules via `IPluginContext` and instantiate them cleanly inside any C# strategy via **`IStrategyContext.Components`** (`StrategyBase.Components`):

- **`IStrategyComponentProvider`** (`Context.Components` / `StrategyBase.Components`):
  - `IReadOnlyList<ComponentDescriptor> ListComponents(ComponentKind? kind = null)`
  - `IPositionSizingModel? CreateSizingModel(string idOrAlias)`
  - `IRiskBracketModel? CreateBracketModel(string idOrAlias, ParameterValueBag? parameters = null)` — returns an isolated initialized instance.
  - `IRegimeFilter? CreateRegimeFilter(string idOrAlias, ParameterValueBag? parameters = null)` — returns an isolated initialized instance.
  - `ISignalSource? CreateSignalSource(string idOrAlias, ParameterValueBag? parameters = null)` — returns an isolated initialized instance.
- **`ISignalSource`** (`ComponentKind.SignalBlock`):
  - `ComponentDescriptor Descriptor { get; }`
  - `void Initialize(IStrategyContext context, ParameterValueBag parameters)`
  - `SignalEvaluationResult Evaluate(in StrategyBarInput input)` → `(EntrySide, ShouldExitLong, ShouldExitShort, Confidence, ReasonTag)`
- **`IPositionSizingModel`** (`ComponentKind.PositionSizingModel`):
  - `ComponentDescriptor Descriptor { get; }`
  - `decimal ComputeQuantity(in PositionSizingInput input, ParameterValueBag parameters)` — receives `AccountEquity`, `AvailableCash`, `EntryPrice`, `StopLossPrice`, `Leverage`, `HistoricalWinRate`, `HistoricalPayoffRatio`, `CurrentAtr`.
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
  - `string FormatPayload(in WebhookSignalEnvelope envelope, ParameterValueBag parameters)` — formats `WebhookSignalEnvelope` (`SignalId`, `TimestampUtcMs`, `BotId`, `StrategyId`, `Exchange`, `MarketType`, `Symbol`, `TimeFrame`, `Action`, `Side`, `ReferencePrice`, `Quantity`, `StopLossPrice`, `TakeProfitPrice`, `SignalTokenPlaceholder`, `Comment`).
