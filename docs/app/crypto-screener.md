---
sidebar_position: 5.5
title: Crypto Screener
---

# Crypto Screener

Scan hundreds of **Spot** and **USDT Perpetual** pairs in seconds to discover breakouts, oversold pullbacks, volume surges, and multi-timeframe technical alignments — right inside a dedicated tab in **PtView Workstation**.

:::tip Unlimited Simultaneous Screener Tabs
Open **unlimited independent Crypto Screener tabs** side by side — for example, a 5m Scalping Scanner alongside a 4H Swing Scanner — all included free without affecting your Chart tabs.
:::

![Crypto Screener Workspace with Multi-Timeframe Filter Builder](/img/screenshots/crypto-screener.png)

---

## 1. Opening a Crypto Screener Tab

You can open a Crypto Screener tab from anywhere in PTView Workstation:

1. **Tab Bar Button** *(Fastest)*: Click **`🔍 Screener`** right next to the **`+`** New Chart Tab button at the top-right of the workspace tab strip. Each click opens a new independent Screener tab.
2. **Keyboard Shortcut**: Press <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>F</kbd> to jump straight to your Screener tab.
3. **Top Menu**: Choose **File → New Crypto Screener Tab** or **View → Crypto Screener**.

Each Screener tab runs independently with its own exchange, market type, filters, saved preset, and auto-refresh schedule — without disturbing your active Chart tabs, indicators, or drawings.

---

## 2. Toolbar Controls Explained

| Control | Purpose | Recommended Starting Setting |
|---|---|---|
| **Exchange** | Choose which enabled exchange to scan (Binance, Bybit, OKX, etc.) | Your primary liquidity venue |
| **Market** | Switch between **`USDT Perp`** (Linear Perpetual) and **`Spot`** | `USDT Perp` for active intraday setups |
| **TF** | Default candle timeframe (`1m` to `1w`) for indicator evaluation | `1h` or `4h` for cleaner signals |
| **Quote** | Filter pairs by quote asset (`USDT`, `USDC`, `BTC`, or `ALL`) | `USDT` |
| **Top** | Maximum Stage 2 candidate pairs evaluated for technical indicators (`1–300`) | `100–150` (fast & rate-limit friendly) |
| **`▶ Scan` / `■ Stop`** | Start a scan immediately or cancel an in-progress scan cleanly | Click `▶ Scan` after editing filters |
| **Auto** | Periodic auto-refresh interval (`Off`, `15s`, `30s`, `1m`, `5m`) | `Off` or `1m` for active sessions |
| **`Presets ▾`** | Compact dropdown popup to **1-click Load**, **Save**, or **Delete** presets | Pick a built-in starter preset to begin |
| **`Filters (N)` Pill** | Expand or collapse the horizontal Filter Builder drawer (shows active condition count) | Collapse when reviewing large scan tables |
| **`🔍 Filter symbol...`** | Instant ticker filter pinned on the top-right (<kbd>Ctrl</kbd> + <kbd>F</kbd>) | Filter results live without rescanning |

---

## 3. How the 2-Stage Scan Pipeline Works

To stay fast even on exchanges with hundreds of active pairs, PTView scans in **two automatic stages**:

```mermaid
flowchart LR
    A["1. Select Exchange & Market<br/>(Spot or USDT Perpetual)"] --> B["2. Stage 1: Instant Market Pre-Filter<br/>Price, 24h %, Quote Volume &amp; Top-N Cap"]
    B --> C["3. Stage 2: Technical Indicators<br/>RSI, MACD, EMA, SMA, ATR, BB, Stoch, CCI"]
    C --> D["4. Live Results Grid<br/>Read Values · Open Chart · Watchlist · Alert"]
```

![Crypto Screener Animated Workflow: Multi-Timeframe Filter Rules to Live Results](/img/screenshots/crypto-screener-demo.gif)

1. **Stage 1 (Instant Market Pre-Filter)**: Evaluates price, 24h `%` change, and 24h USDT quote volume across the full exchange universe in milliseconds (zero candle API requests) and selects the top liquid candidates up to your **`Top`** limit.
2. **Stage 2 (Technical Indicator Evaluation)**: Evaluates single- or multi-timeframe technical indicator rules using PTView's built-in indicator engine and local candle warmup cache, automatically pacing requests to respect exchange rate limits.

:::info Local-First Public Data Only
Just like PTView Charts, Crypto Screener connects directly to public exchange market-data endpoints from your Windows PC. No exchange login or trading API key is ever required.
:::

