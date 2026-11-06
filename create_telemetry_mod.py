import os
import sys
import json
import shutil

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
COMPANION_MOD_DIR = os.path.join(SCRIPT_DIR, "companion-mod", "tf3_telemetry")

def find_game_mod_dir():
    if len(sys.argv) > 1 and os.path.isdir(sys.argv[1]):
        return sys.argv[1]
    if os.environ.get("TF3_MOD_DIR") and os.path.isdir(os.environ.get("TF3_MOD_DIR")):
        return os.environ.get("TF3_MOD_DIR")

    candidates = []
    # Auto-discover across all drives C:..Z: and Steam libraryfolders.vdf
    if os.name == "nt":
        try:
            import winreg
            for root, subkey, valname in [
                (winreg.HKEY_CURRENT_USER, r"Software\Valve\Steam", "SteamPath"),
                (winreg.HKEY_LOCAL_MACHINE, r"SOFTWARE\WOW6432Node\Valve\Steam", "InstallPath"),
            ]:
                try:
                    with winreg.OpenKey(root, subkey) as k:
                        sp, _ = winreg.QueryValueEx(k, valname)
                        if sp and os.path.isdir(sp):
                            candidates.append(os.path.join(os.path.normpath(sp), "steamapps", "common", "Transport Fever 3", "mods", "release", "tf3_telemetry"))
                            candidates.append(os.path.join(os.path.normpath(sp), "steamapps", "common", "Transport Fever 3", "mods", "tf3_telemetry"))
                except Exception:
                    pass
        except Exception:
            pass

        for drv_code in range(ord("C"), ord("Z") + 1):
            drv = f"{chr(drv_code)}:\\"
            if os.path.exists(drv):
                for rel in [
                    r"Program Files (x86)\Steam\steamapps\common\Transport Fever 3\mods\release\tf3_telemetry",
                    r"Program Files (x86)\Steam\steamapps\common\Transport Fever 3\mods\tf3_telemetry",
                    r"SteamLibrary\steamapps\common\Transport Fever 3\mods\release\tf3_telemetry",
                    r"SteamLibrary\steamapps\common\Transport Fever 3\mods\tf3_telemetry",
                    r"Steam\steamapps\common\Transport Fever 3\mods\release\tf3_telemetry",
                    r"Games\Transport Fever 3\mods\release\tf3_telemetry",
                ]:
                    candidates.append(os.path.join(drv, rel))
                # Also check 1 nested directory level inside top-level drive folders
                try:
                    for root_folder in os.listdir(drv):
                        root_path = os.path.join(drv, root_folder)
                        if not os.path.isdir(root_path) or root_folder.startswith("$"):
                            continue
                        candidates.append(os.path.join(root_path, "Transport Fever 3", "mods", "release", "tf3_telemetry"))
                        for sub in os.listdir(root_path):
                            sub_p = os.path.join(root_path, sub)
                            if os.path.isdir(sub_p):
                                candidates.append(os.path.join(sub_p, "Transport Fever 3", "mods", "release", "tf3_telemetry"))
                except Exception:
                    pass

    for c in candidates:
        if os.path.exists(c):
            return c
        parent = os.path.dirname(c)
        if os.path.exists(parent):
            return c
    return None

target_mod_dir = find_game_mod_dir()


