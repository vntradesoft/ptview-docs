---
sidebar_position: 5
title: AI Copilot & Chat Commands
---

# AI Copilot & Chat Commands

PTView includes a built-in **AI Copilot** (<kbd>Ctrl</kbd> + <kbd>J</kbd>) that lets you ask questions about market structure, attach indicators, draw support/resistance zones, and schedule background checks in plain language.

![PTView AI Copilot Sidebar](/img/screenshots/ai-copilot.png)

:::note Safe by Default — Public Feeds, Paper Simulation & Mandatory Human Approval
By default, AI Copilot operates on public market data, chart annotations, and your 100% local **Paper Trading** simulation (`paper_*`) with **no exchange API keys required**. If you opt into the local Windows DPAPI **BYOK Exchange Vault** in **Bot Console / Settings**, `exchange_*` tools remain strictly **read-only** (mandatory **Zero-Withdraw** key verification; Mainnet read is OFF by default), and any non-Paper bot action via `execution_manage_bot` (`SignalWebhook`, `Testnet`, `Mainnet`) always requires explicit **Human Approval**.
:::

:::warning AI Limitations & Risk Disclaimer
AI models can hallucinate or misread market structures. Always verify chart levels and market data independently before trading — read the full [Trading Risk & AI Copilot Disclaimer](../legal/risk-and-ai-disclaimer.md).
:::

---

## 1. How to Connect Your First AI Account (3 Steps)

PTView uses **Bring Your Own Key (BYOK)** — you can use free cloud tiers or run models 100% locally on your PC:

