# 📋 Changelog — TF3 Telemetry, Fleet Autopilot & Savegame Editor Suite

All notable changes to this project are documented in this file.

---

## [v1.1.1] — 2026-11-07 (Patch)

- Minor UI polish and revised English localization across all tabs and dynamic views (English set as default standard across UI & documentation).

---

## [v1.1.0] — 2026-11-06

### 🌟 Highlights
- **💰 Built-in Savegame Editor (`Tab 8: Savegame Editor`)**: Direct Zstandard (`.sav`) decompression and binary patching for cash balance (`Header`, `Company.balance`, `Account.balance`), active loans (`obtainedLoans`), and bank loan offers (`availableLoans`).
- **🛡️ Toggleable Auto-Backup & Universal Savegame Discovery**: Configurable `_backup.sav` toggle (`savegame_config.json`), backup cleanup button, folder switcher, and deep multi-drive PC scan (`C:`–`Z:`) verifying Zstandard magic bytes (`28 B5 2F FD`).
- **🤖 Autonomous Fleet Autopilot & Line Manager (`Tab 7: Auto-Fleet & Manager`)**: 4 combinable autopilot operating modes (**Auto-Buy**, **In-Place Auto-Modernize**, **Zero-Budget Auto-Shift**, **Auto-Sell**) + **1-Click Fleet Modernization Center** + **Closed-Loop Before/After Impact Evaluation**.
- **🏦 Multi-Horizon Financial Cockpit & Multi-Year History (`Tab 3: Finances`)**: Global calculation horizon bar (*All-Time*, *1 In-Game Year*, *1 Month*, *7 Days*, *Live 60s*) and multi-year in-game financial statement charts (`finance-history.js`).
- **🖥️ 100% Universal Zero-Config PC Support**: Auto-installation of Node.js (`npm install`) and Python (`zstandard`) requirements via `start_cockpit.bat` and `savegame_editor.py`, plus dynamic Windows Steam Registry & multi-drive `C:`–`Z:` path discovery.
- **📸 100% Real Screenshots**: Removed AI-generated preview image (`mod_preview_banner.jpg`) and replaced all documentation and mod visuals with authentic 1920p live screenshots.

### 📂 Complete List of Modified, Added & Deleted Files in `v1.1.0`

| File Path | Status | Description |
| :--- | :---: | :--- |
| `savegame_editor.py` | 🆕 Added | Universal `.sav` Zstandard parser, binary patcher for cash & loans, auto-installer for `zstandard`, and multi-drive savegame scanner. |
| `public/js/savegame-editor.js` | 🆕 Added | Frontend UI controller for Tab 8 (`💰 Savegame Editor`). |
| `public/js/finance-history.js` | 🆕 Added | Chart engine for multi-year in-game financial statements. |
| `requirements.txt` | 🆕 Added | Python dependencies (`zstandard>=0.20.0`). |
| `CHANGELOG.md` | 🆕 Added | Detailed release history and file modification log. |
| `companion-mod/tf3_telemetry/content/telemetry_ipc.lua` | 🆕 Added | Bi-directional IPC command bridge for live in-game fleet operations. |
| `docs/screenshots/dashboard_savegame_editor.png` | 🆕 Added | Real screenshot of Tab 8 (`Savegame Editor`). |
| `docs/screenshots/dashboard_autofleet.png` | 🆕 Added | Real screenshot of Tab 7 (`Auto-Fleet & Manager`). |
| `docs/screenshots/dashboard_finances.png` | 🆕 Added | Real screenshot of Tab 3 (`Finances` with Multi-Horizon bar). |
| `docs/screenshots/dashboard_overview.png` | 🔄 Updated | Real screenshot of Tab 1 (`Executive Dashboard` with all 8 tabs). |
| `docs/screenshots/dashboard_lines.png` | 🔄 Updated | Real screenshot of Tab 2 (`All Lines`). |
| `docs/screenshots/dashboard_analytics.png` | 🔄 Updated | Real screenshot of Tab 5 (`Charts`). |
| `companion-mod/tf3_telemetry/_metadata/0.png` | 🔄 Updated | Replaced AI image with real dashboard screenshot for the in-game mod manager. |
| `docs/screenshots/mod_preview_banner.jpg` | 🗑️ Removed | Deleted AI-generated banner image. |
| `server.js` | 🔄 Modified | Added Savegame Editor API (`/api/savegames/*`), Fleet Autopilot API (`/api/fleet/*`), Closed-Loop Action Evaluation, `resolvePythonBin()`, and multi-drive `resolveStdoutPath()`. |
| `public/index.html` | 🔄 Modified | Added Tab 7 (`#tab-auto-fleet`), Tab 8 (`#tab-savegame-editor`), global horizon bar (`#averagingBar`), and Finance tab Savegame Editor banner. |
| `public/js/dashboard.js` | 🔄 Modified | Added multi-horizon calculations, autopilot controls, 1-click fleet modernization, closed-loop evaluation rendering, and updated `EN`/`DE` localization. |
| `public/css/main.css` & `public/css/components.css` | 🔄 Modified | Added styles for horizon bar, autopilot cards, modernization table, and savegame editor. |
| `create_telemetry_mod.py` | 🔄 Modified | Added universal Steam Registry & `C:`–`Z:` mod path discovery, live fleet IPC handlers, and multi-year financial history export. |
| `companion-mod/tf3_telemetry/content/telemetry.script.lua` & `telemetry.live.lua` | 🔄 Modified | Regenerated Lua telemetry & IPC scripts without hardcoded paths. |
| `companion-mod/tf3_telemetry/_content.json` & `_metadata/modinfo.json` | 🔄 Modified | Registered `telemetry_ipc.lua` and updated mod metadata. |
| `start_cockpit.bat` | 🔄 Modified | Added automatic verification and installation for both `npm` and Python `zstandard`. |
| `README.md` | 🔄 Modified | Complete overhaul with real screenshots, 8-tab overview, changelog, and setup guides. |
| `package.json` & `.gitignore` | 🔄 Modified | Bumped version and ignored runtime state files (`savegame_config.json`, `fleet_config.json`, `action_evaluations.json`, etc.). |

---

## [v1.0.0] — Initial Public Release
- Real-time C++/Lua engine telemetry hook (`< 0.1 ms` overhead).
- Web Cockpit with Executive Dashboard, Line Explorer, Vehicle Advisor, Chart Wall, and Line Inspector.
- LAN QR-code pairing for iPad/Tablet second-screen usage.
