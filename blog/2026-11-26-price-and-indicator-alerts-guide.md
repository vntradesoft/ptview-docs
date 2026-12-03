---
slug: price-and-indicator-alerts-guide
date: 2026-11-26T18:00:00
title: "Never Miss a Breakout or Crossover: Price & Indicator Alerts on Chart, Sound & Telegram"
authors: [ptview-team]
tags: [alerts, workflow]
description: "Set unlimited local Price Target Alerts, drag alert lines directly on charts, and create Technical Indicator Alerts with Sound, Toast, and Telegram notifications."
---

Once you spot a clean setup on your chart, you shouldn't have to stay glued to your screen waiting for price to reach your level — or pay a monthly subscription just to get unlimited price alerts.

**PtView Workstation** includes **unlimited local Price Target Alerts & Technical Indicator Alerts** 100% free, monitoring live prices in the background even when chart tabs are closed and notifying you via **On-Chart Lines**, **Toast popups**, **Custom Alert Sounds**, and **Telegram**.

![Price Target Alerts Chart Lines and Right Drawer](/img/screenshots/price-alerts-workspace.png)

<!-- truncate -->

## 1. Three Fast Ways to Create a Price Alert

![Price Target Alerts Animated Workflow](/img/screenshots/price-alerts-demo.gif)

1. **Right-Click Directly on Any Chart** *(Fastest)*: Right-click any price level on the chart and pick **Add Alert at ...**. PTView automatically fills in the symbol, exchange, target price, and suggests **Crossing Up** (`↗`) or **Crossing Down** (`↘`).
2. **Convert a Horizontal Line Drawing**: Draw a **Horizontal Line**, pick its color, double-click (or click **Edit**), and press **Create Alert** — your alert inherits both the exact price and line color automatically.
3. **From the Price Alerts Panel**: Click the **Bell** icon on the Right Activity Rail (or **View → Price Alerts**) and click **`+`**.

You can choose from 5 trigger conditions (**Crossing**, **Crossing Up**, **Crossing Down**, **Greater Than or Equal**, **Less Than or Equal**), adjust with quick percentage chips (`-5%`, `-1%`, `Current`, `+1%`, `+5%`), set **Only Once** or **Every Time (Repeating)** with custom **Cooldown (`5–86,400s`)**, and pick an expiration (**Never** to **30 Days**).

---

## 2. Drag & Manage Alert Lines Directly on the Chart

Active alerts render as clean colored dashed lines across your chart with a right-axis price tag and compact label pill such as `🔔 ↗ +2.50% · Breakout`:

- **Drag to Adjust Live**: Hover over any alert line or its `🔔` pill (`↕` cursor), drag up or down to preview the new target price and `%` distance live (snapping cleanly when **Magnet Mode** is on), and release to save across all open charts and your **Price Alerts** drawer.
- **Hide Lines Without Pausing**: Click the **Eye** icon on any alert card (or **Hide All Alert Lines** from the `⋮` menu) to declutter your chart while background monitoring continues uninterrupted.
- **Per-Card Channel Toggles & Compact Mode**: Toggle **`Toast`**, **`Sound`**, and **`TG`** individually per alert card, switch to **Compact View** to fit ~3× more alerts on screen, or inspect **Triggered History (`🕒`)** anytime.

---

## 3. Technical Indicator Alerts

![Technical Indicator Alerts Animated Workflow](/img/screenshots/indicator-alerts-demo.gif)

You can trigger alerts on **40+ built-in indicators** and custom **`PTView.SDK` plugins** across any timeframe (`1m`–`1w`):

- **1-Click Setup from Chart**: Hover any overlay indicator (e.g., `EMA(20)`, `Bollinger Bands`, `SuperTrend`) or sub-pane indicator (`RSI(14)`, `MACD`) and click its **Amber Bell (`🔔`)** icon.
- **Three Comparison Modes**:
  - **Indicator vs Value**: e.g., `RSI(14) ↗ 70` or `MACD Histogram ≥ 0`
  - **Price vs Indicator**: e.g., `Close ↗ EMA(200)` or `Close × SuperTrend`
  - **Indicator vs Indicator**: e.g., `EMA(20) ↗ EMA(50)` or `MACD ↗ Signal`
- **On Bar Close vs. Intrabar**: Keep **On Bar Close** selected *(recommended)* to filter out wick noise and false intrabar breakouts, or switch to **Real-Time (Intrabar)** with repeating cooldown.

:::info Smart Shared Monitoring
Multiple Indicator Alerts on the same symbol and timeframe automatically reuse shared live market streams without slowing down your workstation, display live values (`Now: ...`) in the Alerts drawer, and stay saved automatically across sessions.
:::

---

## 4. Custom Sounds, Multi-Bot Telegram & AI Copilot

![Price Target Alerts Settings in Notifications](/img/screenshots/price-alerts-settings.png)

- **Notifications Settings (<kbd>Ctrl</kbd> + <kbd>P</kbd> → Notifications → Price Target Alerts)**: Configure default desktop Toasts (with a 1-click **Open Chart** button), pick custom `.wav` / `.mp3` sounds, and dedicate a specific **Telegram Bot** exclusively for Price Alerts when running 2+ bots.
- **Ask AI Copilot (<kbd>Ctrl</kbd> + <kbd>J</kbd>)**: Create or manage alerts in plain language — e.g., *"Alert me when BTCUSDT rises 2.5% from current price"* or *"Alert me on 15m bar close when RSI(14) crosses above 70"*.

:::tip Full Reference
Check every condition, Telegram routing rule, and MCP command in the **[Price & Indicator Alerts Guide](/app/price-alerts)** and **[Telegram Bot Setup Guide](/app/telegram-bot-setup)**.
:::
