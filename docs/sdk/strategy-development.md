---
sidebar_position: 4
title: Trading Strategy SDK v3 Development
---

# Developing Trading Strategies (`PTView.SDK` v3)

`PTView.SDK` v3 provides a zero-dependency **Unified Metadata Platform** (`PTView.SDK.Metadata`) and a modular **Strategy API** (`PTView.SDK.Strategies`) for writing custom C# trading strategies that run identically across **Strategy Lab** (Backtests, 60fps Visual Playback, Parallel Grid / Walk-Forward Optimization, Monte Carlo, Multi-Symbol Portfolio) and **Bot Console** (24/7 Multi-Bot Paper, Signal Webhook, and opt-in BYOK Execution).

:::tip Fastest Way to Start (View Built-In Source & 1-Click Clone to IDE)
Select any of the 5 built-in `STUDY / REFERENCE` strategies in **Strategy Lab** and click **View Code** to inspect its exact C# implementation, or click **Clone & Edit in IDE** (or **Export SDK v3 Template** in **Tab 5 — Plugins**) to scaffold a standalone `.NET 10` project under `Documents\PTView\StrategyProjects\` complete with `PTView.SDK.dll`, `plugin.json` (`sourceProjectPath`), `.vscode/tasks.json`, and automatic `PostBuild` hot-reload into PTView. You can also tag your own strategy's `Metadata.UsageTier` (`Custom`, `StudyReference`, or `Production`) and optional `Metadata.UsageNotice` for UI disclosures.
:::

---

## 1. Immutable `ParameterSchema` & Auto-Generated UI

SDK v3 declares immutable `ParameterDescriptor` fields inside a versioned `ParameterSchema`. Strategy Lab automatically builds parameter cards (with Raw Key, Group/Type/OPT badges, Description, `Min / Step / Default / Max` sliders, conditional visibility rules, per-field Reset, and Grid Search ranges) from this schema:

```csharp
using PTView.SDK.Metadata;

var schema = new ParameterSchema(
    schemaVersion: 2,
    parameters:
    [
        ParameterDescriptor.Int(
            key: "FastEma",
            displayName: "Fast EMA Period",
            defaultValue: 20,
            min: 5,
            max: 100,
            step: 1,
            group: "Trend",
            description: "Fast exponential moving average for short-term trend direction.",
            isOptimizable: true,
            optimizationHint: new ParameterOptimizationHint(10, 40, 5)),

        ParameterDescriptor.Int(
            key: "SlowEma",
            displayName: "Slow EMA Period",
            defaultValue: 50,
            min: 20,
            max: 250,
            step: 1,
            group: "Trend",
            description: "Slow exponential moving average defining macro trend bias.",
            isOptimizable: true,
            optimizationHint: new ParameterOptimizationHint(40, 120, 10)),

        ParameterDescriptor.Bool(
            key: "EnableHtfFilter",
            displayName: "Higher-TF Trend Filter",
            defaultValue: true,
            group: "Filter",
            description: "Require closed higher-timeframe candles to confirm trend direction."),

        ParameterDescriptor.TimeFrame(
            "HigherTimeFrame",
            "Higher Timeframe",
            "4h",
            group: "Filter",
            description: "Zero-lookahead higher timeframe used when Higher-TF Trend Filter is enabled.",
            visibilityRule: new ParameterVisibilityRule("EnableHtfFilter", ["true"]))
    ],
    migrations:
    [
        new ParameterMigrationRule(TargetSchemaVersion: 2, OldKey: "FastLen", NewKey: "FastEma")
    ]);
```

---

## 2. `IStrategyContext` Surfaces & Lifecycle Hooks

Inherit from `StrategyBase` to access the **9** modular sub-surfaces directly (`Portfolio`, `Orders`, `Market`, `Indicators`, `Data`, `Components`, `Chart`, `State`, `Notify`, plus `Context.Parameters`):

