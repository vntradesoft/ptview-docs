---
sidebar_position: 6
title: MCP Server & 140-Tool Reference
---

# External MCP Server & 140-Tool Reference

PTView exposes its market data, **Volume Profile (`POC`, `VAH/VAL`, `HVN/LVN`)**, indicators, chart navigation & **Bar Replay backtesting**, drawing automation (**including Long/Short Position `R:R` & FRVP**), **Paper Trading Simulator & Order History**, **Strategy Lab Backtest History & 24/7 Bot Runtime** (including single/portfolio backtests, trade & order artifacts, live exchange reconciliation, optimization, Monte Carlo, and redacted bot runtime logs), **Read-Only Live/Testnet Exchange Portfolio & History** (via BYOK Vault), price & indicator alerts, **Crypto Screener**, **Crypto Market Heatmap**, multi-tab workspace management, and notification capabilities to external AI agents (such as **VS Code Copilot**, **Cursor**, **Claude Desktop**, and **Antigravity**) over the **Model Context Protocol (MCP)**.

:::warning Safety Guardrails, Read-Only Exchange Opt-In & Human Approval
Read-only market analytics, backtests, and Paper simulations run locally with zero real-fund exposure. Direct **Exchange Portfolio (`exchange_*`)** tools are strictly **100% Read-Only** (never place or cancel orders), accept both Read-Only and Trade-Only Vault keys, and are controlled by two independent toggles in **Settings → BYOK Exchange Vault** or **AI Settings → MCP**: **Testnet/Demo Read** (ON by default) and **Mainnet/Live Read** (**OFF by default**). Any non-Paper bot execution action via `execution_manage_bot` (`SignalWebhook`, `ExchangeTestnet`, `ExchangeMainnet`) remains **OFF by default**, governed by regional rules, and requires explicit **Human Approval**. Always verify AI insights independently and review the [Trading Risk & AI Copilot Disclaimer](../legal/risk-and-ai-disclaimer.md).
:::

---

## 1. Connection Modes

PTView provides two ways to connect external MCP clients:

| Transport | Entry Point | Tool Count | Authentication | Best For |
|---|---|---|---|---|
| **Embedded HTTP MCP Server** | `http://127.0.0.1:47821/mcp` | **139 active tools** *(140 suite total)* | Bearer Token (`Authorization: Bearer <token>`) | VS Code Copilot, Cursor, Antigravity, HTTP JSON-RPC clients |
| **Out-of-Process Stdio Server** | `PTView.Mcp.exe` | **136 tools** | Local desktop bridge to running `PTView.Desktop` | Claude Desktop & stdio-only MCP hosts |

:::note Embedded HTTP vs. Stdio Modes
- **Full Read/Write MCP Access Included Free**: External MCP clients enjoy unrestricted access to the full **140-tool MCP suite** (`139` HTTP / `136` Stdio across 15 domains) — subject only to your local safety toggles and mandatory Human Approval for non-Paper bot execution.
- Both connection modes share the core charting, overlay (`VRVP`/`SVP`), Volume Profile analytics, indicator, drawing (`draws_position`, `draws_volume_profile`), market data, price & indicator alert, multi-tab workspace, Screener, Heatmap, and notification capabilities, with `workspace_get_session_snapshot`, `accounts_list`, `accounts_get_active`, and `accounts_switch_active` routed directly through the embedded HTTP server and in-app Copilot, and `indicators_list_session` exposed via `PTView.Mcp.exe` (superseded in-process by `indicators_get_chart`).
:::

---

## 2. Setting Up the Embedded HTTP MCP Server

![Embedded HTTP MCP Server Settings in AI Settings](/img/screenshots/mcp-settings.png)

1. Open **AI Settings** in PTView and switch to the **`MCP (AI agent)`** tab.
2. Check **Enable HTTP MCP Server** (`Enabled`).
3. Verify or customize the listening **Port** (valid range: `1024–65535`, default: `47821`) and **Bearer Auth Token** (auto-generated 32-character hex GUID by default).
4. Click **Save** — `McpHttpServerService` starts immediately on `http://127.0.0.1:<port>/mcp/`.
5. Copy the generated JSON snippet from the dialog into your MCP client configuration (e.g., `.vscode/mcp.json` or Cursor MCP config):

