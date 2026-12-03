---
sidebar_position: 6
title: Plugin Packaging & Deployment
---

# Plugin Packaging & Deployment

PTView utilizes an isolated plugin runtime model where plugins declare a manifest (`plugin.json`), implement the `IPTViewPlugin` entry point (or use standalone `.dll` auto-discovery), and deploy into the workstation plugin directory.

---

## Plugin Directory Structure

Each plugin resides in its own isolated folder within the user data directory:

```text
%LocalAppData%\PTView\plugins\
└── <PluginId>\
    ├── plugin.json
    ├── MyTradingPack.dll
    └── (optional dependencies .dll)
```

---

## 1. Creating the `plugin.json` Manifest (Schema v2)

The manifest tells the host platform how to identify, validate, discover components without loading the assembly (Zero-Load Discovery), and enforce sandbox permissions:

```json
{
  "schemaVersion": 2,
  "id": "com.mycompany.tradingpack",
  "name": "Advanced Trading Pack",
  "version": "1.0.0",
  "minSdkVersion": "0.3.0",
  "description": "Custom indicators, strategies, and composable blocks for PtView Workstation",
  "author": "Trader Systems",
  "homepageUrl": "https://example.com/tradingpack",
  "tags": ["trend", "momentum", "strategy"],
  "entryPointDll": "MyTradingPack.dll",
  "entryPointClass": "MyCompany.Plugins.EntryPlugin",
  "sourceProjectPath": "C:\\Users\\Dev\\Documents\\PTView\\IndicatorProjects\\MyTradingPack\\MyTradingPack.csproj",
  "contributes": {
    "indicators": ["MyCompany.SMA"],
    "strategies": ["MyCompany.Strategy.EmaCross"],
    "signalSources": ["MyCompany.Signal.Breakout"],
    "sizingModels": ["MyCompany.Sizing.CustomVol"],
    "bracketModels": ["MyCompany.Bracket.Chandelier"],
    "regimeFilters": ["MyCompany.Filter.SessionUtc"],
    "webhookFormatters": ["MyCompany.Webhook.CustomJson"]
  },
  "permissions": {
    "requiresNetwork": false,
    "requiresFileRead": false,
    "supportsHeadlessWorker": true
  }
}
```

### Manifest Schema Reference
- `schemaVersion` (optional, default `1`): Set to `2` to enable `contributes` and `permissions` metadata.
- `id` (required): Unique reverse-domain or slug identifier.
- `name` (required): Human-readable display name.
- `version` (required): Semantic version string (`1.0.0`).
- `minSdkVersion` (optional): Minimum compatible `PTView.SDK` version.
- `entryPointDll` (required): Main assembly containing the `IPTViewPlugin` implementation.
- `entryPointClass` (optional): Fully qualified type name if multiple classes implement `IPTViewPlugin`.
- `sourceProjectPath` (optional): Local path to your `.csproj` file or source folder. When present, PTView enables 1-click **Open in IDE** and **Build & Reload** buttons in **Navigator**, **Indicator Manager**, and **Strategy Lab**.
- `contributes` (optional, v2): Lists component IDs (`indicators`, `strategies`, `signalSources`, `sizingModels`, `bracketModels`, `regimeFilters`, `webhookFormatters`) for instant catalog inspection before assembly load.
- `permissions` (optional, v2): Declares `requiresNetwork`, `requiresFileRead`, and `supportsHeadlessWorker` (`true` by default for 24/7 Bot Worker execution).

### Automatic Post-Build Hot-Reload & SDK ABI Validation
Projects scaffolded by PTView's **Clone & Edit in IDE** / **New Indicator (IDE)** wizards include an MSBuild target that copies your newly compiled `.dll`, `.pdb`, and `plugin.json` directly into `%LocalAppData%\PTView\Plugins\<PluginId>\` on every build. PTView loads assemblies without locking files on disk, watches the Plugins folder globally on startup, and immediately hot-reloads updated strategies and **active chart indicators** whenever you run `dotnet build` (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>B</kbd>).

:::info Automatic SDK ABI Compatibility Check
Before loading any external `.dll`, PTView inspects its compiled metadata references against the active `PTView.SDK` contract (`v0.3.0`). If a plugin was compiled against an incompatible older SDK signature, PTView blocks it safely with a clear rebuild message instead of crashing at runtime, and cleanly unloads and reloads the updated assembly as soon as you rebuild or reinstall.
:::

---

## 2. Implementing `IPTViewPlugin`

A single plugin assembly can register Indicators, Trading Strategies, Composable Lego Blocks, and Signal Webhook Formatters through `IPluginContext`:

```csharp
using PTView.SDK.Plugins;

namespace MyCompany.Plugins;

public sealed class EntryPlugin : IPTViewPlugin
{
    private IPluginContext? _context;

    public PluginMetadata Metadata { get; } = new(
        Id: "com.mycompany.tradingpack",
        Name: "Advanced Trading Pack",
        Version: new Version(1, 0, 0),
        Description: "Custom indicators, strategies, and composable modules",
        Author: "Trader Systems",
        IsBuiltIn: false);

    public Task InitializeAsync(IPluginContext context, CancellationToken ct = default)
    {
        _context = context;

        // 1. Register custom indicators
        context.RegisterIndicator<CustomSimpleMovingAverage>();

        // 2. Register trading strategies
        context.RegisterStrategy<EmaCrossoverStrategy>();

        // 3. Register optional Composable Lego Blocks & Webhook Formatters
        // context.RegisterSignalSource(new BreakoutSignalSource());
        // context.RegisterSizingModel(new CustomVolSizingModel());
        // context.RegisterBracketModel(new ChandelierBracketModel());
        // context.RegisterRegimeFilter(new SessionUtcFilter());
        // context.RegisterWebhookFormatter(new CustomJsonWebhookFormatter());

        context.LogInfo("Successfully registered custom indicators and strategies.");
        return Task.CompletedTask;
    }

    public Task StartAsync(CancellationToken ct = default)
    {
        _context?.LogInfo("Plugin started.");
        return Task.CompletedTask;
    }

    public Task StopAsync(CancellationToken ct = default)
    {
        _context?.LogInfo("Plugin stopped.");
        return Task.CompletedTask;
    }

    public void Dispose()
    {
        // Clean up unmanaged resources if any
    }
}
```

:::tip Standalone `.dll` Auto-Discovery
If you only want to test a single indicator or strategy quickly, you do not need to write `IPTViewPlugin` or `plugin.json`. Install your compiled `.dll` directly via **Strategy Lab → Tab 5 (Plugins) → Install .DLL** — PTView automatically discovers and registers every concrete `IIndicator` and `ITradingStrategy` type in the assembly and lets you hot-reload it with one click.
:::

---

## 3. Out-of-Process Isolation (`PluginWorker`)

PTView protects the workstation from unstable third-party code:
- **Sandbox Architecture**: When running third-party plugins, the host launches a child process (`PTView.PluginWorker.exe`).
- **Memory & Crash Shield**: If an indicator throws a fatal `StackOverflowException` or crashes ungracefully, only the worker process terminates. The main workstation displays an alert dialog and offers to restart the worker without losing open charts or trading connections.
