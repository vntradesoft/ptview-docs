---
sidebar_position: 8
title: Worker Terminal Console & CLI
---

# Worker Terminal Console & CLI

In addition to the visual **Bot Console** window, PTView includes a lightweight **Worker Terminal Console & CLI** (`PTView.ExecutionWorker.exe`) so you can start, monitor, and control 24/7 trading bots directly from Windows Terminal or PowerShell—with zero desktop UI overhead.

```mermaid
flowchart LR
    U["Trader / Terminal"] -->|"Interactive REPL<br/>ptview>"| W["PTView.ExecutionWorker.exe<br/>(24/7 Strategy Engine)"]
    C["Second Terminal / Script"] -->|"Remote CLI<br/>ctl status / watch / panic"| W
    D["PTView Desktop<br/>(Bot Console UI)"] <-->|"Attach / Detach anytime"| W
```

:::info Non-Custodial & Governed by Your Settings
- Every bot started from the Terminal Console uses the exact same safety rules, local encrypted credential vault, and risk limits configured in **PTView Desktop → Options → Strategy & Execution**.
- **Paper** simulation works out of the box with zero risk; **Webhook**, **Testnet**, and **Mainnet** channels remain protected by your opt-in settings.
:::

---

## 1. Opening Worker Terminal Console

You can launch the console in two ways:

1. **From PTView Desktop**: Open **File → Worker Terminal Console (CLI)...** or **Tools → Worker Terminal Console (CLI)...**.
   - If the background worker is not yet running externally, PTView opens a fresh **Interactive Terminal Console** window.
   - If an external worker is already active, PTView opens a live **`ctl watch`** dashboard attached directly to it.
2. **Directly from Windows Terminal / PowerShell**:
   ```powershell
   PTView.ExecutionWorker.exe
   ```

---

## 2. Three Operating Modes

