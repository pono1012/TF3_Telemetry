#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Transport Fever 3 - Universal Savegame Money & Loan Editor (V1)
Works on any PC (Steam, GOG, Epic, GSE/Goldberg, custom folders & drives):
  - Auto-discovers Python & auto-installs 'zstandard' if missing on a fresh PC
  - Auto-discovers TF3 savegame folders across Registry, Steam libraryfolders.vdf,
    %APPDATA%, %LOCALAPPDATA%, %USERPROFILE%, stdout.txt, and all drives C:..Z:
  - Supports custom savegame folder selection & deep PC scan
  - Configurable automatic backup toggle (createBackup: True / False)
"""

import os
import re
import sys
import glob
import json
import time
import shutil
import struct
import subprocess
from datetime import datetime

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
CONFIG_PATH = os.path.join(SCRIPT_DIR, "savegame_config.json")


def _ensure_zstandard():
    """
    Ensures 'zstandard' is importable on any PC:
      1. Try direct import.
      2. If missing, search other Python installations on this PC (pyenv, AppData, C:\Python*)
         and delegate if one already has zstandard.
      3. If none has it (fresh PC), auto-install zstandard via pip and import it.
    """
    try:
        import zstandard as zstd
        return zstd
    except ImportError:
        pass

    home = os.path.expanduser("~")
    local_app = os.environ.get("LOCALAPPDATA", os.path.join(home, "AppData", "Local"))
    prog_files = os.environ.get("ProgramFiles", r"C:\Program Files")

    py_patterns = [
        os.path.join(home, ".pyenv", "pyenv-win", "versions", "*", "python.exe"),
        os.path.join(local_app, "Programs", "Python", "Python*", "python.exe"),
        os.path.join(prog_files, "Python*", "python.exe"),
        r"C:\Python*\python.exe",
    ]
    cur_exe = os.path.normcase(os.path.abspath(sys.executable))
    if os.environ.get("TF3_SGE_DELEGATED") != "1":
        for pat in py_patterns:
            for cand in sorted(glob.glob(pat), reverse=True):
                if os.path.isfile(cand) and os.path.normcase(os.path.abspath(cand)) != cur_exe:
                    try:
                        chk = subprocess.run(
                            [cand, "-c", "import zstandard"],
                            stdout=subprocess.DEVNULL,
                            stderr=subprocess.DEVNULL,
                            timeout=5,
                        )
                        if chk.returncode == 0:
                            env = dict(os.environ)
                            env["TF3_SGE_DELEGATED"] = "1"
                            res = subprocess.run([cand] + sys.argv, capture_output=True, env=env)
                            sys.stdout.buffer.write(res.stdout)
                            sys.stderr.buffer.write(res.stderr)
                            sys.exit(res.returncode)
                    except Exception:
                        continue

    # Fresh PC fallback: auto-install zstandard via pip into current Python
    for extra_args in [[], ["--user"], ["--break-system-packages"]]:
        try:
            subprocess.check_call(
                [sys.executable, "-m", "pip", "install", "zstandard", "--quiet", "--disable-pip-version-check"] + extra_args,
                stdout=subprocess.DEVNULL,
                stderr=subprocess.DEVNULL,
                timeout=60,
            )
            import importlib
            importlib.invalidate_caches()
            import zstandard as zstd
            return zstd
        except Exception:
            continue

    print(json.dumps({
        "success": False,
        "error": f"Python-Paket 'zstandard' konnte nicht automatisch installiert werden ({sys.executable}). Bitte führe 'pip install zstandard' aus."
    }))
    sys.exit(1)


zstd = _ensure_zstandard()

TICKS_PER_MONTH = 121750.0  # 12 months = 1,461,000.0 ticks
TF3_APP_ID = "3493540"


def load_config():
    default_cfg = {
        "customSaveDir": "",
        "createBackup": True,
        "discoveredDirs": [],
    }
    if os.path.isfile(CONFIG_PATH):
        try:
            with open(CONFIG_PATH, "r", encoding="utf-8") as f:
                saved = json.load(f)
            if isinstance(saved, dict):
                default_cfg.update(saved)
        except Exception:
            pass
    return default_cfg


def save_config(cfg):
    try:
        with open(CONFIG_PATH, "w", encoding="utf-8") as f:
            json.dump(cfg, f, indent=2, ensure_ascii=False)
    except Exception:
        pass


def _get_steam_paths_from_registry():
    paths = []
    if os.name != "nt":
        return paths
    try:
        import winreg
        reg_keys = [
            (winreg.HKEY_CURRENT_USER, r"Software\Valve\Steam", "SteamPath"),
            (winreg.HKEY_LOCAL_MACHINE, r"SOFTWARE\WOW6432Node\Valve\Steam", "InstallPath"),
            (winreg.HKEY_LOCAL_MACHINE, r"SOFTWARE\Valve\Steam", "InstallPath"),
        ]
        for root, subkey, valname in reg_keys:
            try:
                with winreg.OpenKey(root, subkey) as k:
                    val, _ = winreg.QueryValueEx(k, valname)
                    if val and os.path.isdir(val):
                        paths.append(os.path.normpath(val))
            except Exception:
                continue
    except Exception:
        pass
    return paths


def _is_valid_tf3_sav(filepath):
    """Checks if a .sav file starts with Zstandard magic bytes (28 B5 2F FD)."""
    try:
        with open(filepath, "rb") as f:
            magic = f.read(4)
        return magic == b"\x28\xb5\x2f\xfd"
    except Exception:
        return False


def discover_all_save_dirs(deep_scan=False):
    """
    Universal Savegame Directory Discovery across any PC:
      1. Custom configured path in savegame_config.json
      2. Environment variable TF3_SAVE_DIR
      3. %APPDATA% & %LOCALAPPDATA% & %PUBLIC% (GSE Saves, Goldberg, SmartSteamEmu, CODEX, RUNE, standalone TF3)
      4. Windows Registry Steam install path & libraryfolders.vdf -> userdata/*/<AppID>/local/save
      5. Fixed drives C:..Z: standard Steam / Games locations
      6. Optional deep scan if requested or if 0 directories were found
    """
    cfg = load_config()
    candidates = []

    def add_cand(p):
        if not p:
            return
        norm = os.path.normpath(os.path.expandvars(os.path.expanduser(p)))
        if os.path.isdir(norm) and norm not in candidates:
            candidates.append(norm)

    # 1. Custom directory from config or env
    if cfg.get("customSaveDir"):
        add_cand(cfg["customSaveDir"])
    if os.environ.get("TF3_SAVE_DIR"):
        add_cand(os.environ["TF3_SAVE_DIR"])
    for prev_dir in cfg.get("discoveredDirs", []):
        add_cand(prev_dir)

    home = os.path.expanduser("~")
    appdata = os.environ.get("APPDATA", os.path.join(home, "AppData", "Roaming"))
    localappdata = os.environ.get("LOCALAPPDATA", os.path.join(home, "AppData", "Local"))
    public_dir = os.environ.get("PUBLIC", r"C:\Users\Public")

    # 2. Emulator & Standalone AppData locations (works for any Windows username)
    appdata_patterns = [
        os.path.join(appdata, "GSE Saves", TF3_APP_ID, "local", "save"),
        os.path.join(appdata, "Goldberg SteamEmu Saves", TF3_APP_ID, "local", "save"),
        os.path.join(appdata, "SmartSteamEmu", TF3_APP_ID, "local", "save"),
        os.path.join(appdata, "Steam", "CODEX", TF3_APP_ID, "local", "save"),
        os.path.join(appdata, "Transport Fever 3", "save"),
        os.path.join(localappdata, "Transport Fever 3", "save"),
        os.path.join(public_dir, "Documents", "Steam", "CODEX", TF3_APP_ID, "local", "save"),
        os.path.join(public_dir, "Documents", "Steam", "RUNE", TF3_APP_ID, "local", "save"),
        os.path.join(home, "Documents", "Transport Fever 3", "save"),
        # Linux / macOS standard paths
        os.path.join(home, ".local", "share", "Transport Fever 3", "save"),
        os.path.join(home, ".local", "share", "Steam", "userdata", "*", TF3_APP_ID, "local", "save"),
        os.path.join(home, ".steam", "steam", "userdata", "*", TF3_APP_ID, "local", "save"),
        os.path.join(home, "Library", "Application Support", "Transport Fever 3", "save"),
    ]
    for pat in appdata_patterns:
        if "*" in pat:
            for m in glob.glob(pat):
                add_cand(m)
        else:
            add_cand(pat)

    # 3. Steam Registry & all drives C:..Z:
    steam_roots = _get_steam_paths_from_registry()
    if os.name == "nt":
        for drv_code in range(ord("C"), ord("Z") + 1):
            drv = f"{chr(drv_code)}:\\"
            if os.path.exists(drv):
                for sub in ["Program Files (x86)\\Steam", "Program Files\\Steam", "Steam", "Games\\Steam", "Spiele\\Steam"]:
                    sp = os.path.join(drv, sub)
                    if os.path.isdir(sp) and sp not in steam_roots:
                        steam_roots.append(sp)

    for sr in list(steam_roots):
        vdf = os.path.join(sr, "config", "libraryfolders.vdf")
        if os.path.isfile(vdf):
            try:
                with open(vdf, "r", encoding="utf-8", errors="ignore") as f:
                    txt = f.read()
                for m in re.findall(r'"path"\s+"([^"]+)"', txt):
                    lib_path = os.path.normpath(m.replace("\\\\", "\\"))
                    if os.path.isdir(lib_path) and lib_path not in steam_roots:
                        steam_roots.append(lib_path)
            except Exception:
                pass

    for sr in steam_roots:
        for m in glob.glob(os.path.join(sr, "userdata", "*", TF3_APP_ID, "local", "save")):
            add_cand(m)
        for m in glob.glob(os.path.join(sr, "steamapps", "common", "Transport Fever 3", "save")):
            add_cand(m)

    # 4. Also scan other user profiles in C:\Users\* if current user runs as another account
    users_root = os.path.dirname(home)
    if os.path.isdir(users_root):
        for pat in [
            os.path.join(users_root, "*", "AppData", "Roaming", "GSE Saves", TF3_APP_ID, "local", "save"),
            os.path.join(users_root, "*", "AppData", "Roaming", "Goldberg SteamEmu Saves", TF3_APP_ID, "local", "save"),
            os.path.join(users_root, "*", "AppData", "Roaming", "Transport Fever 3", "save"),
        ]:
            for m in glob.glob(pat):
                add_cand(m)

    # Filter or score directories by whether they contain .sav files
    dirs_with_saves = []
    empty_valid_dirs = []
    for d in candidates:
        savs = glob.glob(os.path.join(d, "*.sav"))
        if savs:
            latest_mtime = max((os.path.getmtime(s) for s in savs), default=0)
            dirs_with_saves.append((d, len(savs), latest_mtime))
        else:
            empty_valid_dirs.append((d, 0, 0))

    # 5. Deep Scan fallback if requested or if no savegames found at all
    if deep_scan or len(dirs_with_saves) == 0:
        search_roots = [appdata, localappdata, os.path.join(home, "Documents")]
        if deep_scan and os.name == "nt":
            for drv_code in range(ord("C"), ord("Z") + 1):
                drv = f"{chr(drv_code)}:\\"
                if os.path.exists(drv):
                    for top in ["Games", "Spiele", "Steam", "SteamLibrary", "Transport Fever 3"]:
                        tp = os.path.join(drv, top)
                        if os.path.isdir(tp) and tp not in search_roots:
                            search_roots.append(tp)

        skip_dirs = {"windows", "$recycle.bin", "system volume information", "node_modules", ".git", "programdata", "temp", "tmp"}
        for root_dir in search_roots:
            if not os.path.isdir(root_dir):
                continue
            base_depth = root_dir.rstrip(os.sep).count(os.sep)
            for cur_root, dirnames, filenames in os.walk(root_dir):
                depth = cur_root.count(os.sep) - base_depth
                if depth > 5:
                    dirnames[:] = []
                    continue
                dirnames[:] = [dn for dn in dirnames if dn.lower() not in skip_dirs and not dn.startswith(".")]
                sav_files = [fn for fn in filenames if fn.lower().endswith(".sav")]
                if sav_files:
                    first_sav = os.path.join(cur_root, sav_files[0])
                    if _is_valid_tf3_sav(first_sav):
                        norm_cur = os.path.normpath(cur_root)
                        if not any(x[0] == norm_cur for x in dirs_with_saves):
                            latest_m = max((os.path.getmtime(os.path.join(norm_cur, sf)) for sf in sav_files), default=0)
                            dirs_with_saves.append((norm_cur, len(sav_files), latest_m))

    # Sort directories: customSaveDir first (if valid), otherwise by newest savegame mtime
    custom_norm = os.path.normpath(os.path.expandvars(os.path.expanduser(cfg["customSaveDir"]))) if cfg.get("customSaveDir") else ""
    dirs_with_saves.sort(key=lambda x: (1 if x[0] == custom_norm else 0, x[2]), reverse=True)

    all_info = [
        {"path": d, "saveCount": cnt, "latestMtime": mt}
        for (d, cnt, mt) in (dirs_with_saves + empty_valid_dirs)
    ]

    # Persist discovered non-empty dirs in config for instant future lookups
    discovered_paths = [x[0] for x in dirs_with_saves]
    if discovered_paths != cfg.get("discoveredDirs"):
        cfg["discoveredDirs"] = discovered_paths
        save_config(cfg)

    return all_info


def get_save_dir():
    cfg = load_config()
    if cfg.get("customSaveDir"):
        custom_norm = os.path.normpath(os.path.expandvars(os.path.expanduser(cfg["customSaveDir"])))
        if os.path.isdir(custom_norm):
            return custom_norm

    discovered = discover_all_save_dirs(deep_scan=False)
    if discovered:
        return discovered[0]["path"]

    home = os.path.expanduser("~")
    appdata = os.environ.get("APPDATA", os.path.join(home, "AppData", "Roaming"))
    return os.path.join(appdata, "GSE Saves", TF3_APP_ID, "local", "save")


def resolve_save_path(file_arg):
    if not file_arg:
        raise ValueError("Keine Savegame-Datei angegeben.")
    expanded = os.path.normpath(os.path.expandvars(os.path.expanduser(file_arg)))
    if os.path.isabs(expanded) and os.path.isfile(expanded):
        return expanded
    save_dir = get_save_dir()
    if not file_arg.lower().endswith(".sav"):
        file_arg += ".sav"
    cand = os.path.join(save_dir, os.path.basename(file_arg))
    if os.path.isfile(cand):
        return os.path.normpath(cand)
    # Also check all other discovered directories in case user switched
    for d_info in discover_all_save_dirs(deep_scan=False):
        alt = os.path.join(d_info["path"], os.path.basename(file_arg))
        if os.path.isfile(alt):
            return os.path.normpath(alt)
    raise FileNotFoundError(f"Savegame nicht gefunden: {cand}")


def list_savegames(deep_scan=False):
    cfg = load_config()
    discovered = discover_all_save_dirs(deep_scan=deep_scan)
    save_dir = get_save_dir()
    if not os.path.isdir(save_dir) and discovered:
        save_dir = discovered[0]["path"]

    if not os.path.isdir(save_dir):
        return {
            "success": True,
            "saveDir": save_dir,
            "discoveredDirs": discovered,
            "config": cfg,
            "count": 0,
            "files": [],
        }

    files = []
    dctx = zstd.ZstdDecompressor()
    for p in glob.glob(os.path.join(save_dir, "*.sav")):
        try:
            st = os.stat(p)
            fname = os.path.basename(p)
            stem = fname[:-4]
            has_jpg = os.path.isfile(os.path.join(save_dir, stem + ".jpg"))
            hdr_bal = 0
            hdr_pop = 0
            try:
                with open(p, "rb") as f:
                    hdr = dctx.stream_reader(f).read(64)
                if len(hdr) >= 36:
                    hdr_bal = struct.unpack("<q", hdr[24:32])[0]
                    hdr_pop = struct.unpack("<I", hdr[32:36])[0]
            except Exception:
                pass

            files.append({
                "filename": fname,
                "name": stem,
                "sizeBytes": st.st_size,
                "sizeMB": round(st.st_size / (1024 * 1024), 2),
                "mtime": st.st_mtime,
                "mtimeFormatted": datetime.fromtimestamp(st.st_mtime).strftime("%d.%m.%Y %H:%M:%S"),
                "balance": hdr_bal,
                "population": hdr_pop,
                "hasPreview": has_jpg,
                "isBackup": "_backup" in stem.lower() or "_bak_" in stem.lower() or "_original" in stem.lower(),
                "isAutosave": stem.lower().startswith("autosave_") or stem.lower().startswith("crash_"),
            })
        except Exception:
            continue

    files.sort(key=lambda x: x["mtime"], reverse=True)
    return {
        "success": True,
        "saveDir": save_dir,
        "discoveredDirs": discovered,
        "config": cfg,
        "count": len(files),
        "files": files,
    }


def update_editor_config(payload):
    cfg = load_config()
    if "createBackup" in payload:
        cfg["createBackup"] = bool(payload["createBackup"])
    if "customSaveDir" in payload:
        raw_dir = str(payload["customSaveDir"] or "").strip()
        if raw_dir:
            norm_dir = os.path.normpath(os.path.expandvars(os.path.expanduser(raw_dir)))
            # If user pasted a path to a .sav file directly, use its parent directory
            if os.path.isfile(norm_dir):
                norm_dir = os.path.dirname(norm_dir)
            if not os.path.isdir(norm_dir):
                raise FileNotFoundError(f"Ordner existiert nicht: {norm_dir}")
            cfg["customSaveDir"] = norm_dir
        else:
            cfg["customSaveDir"] = ""
    save_config(cfg)
    return list_savegames(deep_scan=bool(payload.get("deepScan", False)))


def cleanup_backups():
    save_dir = get_save_dir()
    removed = []
    if os.path.isdir(save_dir):
        for p in glob.glob(os.path.join(save_dir, "*.sav")):
            fname = os.path.basename(p)
            stem = fname[:-4].lower()
            if stem.endswith("_backup") or stem.endswith("_backup_latest") or "_bak_" in stem:
                try:
                    os.remove(p)
                    removed.append(fname)
                except Exception:
                    pass
    res = list_savegames(deep_scan=False)
    res["removedBackups"] = removed
    return res


def locate_account_offsets(data):
    """
    Finds the 3 exact locations where player balance & loan are stored in decompressed .sav bytes:
      1. Header balance (@24)
      2. Company Summary struct right before '%d Point(s) for Company Value'
      3. ECS Account component right after the journal entries block following 'barrier_track_b.edge'
    Also falls back to matching struct.pack('<q', hdr_bal) in the first 3 MB if needed.
    """
    hdr_bal = struct.unpack("<q", data[24:32])[0]
    hdr_pop = struct.unpack("<I", data[32:36])[0]

    # 1. Company Summary via "%d Point(s) for Company Value"
    p_cv = data.find(b"%d Point(s) for Company Value", 0, 5_000_000)
    cs_off = -1
    cs_bal, cs_loan, cs_val = hdr_bal, 0, 0
    if p_cv != -1:
        for pos in range(max(0, p_cv - 250), p_cv - 140):
            a, b, c, bal, loan, cv = struct.unpack("<6q", data[pos:pos + 48])
            if a >= 0 and b >= 0 and a + b == c and (bal == hdr_bal or c > 0):
                if bal == hdr_bal:
                    cs_off = pos + 24
                    cs_bal, cs_loan, cs_val = bal, loan, cv
                    break

    # 2. ECS Account via barrier_track_b.edge + journal_count * 21
    p_edge = data.find(b"infrastructure/edge_addons/barrier_track_b.edge", 0, 5_000_000)
    acc_off = -1
    acc_bal, acc_loan = hdr_bal, cs_loan
    last_journal_time = 0
    if p_edge != -1:
        cur = p_edge + len(b"infrastructure/edge_addons/barrier_track_b.edge") + 8
        idx_01 = data.find(b"\x01\x00\x00\x00\x00", cur, cur + 512)
        while idx_01 != -1:
            j_count = struct.unpack("<I", data[idx_01 + 5:idx_01 + 9])[0]
            cand = idx_01 + 9 + j_count * 21
            if cand + 16 <= len(data):
                b_val, l_val = struct.unpack("<2q", data[cand:cand + 16])
                if b_val == hdr_bal and (cs_off == -1 or l_val == cs_loan):
                    acc_off = cand
                    acc_bal, acc_loan = b_val, l_val
                    if j_count > 0:
                        last_journal_time = struct.unpack("<q", data[cand - 16:cand - 8])[0]
                    break
            idx_01 = data.find(b"\x01\x00\x00\x00\x00", idx_01 + 1, cur + 512)

    # 3. Fallback search if hdr_bal != 0 and either cs_off or acc_off wasn't matched
    if (cs_off == -1 or acc_off == -1) and abs(hdr_bal) > 100:
        needle = struct.pack("<q", hdr_bal)
        matches = []
        idx = 32
        while True:
            idx = data.find(needle, idx, 3_500_000)
            if idx == -1:
                break
            matches.append(idx)
            idx += 1
        if cs_off == -1 and len(matches) >= 1:
            cs_off = matches[0]
            cs_bal, cs_loan, cs_val = struct.unpack("<3q", data[cs_off:cs_off + 24])
        if acc_off == -1 and len(matches) >= 2:
            for m in matches[1:]:
                b_val, l_val = struct.unpack("<2q", data[m:m + 16])
                if l_val == cs_loan:
                    acc_off = m
                    acc_bal, acc_loan = b_val, l_val
                    break

    return {
        "headerOffset": 24,
        "headerBalance": hdr_bal,
        "population": hdr_pop,
        "companyOffset": cs_off,
        "companyBalance": cs_bal,
        "companyLoan": cs_loan,
        "companyValue": cs_val,
        "accountOffset": acc_off,
        "accountBalance": acc_bal,
        "accountLoan": acc_loan,
        "lastJournalTime": last_journal_time,
    }


def parse_loan_section(data):
    """
    Locates game_mechanics/finance/loan.gs and parses:
      - availableLoans (including cooldown slots and active offers)
      - freeId
      - obtainedLoans (active loans taken by the player)
    """
    p_loan = data.find(b"game_mechanics/finance/loan.gs")
    if p_loan == -1:
        return None
    p_end = data.find(b"game_mechanics/fun_elements", p_loan)
    if p_end == -1:
        p_end = min(len(data), p_loan + 5000)

    chunk = data[p_loan:p_end]
    avail_key = chunk.find(b"availableLoans\x04\x00\x00\x00\x01")
    free_key = chunk.find(b"freeId\x02\x00\x00\x00")
    obt_key = chunk.find(b"obtainedLoans\x04\x00\x00\x00\x01")
    tail_key = chunk.find(b"\x01\x02\x00\x00\x00\x06\x00\x00\x00Obtain", obt_key if obt_key != -1 else 0)

    free_id = 1.0
    free_id_abs_off = -1
    if free_key != -1:
        free_id_abs_off = p_loan + free_key + 10
        free_id = struct.unpack("<d", data[free_id_abs_off:free_id_abs_off + 8])[0]

    # Parse availableLoans
    available_loans = []
    max_birth_day = 0.0
    if avail_key != -1 and obt_key != -1:
        avail_sub = chunk[avail_key:obt_key]
        avail_count = struct.unpack("<I", avail_sub[19:23])[0]
        pos = 23
        for idx in range(avail_count):
            t_marker = avail_sub.find(b"\x04\x00\x00\x00\x01", pos)
            if t_marker == -1:
                break
            n_fields = struct.unpack("<I", avail_sub[t_marker + 5:t_marker + 9])[0]
            next_t = avail_sub.find(b"\x04\x00\x00\x00\x01", t_marker + 9)
            entry_end = next_t if next_t != -1 else len(avail_sub)
            entry_bytes = avail_sub[t_marker:entry_end]
            abs_entry_start = p_loan + avail_key + t_marker

            t_idx = entry_bytes.find(b"type\x03\x00\x00\x00")
            ltype = "Unknown"
            if t_idx != -1:
                t_len = struct.unpack("<I", entry_bytes[t_idx + 8:t_idx + 12])[0]
                ltype = entry_bytes[t_idx + 12:t_idx + 12 + t_len].decode("utf-8", errors="ignore")

            if n_fields <= 2 or b"amount\x02\x00\x00\x00" not in entry_bytes:
                cd_idx = entry_bytes.find(b"cooldownUntil\x02\x00\x00\x00")
                cd_val = struct.unpack("<d", entry_bytes[cd_idx + 17:cd_idx + 25])[0] if cd_idx != -1 else 0.0
                available_loans.append({
                    "index": idx,
                    "type": ltype,
                    "onCooldown": True,
                    "cooldownUntil": cd_val,
                    "amount": 0,
                    "durationMonths": 0,
                    "durationYears": 0,
                    "interestPct": 0,
                })
            else:
                a_idx = entry_bytes.find(b"amount\x02\x00\x00\x00")
                b_idx = entry_bytes.find(b"birthDay\x02\x00\x00\x00")
                d_idx = entry_bytes.find(b"duration\x02\x00\x00\x00")
                p_idx = entry_bytes.find(b"percentage\x02\x00\x00\x00")

                amt = struct.unpack("<d", entry_bytes[a_idx + 10:a_idx + 18])[0]
                bday = struct.unpack("<d", entry_bytes[b_idx + 12:b_idx + 20])[0] if b_idx != -1 else 0.0
                if bday > max_birth_day:
                    max_birth_day = bday
                dur = struct.unpack("<d", entry_bytes[d_idx + 12:d_idx + 20])[0]
                pct = struct.unpack("<d", entry_bytes[p_idx + 14:p_idx + 22])[0]

                dur_months = max(1, int(round(dur / TICKS_PER_MONTH)))
                dur_years = round(dur_months / 12.0, 2)
                interest_pct = round(pct * 100.0, 4)
                ann_principal = int(round(amt / (dur_months / 12.0)))
                ann_interest = int(round(amt * pct))

                available_loans.append({
                    "index": idx,
                    "type": ltype,
                    "onCooldown": False,
                    "amount": int(round(amt)),
                    "durationMonths": dur_months,
                    "durationYears": dur_years,
                    "interestPct": interest_pct,
                    "annualPrincipal": ann_principal,
                    "annualInterest": ann_interest,
                    "annualTotal": ann_principal + ann_interest,
                    "_offsets": {
                        "amount": abs_entry_start + a_idx + 10,
                        "duration": abs_entry_start + d_idx + 12,
                        "percentage": abs_entry_start + p_idx + 14,
                    },
                })
            pos = entry_end

    # Parse obtainedLoans
    obtained_loans = []
    obt_abs_start = p_loan + obt_key if obt_key != -1 else -1
    obt_abs_end = p_loan + tail_key if tail_key != -1 else -1
    if obt_key != -1 and tail_key != -1:
        obt_sub = chunk[obt_key:tail_key]
        obt_count = struct.unpack("<I", obt_sub[18:22])[0]
        pos = 22
        for idx in range(obt_count):
            t_marker = obt_sub.find(b"\x04\x00\x00\x00\x01", pos)
            if t_marker == -1:
                break
            next_t = obt_sub.find(b"\x04\x00\x00\x00\x01", t_marker + 9)
            entry_end = next_t if next_t != -1 else len(obt_sub)
            entry_bytes = obt_sub[t_marker:entry_end]
            abs_entry_start = p_loan + obt_key + t_marker

            a_idx = entry_bytes.find(b"amount\x02\x00\x00\x00")
            d_idx = entry_bytes.find(b"duration\x02\x00\x00\x00")
            id_idx = entry_bytes.find(b"id\x02\x00\x00\x00")
            lp_idx = entry_bytes.find(b"lastPayDay\x02\x00\x00\x00")
            p_idx = entry_bytes.find(b"percentage\x02\x00\x00\x00")
            tp_idx = entry_bytes.find(b"timesPaid\x02\x00\x00\x00")
            t_idx = entry_bytes.find(b"type\x03\x00\x00\x00")

            amt = struct.unpack("<d", entry_bytes[a_idx + 10:a_idx + 18])[0]
            dur = struct.unpack("<d", entry_bytes[d_idx + 12:d_idx + 20])[0]
            lid = struct.unpack("<d", entry_bytes[id_idx + 6:id_idx + 14])[0] if id_idx != -1 else float(idx)
            lpd = struct.unpack("<d", entry_bytes[lp_idx + 14:lp_idx + 22])[0] if lp_idx != -1 else 0.0
            if lpd > max_birth_day:
                max_birth_day = lpd
            pct = struct.unpack("<d", entry_bytes[p_idx + 14:p_idx + 22])[0]
            tp = struct.unpack("<d", entry_bytes[tp_idx + 13:tp_idx + 21])[0] if tp_idx != -1 else 0.0

            ltype = "Small"
            if t_idx != -1:
                t_len = struct.unpack("<I", entry_bytes[t_idx + 8:t_idx + 12])[0]
                ltype = entry_bytes[t_idx + 12:t_idx + 12 + t_len].decode("utf-8", errors="ignore")

            dur_months = max(1, int(round(dur / TICKS_PER_MONTH)))
            dur_years = round(dur_months / 12.0, 2)
            paid_months = max(0, int(round(tp)))
            rem_months = max(0, dur_months - paid_months)
            rem_principal = int(round(amt * rem_months / dur_months))
            interest_pct = round(pct * 100.0, 4)
            ann_principal = int(round(amt / (dur_months / 12.0)))
            ann_interest = int(round(rem_principal * pct))

            obtained_loans.append({
                "index": idx,
                "id": int(round(lid)),
                "type": ltype,
                "amount": int(round(amt)),
                "durationMonths": dur_months,
                "durationYears": dur_years,
                "interestPct": interest_pct,
                "timesPaid": paid_months,
                "remainingMonths": rem_months,
                "remainingPrincipal": rem_principal,
                "annualPrincipal": ann_principal,
                "annualInterest": ann_interest,
                "annualTotal": ann_principal + ann_interest,
                "lastPayDay": lpd,
                "_offsets": {
                    "amount": abs_entry_start + a_idx + 10,
                    "duration": abs_entry_start + d_idx + 12,
                    "percentage": abs_entry_start + p_idx + 14,
                    "timesPaid": (abs_entry_start + tp_idx + 13) if tp_idx != -1 else -1,
                },
            })
            pos = entry_end

    return {
        "loanGsOffset": p_loan,
        "freeId": free_id,
        "freeIdOffset": free_id_abs_off,
        "maxGameTick": max_birth_day,
        "obtainedStartOffset": obt_abs_start,
        "obtainedEndOffset": obt_abs_end,
        "availableLoans": available_loans,
        "obtainedLoans": obtained_loans,
    }


def serialize_obtained_loans(loans_list):
    """
    Serializes the obtainedLoans key + Lua table in TF3's exact binary format.
    """
    out = bytearray(b"obtainedLoans\x04\x00\x00\x00\x01")
    out += struct.pack("<I", len(loans_list))
    for i, ln in enumerate(loans_list):
        idx_1based = float(i + 1)
        amt = float(ln["amount"])
        dur_ticks = float(ln["durationMonths"]) * TICKS_PER_MONTH
        lid = float(ln.get("id", i + 1))
        lpd = float(ln.get("lastPayDay", 0.0))
        pct = float(ln["interestPct"]) / 100.0
        tp = float(ln.get("timesPaid", 0.0))
        ltype = str(ln.get("type", "ExtraLarge")).encode("utf-8")

        out += b"\x02\x00\x00\x00" + struct.pack("<d", idx_1based)
        out += b"\x04\x00\x00\x00\x01\x07\x00\x00\x00"
        out += b"\x03\x00\x00\x00\x06\x00\x00\x00amount\x02\x00\x00\x00" + struct.pack("<d", amt)
        out += b"\x03\x00\x00\x00\x08\x00\x00\x00duration\x02\x00\x00\x00" + struct.pack("<d", dur_ticks)
        out += b"\x03\x00\x00\x00\x02\x00\x00\x00id\x02\x00\x00\x00" + struct.pack("<d", lid)
        out += b"\x03\x00\x00\x00\n\x00\x00\x00lastPayDay\x02\x00\x00\x00" + struct.pack("<d", lpd)
        out += b"\x03\x00\x00\x00\n\x00\x00\x00percentage\x02\x00\x00\x00" + struct.pack("<d", pct)
        out += b"\x03\x00\x00\x00\t\x00\x00\x00timesPaid\x02\x00\x00\x00" + struct.pack("<d", tp)
        out += b"\x03\x00\x00\x00\x04\x00\x00\x00type\x03\x00\x00\x00" + struct.pack("<I", len(ltype)) + ltype
    return bytes(out)


def inspect_savegame(file_arg):
    sav_path = resolve_save_path(file_arg)
    t0 = time.time()
    st = os.stat(sav_path)

    dctx = zstd.ZstdDecompressor()
    with open(sav_path, "rb") as f:
        data = dctx.stream_reader(f).read()

    acc = locate_account_offsets(data)
    loans = parse_loan_section(data)

    avail_clean = []
    if loans and loans["availableLoans"]:
        for item in loans["availableLoans"]:
            c = dict(item)
            c.pop("_offsets", None)
            avail_clean.append(c)

    obt_clean = []
    if loans and loans["obtainedLoans"]:
        for item in loans["obtainedLoans"]:
            c = dict(item)
            c.pop("_offsets", None)
            obt_clean.append(c)

    total_ann_principal = sum(x.get("annualPrincipal", 0) for x in obt_clean)
    total_ann_interest = sum(x.get("annualInterest", 0) for x in obt_clean)

    return {
        "success": True,
        "filename": os.path.basename(sav_path),
        "path": sav_path,
        "sizeBytes": st.st_size,
        "sizeMB": round(st.st_size / (1024 * 1024), 2),
        "decompressedMB": round(len(data) / (1024 * 1024), 2),
        "mtime": st.st_mtime,
        "mtimeFormatted": datetime.fromtimestamp(st.st_mtime).strftime("%d.%m.%Y %H:%M:%S"),
        "balance": acc["headerBalance"],
        "companyBalance": acc["companyBalance"],
        "accountBalance": acc["accountBalance"],
        "loanTotal": acc["companyLoan"],
        "companyValue": acc["companyValue"],
        "population": acc["population"],
        "annualLoanPrincipal": total_ann_principal,
        "annualLoanInterest": total_ann_interest,
        "annualLoanTotal": total_ann_principal + total_ann_interest,
        "obtainedLoans": obt_clean,
        "availableLoans": avail_clean,
        "elapsedMs": int(round((time.time() - t0) * 1000)),
    }


def patch_savegame(payload):
    cfg = load_config()
    file_arg = payload.get("file")
    sav_path = resolve_save_path(file_arg)
    save_dir = os.path.dirname(sav_path)
    src_fname = os.path.basename(sav_path)
    src_stem = src_fname[:-4]

    # Respect createBackup from payload or persisted config
    create_backup = payload.get("createBackup")
    if create_backup is None:
        create_backup = cfg.get("createBackup", True)
    else:
        create_backup = bool(create_backup)
        if cfg.get("createBackup") != create_backup:
            cfg["createBackup"] = create_backup
            save_config(cfg)

    t0 = time.time()
    dctx = zstd.ZstdDecompressor()
    with open(sav_path, "rb") as f:
        content = bytearray(dctx.stream_reader(f).read())

    acc = locate_account_offsets(content)
    loans = parse_loan_section(content)
    if acc["companyOffset"] == -1 or acc["accountOffset"] == -1:
        raise RuntimeError(f"Konnte Kontostand-Offsets in {src_fname} nicht eindeutig finden (cs={acc['companyOffset']}, acc={acc['accountOffset']})")

    old_bal = acc["headerBalance"]
    old_loan = acc["companyLoan"]
    old_cv = acc["companyValue"]

    # 1. Determine new balance
    new_bal = old_bal
    if payload.get("newBalance") is not None and payload.get("newBalance") != "":
        new_bal = int(round(float(payload["newBalance"])))
    elif payload.get("addBalance") is not None and payload.get("addBalance") != "":
        new_bal = old_bal + int(round(float(payload["addBalance"])))

    changes_log = []

    # 2. Update availableLoans in-place (8-byte floats)
    if loans and payload.get("availableLoans"):
        avail_map = {item["index"]: item for item in loans["availableLoans"] if not item.get("onCooldown")}
        for upd in payload["availableLoans"]:
            idx = int(upd.get("index", -1))
            if idx in avail_map and "_offsets" in avail_map[idx]:
                offs = avail_map[idx]["_offsets"]
                changed_this = False
                if upd.get("amount") is not None:
                    val = float(upd["amount"])
                    if int(round(val)) != avail_map[idx]["amount"]:
                        changed_this = True
                    content[offs["amount"]:offs["amount"] + 8] = struct.pack("<d", val)
                if upd.get("durationMonths") is not None:
                    dur_m = max(1, int(round(float(upd["durationMonths"]))))
                    if dur_m != avail_map[idx]["durationMonths"]:
                        changed_this = True
                    content[offs["duration"]:offs["duration"] + 8] = struct.pack("<d", dur_m * TICKS_PER_MONTH)
                if upd.get("interestPct") is not None:
                    pct = max(0.0, float(upd["interestPct"])) / 100.0
                    if round(pct * 100.0, 3) != round(avail_map[idx]["interestPct"], 3):
                        changed_this = True
                    content[offs["percentage"]:offs["percentage"] + 8] = struct.pack("<d", pct)
                if changed_this:
                    changes_log.append(f"Bank-Angebot #{idx+1} ({avail_map[idx]['type']}) aktualisiert")

    # 3. Update existing obtainedLoans in-place OR rebuild obtainedLoans if adding/removing
    new_loan_total = old_loan
    if loans:
        cur_obtained = [dict(x) for x in loans["obtainedLoans"]]
        structural_loan_change = False

        if payload.get("clearObtainedLoans"):
            cur_obtained = []
            structural_loan_change = True
            changes_log.append("Alle aktiven Kredite vollständig getilgt ($0 Schulden)")

        elif payload.get("removeObtainedLoanIndex") is not None:
            rm_idx = int(payload["removeObtainedLoanIndex"])
            cur_obtained = [x for x in cur_obtained if x["index"] != rm_idx]
            structural_loan_change = True
            changes_log.append(f"Aktiver Kredit #{rm_idx+1} gelöscht/getilgt")

        if payload.get("obtainedLoans") and not payload.get("clearObtainedLoans"):
            obt_by_idx = {x["index"]: x for x in cur_obtained}
            for upd in payload["obtainedLoans"]:
                idx = int(upd.get("index", -1))
                if idx in obt_by_idx:
                    item = obt_by_idx[idx]
                    if upd.get("amount") is not None:
                        item["amount"] = int(round(float(upd["amount"])))
                    if upd.get("durationMonths") is not None:
                        item["durationMonths"] = max(1, int(round(float(upd["durationMonths"]))))
                    if upd.get("interestPct") is not None:
                        item["interestPct"] = max(0.0, float(upd["interestPct"]))
                    if upd.get("resetTimesPaid"):
                        item["timesPaid"] = 0
                    elif upd.get("timesPaid") is not None:
                        item["timesPaid"] = max(0, int(round(float(upd["timesPaid"]))))

                    if not structural_loan_change and "_offsets" in item:
                        offs = item["_offsets"]
                        content[offs["amount"]:offs["amount"] + 8] = struct.pack("<d", float(item["amount"]))
                        content[offs["duration"]:offs["duration"] + 8] = struct.pack("<d", float(item["durationMonths"]) * TICKS_PER_MONTH)
                        content[offs["percentage"]:offs["percentage"] + 8] = struct.pack("<d", float(item["interestPct"]) / 100.0)
                        if offs["timesPaid"] != -1:
                            content[offs["timesPaid"]:offs["timesPaid"] + 8] = struct.pack("<d", float(item["timesPaid"]))
                    changes_log.append(
                        f"Aktiver Kredit #{idx+1} ({item['type']}): ${item['amount']:,}, {item['durationMonths']} Mon., {item['interestPct']}% Zins"
                    )

        if payload.get("addObtainedLoan"):
            add_cfg = payload["addObtainedLoan"]
            amt = int(round(float(add_cfg.get("amount", 50_000_000))))
            dur_m = max(1, int(round(float(add_cfg.get("durationMonths", 120)))))
            pct = max(0.0, float(add_cfg.get("interestPct", 1.5)))
            ltype = str(add_cfg.get("type", "ExtraLarge"))
            next_id = loans["freeId"]
            game_tick = loans["maxGameTick"] or float(acc["lastJournalTime"] or 1461000.0)

            cur_obtained.append({
                "index": len(cur_obtained),
                "id": next_id,
                "type": ltype,
                "amount": amt,
                "durationMonths": dur_m,
                "interestPct": pct,
                "timesPaid": 0,
                "lastPayDay": game_tick,
            })
            if loans["freeIdOffset"] != -1:
                content[loans["freeIdOffset"]:loans["freeIdOffset"] + 8] = struct.pack("<d", float(next_id + 1.0))

            if add_cfg.get("creditToBalance", True) and payload.get("newBalance") is None:
                new_bal += amt
                changes_log.append(f"Kredit-Auszahlung +${amt:,} auf Kontostand gebucht")

            structural_loan_change = True
            changes_log.append(f"Neuer aktiver Kredit hinzugefügt: ${amt:,}, {dur_m} Mon., {pct}% Zins")

        if structural_loan_change and loans["obtainedStartOffset"] != -1 and loans["obtainedEndOffset"] != -1:
            new_obt_bytes = serialize_obtained_loans(cur_obtained)
            s_off = loans["obtainedStartOffset"]
            e_off = loans["obtainedEndOffset"]
            content[s_off:e_off] = new_obt_bytes

        if payload.get("obtainedLoans") or structural_loan_change:
            total_rem = 0
            for x in cur_obtained:
                dm = max(1, int(x["durationMonths"]))
                tp = max(0, min(dm, int(x.get("timesPaid", 0))))
                rem_m = dm - tp
                total_rem += int(round(float(x["amount"]) * rem_m / dm))
            new_loan_total = total_rem

    if payload.get("newLoanTotal") is not None and payload.get("newLoanTotal") != "":
        new_loan_total = int(round(float(payload["newLoanTotal"])))

    # 4. Write balance and loanTotal to Header, Company Summary, and ECS Account
    cs_off = acc["companyOffset"]
    acc_off = acc["accountOffset"]
    new_cv = old_cv + (new_bal - old_bal) - (new_loan_total - old_loan)

    content[24:32] = struct.pack("<q", new_bal)
    content[cs_off:cs_off + 8] = struct.pack("<q", new_bal)
    content[cs_off + 8:cs_off + 16] = struct.pack("<q", new_loan_total)
    content[cs_off + 16:cs_off + 24] = struct.pack("<q", new_cv)

    content[acc_off:acc_off + 8] = struct.pack("<q", new_bal)
    content[acc_off + 8:acc_off + 16] = struct.pack("<q", new_loan_total)

    if new_bal != old_bal:
        changes_log.insert(0, f"Kontostand: ${old_bal:,} -> ${new_bal:,}")
    if new_loan_total != old_loan:
        changes_log.append(f"Gesamtschulden (Account.loan): ${old_loan:,} -> ${new_loan_total:,}")

    # 5. Determine target path & optional backup
    target_arg = (payload.get("targetFile") or "").strip()
    backup_path = None
    if not target_arg or os.path.basename(target_arg).lower() == src_fname.lower():
        target_path = sav_path
        if create_backup:
            bak_cand = os.path.join(save_dir, f"{src_stem}_backup.sav")
            if not os.path.isfile(bak_cand):
                shutil.copy2(sav_path, bak_cand)
                backup_path = bak_cand
            else:
                bak_latest = os.path.join(save_dir, f"{src_stem}_backup_latest.sav")
                shutil.copy2(sav_path, bak_latest)
                backup_path = bak_latest
    else:
        if not target_arg.lower().endswith(".sav"):
            target_arg += ".sav"
        target_path = os.path.join(save_dir, os.path.basename(target_arg))
        target_stem = os.path.basename(target_path)[:-4]
        for ext in [".jpg", ".sav.lua"]:
            src_sidecar = os.path.join(save_dir, src_stem + ext)
            dst_sidecar = os.path.join(save_dir, target_stem + ext)
            if os.path.isfile(src_sidecar) and src_sidecar != dst_sidecar:
                try:
                    shutil.copy2(src_sidecar, dst_sidecar)
                except Exception:
                    pass

    # 6. Compress and write atomically via temp file
    cctx = zstd.ZstdCompressor(level=3)
    compressed = cctx.compress(bytes(content))
    tmp_path = target_path + ".tmp"
    with open(tmp_path, "wb") as f:
        f.write(compressed)
    os.replace(tmp_path, target_path)

    inspected = inspect_savegame(target_path)
    inspected["patched"] = True
    inspected["backupCreated"] = bool(backup_path)
    inspected["backupFile"] = os.path.basename(backup_path) if backup_path else None
    inspected["changes"] = changes_log
    inspected["patchElapsedMs"] = int(round((time.time() - t0) * 1000))
    return inspected


def main():
    if len(sys.argv) < 2:
        print(json.dumps({"success": False, "error": "Usage: savegame_editor.py [list|scan|config|cleanup_backups|inspect|patch] [args]"}))
        sys.exit(1)

    cmd = sys.argv[1].lower()
    try:
        if cmd == "list":
            res = list_savegames(deep_scan=False)
            print(json.dumps(res, ensure_ascii=False))
        elif cmd == "scan":
            res = list_savegames(deep_scan=True)
            print(json.dumps(res, ensure_ascii=False))
        elif cmd == "config":
            raw_json = sys.argv[2] if len(sys.argv) > 2 else sys.stdin.read()
            payload = json.loads(raw_json) if raw_json else {}
            res = update_editor_config(payload)
            print(json.dumps(res, ensure_ascii=False))
        elif cmd == "cleanup_backups":
            res = cleanup_backups()
            print(json.dumps(res, ensure_ascii=False))
        elif cmd == "inspect":
            file_arg = sys.argv[2] if len(sys.argv) > 2 else ""
            res = inspect_savegame(file_arg)
            print(json.dumps(res, ensure_ascii=False))
        elif cmd == "patch":
            raw_json = sys.argv[2] if len(sys.argv) > 2 else sys.stdin.read()
            payload = json.loads(raw_json)
            action = (payload.get("action") or "").lower()
            if action == "config":
                res = update_editor_config(payload)
            elif action == "scan":
                res = list_savegames(deep_scan=True)
            elif action == "cleanup_backups":
                res = cleanup_backups()
            else:
                res = patch_savegame(payload)
            print(json.dumps(res, ensure_ascii=False))
        else:
            print(json.dumps({"success": False, "error": f"Unknown command: {cmd}"}))
            sys.exit(1)
    except Exception as e:
        print(json.dumps({"success": False, "error": str(e)}))
        sys.exit(1)


if __name__ == "__main__":
    main()
