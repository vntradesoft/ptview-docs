---
sidebar_position: 7
title: Strategy Lab & 24/7 Bot Console
---

# Strategy Lab & 24/7 Bot Console

PTView separates **Strategy Research & Backtesting** from **24/7 Live Bot Execution** into two dedicated, independent multi-monitor windows so your charts, positions, orders, equity curves, and logs never collide:

- **Strategy Lab (`QUANT LAB`)**: Historical backtesting with realistic execution, 60fps Visual Playback, right-docked Data Window, dual-line Balance/Equity + Buy & Hold curves, Grid + Walk-Forward Optimization, Seeded Monte Carlo, Multi-Symbol Portfolio, C# Plugin Manager, Built-in Guide, and AI Strategy Copilot.
- **Bot Console (`LIVE EXECUTION`)**: Multi-bot 24/7 fleet operations (`Paper`, `Signal Webhook`, `Exchange Testnet`, `Exchange Mainnet`) with isolated `Allocation USD` capital, per-bot live charts & reconstructed strategy indicators, real-time Balance/Equity curves, `[Selected Bot | All Bots]` ledger filtering, manual position close, Reality Drift Gate, Symbol Collision Guard, redacted Audit Logs, Worker Health, and an always-reachable **PANIC STOP ALL** kill-switch.

:::info Non-Custodial, Full-Featured & Safe by Default
- **Full Quant & Multi-Bot Suite Included Free**: Every installation includes single-symbol & **Multi-Symbol Portfolio Backtest** (**up to 50,000 bars**), 60fps **Visual Playback**, **Grid Optimizer & Walk-Forward Analysis**, **Seeded Monte Carlo**, external **C# `PTView.SDK` strategy plugins**, and **Multi-Bot 24/7 execution** (Paper, Signal Webhook & optional BYOK Exchange API subject to regional policy).
- **Outbound Signal Webhooks** and **Optional Local BYOK Exchange API Execution** (`Testnet/Demo` or `Mainnet`) are **strictly turned OFF by default** and require explicit user opt-in under **Options → Strategy & Execution** plus regional availability for your selected exchange and market type.
:::

![Strategy Lab Overview: Native 60fps Chart, Drawing Toolbar, Equity Curve, Backtest Trading Dock and AI Copilot](/img/screenshots/strategy-lab-overview.png)

---

## 1. Opening Strategy Lab & Bot Console Independently

Launch either window independently—even side-by-side on separate monitors:

1. **Strategy Lab**: Click **Strategy Lab** on the top **Main Toolbar** (right side), or open **File / Tools → Strategy Lab & Quant Suite...** (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>B</kbd>).
2. **Bot Console**: Click **Bot Console** on the top **Main Toolbar** (which also displays a live green badge when bots are running), click the active **Bots Running** pill on the bottom **Status Bar**, open **File / Tools → Bot Console (24/7 Live Execution)...** (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>E</kbd>), or click **Deploy to Bot...** / **Bot Console (N)** directly inside Strategy Lab.
3. **Worker Terminal Console (CLI)**: Open **File / Tools → Worker Terminal Console (CLI)...** to manage 24/7 bots directly from a lightweight terminal prompt or remote `ctl` CLI—see [Worker Terminal Console & CLI](/app/worker-terminal-console).
4. **Windows System Tray**: When **24/7 Tray** is enabled and bots are running, closing the main window (`[X]`) minimizes PTView to the Windows System Tray. Double-click the tray icon to open **Bot Console**, or right-click to run **PANIC STOP ALL** or **Stop Worker & Exit PTView** (you can also use **File → Exit** anytime to shut down completely).

```mermaid
flowchart LR
    subgraph LAB ["Strategy Lab (Ctrl+Shift+B)"]
        A["1. Date-Range Backtest"] --> B["2. 60fps Visual Playback"]
        B --> C["3. Optimize & Monte Carlo"]
        C --> D["4. Multi-Symbol Portfolio"]
    end
    D -->|"Deploy to Bot..."| E["5. Bot Console (Ctrl+Shift+E)<br/>Multi-Bot Live Chart, Equity & 24/7 Execution"]
```

