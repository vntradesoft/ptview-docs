---
sidebar_position: 2
title: Release Channels & Packages
---

# Release Channels & Packages

**PtView Workstation is 100% Free and Full-Featured.** Every capability — from multi-chart grids and unlimited indicators to Strategy Lab, Paper Trading, AI Copilot, and the full 140-tool MCP suite — is included out of the box with no account sign-up, no subscription, and no artificial feature paywalls.

PtView Workstation ships as a single unified Windows package with automatic delta updates powered by **Velopack**.

---

## Included Capabilities (100% Free)

:::tip Interactive Feature Previews
Hover over or click any feature name marked with **`GIF`** in the table below to preview an animated walkthrough (automatically matched to your Dark or Light theme).
:::

| Feature / Capability | Included in PtView Workstation (100% Free) |
|---|---|
| **Multi-Exchange Real-Time Feeds** | Supported multi-exchange feeds (`Spot`, `Perpetual`, `Inverse` & `Delivery`; availability varies by region & exchange terms) |
| **Price Target Alerts** | **Unlimited** Price Target Alerts (Chart lines, Toast, Sound & Telegram) |
| **Technical Indicator Alerts** | **Unlimited Indicator Alerts** (3 comparison modes · On Bar Close & Intrabar · 40+ built-in & SDK plugins) |
| **Volume Profile & Position Tool** | **Fixed Range (FRVP), Auto Visible Range (VRVP) & Session Volume Profile (SVP)** + Long/Short Position R:R |
| **Crypto Screener** | **Unlimited simultaneous Screener tabs** (Spot & Perp · multi-timeframe indicators · Saved presets · AI & MCP) |
| **Crypto Market Heatmap** | **Unlimited simultaneous Heatmap tabs** across multiple exchanges & timeframes (`1H`/`4H`/`24H`/`7D` · AI & MCP) |
| **Workspace Tabs** | **Unlimited** workspace tabs |
| **Concurrent Charts per Tab** | Up to **4 charts** (`Single`, `Split`, `1+2`, `2×2` grid layouts with Symbol & Crosshair Sync) |
| **Indicators per Chart** | **Unlimited** active indicators (40+ built-in & custom plugins) |
| **Custom C# SDK Plugins (`PTView.SDK`)** | **Full external Indicator & Strategy plugin hosting** (isolated worker + Hot-Reload) |
| **AI Copilot & ReAct Automation** | **Full ReAct Copilot**, `/schedule` background monitoring & **Multi-Account 429 Failover** |
| **Breaking News & AI Telegram Alerts** | Real-time feeds, AI summaries, Telegram alerts & **Multi-Account AI 429 Rotation** |
| **External MCP Integration** | **Unrestricted 140-tool Read/Write MCP suite** (`139` HTTP / `136` Stdio across 15 domains) |
| **Historical Candle Memory Buffer** | Up to **50,000 bars** per timeframe |
| **Bar Replay Backtesting** | **Full 50,000-bar deep cut** · `0.5×–10×` speed · **Unlimited multi-chart replay** · `@replay` AI Coach · Full MCP |
| **Paper Trading, Order History & Trade Journal** | Up to **10 accounts** · **Unlimited** orders, positions & journal · `50×` leverage · **TP1 + Auto-BE** · **MFE/MAE & CSV** · **50,000-bar** AI/MCP backtest · **Prop-Firm Challenge** & `paper_*` MCP |
| **Strategy Lab & 24/7 Bot Console** | **Single & Multi-Symbol Portfolio Backtest, Grid Optimizer, Walk-Forward, Monte Carlo**, external C# SDK strategy plugins & **Multi-Bot 24/7** (Paper, Webhook & opt-in BYOK subject to regional policy) |
| **Activation & Pricing** | **100% Free** — no license key, sign-up, or credit card required |

---

## Installation Options

### 1. Windows Installer (`PTViewWorkstation-win-Setup.exe`) — Recommended
- Installs into your user profile (`%LocalAppData%\PTViewWorkstation`) with **no Administrator rights required**.
- Creates Desktop and Start Menu shortcuts.
- Enables automatic background delta updates (`~1 MB` patches applied in seconds on restart).
- Keeps your user data separate under `%LocalAppData%\PTView` so updates never overwrite workspaces.

### 2. Portable Archive (`PTViewWorkstation-win-Portable.zip`)
- Self-contained archive for USB drives or locked-down corporate PCs.
- Extract to any folder and run **`PTView.Desktop.exe`**.
- Stores settings, cache, and workspaces inside `<ExtractedFolder>\data\`.

---

## Update Channels: Stable vs. Beta

```mermaid
flowchart TD
    Feed["GitHub Releases (Velopack Feed)"] --> Stable["Stable Channel<br/>Tested production milestones (e.g. v0.7.0)"]
    Feed --> Beta["Beta Channel<br/>Early-access features & AI previews (e.g. v0.7.1-beta.1)"]
    Stable --> Auto["Background Delta Update (~1 MB)"]
    Beta --> Auto
```

- **Stable Channel**: Thoroughly tested production releases recommended for daily live analysis.
- **Beta Channel**: Early-access releases with the latest features, AI Copilot upgrades, and UI refinements.

### Switching Update Channels
1. Open **Settings** (<kbd>Ctrl</kbd> + <kbd>P</kbd>).
2. Select **Updates** in the left sidebar.
3. Choose **Stable** or **Beta** under **Update Channel**, then click **Check for Updates Now**.

:::tip Safe Channel Switching
When switching from **Beta** back to **Stable**, keep **Allow channel downgrade** enabled in **Settings → Updates** so Velopack can install the latest Stable build cleanly without touching your data.
:::