```json
{
  "servers": {
    "ptview": {
      "type": "http",
      "url": "http://127.0.0.1:47821/mcp",
      "headers": {
        "Authorization": "Bearer <your-auth-token>"
      }
    }
  }
}
```

### HTTP Endpoints & JSON-RPC Methods
All requests must include `Authorization: Bearer <your-auth-token>`:
- **`GET /mcp/`**: Returns server health (`status`, `server`, `version`, `port`, `toolsCount`).
- **`POST /mcp/`**: JSON-RPC `2.0` (`protocolVersion: "2024-11-05"`) supporting `initialize`, `notifications/initialized`, `ping`, `tools/list`, and `tools/call`.

---

## 3. Setting Up the Stdio MCP Server (`PTView.Mcp`)

For stdio-based MCP clients (such as Claude Desktop), point the client to `PTView.Mcp.exe` while `PTView.Desktop` is running:

```json
{
  "mcpServers": {
    "ptview": {
      "command": "C:\\Path\\To\\PTView.Mcp.exe",
      "args": []
    }
  }
}
```

:::info Keep Desktop Workstation Running
`PTView.Mcp.exe` communicates with the live workstation UI over a local Named Pipe (`GuiBridgeClient`). Always keep `PTView.Desktop` running before invoking tools.
:::

---

## 4. Naming Convention (`<domain>_<action>`)

Every tool follows a consistent underscore-namespaced `snake_case` schema (`<domain>_<action>`, matching `^[a-zA-Z0-9_-]{1,64}$`) across 15 domains so it works without warnings in VS Code, Cursor, Claude Desktop, OpenAI, and Gemini:
- `draws_*` (29) — Chart annotations, lines, zones, Fibonacci tools, **Long/Short Position (`R:R`)**, **Fixed Range Volume Profile (`FRVP`)**, and lock/visibility state
- `indicators_*` (10) — Built-in & custom plugin indicators and buffer inspection
- `chart_*` (16) — Viewport zoom, scroll, price scale, overlays (`VRVP`/`SVP`), timeframe switching, and **Bar Replay backtesting**
- `market_*` (9) — Exchange instruments, tickers, OHLCV candles, order book, funding, OI, sentiment, and **Volume Profile (`POC`, `VAH/VAL`, `HVN/LVN`)**
- `intel_*` (7) — Fear & Greed Index, global market stats, volatility, coin fundamentals, news, web search
- `workspace_*` (14) — Open tabs, bulk close, pin/unpin, rename, duplicate, reorder, reopen closed tab, grid layouts, chart sessions, symbol/exchange switching, and snapshots
- `accounts_*` (3) — AI provider account inspection and switching
- `notify_*` (1) — Status bar and Telegram alert delivery
- `alerts_*` (7) — Persistent price target and indicator alerts: list, history, create, modify, pause/resume/re-arm, delete, and clear
- `screener_*` (12) — Crypto Screener discovery, condition validation, 2-stage market/indicator scanning, match explanation, comparison, saved presets, and workspace tab sync
- `heatmap_*` (4) — Crypto Market Heatmap multi-exchange snapshot, breadth summary, leaders, and workspace tab sync
- `paper_*` (11) — Simulated Paper Trading accounts list, balances/positions/working orders, **Order History**, Trade Journal, Prop-Firm Challenge setup, MFE/MAE analytics, and fast strategy auto-backtests
- `strategy_*` & `component_catalog_inspect` (9) — Strategy catalog inspection, single-pair & multi-symbol portfolio backtests, **Backtest Run History & Detailed Artifacts** (synchronized between UI, MCP, and disk), quantitative metrics & Live Reality Drift, Parallel Grid / Walk-Forward optimization, and Seeded Monte Carlo
- `execution_*` (5) — Execution governance policy inspection, 24/7 bot lifecycle management, **Detailed Live Bot Runtime & Exchange Reconciliation** (`execution_get_bot_details`), worker health & audit trails, and secret-redacted **Bot Runtime Logs** (`execution_get_bot_logs`)
- `exchange_*` (3) — **100% Read-Only** direct inspection of connected Testnet/Demo and opt-in Mainnet exchange accounts (safe profile list, live balances/positions/open orders, and closed order/trade fill history)

:::tip Backward-Compatible Naming
For backward compatibility, both the Embedded HTTP MCP Server, Stdio MCP Server, and in-app AI Copilot still accept legacy dot-separated (`draws.horizontal_line`) and double-underscore (`draws__horizontal_line`) names when invoked and resolve them automatically to `<domain>_<action>`.
:::

