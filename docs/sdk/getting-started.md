---
sidebar_position: 1
title: Getting Started with PTView.SDK
---

# Getting Started with `PTView.SDK`

`PTView.SDK` is the official, zero-dependency `.NET 10` contract library for creating custom **Technical Indicators**, **Quantitative Trading Strategies (SDK v3)**, **Composable Lego Blocks**, **Webhook Formatters**, and isolated plugins for **PtView Workstation**.

---

## Choose Your Development Path

| What You Want to Build | Base Contract | Where It Runs | Recommended Guide |
|---|---|---|---|
| **Custom Technical Indicator** | `IndicatorBase` / `IIndicator` | Charts, Alerts, Screener, Strategy Lab, Bot Console | [Indicator Development](indicator-development.md) |
| **Quantitative Trading Strategy** | `StrategyBase` / `ITradingStrategy` | Strategy Lab (Backtest, Optimizer, Monte Carlo, Portfolio) & Bot Console (24/7 Live/Paper/Webhook) | [Strategy Development](strategy-development.md) |
| **Composable Blocks & Webhooks** | `ISignalSource`, `IPositionSizingModel`, `IRiskBracketModel`, `IRegimeFilter`, `IWebhookPayloadFormatter` | Composable Strategy Builder & Signal Webhook Execution | [Composable Blocks](composable-blocks.md) & [API Reference](api-reference.md) |

---

## Architectural Principles

1. **Zero External Dependencies**: `PTView.SDK` has no dependencies on WPF, Windows Forms, Newtonsoft.Json, or exchange network libraries. It targets pure `.NET 10`.
2. **Deterministic & Zero-Lookahead**: Indicators evaluate incrementally via `Calculate(IndicatorInput input)`; strategies run identically across Backtest, Paper, and Live Exchange modes with strict zero-lookahead enforcement.
3. **Out-of-Process Isolation & Live Hot-Reload**: Plugins auto-load on every startup from `%LocalAppData%\PTView\Plugins`. Rebuilding a linked Indicator or Strategy plugin automatically hot-reloads it in **Strategy Lab**, **Navigator**, and **every active Chart** without restarting PTView.

:::tip Fastest Way to Start (Zero Manual Setup)
You don't need to configure `.csproj` or `plugin.json` by hand:
- **Indicators**: Right-click any of the 40+ built-in indicators in **Navigator** → **View Code (C#)** or **Clone & Edit in IDE...** (or click **New Indicator (IDE)** in Navigator / Indicator Manager). Projects scaffold under `Documents\PTView\IndicatorProjects\` with local `PTView.SDK.dll`, `PostBuild` auto-deploy, and `.vscode/tasks.json`.
- **Strategies**: Select any built-in strategy in **Strategy Lab** → click **View Code** or **Clone & Edit in IDE** (or **Export SDK v3 Template** in Tab 5). Projects scaffold under `Documents\PTView\StrategyProjects\` and open directly in **VS Code**, **Cursor**, **Windsurf**, **JetBrains Rider**, or **Visual Studio**.
:::

---

## Installation & Setup

### Prerequisites
- [.NET 10 SDK](https://dotnet.microsoft.com/download/dotnet/10.0)
- Visual Studio 2026, JetBrains Rider, or VS Code with C# Dev Kit.

### 1. Create a Class Library
Open your terminal and create a new project:

```powershell
dotnet new classlib -n MyTradingIndicators -f net10.0
cd MyTradingIndicators
```

### 2. Add the `PTView.SDK` NuGet Package

```powershell
dotnet add package PTView.SDK
```

Alternatively, if building directly inside the PTView source tree or referencing a local build:
```xml
<ItemGroup>
  <PackageReference Include="PTView.SDK" Version="0.3.0" />
</ItemGroup>
```

---

## Hello World Indicator

Here is a minimal, complete indicator that plots the typical price `(High + Low + Close) / 3`:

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
        description: "Computes the arithmetic average of High, Low, and Close for each bar.",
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

## Next Steps

- Follow the [Indicator Development Guide](indicator-development.md) to learn how to add configurable parameters, custom colors, and data buffers.
- Learn about [Advanced Indicators](advanced-indicators.md) for child indicators and multi-buffer state tracking.
- Build full automated trading systems in [Trading Strategy SDK v3 Development](strategy-development.md).
- Discover how to package and hot-reload your library in [Plugin Packaging & Deployment](plugin-packaging.md).
- Browse every public contract in the [SDK API Reference](api-reference.md).