telemetry_script_code = """
local __last_time = 999.0
print("[TF3_TELEMETRY] Telemetry script loaded and active!")
pcall(function()
    if package and package.path then
        package.path = package.path .. ";mods/release/tf3_telemetry/content/?.lua;base/content/vehicle/?.lua;base/content/scripts/?.lua;scripts/?.lua;?.lua"
    end
end)
local line_util = nil
pcall(function()
    if ug_require then
        line_util = ug_require("::/gui/line_vehicle_mgmt/line_util.tl")
    elseif require then
        line_util = require("::/gui/line_vehicle_mgmt/line_util.tl")
    end
end)
pcall(function()
    print("[TF3_DIAG] package.path = " .. tostring(package and package.path))
    print("[TF3_DIAG] io=" .. tostring(io) .. " dofile=" .. tostring(dofile) .. " ug_require=" .. tostring(ug_require) .. " require=" .. tostring(require))
    local __test_loader = ug_require or require
    local __test_ok, __test_err = pcall(__test_loader, "/landmarks/telemetry_ipc.lua")
    print("[TF3_DIAG] test load landmarks ok=" .. tostring(__test_ok) .. " val/err=" .. tostring(__test_err))
end)
local __current_interval = 2.0
local __min_interval = 2.0
local __max_interval = 4.0
local __unchanged_count = 0
local __last_balance = 0
local __last_veh_count = 0
local __last_lines_count = 0
local __was_paused = false
local __last_export_wall_clock = 0
local __last_cmd_tick_wall = 0
local __last_lines_map = {}

local __json_path = "live_telemetry.json"
local __last_line_t = {}
local __veh_static_cache = {}
local __line_meta_cache = {}
local __line_rate_cache = {}
local __fin_table_cache = nil
local __fin_table_t = 0
local __fin_interval = nil
local __company_stats_cache = nil
local __company_stats_t = 0

local function escape_str(s)
    if not s then return '""' end
    s = tostring(s)
    s = s:gsub('\\\\', '\\\\\\\\'):gsub('"', '\\\\"'):gsub('\\n', '\\\\n'):gsub('\\r', '\\\\r'):gsub('\\t', '\\\\t')
    return '"' .. s .. '"'
end

local function serialize_json(val)
    local t = type(val)
    if t == "nil" then return "null"
    elseif t == "number" or t == "boolean" then return tostring(val)
    elseif t == "string" then return escape_str(val)
    elseif t == "table" then
        local is_arr = true
        local max_i = 0
        for k, _ in pairs(val) do
            if type(k) == "number" and math.floor(k) == k and k >= 1 then
                if k > max_i then max_i = k end
            else
                is_arr = false
                break
            end
        end
        if is_arr and max_i > 0 then
            local p = {}
            for i = 1, max_i do p[i] = serialize_json(val[i]) end
            return "[" .. table.concat(p, ",") .. "]"
        elseif is_arr and max_i == 0 then
            return "[]"
        else
            local p = {}
            for k, v in pairs(val) do
                table.insert(p, escape_str(k) .. ":" .. serialize_json(v))
            end
            return "{" .. table.concat(p, ",") .. "}"
        end
    end
    return "null"
end

-- ============================================================
-- SMART FLEET AUTOPILOT & COMMAND SYSTEM (Inspired by Line Manager)
-- ============================================================
local __auto_state = {
    enabled = false, -- Ab Werk pausiert
    autoBuy = true,
    autoReplace = true,
    autoShift = false, -- Nur Schieben / Umverteilen
    autoSell = false,  -- Auch Verkaufen bei Geisterlinien
    maxVehiclesPerLine = 15,
    minBalanceBuffer = 150000,
    streak = {},
    sellStreak = {},
    cooldown = {},
    recentActions = {},
    lastAutoTick = 0
}

local function log_auto_action(action, lineId, lineName, vehId, reason, success)
    local item = {
        id = tostring(os.time()) .. "_" .. tostring(math.random(1000, 9999)),
        time = os.time(),
        date = tostring(os.date("%X")),
        action = action,
        lineId = lineId,
        lineName = lineName or ("Linie " .. tostring(lineId or "?")),
        vehicleId = vehId,
        reason = reason or "Autopilot Entscheidung",
        success = (success ~= false)
    }
    table.insert(__auto_state.recentActions, 1, item)
    while #__auto_state.recentActions > 30 do
        table.remove(__auto_state.recentActions)
    end
    print("[TF3_AUTOPILOT] " .. action .. " for " .. tostring(item.lineName) .. ": " .. tostring(reason) .. " -> " .. (item.success and "OK" or "FAILED"))
end

local function parse_json_simple(str)
    if not str or #str < 2 then return nil end
    local pos = 1
    local function skip_ws()
        while pos <= #str and str:byte(pos) <= 32 do pos = pos + 1 end
    end
    local parse_val
    local function parse_str()
        pos = pos + 1
        local s = ""
        while pos <= #str do
            local c = str:sub(pos, pos)
            if c == '"' then pos = pos + 1 return s
            elseif c == '\\\\' then
                pos = pos + 1
                local esc = str:sub(pos, pos)
                if esc == 'n' then s = s .. "\\n"
                elseif esc == 'r' then s = s .. "\\r"
                elseif esc == 't' then s = s .. "\\t"
                else s = s .. esc end
                pos = pos + 1
            else
                s = s .. c
                pos = pos + 1
            end
        end
        return s
    end
    local function parse_num()
        local s = pos
        while pos <= #str and str:sub(pos, pos):match("[-0-9.eE+]") do pos = pos + 1 end
        return tonumber(str:sub(s, pos - 1)) or 0
    end
    local function parse_arr()
        pos = pos + 1
        local a = {}
        skip_ws()
        if pos <= #str and str:sub(pos, pos) == ']' then pos = pos + 1 return a end
        while pos <= #str do
            table.insert(a, parse_val())
            skip_ws()
            local c = str:sub(pos, pos)
            if c == ']' then pos = pos + 1 break
            elseif c == ',' then pos = pos + 1 skip_ws()
            else break end
        end
        return a
    end
    local function parse_obj()
        pos = pos + 1
        local o = {}
        skip_ws()
        if pos <= #str and str:sub(pos, pos) == '}' then pos = pos + 1 return o end
        while pos <= #str do
            skip_ws()
            if str:sub(pos, pos) ~= '"' then break end
            local k = parse_str()
            skip_ws()
            if str:sub(pos, pos) == ':' then pos = pos + 1 end
            skip_ws()
            o[k] = parse_val()
            skip_ws()
            local c = str:sub(pos, pos)
            if c == '}' then pos = pos + 1 break
            elseif c == ',' then pos = pos + 1 skip_ws()
            else break end
        end
        return o
    end
    parse_val = function()
        skip_ws()
        if pos > #str then return nil end
        local c = str:sub(pos, pos)
        if c == '"' then return parse_str()
        elseif c == '{' then return parse_obj()
        elseif c == '[' then return parse_arr()
        elseif c == 't' and str:sub(pos, pos+3) == 'true' then pos = pos + 4 return true
        elseif c == 'f' and str:sub(pos, pos+4) == 'false' then pos = pos + 5 return false
        elseif c == 'n' and str:sub(pos, pos+3) == 'null' then pos = pos + 4 return nil
        else return parse_num() end
    end
    local ok, res = pcall(parse_val)
    return ok and res or nil
end

local function make_fresh_vehicle_config(vehicleEntity)
    if not (api and api.type and api.type.TransportVehicleConfig and api.type.ComponentType) then return nil end
    local tv = api.engine.getComponent(vehicleEntity, api.type.ComponentType.TRANSPORT_VEHICLE)
    if not (tv and tv.transportVehicleConfig and tv.transportVehicleConfig.vehicles) then return nil end
    
    local ok, cfg = pcall(api.type.TransportVehicleConfig.new, tv.transportVehicleConfig)
    if not (ok and cfg and cfg.vehicles) then return nil end
    
    local nowGameTime = 0
    pcall(function()
        local gt = api.engine.getComponent(api.engine.util.getWorld(), api.type.ComponentType.GAME_TIME)
        if gt and gt.gameTime then nowGameTime = math.floor(gt.gameTime) end
    end)
    
    local parts = {}
    for _, part in ipairs(cfg.vehicles) do
        part.purchaseTime = nowGameTime
        part.maintenanceState = 1.0
        local nComp = 1
        if part.part and part.part.compartment2loadConfig then
            nComp = #part.part.compartment2loadConfig
        end
        local auto = {}
        for k = 1, nComp do auto[k] = true end
        part.autoLoadConfig = auto
        table.insert(parts, part)
    end
    cfg.vehicles = parts
    return cfg
end

local function resolve_best_depot(templateVeh, lineId)
    local depot = nil
    if line_util and line_util.getBestDepotForLine and lineId then
        pcall(function()
            local d = line_util.getBestDepotForLine(lineId)
            if d and d >= 0 then depot = d end
        end)
    end
    if (depot == nil or depot < 0) and templateVeh then
        pcall(function()
            if api.engine.util and api.engine.util.vehicle and api.engine.util.vehicle.findBestLineAndDepotForVehicle then
                local res = api.engine.util.vehicle.findBestLineAndDepotForVehicle(templateVeh)
                if res and res[2] and res[2] >= 0 then depot = res[2] end
            end
        end)
    end
    if (depot == nil or depot < 0) and lineId then
        pcall(function()
            local tvSys = api.engine.system.transportVehicleSystem
            local vList = tvSys and tvSys.getLineVehicles and tvSys.getLineVehicles(lineId) or {}
            for _, vid in ipairs(vList) do
                local tv = api.engine.getComponent(vid, api.type.ComponentType.TRANSPORT_VEHICLE)
                if tv and tv.depot and tv.depot >= 0 then
                    depot = tv.depot
                    break
                end
            end
        end)
    end
    return depot
end

local function find_emptiest_line_stop(lineId, vList)
    local lineComp = api.engine.getComponent(lineId, api.type.ComponentType.LINE)
    local stops = (lineComp and lineComp.stops) and #lineComp.stops or 0
    if stops <= 1 then return 0 end
    local counts = {}
    for i = 0, stops - 1 do counts[i] = 0 end
    if vList then
        for _, vid in ipairs(vList) do
            local tv = api.engine.getComponent(vid, api.type.ComponentType.TRANSPORT_VEHICLE)
            if tv and tv.line == lineId and tv.stopIndex ~= nil and counts[tv.stopIndex] ~= nil then
                counts[tv.stopIndex] = counts[tv.stopIndex] + 1
            end
        end
    end
    local best = 0
    for i = 0, stops - 1 do
        if counts[i] < counts[best] then best = i end
    end
    return best
end

local function execute_buy_vehicle(lineId, lineName, reason, cb)
    if not (api and api.cmd and api.cmd.makeVehicleBuyCmd and api.cmd.makeVehicleSetLineCmd) then
        log_auto_action("BUY", lineId, lineName, nil, "Command API nicht verfügbar", false)
        if cb then cb(false) end
        return
    end
    local tvSys = api.engine.system.transportVehicleSystem
    local vList = tvSys and tvSys.getLineVehicles and tvSys.getLineVehicles(lineId) or {}
    if #vList == 0 then
        log_auto_action("BUY", lineId, lineName, nil, "Kein Vorlage-Fahrzeug auf der Linie vorhanden", false)
        if cb then cb(false) end
        return
    end

    -- Strict Matching: pick an active template vehicle on the line that matches the line type (Pax vs Cargo)
    local meta = __line_meta_cache[lineId]
    local lineIsPax = meta and (meta.isOpnv == true or meta.carriesCargo == false)
    local templateVeh = nil

    for i = #vList, 1, -1 do
        local vid = vList[i]
        local hasPersonCap = false
        pcall(function()
            local pc = api.engine.getComponent(vid, api.type.ComponentType.PERSON_CAPACITY)
            if pc and pc.capacity and pc.capacity > 0 then hasPersonCap = true end
        end)
        if lineIsPax ~= nil then
            if lineIsPax and hasPersonCap then templateVeh = vid; break
            elseif (not lineIsPax) and (not hasPersonCap) then templateVeh = vid; break
            end
        else
            templateVeh = vid; break
        end
    end
    if not templateVeh then templateVeh = vList[#vList] end

    local cfg = make_fresh_vehicle_config(templateVeh)
    if not cfg then
        log_auto_action("BUY", lineId, lineName, templateVeh, "Fahrzeug-Konfiguration konnte nicht geklont werden", false)
        if cb then cb(false) end
        return
    end
    local depot = resolve_best_depot(templateVeh, lineId)
    if not depot then
        log_auto_action("BUY", lineId, lineName, templateVeh, "Kein geeignetes Depot für die Linie gefunden", false)
        if cb then cb(false) end
        return
    end
    local stop = find_emptiest_line_stop(lineId, vList)
    local player = api.engine.util.getPlayer()
    api.cmd.sendCommand(api.cmd.makeVehicleBuyCmd(player, depot, cfg), function(res, success)
        if not success or not (res and res.resultVehicleEntity) then
            log_auto_action("BUY", lineId, lineName, nil, reason .. " (Kauf fehlgeschlagen / Konto gedeckt?)", false)
            if cb then cb(false) end
            return
        end
        local newVeh = res.resultVehicleEntity
        api.cmd.sendCommand(api.cmd.makeVehicleSetLineCmd(newVeh, lineId, stop), function(res2, success2)
            log_auto_action("BUY", lineId, lineName, newVeh, reason .. " -> Fzg #" .. tostring(newVeh) .. " auf Linie geschickt", success2)
            if cb then cb(success2) end
        end)
    end)
end

local function execute_replace_vehicle(vehId, lineId, lineName, reason, cb)
    print("[TF3_REPLACE] Initiating replace for veh=" .. tostring(vehId) .. " on line=" .. tostring(lineId))
    -- 1. Native replace command
    pcall(function()
        if api and api.cmd and api.cmd.makeVehicleReplaceCmd and vehId then
            local cfg = make_fresh_vehicle_config(vehId)
            if cfg then api.cmd.sendCommand(api.cmd.makeVehicleReplaceCmd(vehId, cfg)) end
        end
    end)

    -- 2. Line Manager style immediate Buy & Sell
    if lineId then
        execute_buy_vehicle(lineId, lineName, (reason or "Modernisierung") .. " (Neukauf)", function(okBuy)
            if okBuy and vehId then
                execute_sell_vehicle(vehId, lineId, lineName, (reason or "Modernisierung") .. " (Altverkauf)", function(okSell)
                    log_auto_action("REPLACE", lineId, lineName, vehId, (reason or "Modernisierung") .. ": Neues Fahrzeug gekauft & Altfahrzeug verkauft", true)
                    if cb then cb(true) end
                end)
            else
                log_auto_action("REPLACE", lineId, lineName, vehId, (reason or "Modernisierung") .. " abgeschlossen", okBuy)
                if cb then cb(okBuy) end
            end
        end)
    else
        log_auto_action("REPLACE", lineId, lineName, vehId, reason or "Modernisierung", true)
        if cb then cb(true) end
    end
end

local function execute_sell_vehicle(vehId, lineId, lineName, reason, cb)
    print("[TF3_SELL] Initiating sell: veh=" .. tostring(vehId) .. " on line=" .. tostring(lineId))
    if not (api and api.cmd and api.cmd.makeVehicleSellCmd) then
        log_auto_action("SELL", lineId, lineName, vehId, "Sell-Command API nicht verfügbar", false)
        if cb then cb(false) end
        return
    end
    local tvSys = api and api.engine and api.engine.system and api.engine.system.transportVehicleSystem
    if (not vehId or vehId <= 0) and lineId and tvSys then
        local vList = tvSys.getLineVehicles and tvSys.getLineVehicles(lineId) or {}
        if #vList > 0 then
            vehId = vList[#vList]
            print("[TF3_SELL] Selected vehicle #" .. tostring(vehId) .. " from line " .. tostring(lineId))
        end
    end
    if not vehId or vehId <= 0 then
        log_auto_action("SELL", lineId, lineName, nil, "Kein Fahrzeug zum Verkauf gefunden", false)
        if cb then cb(false) end
        return
    end
    api.cmd.sendCommand(api.cmd.makeVehicleSellCmd({ vehId }), function(res, success)
        print("[TF3_SELL_CB] Result veh=" .. tostring(vehId) .. " success=" .. tostring(success))
        log_auto_action("SELL", lineId, lineName, vehId, (reason or "Verkauf") .. (success and " (Erfolgreich)" or " (Fehlgeschlagen)"), success)
        if cb then cb(success) end
    end)
end

local function execute_transfer_vehicle(vehId, fromLineId, toLineId, fromName, toName, reason, cb)
    print("[TF3_TRANSFER] Line Manager Buy & Sell: Buy on line " .. tostring(toLineId) .. ", Sell on line " .. tostring(fromLineId))
    -- 1. Buy new vehicle for recipient line (toLineId)
    execute_buy_vehicle(toLineId, toName, (reason or "Umverteilung") .. " (Kauf auf Ziellinie)", function(buySuccess)
        if not buySuccess then
            print("[TF3_TRANSFER_ERR] Buy on target line " .. tostring(toLineId) .. " failed!")
            log_auto_action("TRANSFER", toLineId, toName, nil, "Umverteilung fehlgeschlagen: Kauf auf Ziellinie fehlgeschlagen", false)
            if cb then cb(false) end
            return
        end
        -- 2. Sell donor vehicle from donor line (fromLineId)
        local tvSys = api and api.engine and api.engine.system and api.engine.system.transportVehicleSystem
        local donorVeh = vehId
        if (not donorVeh or donorVeh <= 0) and fromLineId and tvSys then
            local vList = tvSys.getLineVehicles and tvSys.getLineVehicles(fromLineId) or {}
            if #vList > 0 then donorVeh = vList[#vList] end
        end
        if donorVeh and fromLineId then
            execute_sell_vehicle(donorVeh, fromLineId, fromName, (reason or "Umverteilung") .. " (Verkauf auf Spenderlinie)", function(sellSuccess)
                local desc = (fromName or "Linie " .. tostring(fromLineId)) .. " ➔ " .. (toName or "Linie " .. tostring(toLineId)) .. ": Neues Fahrzeug gekauft & Altfahrzeug #" .. tostring(donorVeh) .. " verkauft"
                print("[TF3_TRANSFER_OK] " .. desc)
                log_auto_action("TRANSFER", toLineId, toName, donorVeh, desc, true)
                if cb then cb(true) end
            end)
        else
            log_auto_action("TRANSFER", toLineId, toName, nil, (toName or "Linie") .. ": Neues Fahrzeug gekauft", true)
            if cb then cb(true) end
        end
    end)
end

local function execute_replace_line(lineId, lineName, reason, cb)
    if not (api and api.cmd and api.cmd.makeVehicleReplaceCmd) then
        log_auto_action("REPLACE_LINE", lineId, lineName, nil, "Replace-Command API nicht verfügbar", false)
        if cb then cb(false) end
        return
    end
    local tvSys = api.engine.system.transportVehicleSystem
    local vList = tvSys and tvSys.getLineVehicles and tvSys.getLineVehicles(lineId) or {}
    if #vList == 0 then
        log_auto_action("REPLACE_LINE", lineId, lineName, nil, "Keine Fahrzeuge auf der Linie vorhanden", false)
        if cb then cb(false) end
        return
    end
    for _, vid in ipairs(vList) do
        local cfg = make_fresh_vehicle_config(vid)
        if cfg then
            api.cmd.sendCommand(api.cmd.makeVehicleReplaceCmd(vid, cfg))
        end
    end
    log_auto_action("REPLACE_LINE", lineId, lineName, nil, (reason or "Linien-Tausch") .. " (" .. tostring(#vList) .. " Fahrzeuge auf 100% Zustand erneuert)", true)
    if cb then cb(true) end
end

local function execute_swap_all_lines(linesMap, reason, cb)
    if not linesMap then return end
    local count = 0
    for lid, l in pairs(linesMap) do
        local maint = l.maintState or 100
        local penalty = l.costPenalty or 0
        local vCount = l.vehicleCount or 0
        if vCount > 0 and (maint < 75 or penalty >= 5) then
            execute_replace_line(lid, l.name, "Batch-Modernisierung")
            count = count + 1
        end
    end
    log_auto_action("SWAP_ALL", nil, "Gesamte Flotte", nil, (reason or "Flottenweiter Tausch") .. " -> " .. tostring(count) .. " Linien modernisiert", true)
    if cb then cb(true) end
end

local __last_cmd_seq = 0
local function execute_single_cmd(cmd, linesMap)
    if not (type(cmd) == "table" and cmd.cmd) then return end
    print("[TF3_CMD] Processing command: " .. tostring(cmd.cmd) .. " (ID: " .. tostring(cmd.id) .. ")")
    local lName = cmd.lineName or (cmd.lineId and linesMap and linesMap[cmd.lineId] and linesMap[cmd.lineId].name) or ("Linie " .. tostring(cmd.lineId or ""))
    if cmd.cmd == "BUY_VEHICLE" and cmd.lineId then
        execute_buy_vehicle(cmd.lineId, lName, "Dashboard 1-Klick Kauf")
    elseif cmd.cmd == "REPLACE_VEHICLE" and cmd.vehicleId then
        execute_replace_vehicle(cmd.vehicleId, cmd.lineId, lName, "Dashboard 1-Klick Modernisierung")
    elseif cmd.cmd == "SELL_VEHICLE" and cmd.vehicleId then
        execute_sell_vehicle(cmd.vehicleId, cmd.lineId, lName, "Dashboard 1-Klick Verkauf")
    elseif cmd.cmd == "TRANSFER_VEHICLE" and cmd.toLineId then
        execute_transfer_vehicle(cmd.vehicleId, cmd.fromLineId, cmd.toLineId, cmd.fromLineName, cmd.toLineName, "Dashboard Intelligente Umverteilung")
    elseif cmd.cmd == "SWAP_LINE" and cmd.lineId then
        execute_replace_line(cmd.lineId, lName, "Dashboard 1-Klick Linien-Modernisierung")
    elseif cmd.cmd == "SWAP_ALL_LINES" then
        execute_swap_all_lines(linesMap, "Dashboard Flottenweite Komplett-Modernisierung")
    elseif cmd.cmd == "SET_CONFIG" then
        if cmd.enabled ~= nil then __auto_state.enabled = (cmd.enabled == true) end
        if cmd.autoBuy ~= nil then __auto_state.autoBuy = (cmd.autoBuy == true) end
        if cmd.autoReplace ~= nil then __auto_state.autoReplace = (cmd.autoReplace == true) end
        if cmd.autoShift ~= nil then __auto_state.autoShift = (cmd.autoShift == true) end
        if cmd.autoSell ~= nil then __auto_state.autoSell = (cmd.autoSell == true) end
        if cmd.maxVehiclesPerLine ~= nil then __auto_state.maxVehiclesPerLine = tonumber(cmd.maxVehiclesPerLine) or 15 end
        if cmd.minBalanceBuffer ~= nil then __auto_state.minBalanceBuffer = tonumber(cmd.minBalanceBuffer) or 100000 end
        print("[TF3_AUTOPILOT] Configuration updated from dashboard")
    end
end

local __last_ipc_ok = false
local __last_ipc_method = "none"
local __last_diag_tick = 0

local function try_load_ipc()
    -- 1. Clear _ug_loadedModules cache for telemetry_ipc
    pcall(function()
        if _ug_loadedModules then
            for k, _ in pairs(_ug_loadedModules) do
                if string.find(tostring(k), "telemetry_ipc") then
                    _ug_loadedModules[k] = nil
                end
            end
        end
    end)

    -- 2. Direct resolveutil.loadfile (Bypasses require cache completely!)
    if resolveutil and resolveutil.loadfile then
        local directPaths = {
            "base/content/landmarks/telemetry_ipc.lua",
            "base/content/vehicle/telemetry_ipc.lua",
            "/landmarks/telemetry_ipc.lua",
            "/vehicle/telemetry_ipc.lua",
            "landmarks/telemetry_ipc.lua",
            "vehicle/telemetry_ipc.lua"
        }
        for _, dp in ipairs(directPaths) do
            local ok, chunk, err = pcall(resolveutil.loadfile, dp)
            if ok and chunk and type(chunk) == "function" then
                local execOk, res = pcall(chunk)
                if execOk and type(res) == "table" and res.cmdSeq then
                    return true, res, "resolveutil:" .. dp
                end
            end
        end
    end

    -- 3. ug_require / require with cache busting
    local loader = ug_require or require
    local requirePaths = {
        "/landmarks/telemetry_ipc.lua",
        "/vehicle/telemetry_ipc.lua",
        "landmarks/telemetry_ipc.lua",
        "vehicle/telemetry_ipc.lua"
    }
    for _, rp in ipairs(requirePaths) do
        if package and package.loaded then package.loaded[rp] = nil end
        if loader then
            local ok, res = pcall(loader, rp)
            if ok and type(res) == "table" and res.cmdSeq then
                return true, res, "loader:" .. rp
            end
        end
    end

    -- 4. dofile fallback
    if dofile then
        local dofilePaths = {
            "base/content/landmarks/telemetry_ipc.lua",
            "base/content/vehicle/telemetry_ipc.lua",
            "telemetry_ipc.lua"
        }
        for _, dfp in ipairs(dofilePaths) do
            local ok, res = pcall(dofile, dfp)
            if ok and type(res) == "table" and res.cmdSeq then
                return true, res, "dofile:" .. dfp
            end
        end
    end

    return false, nil, "none"
end

local function process_pending_commands(linesMap)
    local now_c = os.clock()
    local doDiag = (now_c - __last_diag_tick >= 5.0)
    if doDiag then __last_diag_tick = now_c end

    -- Method 1 & 2: VFS module loader / dofile
    local ok, ipc, method = try_load_ipc()
    __last_ipc_ok = ok
    __last_ipc_method = method
    if doDiag then
        print("[TF3_CMD_DIAG] try_load_ipc ok=" .. tostring(ok) .. " method=" .. tostring(method) .. " seq=" .. tostring(ipc and ipc.cmdSeq))
    end
    if ok and ipc and type(ipc) == "table" and ipc.cmdSeq and ipc.cmdSeq > __last_cmd_seq then
        __last_cmd_seq = ipc.cmdSeq
        print("[TF3_CMD] Received " .. tostring(#(ipc.commands or {})) .. " commands via " .. tostring(method) .. " (Seq " .. tostring(ipc.cmdSeq) .. ")")
        for _, cmd in ipairs(ipc.commands or {}) do
            execute_single_cmd(cmd, linesMap)
        end
        if #(ipc.commands or {}) > 0 then
            __last_export_wall_clock = 0
        end
    end

    -- Method 3: io.open Fallback (if standard io is present in runtime)
    pcall(function()
        if not (io and io.open) then return end
        local cmdPaths = {
            "pending_commands.json",
            "mods/tf3_telemetry/content/pending_commands.json"
        }
        for _, cp in ipairs(cmdPaths) do
            local f = io.open(cp, "r")
            if f then
                local raw = f:read("*a")
                f:close()
                if raw and #raw > 3 then
                    local fc = io.open(cp, "w")
                    if fc then fc:write("[]"); fc:close() end
                    local cmds = parse_json_simple(raw)
                    if cmds and type(cmds) == "table" then
                        print("[TF3_CMD] Received " .. tostring(#cmds) .. " commands via file " .. tostring(cp))
                        for _, cmd in ipairs(cmds) do
                            execute_single_cmd(cmd, linesMap)
                        end
                        if #cmds > 0 then
                            __last_export_wall_clock = 0
                        end
                    end
                end
            end
        end
    end)
end

local function run_auto_fleet_manager(linesList, bankBalance, now_t, isPaused)
    if not __auto_state.enabled or isPaused then return end
    if (now_t - __auto_state.lastAutoTick) < 6 then return end
    __auto_state.lastAutoTick = now_t
    
    if bankBalance and bankBalance < __auto_state.minBalanceBuffer then
        return
    end

    local actionTakenThisTick = false
    for _, l in ipairs(linesList) do
        if actionTakenThisTick then break end
        local lid = l.id
        local cooldownUntil = __auto_state.cooldown[lid] or 0
        if now_t >= cooldownUntil then
            if __auto_state.autoBuy and l.vehicleCount > 0 and l.vehicleCount < __auto_state.maxVehiclesPerLine then
                local isOvercrowded = (l.utilization and l.utilization >= 90) or (l.totalWaiting and l.totalWaiting >= 45)
                local streak = __auto_state.streak[lid] or 0
                if isOvercrowded then
                    streak = streak + 1
                    __auto_state.streak[lid] = streak
                    if streak >= 2 then
                        local speed = l.avgSpeed or 0
                        -- Traffic jam check: If speed is < 14 km/h while overcrowded, don't buy (would worsen gridlock!)
                        if speed > 0 and speed < 14 then
                            __auto_state.streak[lid] = 0
                            __auto_state.cooldown[lid] = now_t + 40
                            log_auto_action("STAU_BLOCK", lid, l.name, nil, "Kauf blockiert: Stau / Ampelstau erkannt (" .. tostring(speed) .. " km/h)", false)
                        else
                            __auto_state.streak[lid] = 0
                            __auto_state.cooldown[lid] = now_t + 50
                            local reason = "Hohe Auslastung (" .. tostring(l.utilization) .. "%) • " .. tostring(l.totalWaiting) .. " Wartende (Tempo: " .. tostring(speed) .. " km/h)"
                            execute_buy_vehicle(lid, l.name, "Autopilot: " .. reason)
                            actionTakenThisTick = true
                        end
                    end
                else
                    __auto_state.streak[lid] = 0
                end
            end

            if not actionTakenThisTick and __auto_state.autoReplace and l.vehicles and #l.vehicles > 0 then
                for _, v in ipairs(l.vehicles) do
                    local maintPct = v.maintState or 100
                    local penalty = v.costPenalty or 0
                    if maintPct < 25 or penalty >= 12 then
                        __auto_state.cooldown[lid] = now_t + 25
                        local reason = "Schlechter Zustand (" .. tostring(maintPct) .. "%, +" .. tostring(penalty) .. "% Unterhalt)"
                        execute_replace_vehicle(v.id, lid, l.name, "Autopilot: " .. reason)
                        actionTakenThisTick = true
                        break
                    end
                end
            end

            -- Auto-Shift: Intelligent vehicle transfer from donor line with surplus to congested line ($0 investment)
            if not actionTakenThisTick and __auto_state.autoShift and l.vehicleCount < __auto_state.maxVehiclesPerLine then
                local isOvercrowded = (l.utilization and l.utilization >= 90) or (l.totalWaiting and l.totalWaiting >= 45)
                local speed = l.avgSpeed or 0
                if isOvercrowded and (speed == 0 or speed >= 14) then
                    for _, donor in ipairs(linesList) do
                        if donor.id ~= lid and donor.vehicleCount >= 2 and (donor.utilization or 0) < 15 and (donor.totalWaiting or 0) == 0 and (donor.isOpnv == l.isOpnv) and (donor.carrier == l.carrier) then
                            local tvSys = api.engine.system.transportVehicleSystem
                            local donorVList = tvSys and tvSys.getLineVehicles and tvSys.getLineVehicles(donor.id) or {}
                            if #donorVList >= 2 then
                                local vehId = donorVList[#donorVList]
                                __auto_state.cooldown[lid] = now_t + 40
                                __auto_state.cooldown[donor.id] = now_t + 40
                                execute_transfer_vehicle(vehId, donor.id, lid, donor.name, l.name, "Autopilot: Auto-Shift von Spenderlinie ($0 Invest)")
                                actionTakenThisTick = true
                                break
                            end
                        end
                    end
                end
            end

            -- Auto-Sell: Safely sell excess vehicles on dead ghost lines with 0 load and 0 waiting (streak >= 3)
            if not actionTakenThisTick and __auto_state.autoSell and l.vehicleCount >= 3 then
                local isGhost = (l.utilization == 0 and (l.totalWaiting or 0) == 0 and (l.load or 0) == 0)
                local sStreak = __auto_state.sellStreak[lid] or 0
                if isGhost then
                    sStreak = sStreak + 1
                    __auto_state.sellStreak[lid] = sStreak
                    if sStreak >= 3 then
                        local tvSys = api.engine.system.transportVehicleSystem
                        local vList = tvSys and tvSys.getLineVehicles and tvSys.getLineVehicles(lid) or {}
                        if #vList >= 3 then
                            local vToSell = vList[#vList]
                            __auto_state.sellStreak[lid] = 0
                            __auto_state.cooldown[lid] = now_t + 45
                            execute_sell_vehicle(vToSell, lid, l.name, "Autopilot: Geisterlinie ohne Last (Flotte " .. tostring(#vList) .. " ➔ " .. tostring(#vList - 1) .. ")")
                            actionTakenThisTick = true
                        end
                    end
                else
                    __auto_state.sellStreak[lid] = 0
                end
            end
        end
    end
end

-- ============================================================
-- ENGINE ENTITY & STATION CACHING LOGIC
-- ============================================================
local function entityName(entity)
    if not entity then return nil end
    local ok, name = pcall(api.engine.util.getEntityName, entity)
    if ok and type(name) == "string" and #name > 0 then
        return name
    end
    local nc = api.engine.getComponent(entity, api.type.ComponentType.NAME)
    if nc and nc.name and #nc.name > 0 then
        return nc.name
    end
    return nil
end

local function passengerCargoId()
    local id = 0
    pcall(function()
        local ok, cu = pcall(require, "cargo_util")
        if ok and cu and cu.getPassengerCargoTypeId then
            id = cu.getPassengerCargoTypeId()
        end
    end)
    return id
end

local function isPassengerCargo(cargoType)
    if not cargoType then return false end
    if cargoType.id ~= nil and cargoType.id == passengerCargoId() then return true end
    if cargoType.cargoClasses then
        for _, class in ipairs(cargoType.cargoClasses) do
            if class == "PASSENGERS" then
                return true
            end
        end
    end
    local nl = string.lower(tostring(cargoType.name or ""))
    return nl == "passengers" or nl == "passagiere" or nl == "passenger" or nl == "passagier" or nl == "voyageurs" or nl == "pasajeros" or nl == "passeggeri"
end

local function cargoTypeById(cargoTypeId)
    local ok, cargoType = pcall(api.res.cargoTypeRep.get, cargoTypeId)
    if not (ok and cargoType and cargoType.name) then
        return nil
    end
    return {
        id = cargoTypeId,
        name = cargoType.name,
        cargoClasses = cargoType.cargoClasses,
    }
end

local function addCargo(list, seen, cargoTypeId)
    local cargoType = cargoTypeById(cargoTypeId)
    if cargoType and not seen[cargoType.name] then
        seen[cargoType.name] = true
        table.insert(list, cargoType)
    end
end

local function getCargoTypes(line, vehicles)
    local list, seen = {}, {}
    if line and line.stops then
        for _, stop in ipairs(line.stops) do
            local load = stop.stopConfig and stop.stopConfig.load
            if load then
                for i, enabled in ipairs(load) do
                    if enabled then
                        addCargo(list, seen, i - 1)
                    end
                end
            end
        end
    end
    if #list == 0 and vehicles then
        for _, vehicle in ipairs(vehicles) do
            local capacities = vehicle.config and vehicle.config.capacities
            if capacities then
                for i, capacity in ipairs(capacities) do
                    if capacity and capacity > 0 then
                        addCargo(list, seen, i - 1)
                    end
                end
            end
        end
    end
    return list
end

local function stopStation(stop)
    if not stop or not stop.stationGroup then return nil end
    local group = api.engine.getComponent(stop.stationGroup, api.type.ComponentType.STATION_GROUP)
    local stations = group and group.stations
    return stations and (stations[(stop.station or 0) + 1] or stations[1])
end

local function getTowns(line, station2town)
    local towns, seen = {}, {}
    if not line or not line.stops or not station2town then return towns end
    for _, stop in ipairs(line.stops) do
        local station = stopStation(stop)
        local town = station and station2town[station]
        if town and not seen[town] then
            seen[town] = true
            local name = entityName(town)
            if name then
                table.insert(towns, name)
            end
        end
    end
    return towns
end

local function getCarrier(line, vehicles)
    for _, vehicle in ipairs(vehicles) do
        if vehicle.carrier ~= nil then
            return vehicle.carrier
        end
    end
    if line and line.stops then
        for _, stop in ipairs(line.stops) do
            local ok, result = pcall(api.engine.system.stationGroupSystem.getCarriers, stop.stationGroup, -1, -1)
            if ok and result and result[1] and result[1][1] ~= nil then
                return result[1][1]
            end
        end
    end
    return nil
end

local function export_telemetry_tick(dt)
    local now_c = os.clock()
    if (now_c - __last_export_wall_clock) < 1.5 then return end
    __last_export_wall_clock = now_c

    __last_time = __last_time + (dt or 0.1)
    if __last_time < __current_interval then return end
    __last_time = 0.0

    local ok, err = pcall(function()
        if not api or not api.engine or not api.engine.system then return end

        local tvSys = api.engine.system.transportVehicleSystem
        local simSys = api.engine.system.simEntityAtVehicleSystem
        local lineSys = api.engine.system.lineSystem
        if not tvSys then return end

        local now_t = os.time()

        local playerEntity = 0
        pcall(function()
            if api.engine.util and api.engine.util.getPlayer then
                playerEntity = api.engine.util.getPlayer()
            end
        end)

        -- 1. FAST SINGLE-PASS LINE DISCOVERY
        local allLineIds = {}
        local allLineMap = {}
        local function addLine(lid)
            if lid and type(lid) == "number" and not allLineMap[lid] then
                allLineMap[lid] = true
                table.insert(allLineIds, lid)
            end
        end

        pcall(function()
            if lineSys and lineSys.getLines then
                local res = lineSys.getLines()
                if res then
                    for _, lid in ipairs(res) do addLine(lid) end
                end
            end
        end)

        if #allLineIds == 0 and lineSys and lineSys.getLinesForPlayer then
            pcall(function()
                local res = lineSys.getLinesForPlayer(playerEntity)
                if res then
                    for _, lid in ipairs(res) do addLine(lid) end
                end
            end)
        end

        if #allLineIds == 0 then
            pcall(function()
                if api.engine and api.engine.getEntitiesWithComponent and api.type and api.type.ComponentType and api.type.ComponentType.LINE then
                    local res = api.engine.getEntitiesWithComponent(api.type.ComponentType.LINE)
                    if res then
                        for _, lid in ipairs(res) do addLine(lid) end
                    end
                end
            end)
        end

        print("[TF3_TELEMETRY] Line discovery completed. Found lines: " .. tostring(#allLineIds))
        if #allLineIds == 0 then return end

        -- 2. STATION TO TOWN MAP (Cached every 60s)
        local station2town = nil
        pcall(function()
            if api.engine.system.stationSystem and api.engine.system.stationSystem.getStation2TownMap then
                station2town = api.engine.system.stationSystem.getStation2TownMap()
            end
        end)

        -- 3. GLOBAL CARGO MAP
        local v2cMap = nil
        pcall(function()
            if simSys and simSys.getVehicle2Cargo2SimEntitesMap then
                v2cMap = simSys.getVehicle2Cargo2SimEntitesMap()
            end
        end)

        local linesList = {}
        local totalVehicles = 0

        local lastIncomeTime = 0
        pcall(function()
            if api.engine.util and api.engine.util.finance and api.engine.util.finance.getLastIncomeTime then
                lastIncomeTime = api.engine.util.finance.getLastIncomeTime(playerEntity)
            end
        end)

        -- 4. SIMULATION TIME & PAUSE STATE
        local isPaused = false
        local simSpeed = 1.0
        local worldGameTime = 0
        local gameDateStr = ""
        local playDurationStr = ""

        pcall(function()
            local worldEntity = (api.engine.util and api.engine.util.getWorld) and api.engine.util.getWorld() or 0
            if worldEntity and worldEntity > 0 then
                if api.type and api.type.ComponentType and api.type.ComponentType.GAME_SPEED then
                    local gs = api.engine.getComponent(worldEntity, api.type.ComponentType.GAME_SPEED)
                    if gs and gs.speedup ~= nil then
                        simSpeed = gs.speedup
                        isPaused = (gs.speedup == 0)
                    end
                end
                if api.type and api.type.ComponentType and api.type.ComponentType.GAME_TIME then
                    local gt = api.engine.getComponent(worldEntity, api.type.ComponentType.GAME_TIME)
                    if gt and gt.gameTime then
                        worldGameTime = gt.gameTime
                        if api.engine.util and api.engine.util.getCalendarDate and worldGameTime > 0 then
                            local dObj = api.engine.util.getCalendarDate(worldGameTime)
                            if dObj and dObj.day and dObj.month and dObj.year then
                                gameDateStr = string.format("%02d.%02d.%04d", dObj.day, dObj.month, dObj.year)
                            end
                        end
                        if api.util and api.util.formatGameTime and worldGameTime > 0 then
                            playDurationStr = api.util.formatGameTime(worldGameTime)
                        end
                    end
                end
            end
        end)

        if gameDateStr == "" and lastIncomeTime > 0 and api.util and api.util.formatGameTime then
            pcall(function()
                playDurationStr = api.util.formatGameTime(lastIncomeTime)
            end)
        end

        -- If game was paused and is still paused, back off to 20s interval to save 100% CPU
        if isPaused and __was_paused then
            __current_interval = 20.0
        end
        __was_paused = isPaused

        -- 5. COMPANY FINANCES (Core balance fast; detailed 4y table cached for 45s)
        local companyFinances = {
            bankBalance = 0,
            loan = 0,
            earningsYear = 0,
            hasData = false,
            tableYears = {},
            totalsByYear = {},
            balanceByYear = {},
            loanByYear = {},
            interestByYear = {},
            transport = {},
            investment = {},
            other = {}
        }

        pcall(function()
            if api.engine.util and api.engine.util.finance then
                local finUtil = api.engine.util.finance
                if finUtil.getPlayersBalance then
                    local bal = finUtil.getPlayersBalance(playerEntity)
                    if bal ~= nil then
                        companyFinances.bankBalance = bal
                        companyFinances.hasData = true
                    end
                end
                if finUtil.calculateEarnings then
                    companyFinances.earningsYear = finUtil.calculateEarnings(playerEntity) or 0
                end
            end
        end)

        pcall(function()
            if api.type and api.type.ComponentType and api.type.ComponentType.ACCOUNT then
                local acc = api.engine.getComponent(playerEntity, api.type.ComponentType.ACCOUNT)
                if acc then
                    if acc.balance ~= nil and not companyFinances.hasData then
                        companyFinances.bankBalance = acc.balance
                        companyFinances.hasData = true
                    end
                    if acc.loan ~= nil then
                        companyFinances.loan = acc.loan
                    end
                end
            end
        end)

        -- Cached detailed financial journals (Runs only once every 45s)
        -- Pulls the FULL year history (up to 60 years) in one call: the dashboard shows the
        -- last 4 columns in the journal table and uses the full series for the history charts.
        local FIN_KEYS = { "tableYears", "totalsByYear", "balanceByYear", "loanByYear", "interestByYear",
                           "loanBorrowingByYear", "loanRepaymentByYear", "transport", "investment", "other", "finDiag" }
        if __fin_table_cache and (now_t - __fin_table_t < 45) then
            for _, k in ipairs(FIN_KEYS) do companyFinances[k] = __fin_table_cache[k] end
        else
            local diag = { status = "init", tried = {} }
            pcall(function()
                local finUtil = api.engine.util and api.engine.util.finance
                if not (finUtil and finUtil.computeFinanceTable) then
                    diag.status = "computeFinanceTable missing"
                    return
                end

                -- Native C++ vectors / maps are userdata: ipairs() does NOT work on them reliably.
                local function toArr(v)
                    local res = {}
                    if v == nil then return res end
                    if type(v) == "table" then
                        for i = 1, #v do res[i] = v[i] end
                        if #res == 0 then for _, x in pairs(v) do res[#res + 1] = x end end
                        return res
                    end
                    pcall(function() local t = v:asTable(); for i = 1, #t do res[i] = t[i] end end)
                    if #res > 0 then return res end
                    pcall(function() local n = v:size(); for i = 1, n do res[i] = v:at(i) end end)
                    if #res > 0 then return res end
                    pcall(function() for _, x in ipairs(v) do res[#res + 1] = x end end)
                    if #res > 0 then return res end
                    pcall(function() for i = 1, #v do res[i] = v[i] end end)
                    return res
                end
                local function numArr(v)
                    local a = toArr(v)
                    for i = 1, #a do a[i] = tonumber(a[i]) or 0 end
                    return a
                end
                local function eachPair(m, cb)
                    if m == nil then return end
                    if type(m) == "table" then for k, x in pairs(m) do cb(k, x) end return end
                    local ok = pcall(function() local t = m:asTable(); for k, x in pairs(t) do cb(k, x) end end)
                    if not ok then pcall(function() for k, x in pairs(m) do cb(k, x) end end) end
                end

                -- Reverse enum lookup (value -> NAME) across the possible API enum tables
                local function enumName(val, ...)
                    for _, tbl in ipairs({...}) do
                        if type(tbl) == "table" or type(tbl) == "userdata" then
                            local found = nil
                            pcall(function()
                                for name, ev in pairs(tbl) do
                                    if type(name) == "string" and ev == val then found = name break end
                                end
                            end)
                            if found then return found end
                        end
                    end
                    return nil
                end
                local JE = (api.type and api.type.JournalEntry) or {}
                local EN = (api.type and api.type.enum) or {}

                local CARRIER_FALLBACK = { [0] = "ROAD", [1] = "RAIL", [2] = "TRAM", [3] = "AIR", [4] = "WATER" }
                local function carrierName(c)
                    local n = enumName(c, JE.Carrier, EN.Carrier, api.type and api.type.Carrier)
                    if n then return string.upper(n) end
                    local num = tonumber(c)
                    if num and CARRIER_FALLBACK[num] then return CARRIER_FALLBACK[num] end
                    return "CARRIER_" .. tostring(c)
                end

                local function partName(v, enumTbl)
                    if v == nil then return "" end
                    return enumName(v, enumTbl) or tostring(v)
                end

                local function keyName(fd, key)
                    local name = "Key " .. tostring(key)
                    pcall(function()
                        local u = fd:unfoldKey(key)
                        if u then
                            local t = toArr(u)
                            local tn = string.upper(partName(t[1], JE.Type))
                            local mn = string.upper(partName(t[2], JE.Maintenance))
                            local cn = string.upper(partName(t[3], JE.Construction))
                            name = tn .. "|" .. mn .. "|" .. cn
                        end
                    end)
                    return name
                end

                local function addRow(dst, rowName, values)
                    local arr = numArr(values)
                    if dst[rowName] then
                        local prev = dst[rowName]
                        for i = 1, math.max(#prev, #arr) do prev[i] = (prev[i] or 0) + (arr[i] or 0) end
                    else
                        dst[rowName] = arr
                    end
                end

                local function makeCfg(interval, count)
                    local cfg = nil
                    pcall(function() cfg = api.type.ChartConfig.new() end)
                    if not cfg then cfg = {} end
                    cfg.interval = interval
                    cfg.count = count
                    cfg.minCount = 1
                    cfg.yStepScale = 1.0
                    return cfg
                end

                -- Interval candidates (unit = game ticks per table column). Validated by the header.
                local gameYear = tonumber(string.sub(gameDateStr or "", -4)) or 0
                local candidates = {}
                local function addCand(v) v = tonumber(v); if v and v > 0 then candidates[#candidates + 1] = math.floor(v) end end
                if __fin_interval then addCand(__fin_interval) end
                pcall(function()
                    local world = api.engine.util.getWorld()
                    local gs = api.engine.getComponent(world, api.type.ComponentType.GAME_SPEED)
                    if gs and gs.millisPerDay and gs.millisPerDay > 0 and api.util.getYearDuration then
                        addCand(api.util.getYearDuration(gs.millisPerDay))
                    end
                end)
                pcall(function() if api.util.getDefaultMonthDuration then addCand(api.util.getDefaultMonthDuration() * 12) end end)
                pcall(function() if api.util.getDefaultDayDuration then addCand(api.util.getDefaultDayDuration() * 365) end end)
                pcall(function() if api.util.getYearDuration and api.util.getDefaultDayDuration then addCand(api.util.getYearDuration(api.util.getDefaultDayDuration())) end end)
                addCand(730000)
                addCand(1)

                local function headerIsYears(h)
                    if #h == 0 then return false end
                    local prev = nil
                    for i = 1, #h do
                        local y = tonumber(string.match(tostring(h[i]), "(%d%d%d%d)"))
                        if not y then return false end
                        if prev and y ~= prev + 1 then return false end
                        prev = y
                    end
                    if gameYear > 0 and prev ~= gameYear then return false end
                    return true
                end

                local fd, chosen, bestFd, bestLen = nil, nil, nil, -1
                for _, iv in ipairs(candidates) do
                    local ok, res = pcall(finUtil.computeFinanceTable, playerEntity, makeCfg(iv, 60))
                    local h = (ok and res) and toArr(res.header) or {}
                    diag.tried[#diag.tried + 1] = { interval = iv, ok = ok, headerLen = #h,
                        first = h[1] and tostring(h[1]) or "", last = h[#h] and tostring(h[#h]) or "",
                        err = (not ok) and tostring(res) or nil }
                    if ok and res then
                        if headerIsYears(h) then fd = res; chosen = iv; break end
                        if #h > bestLen then bestFd = res; bestLen = #h end
                    end
                end
                if not fd and bestFd then fd = bestFd; diag.status = "fallback-unvalidated" end
                if not fd then
                    if diag.status == "init" then diag.status = "no data" end
                    return
                end
                if chosen then __fin_interval = chosen; diag.status = "ok" end
                diag.interval = chosen

                local ft = {
                    tableYears = {},
                    totalsByYear = numArr(fd.total),
                    balanceByYear = numArr(fd.balance),
                    loanByYear = numArr(fd.loan),
                    interestByYear = numArr(fd.interest),
                    loanBorrowingByYear = numArr(fd.loanBorrowing),
                    loanRepaymentByYear = numArr(fd.loanRepayment),
                    transport = {},
                    investment = {},
                    other = {}
                }
                for i, h in ipairs(toArr(fd.header)) do ft.tableYears[i] = tostring(h) end

                -- Transport rows per carrier
                local gotTransport = false
                pcall(function()
                    if fd.foreach_carrier then
                        fd:foreach_carrier(function(carrier, rows)
                            local cKey = carrierName(carrier)
                            local carrierRows = ft.transport[cKey] or {}
                            eachPair(rows, function(key, values)
                                addRow(carrierRows, keyName(fd, key), values)
                                gotTransport = true
                            end)
                            ft.transport[cKey] = carrierRows
                        end)
                    end
                end)
                if not gotTransport then
                    pcall(function()
                        eachPair(fd.transport, function(carrier, rows)
                            local cKey = carrierName(carrier)
                            local carrierRows = ft.transport[cKey] or {}
                            eachPair(rows, function(key, values) addRow(carrierRows, keyName(fd, key), values) end)
                            ft.transport[cKey] = carrierRows
                        end)
                    end)
                end

                -- Investments
                local gotInv = false
                pcall(function()
                    if fd.foreach_investment then
                        fd:foreach_investment(function(key, values)
                            addRow(ft.investment, keyName(fd, key), values)
                            gotInv = true
                        end)
                    end
                end)
                if not gotInv then
                    pcall(function() eachPair(fd.investment, function(key, values) addRow(ft.investment, keyName(fd, key), values) end) end)
                end

                -- General / other (key is a JournalEntry.Other enum, NOT a folded key)
                local gotOther = false
                pcall(function()
                    if fd.foreach_other then
                        fd:foreach_other(function(key, values)
                            local n = enumName(key, JE.Other) or ("OTHER_" .. tostring(key))
                            addRow(ft.other, string.upper(n), values)
                            gotOther = true
                        end)
                    end
                end)
                if not gotOther then
                    pcall(function()
                        eachPair(fd.other, function(key, values)
                            local n = enumName(key, JE.Other) or ("OTHER_" .. tostring(key))
                            addRow(ft.other, string.upper(n), values)
                        end)
                    end)
                end

                ft.finDiag = diag
                __fin_table_cache = ft
                __fin_table_t = now_t
                for _, k in ipairs(FIN_KEYS) do companyFinances[k] = ft[k] end
            end)
            if not companyFinances.finDiag then
                companyFinances.finDiag = diag
                -- cache the failure too, so we retry every 45s instead of every tick
                __fin_table_cache = { finDiag = diag }
                __fin_table_t = now_t
            end
        end

        -- 6. COMPANY STATS (Cached for 30s)
        local companyStats = __company_stats_cache
        if not companyStats or (now_t - __company_stats_t > 30) then
            pcall(function()
                if api.engine.util and api.engine.util.headquarters and api.engine.util.headquarters.getCompaniesValue then
                    local cv = api.engine.util.headquarters.getCompaniesValue()
                    if cv then
                        companyStats = {
                            totalScore = cv.totalScore,
                            roadVehicles = cv.roadVehicles,
                            railVehicles = cv.railVehicles,
                            trams = cv.trams,
                            aircrafts = cv.aircrafts,
                            ships = cv.ships,
                            roadTotalLength = cv.roadTotalLength,
                            trackTotalLength = cv.trackTotalLength,
                            bridgeTotalLength = cv.bridgeTotalLength,
                            tunnelTotalLength = cv.tunnelTotalLength,
                            suppliedTowns = cv.suppliedTowns,
                            connectedIndustries = cv.connectedIndustries,
                            numberOfLines = cv.numberOfLines,
                            totalStations = cv.totalStations
                        }
                        __company_stats_cache = companyStats
                        __company_stats_t = now_t
                    end
                end
            end)
        end

        local Carrier = api.type.enum.Carrier
        local terminalSys = api.engine.system.simEntityAtTerminalSystem
        local stationMap = {}
        local paxSummary = { load = 0, capacity = 0, waiting = 0, lineCount = 0, vehicleCount = 0, util = 0 }
        local cargoSummary = { load = 0, capacity = 0, waiting = 0, lineCount = 0, vehicleCount = 0, util = 0 }

        for _, lid in ipairs(allLineIds) do
            pcall(function()
                local lineComp = nil
                pcall(function()
                    if api.type and api.type.ComponentType and api.type.ComponentType.LINE then
                        lineComp = api.engine.getComponent(lid, api.type.ComponentType.LINE)
                    end
                end)

                -- Vehicles
                local vList = {}
                local vehicles = {}
                pcall(function()
                    if tvSys.getLineVehicles then
                        vList = tvSys.getLineVehicles(lid) or {}
                        for _, vid in ipairs(vList) do
                            local vComp = api.engine.getComponent(vid, api.type.ComponentType.TRANSPORT_VEHICLE)
                            if vComp then table.insert(vehicles, vComp) end
                        end
                    end
                end)
                local v_count = #vList

                -- Cached Metadata (Name, Towns, Carrier, Cargo)
                local meta = __line_meta_cache[lid]
                local stopCount = (lineComp and lineComp.stops) and #lineComp.stops or 0
                if not meta or (now_t - meta.t > 45) or meta.stopCount ~= stopCount or meta.vCount ~= v_count then
                    local lName = entityName(lid) or ("Linie " .. tostring(lid))
                    local towns = getTowns(lineComp, station2town)
                    local cargoTypes = getCargoTypes(lineComp, vehicles)
                    local carriesCargo = false
                    local cargoIds = {}
                    for _, ct in ipairs(cargoTypes) do
                        if ct.id ~= nil then table.insert(cargoIds, ct.id) end
                        if not isPassengerCargo(ct) then carriesCargo = true end
                    end

                    local rawCarrier = getCarrier(lineComp, vehicles)
                    local carrier = "ROAD_CARGO"
                    local isOpnv = false
                    if rawCarrier == Carrier.ROAD or rawCarrier == Carrier.TRAM then
                        if carriesCargo then carrier = "ROAD_CARGO"; isOpnv = false
                        else carrier = "ROAD_PERSON"; isOpnv = true end
                    elseif rawCarrier == Carrier.RAIL then
                        carrier = "RAIL"; isOpnv = not carriesCargo
                    elseif rawCarrier == Carrier.WATER then
                        carrier = "WATER"; isOpnv = not carriesCargo
                    elseif rawCarrier == Carrier.AIR then
                        carrier = "AIR"; isOpnv = not carriesCargo
                    else
                        if carriesCargo then carrier = "ROAD_CARGO"; isOpnv = false
                        else carrier = "ROAD_PERSON"; isOpnv = true end
                    end

                    local lineCargoType = ""
                    if carriesCargo then
                        local cNames = {}
                        for _, ct in ipairs(cargoTypes) do
                            if not isPassengerCargo(ct) then table.insert(cNames, ct.name) end
                        end
                        lineCargoType = table.concat(cNames, ", ")
                        if lineCargoType == "" then lineCargoType = "Fracht" end
                    else
                        lineCargoType = "Passagiere"
                    end

                    meta = {
                        name = lName,
                        towns = towns,
                        cargoTypes = cargoTypes,
                        cargoIds = cargoIds,
                        carriesCargo = carriesCargo,
                        carrier = carrier,
                        isOpnv = isOpnv,
                        cargoType = lineCargoType,
                        stopCount = stopCount,
                        vCount = v_count,
                        t = now_t
                    }
                    __line_meta_cache[lid] = meta
                end

                -- Cached Rate & Frequency (Compute once per 25s per line)
                local rateInfo = __line_rate_cache[lid]
                if not rateInfo or (now_t - rateInfo.t > 25) then
                    local rate = 0
                    pcall(function()
                        if api.engine.util and api.engine.util.line and api.engine.util.line.calcLineStationThroughput then
                            local r = api.engine.util.line.calcLineStationThroughput(lid)
                            if r and type(r) == "number" and r > 0 then rate = math.floor(r + 0.5) end
                        end
                    end)
                    local freq = 0
                    pcall(function()
                        if api.engine.util and api.engine.util.line and api.engine.util.line.getMaxFrequency then
                            local f = api.engine.util.line.getMaxFrequency(lid)
                            if f and type(f) == "number" and f > 0 then freq = math.floor((1.0 / f) + 0.5) end
                        end
                    end)
                    local satisfaction = 0
                    pcall(function()
                        if api.engine.util and api.engine.util.cargo and api.engine.util.cargo.getSummarizedCargoQualityDataForLine then
                            local sq = api.engine.util.cargo.getSummarizedCargoQualityDataForLine(lid)
                            if sq then
                                local q = (meta.isOpnv and sq.passengers and sq.passengers.averageQuality) or (sq.cargo and sq.cargo.averageQuality)
                                if q and q > 0 then satisfaction = math.floor(q * 100 + 0.5) end
                            end
                        end
                    end)
                    rateInfo = { rate = rate, freq = freq, satisfaction = satisfaction, t = now_t }
                    __line_rate_cache[lid] = rateInfo
                end

                -- 4. CASHFLOW DELTA
                local cashflowDelta = 0
                local prevT = __last_line_t[lid]
                local evalTime = (worldGameTime and worldGameTime > 0) and worldGameTime or lastIncomeTime
                if not prevT then
                    prevT = evalTime
                else
                    pcall(function()
                        if api.engine.util and api.engine.util.finance and api.engine.util.finance.calculateBalance then
                            if vList and #vList > 0 and evalTime > prevT then
                                local delta = api.engine.util.finance.calculateBalance(vList, prevT, evalTime, true)
                                if delta and type(delta) == "number" then cashflowDelta = delta end
                            end
                        end
                    end)
                end
                __last_line_t[lid] = evalTime

                -- 5. RUNNING COSTS
                local runningCosts = 0
                pcall(function()
                    if api.engine.util and api.engine.util.vehicle and api.engine.util.vehicle.getRunningCost then
                        for _, vid in ipairs(vList) do
                            local rc = api.engine.util.vehicle.getRunningCost(vid)
                            if rc and rc > 0 then runningCosts = runningCosts + rc end
                        end
                    end
                end)

                -- 6. SPEED
                local speedSum = 0
                local maxSpeed = 0
                local validSpeedCount = 0
                pcall(function()
                    if api.engine.util and api.engine.util.vehicle and api.engine.util.vehicle.getSpeed and vList then
                        for _, vid in ipairs(vList) do
                            local spd = api.engine.util.vehicle.getSpeed(vid)
                            if spd and type(spd) == "number" then
                                local kmh = math.floor(spd * 3.6 + 0.5)
                                speedSum = speedSum + kmh
                                if kmh > maxSpeed then maxSpeed = kmh end
                                validSpeedCount = validSpeedCount + 1
                            end
                        end
                    end
                end)
                local avgSpeed = (validSpeedCount > 0) and math.floor((speedSum / validSpeedCount) + 0.5) or 0

                -- 7. OPTIMIZED STOPS & WAITING & WAREHOUSE / STATION TRACKING
                local totalWaiting = 0
                pcall(function()
                    if terminalSys and terminalSys.getLineStopSimEntitiesCount and stopCount > 0 then
                        for sIdx = 0, stopCount - 1 do
                            local stop = (lineComp and lineComp.stops) and lineComp.stops[sIdx + 1] or nil
                            local sgId = stop and stop.stationGroup or nil
                            local stEntry = nil
                            if sgId then
                                stEntry = stationMap[sgId]
                                if not stEntry then
                                    local sName = entityName(sgId) or ("Station " .. tostring(sgId))
                                    local sTown = ""
                                    if station2town then
                                        local stId = stopStation(stop)
                                        sTown = (stId and station2town[stId]) or ""
                                    end
                                    stEntry = {
                                        id = sgId,
                                        name = sName,
                                        town = sTown,
                                        isPax = false,
                                        isCargo = false,
                                        waitingPax = 0,
                                        waitingCargo = 0,
                                        lines = {},
                                        linesMap = {}
                                    }
                                    stationMap[sgId] = stEntry
                                end
                                if not stEntry.linesMap[lid] then
                                    stEntry.linesMap[lid] = true
                                    table.insert(stEntry.lines, meta.name)
                                end
                            end

                            if meta.isOpnv then
                                local cnt = terminalSys.getLineStopSimEntitiesCount(lid, sIdx, 0)
                                if cnt and type(cnt) == "number" and cnt > 0 then
                                    totalWaiting = totalWaiting + cnt
                                    if stEntry then
                                        stEntry.isPax = true
                                        stEntry.waitingPax = stEntry.waitingPax + cnt
                                    end
                                end
                            else
                                local cIds = meta.cargoIds
                                if #cIds == 0 then cIds = { 0 } end
                                for _, cId in ipairs(cIds) do
                                    local cnt = terminalSys.getLineStopSimEntitiesCount(lid, sIdx, cId)
                                    if cnt and type(cnt) == "number" and cnt > 0 then
                                        totalWaiting = totalWaiting + cnt
                                        if stEntry then
                                            stEntry.isCargo = true
                                            stEntry.waitingCargo = stEntry.waitingCargo + cnt
                                        end
                                    end
                                end
                            end
                        end
                    end
                end)

                -- 8. ENGINE LINE ISSUES
                local lineIssue = ""
                pcall(function()
                    if api.engine.util and api.engine.util.line and api.engine.util.line.getLineIssues then
                        local issues = api.engine.util.line.getLineIssues(lid, true)
                        if issues and #issues > 0 then
                            for _, iss in ipairs(issues) do
                                if iss and iss.type then
                                    local s = tostring(iss.type)
                                    if s ~= "None" and #s > 0 then lineIssue = s; break end
                                end
                            end
                        end
                    end
                end)

                local lData = {
                    id = lid,
                    name = meta.name,
                    carrier = meta.carrier,
                    isOpnv = meta.isOpnv,
                    cargoType = meta.cargoType,
                    towns = meta.towns,
                    rate = rateInfo.rate,
                    frequency = rateInfo.freq,
                    satisfaction = rateInfo.satisfaction,
                    cashflow = cashflowDelta,
                    balance = cashflowDelta,
                    runningCosts = runningCosts,
                    avgSpeed = avgSpeed,
                    maxSpeed = maxSpeed,
                    totalWaiting = totalWaiting,
                    lineIssue = lineIssue,
                    vehicleCount = v_count,
                    vehicles = {},
                    load = 0,
                    capacity = 0,
                    utilization = 0,
                    emptyVehicles = 0,
                    loadedVehicles = 0,
                    maintState = 100,
                    costPenalty = 0,
                    avgAgeYears = 0.0
                }

                totalVehicles = totalVehicles + v_count

                local maintSum = 0
                local validMaintCount = 0
                local penaltySum = 0
                local ageSecSum = 0
                local validAgeCount = 0

                for _, vid in ipairs(vList) do
                    -- Vehicle static cache (name, cap, purchaseTime never change)
                    local vStatic = __veh_static_cache[vid]
                    if not vStatic then
                        local vName = "Fzg " .. tostring(vid)
                        pcall(function()
                            local nc = api.engine.getComponent(vid, api.type.ComponentType.NAME)
                            if nc and nc.name and #nc.name > 0 then vName = nc.name end
                        end)
                        local cap = 0
                        pcall(function()
                            local info = tvSys.getInfo(vid)
                            if info and info.cargoInfos then
                                for _, c1 in ipairs(info.cargoInfos) do
                                    if type(c1) == "table" then
                                        for _, c2 in ipairs(c1) do
                                            if (type(c2) == "table" or type(c2) == "userdata") and c2.capacity and c2.capacity > 0 then
                                                cap = cap + math.floor(c2.capacity)
                                            end
                                        end
                                    elseif type(c1) == "userdata" and c1.capacity then
                                        cap = cap + math.floor(c1.capacity)
                                    end
                                end
                            end
                        end)
                        if cap == 0 then
                            pcall(function()
                                local pc = api.engine.getComponent(vid, api.type.ComponentType.PERSON_CAPACITY)
                                if pc and pc.capacity then cap = math.floor(pc.capacity) end
                            end)
                        end
                        local pTime = 0
                        pcall(function()
                            local tv = api.engine.getComponent(vid, api.type.ComponentType.TRANSPORT_VEHICLE)
                            if tv and tv.transportVehicleConfig and tv.transportVehicleConfig.vehicles then
                                local p = tv.transportVehicleConfig.vehicles[1]
                                if p and p.purchaseTime then pTime = p.purchaseTime end
                            end
                        end)
                        vStatic = { name = vName, cap = cap, purchaseTime = pTime }
                        __veh_static_cache[vid] = vStatic
                    end

                    -- MAINTENANCE
                    local vMaint = 1.0
                    local vPenalty = 0
                    pcall(function()
                        if api.engine.util and api.engine.util.vehicle and api.engine.util.vehicle.getVehicleMaintenanceState then
                            local ms = api.engine.util.vehicle.getVehicleMaintenanceState(vid)
                            if ms and type(ms) == "number" then
                                vMaint = ms
                                maintSum = maintSum + ms
                                validMaintCount = validMaintCount + 1
                                if api.engine.util.vehicle.getMaintenanceRunningCostPenalty then
                                    local cp = api.engine.util.vehicle.getMaintenanceRunningCostPenalty(ms)
                                    if cp and type(cp) == "number" then
                                        if cp <= 1.0 and cp > 0 then cp = cp * 100 end
                                        vPenalty = math.floor(cp + 0.5)
                                        penaltySum = penaltySum + vPenalty
                                    end
                                end
                            end
                        end
                    end)

                    -- FLEET AGE
                    local vAgeSec = 0
                    if vStatic.purchaseTime > 0 and lastIncomeTime >= vStatic.purchaseTime then
                        local diff = lastIncomeTime - vStatic.purchaseTime
                        ageSecSum = ageSecSum + diff
                        validAgeCount = validAgeCount + 1
                        vAgeSec = diff
                    end

                    -- LOAD
                    local load = 0
                    if v2cMap and v2cMap[vid] then
                        local cMap = v2cMap[vid]
                        if type(cMap) == "table" then
                            for _, simList in pairs(cMap) do
                                if type(simList) == "number" then load = load + simList
                                elseif type(simList) == "table" then load = load + #simList end
                            end
                        end
                    end

                    if load == 0 and simSys and simSys.getVehicleSimEntitiesCount then
                        pcall(function()
                            local c = simSys.getVehicleSimEntitiesCount(vid)
                            if type(c) == "table" then
                                for _, cnt in pairs(c) do
                                    if type(cnt) == "number" then load = load + cnt
                                    elseif type(cnt) == "table" then load = load + #cnt end
                                end
                            elseif type(c) == "number" and c > 0 then load = load + c end
                        end)
                    end

                    if load == 0 then lData.emptyVehicles = lData.emptyVehicles + 1
                    else lData.loadedVehicles = lData.loadedVehicles + 1 end
                    lData.load = lData.load + load
                    lData.capacity = lData.capacity + vStatic.cap

                    if #lData.vehicles < 5 then
                        table.insert(lData.vehicles, {
                            id = vid,
                            name = vStatic.name,
                            load = load,
                            capacity = vStatic.cap,
                            maintState = math.floor(vMaint * 100 + 0.5),
                            costPenalty = vPenalty,
                            ageYears = math.floor((vAgeSec / 730000.0) * 10 + 0.5) / 10.0
                        })
                    end
                end

                if validMaintCount > 0 then
                    lData.maintState = math.floor((maintSum / validMaintCount) * 100 + 0.5)
                    lData.costPenalty = math.floor((penaltySum / validMaintCount) + 0.5)
                end

                if validAgeCount > 0 then
                    lData.avgAgeYears = math.floor(((ageSecSum / validAgeCount) / 730000.0) * 10 + 0.5) / 10.0
                end

                if lData.capacity > 0 then
                    lData.utilization = math.floor((lData.load / lData.capacity) * 100)
                end

                if lData.vehicleCount > 0 then
                    lData.directionalRatio = math.floor((lData.loadedVehicles / lData.vehicleCount) * 100) / 100.0
                end

                if lData.frequency == 0 and lData.rate > 0 and lData.capacity > 0 and lData.vehicleCount > 0 then
                    lData.frequency = math.max(1, math.floor((lData.capacity * 360) / (lData.rate * lData.vehicleCount)))
                end

                table.insert(linesList, lData)

                if meta.isOpnv then
                    paxSummary.load = paxSummary.load + lData.load
                    paxSummary.capacity = paxSummary.capacity + lData.capacity
                    paxSummary.waiting = paxSummary.waiting + lData.totalWaiting
                    paxSummary.lineCount = paxSummary.lineCount + 1
                    paxSummary.vehicleCount = paxSummary.vehicleCount + lData.vehicleCount
                else
                    cargoSummary.load = cargoSummary.load + lData.load
                    cargoSummary.capacity = cargoSummary.capacity + lData.capacity
                    cargoSummary.waiting = cargoSummary.waiting + lData.totalWaiting
                    cargoSummary.lineCount = cargoSummary.lineCount + 1
                    cargoSummary.vehicleCount = cargoSummary.vehicleCount + lData.vehicleCount
                end
            end)
        end

        paxSummary.util = (paxSummary.capacity > 0) and math.floor((paxSummary.load / paxSummary.capacity) * 100) or 0
        cargoSummary.util = (cargoSummary.capacity > 0) and math.floor((cargoSummary.load / cargoSummary.capacity) * 100) or 0

        local stationList = {}
        for _, st in pairs(stationMap) do
            st.linesMap = nil
            st.totalWaiting = st.waitingPax + st.waitingCargo
            table.insert(stationList, st)
        end
        table.sort(stationList, function(a, b) return a.totalWaiting > b.totalWaiting end)

        -- Calculate realistic loan interest if loan exists
        if companyFinances.loan and companyFinances.loan > 0 then
            local annInterest = 0
            if companyFinances.interestByYear and #companyFinances.interestByYear > 0 then
                annInterest = math.abs(companyFinances.interestByYear[#companyFinances.interestByYear])
            end
            if annInterest == 0 then
                annInterest = math.floor(companyFinances.loan * 0.015 + 0.5)
            end
            companyFinances.interest = annInterest
            companyFinances.interestPerMonth = math.floor(annInterest / 12 + 0.5)
            companyFinances.interestRate = 1.5
        else
            companyFinances.interest = 0
            companyFinances.interestPerMonth = 0
            companyFinances.interestRate = 0
        end

        -- DYNAMIC ADAPTIVE INTERVAL TUNING (Ultra-Snappy 2.0s - 4.0s)
        local bal_diff = math.abs(companyFinances.bankBalance - __last_balance)
        local totalLines = #linesList
        if bal_diff < 5000 and totalVehicles == __last_veh_count and totalLines == __last_lines_count and not isPaused then
            __unchanged_count = __unchanged_count + 1
            if __unchanged_count >= 15 then __current_interval = 4.0
            elseif __unchanged_count >= 8 then __current_interval = 3.5
            elseif __unchanged_count >= 4 then __current_interval = 3.0
            elseif __unchanged_count >= 2 then __current_interval = 2.5
            end
        else
            __unchanged_count = 0
            __current_interval = __min_interval
        end

        if isPaused and __was_paused then
            __current_interval = 8.0
        end
        __was_paused = isPaused

        __last_balance = companyFinances.bankBalance
        __last_veh_count = totalVehicles
        __last_lines_count = totalLines

        -- 9. SMART FLEET AUTOPILOT & COMMAND PROCESSING
        local linesMap = {}
        for _, l in ipairs(linesList) do linesMap[l.id] = l end
        __last_lines_map = linesMap
        local cmdOk, cmdErr = pcall(process_pending_commands, linesMap)
        if not cmdOk then print("[TF3_CMD_ERR] " .. tostring(cmdErr)) end
        local autoOk, autoErr = pcall(run_auto_fleet_manager, linesList, companyFinances.bankBalance, now_t, isPaused)
        if not autoOk then print("[TF3_AUTO_ERR] " .. tostring(autoErr)) end

        local payload = {
            timestamp = os.time(),
            gameTime = (worldGameTime > 0) and worldGameTime or lastIncomeTime,
            gameDate = gameDateStr,
            playDuration = playDurationStr,
            isPaused = isPaused,
            simSpeed = simSpeed,
            currentInterval = __current_interval,
            source = "TF3 MOD ENGINE LIVE",
            totalVehicles = totalVehicles,
            totalLines = #linesList,
            paxSummary = paxSummary,
            cargoSummary = cargoSummary,
            stations = stationList,
            finances = companyFinances,
            stats = companyStats,
            lines = linesList,
            autoFleet = {
                enabled = __auto_state.enabled,
                autoBuy = __auto_state.autoBuy,
                autoReplace = __auto_state.autoReplace,
                autoShift = __auto_state.autoShift,
                autoSell = __auto_state.autoSell,
                maxVehiclesPerLine = __auto_state.maxVehiclesPerLine,
                minBalanceBuffer = __auto_state.minBalanceBuffer,
                recentActions = __auto_state.recentActions,
                ipcOk = __last_ipc_ok,
                ipcMethod = __last_ipc_method,
                ipcSeq = __last_cmd_seq,
                probe = "PROBE_" .. tostring(os.time()),
                ioAvailable = (io ~= nil and io.open ~= nil)
            }
        }

        local json_str = serialize_json(payload)

        pcall(function()
            local f, err = io.open(__json_path, "w")
            if f then
                f:write(json_str)
                f:close()
                print("[TF3_TELEMETRY] Exported " .. tostring(#linesList) .. " lines to file")
            else
                print("[TF3_TELEMETRY] io.open failed: " .. tostring(err))
            end
        end)

        print("[TF3_LIVE_TELEMETRY]" .. json_str)
    end)
    if not ok then
        print("[TF3_TELEMETRY_ERROR] " .. tostring(err))
    end
end

local script_def = {
    update = function(userParams, state, dt)
        local now_c = os.clock()
        if (now_c - __last_cmd_tick_wall) >= 0.8 then
            __last_cmd_tick_wall = now_c
            pcall(process_pending_commands, __last_lines_map or {})
        end
        export_telemetry_tick(dt)
    end,
    handleEvent = function(userParams, state, src, id, name, param)
    end
}

function data()
    return script_def
end

return script_def
"""

