<div align="center">

# 🚅 Transport Fever 3 — Live Telemetry, Fleet Autopilot & Savegame Editor Suite

**Real-time telemetry, autonomous fleet & line management, multi-horizon financial analytics, and direct `.sav` savegame patching for Transport Fever 3 — hooked directly into the C++ game engine.**

[![Release](https://img.shields.io/github/v/release/pono1012/TF3_Telemetry?color=blue&style=for-the-badge)](https://github.com/pono1012/TF3_Telemetry/releases/latest)
[![Version](https://img.shields.io/badge/Version-v1.1.0-10b981?style=for-the-badge)](CHANGELOG.md)
[![License: MIT](https://img.shields.io/badge/License-MIT-f59e0b?style=for-the-badge)](LICENSE)
[![Transport Fever 3](https://img.shields.io/badge/Game-Transport%20Fever%203-06b6d4?style=for-the-badge&logo=steam)](https://store.steampowered.com/app/3493540/)
[![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?style=for-the-badge&logo=node.js)](https://nodejs.org/)
[![Python](https://img.shields.io/badge/Python-3.8%2B-3776ab?style=for-the-badge&logo=python)](https://www.python.org/)
[![Zero Lag](https://img.shields.io/badge/Engine%20Overhead-Zero%20Lag%20(%3C0.1ms)-brightgreen?style=for-the-badge)]()

<br/>

![Live Executive Dashboard](docs/screenshots/dashboard_overview.png)

<p align="center">
  <b>Language / Sprache:</b>
  <a href="#-english-documentation">🇬🇧 English Documentation</a> •
  <a href="#-deutsche-dokumentation">🇩🇪 Deutsche Dokumentation</a> •
  <a href="#-whats-new-in-v110--was-ist-neu-in-v110">🆕 Release v1.1.0 Changelog & Changed Files</a>
</p>

</div>

---

# 🆕 What's New in `v1.1.0` / Was ist neu in `v1.1.0`?

### 🇩🇪 Überblick der Neuerungen in Release `v1.1.0`

1. **💰 Integrierter Savegame-Editor für Bargeld & Kredite (`Tab 8: Savegame-Editor` + Direkt-Banner im Tab `Finanzen`)**
   - **Zstandard (`.sav`) Direkt-Patcher**: Liest und schreibt komprimierte Transport Fever 3 Spielstände direkt aus dem Browser ohne Drittanbieter-Tools.
   - **Kontostand (Bargeld) synchron ändern**: Ändert das Bankguthaben synchron an allen **3 Speicherstellen** im Savegame (`Savegame-Header`, Unternehmens-Bilanz `Company.balance` und ECS-Finanzkonto `Account.balance`). Damit stimmt die Anzeige im Lademenü immer zu 100 % mit dem Kontostand im geladenen Spiel überein.
   - **Aktive Kredite (`obtainedLoans`) bearbeiten, tilgen oder neu einfügen**: Passe **Kreditsumme (`$`)**, **Laufzeit in Monaten/Jahren (`duration`)** und **Zinssatz (`% p.a.`)** jedes laufenden Kredits frei an, füge neue Kredite mit Wunsch-Konditionen ein oder lösche alle Schulden per 1-Klick (**`✨ Alle Kredite sofort tilgen ($0 Schulden)`**).
   - **Bank-Kreditangebote (`availableLoans`) anpassen**: Bearbeite die 4 Kreditangebote der In-Game-Bank oder setze sie per Klick auf **Top-Konditionen (`$25M–$250M`, `1.0 % Zins`, `240 Monate`)**.
   - **Sicherheits-Backup-Schalter (`_backup.sav` An / Aus)**: Direkt im Header umschaltbar (**`🛡️ Auto-Backup (_backup.sav) aktiv`**) inklusive Aufräum-Funktion für alte Backup-Dateien.
   - **Universelle Savegame-Suche & Tiefenscan auf jedem PC**: Findet automatisch Savegame-Ordner für Steam (`userdata/<id>/3493540`), GSE Saves (`%APPDATA%\GSE Saves\3493540\local\save`), Goldberg, SmartSteamEmu, CODEX, RUNE sowie eigene Laufwerke (`C:` bis `Z:`) inkl. Zstandard-Magic-Byte-Prüfung (`28 B5 2F FD`).

2. **🤖 Autonomer Flotten-Autopilot & Line Manager (`Tab 7: Auto-Flotte & Manager`)**
   - **4 frei kombinierbare Autopilot-Modi**:
     - `🛒 Auto-Kauf`: Kauft bei chronischer Überlastung (`≥ 90 % Auslastung` / `≥ 45 Wartende`) automatisch passende Fahrzeuge im nächsten Depot (inkl. Puffer-Guthaben & Stau-Wächter).
     - `✨ Auto-Modernisieren (In-Place)`: Überholt verschlissene Fahrzeuge (`Zustand < 25 %`) sofort auf freier Strecke auf `100 % Zustand` ohne Depotfahrt.
     - `🔄 Auto-Schieben ($0 Invest)`: Verschiebt Fahrzeuge von unterausgelasteten Spenderlinien (`< 15 % Last`) automatisch auf überlastete Engpasslinien desselben Verkehrsträgers (`$0` Investitionskosten).
     - `❌ Auto-Verkauf`: Baut Überkapazitäten auf Geisterlinien (`0 % Last & 0 Wartende`) schrittweise ab.
   - **🚀 1-Klick Flotten-Modernisierungs- & Modellwechsel-Center**: Erkennt veraltete Fahrzeugflotten, berechnet den aktuellen **Unterhalts-Strafzuschlag** (`+15 %` bis `+45 %`) sowie das **monatliche Einsparpotenzial** und modernisiert einzelne Linien oder alle Linien gleichzeitig per 1-Klick.
   - **📊 Closed-Loop Erfolgs-Auswertung (`Vorher / Nachher`)**: Überprüft jede Autopilot- und 1-Klick-Aktion automatisch nach ca. 3 Minuten Laufzeit anhand der echten Cashflow- und Auslastungsentwicklung (`✅ Erfolgreich`, `⚠️ Neutral`, `❌ Verschlechtert`).

3. **🏦 Multi-Horizont-Finanzanalyse & Mehrjährige In-Game-Historie (`Tab 3: Finanzen`)**
   - **Globale Horizont- & Einheiten-Steuerleiste**: Alle Finanz- und Linien-KPIs lassen sich live zwischen *Gesamt (Alle Tage)*, *1 Ingame-Jahr*, *1 Ingame-Monat*, *7 Tage* und *Live (60s)* sowie zwischen */Ingame-Jahr*, */Monat*, */Tag* und */Min* umschalten.
   - **Mehrjährige In-Game-Finanzdiagramme (`finance-history.js`)**: Visualisiert Umsatz, Fahrzeugunterhalt, Infrastruktur, CapEx-Investitionen und Kreditzinsen über alle gespielten In-Game-Jahre.

4. **🖥️ 100 % Plug & Play auf jedem Windows-PC (Zero-Config Setup)**
   - **Automatischer Dependency-Installer**: [`start_cockpit.bat`](start_cockpit.bat) und [`savegame_editor.py`](savegame_editor.py) prüfen und installieren fehlende Abhängigkeiten (`npm install` & `pip install zstandard`) beim ersten Start vollautomatisch.
   - **Universelle Pfad- & Python-Erkennung**: [`server.js`](server.js) und [`create_telemetry_mod.py`](create_telemetry_mod.py) lesen den Steam-Pfad dynamisch aus der Windows-Registry (`HKCU\Software\Valve\Steam`), werten `libraryfolders.vdf` aus und scannen automatisch alle Laufwerke `C:` bis `Z:` nach der `stdout.txt` und dem TF3-Spieleordner.

---

### 📂 Geänderte, Neue & Gelöschte Dateien in `v1.1.0` (Changed Files Overview)

| Datei | Status | Detaillierte Beschreibung der Änderung |
| :--- | :---: | :--- |
| [`savegame_editor.py`](savegame_editor.py) | 🆕 **Neu** | Universeller Zstandard-Savegame-De-/Komprimierer & Binär-Patcher für Kontostand (`Header`, `Company`, `Account`), aktive Kredite (`obtainedLoans`) und Bank-Angebote (`availableLoans`) inkl. Auto-Installer für `zstandard`, Multi-Drive-Scanner (`C:`–`Z:`) und Backup-Verwaltung (`_backup.sav`). |
| [`public/js/savegame-editor.js`](public/js/savegame-editor.js) | 🆕 **Neu** | Frontend-Controller für Tab 8 (**💰 Savegame-Editor**): Spielstand-Auswahl, Kontostand-Schnellwahl, Kredit-Editor, 1-Klick-Schuldentilgung, Auto-Backup-Schalter, Ordner-Umschalter & PC-Tiefenscan. |
| [`public/js/finance-history.js`](public/js/finance-history.js) | 🆕 **Neu** | Chart-Engine für die mehrjährige In-Game-Finanzhistorie (Jahresvergleich von Umsatz, Unterhalt, CapEx, Zinsen & Netto-Ergebnis). |
| [`requirements.txt`](requirements.txt) | 🆕 **Neu** | Python-Abhängigkeitsdatei (`zstandard>=0.20.0`) für den Savegame-Editor. |
| [`CHANGELOG.md`](CHANGELOG.md) | 🆕 **Neu** | Vollständiges Release- & Änderungsprotokoll für `v1.1.0` und `v1.0.0`. |
| [`companion-mod/tf3_telemetry/content/telemetry_ipc.lua`](companion-mod/tf3_telemetry/content/telemetry_ipc.lua) | 🆕 **Neu** | IPC-Brückenmodul für die verzögerungsfreie Übertragung von Autopilot- und Flottenbefehlen ins laufende Spiel. |
| [`docs/screenshots/dashboard_savegame_editor.png`](docs/screenshots/dashboard_savegame_editor.png) | 🆕 **Neu** | Echter 1920p-Screenshot des Savegame-Editors im Live-Betrieb. |
| [`docs/screenshots/dashboard_autofleet.png`](docs/screenshots/dashboard_autofleet.png) | 🆕 **Neu** | Echter 1920p-Screenshot des Flotten-Autopiloten & 1-Klick-Modernisierungs-Centers. |
| [`docs/screenshots/dashboard_finances.png`](docs/screenshots/dashboard_finances.png) | 🆕 **Neu** | Echter 1920p-Screenshot der neuen Finanz-Ansicht mit Multi-Horizont-Analyse. |
| [`docs/screenshots/dashboard_overview.png`](docs/screenshots/dashboard_overview.png) | 🔄 **Geändert** | Aktualisierter echter Screenshot des Executive Dashboards mit allen 8 Tabs. |
| [`docs/screenshots/dashboard_lines.png`](docs/screenshots/dashboard_lines.png) | 🔄 **Geändert** | Aktualisierter echter Screenshot der Linien-Übersicht (`Alle Linien`). |
| [`docs/screenshots/dashboard_analytics.png`](docs/screenshots/dashboard_analytics.png) | 🔄 **Geändert** | Aktualisierter echter Screenshot der Diagramm-Wand (`Diagramme`). |
| [`companion-mod/tf3_telemetry/_metadata/0.png`](companion-mod/tf3_telemetry/_metadata/0.png) | 🔄 **Geändert** | Mod-Vorschaubild durch echten Dashboard-Screenshot ersetzt (keine KI-Grafiken). |
| `docs/screenshots/mod_preview_banner.jpg` | 🗑️ **Gelöscht** | Altes KI-generiertes Bannerbild entfernt (100 % echte Screenshots im gesamten Repo). |
| [`server.js`](server.js) | 🔄 **Geändert** | Neue REST-Endpunkte (`/api/savegames`, `/api/savegames/inspect`, `/api/savegames/patch`, `/api/fleet/*`), Closed-Loop-Evaluation, universelle Python-Binärsuche (`resolvePythonBin`) und Multi-Drive `stdout.txt`-Suche (`resolveStdoutPath`). |
| [`public/index.html`](public/index.html) | 🔄 **Geändert** | Integration von Tab 7 (**🤖 Auto-Flotte & Manager**), Tab 8 (**💰 Savegame-Editor**), globaler Horizont-Steuerleiste und Finanzen-Schnellzugriffs-Banner. |
| [`public/js/dashboard.js`](public/js/dashboard.js) | 🔄 **Geändert** | Multi-Horizont-Berechnungen, Autopilot-Steuerung, 1-Klick-Flottenmodernisierung, Closed-Loop-Aktionsauswertung und erweiterte `DE`/`EN`-Übersetzungen. |
| [`public/css/main.css`](public/css/main.css) & [`public/css/components.css`](public/css/components.css) | 🔄 **Geändert** | UI-Styling für Horizont-Leiste, Autopilot-Karten, Modernisierungs-Center und Savegame-Editor. |
| [`create_telemetry_mod.py`](create_telemetry_mod.py) | 🔄 **Geändert** | Universelle Erkennung des TF3-Spieleordners über Steam-Registry & Laufwerke `C:`–`Z:`, In-Game-IPC-Kommandos für Flottensteuerung und Export der mehrjährigen Finanzhistorie. |
| [`companion-mod/tf3_telemetry/content/telemetry.script.lua`](companion-mod/tf3_telemetry/content/telemetry.script.lua) & [`telemetry.live.lua`](telemetry.live.lua) | 🔄 **Geändert** | Aktualisierte Lua-Telemetrie- & IPC-Skripte (ohne hartcodierte Benutzerpfade). |
| [`companion-mod/tf3_telemetry/_content.json`](companion-mod/tf3_telemetry/_content.json) & [`modinfo.json`](companion-mod/tf3_telemetry/_metadata/modinfo.json) | 🔄 **Geändert** | IPC-Modul-Registrierung und aktualisierte Mod-Metadaten für `v1.1.0`. |
| [`start_cockpit.bat`](start_cockpit.bat) | 🔄 **Geändert** | 1-Klick-Starter prüft und installiert jetzt automatisch sowohl Node.js-Pakete (`npm install`) als auch das Python-Modul `zstandard`. |
| [`package.json`](package.json) & [`.gitignore`](.gitignore) | 🔄 **Geändert** | Versions-Bump auf `1.1.0` und sauberer Ausschluss aller lokalen Laufzeit-Konfigurationsdateien. |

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

### 6. 📈 Multi-Chart Telemetry Wall (`Tab 5`)
*6 synchronized historical charts tracking treasury balance, revenue vs. maintenance, passenger/cargo loads, and fleet utilization.*
![Analytics & Charts](docs/screenshots/dashboard_analytics.png)

</div>

---

# 🇬🇧 English Documentation

## 🌟 Overview

The **TF3 Telemetry, Fleet Autopilot & Savegame Editor Suite** is a second-screen-capable live dashboard, autonomous fleet manager, and savegame utility for **Transport Fever 3**.
Powered by a native in-game engine hook and a bi-directional IPC bridge, it extracts live vehicle positions, line loads, maintenance states, multi-year finances, and terminal backlogs while executing fleet optimizations in real time (`< 0.1 ms` engine overhead).

## ⚡ Complete Feature Overview (All 8 Cockpit Tabs)

1. **⚡ Tab 1: Executive Dashboard**:
   - Macro KPI cards (Bank Balance, Net Operating Profit across selectable horizons, Passenger & Cargo Utilization, Fleet Maintenance Penalty Costs, Loan & Interest Burden).
   - Structural Jump & Drop Detector filtering out normal cycle fluctuations (`< 20%`) to highlight real turnarounds and margin collapses.
2. **📋 Tab 2: All Lines (`Alle Linien`)**:
   - 5-category fleet classification (🚚 Road Cargo, 🚌 Public Transit, 🚆 Rail, 🚢 Maritime, ✈️ Aviation) with instant sorting, search, and per-line profit/utilization breakdown.
3. **🏦 Tab 3: Finances (`Finanzen`)**:
   - Multi-horizon comparison (*All-Time*, *1 In-Game Year*, *1 Month*, *7 Days*, *Live 60s*), multi-year in-game financial history charts, runway alerts, and direct shortcut to the Savegame Editor.
4. **🧠 Tab 4: Vehicle Advisor (`Fahrzeug-Berater`)**:
   - Automatic detection of traffic jams (`0 km/h` on open road/track), overcrowded terminal backlogs, empty runs (`100%` empty trips), and `$0` vehicle transfer recommendations.
5. **📈 Tab 5: Telemetry Chart Wall (`Diagramme`)**:
   - 6 synchronized high-density charts with in-game calendar timestamps.
6. **🔬 Tab 6: Line Inspector (`Linien-Details`)**:
   - Deep-dive diagnostics for any individual line, including per-vehicle load, speed, age, maintenance condition, and stop backlogs.
7. **🤖 Tab 7: Auto-Fleet & Line Manager (`Auto-Flotte & Manager`)**:
   - Autonomous **Auto-Buy**, **In-Place Auto-Modernize**, **Zero-Budget Auto-Shift**, and **Auto-Sell**, plus the **1-Click Fleet Modernization Center** and **Closed-Loop Before/After Action Evaluator**.
8. **💰 Tab 8: Savegame Editor (`Savegame-Editor`)**:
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
│       └── README.md           # Mod installation guide (EN / DE)
├── docs/                       # Documentation assets
│   └── screenshots/            # Real high-resolution cockpit screenshots
├── public/                     # Web Cockpit frontend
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
├── package.json                # Node.js project manifest (v1.1.0)
├── CHANGELOG.md                # Detailed release changelog & modified files list
├── LICENSE                     # MIT License
└── README.md                   # Primary project documentation (EN / DE)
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

*In-Game:* Load your savegame, open the mod settings dialog, enable **"TF3 Live Telemetrie & Cockpit"**, and launch your game.

---

### Step 2: Start the Web Cockpit Dashboard

1. **Prerequisites:** [Node.js](https://nodejs.org/) (v18+) and [Python](https://www.python.org/) (v3.8+, required for the Savegame Editor).
2. Double-click [`start_cockpit.bat`](start_cockpit.bat).
   * *[`start_cockpit.bat`](start_cockpit.bat) automatically installs both `node_modules` (`npm install`) and the Python `zstandard` package (`pip install zstandard`) on first launch!*
3. Your browser opens automatically at:
   ```text
   http://localhost:3000
   ```
4. **Tablet / Second-Screen Mode:** Click **"Tablet / Mobil"** in the top right bar and scan the QR code with your iPad or smartphone on the same Wi-Fi.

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

# 🇩🇪 Deutsche Dokumentation

## 🌟 Was bietet die TF3 Telemetrie, Autopilot & Savegame-Editor Suite?

Ein hochmodernes Echtzeit-Cockpit für **Transport Fever 3**, das Fahrzeug-, Linien-, Wartungs- und Finanzdaten ohne Performance-Verlust (`< 0.1 ms`) direkt aus der Spiel-Engine ausliest, deine Flotte auf Wunsch per **Autopilot** optimiert und über den integrierten **Savegame-Editor** direkten Zugriff auf **Kontostand (Bargeld)** und **Bank-Kredite** in deinen `.sav`-Spielständen bietet.

## 🚀 Schnellstart in 2 Schritten (Läuft auf jedem PC sofort)

1. **Companion-Mod installieren:**
   - Doppelklick auf [`install_mod.bat`](install_mod.bat) (oder `python create_telemetry_mod.py`). Das Skript findet deine Transport Fever 3 Installation auf jedem Laufwerk (`C:` bis `Z:`) automatisch.
   - Aktiviere beim Laden deines Spielstands den Mod **„TF3 Live Telemetrie & Cockpit"**.
2. **Cockpit starten:**
   - Doppelklick auf [`start_cockpit.bat`](start_cockpit.bat).
   - Beim ersten Start installiert das Skript alle benötigten Node.js-Pakete (`npm install`) sowie das Python-Modul `zstandard` für den Savegame-Editor vollautomatisch.
   - Das Dashboard öffnet sich automatisch unter **`http://localhost:3000`**.

## 💰 So nutzt du den neuen Savegame-Editor (`Tab 8`)

1. Öffne im Dashboard oben rechts den Tab **`💰 Savegame-Editor`** (oder klicke im Tab **`🏦 Finanzen`** auf den grünen Button **`💰 Savegame-Editor öffnen`**).
2. Dein Savegame-Ordner wird automatisch erkannt (bei Bedarf kannst du über **`📂 Ordner ändern / PC scannen`** zwischen verschiedenen Steam-/GSE-Profilen wechseln oder deinen gesamten PC nach `.sav`-Dateien durchsuchen lassen).
3. Wähle deinen Spielstand aus dem Dropdown-Menü:
   - **Kontostand ändern**: Gib deinen Wunschbetrag ein oder nutze die Schnell-Buttons (`$5 Mio` bis `$1 Mrd` bzw. `+$5 Mio` bis `+$100 Mio`).
   - **Kredite anpassen**: Ändere Kreditsumme, Laufzeit (Monate) und Zinssatz (`%`) deiner aktiven Kredite, tilge alle Schulden per 1-Klick (`$0 Schulden`) oder passe die 4 Kreditangebote der Bank an.
   - **Backup-Einstellung**: Über die Checkbox **`🛡️ Auto-Backup (_backup.sav) aktiv`** kannst du selbst entscheiden, ob vor dem Überschreiben ein Backup angelegt werden soll.
4. Klicke unten auf **`💾 Änderungen jetzt direkt ins Savegame (.sav) schreiben`** und lade den Spielstand anschließend in Transport Fever 3 neu!

---

## 🤝 Contributing & License

Contributions, issues, and feature requests are welcome! Feel free to open an [Issue](https://github.com/pono1012/TF3_Telemetry/issues) or submit a Pull Request.

Distributed under the **[MIT License](LICENSE)**. Developed by **pono1012**.
