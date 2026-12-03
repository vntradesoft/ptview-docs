---
sidebar_position: 5.6
title: Market Heatmap
---

# Crypto Market Heatmap

See overall cryptocurrency market strength, capital rotation, and multi-exchange performance at a glance using an interactive **Treemap** directly inside **PtView Workstation**.

:::tip Unlimited Simultaneous Heatmap Tabs
Open **unlimited independent Market Heatmap tabs** side by side across multiple exchanges and timeframes — for example, an `ALL Exchanges · 24H` Market Overview beside a `Binance Spot · 1H` Monitor — all included free.
:::

![Crypto Market Heatmap Workspace with Full-Height Treemap and Collapsible Filter Sidebar](/img/screenshots/market-heatmap.png)

---

## 1. Opening a Market Heatmap Tab

Open a Market Heatmap tab from anywhere in PtView Workstation:

1. **Tab Bar Button** *(Fastest)*: Click the Heatmap grid button right next to **`🔍 Screener`** and **`+`** in the workspace tab bar. Each click opens an independent Heatmap tab with its own exchange, market filter, and timeframe.
2. **Keyboard Shortcut**: Press <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>H</kbd> to open or focus Market Heatmap immediately.
3. **Top Menu**: Choose **File → New Market Heatmap Tab** or **View → Market Heatmap**.

---

## 2. Understanding the Treemap & Controls

Each rectangle (**tile**) represents one cryptocurrency pair on a specific exchange and market type (`BTC/USDT` on Binance Perp, Binance Spot, OKX Swap, and Bybit Perp stay separate so cross-exchange liquidity never collides):

- **Tile Size (`Size`)**: Proportional to **Quote Volume (24h)** *(default liquidity view)*, **Market Cap (USD)**, or **Base Volume (24h)**.
- **Tile Color (`Color` & `Scale`)**: Maps **Price Change %** *(emerald green = advancing, crimson red = declining, muted slate = flat)* or **Volume Change %**. Adjust **`Scale`** (`Low ±15%`, `Medium ±8%`, `High ±4%`, `Extreme ±2%`) to emphasize broad swings or subtle intraday moves.

### Collapsible Filter & Market Overview Column (Right Sidebar)
By default, **Filters & Info** sits cleanly in a resizable right sidebar next to the full-height Treemap (`260–440 px`, click **`→`** on its header to collapse into a slim **`36 px`** side strip for full-canvas viewing):

| Control | Purpose | Notes & Best Practice |
|---|---|---|
| **Exchange** | Choose **`All Exchanges`** or filter to a single exchange (`Binance`, `OKX`, `Bybit`, etc.) | Cross-exchange tiles display a compact exchange badge (`BIN`, `OKX`, `BYB`) automatically |
| **Market** | **`Futures (Perp)`**, **`Spot`**, or **`All Markets`** | Dynamically follows market types supported by your enabled exchanges |
| **`1H` / `4H` / `24H` / `7D`** | Performance window switcher (also 1-click cyclable on the collapsed slim rail) | `24H` updates in real time at zero candle cost; `1H`, `4H`, `7D` compute true historical reference levels |
| **Size** | Tile area metric (`Quote Volume`, `Market Cap`, `Base Volume`) | Coins without verified market-cap data are cleanly omitted with a notice in `Market Cap` mode |
| **Color / Scale** | Performance metric (`Price Change %`, `Volume Change %`) & saturation threshold | Higher sensitivity highlights smaller breakout moves |
| **Filter / Min Vol / Quote / Limit** | Narrow by `All Moves`, `Top Gainers`, `Top Losers`, `Positive`, `Negative`, minimum USD volume, quote currency, and tile cap (`25–250`) | Pairs seamlessly with the pinned **Search box** (<kbd>Ctrl</kbd> + <kbd>F</kbd> auto-expands the column if collapsed) |

:::info Honest Timeframe & Missing-Value Handling
Unlike tools that fall back to 24-hour numbers when shorter timeframes fail to load, PTView **never substitutes 24H performance for `1H`, `4H`, or `7D`**. If an exchange lacks sufficient historical bars or returns a temporary HTTP 429 rate-limit response, affected tiles explicitly display `N/A` and a status banner indicates partial coverage.
:::

---

## 3. Market Overview Card, Full Heatmap Rail & Interactive Exploration