---

## 5. Complete 140-Tool Reference

### 5.1 Drawing Automation (`draws_*` — 29 tools)
| Tool Name | Mode | Description |
|---|---|---|
| `draws_list` | Read-only | List all drawing objects currently placed on the target chart |
| `draws_horizontal_line` | UI Mutation | Draw a horizontal price level line (main chart or sub-indicator pane) |
| `draws_vertical_line` | UI Mutation | Draw a vertical timestamp marker line |
| `draws_trend_line` | UI Mutation | Draw a trend line between two `(time, price)` anchors |
| `draws_ray` | UI Mutation | Draw a ray extending infinitely from start anchor through end anchor |
| `draws_extended_line` | UI Mutation | Draw a line extending infinitely in both directions through two anchors |
| `draws_trend_angle` | UI Mutation | Draw a trend line displaying slope in visual degrees |
| `draws_rectangle_zone` | UI Mutation | Draw a shaded rectangle zone (Order Block, FVG, Supply/Demand) |
| `draws_text_annotation` | UI Mutation | Place a text callout at a `(time, price)` coordinate |
| `draws_emoji_marker` | UI Mutation | Place an emoji signal marker (e.g. 🎯, 🚀, ⚠️) on the chart |
| `draws_fib_retracement` | UI Mutation | Draw a 2-point Fibonacci retracement with configurable levels/colors |
| `draws_fib_extension` | UI Mutation | Draw a 3-point trend-based Fibonacci extension |
| `draws_fib_time_zones` | UI Mutation | Draw vertical Fibonacci time cycle lines |
| `draws_fib_fan` | UI Mutation | Draw a Fibonacci speed resistance fan |
| `draws_fib_channel` | UI Mutation | Draw a 3-point parallel Fibonacci channel |
| `draws_ellipse` | UI Mutation | Draw an ellipse/circle defined by bounding box anchors |
| `draws_triangle` | UI Mutation | Draw a closed 3-vertex triangle |
| `draws_arrow` | UI Mutation | Draw a directional arrow from start to end anchor |
| `draws_measurement` | UI Mutation | Draw a price/time ruler showing delta, percentage, and bar count |
| `draws_position` | UI Mutation | Draw an interactive Long or Short Position `R:R` setup box with TP/SL levels, `AccountSize`, `RiskPercent`, and recommended lot size (`Qty`) |
| `draws_volume_profile` | UI Mutation | Draw a Fixed Range Volume Profile (`FRVP`) across a candle range and immediately return computed `POC`, `VAH`, `VAL`, and `TotalVolume` |
| `draws_modify` | UI Mutation | Modify coordinates, style, text, `targetIndicatorId`, Position TP/SL, FRVP settings, or lock state of an existing drawing |
| `draws_remove` | UI Mutation | Remove a specific drawing by ID |
| `draws_clear` | UI Mutation | Clear drawings (`aiOnly=true` preserves user drawings) |
| `draws_lock_all` | UI Mutation | Lock all drawings and enable global Lock All rail state |
| `draws_unlock_all` | UI Mutation | Unlock all drawings and disable global Lock All rail state |
| `draws_set_lock_state` | UI Mutation | Set global drawings lock state explicitly |
| `draws_hide_all` | UI Mutation | Hide all drawings on the chart |
| `draws_show_all` | UI Mutation | Show all drawings on the chart |

### 5.2 Technical Indicators (`indicators_*` — 10 tools)
| Tool Name | Mode | Description |
|---|---|---|
| `indicators_list_available` | Read-only | List all built-in and loaded custom plugin indicators with parameter schemas |
| `indicators_add` | UI Mutation | Attach a built-in indicator (`SMA`, `EMA`, `VWMA`, `RSI`, `MACD`, `BANDS`, `ATR`, `SUPERTREND`, `STOCHASTIC`, `OBV`) |
| `indicators_add_custom` | UI Mutation | Attach a loaded custom plugin indicator |
| `indicators_modify` | UI Mutation | Update parameters, colors, widths, line styles, levels, fills, or visibility of an existing indicator |
| `indicators_remove` | UI Mutation | Remove an indicator by ID |
| `indicators_clear` | UI Mutation | Clear indicators (`aiOnly=true` preserves user indicators) |
| `indicators_get_chart` | Read-only | List indicators currently attached to the chart tab |
| `indicators_list_session` | Read-only | List indicators registered for a specific session ID *(Stdio CLI only)* |
| `indicators_get_value` | Read-only | Read the latest or shifted (`shift=0,1,...`) calculated value of an indicator buffer |
| `indicators_get_buffer_range` | Read-only | Retrieve a historical slice of calculated indicator buffer values |