telemetry_gs_code = """function data()
    return {
        updateScript = {
            fileName = "telemetry.script@update"
        },
        handleEventScript = {
            fileName = "telemetry.script@handleEvent"
        }
    }
end
"""

# 1. Deploy directly to project repository (companion-mod/tf3_telemetry)
os.makedirs(os.path.join(COMPANION_MOD_DIR, "content"), exist_ok=True)
with open(os.path.join(COMPANION_MOD_DIR, "content", "telemetry.script.lua"), "w", encoding="utf-8") as f:
    f.write(telemetry_script_code)

with open(os.path.join(COMPANION_MOD_DIR, "content", "telemetry.gs.lua"), "w", encoding="utf-8") as f:
    f.write(telemetry_gs_code)

# 2. Write directly to workspace for dynamic live hook
workspace_live_lua = os.path.join(SCRIPT_DIR, "telemetry.live.lua")
with open(workspace_live_lua, "w", encoding="utf-8") as f:
    f.write(telemetry_script_code)

# 3. If game mod directory exists or was detected, deploy there as well
if target_mod_dir:
    game_content = os.path.join(target_mod_dir, "content")
    os.makedirs(game_content, exist_ok=True)
    with open(os.path.join(game_content, "telemetry.script.lua"), "w", encoding="utf-8") as f:
        f.write(telemetry_script_code)
    with open(os.path.join(game_content, "telemetry.gs.lua"), "w", encoding="utf-8") as f:
        f.write(telemetry_gs_code)

    mod_json_path = os.path.join(target_mod_dir, "mod.json")
    mod_json_data = {
        "autoActivate": True,
        "cosmetic": True,
        "dependencies": None,
        "incompatibilities": None,
        "modId": "tf3_telemetry_1",
        "options": None,
        "params": None,
        "postRunScript": {"fileName": ""},
        "preRunScript": {"fileName": ""},
        "revision": 5,
        "runScript": {"fileName": "tf3_telemetry_1::/mod.script@runFn"},
        "severityAdd": "None",
        "severityRemove": "None"
    }
    with open(mod_json_path, "w", encoding="utf-8") as f:
        json.dump(mod_json_data, f, indent=4)
    # Copy _content.json
    content_json_src = os.path.join(COMPANION_MOD_DIR, "_content.json")
    if os.path.exists(content_json_src):
        shutil.copy2(content_json_src, os.path.join(target_mod_dir, "_content.json"))

    # Initial empty telemetry_ipc.lua
    init_ipc_code = "return { cmdSeq = 0, commands = {} }\n"
    with open(os.path.join(game_content, "telemetry_ipc.lua"), "w", encoding="utf-8") as f:
        f.write(init_ipc_code)
    with open(os.path.join(COMPANION_MOD_DIR, "content", "telemetry_ipc.lua"), "w", encoding="utf-8") as f:
        f.write(init_ipc_code)

    print(f"DEPLOYED to game mod directory: {target_mod_dir}")
