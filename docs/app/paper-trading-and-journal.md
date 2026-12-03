---
sidebar_position: 6
title: Paper Trading, Prop Challenge & Journal
---

# Paper Trading Simulator, Prop-Firm Challenge & Trade Journal

Test strategies, practice risk management, and run Prop-Firm Challenge drills directly on PTView charts with **real-time multi-symbol market feeds** or **historical Bar Replay** — without risking real capital or connecting exchange trading API keys.

![PTView Paper Trading Dock, Right-Dock Order Panel and Chart Workspace](/img/screenshots/paper-trading-workspace.png)

:::info 100% Local Simulation — Zero Real Funds Inside Paper Trading
Every Paper Trading order, virtual balance, Stop Loss, Take Profit, and Prop-Firm Challenge ledger is simulated 100% locally on your computer with zero real capital at risk. Paper Trading never uses exchange API keys or sends orders to live exchanges *(optional local DPAPI BYOK exchange execution lives separately inside **Bot Console** and is OFF by default)*.
:::

---

## 1. Opening & Switching Paper Accounts

Click the **Paper Trading** icon on the lower Right Vertical Activity Rail (or switch to the **Paper Trading & Journal** tab inside the bottom dock) to open the desk, and press <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>T</kbd> (or click the **Order Panel** icon on the upper Right Rail) anytime to dock the dedicated **Paper Order Panel** beside your chart.

Use the account dropdown in the panel header to switch between isolated virtual ledgers:
- **Live Paper (`$10,000`)**: Tracks real-time prices across every symbol you trade, even when you switch to another chart tab.
- **Replay Backtest (`$10,000`)**: Activates automatically during **Bar Replay** sessions so historical practice never mixes with your live paper statistics.
- **Prop-Firm Challenge Accounts** *(Click **`🏆 Prop Challenge`** to create)*: Enforces funded-account discipline rules (**`8%` Profit Target**, **`5%` Max Daily Loss**, **`10%` Max Total Drawdown**, **`4` Minimum Trading Days**, and **`2%` Max Risk/Trade**).

---

## 2. Placing Orders Directly on the Chart

PTView gives you three fast ways to submit simulated **Market**, **Limit**, or **Stop Market** orders:

### Method A: 1-Click from Long / Short Position Tool (`R:R`)
1. Select **Long Position** or **Short Position** from the left Drawing Toolbar and place your Entry, Target (TP), and Stop (SL) on the chart.
2. With the Position box selected, click **`Paper Trade`** on the floating toolbar (or right-click the chart and choose **Execute Paper Order from Position Setup...**).
3. PTView automatically imports your Entry, Stop Loss, Take Profit, and Account Risk `%` sizing directly into the simulated order engine.

![Planning Entry, Stop Loss and Target with Long/Short Position Tool](/img/screenshots/drawing-tools.png)

### Method B: Right-Click Limit Order on Chart
1. Hover over any pullback level on the chart.
2. Right-click and choose **Paper Buy Limit @ \<Price\>** or **Paper Sell Limit @ \<Price\>**.
3. Your working Limit order appears immediately as an interactive horizontal line on the chart.

### Method C: Dedicated Right-Dock Paper Order Panel (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>T</kbd>)
Open the **Right-Dock Paper Order Panel** from the Right Vertical Activity Rail (or click **`Order Panel`** in the Paper Trading header) to keep an exchange-style order ticket docked cleanly beside your chart while you watch price action:
- **Side & Order Type**: `Buy` / `Sell` (`Long` / `Short` on Perpetuals) · `Market`, `Limit`, or `StopMarket`.
- **Spot vs. Perpetual Parity**: On **Spot** charts, PTView automatically enforces spot trading rules — hiding Leverage and Long/Short labels, preventing naked short selling, reserving open working-sell quantity, and applying `ReduceOnly` automatically on Spot sells. On **Perpetual / Futures** charts, full `IsolatedPerp` leverage (up to `50×`) and directional Long/Short brackets apply.
- **Auto Risk-% Sizing & 1-Click Quantity Units (`Asset | Quote | Cont`)**: Enter your Stop Loss and desired **Risk %** (e.g., `1%` of equity) and let PTView compute the exact size automatically. Use the **`[Asset | Quote | Cont]`** pill in the panel header (or **Settings → General**) to switch instantly between **Base Asset** (default, e.g., `0.025 BTC`), **Quote Value** (e.g., `1,625.00 USDT`), and **Contracts** (e.g., `2.5 cont` on futures; Spot stays cleanly in Base Asset). Hovering any **Qty** cell displays all three units side-by-side.
- **Protective Brackets & Multi-Target Scale-Out**: Attach a `Stop Loss`, final `Take Profit`, **Partial `TP1` (`50%` close + Auto-Move SL to Fee-Adjusted Breakeven)**, and dynamic **Trailing Stop** (`bps`).
- **Setup & Emotion Tags**: Tag setups (such as `VolumeProfile_POC`, `SMC_OB`, `Breakout`) and mindset (`Disciplined`, `FOMO`, `Revenge`) for quantitative review later.