### Market Overview & Breadth Card
Inside the top section of the **Filters & Info** column, the live overview card summarizes the active filtered universe:
- **Color Legend (`-X%` → `0%` → `+X%`)** matching your active theme (`Dark`, `Midnight`, `CyberNavy`, or `Light`)—with a compact mini legend kept in the footer status bar when the sidebar is collapsed.
- **Up / Down / Flat** counts, **A/D Ratio**, **Avg %**, **Median %**, and **Total Vol 24h**.
- Click **`→`** on the column header anytime to switch to **Full Heatmap** mode (`36 px` slim side strip with quick Expand, Timeframe cycler, Refresh, and any active rate-limit alert indicator).

### Mouse & Keyboard Interactions

![Market Heatmap Selected Tile, Floating Tooltip and Quick Action Bar](/img/screenshots/market-heatmap-detail.png)

![Crypto Market Heatmap Animated Workflow: Hover Tooltip, Full Canvas & AI Breadth](/img/screenshots/market-heatmap-demo.gif)

- **Hover**: Displays a live, edge-clamped tooltip with Exchange, Symbol, Market Type, Last Price, Period Change, 24h Change, Volume Change, 24h High/Low, Base & Quote Volume, Market Cap (when matched), and timestamp.
- **Click**: Selects the tile cleanly while keeping you inside the Heatmap tab (highlights the selected border, displays the **`Open Chart`** quick action button in the footer bar, and enables keyboard navigation).
- **Double-Click**: Opens that symbol, exchange, and corresponding chart timeframe directly in your Chart tab.
- **`Ctrl` + Double-Click**: Opens the coin in a **brand-new Chart tab**.
- **Right-Click**: Opens the context menu (**Open Chart**, **Open in New Chart Tab**, **Toggle Watchlist Star `★`**, **Add to Watchlist ▶**, **Create Price Alert...**, **Copy Symbol**).
- **Keyboard Shortcuts**:
  - <kbd>←</kbd> <kbd>↑</kbd> <kbd>↓</kbd> <kbd>→</kbd>: Navigate spatially across neighboring treemap tiles.
  - <kbd>Enter</kbd> / <kbd>Ctrl</kbd> + <kbd>Enter</kbd>: Open the selected tile in your active Chart tab or a new Chart tab.
  - <kbd>Ctrl</kbd> + <kbd>F</kbd>: Focus the symbol search box immediately (<kbd>Enter</kbd> / <kbd>↓</kbd> jumps straight into matching tiles; <kbd>Esc</kbd> clears search or returns focus).
  - <kbd>Ctrl</kbd> + <kbd>C</kbd>: Copy the selected tile symbol to clipboard.
  - <kbd>Esc</kbd>: Clear current tile selection.

:::note Live Updates Without Layout Jitter
PtView reuses the workstation's existing shared market stream hub (`Live WS` / `REST Cached`), batches price updates every 300 ms, and applies an anti-jitter stabilization rule so tiles do not jump wildly around the screen on every micro-tick.
:::

---

## 4. Analyzing the Market Heatmap with AI Copilot & MCP

Ask **AI Copilot** (<kbd>Ctrl</kbd> + <kbd>J</kbd>) or external MCP clients (**VS Code Copilot**, **Cursor**, **Claude Desktop**, **Antigravity**) to interpret market structure directly from the Heatmap engine:

![Analyzing Crypto Market Heatmap Breadth with AI Copilot and MCP Tools](/img/screenshots/market-heatmap-ai.png)

### 1-Click AI Quick Ask Prompts
Open **AI Copilot → Quick Ask** and select the **`Heatmap`** category chip:
- **Market Heatmap Sentiment & Breadth**: Evaluates advancing/declining breadth, A/D ratio, mean vs. median divergence, volume-weighted return, and top leaders.
- **Are Altcoins Outperforming BTC?**: Compares BTC's move against median altcoin performance and highlights high-volume gainers vs. high-volume laggards.
- **Open 4H Market Heatmap & Find Outliers**: Switches/opens a `4H` multi-exchange Futures Heatmap tab and summarizes top breakout and drawdown outliers.

:::warning Analytical Research Only — AI & Trading Risk Disclaimer
Heatmap metrics and AI Copilot summaries are provided for market observation and technical research only. They do not constitute investment advice or trigger trades. Always review the [Trading Risk & AI Copilot Disclaimer](../legal/risk-and-ai-disclaimer.md).
:::