else:
    print("NOTE: No game folder detected automatically. Mod files generated cleanly in companion-mod/tf3_telemetry")

# 4. If a game root directory was detected, also deploy to its base/scripts folders if present
if target_mod_dir:
    # Derive game root from .../Transport Fever 3/mods/release/tf3_telemetry or .../mods/tf3_telemetry
    mod_parent = os.path.dirname(target_mod_dir)
    game_root = os.path.dirname(os.path.dirname(mod_parent)) if os.path.basename(mod_parent).lower() == "release" else os.path.dirname(mod_parent)

    base_vehicle_dir = os.path.join(game_root, "base", "content", "vehicle")
    if os.path.exists(base_vehicle_dir):
        try:
            with open(os.path.join(base_vehicle_dir, "telemetry.script.lua"), "w", encoding="utf-8") as f:
                f.write(telemetry_script_code)
            with open(os.path.join(base_vehicle_dir, "telemetry.gs.lua"), "w", encoding="utf-8") as f:
                f.write(telemetry_gs_code)
            with open(os.path.join(base_vehicle_dir, "telemetry_ipc.lua"), "w", encoding="utf-8") as f:
                f.write("return { cmdSeq = 0, commands = {} }\n")
            print(f"DEPLOYED also to base vehicle directory: {base_vehicle_dir}")
        except Exception as e:
            print(f"Note: Could not write to base vehicle directory: {e}")

    for s_dir in [
        os.path.join(game_root, "base", "content", "landmarks"),
        os.path.join(game_root, "base", "content", "scripts"),
        os.path.join(game_root, "scripts")
    ]:
        if os.path.exists(s_dir):
            try:
                with open(os.path.join(s_dir, "telemetry_ipc.lua"), "w", encoding="utf-8") as f:
                    f.write("return { cmdSeq = 0, commands = {} }\n")
                print(f"DEPLOYED telemetry_ipc.lua to directory: {s_dir}")
            except Exception as e:
                print(f"Note: Could not write to {s_dir}: {e}")

print("SUCCESS: Ultra-optimized, adaptive telemetry deployed to companion-mod & workspace!")
