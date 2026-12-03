---
sidebar_position: 5
title: Composable Lego Blocks & Webhooks
---

# Composable Lego Blocks & Webhook Formatters

Instead of writing an entire trading strategy monolith from scratch, `PTView.SDK` lets you build—and directly reuse inside your own C# `StrategyBase` plugins via **`Components`** (`IStrategyContext.Components`)—modular **SDK Blocks** and **Signal Webhook Formatters** that run identically in Strategy Lab backtests and 24/7 Bot Console workers.

```mermaid
flowchart LR
    Signal["ISignalSource (Entry / Exit)"] --> Filter["IRegimeFilter (Allow / Block)"]
    Filter --> Bracket["IRiskBracketModel (SL / Multi-TP / Trail)"]
    Bracket --> Sizing["IPositionSizingModel (Position Quantity)"]
    Sizing --> Exec["Order Execution or IWebhookPayloadFormatter"]
```

| Interface | `ComponentKind` | Responsibility | Registration Method | Use Inside `StrategyBase` |
|---|---|---|---|---|
| `ISignalSource` | `SignalBlock` | Generates Long/Short entry and exit verdicts on each bar | `context.RegisterSignalSource(...)` | `Components.CreateSignalSource(id, cfg)` |
| `IRegimeFilter` | `RegimeFilter` | Approves or blocks proposed entries (session, ADX, volatility, cooldown) | `context.RegisterRegimeFilter(...)` | `Components.CreateRegimeFilter(id, cfg)` |
| `IRiskBracketModel` | `RiskBracketModel` | Computes initial SL/TP ladders and updates trailing stops / time stops | `context.RegisterBracketModel(...)` | `Components.CreateBracketModel(id, cfg)` |
| `IPositionSizingModel` | `PositionSizingModel` | Computes base-asset order quantity from equity, SL distance, or ATR | `context.RegisterSizingModel(...)` | `Components.CreateSizingModel(id)` |
| `IWebhookPayloadFormatter` | `WebhookFormatter` | Formats `WebhookSignalEnvelope` into custom HTTP JSON/text payloads | `context.RegisterWebhookFormatter(...)` | Selected in Bot Console Deploy Drawer |

### Built-In SDK Modules Ready to Call via `Components`

