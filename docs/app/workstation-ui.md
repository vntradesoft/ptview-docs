---
sidebar_position: 1
title: Workstation UI & Chart Navigation
---

# Workstation UI & Chart Navigation

PtView Workstation is organized into clear, customizable zones modeled after professional trading terminals. Every panel can be toggled, resized, or restored automatically between sessions.

![PtView Full Workstation Layout](/img/screenshots/workstation-main.png)

---

## 1. Top Menu Bar & Main Toolbar

![Menu Bar and Main Toolbar](/img/screenshots/menu-and-toolbar.png)

### Top Menu Bar
| Menu | What's Inside |
|---|---|
| **File** | New Workspace Tab (<kbd>Ctrl</kbd> + <kbd>T</kbd>), **Crypto Screener** (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>F</kbd>), **Market Heatmap** (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>H</kbd>), **Strategy Lab** (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>B</kbd>), **Bot Console 24/7** (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>E</kbd>), Add Chart Pane (<kbd>Ctrl</kbd> + <kbd>N</kbd>, with 5 Split Layouts <kbd>Alt</kbd> + <kbd>1..5</kbd>), Close Tab (<kbd>Ctrl</kbd> + <kbd>W</kbd>), Close Chart Pane (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>W</kbd>), Save Workspace (<kbd>Ctrl</kbd> + <kbd>S</kbd>), Load Workspace (<kbd>Ctrl</kbd> + <kbd>O</kbd>), Exit (<kbd>Alt</kbd> + <kbd>F4</kbd>) |
| **View** | Toggle **Personal Watchlist** (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>L</kbd>), **Market Watch** (<kbd>Ctrl</kbd> + <kbd>M</kbd>), **Navigator** (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>N</kbd>), **Data Window** (<kbd>Ctrl</kbd> + <kbd>D</kbd>), **AI Copilot** (<kbd>Ctrl</kbd> + <kbd>J</kbd>), **Breaking News** (<kbd>Ctrl</kbd> + <kbd>B</kbd>), **Price Alerts** panel, **Zen Mode** (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>Z</kbd>), Fullscreen (<kbd>F11</kbd>) |
| **Insert** | Quick Indicator Search (<kbd>Ctrl</kbd> + <kbd>I</kbd>), Drawing Tools |
| **Charts** | Timeframe submenu, Chart Type (`Candlestick` / `Bar` / `Line`), **Box Zoom** (<kbd>Alt</kbd> + Drag), Undo Zoom (<kbd>Alt</kbd> + <kbd>Z</kbd>), Zoom In/Out/Reset |
| **Tools** | **AI Settings**, **Screenshot** (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd>), **Options / Settings** (<kbd>Ctrl</kbd> + <kbd>P</kbd>) |
| **Help** | Keyboard Shortcuts (<kbd>F1</kbd>), **Documentation**, **PTView.SDK**, Open Logs Folder, Export Diagnostics `.zip`, **View License**, **Privacy Statement**, **Check for Updates... / Restart to Update**, About |