### 5.3 Chart Navigation, Viewport & Bar Replay (`chart_*` — 16 tools)
| Tool Name | Mode | Description |
|---|---|---|
| `chart_get_zoom_state` | Read-only | Get candle width, visible candle count, and visible time/price range |
| `chart_zoom_in` | UI Mutation | Zoom in (enlarge candles) |
| `chart_zoom_out` | UI Mutation | Zoom out (fit more candles) |
| `chart_reset_zoom` | UI Mutation | Reset zoom and pan to default live view |
| `chart_set_zoom` | UI Mutation | Set exact `candleWidth` (`2.0–50.0`) or `zoomFactor` |
| `chart_zoom_to_range` | UI Mutation | Fit viewport to `visibleCandles` or `[startTime, endTime]` |
| `chart_zoom_to_area` | UI Mutation | Zoom into a 2D time and price bounding box |
| `chart_set_price_scale` | UI Mutation | Set manual vertical price bounds or toggle auto-scale |
| `chart_reset_price_scale` | UI Mutation | Restore automatic vertical price scaling |
| `chart_scroll` | UI Mutation | Pan viewport by delta candles, to timestamp, or to start/end |
| `chart_switch_timeframe` | UI Mutation | Switch chart timeframe (`1m`, `3m`, `5m`, `15m`, `30m`, `1h`, `2h`, `4h`, `6h`, `12h`, `1d`, `1w`) |
| `chart_get_overlay_state` | Read-only | Get visibility states and settings of chart overlays (`VRVP`, `SVP`, price line, tooltips, indicators, drawings) |
| `chart_set_overlay_visibility` | UI Mutation | Configure chart overlay visibility and parameters (`showVolumeProfile`, `showSessionVolumeProfile`, `vrvpRowCount`, `vrvpValueAreaPercent`, price line, tooltips, indicators, drawings) |
| `chart_replay_get_state` | Read-only | Query active Bar Replay backtesting status (`isActive`, `isPlaying`, `speed`, `currentIndex`, `visibleBars`, `totalLiveBars`, `remainingBars`, `currentCandle` OHLCV) |
| `chart_replay_start` | UI Mutation | Start or reposition Bar Replay by `lookbackBars` from the end, UTC `startTime`, or zero-based `barIndex` with optional `speed` |
| `chart_replay_control` | UI Mutation | Control Bar Replay playback (`step_forward`, `step_backward`, `play`, `pause`, `set_speed`, `exit`) with configurable `steps` and `speed` (`0.5×–10×` in `0.5×` steps) |

:::info Bar Replay Zero-Lookahead Protection (Unbiased Backtesting)
When **Bar Replay** is active on the workspace chart, PTView enforces a strict **Zero-Lookahead Guard** across AI and MCP analysis tools:
- **Clamped & Historical-Only**: `market_get_ticker`, `market_get_candles`, `market_get_candles_from_time` (including multi-timeframe queries), `market_get_volume_profile`, `draws_volume_profile`, `market_get_sentiment_ratios`, `market_get_funding_rate`, `indicators_*`, `intel_get_volatility_metrics`, `intel_get_fear_greed_index`, and `intel_get_crypto_news` are bounded to your replay cutoff timestamp (and any still-forming higher-timeframe candle is reconstructed solely from past visible replay bars).
- **Live-Only Feeds Paused**: `market_get_order_book`, `market_get_open_interest`, `intel_get_global_overview`, `intel_get_coin_fundamentals`, `intel_search_web`, `screener_run`, and `heatmap_get_*` are blocked while the active chart is in Replay mode so current live prices and 24h changes never spoil historical training or backtesting.
:::