PTView ships with 7 built-in SDK modules (visible with the **`SDK MODULE`** badge and a 1-click **Copy C#** snippet in **Strategy Lab → Tab 5 Plugins → Component Catalog**):

| Component ID | Kind | Purpose |
|---|---|---|
| `PTView.Sizing.FixedRiskPercent` | `PositionSizingModel` | Sizes order quantity so Stop Loss distance equals a fixed `%` of equity |
| `PTView.Sizing.HalfKelly` | `PositionSizingModel` | Fractional Kelly sizing capped by `maxRiskCapPct` |
| `PTView.Sizing.AtrVolatilityTarget` | `PositionSizingModel` | Normalizes quantity inversely to ATR volatility budget |
| `PTView.Bracket.AtrMultiTp` | `RiskBracketModel` | ATR stop-loss + TP1 partial close with auto-breakeven + final TP & optional trail |
| `PTView.Bracket.StructureSwing` | `RiskBracketModel` | N-bar swing high/low stop-loss + optional `maxBarsInTrade` time stop |
| `PTView.Filter.SessionUtc` | `RegimeFilter` | Restricts entries to UTC hours (`startHourUtc..endHourUtc`) and optional weekend skip |
| `PTView.Filter.AdxRegime` | `RegimeFilter` | Filters entries by `minAdx..maxAdx` trend strength |

```csharp
// Example: Reusing built-in or plugin SDK modules inside any StrategyBase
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

    // Each call returns an isolated per-strategy instance safe for parallel Grid Search & multi-bot runs
    _sessionFilter = Components.CreateRegimeFilter("PTView.Filter.SessionUtc", _filterCfg);
    _bracket = Components.CreateBracketModel("PTView.Bracket.AtrMultiTp", _bracketCfg);
    _sizer = Components.CreateSizingModel("PTView.Sizing.FixedRiskPercent");
}

public override void OnBar(in StrategyBarInput input)
{
    var side = StrategySignalSide.Long; // Your signal logic here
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

## 1. Custom Entry/Exit Signal Block (`ISignalSource`)

Implement `ISignalSource` to package a standalone entry/exit signal rule that can be paired with any sizing model, bracket model, or regime filter:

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
        Description: "Emits Long when RSI crosses back above Oversold and exits when reaching Overbought.",
        Version: "1.0.0",
        Author: "Trader Dev",
        Category: "Mean Reversion",
        Aliases: ["RSI_REBOUND"],
        Tags: ["rsi", "signal", "rebound"],
        Schema: new ParameterSchema(1,
        [
            ParameterDescriptor.Int("rsiPeriod", "RSI Period", 14, min: 5, max: 50, group: "Signal"),
            ParameterDescriptor.Double("oversold", "Oversold Level", 30.0, min: 10.0, max: 45.0, group: "Signal"),
            ParameterDescriptor.Double("overbought", "Overbought Level", 70.0, min: 55.0, max: 90.0, group: "Signal")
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

## 2. Market Regime / Session Filter (`IRegimeFilter`)

Implement `IRegimeFilter` to gate entries based on UTC trading hours, trend strength, volatility compression, or custom risk rules:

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
        Name: "London & NY Session Filter (UTC)",
        ShortName: "LDN_NY",
        Description: "Allows new entries only during active UTC hours.",
        Version: "1.0.0",
        Author: "Trader Dev",
        Category: "Session Filter",
        Aliases: ["LONDON_NY"],
        Tags: ["session", "utc", "filter"],
        Schema: new ParameterSchema(1,
        [
            ParameterDescriptor.Int("startHourUtc", "Start Hour (UTC)", 7, min: 0, max: 23, group: "Session"),
            ParameterDescriptor.Int("endHourUtc", "End Hour (UTC)", 21, min: 0, max: 23, group: "Session")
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

        blockReason = $"Outside active UTC session ({start:D2}:00-{end:D2}:00).";
        return false;
    }
}
```

---

## 3. Risk & Bracket Model (`IRiskBracketModel`)

Implement `IRiskBracketModel` to compute initial stop-loss, multi-step partial take-profits, auto-breakeven, trailing stops, or time stops:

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
        Description: "Places SL behind recent N-bar swing high/low with 2R TP and max-bar time stop.",
        Version: "1.0.0",
        Author: "Trader Dev",
        Category: "Risk & Brackets",
        Aliases: ["SWING_TIME"],
        Tags: ["stop-loss", "swing", "time-stop"],
        Schema: new ParameterSchema(1,
        [
            ParameterDescriptor.Int("swingLookback", "Swing Lookback Bars", 10, min: 3, max: 100, group: "Bracket"),
            ParameterDescriptor.Double("rewardRisk", "Reward / Risk (R)", 2.0, min: 1.0, max: 6.0, unit: "R", group: "Bracket"),
            ParameterDescriptor.Int("maxBarsInTrade", "Max Bars in Trade", 48, min: 5, max: 500, group: "Bracket")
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

## 4. Position Sizing Model (`IPositionSizingModel`)

Implement `IPositionSizingModel` to control base-asset quantity dynamically using equity, stop-loss distance, leverage, or ATR volatility:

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
        Name: "Fixed USD Notional",
        ShortName: "FIXED_USD",
        Description: "Allocates a fixed USD notional amount per trade, capped by available cash and leverage.",
        Version: "1.0.0",
        Author: "Trader Dev",
        Category: "Position Sizing",
        Aliases: ["FIXED_USD"],
        Tags: ["sizing", "notional"],
        Schema: new ParameterSchema(1,
        [
            ParameterDescriptor.Decimal("notionalUsd", "Order Notional (USD)", 250m, min: 10m, max: 100_000m, step: 10m, unit: "USD", group: "Sizing")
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

## 5. Signal Webhook Payload Formatter (`IWebhookPayloadFormatter`)

Implement `IWebhookPayloadFormatter` to integrate PTView's Signal Webhook bots with any third-party execution service, custom REST endpoint, or automated trading relay:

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
        Description: "Serializes strategy signals into a compact custom desk JSON schema.",
        Version: "1.0.0",
        Author: "Trader Dev",
        Category: "Webhooks",
        Aliases: ["DESK_JSON"],
        Tags: ["webhook", "json"],
        Schema: new ParameterSchema(1,
        [
            ParameterDescriptor.String("accountTag", "Account Tag", "main-desk", group: "Webhook")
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

:::warning Never Hardcode Secrets in Webhook Formatters
Always pass `envelope.SignalTokenPlaceholder` (or use `ParameterDescriptor.SecretRef(...)`). PTView substitutes the real secret token from the encrypted local vault strictly at HTTP dispatch time so credentials are never leaked into logs or JSON presets.
:::

---

## 6. Registering All Blocks in `IPTViewPlugin`

Register all custom composable blocks and webhook formatters in `InitializeAsync`:

```csharp
using PTView.SDK.Plugins;

namespace MyTradingBlocks;

public sealed class MyTradingBlocksPlugin : IPTViewPlugin
{
    public PluginMetadata Metadata { get; } = new(
        Id: "com.mycompany.tradingblocks",
        Name: "Custom Composable Trading Blocks",
        Version: new Version(1, 0, 0),
        Description: "Reusable signal, filter, bracket, sizing, and webhook blocks for PtView.",
        Author: "Trader Dev",
        IsBuiltIn: false);

    public Task InitializeAsync(IPluginContext context, CancellationToken ct = default)
    {
        context.RegisterSignalSource(new RsiReboundSignalBlock());
        context.RegisterRegimeFilter(new LondonNewYorkSessionFilter());
        context.RegisterBracketModel(new SwingStopAndTimeExitBracket());
        context.RegisterSizingModel(new FixedNotionalSizingModel());
        context.RegisterWebhookFormatter(new CustomDeskWebhookFormatter());

        context.LogInfo("Registered 5 custom composable blocks.");
        return Task.CompletedTask;
    }

    public Task StartAsync(CancellationToken ct = default) => Task.CompletedTask;
    public Task StopAsync(CancellationToken ct = default) => Task.CompletedTask;
    public void Dispose() { }
}
```

:::tip Next Step
See [Plugin Packaging & Deployment](plugin-packaging.md) to declare `contributes` in `plugin.json` (schema v2) and deploy or hot-reload your compiled `.dll` in **Strategy Lab → Tab 5 (Plugins)**.
:::