### Main Toolbar (Left to Right)
1. **Exchange Selector & Notice Chip**: Switch between available cryptocurrency exchanges enabled in Settings (automatically syncs **Market Watch** and the active chart). When an active regional or exchange restriction applies, a compact warning chip appears right beside the selector, while global operational notices surface as persistent **Remote Care** toasts without taking layout space.
2. **Quick Symbol Button (<kbd>Ctrl</kbd> + <kbd>K</kbd>)**: Shows active pair + `Spot`/`Perp` badge. Click to search across all enabled exchanges, star (`★`) favorite pairs inline without closing the popup, or toggle the `★` filter to view favorites only.
3. **Timeframe Cluster**: One-click intervals (`1m`, `5m`, `15m`, `30m`, `1h`, `4h`, `1d`) plus the `v` dropdown to pin custom timeframes (`3m`, `2h`, `6h`, `12h`, `3d`, `1w`, etc.).
4. **Chart Type Selector**: Toggle between **Candlestick**, **OHLC Bar**, and **Line** charts.
5. **Indicators Button (<kbd>Ctrl</kbd> + <kbd>I</kbd>)**: Open the Quick Indicator Search popup.
6. **Replay Button (<kbd>Alt</kbd> + <kbd>R</kbd>)**: Enter **Bar Replay (Historical Backtesting Mode)** — click any candle on the chart (or right-click a bar and choose **Replay From Here**) to cut future history and step forward/backward bar-by-bar (`-1` / `+1`) or auto-play at `0.5×` to `10×` speed while all indicators and Volume Profile (`VRVP`/`SVP`) update with zero future lookahead.
7. **Zoom Controls**: **Box Zoom** (<kbd>Alt</kbd> + Drag), **Zoom In** (<kbd>Ctrl</kbd> + <kbd>+</kbd>), **Zoom Out** (<kbd>Ctrl</kbd> + <kbd>-</kbd>), and **Reset Auto-Fit** (<kbd>Ctrl</kbd> + <kbd>0</kbd>).
8. **Multi-Chart Layout Switcher**: Add pane (`+` / <kbd>Ctrl</kbd> + <kbd>N</kbd>) and switch between **Single** (<kbd>Alt</kbd> + <kbd>1</kbd>), **Split Vertical** (<kbd>Alt</kbd> + <kbd>2</kbd>), **Split Horizontal** (<kbd>Alt</kbd> + <kbd>3</kbd>), **3 Charts** (<kbd>Alt</kbd> + <kbd>4</kbd>), and **Grid 2×2** (<kbd>Alt</kbd> + <kbd>5</kbd>).
9. **Strategy Lab, Bot Console & Quick Actions**: Launch **Strategy Lab** (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>B</kbd>) and **Bot Console 24/7** (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>E</kbd>, displaying a live green running-bot status pill whenever bots are active), alongside **Snapshot Camera** (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd>) and **Settings** (<kbd>Ctrl</kbd> + <kbd>P</kbd>). When viewing a **Crypto Screener** or **Market Heatmap** tab, chart controls cleanly hide and are replaced on the left by a module badge and **Back to Chart** button.

---

## 2. Dual Vertical Rails: Left Dock & Unified Right Utility Dock

PtView surrounds your workspace with two slim icon-only vertical rails (**compact 36×36 square icon buttons** with hover tooltips) so side panels open smoothly at full height without crowding charts:

- **Left Vertical Tab Rail (`Watchlist`, `Market`, `Navigator`)**: Click any left-rail icon button to open that panel across the **full height** of the left dock, or click the active button again to collapse the left dock neatly back to the rail.
- **Right Vertical Activity Rail**:
  - **Top Zone (Unified Single-Slot Right Dock)**: Switch seamlessly between **AI Copilot** (<kbd>Ctrl</kbd> + <kbd>J</kbd>), **Price Alerts** (with active alert count badge), and the dedicated **Paper Order Panel** (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>T</kbd>) inside one shared column *(or pop AI Copilot out into its own window)*.
  - **Bottom Zone**: Toggle **Paper Trading & Trade Journal** (6-sub-tab bottom dock hosting live/replay positions, working orders, order history, MFE/MAE journal, 3-mode analytics & monthly PnL heatmap calendar, and interactive guide), **Breaking News** (<kbd>Ctrl</kbd> + <kbd>B</kbd>, with unread count badge synced with the status bar), and **Zen Mode** (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>Z</kbd>) to collapse all surrounding docks for maximum chart space—press again to restore your exact panel layout and custom sizes.
- **Chart-Scoped Data Window Toggle (<kbd>Ctrl</kbd> + <kbd>D</kbd>)**: Located directly on the **Workspace Tab Strip** beside Heatmap, **Data Window** docks right beside the chart pane so you can inspect live OHLCV and indicator readouts simultaneously alongside AI Copilot, Price Alerts, or the Paper Order Panel.

### Personal Watchlist (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>L</kbd>)

![Personal Watchlist Panel](/img/screenshots/personal-watchlist.png)

