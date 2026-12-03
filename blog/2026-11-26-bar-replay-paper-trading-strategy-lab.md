---
slug: bar-replay-paper-trading-strategy-lab
title: "Test Your Strategy Before Risking Capital: Bar Replay, Paper Trading & Strategy Lab v2"
authors: [ptview-team]
tags: [backtesting, workflow]
description: "Practice candle-by-candle with zero-lookahead Bar Replay, manage simulated trades and Prop-Firm Challenges in Paper Trading, and validate systematic rules at 60 FPS in Strategy Lab v2."
---

Every trader has had an idea that *looked* obvious in hindsight — until real-time candles tested their patience and stop-loss placement.

**PtView Workstation** gives you three progressive ways to test discretionary skills and systematic strategies **100% locally with zero capital at risk**, before you ever consider live execution.

![Bar Replay Execution Practice](/img/screenshots/bar-replay-demo.gif)

<!-- truncate -->

## 1. Discretionary Muscle Memory: Bar Replay (`Alt+R`)

Press **<kbd>Alt</kbd> + <kbd>R</kbd>** on any chart to jump back in time and practice reading price action without seeing future candles:

- **Zero-Lookahead Cutting**: Candles, indicators, and Volume Profile (`FRVP` / `VRVP`) recalculate strictly up to the replay bar — no future highs or lows leak onto the screen.
- **Smooth Controls**: Scrub along the timeline slider, step **`-1` / `+1` bar**, or play continuously from **`0.5×` to `10×`** speed.
- **Ask `@replay` AI Coach**: Stumped at a decision point? Mention `@replay` in **AI Copilot** (<kbd>Ctrl</kbd> + <kbd>J</kbd>) to discuss what the market structure looks like *at that exact historical candle*.

---

## 2. Realistic Execution & Prop-Firm Drills: Paper Trading (`Ctrl+Shift+T`)

![PTView Paper Trading Dock and Order Panel](/img/screenshots/paper-trading-workspace.png)

Open the **Right-Dock Paper Order Panel** (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>T</kbd>) and bottom **Paper Trading & Journal** desk to simulate real order execution:

- **Three Isolated Account Modes**:
  - **Live Paper (`$10,000`)** running against real-time multi-exchange feeds.
  - **Replay Backtest (`$10,000`)** that activates automatically during Bar Replay — and even **rewinds your balance, orders, and positions safely** if you step backward!
  - **Prop-Firm Challenge Accounts (`🏆 Prop Challenge`)** enforcing real evaluation rules (**`8%` Profit Target**, **`5%` Max Daily Loss**, **`10%` Max Total Drawdown**, **`4` Min Trading Days**, **`2%` Max Risk/Trade**).
- **Spot vs. Perpetual Parity & Risk-% Sizing**: Enter your Stop Loss and desired **Risk %** (e.g., `1%`), toggle quantity units anytime between **`[Asset | Quote | Cont]`**, or launch a simulated order in 1 click directly from a **Long/Short Position (`R:R`)** box on the chart.
- **Visual Trade Overlays**: Drag SL/TP lines directly on the chart, use inline **`[BE]`**, **`[50%]`**, and **`[×]`** pills, and inspect exact dashed **Entry → Exit connecting lines** with hover PnL cards.
- **Monthly PnL Heatmap Calendar & Trade Journal**: Tag setups and mindset (`Disciplined`, `FOMO`, `Revenge`), track `MFE/MAE`, and review daily PnL patterns in the **Analytics** tab.

![Paper Trading Analytics and Monthly Calendar](/img/screenshots/paper-trading-analytics.png)

---

## 3. Systematic Backtesting & Optimization: Strategy Lab v2 (`Ctrl+Shift+B`)

When you want to test a rule-based system across months or years of candles without manual clicking, press **<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>B</kbd>** to launch **Strategy Lab v2** in its own dedicated window:

![Strategy Lab 60fps Visual Playback](/img/screenshots/strategy-lab-visual-playback.png)

- **Realistic Execution Modeling**: Keep **Bar Magnifier (4-Tick)** and **Next-Bar Open Fill** enabled to simulate intrabar SL/TP order accurately without close-price bias, backed by **200 automatic warmup bars** before your chosen date range (`7D`, `1M`, `3M`, `6M`, `1Y`, `YTD`, or `Custom`).
- **60 FPS Visual Backtest Playback**: Watch every entry, stop, target, and Balance/Equity + Buy & Hold curve unfold candle-by-candle (`0.5×` to `50×`), or jump directly from trade to trade with **Auto-Pause on Trade**.
- **Institutional Validation Tools**: Run **Grid Search & Walk-Forward Optimization**, **Seeded Monte Carlo** stress tests, and **Multi-Symbol Portfolio** backtests — then click **`Deploy to Bot...`** when you're ready to forward-test in **Bot Console** (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>E</kbd>).

:::info Safe by Default
Paper Trading and Strategy Lab never require exchange API keys. Outbound webhooks and optional local DPAPI **BYOK Exchange Execution** live separately inside **Bot Console**, stay **OFF by default**, and always enforce Zero-Withdraw verification and Human Approval.
:::

:::tip Read the Full Guides
Check out the [Paper Trading & Prop Challenge Guide](/app/paper-trading-and-journal) and [Strategy Lab & 24/7 Bot Console Guide](/app/strategy-lab-and-bot-worker).
:::
