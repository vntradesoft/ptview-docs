---
slug: introducing-ptview-workstation
title: "Introducing PtView Workstation v0.7.0: Native 60 FPS Multi-Exchange Crypto Charting & Quant Suite"
authors: [ptview-team]
tags: [announcement, getting-started]
description: "Meet PtView Workstation v0.7.0 — a native Windows crypto charting, screening, backtesting, paper trading, and AI copilot desktop platform with no browser lag."
---

Most crypto traders hit the same wall sooner or later: browser charts slow down as soon as you open multiple tabs, real-time alerts and multi-chart grids are locked behind recurring monthly subscriptions, and backtesting lives in a completely separate tool from your daily watchlist.

**PtView Workstation v0.7.0** was built to solve that on Windows — as a **native desktop application** running smooth 60 FPS charts across multiple exchanges, paired with built-in Screening, Market Heatmap, Bar Replay, Paper Trading, Strategy Lab v2, 24/7 Bot Console, and AI Copilot.

![PtView Workstation Main Interface](/img/screenshots/workstation-main.png)

<!-- truncate -->

## Why Native Windows Desktop Matters

Instead of wrapping web pages inside heavy browser tabs, PtView renders charts natively on Windows (`.NET 10` WPF):

- **Fast startup and smooth 60 FPS zooming/panning**, even with multiple charts, Volume Profile overlays, and dozens of indicators running side-by-side.
- **Multi-tab & Multi-chart workspaces**: Switch effortlessly between `1 Chart`, `2 Split`, `3 Charts`, and `2×2` grid layouts with **1-click Symbol Sync** and **2D Crosshair Sync** across timeframes.
- **No account required to chart**: Connect directly to public exchange feeds (`Spot`, `Perpetual`, `Inverse`, and `Delivery` contracts depending on exchange and region) with zero exchange login or API keys needed.

![Multi-Chart Grid Layout in PtView Workstation](/img/screenshots/multi-chart-grid-demo.gif)

---

## Everything Included in `v0.7.0`

PtView brings your entire analysis-to-execution workflow into one cohesive workstation:

| Pillar | What You Can Do | Learn More |
|---|---|---|
| **Multi-Exchange Market Discovery** | Switch across supported exchanges, pin pairs in **Personal Watchlist** (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>L</kbd>), scan Spot & Perp markets in **Crypto Screener** (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>F</kbd>), and spot capital rotation in **Market Heatmap** (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>H</kbd>). | [Crypto Screener](/app/crypto-screener) & [Market Heatmap](/app/market-heatmap) |
| **Advanced Charting & Volume Profile** | Draw Trendlines, Fibonacci levels, **Long/Short Position (`R:R`)** setups, and **Volume Profile (`FRVP`, `VRVP`, `SVP`)** with `POC`, `VAH`, and `VAL`. | [Drawing Tools](/app/drawing-tools) |
| **Practice & Strategy Validation** | Cut candles with **Bar Replay** (<kbd>Alt</kbd> + <kbd>R</kbd>), run simulated **Paper Trading & Prop-Firm Challenges** (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>T</kbd>), or run 60 FPS backtests, Walk-Forward, and Monte Carlo in **Strategy Lab v2** (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>B</kbd>). | [Paper Trading](/app/paper-trading-and-journal) & [Strategy Lab](/app/strategy-lab-and-bot-worker) |
| **24/7 Bot Console & Safe BYOK Vault** | Operate multi-bot workloads (`Paper`, `Signal Webhook`, optional `Testnet/Mainnet`) in an isolated window (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>E</kbd>) with `PANIC STOP ALL`, local Windows DPAPI encryption, and mandatory Human Approval. | [Bot Console Guide](/app/strategy-lab-and-bot-worker) |
| **AI Copilot & 134 MCP Tools** | Ask **AI Copilot** (<kbd>Ctrl</kbd> + <kbd>J</kbd>) in plain language, schedule `/schedule` alerts to Telegram, or connect VS Code, Cursor, and Claude Desktop via MCP. | [AI Copilot](/app/ai-copilot) & [MCP Server](/app/mcp-server-and-tools) |
| **Custom C# Plugins (`PTView.SDK v0.3.0`)** | Build custom indicators and strategies in pure `.NET 10` with out-of-process isolation and live hot-reload on `dotnet build`. | [PTView.SDK Getting Started](/sdk/getting-started) |

![Multi-Exchange Switching in PtView Workstation](/img/screenshots/multi-exchange-demo.gif)

---

## 100% Free & Full-Featured Out of the Box

**PtView Workstation is 100% free** — with no sign-up, credit card, or artificial paywalls. Every installation includes the complete desktop suite out of the box:
- **Unlimited Workspace & Charting**: Unlimited workspace tabs, **4-chart grids**, unlimited indicators per chart, unlimited Screener & Heatmap tabs, **50,000-bar deep history & Bar Replay**, and full **Volume Profile (`FRVP`, `VRVP`, `SVP`)**.
- **Alerts, Quant Lab, AI & SDK**: Unlimited local Price & Technical Indicator Alerts, full **Paper Trading & Prop-Firm Challenge** analytics, **Strategy Lab & 24/7 Bot Console**, Multi-Account AI 429 Failover, unrestricted **MCP tools**, and external C# `PTView.SDK` plugins.

:::tip Ready to Try PtView?
Download **`PTViewWorkstation-win-Setup.exe`** (or the zero-install `Portable.zip`) from [GitHub Releases](https://github.com/vntradesoft/ptview-releases/releases), or follow our **[5-Minute Quick Start Guide](/quickstart)** next.
:::
