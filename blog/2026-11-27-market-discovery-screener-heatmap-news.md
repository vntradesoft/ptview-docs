---
slug: market-discovery-screener-heatmap-news
title: "How to Spot High-Momentum Crypto Setups with Screener + Heatmap + Breaking News"
authors: [ptview-team]
tags: [workflow, getting-started]
description: "Combine PTView's Market Heatmap, 2-stage Crypto Screener, and AI-summarized Breaking News to discover clean Spot and Perpetual setups without flipping through hundreds of charts manually."
---

Manually clicking through 100+ pairs every morning is exhausting — and by the time you spot a move, the cleanest entry is often gone.

In **PtView Workstation**, three built-in discovery tools work together inside one desktop window so you can go from **macro market breadth → filtered technical candidates → news catalysts** in under two minutes.

![Crypto Screener Multi-Timeframe Scan Workflow](/img/screenshots/crypto-screener-demo.gif)

<!-- truncate -->

```mermaid
flowchart LR
    A["1. Market Heatmap (Ctrl+Shift+H)<br/>Spot Money Flow &amp; Breadth"] --> B["2. Crypto Screener (Ctrl+Shift+F)<br/>Filter Spot/Perp with Multi-TF Rules"]
    B --> C["3. Breaking News (Ctrl+B)<br/>Verify Catalysts &amp; AI Impact Score"]
    C --> D["4. Open Chart &amp; Set Alerts<br/>Inspect Levels &amp; Trade"]
```

---

## Step 1: Read Market Breadth & Rotation on Market Heatmap (`Ctrl+Shift+H`)

Start wide before zooming in. Press **<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>H</kbd>** to open the **Crypto Market Heatmap**:

1. Pick **`All Exchanges`** or a specific venue, and choose **`Futures (Perp)`** or **`Spot`**.
2. Switch across **`1H`**, **`4H`**, **`24H`**, and **`7D`** to see where momentum is rotating right now (`24H` updates in real time; `1H`, `4H`, and `7D` compute true historical levels).
3. Check the **Market Overview & Breadth Card** (`Up / Down / Flat` counts, `A/D Ratio`, and `Median %`) to see whether a rally is broad or concentrated in just a few large caps.
4. Double-click any standout tile to open its chart immediately — or press **<kbd>Ctrl</kbd> + Double-Click** to open it in a new chart tab.

![Crypto Market Heatmap Exploration](/img/screenshots/market-heatmap-demo.gif)

---

## Step 2: Filter Exact Technical Setups in Crypto Screener (`Ctrl+Shift+F`)

Next, press **<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>F</kbd>** to open **Crypto Screener**:

1. **Choose Universe**: Select your **Exchange**, **Market** (`USDT Perp` or `Spot`), **Timeframe** (`15m`, `1h`, `4h`, etc.), and **Top** liquid pairs (`100–150` keeps scans super fast).
2. **Load a Preset or Build Multi-Timeframe Rules**: Click **`Filters`** to combine market metrics (`QuoteVolume24h`, `Change24hPercent`) with technical indicators (`RSI`, `EMA`, `SMA`, `MACD`, `BANDS`, `ATR`, `Stochastic`, `CCI`) — even across different timeframes (for example, `EMA(20) > EMA(50)` on `4h` paired with `RSI(14) < 40` on `1h`).
3. **Keep `Closed candles only` checked** to avoid false intrabar signals, then click **`▶ Scan`** (or enable **Auto** refresh every `1m` / `5m`).
4. **Act from the Results Grid**: Double-click any matching row to inspect its chart, add it to your **Personal Watchlist**, or create a **Price / Indicator Alert** right from the context menu.

:::tip Unlimited Simultaneous Discovery Tabs
Open **unlimited Screener and Heatmap tabs** side by side — completely separate from your Chart tabs — for example, running a `5m` scalp scanner alongside a `4H` swing scanner and a multi-exchange `24H` Heatmap, all included 100% free.
:::

---

## Step 3: Check Catalysts in Breaking News (`Ctrl+B`)

Before taking a breakout or fading a spike, check **why** a coin is moving. Press **<kbd>Ctrl</kbd> + <kbd>B</kbd>** to open the **Breaking News** dock below your chart:

![Breaking News Full-Article AI Summary and Telegram Workflow](/img/screenshots/breaking-news-demo.gif)

- Filter by **`Chart`** to show only headlines mentioning the active coin on your screen, or click **`Breaking`** for high-impact market movers.
- Click any headline to read the **full article** right inside PTView without opening browser tabs.
- With an AI account connected (including free Gemini tiers or local Ollama), click **AI Translate & Analyze** to generate a translated summary, **3–5 key bullet points**, an **Impact Score (1–10)**, and a trading takeaway — or forward high-impact news automatically to your Telegram channel.

:::note Dive Deeper
Explore full settings and filters in the [Crypto Screener Guide](/app/crypto-screener), [Market Heatmap Guide](/app/market-heatmap), and [Breaking News Guide](/app/breaking-news).
:::
