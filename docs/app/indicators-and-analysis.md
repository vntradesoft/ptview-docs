---
sidebar_position: 3
title: Indicators & Analysis
---

# Technical Indicators & Analysis

PtView Workstation includes **40+ built-in technical indicators** computed in real time with smooth incremental updates on every candle tick.

![Quick Indicator Search and Navigator](/img/screenshots/indicators-browser.png)

---

## 1. Two Ways to Add Indicators

1. **Quick Indicator Search (<kbd>Ctrl</kbd> + <kbd>I</kbd>)**: Press <kbd>Ctrl</kbd> + <kbd>I</kbd> or click **Indicators** on the main toolbar, type e.g. `EMA`, `RSI`, `MACD`, `SuperTrend`, and press <kbd>Enter</kbd>.
2. **Navigator Panel (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>N</kbd>)**: Browse indicators grouped by category (**Trend**, **Oscillators**, **Volatility**, **Volume**, **Bill Williams**, and **Custom SDK Plugins**). Double-click any indicator to attach it.

:::tip Unlimited Indicators, Custom SDK Plugins & Alerts
Add **unlimited active indicators** to any chart, load external `PTView.SDK` C# plugins with live Hot-Reload, and attach 1-click **Technical Indicator Alerts** (`🔔`) — all included free.
:::

---

## 2. Managing, Reordering & Customizing Indicators

![Indicator Manager Dialog](/img/screenshots/indicator-manager.png)

Open the **Indicator Manager** from the chart overlay badge or **Chart → Indicators**:
- **Drag-and-Drop Reordering**: Drag sub-pane indicators (like RSI or MACD) up or down to rearrange sub-pane order cleanly.
- **1-Click Indicator Alert (`🔔`)**: Hover over any overlay indicator legend or sub-pane header and click the amber **Bell (`🔔`)** icon to create a background alert pre-filled with that indicator's exact parameters and timeframe (see **[Price & Indicator Alerts](price-alerts.md)**).
- **Edit Parameters & Colors**: Double-click any indicator plot line (or click the gear icon) to customize periods, multipliers, price source (`Close`, `Open`, `High`, `Low`, `HL2`, `HLC3`), line width, stroke style, per-level guide lines, and cloud/band fill opacity.
- **Candle-Synced Volume & Multi-State Palettes**: By default, **Volume** bars automatically follow your active chart candle colors (including hollow candle themes). For multi-state indicators (such as SuperTrend, Awesome Oscillator, Gator, or TRIX), you can toggle **Sync colors with chart candles** or pick custom colors for each individual state.
- **Child / Composite Indicators**: Apply an indicator (such as an EMA or SMA) directly onto another indicator's output series (e.g. a smoothed moving average over RSI).
- **Show / Hide / Remove**: Toggle visibility with the eye icon without deleting your custom parameters, or click the trash icon to remove it.

---

## 3. Built-In Indicator Categories

| Category | Popular Included Indicators |
|---|---|
| **Trend** | Simple Moving Average (SMA), Exponential Moving Average (EMA), DEMA, TEMA, Hull Moving Average (HMA), VWMA, SuperTrend, Parabolic SAR, Ichimoku Cloud, Alligator |
| **Oscillators** | RSI, MACD, Stochastic, Stochastic RSI, CCI, Awesome Oscillator (AO), Accelerator Oscillator (AC), DeMarker, Momentum, Williams %R |
| **Volatility** | Bollinger Bands, Bollinger BandWidth, Donchian Channels, Keltner Channels, Average True Range (ATR), Moving Average Envelopes |
| **Volume** | On-Balance Volume (OBV), Volume Profile / Spike, Money Flow Index (MFI), Accumulation/Distribution, VWAP |
| **Bill Williams** | Fractals, Gator Oscillator, Market Facilitation Index |

---

## 4. Inspect Built-In Code, Custom Indicator Plugins & Live Chart Hot-Reload

Want to study how an indicator is calculated or customize it with your own C# formula? Every built-in indicator (40+ Core indicators plus Built-in plugin indicators such as **HMA**, **VWMA**, **Donchian Channels**, and **Williams %R**) ships with readable source code and 1-click IDE cloning:

1. **View Exact C# Source Code**: Right-click any indicator in the **Navigator** panel—or click the **Code (`{}`)** icon on any row in **Indicator Manager**—to open the built-in syntax-highlighted **Indicator Source Code Viewer**.
2. **Clone & Edit in IDE**: Right-click any built-in indicator and choose **Clone & Edit in IDE...** (or click **New Indicator (IDE)** on the Navigator header / Indicator Manager footer). PTView scaffolds a standalone `.NET 10` project under `Documents\PTView\IndicatorProjects\`—automatically bundling any child indicator dependencies into `Dependencies/` for composite indicators (such as `SuperTrend → ATR` or `TRIX → TEMA → EMA`) so it builds cleanly out of the box—and opens it directly in your **Preferred C# Code IDE** (configured independently under **Settings → Strategy & Execution**; defaults to auto-detecting **VS Code**, **Cursor**, **Windsurf**, **JetBrains Rider**, or **Visual Studio**).
3. **Install & Manage External Plugins**: Click **Install Plugin** on the Navigator header or Indicator Manager footer to load any custom `.dll` into `%LocalAppData%\PTView\Plugins`. Installed plugins auto-load on every startup and appear with a clean **`CUSTOM`** badge in Navigator—right-click to **Open in IDE**, **Build & Reload**, **Reload**, or **Uninstall**.
4. **Live Chart Auto Hot-Reload**: While your custom indicator is attached to one or more open charts, edit the C# formula in your IDE and press <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>B</kbd> (`dotnet build`). PTView automatically reloads the updated DLL and **recalculates & repaints every active chart immediately** while preserving your parameters, colors, and sub-pane layout.

:::tip Build Custom Indicators with `PTView.SDK`
Explore the full C# walkthrough in [Developing Custom Indicators](/sdk/indicator-development) and [Plugin Packaging & Deployment](/sdk/plugin-packaging).
:::

:::tip Ask AI Copilot to Configure Indicators
With **AI Copilot** (<kbd>Ctrl</kbd> + <kbd>J</kbd>), you can simply type: *"Add EMA 20 in blue, EMA 50 in gold, and RSI(14) below the chart"* and PTView attaches and styles them automatically.
:::