### 5.4 Market Data (`market_*` — 9 tools)
| Tool Name | Mode | Description |
|---|---|---|
| `market_get_instruments` | Read-only | Search tradable instruments and contract specs in PTView's catalog cache |
| `market_get_ticker` | Read-only | Get latest price, bid/ask, 24h high/low, and volume |
| `market_get_candles` | Read-only | Get recent OHLCV candles for a symbol and timeframe |
| `market_get_candles_from_time` | Read-only | Get up to 300 historical OHLCV candles ending at an ISO 8601 `endTime` |
| `market_get_funding_rate` | Read-only | Get current and predicted perpetual swap funding rate |
| `market_get_open_interest` | Read-only | Get current open interest (contracts and coin amount) |
| `market_get_sentiment_ratios` | Read-only | Get Long/Short account ratio and Taker buy/sell volume ratios |
| `market_get_order_book` | Read-only | Get Level 2 order book depth, spread, and liquidity metrics |
| `market_get_volume_profile` | Read-only | Compute Volume Profile (`POC`, `VAH`, `VAL`, Up/Down `DeltaVolume`, Top 5 `HVN`/`LVN` liquidity nodes, and optional `Rows`) over the visible viewport, `lookbackBars`, or `[startTime..endTime]` |

### 5.5 Market Intelligence (`intel_*` — 7 tools)
| Tool Name | Mode | Description |
|---|---|---|
| `intel_get_fear_greed_index` | Read-only | Get Crypto Fear & Greed Index history (`1–30` days) |
| `intel_get_global_overview` | Read-only | Get total market cap, 24h volume, BTC.D, and ETH.D |
| `intel_get_volatility_metrics` | Read-only | Calculate Historical Volatility (HV %), ATR, and 24h range % |
| `intel_get_coin_fundamentals` | Read-only | Get coin rank, market cap, supply, and profile stats |
| `intel_get_crypto_news` | Read-only | Fetch latest crypto news headlines and sentiment tags |
| `intel_get_news_article_content` | Read-only | Crawl and extract full readable text from a news URL |
| `intel_search_web` | Read-only | Perform an external web search for macro or project catalysts |

### 5.6 Workspace, Accounts & Notifications (`workspace_*`, `accounts_*`, `notify_*` — 18 tools)
| Tool Name | Mode | Description |
|---|---|---|
| `workspace_list_tabs` | Read-only | List all open workspace tabs (`tabId`, title, pinned state, layout mode, child charts, active status) |
| `workspace_switch_tab` | UI Mutation | Switch active workspace tab by `tabId`, title, or 1-based index |
| `workspace_create_tab` | UI Mutation | Open a new workspace tab with optional `symbol`, `exchange`, `timeframe`, and `title` |
| `workspace_close_tab` | UI Mutation | Close an open tab by `tabId`, index, or title (pinned tabs require `force=true`; rejects closing the last remaining tab) |
| `workspace_close_tabs` | UI Mutation | Close multiple tabs in bulk (`all`, `others`, `left`, `right`, `by_kind`, or `by_ids`) with pinned-tab protection and clean default tab fallback |
| `workspace_rename_tab` | UI Mutation | Set or clear the custom display title of a workspace tab (empty/null restores automatic title) |
| `workspace_duplicate_tab` | UI Mutation | Duplicate a workspace tab (Chart grid, Screener, or Heatmap) including layout, indicators, drawings, and configuration |
| `workspace_pin_tab` | UI Mutation | Pin or unpin a workspace tab (pinned tabs stay grouped on the left and are protected from accidental/bulk close) |
| `workspace_move_tab` | UI Mutation | Reorder a workspace tab within its pinned/unpinned group by 1-based `targetIndex` or `direction` (`left`, `right`, `first`, `last`) |
| `workspace_reopen_closed_tab` | UI Mutation | Reopen the most recently closed workspace tab from the current session history |
| `workspace_set_layout` | UI Mutation | Change grid layout of active tab (`Single`, `SplitVertical`, `SplitHorizontal`, `Grid3`, `Grid2x2`) |
| `workspace_switch_symbol` | UI Mutation | Switch the trading symbol and optionally switch between supported exchange providers on the active or specified chart session |
| `workspace_list_sessions` | Read-only | List all open chart sessions across all tabs (`sessionId`, exchange, symbol, timeframe, tab title, active state) |
| `workspace_get_session_snapshot` | Read-only | Get combined session, attached indicators, and viewport zoom snapshot *(HTTP / AI Copilot only)* |
| `accounts_list` | Read-only | List configured AI provider profiles *(HTTP / AI Copilot only)* |
| `accounts_get_active` | Read-only | Get the currently active AI provider profile *(HTTP / AI Copilot only)* |
| `accounts_switch_active` | State Mutation | Switch active AI provider profile by name or ID *(HTTP / AI Copilot only)* |
| `notify_send` | Notification | Dispatch status bar and HTML-formatted Telegram Bot alerts |