1. If you haven't added an account yet, the AI Copilot sidebar prompts you to **Configure AI Account** (or open **Tools → AI Settings** → **AI Accounts**).
2. Click **Add Account**, choose a provider, and paste your API Key:
   - **Google Gemini (Free tier available)**: Create a free key in [Google AI Studio](https://aistudio.google.com/apikey) and pick `gemini-2.5-flash`.
   - **OpenAI / DeepSeek / OpenRouter / Anthropic**: Select the provider, paste your API key, and select a model.
   - **Ollama (100% Free & Offline)**: Run `ollama serve` locally, set Base URL to `http://localhost:11434/v1`, and pick your local model.
3. Click **Test Connection** → **Save**. You can also add multiple accounts so PTView automatically fails over if one key hits a rate limit.

![AI Settings Dialog](/img/screenshots/ai-settings.png)

:::tip Detailed Setup Guides
- Need help creating a key? Follow **[AI API Keys & Accounts Setup](./ai-api-keys-setup.md)** (step-by-step for Google AI Studio, OpenAI, DeepSeek, OpenRouter, and Ollama).
- Want alerts sent to your phone? Follow **[Telegram Bot Alerts Setup](./telegram-bot-setup.md)**.
:::

---

## 2. How AI Copilot Interacts with Your Chart

![AI Copilot Live Chart Tool Execution & Multi-Account Failover Workflow](/img/screenshots/ai-copilot-demo.gif)

```mermaid
sequenceDiagram
    participant User as Trader
    participant AI as AI Copilot
    participant Tools as MCP Tools (139)
    participant Chart as PTView Chart

    User->>AI: "Highlight support around 64,500 and switch to 1h"
    AI->>Tools: draws_rectangle_zone(y1=64200, y2=64600)
    Tools->>Chart: Draw box on active chart
    AI->>Tools: chart_switch_timeframe(timeframe="1h")
    Tools->>Chart: Switch to 1h candles
    AI->>User: "Switched to 1h and marked the 64,200 to 64,600 support zone."
```

---

## 3. Everyday Chat Features

### Active Workspace & Chart Context Locks
By default, AI Copilot automatically knows which workspace tab, grid layout, pair, and timeframe you are viewing:
- **Workspace Tab Awareness**: AI identifies your active tab (e.g. `Tab 1 of 3: "BTC MTF"`, `Layout: SplitVertical, 2 panes`) and can switch the active chart's symbol/exchange across enabled providers, switch tabs, create new tabs, or alter multi-pane layouts on demand.
- **Symbol Lock ON**: Ask *"What is the RSI right now?"* without typing `BTC/USDT` every time.
- **Timeframe Lock ON**: Defaults to the active chart timeframe; untick it when asking for multi-timeframe (`15m`, `1h`, `4h`, `1d`) analysis.

### Chat Input Card: `+` Menu, Model Picker & Monthly Usage
The chat input footer gives you instant control without leaving the sidebar:
- **`+` Quick Action Menu**: Open **Actions** (`/`), **Context Mentions** (`@` — e.g. `@chart`, `@orderbook`, `@vrvp`, `@svp`, `@replay`, `@paper`, `@FixedRangeVolumeProfile-1`, `@Position-1`, `@tab1`), **MCP Tools** (`#` — all **139 active MCP tools** from the **140-tool suite** across **15 domains**, such as `#market_get_candles`, `#market_get_volume_profile`, `#draws_volume_profile`, `#draws_position`, `#paper_get_account`, `#paper_place_order`, `#paper_list_order_history`, `#paper_run_strategy_backtest`, `#strategy_run_backtest`, `#execution_manage_bot`, `#exchange_get_balances`, `#chart_replay_start`, `#chart_replay_control`, `#indicators_add`, `#alerts_create`, `#screener_run`, `#heatmap_get_summary`), **`⚡` Quick Ask** templates (customizable under **AI Settings → Quick Ask**), and **Symbol / Timeframe Locks**.
- **Model Picker**: Click the active model pill in the footer to switch models on the fly (using curated presets or live remote model discovery from your provider).
- **Monthly Usage**: Click the token usage badge to view cumulative monthly token usage and per-provider breakdowns.

### Quick Ask Templates (`⚡`)
Click the **`⚡`** button in the chat toolbar to launch **39 built-in one-click prompts** spanning technical analysis, **Volume Profile (`POC`, `VAH/VAL`, `HVN/LVN`)**, **Long/Short Position `R:R` setups**, **Bar Replay blind backtesting**, derivatives (OI/funding/sentiment), indicator setup & scans, auto-Fibonacci/supply-demand drawings, Screener/Heatmap analysis, breaking news, workspace snapshots, and automated price alerts:
- **Find Fast**: Filter by **Scope** (*Workspace* / *Global* / *All*), **Category** (*TA & Chart*, *Derivatives*, *Indicators*, *Drawing*, *Volume Profile*, *Screener & Heatmap*, *Intel & News*, *Workspace*, *Alerts*), or type keywords / `#tool` names in the search box.
- **Customize**: Create, edit, or reorder your own templates under **AI Settings → Quick Ask** using `{symbol}` and `{timeframe}` placeholders (automatically filled from your active chart).

### Scheduled Background Monitoring (`/schedule`)
Let AI monitor markets on autopilot and notify you via Telegram or the status bar:
- **Recurring Check**: `/schedule every 15m check RSI and key support levels --notify`
- **Finite Repeat (`--repeat` / `xN`)**: `/schedule every 30m --repeat 3 monitor funding rate and open interest`
- **One-Shot Reminder (`in` / `once`)**: `/schedule in 10m inspect 4h candle close --notify`
- **Manage Jobs**: `/schedule list`, `/schedule run 1`, `/schedule pause all`, `/schedule resume all`, `/schedule cancel 1`

:::info Background Job Safety
Scheduled jobs run strictly in **read-only mode** — they can fetch prices, funding rates, indicators, and send notifications, but they never alter your chart drawings or layout. Manage scheduler defaults under **AI Settings → Common**.
:::

---

## 4. Complete Slash Command Reference (24 Commands)

Type `/` in the AI Chat box to open the command palette:

### Chart Analysis & Workspace Control
| Command | Aliases | Description |
|---|---|---|
| `/vp [on\|off\|toggle\|svp\|draw\|position]` | `/vrvp`, `/frvp`, `/svp`, `/profile` | Toggle VRVP/SVP overlays, plot a swing FRVP, or run Volume Profile liquidity & Position confluence analysis |
| `/replay [bars\|step [n]\|back [n]\|play\|pause\|speed <x>\|cut\|coach\|off]` | `/bar-replay`, `/backtest` | Start or control Bar Replay historical backtesting (`Alt+R`, up to `50,000` bars at `0.5×–10×` speed) or trigger a zero-lookahead AI coaching pass |
| `/paper [status\|coach\|journal\|backtest\|challenge]` | `/paper-trade`, `/journal`, `/challenge` | Inspect your active simulated Paper Trading account, audit MFE/MAE & R-Multiple Trade Journal habits, check Prop-Firm Challenge telemetry, or launch an automated strategy backtest |

:::info Blind Backtesting & Zero-Lookahead Protection
Whenever **Bar Replay** is active on the workspace chart, AI Copilot automatically locks its analysis context to your historical cutoff bar (even without typing `@replay`). Multi-timeframe candle queries (`market_get_candles*`), Volume Profile (`market_get_volume_profile`, `draws_volume_profile`), indicators (`indicators_*`), volatility (`intel_get_volatility_metrics`), historical funding (`market_get_funding_rate`), Fear & Greed, and news are strictly clamped to the replay timestamp, while live-only market feeds (`market_get_order_book`, `market_get_open_interest`, `intel_get_global_overview`, `intel_get_coin_fundamentals`, `intel_search_web`, live Screener/Heatmap) are paused so neither you nor AI sees future candles or prices.
:::

### Session & Schedule Management
| Command | Aliases | Description |
|---|---|---|
| `/new` | `/n` | Start a new conversation session |
| `/clear` | `/cls`, `/c` | Clear all messages in the current session |
| `/resume [id\|title]` | `/open` | Switch to a recent session |
| `/rename <new_title>` | `/title` | Rename the current conversation session |
| `/delete` | `/del`, `/rm` | Delete the current conversation session |
| `/export [md\|json] [path]` | `/save`, `/dump` | Export conversation to Markdown or JSON |
| `/compact [instructions]` | `/summarize` | Summarize history to free context window |
| `/schedule [every\|in\|list\|run\|pause\|resume\|cancel]` | `/cron`, `/timer` | Schedule or manage read-only background AI monitoring jobs |

### Generation Control & Notifications
| Command | Aliases | Description |
|---|---|---|
| `/stop` | `/abort`, `/cancel` | Stop the active AI response or tool run |
| `/retry` | `/r`, `/regen` | Re-send the last user message |
| `/notify [on\|off\|status\|bot <alias>]` | `/telegram`, `/tg` | Toggle or check Telegram notifications |

### Tools & Approvals
| Command | Aliases | Description |
|---|---|---|
| `/tools [filter]` | `/mcp` | List all 139 active MCP tools (140-tool suite across 15 domains) or filter by keyword |
| `/autoapprove [on\|off]` | `/approve` | Toggle automatic approval for low-risk chart actions |

### System, Accounts & Context
| Command | Aliases | Description |
|---|---|---|
| `/help [command]` | `/h`, `/?` | Show slash command help |
| `/status` | `/info` | Show active AI account, model, chart context, and Telegram state |
| `/scope` | — | Show active symbol and timeframe locks |
| `/account [ai\|tele [target]]` | `/acc` | List or switch active AI account or Telegram bot |
| `/model [model_id\|reset]` | `/m` | Override model ID for this session |
| `/context` | `/ctx` | Inspect context window token usage |
| `/usage` | `/tokens`, `/stats` | Display token usage statistics |
| `/logs [lines]` | `/log` | Inspect recent AI & MCP logs |

---

## 5. Example Prompts You Can Copy & Try

- *"Add EMA 20 in yellow, EMA 50 in blue, and RSI(14) below the chart."*
- *"Analyze the 4h Volume Profile (`POC`, `VAH`, `VAL`, `HVN/LVN`) and plot a Long/Short Position box with at least 1:2 R:R."*
- *"Plot a Fixed Range Volume Profile on the recent 1h impulse swing and extend the POC line right."*
- *"Start Bar Replay rewound 80 bars (`@replay`) and coach me on the setup without revealing future candles."*
- *"Audit my recent `@paper` Trade Journal using MFE/MAE efficiency and check how close I am to passing the Prop-Firm Challenge."*
- *"`/paper backtest` — run an automated EMA crossover backtest on the active 1h chart and summarize Win Rate, Profit Factor, and Max Drawdown."*
- *"Find the major swing high and swing low on 4h and draw a Fibonacci Retracement."*
- *"What is today's Fear & Greed Index and the BTC funding rate on the active exchange?"*
- *"Analyze the 1h market structure and send a brief summary to my Telegram."*
- *"Create a price alert on the current chart 2% above market with Telegram forwarding."*
- *"List all active price alerts and pause any alert for ETH-USDT."*
- *"Switch the current chart to BTC/USDT perpetual on an enabled exchange and check the latest price."*
- *"Switch to tab 2 and change layout to Split Vertical."*
- *"Open a new tab for SOL-USDT-SWAP on 4h named 'Solana Watch'."*

:::tip Connect External AI Agents (VS Code, Cursor, Claude)
Want VS Code Copilot, Cursor, Claude Desktop, or Antigravity to control PTView charts directly? See the **[MCP Server & 140-Tool Reference](./mcp-server-and-tools.md)** (`139` HTTP & Copilot / `136` Stdio across 15 domains).
:::
