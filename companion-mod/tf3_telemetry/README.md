# TF3 Live Telemetry, Autopilot & Cockpit Companion Mod (v1.1.0)

Native in-game C++/Lua engine hook and bi-directional IPC bridge for **Transport Fever 3**.
Streams real-time vehicle positions, line loads, maintenance states, multi-year financial statements, and terminal backlogs to the external Web Cockpit Dashboard while executing live fleet management commands (Auto-Buy, In-Place Modernize, Zero-Budget Vehicle Shift, and Auto-Sell) with zero frame-time lag (`< 0.1 ms` overhead).

---

## 🚀 Installation (English)

### Option A — 1-Click Automatic Installer (Recommended)
Run [`install_mod.bat`](../../install_mod.bat) or `python create_telemetry_mod.py` from the project root. It automatically discovers your Transport Fever 3 installation across Steam Registry, `libraryfolders.vdf`, and all drives (`C:`–`Z:`).

### Option B — Manual Installation
1. Copy the entire `tf3_telemetry` folder into your Transport Fever 3 mods directory:
   * **Steam:** `<SteamLibrary>/steamapps/common/Transport Fever 3/mods/`
   * **Release / Standalone:** `<GameFolder>/Transport Fever 3/mods/release/`
2. Launch the game or load your savegame.
3. Enable **"TF3 Live Telemetrie & Cockpit"** in your savegame mod settings.
4. Start the Web Cockpit via [`start_cockpit.bat`](../../start_cockpit.bat) -> `http://localhost:3000`.

---

## 🇩🇪 Installation (Deutsch)

### Option A — Automatischer 1-Klick-Installer (Empfohlen)
Doppelklicke im Hauptverzeichnis auf [`install_mod.bat`](../../install_mod.bat) (oder führe `python create_telemetry_mod.py` aus). Der Installer findet dein Transport Fever 3 Verzeichnis vollautomatisch über die Windows-Registry, Steam-Bibliotheken und alle Laufwerke (`C:`–`Z:`).

### Option B — Manuelle Installation
1. Kopiere den gesamten Ordner `tf3_telemetry` in dein Transport Fever 3 Mod-Verzeichnis:
   * **Steam:** `<Steam-Bibliothek>/steamapps/common/Transport Fever 3/mods/`
   * **Manuelle / Release-Version:** `<Spielverzeichnis>/Transport Fever 3/mods/release/`
2. Starte das Spiel oder lade deinen Spielstand.
3. Aktiviere den Mod **"TF3 Live Telemetrie & Cockpit"** in den Spielstand-Einstellungen.
4. Starte das Web-Cockpit über [`start_cockpit.bat`](../../start_cockpit.bat) -> `http://localhost:3000`.
