---
sidebar_position: 1
slug: /quickstart
title: 5-Minute Quick Start
---

# 5-Minute Quick Start Guide

New to **PtView Workstation**? Follow these 5 simple steps to install the app, open your first live crypto chart, attach indicators, and run your first AI analysis.

```mermaid
flowchart LR
    A["1. Download & Install"] --> B["2. Setup Wizard"]
    B --> C["3. Open Chart & Layout"]
    C --> D["4. Indicators & Drawing"]
    D --> E["5. Connect AI Copilot"]
```

---

## Step 1: Download & Install (Windows)

1. Go to **[PTView Releases](https://github.com/vntradesoft/ptview-releases/releases)** and download:
   - **`PTViewWorkstation-win-Setup.exe`** *(Recommended)* — 1-click installer with automatic background updates and Start Menu shortcut.
   - **`PTViewWorkstation-win-Portable.zip`** — Extract anywhere and launch `PTView.Desktop.exe` directly (great for USB or restricted PCs).
2. Double-click the installer. No Administrator privileges are required.

:::tip Windows SmartScreen Notice
If Windows displays **"Windows protected your PC"** on a new Beta build, click **More info** → **Run anyway**. Checksums for every release file are published in `checksums-sha256.txt` on the release page.
:::

---

## Step 2: Complete the First-Launch Setup Wizard

On first launch, the **Workstation Setup Wizard** walks you through 4 quick screens:
1. **Welcome & Appearance**: Choose your language (**English** or **Tiếng Việt**), **Country / Region** (leave on **Auto-Detect** to match your location automatically, or pick manually from ~249 countries/territories worldwide), visual theme (**Dark**, **Midnight OLED**, **CyberNavy**, or **Light**), and accent color (including adaptive **Monochrome** — obsidian black on Light, soft white on dark themes).
2. **Terms & Risk Policy**: Review and check both acknowledgments (Terms of Use & Trading Risk Disclaimer).
3. **Exchanges & Defaults**: Review and toggle your active exchanges from the multi-exchange list configured for your region and build defaults.
4. **Summary & Finish**: Review your configuration summary (including your selected Country / Region) and click **Finish** to launch the workstation with full access to every feature — **100% free**.

![First Launch Setup Wizard](/img/screenshots/setup-wizard.png)

---

## Step 3: Pick a Coin, Timeframe & Chart Layout

1. **Switch Exchange**: Use the exchange dropdown on the top-left toolbar — **Market Watch** (`Ctrl+M`) automatically syncs to the active exchange.
2. **Search & Star Favorites (`Ctrl+K`)**: Press `Ctrl+K` (or click the pair badge on the toolbar), type e.g. `BTC`, `ETH`, `SOL`, and choose **Spot** or **Perp**. Click the star icon (`★`) beside any pair in `Ctrl+K` or **Market Watch** to pin it to the top and filter with `★`.
3. **Change Timeframe**: Click `1m`, `5m`, `15m`, `30m`, `1h`, `4h`, `1d` on the toolbar — or click the dropdown arrow to customize your favorite pinned intervals.
4. **Multi-Chart View**: Click the layout pills on the toolbar to switch between **1 Chart**, **2 Split**, **3 Charts**, or **2×2 Grid**.

![Workstation Main Interface](/img/screenshots/workstation-main.png)

---

## Step 4: Add Indicators & Draw Levels

- **Add an Indicator (`Ctrl+I`)**: Press `Ctrl+I`, search for `EMA`, `RSI`, `MACD`, or `Bollinger`, and press `Enter`. Or browse by category in the **Navigator** panel (`Ctrl+Shift+N`).
- **Draw Support / Resistance / Trendlines**: Pick a tool on the **left Drawing Toolbar** (Trend Line, Horizontal Line, Rectangle Zone, Fibonacci Retracement). Turn on **Magnet Mode** to snap cleanly to candle highs/lows.
- **Zoom & Navigate**: Scroll the mouse wheel to zoom, drag the price or time axis to stretch, or hold `Alt+Drag` to **Box Zoom** into any region (`Ctrl+0` resets auto-fit).

---

## Step 5: Optional — Enable AI Copilot (`Ctrl+J`)

1. Open **Tools → AI Settings** and click **Add** under **AI Accounts** (see **[AI API Keys & Accounts Setup](app/ai-api-keys-setup.md)** for Gemini Free, OpenAI, DeepSeek, or local Ollama step-by-step instructions).
2. *(Optional)* Connect a Telegram alert bot in 2 minutes: **[Telegram Bot Alerts Setup](app/telegram-bot-setup.md)**.
3. Press `Ctrl+J` to open **AI Copilot** on the right panel and ask in plain language:
   - *"Summarize the current 1h trend and mark key support/resistance zones."*
   - *"`/schedule` every 15m check RSI and funding rate --notify"*

:::info Safe by Default — Public Feeds & Optional Local DPAPI BYOK Vault
By default, PTView and AI Copilot use public market data, local chart annotations, and simulated Paper Trading with **no exchange API keys required**. If you later opt into **Bot Console** live/testnet execution or read-only `exchange_*` portfolio queries, exchange keys are encrypted locally on your PC via **Windows DPAPI** with mandatory **Zero-Withdraw** verification, and any non-Paper bot action requires explicit **Human Approval** (never stored on PTView servers).
:::

