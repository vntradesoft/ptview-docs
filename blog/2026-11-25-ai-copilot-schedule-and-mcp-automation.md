---
slug: ai-copilot-schedule-and-mcp-automation
title: "Automate Market Monitoring with AI Copilot (/schedule), Telegram & 134 MCP Tools"
authors: [ptview-team]
tags: [ai-automation, workflow]
description: "Connect free cloud or local Ollama AI models to PTView, query charts in plain language, schedule background Telegram scans with /schedule, and bridge external AI coding tools via MCP."
---

Instead of staring at five monitors waiting for RSI to dip or funding rates to flip, let **PtView's AI Copilot** watch your charts and notify you when your exact conditions appear.

Because PTView uses **Bring Your Own Key (BYOK)**, you stay in full control of your AI provider, costs, and privacy — starting at **$0** with Google Gemini's free tier or 100% offline **Ollama** models.

![AI Copilot Live Chart Tool Execution](/img/screenshots/ai-copilot-demo.gif)

<!-- truncate -->

## Step 1: Connect an AI Model in 60 Seconds

1. Open **Tools → AI Settings → AI Accounts** and click **Add Account**.
2. Pick your preferred provider:
   - **Google Gemini** *(Free tier available)*: Generate a key in [Google AI Studio](https://aistudio.google.com/apikey) and choose e.g. `gemini-2.5-flash`.
   - **Ollama (100% Free & Offline)**: Run `ollama serve` locally (`http://localhost:11434/v1`) so zero market questions ever leave your PC.
   - **OpenAI, DeepSeek, OpenRouter, or Anthropic**: Paste your API key and select a model.
3. Click **Test Connection → Save**. You can also add multiple accounts so PTView automatically rotates keys if one hits a `429` rate limit.

*(Need screenshots for creating keys? See the [AI API Keys Setup Guide](/app/ai-api-keys-setup).)*

---

## Step 2: Chat Directly with Your Active Chart (`Ctrl+J`)

Press **<kbd>Ctrl</kbd> + <kbd>J</kbd>** to open **AI Copilot**. By default, **Symbol Lock** and **Timeframe Lock** keep the AI focused on your active chart so you can ask natural questions immediately:

- *"Identify the key support/resistance zones on this 1h chart and draw them as boxes."*
- *"Attach EMA 20, EMA 50, and RSI 14, then summarize momentum."*
- *"Evaluate `@vrvp` (`POC`, `VAH`, `VAL`) and suggest a clean Long/Short R:R setup."*

Need instant inspiration? Click the **`⚡` Quick Ask** button in the chat toolbar for **39 built-in one-click prompts** covering TA, Volume Profile, Bar Replay, Screener/Heatmap, Derivatives (OI & Funding), and Breaking News.

---

## Step 3: Background Monitoring with `/schedule` & Telegram Alerts

Pair **AI Copilot** with a personal **Telegram Bot** (takes ~2 minutes via `@BotFather` — see [Telegram Bot Setup](/app/telegram-bot-setup)) so PTView can run recurring checks in the background:

```text
/schedule every 15m check RSI(14) and funding rate on BTC/USDT and ETH/USDT --notify
```

![Telegram Bot Settings Dialog](/img/screenshots/telegram-bot-dialog.png)

When conditions match, PTView pushes a structured alert straight to your Telegram chat — and can also summarize and forward high-impact **Breaking News** automatically.

---

## Step 4: Connect External AI Agents via Built-In MCP Server

Already working inside **VS Code Copilot**, **Cursor**, **Claude Desktop**, or **Antigravity**? PTView exposes **134 canonical MCP tools** (`133` over HTTP / `130` over bundled **`PTView.Mcp.exe`** Stdio) across 15 domains:

![MCP Server Settings in PTView Workstation](/img/screenshots/mcp-settings.png)

- Read live candles, order books, funding rates, open interest, and Volume Profile.
- Manage chart drawings, indicators, alerts, Crypto Screener, and Market Heatmap.
- Inspect and run **Paper Trading** orders, **Strategy Lab** backtests/Monte Carlo, **24/7 Bot Console** health, and opt-in read-only `exchange_*` portfolio queries.

:::warning Guardrails & Human Approval
By default, AI and MCP operate strictly on public market data, chart annotations, and local Paper Trading. Any non-Paper bot action (`SignalWebhook`, `Testnet`, `Mainnet`) via `execution_manage_bot` always requires explicit **Human Approval** inside the desktop app.
:::

:::tip Explore All 134 MCP Tools
Read the [AI Copilot & Chat Commands Guide](/app/ai-copilot) and [External MCP Server & Tool Reference](/app/mcp-server-and-tools).
:::
