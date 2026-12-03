---
slug: custom-indicators-strategies-ptview-sdk
title: "For Developers: Build Custom Indicators & Strategies in C# with PTView.SDK v0.3.0"
authors: [ptview-team]
tags: [sdk, backtesting]
description: "Write custom technical indicators and quantitative strategies in pure .NET 10 C# with zero external dependencies, out-of-process isolation, and instant hot-reload on dotnet build."
---

Want to code proprietary indicators or systematic strategies in strongly typed **C# (`.NET 10`)** using your favorite IDE — **VS Code**, **Cursor**, **Visual Studio**, or **JetBrains Rider** — and see changes appear live on your charts?

**`PTView.SDK v0.3.0`** is PtView Workstation's open-source, zero-dependency plugin SDK designed so your custom code stays fast, deterministic, and isolated from the desktop UI.

![Custom SDK Plugins in PtView Workstation](/img/screenshots/sdk-plugins-demo.gif)

<!-- truncate -->

## Why Developers Love `PTView.SDK`

1. **Zero External Dependencies**: Pure `.NET 10` contracts (`PTView.SDK`) with no WPF, Windows Forms, or exchange library coupling.
2. **Out-of-Process Isolation**: Custom plugins run inside an isolated host worker so heavy calculations or unhandled exceptions never freeze or crash your main workstation UI.
3. **1-Click IDE Scaffolding & Live Hot-Reload**:
   - **Indicators**: Right-click any built-in indicator in **Navigator** → **Clone & Edit in IDE...** (or **New Indicator (IDE)**).
   - **Strategies**: Select any built-in strategy in **Strategy Lab** → **Clone & Edit in IDE** (or **Export SDK v3 Template**).
   - Edit in your IDE and run `dotnet build` — PTView detects the updated assembly, validates ABI compatibility, and **hot-reloads your indicator or strategy across active charts and Strategy Lab automatically** without restarting the app!

![Strategy Lab Plugin Management](/img/screenshots/strategy-lab-plugins.png)

---

## Quick Taste: A Minimal C# Indicator (`IndicatorBase`)

Every custom indicator implements `OnInit()` to bind its plot buffers and `Calculate(IndicatorInput input)` for incremental bar-by-bar evaluation:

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

## Strategy SDK v3: Write Once, Run Everywhere

With **`StrategyBase`** (`PTView.SDK v0.3.0`), the exact same C# strategy code runs seamlessly across:

- **Strategy Lab v2** (Date-range Backtest, 60 FPS Visual Playback, Grid Search, Walk-Forward, Monte Carlo, and Multi-Symbol Portfolio)
- **Bot Console** (24/7 Paper, Signal Webhook, Exchange Testnet, or Exchange Mainnet execution)
- **Composable Lego Blocks** (`ISignalSource`, `IPositionSizingModel`, `IRiskBracketModel`, `IRegimeFilter`, and `IWebhookPayloadFormatter`)

And because PTView enforces **strict zero-lookahead evaluation** and `ParameterSchema` metadata, your strategy's parameter sliders, `Min / Step / Max` optimization bounds, and live chart overlays generate automatically.

:::tip Start Building Today
Explore the full **[PTView.SDK Getting Started](/sdk/getting-started)**, **[Indicator Development](/sdk/indicator-development)**, **[Strategy SDK v3 Development](/sdk/strategy-development)**, and **[Composable Blocks](/sdk/composable-blocks)** guides — or browse the open-source SDK repository on [GitHub (`vntradesoft/ptview-sdk`)](https://github.com/vntradesoft/ptview-sdk).
:::