---

## Part I — Strategy Lab (`QUANT LAB`)

## 2. Date-Range Backtesting, Dual-Line Equity & Dynamic Parameters

Strategy Lab gives you a compact single-row command bar on top and an auto-generated **Dynamic Parameter Inspector** on the left:

1. **Pick Exchange, Market Type & Verified Symbol**: Select any supported exchange and market type (`PERP`, `SPOT`, `INVERSE`, `FUTURES`), then click the **Symbol Picker** button to search verified tickers—PTView automatically formats native exchange symbols (such as `BTCUSDT` on Binance or `BTC-USDT-SWAP` on OKX).
2. **Choose Date Range or Bar Count**: Select `7D`, `1M`, `3M`, `6M`, `1Y`, `YTD`, `Custom` (`From → To` calendar pickers), or fixed `Bars`. Strategy Lab downloads paginated history automatically and prepends **200 warmup bars** before your start date so EMA, RSI, and ATR indicators stabilize on bar 1.
3. **Keep Execution Realism Enabled**: Keep both **Bar Magnifier (4-Tick)** and **Next-Bar Open Fill** toggled ON to model intrabar Stop Loss / Take Profit sequencing accurately and eliminate close-price lookahead bias.
4. **Tune Parameters & Share Presets**: Every parameter card displays its Raw Key, description, data type badge (`INT`, `DBL`, `BOOL`, `TF`, `ENUM`), `OPT` badge (for Grid Search), `Min / Step / Def / Max` scale, and an individual **Reset** button. Use the **Presets** buttons to save, load, export (`.json`), or import parameter presets.
5. **Dual-Line Balance / Equity + Buy & Hold Curve**: Below the chart, compare mark-to-market **Equity** against realized **Balance** and an optional **Buy & Hold** benchmark (with Money Y-axis, DateTime X-axis, and Initial Capital baseline). Hover anywhere along the curve to inspect exact timestamp, Balance, Equity, PnL, and Drawdown via the interactive crosshair.
6. **Run, Stop Gracefully, or Clean All**:
   - Click **Backtest** (or toggle **Auto-Run** to recalculate automatically while adjusting sliders).
   - Click the red **Stop** button at any moment during long downloads or simulations—Strategy Lab preserves every bar, trade, and equity point recorded up to that moment and cleanly closes open simulation positions.
   - Click the **Broom (Clean All)** button to wipe candles, overlays, Equity Curve, trade tables, KPIs, Optimizer, and Monte Carlo in one click while keeping your edited parameters and all running bots in **Bot Console** completely untouched.