---

## 4. Building Filters & Multi-Timeframe Rules

Click the **`Filters`** toggle pill on the top toolbar to open the horizontal **Filter Conditions Drawer** (automatically hides empty space when no rules are active and auto-fits up to 3 rows before scrolling vertically), combining market metrics and technical indicators:

1. **Match Mode**: Choose **`AND`** (every enabled condition must pass) or **`OR`** (at least one condition passes).
2. **Closed candles only**: Keep checked *(recommended)* to evaluate indicators on the latest confirmed closed candle and avoid intrabar repainting; uncheck if you want live forming-candle signals.
3. **Add Conditions (`+ Add Condition`)**: Each row lets you configure:
   - **Checkbox**: Toggle a condition on/off temporarily without deleting it.
   - **Left Operand**: Pick a **Market Field** (`QuoteVolume24h`, `Change24hPercent`, `LastPrice`, `Volume24h`, `High24h`, `Low24h`) or **Technical Indicator** (`RSI`, `EMA`, `SMA`, `MACD`, `BANDS`, `ATR`, `Stochastic`, `CCI`) + **Period** & **Plot ID**.
   - **Timeframe Override (Multi-Timeframe)**: Override the timeframe on any individual row (for example, `RSI(14)` on `1h` combined with `EMA(20) > EMA(50)` on `4h`).
   - **Operator**: `GreaterThan`, `GreaterOrEqual`, `LessThan`, `LessOrEqual`, `Between`, `Outside`, `CrossingUp`, `CrossingDown`, `Crossing`.
   - **Right Operand**: Compare against a fixed **`Value`** (e.g. `58`, `20000000`) or another **Indicator** (e.g. `EMA(50)`).

### 8 Built-In Core Indicators

| Indicator | Period Format | Common Plot IDs | Example Rule |
|---|---|---|---|
| **RSI** | `14` | `rsi` | `RSI(14) < 30` (Oversold), `RSI(14) > 58` (Momentum) |
| **EMA** | `20`, `50`, `200` | `ema` | `EMA(20) CrossingUp EMA(50)` |
| **SMA** | `20`, `50`, `200` | `sma` | `Close > SMA(200)` |
| **MACD** | `12,26,9` | `macd`, `signal`, `histogram` | `MACD histogram > 0` |
| **Bollinger Bands (`BANDS`)** | `20,2` | `upper`, `middle`, `lower` | `Close > BANDS upper` |
| **ATR** | `14` | `atr` | `ATR(14) > threshold` |
| **Stochastic** | `14,3,3` | `k`, `d` | `Stochastic k CrossingUp d` |
| **CCI** | `20` | `cci` | `CCI(20) > 100` |

---

## 5. Presets Popup: 1-Click Load, Save & Delete

Click **`Presets: <name> ▾`** on the top toolbar to open the compact Presets flyout:

- **1-Click Load**: Click any preset row (built-in templates marked **`BUILT-IN`** or your custom presets) to load its exchange, market type, timeframe, and conditions immediately.
- **Delete Custom Preset**: Click the small **`✕`** button on the right of any custom preset row (built-in templates are protected).
- **Save Current Filters**: Type a name in **`Enter preset name...`** at the bottom of the popup and press <kbd>Enter</kbd> or click **`Save`**. Using an existing custom preset name updates it cleanly in place.

---

## 6. How to Read & Interpret Scan Results

