---
sidebar_position: 4
title: Drawing Tools & Annotations
---

# Drawing Tools & Chart Annotations

PTView includes a full suite of interactive drawing tools on the **left Drawing Toolbar** so you can mark trendlines, order blocks, Fibonacci levels, and trade notes directly on the chart.

![Drawing Toolbar and Chart Workspace](/img/screenshots/drawing-tools.png)

---

## 1. Toolbar Controls & Quick Helpers

Press <kbd>Alt</kbd> + <kbd>D</kbd> anytime to show or hide the Drawing Toolbar. When you click any existing drawing on the chart, a **Floating Drawing Mini-Bar** pops up for 1-click color, thickness, line pattern, lock, or delete adjustments.

| Tool Icon / Control | Purpose |
|---|---|
| **Crosshair** | Default cursor mode with synchronized price/time crosshair |
| **Trend & Lines** | Trend Line, Ray, Extended Line, Horizontal Line, Vertical Line, Trend Angle |
| **Fibonacci** | Fibonacci Retracement, Fibonacci Extension, Fibonacci Time Zones |
| **Zones & Shapes** | Rectangle Zone (Order Blocks / FVG), Ellipse, Triangle |
| **Text & Notes** | Text Annotation, Emoji Markers (`🚀`, `⚠️`, `🎯`), Arrow |
| **Long / Short Position** | Interactive Risk/Reward (`R:R`) setup boxes with Take Profit %, Stop Loss %, and recommended lot size (`Qty`) |
| **Volume Profile (FRVP, VRVP & SVP)** | Draw **Fixed Range Volume Profile (FRVP)** across any swing, or toggle **Visible Range Volume Profile (VRVP)** and **Session Volume Profile (SVP)** directly from the left Drawing Toolbar flyout to reveal `POC`, `VAH`, `VAL`, and Up/Down volume nodes |
| **Price Measurement & Zoom Strip** | Measure price delta, % gain/loss, bar count, and elapsed time — grouped directly with **Box Zoom** (<kbd>Alt</kbd> + Drag) and **Undo Zoom** (<kbd>Alt</kbd> + <kbd>Z</kbd>) below a clean separator |
| **Magnet Mode** | Automatically snaps endpoints to the nearest candle High, Low, Open, or Close |
| **Lock All Drawings** | Prevents accidental dragging while panning or zooming charts |
| **Lower Rail Managers & Visibility** | Quick-access buttons for **Hide Options** (drawings/indicators/overlays), **Indicator Manager**, **Drawing Manager** (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>D</kbd>), and **Clear Options** |

---

## 2. Common Trader Workflows

### Mark Support / Resistance Zones & Price Alerts
1. Select **Rectangle Zone** (or **Horizontal Line**) from the left Drawing Toolbar.
2. Enable **Magnet Mode** (horseshoe magnet icon) so the box edge snaps cleanly to candle wicks.
3. Drag across the price range, then click the zone to customize fill color and opacity in the floating toolbar.
4. For any **Horizontal Line**, click **Edit** (or double-click it) and press **Create Alert** to set a matching [Price Target Alert](price-alerts.md) inheriting both its price and color automatically.

### Plan Trade Setups with Long / Short Position & Risk-Reward
1. Open the **Long / Short Position** flyout on the left Drawing Toolbar and choose **Long Position** or **Short Position**.
2. Click at your **Entry** candle and click again to set the horizontal width — PTView automatically initializes a `1:2.0` **Risk/Reward (`R:R`)** box scaled to current volatility (`1.5× ATR(14)`).
3. Drag the **Take Profit (TP)** handle, **Stop Loss (SL)** handle, or **Entry** handle independently to see live updates for `R:R`, `% Profit`, `% Loss`, and **Recommended Quantity (`Qty`)**.
4. Double-click the position box to customize your **Account Size ($)** and **Risk (%)** per trade.

### Analyze Liquidity Clusters with Volume Profile (FRVP, VRVP & SVP)
All three Volume Profile tools are grouped together in the **Position & Volume Profile** flyout on the **left Drawing Toolbar**, each with a dedicated icon:
1. **Fixed Range Volume Profile (FRVP)**: Click the start and end candles of any accumulation range or impulse leg to plot a custom-bounded histogram with `POC`, `70% VAH / VAL`, and optional **Extend POC Right**.
2. **Visible Range Volume Profile (VRVP)**: Toggle a real-time right-aligned volume histogram across all visible bars in the current viewport.
3. **Session Volume Profile (SVP)**: Toggle periodic session-by-session volume profiles (Daily / Weekly / Monthly sessions depending on timeframe) to track value area migration across trading sessions.
4. In **AI Copilot**, type `/vp` (or `/vp on`, `/vp svp`, `/vp draw 100`) or mention `@vrvp` / `@svp` to inspect **High Volume Nodes (`HVN`)**, **Low Volume Nodes (`LVN`)**, and confluence with your `@Position` trade setups.

### Measure Risk / Reward & Price Moves
1. Select the **Measurement (Ruler)** tool.
2. Click at your entry candle and drag to your target or stop level — PTView displays the exact dollar move, **% change**, **number of bars**, and **elapsed duration**.

### Manage All Drawings (`Ctrl+Shift+D`)

![Drawing Manager Dialog](/img/screenshots/drawing-manager.png)

- **Select & Move**: Click any object to reveal resize handles; drag the middle handle to move.
- **Clone**: Hold <kbd>Ctrl</kbd> while dragging an object to duplicate it.
- **Delete**: Press <kbd>Delete</kbd> on a selected object, or open **Drawing Manager** (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>D</kbd>) to filter, toggle visibility, lock, or delete multiple drawings across panes.

:::tip Draw with AI Copilot
You can also ask **AI Copilot** (<kbd>Ctrl</kbd> + <kbd>J</kbd>) to draw for you, e.g. *"Highlight the 64,200–64,600 support zone with a green box and mark the recent swing high with a Fibonacci Retracement."*
:::
