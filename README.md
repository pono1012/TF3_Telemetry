<div align="center">

# 🚅 Transport Fever 3 — Live Telemetry, Fleet Autopilot & Savegame Editor Suite

**Real-time telemetry, autonomous fleet & line management, multi-horizon financial analytics, and direct `.sav` savegame patching for Transport Fever 3 — hooked directly into the C++ game engine.**

[![Release](https://img.shields.io/github/v/release/pono1012/TF3_Telemetry?color=blue&style=for-the-badge)](https://github.com/pono1012/TF3_Telemetry/releases/latest)
[![Version](https://img.shields.io/badge/Version-v1.1.1-10b981?style=for-the-badge)](CHANGELOG.md)
[![License: MIT](https://img.shields.io/badge/License-MIT-f59e0b?style=for-the-badge)](LICENSE)
[![Transport Fever 3](https://img.shields.io/badge/Game-Transport%20Fever%203-06b6d4?style=for-the-badge&logo=steam)](https://store.steampowered.com/app/3493540/)
[![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?style=for-the-badge&logo=node.js)](https://nodejs.org/)
[![Python](https://img.shields.io/badge/Python-3.8%2B-3776ab?style=for-the-badge&logo=python)](https://www.python.org/)
[![Zero Lag](https://img.shields.io/badge/Engine%20Overhead-Zero%20Lag%20(%3C0.1ms)-brightgreen?style=for-the-badge)]()

<br/>

![Live Executive Dashboard](docs/screenshots/dashboard_overview.png)

<p align="center">
  <b>Quick Links:</b>
  <a href="#-whats-new-in-v11x">🆕 What's New in v1.1.x</a> •
  <a href="#-screenshots-100-real-in-app-captures">📸 Screenshots</a> •
  <a href="#-complete-feature-overview-all-8-cockpit-tabs">⚡ Features</a> •
  <a href="#-installation--quick-start-zero-config-on-any-pc">🚀 Installation & Quick Start</a>
</p>

</div>

---

# 🆕 What's New in `v1.1.x`

> **Patch `v1.1.1` Note:** Minor UI polish and revised English localization across all tabs and dynamic views.

### 🌟 Key Highlights in `v1.1`

1. **💰 Built-in Savegame Editor for Cash & Loans (`Tab 8: Savegame Editor` + Quick Banner in `Finances`)**
   - **Direct Zstandard (`.sav`) Patcher**: Reads and writes compressed Transport Fever 3 savegame files directly from the browser without any third-party tools.
   - **Synchronized Cash Balance Editing**: Updates bank balance simultaneously across all **3 binary offsets** in the savegame (`Savegame Header`, `Company.balance`, and ECS `Account.balance`), ensuring the load-game menu preview always matches your in-game treasury 100%.
   - **Edit, Repay, or Inject Active Loans (`obtainedLoans`)**: Customize **loan amount (`$`)**, **duration in months/years (`duration`)**, and **annual interest rate (`% p.a.`)** of any active loan, inject new custom loans, or clear all debt with a single click (**`✨ Repay All Loans Immediately ($0 Debt)`**).
   - **Customize Bank Loan Offers (`availableLoans`)**: Edit the 4 loan offers presented by the in-game bank or set them to **Top Conditions (`$25M–$250M`, `1.0% interest`, `240 months`)** with 1 click.
   - **Toggleable Safety Backup (`_backup.sav` On / Off)**: Switch automatic backup creation on or off directly in the header (**`🛡️ Auto-Backup (_backup.sav) active`**) with a built-in cleanup button for old backup files.
   - **Universal Savegame Discovery & Deep PC Scan**: Automatically locates savegame folders across Steam (`userdata/<id>/3493540`), GSE Saves (`%APPDATA%\GSE Saves\3493540\local\save`), Goldberg, SmartSteamEmu, CODEX, RUNE, and custom drives (`C:` to `Z:`) with Zstandard magic-byte verification (`28 B5 2F FD`).

2. **🤖 Autonomous Fleet Autopilot & Line Manager (`Tab 7: Auto-Fleet & Manager`)**
   - **4 Combinable Autopilot Operating Modes**:
     - `🛒 Auto-Buy`: Automatically purchases matching vehicles at the nearest depot for chronically overloaded routes (`≥ 90% utilization` / `≥ 45 waiting`), respecting your configurable balance buffer and traffic-jam guard.
     - `✨ Auto-Modernize (In-Place)`: Overhauls worn vehicles (`condition < 25%`) directly on the route back to `100% condition` without depot detours.
     - `🔄 Auto-Shift ($0 Investment)`: Reassigns surplus vehicles from underutilized donor routes (`< 15% load`) to congested bottleneck routes of the same carrier (`$0` capital expenditure).
     - `❌ Auto-Sell`: Gradually downsizes excess capacity on ghost routes (`0% load & 0 waiting`).
   - **🚀 1-Click Fleet Modernization & Model Swap Center**: Detects aging fleets, calculates the current **maintenance surcharge penalty** (`+15%` to `+45%`) and **estimated monthly savings**, and modernizes individual lines or your entire fleet with 1 click.
   - **📊 Closed-Loop Impact Evaluation (`Before / After`)**: Automatically evaluates every autopilot and 1-click action after ~3 minutes of operation based on real cashflow, backlog, and utilization changes (`🟢 Successful`, `🟡 Neutral`, `❌ Ineffective`).

3. **🏦 Multi-Horizon Financial Analytics & Multi-Year In-Game History (`Tab 3: Finances`)**
   - **Global Horizon & Unit Control Bar**: Switch all financial and line KPIs live between *All / Session*, *Game Year*, *Game Month*, *Game Week*, and *Live (1m)* as well as between */ Year*, */ Month*, */ Day*, and */ Min*.
   - **Multi-Year In-Game Financial Charts (`finance-history.js`)**: Visualizes revenue, vehicle maintenance, infrastructure upkeep, CapEx investments, and loan interest across all played in-game years.

4. **🖥️ 100% Plug & Play on Any Windows PC (Zero-Config Setup)**
   - **Automatic Dependency Installer**: [`start_cockpit.bat`](start_cockpit.bat) and [`savegame_editor.py`](savegame_editor.py) automatically check and install missing dependencies (`npm install` & `pip install zstandard`) on first launch.
   - **Universal Path & Python Discovery**: [`server.js`](server.js) and [`create_telemetry_mod.py`](create_telemetry_mod.py) dynamically read the Steam path from the Windows Registry (`HKCU\Software\Valve\Steam`), parse `libraryfolders.vdf`, and scan drives `C:` through `Z:` for `stdout.txt` and the TF3 game folder.

---

### 📂 Changed, Added & Removed Files Overview

| File | Status | Description |
| :--- | :---: | :--- |
| [`savegame_editor.py`](savegame_editor.py) | 🆕 **Added** | Universal Zstandard savegame decompressor & binary patcher for cash balance (`Header`, `Company`, `Account`), active loans (`obtainedLoans`), and bank offers (`availableLoans`) including auto-installer for `zstandard`, multi-drive scanner (`C:`–`Z:`), and backup management (`_backup.sav`). |
| [`public/js/savegame-editor.js`](public/js/savegame-editor.js) | 🆕 **Added** | Frontend controller for Tab 8 (**💰 Savegame Editor**): savegame selector, balance presets, loan editor, 1-click debt payoff, auto-backup toggle, folder switcher & full PC scan. |
| [`public/js/finance-history.js`](public/js/finance-history.js) | 🆕 **Added** | Chart engine for multi-year in-game financial history (annual comparison of revenue, upkeep, CapEx, interest & net earnings). |
| [`requirements.txt`](requirements.txt) | 🆕 **Added** | Python dependency file (`zstandard>=0.20.0`) for the Savegame Editor. |
| [`CHANGELOG.md`](CHANGELOG.md) | 🆕 **Added** | Complete release & change log for `v1.1.x` and `v1.0.0`. |
| [`companion-mod/tf3_telemetry/content/telemetry_ipc.lua`](companion-mod/tf3_telemetry/content/telemetry_ipc.lua) | 🆕 **Added** | IPC bridge module for zero-latency execution of autopilot and fleet commands inside the running game. |
| [`docs/screenshots/dashboard_savegame_editor.png`](docs/screenshots/dashboard_savegame_editor.png) | 🆕 **Added** | Real 1920p screenshot of the Savegame Editor in live operation. |
| [`docs/screenshots/dashboard_autofleet.png`](docs/screenshots/dashboard_autofleet.png) | 🆕 **Added** | Real 1920p screenshot of the Fleet Autopilot & 1-Click Modernization Center. |
| [`docs/screenshots/dashboard_finances.png`](docs/screenshots/dashboard_finances.png) | 🆕 **Added** | Real 1920p screenshot of the Financial Cockpit with Multi-Horizon analytics. |
| [`docs/screenshots/dashboard_overview.png`](docs/screenshots/dashboard_overview.png) | 🔄 **Updated** | Updated real screenshot of the Executive Dashboard with all 8 tabs. |
| [`docs/screenshots/dashboard_lines.png`](docs/screenshots/dashboard_lines.png) | 🔄 **Updated** | Updated real screenshot of the Line Matrix (`All Lines`). |
| [`docs/screenshots/dashboard_analytics.png`](docs/screenshots/dashboard_analytics.png) | 🔄 **Updated** | Updated real screenshot of the Telemetry Chart Wall (`Charts`). |
| [`companion-mod/tf3_telemetry/_metadata/0.png`](companion-mod/tf3_telemetry/_metadata/0.png) | 🔄 **Updated** | Replaced mod thumbnail with a real dashboard screenshot (no AI graphics). |
| `docs/screenshots/mod_preview_banner.jpg` | 🗑️ **Removed** | Removed old AI-generated banner image (100% real screenshots across the repository). |
| [`server.js`](server.js) | 🔄 **Updated** | Added REST endpoints (`/api/savegames`, `/api/savegames/inspect`, `/api/savegames/patch`, `/api/fleet/*`), closed-loop evaluation, universal Python binary resolution (`resolvePythonBin`), and multi-drive `stdout.txt` discovery (`resolveStdoutPath`). |
| [`public/index.html`](public/index.html) | 🔄 **Updated** | Integrated Tab 7 (**🤖 Auto-Fleet & Manager**), Tab 8 (**💰 Savegame Editor**), global horizon control bar, and Finances quick-access banner. |
| [`public/js/dashboard.js`](public/js/dashboard.js) | 🔄 **Updated** | Multi-horizon calculations, autopilot controls, 1-click fleet modernization, closed-loop action evaluation, and full `EN`/`DE` localization. |
| [`public/css/main.css`](public/css/main.css) & [`public/css/components.css`](public/css/components.css) | 🔄 **Updated** | UI styling for horizon bar, autopilot cards, modernization center, and savegame editor. |
| [`create_telemetry_mod.py`](create_telemetry_mod.py) | 🔄 **Updated** | Universal discovery of the TF3 game folder via Steam Registry & drives `C:`–`Z:`, in-game IPC commands for fleet control, and multi-year financial history export. |
| [`companion-mod/tf3_telemetry/content/telemetry.script.lua`](companion-mod/tf3_telemetry/content/telemetry.script.lua) & [`telemetry.live.lua`](telemetry.live.lua) | 🔄 **Updated** | Updated Lua telemetry & IPC scripts (no hardcoded user paths). |
| [`companion-mod/tf3_telemetry/_content.json`](companion-mod/tf3_telemetry/_content.json) & [`modinfo.json`](companion-mod/tf3_telemetry/_metadata/modinfo.json) | 🔄 **Updated** | IPC module registration and updated mod metadata (`v1.1.1`). |
| [`start_cockpit.bat`](start_cockpit.bat) | 🔄 **Updated** | 1-click launcher automatically checks and installs both Node.js packages (`npm install`) and the Python `zstandard` module. |
| [`package.json`](package.json) & [`.gitignore`](.gitignore) | 🔄 **Updated** | Version `1.1.1` and clean exclusion of local runtime state files. |

---

## 📸 Screenshots (100% Real In-App Captures)

<div align="center">

### 1. ⚡ Executive Dashboard (`Tab 1`)
*Real-time KPIs, multi-horizon selector, treasury liquidity curves, loan interest tracking, and structural jump/drop detection.*
![Live Executive Dashboard](docs/screenshots/dashboard_overview.png)

<br/>

### 2. 💰 Savegame Editor — Cash Balance & Bank Loans (`Tab 8`)
*Direct `.sav` Zstandard decompression & binary patching for cash balance, active loans (`obtainedLoans`), and bank loan offers (`availableLoans`) with toggleable `_backup.sav` protection.*
![Savegame Editor](docs/screenshots/dashboard_savegame_editor.png)

<br/>

### 3. 🤖 Autonomous Fleet Manager, Autopilot & 1-Click Modernization (`Tab 7`)
*4 combinable autopilot modes (Auto-Buy, In-Place Auto-Modernize, Zero-Budget Auto-Shift, Auto-Sell), 1-Click Fleet Modernization Center, and Closed-Loop Before/After Impact Evaluation.*
![Auto-Fleet & Manager](docs/screenshots/dashboard_autofleet.png)

<br/>

### 4. 🏦 Financial Cockpit & Multi-Horizon Analytics (`Tab 3`)
*Capital burn alerts, multi-horizon period comparison (All-Time, 1 Year, 1 Month, 7 Days, Live 60s), and multi-year in-game financial statements.*
![Financial Cockpit](docs/screenshots/dashboard_finances.png)

<br/>

### 5. 📋 Comprehensive Line & Fleet Breakdown (`Tab 2`)
*Filter by transit carrier (Rail, Road Cargo, Public Transit, Maritime, Aviation) with real-time capacity, frequency, maintenance condition, and profit per line.*
![Line Management Breakdown](docs/screenshots/dashboard_lines.png)

<br/>

### 6. 📈 Multi-Chart Telemetry Wall (`Tab 4`)
*6 synchronized historical charts tracking treasury balance, revenue vs. maintenance, passenger/cargo loads, and fleet utilization.*
![Analytics & Charts](docs/screenshots/dashboard_analytics.png)

</div>

---

## 🌟 Overview

The **TF3 Telemetry, Fleet Autopilot & Savegame Editor Suite** is a second-screen-capable live dashboard, autonomous fleet manager, and savegame utility for **Transport Fever 3**.
Powered by a native in-game engine hook and a bi-directional IPC bridge, it extracts live vehicle positions, line loads, maintenance states, multi-year finances, and terminal backlogs while executing fleet optimizations in real time (`< 0.1 ms` engine overhead). The web interface defaults to **English (`EN`)** and can be switched to **German (`DE`)** at any time in the top header.

## ⚡ Complete Feature Overview (All 8 Cockpit Tabs)

1. **⚡ Tab 1: Executive Dashboard**:
   - Macro KPI cards (Bank Balance, Net Operating Profit across selectable horizons, Passenger & Cargo Utilization, Fleet Maintenance Penalty Costs, Loan & Interest Burden).
   - Multi-Window Trend Analysis, Critical Line Warnings, `$0` Vehicle Reassignment, and Station & Warehouse Capacity Monitor.
2. **📋 Tab 2: All Lines**:
   - 5-category fleet classification (🚚 Road Cargo, 🚌 Public Transit, 🚆 Rail, 🚢 Maritime, ✈️ Aviation) with instant sorting, search, city corridor filters, and per-line profit/utilization breakdown.
3. **🏦 Tab 3: Finances**:
   - Multi-horizon comparison (*All-Time*, *1 In-Game Year*, *1 Month*, *7 Days*, *Live 60s*), multi-year in-game financial history charts, runway alerts, and direct shortcut to the Savegame Editor.
4. **📈 Tab 4: Charts (`Wall of Charts`)**:
   - 6 synchronized high-density charts with in-game calendar timestamps, carrier filters, and single-line focus mode.
5. **🧠 Tab 5: Vehicle Advisor**:
   - Automatic detection of traffic jams (`0 km/h` on open road/track), overcrowded terminal backlogs, empty runs, maintenance penalties, and `$0` vehicle transfer recommendations.
6. **🔬 Tab 6: Line Details (`Route Inspector`)**:
   - Deep-dive diagnostics for any individual line, including per-vehicle load, speed, age, maintenance condition, and stop backlogs.
7. **🤖 Tab 7: Auto-Fleet & Manager**:
   - Autonomous **Auto-Buy**, **In-Place Auto-Modernize**, **Zero-Budget Auto-Shift**, and **Auto-Sell**, plus the **1-Click Fleet Modernization Center** and **Closed-Loop Before/After Action Evaluator**.
8. **💰 Tab 8: Savegame Editor**:
   - Direct `.sav` Zstandard patcher for cash balance (`Header`, `Company`, `Account`), active loans (`obtainedLoans`), and bank offers (`availableLoans`) with universal PC savegame discovery and toggleable `_backup.sav` creation.

---

## 📁 Repository Structure

```text
TF3_Telemetry/
├── companion-mod/              # Transport Fever 3 In-Game Companion Mod
│   └── tf3_telemetry/          # Native telemetry collector & IPC command executor
│       ├── _metadata/          # Mod thumbnail (0.png) & modinfo.json
│       ├── content/            # In-game Lua scripts (telemetry.script.lua, telemetry_ipc.lua, ...)
│       ├── _content.json       # Mod content registry
│       ├── mod.json            # Mod manifest
│       └── README.md           # Mod installation guide
├── docs/                       # Documentation assets
│   └── screenshots/            # Real high-resolution cockpit screenshots
├── public/                     # Web Cockpit frontend (EN default / DE toggle)
│   ├── css/                    # Glassmorphism dark UI & responsive tablet styles
│   ├── js/                     # Dashboard controller, Savegame Editor UI & Finance History charts
│   │   ├── dashboard.js        # Core cockpit, autopilot & multi-horizon logic
│   │   ├── finance-history.js  # Multi-year in-game financial chart engine
│   │   └── savegame-editor.js  # Frontend controller for Tab 8 (Savegame Editor)
│   └── index.html              # 8-Tab Cockpit single-page application
├── server.js                   # Node.js Express, WebSocket, Autopilot & Savegame API server
├── savegame_editor.py          # Universal Zstandard (.sav) parser, binary patcher & PC scanner
├── create_telemetry_mod.py     # Universal mod deployer & engine-hook generator
├── start_cockpit.bat           # 1-Click launcher with auto-installer for npm & Python zstandard
├── install_mod.bat             # 1-Click installer for the TF3 companion mod
├── requirements.txt            # Python dependencies (zstandard>=0.20.0)
├── live_monitor.py             # Optional Python SQLite logger & data-mining engine
├── debug_monitor.py            # Optional ANSI terminal live dashboard
├── validate_lua.py             # Lua syntax & token validator
├── package.json                # Node.js project manifest (v1.1.1)
├── CHANGELOG.md                # Detailed release changelog & modified files list
├── LICENSE                     # MIT License
└── README.md                   # Primary project documentation
```

---

## 🚀 Installation & Quick Start (Zero-Config on Any PC)

### Step 1: Install the In-Game Companion Mod

Choose **one** of the following two options:

#### Option A — Automatic 1-Click Installer (Recommended)
Double-click [`install_mod.bat`](install_mod.bat) (or run `python create_telemetry_mod.py`).
> *Automatically discovers your Transport Fever 3 directory via the Windows Steam Registry (`HKCU\Software\Valve\Steam`), `libraryfolders.vdf`, and all drives `C:` to `Z:`.*

#### Option B — Manual Drag & Drop
Copy [`companion-mod/tf3_telemetry`](companion-mod/tf3_telemetry) into your Transport Fever 3 `mods` directory:
* **Steam:** `Steam/steamapps/common/Transport Fever 3/mods/tf3_telemetry`
* **Standalone / Release:** `<GameDirectory>/Transport Fever 3/mods/release/tf3_telemetry`

*In-Game:* Load your savegame, open the mod settings dialog, enable **"TF3 Live Telemetry & Cockpit"**, and launch your game.

---

### Step 2: Start the Web Cockpit Dashboard

1. **Prerequisites:** [Node.js](https://nodejs.org/) (v18+) and [Python](https://www.python.org/) (v3.8+, required for the Savegame Editor).
2. Double-click [`start_cockpit.bat`](start_cockpit.bat).
   * *[`start_cockpit.bat`](start_cockpit.bat) automatically installs both `node_modules` (`npm install`) and the Python `zstandard` package (`pip install zstandard`) on first launch!*
3. Your browser opens automatically at:
   ```text
   http://localhost:3000
   ```
4. **Tablet / Second-Screen Mode:** Click **"Tablet / Mobile"** in the top right bar and scan the QR code with your iPad or smartphone on the same Wi-Fi.

---

## 💰 How to Use the Built-in Savegame Editor (`Tab 8`)

1. Open the **`💰 Savegame Editor`** tab in the top navigation bar (or click **`💰 Open Savegame Editor`** inside the **`🏦 Finances`** tab).
2. Your savegame directory is detected automatically. If needed, click **`📂 Change Folder / Scan PC`** to switch between Steam/GSE profiles or run a full PC scan for `.sav` files.
3. Select your savegame from the dropdown menu:
   - **Edit Cash Balance**: Enter any target balance or use the quick preset/delta buttons (`$5M` to `$1B` or `+$5M` to `+$100M`).
   - **Customize Loans**: Adjust loan amount, duration (months), and interest rate (`%`) on active loans, clear all debt with 1 click (`$0 debt`), or customize the 4 bank loan offers.
   - **Backup Toggle**: Use the **`🛡️ Auto-Backup (_backup.sav) active`** checkbox to choose whether a `_backup.sav` copy should be created before overwriting.
4. Click **`💾 Write Changes Directly to Savegame (.sav)`** at the bottom and reload the savegame in Transport Fever 3!

---

## ⚙️ Configuration & Environment Variables

The suite works out-of-the-box on any Windows PC via automatic path discovery. Optional environment variables for custom setups:

| Variable | Description | Default |
| :--- | :--- | :--- |
| `PORT` | Web server listening port | `3000` |
| `TF3_STDOUT_PATH` | Explicit path to the game engine's `stdout.txt` | *Auto-detected across Steam Registry, GSE Saves & drives `C:`–`Z:`* |
| `TF3_SAVEGAME_DIR` | Explicit path to `.sav` savegame folder | *Auto-detected across Steam `userdata`, GSE Saves & drives `C:`–`Z:`* |
| `TF3_MOD_DIR` | Explicit mod target path for `create_telemetry_mod.py` | *Auto-detected across Steam & drives `C:`–`Z:`* |
| `PYTHON_BIN` | Explicit Python executable for `server.js` | *Auto-detected (`python`, `py -3`, `AppData`, `pyenv`)* |

---

## 🤝 Contributing & License

Contributions, issues, and feature requests are welcome! Feel free to open an [Issue](https://github.com/pono1012/TF3_Telemetry/issues) or submit a Pull Request.

Distributed under the **[MIT License](LICENSE)**. Developed by **pono1012**.