| Mode | Command | Best For |
|---|---|---|
| **Interactive Console** *(default)* | `PTView.ExecutionWorker.exe` | Running bots in a live terminal with an interactive `ptview>` prompt and `watch` dashboard. |
| **Remote CLI (`ctl`)** | `PTView.ExecutionWorker.exe ctl <command>` | Querying status, viewing logs, or stopping bots from another terminal window or script without starting a new worker. |
| **Headless Background** | `PTView.ExecutionWorker.exe --headless` | Silent 24/7 background operation (logs written to `%LocalAppData%\PTView\logs\Execution\`). |

---

## 3. Interactive Console Commands (`ptview>`)

Once the banner appears, type any command at the `ptview>` prompt:

### Inspection & Discovery
| Command | Description |
|---|---|
| `help` | Show all available commands and options. |
| `status` | Display worker PID, uptime, active bot count, total Paper PnL, kill-switch status, and health metrics. |
| `bots` | List all running, paused, or stopped bots with channel, market, bar count, open positions, and realized/unrealized PnL. |
| `strategies` | List all built-in and custom plugin strategies available on your machine. |
| `creds` | List saved local Exchange API key profiles (alias, ID, exchange, environment—secrets are never printed). |
| `webhooks` | List saved local Webhook profiles (alias, ID, exchange, formatter). |
| `positions [botId]` | Show open positions across all bots or a specific bot. |
| `logs [botId] [limit]` | Show recent runtime logs (default: 30 rows, max: 500). |
| `health [limit]` | Show execution latency, order success rate, feed lag, and recent redacted audit logs. |
| `watch [seconds]` | Open a live auto-refreshing terminal dashboard (default: every 2 seconds). Press <kbd>Q</kbd> or <kbd>Esc</kbd> to return to the prompt. |

### Starting & Controlling Bots
All 4 execution channels (`paper`, `webhook`, `testnet`, `mainnet`) are supported via `start`:

```text
start <strategyId> <symbol> [options]
start --file <bot-spec.json>
```

| Option | Values / Default | Description |
|---|---|---|
| `--channel`, `-c` | `paper` *(default)*, `webhook`, `testnet`, `mainnet` | Target execution channel. |
| `--exchange`, `-e` | `Binance` *(default)*, `Bybit`, `OKX`, ... | Exchange name. |
| `--market`, `-m` | `perp` *(default)*, `spot`, `coinm` | Market type (`LinearPerpetual`, `Spot`, `InversePerpetual`). |
| `--tf` | `15m` *(default)*, `1m`, `5m`, `1h`, `4h`, `1d` | Strategy candle timeframe. |
| `--alloc` | `1000` *(default)* | Isolated capital allocation in USD. |
| `--lev` | `3` *(default)* | Leverage multiplier. |
| `--name` | *(auto)* | Custom display label for the bot. |
| `--cred` | `<profileId or alias>` | Saved API key profile ID or alias (for `testnet` / `mainnet`). |
| `--webhook` | `<url or profileId>` | Webhook URL or saved Webhook profile ID/alias (for `webhook`). |
| `--formatter` | `<formatterId>` | Optional webhook payload formatter override. |

#### Quick Examples
```powershell
# 1. Start a Paper bot on Binance BTCUSDT 15m
start PTView.Strategy.EmaTrendPullback BTCUSDT --channel paper --tf 15m --alloc 1000 --lev 3

# 2. Start a Webhook signal bot using a saved webhook profile alias
start PTView.Strategy.SuperTrendMomentum ETHUSDT --channel webhook --webhook MyOkxSignal

# 3. Start a Testnet bot using a saved API profile alias
start PTView.Strategy.BollingerMeanReversion SOLUSDT --channel testnet --exchange Bybit --cred BybitDemo

# 4. Start a bot from a saved JSON specification file
start --file C:\Bots\btc-trend.json
```

#### Lifecycle & Emergency Controls
| Command | Description |
|---|---|
| `pause <botId>` | Pause a running bot (supports short ID prefix or display name prefix). |
| `resume <botId>` | Resume a paused bot. |
| `stop <botId>` | Stop and remove a bot. |
| `close <botId> <positionId>` | Manually close a specific open position. |
| `panic [reason]` | **PANIC STOP ALL** active bots immediately. |
| `clear` | Clear the terminal screen. |
| `exit` / `quit` | Gracefully stop the worker and exit (or press <kbd>Ctrl</kbd> + <kbd>C</kbd>). |

---

## 4. Remote CLI (`ctl`) & JSON Automation

Open a second PowerShell or Windows Terminal window to inspect or control a running worker without interrupting it:

```powershell
# Quick status check
PTView.ExecutionWorker.exe ctl status

# Machine-readable JSON output for scripts or monitoring
PTView.ExecutionWorker.exe ctl bots --json
PTView.ExecutionWorker.exe ctl positions --json
PTView.ExecutionWorker.exe ctl logs --limit 50 --json

# Live refreshing terminal dashboard
PTView.ExecutionWorker.exe ctl watch --interval 2

# Control running bots remotely
PTView.ExecutionWorker.exe ctl pause bot-a1b2
PTView.ExecutionWorker.exe ctl resume bot-a1b2
PTView.ExecutionWorker.exe ctl stop bot-a1b2

# Emergency kill-switch or graceful worker shutdown
PTView.ExecutionWorker.exe ctl panic "High volatility pause"
PTView.ExecutionWorker.exe ctl shutdown
```

:::tip Custom Pipe Name
If you run multiple isolated worker instances, pass `--pipe <custom-name>` to both the worker host and `ctl` commands (default: `PTView.ExecutionWorker.v1`).
:::

---

## 5. Background 24/7 Mode & Exiting PTView Completely

When **Keep 24/7 Strategy Worker running in Windows System Tray** is enabled in **PTView Desktop** and at least one bot is active:

- **Clicking `[X]` on the main window**: Minimizes PTView cleanly to the Windows System Tray (check the overflow arrow `^` on Windows 11) so your bots keep running uninterrupted.
- **Exiting completely**: Use **File → Exit** in the main menu, or right-click the **PTView System Tray icon → Stop Worker & Exit PTView**. PTView safely stops active bots, saves your workspace, and exits cleanly within a few seconds.
- **Windows Shutdown / Sign-Out**: PTView automatically detects OS shutdown and exits cleanly without blocking Windows.

:::info Related Guide
For visual backtesting, 60fps replay, and multi-bot live charts, see [Strategy Lab & 24/7 Bot Console](/app/strategy-lab-and-bot-worker).
:::