---

## 3. Managing Orders & Brackets Visually on Chart

Once an order is working or a position is open, horizontal lines track every level on the chart axis:
- **Drag TP, SL, or Limit Lines Vertically**: Grab any bracket or pending limit line directly on the chart to move it with live projected dollar and percentage previews. Turn on **Magnet Mode** to snap cleanly to candle OHLC levels.
- **Drag Out Brackets from Entry**: Need protection quickly? Drag straight up or down from an active **Position Entry** line to spawn or reposition Stop Loss and Take Profit levels.
- **1-Click Inline Pill Buttons**: Click **`[BE]`** to move your Stop Loss to fee-adjusted breakeven, **`[50%]`** to take half profits immediately, or **`[×]`** to close or cancel right from the chart pill.

### Visual Trade History & Entry-to-Exit Connecting Lines
Completed trades appear right on the chart so you can review execution quality at a glance without jumping back and forth to tables:
- **Exact-Price Anchors & Dashed Win/Loss Lines**: Each closed trade connects its exact **Entry price** (directional green `▲` for Long, red `▼` for Short) to its exact **Exit price** (outlined ring) with a subtle dashed **green (profit)** or **red (loss)** line. Partial closes (`TP1`, `TP2`, final exit) fan out cleanly from a single entry arrow.
- **Interactive Hover Details**: Hover over any entry arrow, exit dot, or connecting line to spotlight that trade and inspect a compact card showing **Side**, **Net PnL (`$` and `R`)**, **Entry → Exit**, **Close Reason**, **Holding Duration**, and **Quantity** — without interfering with dragging your live SL/TP lines or drawings.
- **Highlight & Focus Directly From Every Table**: **Single-click** any row in **Positions**, **Orders**, or **Trade Journal** to highlight its horizontal order/bracket lines or connecting line on the chart without shifting your view. **Double-click** any row—or click its crosshair **Focus** icon—to automatically switch to that pair if needed, load earlier historical candles (up to 3 batches) when targeting older trades, auto-fit the chart cleanly around `Entry → Exit` (press <kbd>Alt</kbd> + <kbd>Z</kbd> anytime to undo the zoom), and flash a brief target spotlight ring at the exact fill price. During **Bar Replay**, focusing strictly respects the replay timestamp so future bars are never revealed.
- **Quick Display Modes**: Right-click anywhere on the chart and open **Trade History** (or visit **Settings → Chart**) to toggle **Show Trade Markers** or switch **Connecting Lines** between **Always (Subtle Dashed)**, **Hover / Selected Only** (for an ultra-clean chart), or **Off (Markers Only)**. When zooming far out, markers automatically simplify so the chart stays clutter-free.

---

## 4. Prop-Firm Challenge Simulator & Risk Guardrails

Click **`🏆 Prop Challenge`** to launch a simulated funding evaluation account:
- The live **Prop-Firm HUD Bar** tracks **Daily Loss vs. Limit**, **Max Drawdown vs. Limit**, **Profit Target Progress**, and **Active Trading Days**.
- Daily drawdown baselines roll forward cleanly at `00:00 UTC`.
- If either **Max Daily Loss (`5%`)** or **Max Total Drawdown (`10%`)** is breached, active positions liquidate automatically so you practice realistic prop-firm compliance rules before paying real evaluation fees.

---

## 5. Bar Replay Practice with Deterministic Time-Travel

Practice historical setups candle by candle by combining **Bar Replay** (<kbd>Alt</kbd> + <kbd>R</kbd>) with Paper Trading:

![Historical Bar Replay Execution Practice](/img/screenshots/bar-replay.png)

- Every candle you step forward evaluates pending Limit/Stop triggers, `MFE/MAE` excursion highs/lows, Trailing Stops, and TP/SL brackets using conservative `Stop Loss First` intrabar priority by default.
- **Stepping Backward Restores Time Safely**: If you press **`Step Back (-1)`** or rewind the Bar Replay timeline to an earlier bar, your Replay Paper balance, open positions, pending orders, and journal revert to their exact state at that bar timestamp.

