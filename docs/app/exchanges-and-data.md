---
sidebar_position: 2
title: Exchanges & Market Data
---

# Multi-Exchange Market Data

PTView connects directly from your workstation to **multiple supported cryptocurrency exchanges** via `CryptoClients.Net` to stream real-time candlesticks, 24h tickers, and order book depth using **public market endpoints by default**.

---

## Multi-Exchange Coverage & Regional Availability

PTView comes pre-configured with public exchange connectors for **Spot**, **Perpetual (`PERP`)**, **Inverse**, and **Delivery Futures (`FUTURES`)** contracts. Depending on **regional laws, regulatory compliance rules, and each exchange's terms of service**, active exchanges and contract categories may be enabled, restricted, or paused dynamically via signed Remote Care manifests, and you can toggle active items anytime in **Setup Wizard** or **Settings → Exchanges**:

| Market Coverage | Availability |
|---|---|
| **Spot / Perpetual / Inverse / Delivery** | Enabled per supported exchange according to regional regulations, exchange policies, and your settings |

*Note: PtView Workstation is independent software and is not affiliated with or endorsed by any third-party exchange. See [Terms of Use](../legal/terms-of-use.md) for details.*

---

## How PTView Streams Data (Unified Ticker & Stream Sharing)

Instead of opening separate WebSocket connections or redundant API polls for every panel, PTView shares one multiplexed candle stream and one unified live ticker feed across charts, Market Watch, Personal Watchlist, and Price Target Alerts:

```mermaid
flowchart TD
    Ex["Supported Public Exchange WebSockets & REST APIs"] --> Hub["Shared Stream & Ticker Hub<br/>(Deduplicated Subscriptions & Rate-Limit Protection)"]
    Hub --> C1["Chart Panes<br/>(Candles & Live Ticks)"]
    Hub --> PW["Personal Watchlist<br/>(Multi-Exchange Saved Lists)"]
    Hub --> MW["Market Watch Grid<br/>(Active Exchange Quotes)"]
    Hub --> PA["Price Target Alerts<br/>(Instant Cross Monitoring)"]
```

- **Zero Duplicate Bandwidth**: Monitoring the same symbol across charts, **Personal Watchlist**, **Market Watch**, and **Price Alerts** reuses a single live feed without extra WebSocket connections or rate-limit spikes.
- **Automatic Gap Recovery**: If your Wi-Fi or VPN drops briefly, PTView automatically detects missing candles and backfills them via REST when reconnected.

---

## Personal Watchlist, Market Watch & Quick Symbol Search

![Personal Watchlist Panel](/img/screenshots/personal-watchlist.png)

- **Personal Watchlist (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>L</kbd>)**: Build custom lists containing symbols from multiple exchanges and market types side by side. Changing the active exchange on the toolbar switches **Market Watch** and charts while keeping all your personal watchlists completely intact. Right-click any chart canvas or Market Watch row and choose **Add to Watchlist ▶** to organize pairs effortlessly.

![Market Watch Panel](/img/screenshots/marketwatch-navigator.png)

- **Market Watch (<kbd>Ctrl</kbd> + <kbd>M</kbd>)**: Automatically stays synced with the exchange selected on the Main Toolbar. Filter by **Favorites (`★`)**, market type (showing only market types supported and enabled for the active exchange, such as **SPOT**, **PERP**, **INVERSE**, or **FUTURES**), or click the search icon to filter pairs instantaneously without interrupting live market updates.
- **Favorite Symbols (`★`)**: Star any pair directly in **Market Watch** or **Quick Symbol Search (<kbd>Ctrl</kbd> + <kbd>K</kbd>)** (or **right-click → Toggle Favorite**). Starred pairs pin to the top of Market Watch and automatically stay synced with your **Default Watchlist**.
- **Right-Click Actions**: Open any pair in the active chart or in a new chart tab, toggle favorites, copy ticker symbol, or customize visible columns (`Last`, `24h %`, `24h High`, `24h Low`, `24h Vol`, `Exchange`).
- **Quick Symbol Search (<kbd>Ctrl</kbd> + <kbd>K</kbd>)**: Jump to any pair across all enabled exchanges without leaving the chart. Star favorite symbols inline without closing the popup, or toggle the `★` filter to show only your favorites. Market type filter pills automatically adapt as you switch exchanges.

![Quick Symbol Search](/img/screenshots/symbol-search.png)

---

## Configure Market Types Per Exchange & Network Proxy

1. Open **Settings** (<kbd>Ctrl</kbd> + <kbd>P</kbd>) → **Exchanges**.
2. Toggle which exchanges appear in Market Watch and Quick Search.
3. Directly under each exchange row, check or uncheck individual market types (**SPOT**, **PERP**, **INVERSE**, **FUTURES**). Each exchange only displays the market types it natively supports (for instance, Spot-only exchanges show `SPOT`, while derivatives-only exchanges show perpetual/inverse options).
4. Optionally use the four **Trading Instruments** checkboxes below to quickly toggle a market category across all exchanges that support it, then click **Save**.
5. If your network blocks certain exchanges, scroll to **Network Proxy**, enable **HTTP / SOCKS5 Proxy**, enter Host & Port, and click **Save** (applies immediately without restart).

:::note Temporary Maintenance Locks
If a specific market type on an exchange appears as `(Locked)` in **Settings → Exchanges** or shows a maintenance notice badge, it is temporarily paused via Remote Care. Already-open chart tabs remain visible so you keep your drawings, while new searches and Market Watch lists temporarily hide that market category until service resumes.
:::

:::tip Public Market Data by Default — Optional Local DPAPI BYOK Vault
Viewing live candlesticks, order books, funding rates, and open interest uses **public exchange endpoints with no API keys required**. For advanced users who voluntarily opt into **Bot Console** execution (`Testnet/Demo` or `Mainnet`) or read-only `exchange_*` MCP portfolio inspection, PTView offers an opt-in **Local BYOK Vault** encrypted via **Windows DPAPI** (`CurrentUser` scope) with mandatory **Zero-Withdraw** verification and **Human Approval** for non-Paper bot actions. Neither exchange keys, AI API keys, nor Telegram tokens ever leave your PC to PTView servers.
:::