| Surface | Key Capabilities |
|---|---|
| **`Portfolio`** (`Context.Portfolio`) | `CashBalance`, `Equity`, `AvailableMargin`, `UsedMargin`, `TotalUnrealizedPnl`, `CurrentDrawdownPercent`, `HasOpenPosition`, `OpenPositions`, `OpenOrders`, `Balances`, `IsUserDataConnected`, plus multi-exchange helpers `GetBalance(asset, exchange)`, `GetPositions(exchange, symbol)`, `GetOpenOrders(exchange, symbol)`, `IsExchangeUserDataConnected(exchange)` |
| **`Orders`** (`Context.Orders`) | `PlaceOrder(StrategyOrderRequest)`, `ModifyOrder(...)`, `CancelOrder(id)`, `CancelOrdersByTag(tag)`, `CancelAllOrders()`, `ClosePosition(...)`, `CloseAllPositions(...)`, `ModifyPositionBracket(sl, tp)`, `MoveStopToBreakeven()` |
| **`Market`** (`Context.Market`) | `Symbol`, `Exchange`, `MarketType`, `PrimaryTimeFrame`, `ExecutionMode`, `IsWarmingUp`, `BestBid`, `BestAsk`, `MarkPrice`, `SpreadBps`, `Instrument` (`TickSize`, `StepSize`, `MinQuantity`, `MinNotionalUsd`, `MakerFeeRate`, `TakerFeeRate`, `MaxLeverage`) |
| **`Indicators` & `Data`** | Instantiate any Built-in or Custom `.dll` indicator via `Indicators.Create(...)`, plot directly onto both **Strategy Lab** backtest charts and **Bot Console** live bot charts via `.PlotOnChart(...)`, and request zero-lookahead Higher Timeframe / cross-symbol bars via `Data.RequestSeries(tfCode)` |
| **`Components`** (`Context.Components`) | Discover (`ListComponents(...)`) and instantiate isolated per-strategy SDK modules (`CreateSizingModel`, `CreateBracketModel`, `CreateRegimeFilter`, `CreateSignalSource`) from built-in or plugin blocks without sharing mutable state across parallel sweeps or multi-bot runs |
| **`Chart`** (`Context.Chart`) | `DrawHorizontalLine(...)`, `DrawMarker(...)`, `DrawZone(...)`, `RemoveDrawing(...)`, `ClearDrawings()` — rendered natively on Strategy Lab's research chart |
| **`State` & `Notify`** | Persist custom key-value state across bars (`State.Set<T>` / `State.TryGet<T>`), emit structured categorized logs (`Notify.Debug`, `Notify.Info`, `Notify.Warn`, `Notify.Error`, `Notify.Log`), raise alerts (`Notify.Alert`), and dispatch 24/7 Telegram messages to your default or named Telegram bot (`Notify.SendTelegram`) |

### Strategy Lifecycle & Multi-Exchange User-Data Hooks
- `protected override void OnInit()` — Read `Context.Parameters`, register indicators (`.PlotOnChart(...)`), and request higher-timeframe series (`Data.RequestSeries(...)`).
- `public override void OnWarmupCompleted()` — Fires once after indicator warmup finishes, right as active trading starts.
- `public override void OnBar(in StrategyBarInput input)` / `OnTick(in StrategyTickInput input)` — Primary bar-close and intrabar evaluation hooks.
- `public override void OnOrderEvent(in StrategyOrderEvent orderEvent)` — Fires on order creation, partial/full fills, cancellations, or rejections (includes `Exchange`, `Symbol`, `OrderPrice`, `FeeAsset`, and `Source`).
- `public override void OnPositionEvent(in StrategyPositionEvent positionEvent)` — Fires when a position opens, scales in, updates, partially closes, or closes (includes `Exchange`, `Symbol`, `UnrealizedPnl`, `LiquidationPrice`, `Leverage`, `StopLossPrice`, `TakeProfitPrice`).
- `public override void OnAccountEvent(in StrategyAccountEvent accountEvent)` — Fires whenever an asset balance or margin equity changes on the connected exchange or simulated account.
- `public override void OnTradeEvent(in StrategyUserTradeEvent tradeEvent)` — Fires for each individual execution fill (`TradeId`, `OrderId`, `Price`, `Quantity`, `Fee`, `FeeAsset`, `IsMaker`, `Exchange`).
- `public override void OnUserDataConnectionChanged(in StrategyUserDataConnectionEvent connectionEvent)` — Fires when an exchange's private WebSocket user-data stream connects or drops (`Exchange`, `StreamKind`, `IsConnected`).
- `OnFundingEvent(...)`, `OnTimer(...)`, `OnParametersUpdated(...)`, `OnStop(string reason)` — Perpetual funding settlement, hot parameter reloads, and clean shutdown hooks.

:::info Seamless Multi-Exchange & Backtest Parity
- **Backtest & Live Paper**: All user-data callbacks (`OnOrderEvent`, `OnPositionEvent`, `OnAccountEvent`, `OnTradeEvent`, `OnFundingEvent`, `OnStop`) fire deterministically with `Source = StrategyEventSource.Simulated`.
- **Live Exchange (Testnet/Demo & Mainnet across all 29 supported exchanges)**: PTView automatically attaches a multiplexed private WebSocket `UserDataTracker` (with REST reconciliation fallback). On bot startup, existing balances, open orders, and open positions are silently loaded into `Context.Portfolio` without firing historical event storms; only live changes after start trigger callbacks (`ExchangePush` / `ExchangePoll`).
- **Safe Reactive Execution & Per-Bot Risk Guardrails**: You may call `Orders.PlaceOrder`, `Orders.CancelOrder`, or `Orders.ClosePosition` directly inside `OnOrderEvent`, `OnPositionEvent`, `OnAccountEvent`, or `OnTradeEvent`. Calls are queued and dispatched through PTView's Risk & Governance router with a built-in **Circuit Breaker** (max **5 order actions per callback** and max **5 consecutive reactive rounds**). Optional per-bot risk guardrails configured in Bot Console (`MaxOrderNotionalUsd`, `MaxDailyLossUsd`, `MaxDrawdownPercent`) are disabled by default, never block close/reduce-only/cancel actions, and invoke `OnOrderEvent` with `Status = "Rejected"` whenever an entry order is blocked so your internal strategy state stays synchronized.
:::