- **Exchange-Independent Multi-Asset Tracking**: Monitor **Spot**, **Perpetual**, **Inverse**, and **Delivery Futures** pairs from **OKX, Binance, Bybit, BingX**, and other enabled exchanges side by side in the same list. Switching the toolbar exchange will **never** clear or overwrite your personal watchlists.
- **Create & Organize Multiple Lists**: Use the watchlist dropdown and **`⋮`** menu to **New Watchlist**, **Rename Watchlist**, **Set as Default Watchlist**, **Move Up/Down**, or **Delete Watchlist**.
- **Four Fast Ways to Add Symbols**:
  1. Click **`+`** in the Watchlist toolbar to search across all enabled exchanges and add pairs in one click.
  2. Click the **`★`** star icon in **Market Watch** (or **Quick Symbol Search** <kbd>Ctrl</kbd> + <kbd>K</kbd>) to add or remove pairs in your **Default Watchlist**.
  3. **Right-click** any row in **Market Watch → Add to Watchlist ▶** to send it to a specific list.
  4. **Right-click** directly on any open **Chart → Add to Watchlist ▶** to toggle the active pair in any personal watchlist.
- **Drag-and-Drop & Custom Order**: Drag any row up or down to arrange pairs in your preferred order. Clicking column headers (**Symbol**, **Last**, **24h %**, etc.) sorts temporarily, and you can choose **Right-click → Restore Custom Order** anytime to return to your saved drag-and-drop sequence.
- **Instant Chart & Alert Actions**: **Double-click** a symbol to load it on the active chart (<kbd>Ctrl</kbd> + Double-click or **Right-click → Open in New Tab / New Pane**), or **Right-click → Create Price Alert...** with the exact exchange, market type, and live price pre-filled.

### Market Watch (<kbd>Ctrl</kbd> + <kbd>M</kbd>)

![Market Watch Panel](/img/screenshots/marketwatch-navigator.png)

- **Synced Exchange & Market Filters**: Displays all active instruments on the exchange selected in the top-left **Exchange Selector** (shown as the badge beside the **Market** tab). Filter by **Favorites (`★`)** or market type (**ALL**, **SPOT**, **PERP**, **INVERSE**, **FUTURES**).
- **Favorite Symbols (`★`) & Watchlist Integration**: Click the star icon on any row (or **right-click → Toggle Favorite**) to pin pairs to the top of Market Watch and sync them automatically with your **Default Watchlist** and **Quick Symbol Search (<kbd>Ctrl</kbd> + <kbd>K</kbd>)**. Or use **Right-click → Add to Watchlist ▶** to file a pair into any custom list.
- Click the magnifying glass icon to filter pairs instantaneously without interrupting live market streams.
- Displays **Last Price**, **24h % Change** (with live green/red tick updates), and optional 24h High, Low, and Volume columns (right-click any row or header to toggle visible columns).
- **Double-click** any row to open it in the active chart, or **right-click → Open in New Tab / Open in New Pane**.

### Navigator (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>N</kbd>)
- Browse all **40+ built-in indicators** and installed custom `PTView.SDK` plugins organized by category (**Trend**, **Oscillators**, **Volatility**, **Volume**, **Bill Williams**).
- **Double-click** or **right-click → Attach to Active Chart** to add an indicator immediately.

---

## 3. Chart Canvas, Zoom & Data Window

![Chart Zoom and Data Window](/img/screenshots/chart-zoom.png)

### Smooth Chart Zoom & Axis Controls
- **Mouse Wheel**: Zoom horizontally in/out centered on your cursor.
- **Drag Price Axis (Right)**: Stretch or compress vertical price scaling; double-click the price axis (or click `A`) to return to **Auto-Fit**.
- **Drag Time Axis (Bottom)**: Stretch or compress candle spacing horizontally.
- **Box Zoom (<kbd>Alt</kbd> + Drag)**: Click the Box Zoom button (or hold <kbd>Alt</kbd> and drag a rectangle) to zoom straight into a specific price/time zone. Press <kbd>Alt</kbd> + <kbd>Z</kbd> to step back or <kbd>Ctrl</kbd> + <kbd>0</kbd> to reset.
- **Multi-Touch Gestures (Touchscreens)**: Pinch with two fingers to zoom horizontally, swipe to pan the chart or drag axes with smooth inertia, and double-tap on the chart or price axis to reset/auto-fit.