Click the **`Filters`** pill (or the drawer's collapse arrow) anytime to hide the Filter Conditions Drawer—leaving only a compact single top bar above the full results table:

![Crypto Screener Full Results Table](/img/screenshots/crypto-screener-results.png)

### Column-by-Column Reading Guide

| Column | What It Shows & How to Read It |
|---|---|
| **`★` (Watchlist Star)** | Gold **`★`** means the symbol is already in one of your Personal Watchlists. Click directly to toggle membership in your Default Watchlist. |
| **Symbol + Badge** | Normalized trading pair (e.g., `SOL/USDT`) with a **`Perp`** or **`Spot`** market badge. |
| **Exchange & TF** | Exchange scanned and the primary timeframe of the scan (`1h`, `4h`, etc.). |
| **Last Price** | Live price that continues streaming updates automatically in the table after the scan finishes. |
| **`24h %`** | 24-hour percentage change, color-coded **green (`+`)** for gainers and **red (`-`)** for decliners. Click the header to sort strongest movers to the top. |
| **`Quote Vol 24h`** | 24-hour trading turnover in quote currency (e.g., `$18.45B`, `$3.42B`). Use this to confirm real USDT liquidity and avoid thin, illiquid spikes. |
| **`24h Volume`** | 24-hour volume in base coin units (e.g., `17.77M` SOL). |
| **Indicator Values** | Exact evaluated readings for every indicator condition in your scan — for example `RSI(14): 71.8 \| EMA(20) 4h: 186.2 \| EMA(50) 4h: 178.9` — so you can verify *why* each coin matched before opening its chart. |

### Reading the Footer Status Bar

At the bottom of the Screener tab you will see two real-time indicators:
- **Left (`Matched 10 / 150 scanned (Stage 1: 150 qualified)`)**:
  - **Stage 1 qualified**: How many pairs passed your market pre-filters (e.g., `QuoteVolume24h > 20M USDT`) before candle fetching.
  - **Scanned**: How many Stage 1 candidates had candles & technical indicators evaluated in Stage 2 (capped by your **`Top`** setting).
  - **Matched**: Final count of pairs passing **all** market + technical indicator rules.
- **Right (`Last Scan: HH:mm:ss (3.2s)`)**: Exact local timestamp and duration of the latest scan.

:::tip Handling Busy Exchange Rate Limits
If an exchange temporarily throttles candle requests, the footer reports partial results cleanly instead of freezing. Simply tighten your **`QuoteVolume24h`** filter (e.g., `> 10,000,000`) or lower **`Top`** (e.g., `80–120`) so only the most liquid coins enter Stage 2.
:::

### Sorting, Instant Search & Quick Actions

- **Instant Result Filter (`🔍 Filter symbol...`, <kbd>Ctrl</kbd> + <kbd>F</kbd>)**: Type any ticker (e.g., `SOL`, `BTC`, `SUI`) in the pinned top-right box to filter the table immediately without rescanning the exchange (<kbd>Esc</kbd> clears, <kbd>Enter</kbd> / <kbd>↓</kbd> jumps into the table).
- **Numeric Column Sorting**: Click any column header (`24h %`, `Quote Vol 24h`, `Last Price`, `Symbol`) to sort ascending or descending.
- **Double-Click a Row**: Switches your Chart tab immediately to that symbol, exchange, and timeframe.
- **`Ctrl` + Double-Click**: Opens the matched symbol in a **brand-new Chart tab**.
- **Right-Click Context Menu**:
  - **Open in Active Chart** / **Open in New Chart Tab**
  - **Toggle Watchlist Star (`★`)** *(Default Watchlist)*
  - **Add to Watchlist ▶** *(pick any of your Personal Watchlists directly from the submenu)*
  - **Create Price Alert...** *(opens the Price Alert dialog pre-filled with that symbol and exchange)*
  - **Copy Symbol**

---

## 7. Natural-Language Screening with AI Copilot, Quick Ask & MCP

You can screen the market directly from **AI Copilot** (<kbd>Ctrl</kbd> + <kbd>J</kbd>) or external MCP clients (**VS Code Copilot**, **Cursor**, **Claude Desktop**, **Antigravity**):

### 1-Click AI Quick Ask Prompts
Open **AI Copilot → Quick Ask** and click the **`Screener`** category chip to launch ready-made workflows in one click:
- 🚀 **Scan High-Momentum Breakouts** (`QuoteVolume24h > 10M`, `24h % > +3%`, `RSI(14) > 60` + Top 5 side-by-side comparison)
- 🧲 **Scan Oversold RSI Bounce** (`RSI(14) < 30` on liquid pairs + exact match explanation for Top 3)
- ⚡ **EMA 20/50 Crossover & MACD Scan** (validates rules, scans, and pushes results directly onto your Screener workspace tab)
- 🎛️ **Run or Manage Screener Presets** (lists built-in & saved presets; always asks your confirmation before saving or deleting)

### Example Custom Prompts
- *"Find Binance USDT Perpetual pairs with 24h volume above 20M USDT, 1H RSI below 35, and 4H Close above EMA 200 — then open the results in a Screener tab."*
- *"Explain why SOL-USDT passed my current scan and compare the top 5 matches."*

:::warning Analytical Research Only — AI & Trading Risk Disclaimer
Crypto Screener results and AI Copilot explanations are strictly for technical research and market filtering. They do not constitute financial advice and never place orders automatically. Review the [Trading Risk & AI Copilot Disclaimer](../legal/risk-and-ai-disclaimer.md) for full details.
:::