### Example: Reacting to Live Multi-Exchange User-Data Events

```csharp
public override void OnPositionEvent(in StrategyPositionEvent pos)
{
    Notify.Log(
        $"[{pos.Exchange}] Position {pos.EventKind}: {pos.Side} {pos.Quantity} {pos.Symbol} @ {pos.EntryPrice}",
        StrategyLogLevel.Info,
        title: pos.EventKind,
        category: StrategyLogCategory.Position);

    // Example: cancel stale working entry orders as soon as our position opens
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
            title: "Low Free Margin",
            message: $"[{account.Exchange}] Available USDT dropped to {usdt.Value.Available:N2}.",
            severity: StrategyLogLevel.Warning,
            sendToTelegram: true,
            telegramBotAlias: "RiskBot");
    }
}

public override void OnTradeEvent(in StrategyUserTradeEvent trade)
{
    Notify.Log(
        $"[{trade.Exchange}] Fill {trade.Side} {trade.Quantity} {trade.Symbol} @ {trade.Price} (Fee: {trade.Fee} {trade.FeeAsset}, Maker={trade.IsMaker})",
        StrategyLogLevel.Info,
        title: "TradeFill",
        category: StrategyLogCategory.Trade);
}

public override void OnUserDataConnectionChanged(in StrategyUserDataConnectionEvent conn)
{
    if (!conn.IsConnected)
    {
        Notify.Alert(
            title: "Private Stream Offline",
            message: $"[{conn.Exchange}] {conn.StreamKind} disconnected — REST reconciliation active.",
            severity: StrategyLogLevel.Warning,
            sendToTelegram: true);
    }
}
```

### Structured Logging & Multi-Bot Telegram Routing (`Notify`)

Use `Context.Notify` (`Notify`) for low-overhead debugging and direct 24/7 Telegram alerts:

- **Guard high-frequency debug strings with `Notify.IsDebugEnabled`**: Avoid string interpolation allocations on every bar when Debug logging is disabled:
  ```csharp
  if (Notify.IsDebugEnabled)
  {
      Notify.Debug($"Bar={input.CurrentIndex} EMA={fastNow:N2}/{slowNow:N2} RSI={rsiNow:N2}", title: "Indicators");
  }
  ```
- **Shorthand helpers & Categorized Logs (`Details` drawer)**:
  - Use `Notify.Debug(msg, title, details)`, `Notify.Info(...)`, `Notify.Warn(...)`, `Notify.Error(...)` for quick `Strategy` category logs, or call `Notify.Log(message, level, title, category, details)` with any `StrategyLogCategory` (`Strategy`, `Signal`, `Order`, `Position`, `Account`, `Trade`, `Connection`, `Funding`, `Telegram`, `System`, `Exception`).
  - Optional `details` text appears in the Log Viewer's collapsible Details/StackTrace drawer and is persisted (with automatic secret redaction) to both `.jsonl` and column-aligned `.log` inside the strategy's workspace folder.
- **Direct Multi-Bot Telegram (`Notify.SendTelegram` & `Notify.Alert`)**:
  ```csharp
  // Uses the bot's configured Telegram channel (or Settings -> Strategy & Execution default)
  Notify.SendTelegram("Breakout Confirmed", $"Long {Market.Symbol} @ {close:N2}");

  // Pins delivery strictly to a specific configured Telegram bot alias with structured key-value fields
  Notify.SendTelegram(new StrategyTelegramMessage(
      Title: "High-Conviction Setup",
      Message: $"<b>{Market.Symbol}</b> broke resistance @ <code>{close:N2}</code>",
      Level: StrategyLogLevel.Info,
      BotAlias: "VipSignalsBot",
      Fields: new Dictionary<string, string>
      {
          ["Timeframe"] = Market.PrimaryTimeFrame.Code,
          ["RSI(14)"] = $"{rsiNow:N2}"
      }));
  ```