### 5.7 Price & Indicator Alerts (`alerts_*` — 7 tools)
| Tool Name | Mode | Description |
|---|---|---|
| `alerts_list` | Read-only | List persistent price and technical indicator alerts with optional `exchange`, `symbol`, `status`, or `search` filters, enriched with current price, `%` distance, and live indicator values (`/schedule` safe) |
| `alerts_get_history` | Read-only | List recent triggered price and indicator alert history records (`/schedule` safe) |
| `alerts_create` | State Mutation | Create a Price Target alert (`targetPrice` or `offsetPercent`) or a **Technical Indicator Alert** (`kind="Indicator"`, `indicatorId`, `timeFrame`, `comparisonMode`, `evaluationTiming`, `targetValue`, `secondaryIndicatorId`), defaulting to the active chart tab *(also available via `PTView.Mcp.exe`)* |
| `alerts_modify` | State Mutation | Update target price/value (or `%` offset), indicator parameters/timeframe/timing, condition, repeating cooldown, color, chart visibility (`isVisibleOnChart`), notes, or notification flags of an existing alert |
| `alerts_set_status` | State Mutation | Change an alert's status with `pause`, `resume`, or `rearm` |
| `alerts_remove` | State Mutation | Permanently delete a single price alert by ID |
| `alerts_clear` | State Mutation | Clear completed alerts (`completed`), history records (`history`), or all alerts (`all`) |

### 5.8 Crypto Screener (`screener_*` — 12 tools)
| Tool Name | Mode | Description |
|---|---|---|
| `screener_get_capabilities` | Read-only | Discover enabled exchanges, supported market types (`Spot` / `LinearPerpetual`), timeframes, market fields, comparison operators, registered indicators, and execution caps |
| `screener_validate_conditions` | Read-only | Validate a structured `AND`/`OR` condition tree offline without calling exchange APIs, returning normalized summaries, required warmup bars, and estimated scan cost |
| `screener_run` | Read-only (Scan) | Execute a hybrid 2-stage Crypto Screener scan from inline conditions or a saved `presetId`, returning `scanId` plus page 1 results once completed (bounded concurrency & hard result pagination) |
| `screener_get_scan_status` | Read-only | Poll execution progress, completion percentage, and matched count for a running or completed `scanId` |
| `screener_get_results` | Read-only | Retrieve a paginated, sorted slice (max `50` items/page) plus summary statistics for a completed `scanId` |
| `screener_cancel_scan` | Read-only (Control) | Cancel an in-progress Crypto Screener scan by `scanId` |
| `screener_explain_symbol` | Read-only | Explain why a specific symbol passed or failed each condition in a scan using actual measured ticker and indicator values |
| `screener_compare_symbols` | Read-only | Compare 2 to 10 symbols from a scan side-by-side with normalized market metrics, indicator values, and metric leaders |
| `screener_list_presets` | Read-only | List built-in and user-saved Crypto Screener presets (optionally including full condition trees) |
| `screener_save_preset` | State Mutation (`confirm=true`) | Create or update a persistent local Screener preset — requires explicit user confirmation (`confirm=true`) |
| `screener_delete_preset` | State Mutation (`confirm=true`) | Permanently delete a user-saved Screener preset by ID (built-in presets are protected) — requires explicit user confirmation (`confirm=true`) |
| `screener_apply_to_workspace` | UI Mutation | Open or update a dedicated Crypto Screener tab in PTView with the given configuration and optional completed `scanId` results |