---

## 6. Quantitative Trade Journal, 3-Mode Analytics & Settings

Explore the **six sub-tabs** inside the Paper Trading dock:
1. **Positions**: Live mark-to-market unrealized PnL, leverage *(hidden on Spot)*, liquidation price, current `R-Multiple`, and quick `[BE]` / `50%` / `Close` controls.
2. **Orders**: Manage working Limit and Stop Market entries with instant cancel buttons.
3. **Order History**: Browse up to 2,000 terminal orders (`Filled`, `Cancelled`, `Rejected`, `Expired`) with fill prices, fees, reject reasons, quick search filtering, Bar Replay rewind support, and double-click chart navigation.
4. **Trade Journal**: Review closed trades with **Realized Net PnL**, **Fees**, **`R-Multiple`**, **Trading Session** (`Asian`, `London`, `NY`), **MFE / MAE**, and **Capture Efficiency %** (how much of a trade's peak favorable move you captured).
5. **Analytics & Calendar (3 Switchable Modes)**:
   - **Overview**: Institutional KPI cards (Net Profit, Win Rate with Long/Short bar, Profit Factor, Expectancy in `$` & `R`, Max Drawdown) and interactive Equity Curve.
   - **Breakdowns**: Behavioral diagnostics (including **Round-Trip Winners Turned Losers** giveback detector) and filterable performance tables by **Session**, **Setup Tag**, and **Symbol**.
   - **Calendar**: Full **Monthly PnL Heatmap Calendar** with weekly rollups, Best/Worst Day highlights, `Today` jump button, and click-a-day drill-down straight into filtered Journal trades + one-click **`CSV`** export.
6. **Interactive Guide**: Built-in bilingual (EN / VI) handbook with **7 searchable topics**, smart action buttons that open or focus the relevant panel/tool directly, and an expand-reading toggle.

![Paper Trading Monthly PnL Heatmap Calendar and Analytics Dashboard](/img/screenshots/paper-trading-analytics.png)

### Paper Trading Settings & Notifications (`Settings → Paper Trading`)
Open **Settings (<kbd>Ctrl</kbd> + <kbd>P</kbd>) → Paper Trading** to configure default risk guardrails, separate **Maker / Taker fees** (`bps`), slippage, intrabar fill policy (`Stop Loss First` vs. `Take Profit First`), and **Toast, Sound & Telegram** alerts for simulated fills, TP/SL hits, and liquidations (synced two-way with **Settings → Notifications**).

:::tip Automated Strategy Backtesting & 24/7 Bot Console
Use the dedicated launchers on the top **Main Toolbar** (or **File / Tools** menu) whenever you want to automate beyond manual paper trading:
- **`Strategy Lab`** (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>B</kbd>): Opens the isolated research & backtesting window pre-loaded with your active chart's exchange, symbol, and timeframe (built-in strategies, custom C# SDK plugins via [Strategy Development](../sdk/strategy-development.md), 60fps visual playback, optimization, Monte Carlo, and portfolio testing).
- **`Bot Console`** (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>E</kbd>): Opens the independent 24/7 multi-bot execution window to monitor Paper, Signal Webhook, or opt-in BYOK exchange bots side-by-side without colliding with your charts. See [Strategy Lab & 24/7 Bot Console](./strategy-lab-and-bot-worker.md).
:::

---

## 7. AI Trade Coach (`/paper` & `@paper`)

Click **`🤖 AI Coach`** (or type `/paper` in **AI Copilot**) to have your AI assistant audit your virtual performance using real ledger telemetry:
- `/paper` or `/paper coach`: Audits Win Rate, Profit Factor, Expectancy, MFE/MAE capture efficiency, and Prop-Firm Challenge drawdown status.
- `/paper backtest`: Runs an automated EMA crossover + R-Multiple backtest on the active chart symbol and summarizes the quantitative report.
- Mention **`@paper`** in any prompt to attach your live balance, open positions, and recent journal statistics without copying numbers manually.

:::tip Full Paper Trading Suite Included Free
Create up to **10 simulated accounts** (including custom **Prop-Firm Challenges**), manage **unlimited** concurrent positions, working orders, Order History, and archived Trade Journal records, simulate up to **`50×`** leverage (`IsolatedPerp`) with **TP1 + Auto-BE**, customize Maker/Taker fees & slippage (`bps`), export full **MFE/MAE** analytics & **CSV** reports, run **50,000-candle** AI/MCP auto-backtests, and access all **11 `paper_*` MCP tools** — all included 100% free.
:::