:::warning Strict Routing Safety & Backtest Dry-Run
- **No Silent Fallback on Explicit Alias**: If your C# code specifies `telegramBotAlias: "VipSignalsBot"` and that bot does not exist or is disabled in **Settings → Notifications**, PTView logs a `Warning` and **never** falls back to another Telegram bot/group.
- **Backtest Safe**: During Strategy Lab backtests, `Notify.SendTelegram` and `Notify.Alert(..., sendToTelegram: true)` never make external HTTP requests—they record a `[Backtest Dry-Run]` preview in the **Strategy Logs** tab so you can inspect every message before deploying live.
- **Built-In Anti-Spam**: Live Telegram dispatches are protected by a per-bot rate limiter (burst 5, 10 messages/minute) and continue working 24/7 even when the desktop window is closed.
:::

---

## 3. Complete Runnable Strategy Example (`StrategyBase`)

The example below matches the verified reference plugin in `plugins/Examples/SampleRsiTrendStrategy/RsiTrendPullbackStrategy.cs`:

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
        description: "Dual EMA trend + RSI pullback rebound + optional zero-lookahead HTF filter + ATR SL/TP with auto-breakeven.",
        schema: new ParameterSchema(1,
        [
            ParameterDescriptor.Int("FastEma", "Fast EMA Period", 20, min: 5, max: 100, step: 1, group: "Trend", isOptimizable: true),
            ParameterDescriptor.Int("SlowEma", "Slow EMA Period", 50, min: 20, max: 250, step: 1, group: "Trend", isOptimizable: true),
            ParameterDescriptor.Int("RsiPeriod", "RSI Length", 14, min: 5, max: 30, step: 1, group: "Momentum"),
            ParameterDescriptor.Double("RsiPullbackThreshold", "RSI Pullback Level", 45.0, min: 20.0, max: 60.0, step: 1.0, group: "Momentum"),
            ParameterDescriptor.Double("AtrStopMultiplier", "ATR Stop Multiplier", 1.8, min: 0.5, max: 5.0, step: 0.1, group: "Risk", unit: "x ATR"),
            ParameterDescriptor.Double("RewardRiskRatio", "Reward / Risk Ratio", 2.2, min: 1.0, max: 6.0, step: 0.2, group: "Risk", unit: "R"),
            ParameterDescriptor.Double("RiskPercent", "Risk Per Trade", 1.0, min: 0.25, max: 5.0, step: 0.25, group: "Risk", unit: "%"),
            ParameterDescriptor.Bool("EnableHtfFilter", "Higher-TF Trend Filter", true, group: "Filter"),
            ParameterDescriptor.TimeFrame("HigherTimeFrame", "Higher Timeframe", "4h", group: "Filter",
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
        Notify.Alert("Sample Plugin Ready", $"Initialized on {Market.Exchange}:{Market.Symbol} ({Market.PrimaryTimeFrame.Code}).");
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

        // Zero-lookahead higher-timeframe filter (strictly closed HTF candles only)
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
            Notify.Info($"Long signal #{count} @ {close:N2} (SL {sl:N2}, TP {tp:N2})", title: "LongSignal");
        }
    }
}
```

---

## 4. Packaging as an External Plugin (`IPTViewPlugin` & `plugin.json`)

Expose an `IPTViewPlugin` entry point to register one or more Strategies, Indicators, and Webhook Formatters from a single `.dll`:

```csharp
using PTView.SDK.Plugins;

namespace SampleRsiTrendStrategy;

public sealed class RsiTrendPullbackPlugin : IPTViewPlugin
{
    public PluginMetadata Metadata { get; } = new(
        Id: "example.quant.rsi_trend_pullback",
        Name: "RSI Trend Pullback (External Sample)",
        Version: new Version(1, 0, 0),
        Description: "External SDK v3 strategy plugin combining Dual EMA trend, RSI pullback entries, and ATR brackets.",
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

Add an optional `plugin.json` manifest beside your compiled `.dll`:

```json
{
  "schemaVersion": 2,
  "id": "example.quant.rsi_trend_pullback",
  "name": "RSI Trend Pullback (External Sample)",
  "version": "1.0.0",
  "minSdkVersion": "0.2.0",
  "author": "PTView SDK Samples",
  "description": "Standalone external C# Strategy Plugin demonstrating PTView.SDK v3.",
  "entryPointDll": "SampleRsiTrendStrategy.dll"
}
```

---

## 5. Building, Installing & Hot-Reloading in Strategy Lab

1. Build your plugin targeting `net10.0` referencing `PTView.SDK`:
   ```powershell
   dotnet build -c Release
   ```
2. Open **Strategy Lab → Tab 5 (Plugins)** and click **Install .DLL** (select `bin\Release\net10.0\YourStrategy.dll`) or **Install Folder** (select a folder containing both `plugin.json` and your `.dll`).
3. PTView copies the package into `%LocalAppData%\PTView\Plugins` so your strategy appears immediately in the Strategy dropdown and reloads automatically on every startup.
4. After editing and rebuilding your code, click the **Reload** icon on that plugin row in **Tab 5 (Plugins)** to hot-reload your changes without restarting PTView.