### 5.9 Market Heatmap (`heatmap_*` — 4 tools)
| Tool Name | Mode | Description |
|---|---|---|
| `heatmap_get_snapshot` | Read-only | Retrieve a paginated (`1–100`/page), normalized Crypto Market Heatmap snapshot across enabled exchanges and Spot/Futures markets with accurate `1H`/`4H`/`24H`/`7D` calculations |
| `heatmap_get_summary` | Read-only | Return market breadth counts (`Advancing`, `Declining`, `Unchanged`, `AdvanceDeclineRatio`), mean/median/VWAP changes, top gainers/losers, volume leaders, exchange breakdown, and verified `SectorMetadataAvailable` flag |
| `heatmap_get_leaders` | Read-only | Identify ranked `TopGainers`, `TopLosers`, `HighestVolume`, and largest positive/negative `VolumeChangePercent` leaders |
| `heatmap_apply_to_workspace` | UI Mutation | Focus, update, or open a dedicated Crypto Market Heatmap workspace tab in PTView with the specified exchange, market filter, timeframe, size/color metrics, and filters |

![Analyzing Crypto Market Heatmap Breadth with AI Copilot and heatmap_* MCP Tools](/img/screenshots/market-heatmap-ai.png)

### 5.10 Simulated Paper Trading, Prop-Firm Challenge & Strategy Auto-Backtester (`paper_*` — 11 tools)
| Tool Name | Mode | Description |
|---|---|---|
| `paper_list_accounts` | Read-only | List all virtual Paper Trading accounts (`Live`, `Replay`, `PropChallenge`) with balances, equity, open position/order counts, closed trade counts, and order history counts |
| `paper_get_account` | Read-only | Get active or specified virtual Paper Trading account balance, equity, Prop-Firm Challenge drawdown/target progress, open positions (`MFE/MAE`), and working orders (with optional `symbol`, `exchange`, and `marketType` filters) |
| `paper_list_order_history` | Read-only | List historical terminal virtual orders (`Filled`, `Cancelled`, `Rejected`, `Expired`) with fill prices, fees, reject reasons, setup tags, filters, and pagination (`offset`/`limit`) |
| `paper_list_journal` | Read-only | List closed virtual Trade Journal records enriched with `R-Multiple`, `MFE/MAE` excursion, `Capture Efficiency %`, `TradingSession`, `SetupTags`, and `EmotionTag` (with optional `symbol`, `exchange`, `marketType`, `side`, `setupTag`, date range, and pagination filters) |
| `paper_get_analytics` | Read-only | Compute quantitative performance KPIs (`Win Rate`, `Profit Factor`, `Expectancy`, `Max Drawdown`, `Average MFE/MAE`, round-trip winners turned losers, and breakdowns by Session, Setup Tag, and Symbol) |
| `paper_place_order` | Simulated Mutation | Place a virtual `Market`, `Limit`, or `StopMarket` order with Auto Risk-% sizing, `StopLoss`, `TakeProfit`, and `TP1` scale-out + Auto-Breakeven *(respects Bar Replay Zero-Lookahead Guard)* |
| `paper_modify_tpsl` | Simulated Mutation | Modify virtual position/order `StopLoss`, `TakeProfit`, `TrailingStopBps`, or trigger `moveToBreakeven: true` |
| `paper_close_position` | Simulated Mutation | Partially (`25%`, `50%`) or fully (`100%`) close an open virtual position or cancel a working virtual order |
| `paper_configure_account` | Simulated Mutation | Create or configure a virtual Paper Trading account or a **Prop-Firm Challenge** simulation account (`MaxDailyLossPercent`, `MaxDrawdownPercent`, `ProfitTargetPercent`, `MinTradingDays`) |
| `paper_reset_account` | Simulated Mutation (`confirm=true`) | Reset a virtual account back to initial balance and clear open positions/journal history — requires `confirm=true` |
| `paper_run_strategy_backtest` | Simulated Backtest | Run a fast deterministic bar-by-bar EMA crossover + R-Multiple bracket strategy backtest across the active chart's historical candles and return full quantitative analytics |