### Data Window (<kbd>Ctrl</kbd> + <kbd>D</kbd>)
- Docks beside your chart to display exact values at the cursor position: **Open**, **High**, **Low**, **Close**, **Volume**, plus real-time numerical outputs for every active indicator line.

### Bar Replay Backtesting Mode (<kbd>Alt</kbd> + <kbd>R</kbd>)

![Bar Replay Interactive Backtesting Workflow](/img/screenshots/bar-replay-demo.gif)

- **Zero-Lookahead History Cut**: Click **Replay** on the main toolbar (or press <kbd>Alt</kbd> + <kbd>R</kbd>), hover any bar on the chart to preview the cyan cut line, and click to slice off future candles — or **right-click any candle → Replay From Here** directly.
- **Draggable Dock & Timeline Scrubber**: Grab the **`::` drag grip** (or bar header) on the floating **REPLAY** dock to move it anywhere over the chart (double-click the grip to reset position), drag or click the **timeline scrubber slider** below the controls to jump smoothly across bars, and click the **`1× ▾`** speed pill to fine-tune playback continuously from `0.5×` to `10×` via slider or quick presets.
- **Synchronized Playback & Indicators**: Step backward (`-1`), forward (`+1`), or auto-play at `0.5×` to `10×` speed from the floating **REPLAY** dock at the bottom of the chart. All attached indicators (`EMA`, `RSI`, `MACD`, etc.) and Volume Profile overlays (`VRVP` / `SVP`) advance strictly bar-by-bar with no future leakage, while real-time ticks buffer silently in the background until you click **Exit**.
- **AI Blind Backtest Coach**: Use `/replay` or mention `@replay` inside AI Copilot to evaluate setups strictly at the replay cutoff bar.

![Bar Replay Control Dock and Active Chart Replay](/img/screenshots/bar-replay.png)

:::tip Deep History & Multi-Chart Replay
Bar Replay supports deep history cutting across up to **50,000 bars**, playback speeds from **`0.5×` to `10×`**, and **synchronized multi-chart Bar Replay** across tabs and split panes.
:::

### Automatic Workspace Persistence & Multi-Tab Workspaces
- **Workspace Tabs**: Organize your trading into unlimited tabs (e.g., `BTC MTF`, `Altcoin Watch`).
  - Click **`+`** on the right of the tab bar (or press <kbd>Ctrl</kbd> + <kbd>T</kbd>, or **<kbd>Ctrl</kbd> + Double-click** a pair in **Market Watch**) to open a new tab.
  - **Double-click** a tab header to rename it inline (<kbd>Enter</kbd> to save, <kbd>Esc</kbd> to cancel), **middle-click** an unpinned tab to close it quickly, **drag and drop** (or press <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>PgUp</kbd>/<kbd>PgDn</kbd>) to reorder tabs, or **right-click** a tab header (or click the **Tab Actions** menu) for **Pin / Unpin Tab**, **Rename Tab**, **Duplicate Tab**, **Close Others**, **Close Tabs to the Left/Right**, **Close All Tabs**, and **Reopen Closed Tab** (<kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>T</kbd>). Pinned tabs stay grouped on the left and are protected from accidental or bulk closing.
- **Per-Tab Symbol & 2D Crosshair Sync**: When a tab displays 2–4 charts, two square icon toggles appear on the right of the tab bar (also available in the tab right-click menu):
  - **Sync Symbol (Link icon)**: Changing a symbol in one pane automatically updates all other panes in the same tab while **keeping each pane's timeframe and indicators** intact — ideal for multi-timeframe analysis (`1D / 4H / 1H / 15m`). Leave it off to view different symbols independently in the same tab.
  - **Sync Crosshair (Reticle icon)**: Hovering on one pane synchronizes the **vertical time line** across all panes in the tab, plus the **horizontal price line** across panes viewing the same symbol.
- **Automatic Persistence**: All open tabs, multi-chart grid layouts, sync toggles, symbols, timeframes, indicators, and drawing objects are saved automatically and restored on your next launch.
- Switch between **4 built-in themes** (**Dark**, **Midnight OLED**, **CyberNavy**, **Light**) anytime in **Settings → Appearance**.