In the **5-Tab Backtest Bottom Dock**, inspect **Positions**, **Open Orders**, **Order History**, **Simulated Trades & MFE/MAE**, and **Strategy Logs** alongside a live Equity / Balance / Unrealized PnL summary strip and a 1-click **`[Asset | Quote | Cont]`** quantity unit switcher—100% isolated from your live 24/7 bots:
- **Consistent Quantity Units Everywhere**: Switch between **Base Asset** (default, e.g., `0.025 BTC`), **Quote Value** (`1,625.00 USDT`), and **Contracts** (`2.5 cont`) once and see every backtest table, chart entry/order label, Position `R:R` drawing badge, backtest log, live bot log, and Telegram alert stay in sync. Hover any **Qty** cell to see the full multi-unit breakdown.
- **High-Capacity Strategy Log Viewer**: Smoothly browse tens of thousands of log rows with instant level/category filters, substring & Regex search (<kbd>Ctrl</kbd> + <kbd>F</kbd>, <kbd>F3</kbd> / <kbd>Shift</kbd> + <kbd>F3</kbd>) with **Highlight** or **Filter-Only** modes, Word-Wrap (<kbd>Alt</kbd> + <kbd>Z</kbd>), multi-line text selection & copy (<kbd>Ctrl</kbd> + <kbd>C</kbd>), Overview Minimap, expandable Details/StackTrace drawer, and **clickable `#BarIndex` Jump-to-Bar** to scroll the chart directly to the exact candle.
- **Unified Strategy Workspace & External Editor**: Every session can save its manifest (`session.json`) and clean `.jsonl` + aligned `.log` files into your **Strategy Workspace** folder (`%LocalAppData%\PTView\strategies\`, customizable under **Settings → Strategy & Execution**). Click **Open in Editor** (defaults to Windows **Notepad**, or pick **VS Code**, **Notepad++**, **Cursor**, **Rider**, or any custom `.exe` in Settings) or **Open Folder** to inspect full logs outside PTView.

---

## 3. 60fps Visual Backtest Playback Mode

Watch your strategy trade candle-by-candle to audit exact entry timing, stop placement, and trade management:

![Strategy Lab 60fps Visual Backtest Playback with Playback Bar, Live Entry/SL/TP Lines and Open Position](/img/screenshots/strategy-lab-visual-playback.png)

1. **Two Ways to Start**: Toggle **Visual Mode** ON before clicking **Backtest**, or run a fast backtest first and click the **Replay** button afterward to replay the completed run.
2. **Playback Controls**: Use the compact Playback Bar directly above the chart to **Play / Pause**, step **+1 / -1 bar**, switch across 7 speeds (**`0.5x` to `50x`**), or scrub freely along the timeline slider.
3. **Jump Between Trades & Auto-Pause**: Click **Previous Trade** / **Next Trade** to skip quiet ranges, or enable the **Bell (Auto-Pause on Trade)** toggle so playback automatically pauses on every entry and exit.
4. **Synchronized Live View**: Candles, indicators, active **Entry / SL / TP** horizontal lines, entry markers that turn into Win/Loss dashed **Entry → Exit connecting lines** the moment each trade closes, progressive Balance/Equity Curve, Open Positions, Working Orders, and Closed Trades all update together at 60fps.

---

## 4. Isolated Drawing Toolbar, Data Window & 1-Click Bot Handoff

Strategy Lab's native candlestick chart includes full technical analysis tools while remaining completely isolated from both your main workstation and your live bots:

- **Isolated Drawing Toolbar**: Click the **Pencil** toggle on the toolbar to show or hide the left drawing rail (**Trendlines**, **Fibonacci Retracements/Extensions**, **Rectangles/Shapes**, **Long/Short Position**, **Volume Profile**, **Measurement**, **Text**, **Magnet**, **Lock**, **Hide**, and **Clear**). Strategy Lab drawings live in an isolated in-memory workspace and never overwrite or delete drawings on your main charts.
- **Right-Docked Data Window (<kbd>Ctrl</kbd> + <kbd>D</kbd>)**: Press <kbd>Ctrl</kbd> + <kbd>D</kbd> (or right-click the chart) to open the right-docked Data Window displaying **Candle OHLCV** first, followed by **Overlay** indicators and **Sub-Pane** indicators in their exact visual display order.
- **Full Right-Click Context Menu & Trade History Connectors**: Right-click anywhere on the Strategy Lab chart to toggle **Volume**, **Visible Range Volume Profile (VRVP)**, **Session Volume Profile**, **Current Price Line**, **Trade History** (toggle markers or switch Entry→Exit connecting lines between **Always**, **Hover / Selected**, and **Off**), **Data Window**, switch timeframes, reload data, or start **Visual Replay**. Hover any trade connector on the chart for an instant PnL / R-Multiple / close-reason summary card. **Single-click** any row across **Positions**, **Open Orders**, **Order History**, or **Simulated Trades** to highlight it on the chart, or **double-click** / click the crosshair **Focus** button to jump straight to the **Chart** tab, auto-fit `Entry → Exit` (or seek **Visual Playback** to that exact bar), and flash a target spotlight ring at the fill price (<kbd>Alt</kbd> + <kbd>Z</kbd> undoes zoom).
- **1-Click `Deploy to Bot...` Handoff**: Ready to forward-test or run live? Click **Deploy to Bot...** on the toolbar (or **Bot Console (N)** on the window title bar) to transfer your exact strategy, exchange, symbol, timeframe, and parameter values directly into the dedicated **Bot Console** window.

---

## 5. Institutional Metrics, Optimizer, Monte Carlo & Portfolio

### Institutional Backtest Metrics (Tab 2)
Inspect over 20 quantitative risk-adjusted metrics for your baseline backtest:
- **Risk-Adjusted Returns**: Annualized `Sharpe Ratio`, `Sortino Ratio`, `Calmar Ratio`, `Recovery Factor`, and `Ulcer Index`.
- **Statistical Edge & Sizing**: Van Tharp `SQN`, `Expectancy (R)`, `Recommended Half-Kelly %`, and `Exposure %`.
- **Tail Risk & Excursion**: Daily `VaR 95%`, `CVaR 95%`, `Risk of Ruin %`, and `Average MFE / MAE`.
- **Baseline Caching for Live Drift**: Every completed backtest automatically caches its baseline metrics keyed by `StrategySnapshotHash` so **Bot Console** can evaluate **Live Reality Drift** against your running bots automatically (use the handoff card in Tab 2 to jump straight to **Bot Console**).

### Parallel Grid Optimizer, Walk-Forward & Seeded Monte Carlo (Tab 3)

![Strategy Lab Parallel Grid Search, Walk-Forward Analysis and Seeded Monte Carlo Fan Chart](/img/screenshots/strategy-lab-optimize.png)

1. Pick an objective (`SharpeRatio`, `CalmarRatio`, `SystemQualityNumber`, `ProfitFactor`, or `NetProfitUsd`) and click **Run Grid + Walk-Forward** to sweep all `OPT` parameters in parallel.
2. Check **Walk-Forward Efficiency (`WFE %`)**—values above `50%` indicate consistent Out-of-Sample robustness. Click the **Check** button on any candidate row to apply its parameters immediately.
3. Click **Run Seeded Monte Carlo** to reshuffle trades across hundreds of seeded paths and review **`P5 / P50 / P95`** equity bands alongside your **Prop-Firm Challenge Pass Probability %**.

### Multi-Symbol Portfolio Runner (Tab 4)
Verify that your strategy generalizes across the market instead of fitting a single pair:
- Use the **Multi-Symbol Chip Picker** to search verified exchange pairs and add up to **20 symbols** as interactive chips, or load **Top Majors** / your **Watchlist** in 1 click.
- Click **Run Portfolio Backtest** to review combined portfolio Sharpe, drawdown, and per-symbol profit attribution.

---

## 6. Built-In Study Strategies, C# Source Viewer & External Plugin Manager (SDK v3)

All 5 built-in strategies ship with a transparent **`STUDY / REFERENCE`** notice because they are educational SDK examples designed for learning and backtesting rather than turnkey live-capital bots:

- **Inspect Exact C# Source Code Inside PTView**: Select any built-in strategy on the left panel (or any Strategy / Indicator in **Tab 5 — Plugins → Component Catalog**) and click **View Code** to read its exact syntax-highlighted C# source code, copy snippets, or save the `.cs` file.
- **1-Click `Clone & Edit in IDE`**: Click **Clone & Edit in IDE** to fork any built-in strategy into a standalone `.NET 10` project under `Documents\PTView\StrategyProjects\` (with local `PTView.SDK.dll`, `plugin.json`, `.vscode/tasks.json`, and automatic post-build deployment into `%LocalAppData%\PTView\Plugins`) and open it straight in **VS Code**, **Cursor**, **Windsurf**, **JetBrains Rider**, or **Visual Studio**.
- **Build & Auto Hot-Reload**: Press <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>B</kbd> (or run `dotnet build`) in your IDE—or click **Build & Reload** right inside Strategy Lab—and PTView automatically hot-reloads your updated strategy without restarting.
- **Live Safety Guardrail in Bot Console**: Built-in `STUDY / REFERENCE` strategies run freely in Strategy Lab and Paper/Testnet bots, while deploying them to **Exchange Mainnet** or **Signal Webhook** requires an explicit risk-acknowledgment checkbox in the Bot Console deploy drawer.

![Strategy Lab External Strategy Plugin Manager and Exported JSON Parameter Schema Inspector](/img/screenshots/strategy-lab-plugins.png)

1. Open **Tab 5 — Plugins** (or click the **Install .DLL** button right beside the Strategy dropdown on the left panel).
2. Click **Install .DLL** or **Install Folder** (`plugin.json` + `.dll`). PTView copies your package into `%LocalAppData%\PTView\Plugins` so it persists and auto-loads automatically on every future launch.
3. Use the per-row controls to **Open in IDE**, **Build & Reload**, **Enable / Disable**, **Hot-Reload**, **Open Plugins Folder** in Explorer, or **Uninstall** cleanly.
4. Click **Export SDK v3 Template** (Cube icon) to scaffold a new starter C# `StrategyBase` project with auto-deploy and open it directly in your IDE.
5. Inspect every registered Strategy, Indicator, Webhook Formatter, and reusable **`SDK MODULE`** (Position Sizing, Risk Bracket, and Regime Filter components) in the Component Catalog Inspector below—complete with exported **JSON Parameter Schemas**, **View Code / Clone to IDE** actions, and a 1-click **Copy C#** usage snippet for SDK modules.

:::tip Build Your Own Strategy Plugin
See the complete step-by-step developer walkthrough in [Trading Strategy SDK v3 Development](/sdk/strategy-development).
:::

---

## 7. Built-In Interactive Guide (Tab 6) & AI Strategy Copilot

### Built-In Interactive Guide & Smart Action Linkers (Tab 6)
Need a quick refresher while researching? Open **Tab 6 — Guide** right inside Strategy Lab:

![Strategy Lab Built-In Bilingual Interactive Guide with Live Search and 1-Click Smart Action Linkers](/img/screenshots/strategy-lab-guide.png)

- **Bilingual Live Switching (`EN ↔ VI`)**: Automatically follows your selected PTView language in real time with zero restart.
- **Instant Topic Search**: Filter across all 8 workflow topics, numbered step-by-step cards, and practical tips.
- **1-Click Smart Action Linkers**: Every topic includes direct action buttons that jump straight to the right tab, start a backtest or Visual Playback, deploy to **Bot Console**, open **AI Copilot**, install a `.DLL` plugin, export an SDK v3 template, or open the matching online documentation page in your active language.

### Integrated AI Strategy Copilot Sidebar
Click the **AI** button on Strategy Lab's top toolbar to toggle the full **AI Copilot** sidebar right beside your research workspace—ask AI to critique your backtest metrics, spot drawdown weaknesses, suggest parameter ranges to sweep, or compare strategy variations without leaving Strategy Lab.

---

## Part II — Dedicated Bot Console (`LIVE EXECUTION`)

## 8. Multi-Bot 24/7 Operations, Live Charts, Webhooks & BYOK DPAPI

Click **Deploy to Bot...** inside Strategy Lab—or open **Bot Console** directly via **File → Bot Console** (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>E</kbd>) or the **Main Toolbar** launcher (with live green active-bot pill)—to run and monitor multiple bots in parallel on their own clean workspace (use the **Strategy Lab** button in the Bot Console title bar anytime to jump back):

![PTView 24/7 Multi-Bot Console with Live Chart, Equity Curve and 7-Tab Dock](/img/screenshots/bot-console-overview.png)

1. **Multi-Bot Fleet, Isolated Capital (`Allocation USD`) & Round-Trip to Strategy Lab**:
   - The left **Bot Fleet** column tracks every bot (`Running`, `Paused`, `Faulted`, `Halted`) with fleet filter pills (`All`, `Running`, `Paused`, `Faulted`), channel badges (`PAPER`, `WEBHOOK`, `TESTNET`, `MAINNET`), individual PnL, and quick **Pause / Resume / Stop / Open in Strategy Lab** actions.
   - Each bot runs on its own isolated ledger initialized to its exact **Allocation USD** and leverage—runtime errors in one bot stay isolated and never interrupt other running bots.
   - Click **Open in Strategy Lab** on any bot card to load its exact strategy, symbol, timeframe, and parameter snapshot straight back into Strategy Lab for further backtesting.
2. **Per-Bot Live Chart, Reconstructed Indicators & Data Window (<kbd>Ctrl</kbd> + <kbd>D</kbd>)**:
   - Selecting any bot in the left list switches the live chart immediately to that bot's exact exchange, symbol, and timeframe, automatically reconstructs all strategy indicators (`.PlotOnChart(...)`), and plots read-only **Entry / SL / TP** lines alongside dashed Win/Loss **Entry → Exit connecting lines** with hover info cards. **Single-click** any row in **Live Positions**, **Live Orders**, or **Bot Trades** to highlight it on the chart, or **double-click** / click the crosshair **Focus** button to focus the chart directly on that item (even from `[All Bots]` scope—Bot Console switches to that bot's live chart automatically before framing the target). Right-click → **Trade History** adjusts connector display (`Always` / `Hover / Selected` / `Off`).
   - Press <kbd>Ctrl</kbd> + <kbd>D</kbd> (or toggle the Data Window icon — collapsed by default for extra chart width) to inspect real-time OHLCV and indicator values right beside the live chart, and use the aligned chart header toolbar to switch **Candlestick / Bar / Line** modes or capture a **Screenshot** directly.
3. **Real-Time Dual-Line Balance & Equity Curve + Reality Drift Gate**:
   - Directly below the chart, the **Dual-Line Balance & Equity Curve** updates in real time (mark-to-market with interactive hover crosshair) for either the selected bot or the aggregated fleet, persisted inside the 24/7 worker so history survives UI close and re-open.
   - The **Reality Drift Gate** strip compares the selected bot's live Win Rate, Drawdown, and Slippage against your cached Strategy Lab backtest baseline matched by `StrategySnapshotHash`.
4. **7 Real Bot Dock Tabs with `[Selected Bot | All Bots]` Scope Switch**:
   - Switch between **Selected Bot** (focused single-bot inspection) and **All Bots** (fleet-wide view with a `Bot` column) across:
     - **Live Positions** (live mark-to-market uPnL + per-row **Close** button to flatten any individual position manually),
     - **Live Orders**,
     - **Bot Trades**,
     - **Bot Logs**: High-capacity log viewer with live **Debug** / **Event Trace** hot toggles, **Telegram Bot** hot-switch, **Load Older** disk history, search/regex/highlight, Word-Wrap (<kbd>Alt</kbd> + <kbd>Z</kbd>), multi-line copy (<kbd>Ctrl</kbd> + <kbd>C</kbd>), Smart Follow-Tail, **Open in Editor**, and **Open Session Folder**,
     - **Redacted Audit Logs** (all secrets masked to `***`),
     - **Worker Health** (dispatch latency, accepted/rejected orders, duplicate signal blocks, feed lag, consecutive errors), and
     - **Bot Info**: Live overview, **Capital & Leverage** editor (editable when flat), **Bot Risk Guardrails** hot-editor (editable anytime), **Logging & Telegram** controls, and live **Input Parameters** hot-update without restarting.
5. **Optional Per-Bot Risk Guardrails (Auto-Pause Circuit Breaker)**:
   - Open **Bot Risk Guardrails (Optional)** inside the **Deploy Bot** drawer—or edit live anytime inside the **Bot Info** tab—to set independent safety limits per bot: **Max Order Notional (USD)**, **Max Daily Loss (USD)**, **Max Drawdown (%)**, and an optional **Flatten open positions on risk trip** toggle (off by default).
   - Leave any field blank to keep it disabled so your strategy code retains full control. Guardrails **never block** closing, reduce-only, or SL/TP orders; if Daily Loss or Max Drawdown is reached, the bot automatically pauses with a **`RISK PAUSE`** badge on its Fleet card (clicking **Resume** re-arms the peak/daily baseline to current equity).
6. **Per-Bot Telegram Routing & 4 Execution Channels**:
   - In the **Deploy Bot** drawer (under **Logging & Telegram Routing**) or directly on the **Bot Logs** toolbar, enable Telegram notifications for an individual bot and choose either your default Strategy Telegram bot or a specific configured Telegram bot alias. Bots continue sending Telegram alerts 24/7 even when the desktop window is closed.
   - Choose **`Paper`** (zero-risk forward testing), **`SignalWebhook`** (HMAC-SHA256 / OKX / Bybit / 3Commas / Custom JSON formatters), **`ExchangeTestnet`** (Demo), or **`ExchangeMainnet`** (local Windows encrypted key vault with automatic **Zero-Withdraw** & **Zero-Internal-Transfer** verification).
   - **Symbol Collision Guard**: Automatically prevents starting two active Testnet/Mainnet bots on the same API key and trading pair so they cannot send conflicting orders or cancel each other's positions on-exchange.
7. **24/7 System Tray Worker, Terminal Console, Built-In Quick Guide (<kbd>F1</kbd>) & Fixed `PANIC STOP ALL`**:
   - Toggle **24/7 Tray** on the Bot Console toolbar to keep bots running in the Windows System Tray when you click **`[X]`** on PTView. To shut down completely, use **File → Exit** or right-click the System Tray icon and choose **Stop Worker & Exit PTView**.
   - Prefer a lightweight command line? Launch **File / Tools → Worker Terminal Console (CLI)...** (see [Worker Terminal Console & CLI](/app/worker-terminal-console)).
   - Click the **`?`** button (or press <kbd>F1</kbd>) on the Bot Console toolbar anytime to open the compact bilingual **Bot Console Quick Guide** with 1-click actions and online documentation links.
   - Click the red **PANIC STOP ALL** button—or right-click the System Tray icon—at any moment to halt every active bot immediately.

---

## 9. Strategy Workspace, High-Capacity Log Viewer, External IDE & 24/7 Multi-Bot Telegram

Every strategy session in both **Strategy Lab** and **Bot Console** shares a unified folder workspace, a fast virtualized log viewer, external editor integration, and flexible multi-bot Telegram alerts:

### 9.1 Unified Strategy Workspace (`%LocalAppData%\PTView\strategies\`)
PTView organizes every backtest and 24/7 bot run inside its own clean folder (you can change the root folder anytime in **Settings → Strategy & Execution → Strategy Workspace, Logging & External IDE Viewer**):

```text
strategies/
└── <strategy-id>/
    ├── backtest/
    │   └── <timestamp>_<symbol>_<tf>_<id>/
    │       ├── session.json        # Session metadata & saved parameters (secrets masked)
    │       ├── trades.json         # Closed trade records (inspectable by AI/MCP)
    │       ├── orders.json         # Order lifecycle history (inspectable by AI/MCP)
    │       ├── positions.json      # Remaining open positions & working orders
    │       ├── equity.json         # Downsampled bar-by-bar equity curve
    │       ├── logs.jsonl          # Structured log archive
    │       └── logs.log            # Clean column-aligned text file for Notepad / IDEs
    └── <paper | testnet | live | webhook>/
        └── <bot-id>/
            ├── session.json
            ├── logs-YYYYMMDD.jsonl # Daily structured bot logs
            └── logs-YYYYMMDD.log   # Daily aligned text logs
```

- **Privacy & Storage Guardrails**: Sensitive keys, Bearer tokens, and credentials are masked to `***` before writing to disk. Configure daily file size caps (MB), max saved backtest sessions per strategy, and automatic log retention (`7`–`90` days) in **Settings → Strategy & Execution**, or inspect total disk usage under **Settings → Advanced → Diagnostics**.

### 9.2 High-Capacity Log Viewer & Keyboard Shortcuts
Both Strategy Lab (**Strategy Logs**) and Bot Console (**Bot Logs**) smoothly browse tens of thousands of entries:
- **Search & Filter**: Filter by severity (`Debug`, `Info`, `Warning`, `Error`) and category (`Strategy`, `Signal`, `Order`, `Position`, `Account`, `Trade`, `Connection`, `Funding`, `Telegram`, `System`, `Exception`). Press <kbd>Ctrl</kbd> + <kbd>F</kbd> to search with plain text, case matching, or **Regex**, jump between matches with <kbd>F3</kbd> / <kbd>Shift</kbd> + <kbd>F3</kbd>, and switch between **Highlight** (keep full context) and **Filter-Only** (show matching lines only).
- **Copy, Word-Wrap & Minimap**: Drag across multiple lines and press <kbd>Ctrl</kbd> + <kbd>C</kbd> to copy exact text, press <kbd>Ctrl</kbd> + <kbd>A</kbd> to select all, toggle Word-Wrap with <kbd>Alt</kbd> + <kbd>Z</kbd>, scan warnings/errors on the right-side **Overview Minimap**, and expand any selected row's **Details / StackTrace** drawer.
- **Strategy Lab Jump-to-Bar**: Click any `#BarIndex` badge at the start of a backtest log line to scroll the Strategy Lab chart (and Visual Playback) straight to that exact candle.
- **Bot Console Hot Controls**: Toggle **Debug** or **Event Trace** live without restarting the bot, click **Load Older** to pull historical logs from disk, or export filtered views to `.log`, `.jsonl`, or `.csv`.

### 9.3 Separate External Log Viewer & Preferred C# Code IDE
PTView keeps your **`.log` viewer** and your **C# plugin development IDE** cleanly separated under **Settings → Strategy & Execution**:
- **External Log Viewer (`.log` files)**: Defaults to Windows **Notepad** (or pick **System Default**, **Notepad++**, **VS Code**, **Cursor**, **Windsurf**, **JetBrains Rider**, **Sublime Text**, or any custom `.exe` with `{file}`, `{line}`, `{dir}` placeholders) when clicking **Open in Editor** on log toolbars.
- **Preferred C# Code IDE (Strategies & Indicators)**: Defaults to **Auto** (automatically picking the best installed code IDE among **VS Code**, **Cursor**, **Windsurf**, **JetBrains Rider**, **Visual Studio**, **Notepad++**, or **Sublime Text**), or pin your exact favorite IDE (`Custom` with optional `{dir}`, `{csproj}`, `{file}` arguments) or `Explorer` — with a **Test IDE** button right inside Settings.

### 9.4 4-Tier 24/7 Multi-Bot Telegram Routing
Assign different Telegram bots for general alerts, strategies, individual live bots, or specific strategy C# signals:

```mermaid
flowchart LR
    T1["1. Strategy Code<br/>Explicit telegramBotAlias"] -->|"Not specified"| T2["2. Bot Console<br/>Per-Bot Telegram Override"]
    T2 -->|"Use Default"| T3["3. Settings<br/>Dedicated Strategy Default Bot"]
    T3 -->|"Not set"| T4["4. Settings<br/>Global Default Telegram Bot"]
```

:::warning Strict Alias Safety & 24/7 Delivery
- **No Accidental Cross-Routing**: If your strategy code or a pinned live bot explicitly requests a Telegram bot alias (e.g., `"VipSignalsBot"`) that does not exist or is disabled, PTView logs a `Warning` and **never** silently sends that message to another Telegram bot or group.
- **24/7 Background Delivery**: Live bot Telegram alerts continue firing automatically even when you close the main PTView window while **24/7 Tray** is running, protected by built-in per-bot anti-spam rate limiting.
- **Backtest Dry-Run**: During backtests, Telegram calls never send real messages—they appear as `[Backtest Dry-Run]` previews inside **Strategy Logs**.
:::