### 5.11 Strategy Lab & 24/7 Bot Execution (`strategy_*`, `execution_*` — 14 tools)
| Tool Name | Mode | Description |
|---|---|---|
| `component_catalog_inspect` | Read-only | Inspect built-in and external plugin Strategies, Indicators, Sizing/Risk/Regime modules, and Webhook Formatters along with their JSON Parameter Schemas |
| `strategy_list` | Read-only | List all available C# and Plugin strategies in Strategy Lab with default parameters and optimizable keys |
| `strategy_run_backtest` | Simulated Backtest | Run a realistic Strategy Lab backtest (Bar Magnifier, ATR slippage, funding, zero-lookahead MTF), persist artifacts to workspace, and return quantitative metrics + `runId` |
| `strategy_run_portfolio_backtest` | Simulated Backtest | Run a Multi-Symbol Portfolio backtest across up to 20 pairs with per-symbol PnL, Sharpe, drawdown attribution, and `runId` |
| `strategy_list_backtest_runs` | Read-only | List recent Single and Portfolio backtest runs synchronized across Strategy Lab UI, MCP calls, and saved workspace sessions on disk (filterable by `strategyId`, `symbol`, and `origin`) |
| `strategy_get_backtest_details` | Read-only | Inspect detailed artifacts for any UI, MCP, or saved disk backtest run: closed trades, order lifecycle history, remaining open positions/working orders, downsampled equity curve, and execution logs with filters and pagination |
| `strategy_get_metrics_and_drift` | Read-only | Retrieve quantitative backtest metrics and compare Live Bot Reality Drift & Promotion Readiness against the baseline |
| `strategy_optimize` | Simulated Compute | Run Parallel Grid Search over optimizable parameters with optional Walk-Forward Analysis (`WFE %`) |
| `strategy_run_monte_carlo` | Simulated Compute | Run seeded Bootstrap Monte Carlo trade-path analysis (`P5/P50/P95` equity, Risk of Ruin %, Prop-Firm Pass Probability %) |
| `execution_get_policy` | Read-only | Inspect active regional & user opt-in execution eligibility across `Paper`, `SignalWebhook`, `ExchangeTestnet`, and `ExchangeMainnet` |
| `execution_manage_bot` | State Mutation *(Human Approval for non-Paper)* | Manage 24/7 bots (`status`, `start`, `pause`, `resume`, `stop`, `hot_update`, `panic_stop_all`); `status` includes live allocation, leverage, unrealized PnL, and open position/order counts |
| `execution_get_bot_details` | Read-only | Inspect detailed portfolio state for one or all running bots: balances, open positions, working orders, closed trades, live exchange fills, equity curve, and Shadow-vs-Exchange desync reconciliation (prioritizing real exchange truth when connected) |
| `execution_get_health_and_logs` | Read-only | Inspect 24/7 worker health telemetry (latency, accepted/rejected orders, feed lag, consecutive errors) and recent secret-redacted Execution Audit entries |
| `execution_get_bot_logs` | Read-only | Query persisted secret-redacted **Bot Runtime Logs** filtered by `botId`, `minLevel` (`Debug`/`Info`/`Warning`/`Error`), `category` (`Strategy`, `Signal`, `Order`, `Position`, `Account`, `Trade`, `Connection`, `Funding`, `Telegram`, `System`, `Exception`), `searchText`, and `limit` — including `BarIndex` and full redacted StackTrace details |

### 5.12 Live & Testnet Exchange Portfolio (`exchange_*` — 3 Read-Only tools)
| Tool Name | Mode | Description |
|---|---|---|
| `exchange_list_profiles` | Read-only | List verified BYOK exchange profiles saved in your Local Vault (safe metadata only — masked key preview, exchange, environment, `ReadOnly`/`TradeOnly` mode, and whether AI read access is enabled; zero secrets exposed) |
| `exchange_get_account_state` | Read-only | Read live balances, open positions, and open orders directly from a connected Testnet/Demo or Mainnet exchange account (supports Read-Only and Trade-Only keys; serves live tracker cache when connected or queries exchange REST with 5s caching) |
| `exchange_list_history` | Read-only | Read historical closed/cancelled orders and execution fills directly from a connected Testnet/Demo or Mainnet exchange account (supports symbol, market type, time range, and limit filters) |

:::tip Enabling Read-Only Exchange Access Safely
1. In **Settings → Strategy & Execution → Local BYOK Exchange Vault**, you can save **Read-Only** API keys (Withdraw OFF, Transfer OFF, Trade OFF) specifically for portfolio tracking and AI analysis—PTView automatically blocks Read-Only keys from ever placing bot orders.
2. Control AI/MCP read permissions anytime in **Settings → Local BYOK Exchange Vault** or **AI Settings → MCP (AI agent)**:
   - **Allow AI/MCP to read Testnet/Demo exchange accounts**: Enabled by default.
   - **Allow AI/MCP to read Mainnet/Live exchange accounts (Read-Only)**: **Disabled by default** — opt in explicitly when you want AI/MCP to audit your real exchange balances, positions, or fills.
:::


