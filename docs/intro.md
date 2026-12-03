---
slug: /
sidebar_position: 1
title: Welcome to PtView Workstation
---

# Welcome to PtView Workstation

**PTView** is a **100% free**, full-featured Windows desktop crypto charting workstation built for traders who want native desktop speed, multi-exchange market coverage, and built-in AI chart analysis — without browser lag or monthly chart limits.

![PtView Workstation](/img/screenshots/workstation-main.png)

:::tip New to PTView?
Jump straight to the **[5-Minute Quick Start Guide](quickstart.md)** to install PTView, open your first live chart, add indicators, and connect AI Copilot in just a few clicks.
:::

---

## What You Can Do with PTView

### 1. Smooth 60 FPS Native Charts (Zero Browser Lag)
- Built as a native Windows desktop application (`.NET 10` WPF) — no embedded browser tabs, no heavy memory bloat.
- Organize your trading with **Multi-Tab Workspaces** and **up to 4 charts per tab** (`1`, `2 Split`, `3 Charts`, or `2×2` grid), with **1-click Symbol Sync**, **2D Crosshair Sync** across timeframes, and branded 4K screenshots via <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd>.

### 2. Multi-Exchange Live Market Coverage
- Stream real-time candlesticks, tickers, and order books across multiple supported cryptocurrency exchanges (`Spot`, `Perpetual`, `Inverse`, and `Delivery` contracts, dynamically adapted by region and exchange terms).
- **Public Market Data by Default & Opt-In Local BYOK Vault**: Connects directly to public exchange feeds with no exchange login or API keys required. If you optionally enable **Bot Console** live/testnet execution or read-only `exchange_*` MCP portfolio inspection, your API keys are stored strictly locally in the Windows DPAPI **BYOK Vault** with mandatory **Zero-Withdraw** verification and **Human Approval**.

### 3. Built-In AI Copilot & Automated Monitoring (`/schedule`)
- Open **AI Copilot** (<kbd>Ctrl</kbd> + <kbd>J</kbd>) and ask questions in plain language or attach indicators and drawings automatically.
- Use `/schedule` to run recurring market checks in the background and receive Telegram alerts when conditions trigger.
- Connect external AI tools (**VS Code Copilot**, **Cursor**, **Claude Desktop**, **Antigravity**) over the built-in **MCP Server** (`140` canonical / `139` HTTP / `136` Stdio covering charts, tabs, indicators, Paper Trading, Strategy Lab backtests, 24/7 Bots, and opt-in Read-Only exchange portfolios).

### 4. Custom Indicators via `PTView.SDK`
- Comes with **40+ built-in indicators** (EMA, SMA, SuperTrend, Bollinger Bands, Ichimoku Cloud, RSI, MACD, VWAP, and more).
- Developers can write custom C# indicators using the zero-dependency `PTView.SDK` running safely out-of-process.

---

## How PTView Fits Together

```mermaid
flowchart LR
    Trader["Trader / Analyst"] --> UI["PTView Desktop App<br/>Charts, Drawing Tools, Market Watch"]
    UI --> Market["Live Market Data<br/>Multi-Exchange (WebSocket + REST)"]
    UI --> Indicators["Indicators Engine<br/>40+ Built-In + Custom SDK Plugins"]
    UI --> Copilot["AI Copilot & MCP<br/>140 Chart, Portfolio & Bot Tools"]
    Copilot --> Alerts["Telegram & Status Alerts"]
```

---

## Choose Your Path

| I want to... | Start Here |
|---|---|
| **Install & start charting in 5 minutes** | [5-Minute Quick Start](quickstart.md) |
| **Explore included features, packages & Stable/Beta channels** | [Release Channels & Packages](editions-and-channels.md) |
| **Master layout, Market Watch, Navigator, Bar Replay & Zoom** | [Workstation UI Guide](app/workstation-ui.md) |
| **Scan Spot & Perp markets with multi-TF indicators** | [Crypto Screener](app/crypto-screener.md) |
| **Visualize cross-exchange momentum & breadth** | [Market Heatmap](app/market-heatmap.md) |
| **Practice Live/Replay Paper Trading, Prop Challenges & Journal** | [Paper Trading, Prop Challenge & Journal](app/paper-trading-and-journal.md) |
| **Backtest strategies & run 24/7 automated bots** | [Strategy Lab & 24/7 Bot Console](app/strategy-lab-and-bot-worker.md) |
| **Read real-time market headlines with AI summaries** | [Breaking News & AI Market Pulse](app/breaking-news.md) |
| **Set Price & Technical Indicator Alerts (Chart, Sound & Telegram)** | [Price & Indicator Alerts](app/price-alerts.md) |
| **Set up Gemini / OpenAI / Ollama API keys** | [AI API Keys & Accounts Setup](app/ai-api-keys-setup.md) |
| **Create & connect a Telegram alert bot** | [Telegram Bot Alerts Setup](app/telegram-bot-setup.md) |
| **Use AI Copilot chat & `/schedule`** | [AI Copilot & Chat Commands](app/ai-copilot.md) |
| **Fix network/proxy issues or export logs** | [Troubleshooting & FAQ](app/troubleshooting-and-faq.md) |
| **Build custom C# indicators & strategies** | [PTView.SDK Getting Started](sdk/getting-started.md) |
