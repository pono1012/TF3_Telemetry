/**
 * TF3 TELEMETRY V1 - UNIVERSAL SAVEGAME MONEY & LOAN EDITOR
 * Works on any PC:
 *   - Auto-discovers savegame folders across Steam, AppData, Registry, and all drives
 *   - Allows custom folder selection & full PC deep scan
 *   - Configurable Automatic Backup toggle (An / Aus)
 *   - Inspects and patches Balance, Active Loans (obtainedLoans), and Bank Offers (availableLoans)
 */
(function () {
  'use strict';

  let saveFiles = [];
  let discoveredDirs = [];
  let currentInspection = null;
  let hideAutosavesAndBackups = false;
  let createBackupEnabled = localStorage.getItem('tf3_sge_create_backup') !== 'false';
  let isBusy = false;

  function isDe() {
    const lang = (window.dashboard && typeof window.dashboard.getLanguage === 'function')
      ? window.dashboard.getLanguage()
      : (localStorage.getItem('tf3_telemetry_lang') || 'en');
    return lang === 'de';
  }

  function fmtMoney(val) {
    if (val === null || val === undefined || isNaN(val)) return '$0';
    const num = Math.round(Number(val));
    const sign = num < 0 ? '-' : '';
    return sign + '$' + Math.abs(num).toLocaleString(isDe() ? 'de-DE' : 'en-US');
  }

  function showToastMsg(msg, type = 'info') {
    if (window.dashboard && typeof window.dashboard.showToast === 'function') {
      window.dashboard.showToast(msg, type);
      return;
    }
    const container = document.getElementById('dashboardToastContainer');
    if (!container) return;
    const el = document.createElement('div');
    const bg = type === 'success' ? 'rgba(16, 185, 129, 0.95)' : (type === 'error' ? 'rgba(244, 63, 94, 0.95)' : 'rgba(15, 23, 42, 0.95)');
    el.style.cssText = `background:${bg}; color:#fff; padding:12px 18px; border-radius:8px; font-size:0.86rem; font-weight:600; box-shadow:0 8px 24px rgba(0,0,0,0.45); border:1px solid rgba(255,255,255,0.15);`;
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => el.remove(), 4500);
  }

  function setStatusBanner(html, level = 'info') {
    const banner = document.getElementById('sgeStatusBanner');
    if (!banner) return;
    if (!html) {
      banner.style.display = 'none';
      return;
    }
    const colors = {
      info: { bg: 'rgba(56, 189, 248, 0.12)', border: 'rgba(56, 189, 248, 0.4)', text: '#38bdf8' },
      success: { bg: 'rgba(16, 185, 129, 0.14)', border: 'rgba(16, 185, 129, 0.45)', text: '#10b981' },
      warn: { bg: 'rgba(245, 158, 11, 0.14)', border: 'rgba(245, 158, 11, 0.45)', text: '#fbbf24' },
      error: { bg: 'rgba(244, 63, 94, 0.15)', border: 'rgba(244, 63, 94, 0.45)', text: '#f43f5e' }
    };
    const c = colors[level] || colors.info;
    banner.style.display = 'block';
    banner.style.background = c.bg;
    banner.style.borderColor = c.border;
    banner.style.color = c.text;
    banner.innerHTML = html;
  }

  function syncBackupCheckboxUI() {
    const chk = document.getElementById('sgeChkCreateBackup');
    const hint = document.getElementById('sgeOverwriteBackupHint');
    if (chk) chk.checked = createBackupEnabled;
    if (hint) {
      if (createBackupEnabled) {
        hint.style.color = 'var(--status-emerald)';
        hint.innerHTML = isDe()
          ? '(mit Auto-Backup <code>_backup.sav</code>)'
          : '(with auto-backup <code>_backup.sav</code>)';
      } else {
        hint.style.color = 'var(--status-amber)';
        hint.innerHTML = isDe()
          ? '(OHNE Backup — direkt überschreiben)'
          : '(NO backup — overwrite directly)';
      }
    }
  }

  async function toggleBackupSetting(chk) {
    createBackupEnabled = !!(chk && chk.checked);
    localStorage.setItem('tf3_sge_create_backup', String(createBackupEnabled));
    syncBackupCheckboxUI();

    try {
      await fetch('/api/savegames/patch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ file: '__CONFIG__', action: 'config', createBackup: createBackupEnabled })
      });
      showToastMsg(
        createBackupEnabled
          ? (isDe() ? '🛡️ Auto-Backup aktiviert: Vor dem Überschreiben wird eine _backup.sav angelegt.' : '🛡️ Auto-Backup enabled: A _backup.sav copy will be created before overwriting.')
          : (isDe() ? '⚡ Auto-Backup deaktiviert: Spielstände werden direkt ohne _backup.sav überschrieben.' : '⚡ Auto-Backup disabled: Savegames will be overwritten directly without _backup.sav.'),
        createBackupEnabled ? 'success' : 'info'
      );
    } catch (e) {
      // ignore
    }
  }

  function toggleFolderPanel() {
    const box = document.getElementById('sgeFolderSettingsBox');
    if (!box) return;
    box.style.display = box.style.display === 'none' ? 'block' : 'none';
  }

  function formatDisplayPath(rawPath) {
    if (!rawPath) return '';
    return String(rawPath)
      .replace(/^[A-Za-z]:\\Users\\[^\\]+\\AppData\\Roaming/i, '%APPDATA%')
      .replace(/^[A-Za-z]:\\Users\\[^\\]+\\AppData\\Local/i, '%LOCALAPPDATA%')
      .replace(/^[A-Za-z]:\\Users\\[^\\]+/i, '%USERPROFILE%');
  }

  function applyListResponse(data, preferFilename = null) {
    saveFiles = data.files || [];
    discoveredDirs = data.discoveredDirs || [];

    if (data.config && typeof data.config.createBackup === 'boolean') {
      if (localStorage.getItem('tf3_sge_create_backup') === null) {
        createBackupEnabled = data.config.createBackup;
      }
    }
    syncBackupCheckboxUI();

    const dirLabel = document.getElementById('sgeSaveDirLabel');
    if (dirLabel && data.saveDir) {
      dirLabel.textContent = formatDisplayPath(data.saveDir);
      dirLabel.title = data.saveDir;
    }

    const inpCustom = document.getElementById('sgeInputCustomDir');
    if (inpCustom && data.saveDir && !inpCustom.value) {
      inpCustom.placeholder = formatDisplayPath(data.saveDir);
    }

    const selDir = document.getElementById('sgeSelectDiscoveredDir');
    if (selDir) {
      if (discoveredDirs.length === 0) {
        selDir.innerHTML = `<option value="${data.saveDir || ''}">${formatDisplayPath(data.saveDir) || (isDe() ? 'Kein Ordner gefunden' : 'No folder found')}</option>`;
      } else {
        selDir.innerHTML = discoveredDirs.map(d =>
          `<option value="${d.path}" ${d.path === data.saveDir ? 'selected' : ''}>${formatDisplayPath(d.path)} (${d.saveCount} Savegames)</option>`
        ).join('');
      }
    }

    renderSavegameDropdown(preferFilename);
  }

  async function loadSavegamesList(preferFilename = null) {
    const sel = document.getElementById('sgeSelectFile');
    if (!sel) return;
    syncBackupCheckboxUI();

    try {
      sel.innerHTML = `<option value="">${isDe() ? 'Lade Savegames...' : 'Loading savegames...'}</option>`;
      const res = await fetch('/api/savegames');
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || (isDe() ? 'Savegame-Liste konnte nicht geladen werden.' : 'Could not load savegame list.'));
      }
      applyListResponse(data, preferFilename);
    } catch (err) {
      setStatusBanner(`❌ ${isDe() ? 'Fehler beim Laden der Savegame-Liste:' : 'Error loading savegame list:'} ${err.message}`, 'error');
    }
  }

  async function selectDiscoveredFolder(folderPath) {
    if (!folderPath) return;
    const inp = document.getElementById('sgeInputCustomDir');
    if (inp) inp.value = folderPath;
    await applyCustomFolder(folderPath);
  }

  async function applyCustomFolder(explicitPath = null) {
    const inp = document.getElementById('sgeInputCustomDir');
    const customSaveDir = (explicitPath !== null ? explicitPath : (inp ? inp.value : '')).trim();
    if (!customSaveDir) {
      showToastMsg(isDe() ? 'Bitte gib einen gültigen Ordnerpfad ein.' : 'Please enter a valid folder path.', 'error');
      return;
    }

    setStatusBanner(`⏳ ${isDe() ? 'Wechsle Savegame-Ordner auf' : 'Switching savegame folder to'} <code>${customSaveDir}</code>...`, 'info');
    try {
      const res = await fetch('/api/savegames/patch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ file: '__CONFIG__', action: 'config', customSaveDir })
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || (isDe() ? 'Ordner konnte nicht gesetzt werden.' : 'Could not set folder.'));
      }
      applyListResponse(data);
      showToastMsg(isDe() ? `📂 Savegame-Ordner gewechselt (${data.count || 0} Spielstände gefunden)!` : `📂 Savegame folder switched (${data.count || 0} savegames found)!`, 'success');
    } catch (err) {
      setStatusBanner(`❌ ${err.message}`, 'error');
      showToastMsg(err.message, 'error');
    }
  }

  async function resetCustomFolder() {
    const inp = document.getElementById('sgeInputCustomDir');
    if (inp) inp.value = '';
    try {
      const res = await fetch('/api/savegames/patch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ file: '__CONFIG__', action: 'config', customSaveDir: '' })
      });
      const data = await res.json();
      if (data.success) {
        applyListResponse(data);
        showToastMsg(isDe() ? '🔄 Automatische Savegame-Ordner-Erkennung wiederhergestellt!' : '🔄 Automatic savegame folder detection restored!', 'info');
      }
    } catch (err) {
      showToastMsg(err.message, 'error');
    }
  }

  async function scanEntirePc() {
    setStatusBanner(isDe()
      ? '🔍 Durchsuche alle Laufwerke (Steam, AppData, Dokumente, Spiele-Ordner) nach Transport Fever 3 Savegames (.sav)...'
      : '🔍 Scanning all drives (Steam, AppData, Documents, game folders) for Transport Fever 3 savegames (.sav)...', 'info');
    try {
      const res = await fetch('/api/savegames/patch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ file: '__SCAN__', action: 'scan' })
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || (isDe() ? 'Scan fehlgeschlagen.' : 'Scan failed.'));
      }
      applyListResponse(data);
      const dirCount = (data.discoveredDirs || []).filter(d => d.saveCount > 0).length;
      setStatusBanner(isDe()
        ? `✅ PC-Scan abgeschlossen: <strong>${dirCount} Savegame-Ordner</strong> mit insgesamt <strong>${data.count || 0} Spielständen</strong> im aktuellen Ordner gefunden!`
        : `✅ PC scan complete: Found <strong>${dirCount} savegame folder(s)</strong> with <strong>${data.count || 0} savegames</strong> in the active folder!`, 'success');
      showToastMsg(isDe() ? `🔍 PC-Scan fertig: ${dirCount} Ordner gefunden!` : `🔍 PC scan complete: ${dirCount} folder(s) found!`, 'success');
    } catch (err) {
      setStatusBanner(`❌ ${isDe() ? 'Fehler beim PC-Scan:' : 'PC scan error:'} ${err.message}`, 'error');
    }
  }

  async function cleanupBackups() {
    try {
      const res = await fetch('/api/savegames/patch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ file: '__CLEANUP__', action: 'cleanup_backups' })
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || (isDe() ? 'Fehler beim Löschen der Backups.' : 'Error deleting backups.'));
      }
      const removed = data.removedBackups || [];
      applyListResponse(data, currentInspection?.filename);
      showToastMsg(
        removed.length > 0
          ? (isDe() ? `🧹 ${removed.length} Backup-Datei(en) gelöscht (${removed.join(', ')})` : `🧹 Deleted ${removed.length} backup file(s) (${removed.join(', ')})`)
          : (isDe() ? 'Keine _backup.sav Dateien zum Löschen vorhanden.' : 'No _backup.sav files found to delete.'),
        'success'
      );
    } catch (err) {
      showToastMsg(err.message, 'error');
    }
  }

  function renderSavegameDropdown(preferFilename = null) {
    const sel = document.getElementById('sgeSelectFile');
    if (!sel) return;

    const currentVal = preferFilename || sel.value;
    const filtered = saveFiles.filter(f => {
      if (!hideAutosavesAndBackups) return true;
      return !f.isAutosave && !f.isBackup;
    });

    if (filtered.length === 0) {
      sel.innerHTML = `<option value="">${isDe() ? 'Keine Savegames in diesem Ordner gefunden (Klicke oben auf "Ordner ändern / PC scannen")' : 'No savegames found in this folder (Click "Change Folder / Scan PC" above)'}</option>`;
      return;
    }

    const de = isDe();
    sel.innerHTML = filtered.map(f => {
      const tag = f.isBackup ? ' [BACKUP]' : (f.isAutosave ? ' [AUTO]' : '');
      return `<option value="${f.filename}">${f.filename}${tag} — ${de ? 'Kontostand' : 'Balance'}: ${fmtMoney(f.balance)} | ${de ? 'EW' : 'Pop'}: ${(f.population || 0).toLocaleString(de ? 'de-DE' : 'en-US')} | ${f.mtimeFormatted} (${f.sizeMB} MB)</option>`;
    }).join('');

    if (currentVal && filtered.some(f => f.filename === currentVal)) {
      sel.value = currentVal;
    } else {
      const primary = filtered.find(f => !f.isBackup && !f.isAutosave) || filtered[0];
      if (primary) sel.value = primary.filename;
    }

    if (sel.value && (!currentInspection || currentInspection.filename !== sel.value)) {
      inspectSelectedSavegame(sel.value);
    }
  }

  function toggleFilterAutosaves(chk) {
    hideAutosavesAndBackups = !!(chk && chk.checked);
    renderSavegameDropdown();
  }

  async function inspectSelectedSavegame(filename) {
    const targetFile = filename || document.getElementById('sgeSelectFile')?.value;
    if (!targetFile || isBusy) return;

    isBusy = true;
    setStatusBanner(isDe()
      ? `⏳ Lese und dekomprimiere Savegame <strong>${targetFile}</strong> (Zstandard)...`
      : `⏳ Reading and decompressing savegame <strong>${targetFile}</strong> (Zstandard)...`, 'info');

    try {
      const res = await fetch(`/api/savegames/inspect?file=${encodeURIComponent(targetFile)}`);
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || (isDe() ? 'Savegame konnte nicht analysiert werden.' : 'Could not analyze savegame.'));
      }

      currentInspection = data;
      renderInspectionData(data);
      setStatusBanner(
        isDe()
          ? `✅ <strong>${data.filename}</strong> geladen (${data.sizeMB} MB komprimiert → ${data.decompressedMB} MB im Speicher, analysiert in ${data.elapsedMs} ms). Alle Offsets für Bargeld & Kredite verifiziert!`
          : `✅ <strong>${data.filename}</strong> loaded (${data.sizeMB} MB compressed → ${data.decompressedMB} MB in memory, analyzed in ${data.elapsedMs} ms). All cash & loan offsets verified!`,
        'success'
      );
    } catch (err) {
      setStatusBanner(`❌ ${isDe() ? `Fehler beim Analysieren von ${targetFile}:` : `Error analyzing ${targetFile}:`} ${err.message}`, 'error');
    } finally {
      isBusy = false;
    }
  }

  function renderInspectionData(data) {
    const de = isDe();
    const elBal = document.getElementById('sgeKpiBalance');
    const elLoan = document.getElementById('sgeKpiLoan');
    const elAnn = document.getElementById('sgeKpiAnnual');
    const elCv = document.getElementById('sgeKpiCompanyVal');
    const elFileMeta = document.getElementById('sgeKpiFileMeta');

    if (elBal) {
      elBal.textContent = fmtMoney(data.balance);
      elBal.style.color = data.balance < 0 ? 'var(--status-rose)' : 'var(--status-emerald)';
    }
    if (elLoan) {
      elLoan.textContent = fmtMoney(data.loanTotal);
      elLoan.style.color = data.loanTotal > 0 ? '#fbbf24' : 'var(--status-emerald)';
    }
    if (elAnn) {
      elAnn.textContent = `${fmtMoney(data.annualLoanTotal)} / ${de ? 'Jahr' : 'yr'}`;
      const sub = document.getElementById('sgeKpiAnnualSub');
      if (sub) {
        sub.textContent = de
          ? `Tilgung: ${fmtMoney(data.annualLoanPrincipal)}/J • Zinsen: ${fmtMoney(data.annualLoanInterest)}/J`
          : `Principal: ${fmtMoney(data.annualLoanPrincipal)}/yr • Interest: ${fmtMoney(data.annualLoanInterest)}/yr`;
      }
    }
    if (elCv) {
      elCv.textContent = fmtMoney(data.companyValue);
    }
    if (elFileMeta) {
      elFileMeta.textContent = de
        ? `Einwohner: ${(data.population || 0).toLocaleString('de-DE')} • Geändert: ${data.mtimeFormatted}`
        : `Population: ${(data.population || 0).toLocaleString('en-US')} • Modified: ${data.mtimeFormatted}`;
    }

    const inpBal = document.getElementById('sgeInputNewBalance');
    if (inpBal) {
      inpBal.value = data.balance;
      updateBalancePreview();
    }

    const inpTarget = document.getElementById('sgeInputTargetFilename');
    if (inpTarget) {
      const stem = data.filename.replace(/\.sav$/i, '');
      inpTarget.placeholder = `${stem}_Edited.sav`;
    }

    renderObtainedLoans(data.obtainedLoans || []);
    renderAvailableLoans(data.availableLoans || []);
  }

  function updateBalancePreview() {
    const inp = document.getElementById('sgeInputNewBalance');
    const prev = document.getElementById('sgeBalanceDiffPreview');
    if (!inp || !prev || !currentInspection) return;

    const de = isDe();
    const newVal = Math.round(Number(inp.value) || 0);
    const oldVal = currentInspection.balance || 0;
    const diff = newVal - oldVal;
    if (diff === 0) {
      prev.innerHTML = `<span style="color: var(--text-muted);">${de ? 'Unverändert' : 'Unchanged'} (${fmtMoney(newVal)})</span>`;
    } else {
      const color = diff > 0 ? 'var(--status-emerald)' : 'var(--status-rose)';
      const sign = diff > 0 ? '+' : '';
      prev.innerHTML = de
        ? `Neu: <strong style="color:#fff;">${fmtMoney(newVal)}</strong> (<span style="color:${color}; font-weight:700;">${sign}${fmtMoney(diff)}</span> gegenüber ${fmtMoney(oldVal)})`
        : `New: <strong style="color:#fff;">${fmtMoney(newVal)}</strong> (<span style="color:${color}; font-weight:700;">${sign}${fmtMoney(diff)}</span> vs. ${fmtMoney(oldVal)})`;
    }
  }

  function setBalancePreset(amount) {
    const inp = document.getElementById('sgeInputNewBalance');
    if (!inp) return;
    inp.value = Math.round(amount);
    updateBalancePreview();
  }

  function addBalanceDelta(delta) {
    const inp = document.getElementById('sgeInputNewBalance');
    if (!inp) return;
    const cur = Math.round(Number(inp.value) || 0);
    inp.value = cur + Math.round(delta);
    updateBalancePreview();
  }

  function renderObtainedLoans(obtained) {
    const de = isDe();
    const container = document.getElementById('sgeObtainedLoansContainer');
    const badge = document.getElementById('sgeObtainedCountBadge');
    const btnClearAll = document.getElementById('sgeBtnClearAllLoans');

    if (badge) {
      badge.textContent = `${obtained.length} ${de ? 'aktiv' : 'active'}`;
    }
    if (btnClearAll) {
      btnClearAll.style.display = obtained.length > 0 ? 'inline-flex' : 'none';
    }
    if (!container) return;

    if (obtained.length === 0) {
      container.innerHTML = `
        <div style="background: rgba(15, 23, 42, 0.65); border: 1px dashed rgba(255,255,255,0.15); border-radius: 10px; padding: 20px; text-align: center; color: var(--text-muted);">
          <div style="font-size: 1.4rem; margin-bottom: 6px;">🎉</div>
          <div style="font-weight: 700; color: #fff; margin-bottom: 4px;">${de ? 'Keine aktiven Kredite in diesem Savegame vorhanden ($0 Schulden)' : 'No active loans in this savegame ($0 debt)'}</div>
          <div style="font-size: 0.82rem;">
            ${de
              ? 'Du kannst unten entweder <strong>direkt einen neuen aktiven Kredit ins Savegame einfügen</strong> oder rechts die <strong>Bank-Angebote anpassen</strong>, um den Kredit im Spiel mit 1 Klick aufzunehmen.'
              : 'You can either <strong>inject a new active loan directly into the savegame</strong> below, or customize the <strong>Bank Loan Offers</strong> on the right to take a loan in-game with 1 click.'}
          </div>
        </div>
      `;
      return;
    }

    container.innerHTML = obtained.map((ln, idx) => {
      return `
        <div class="sge-loan-card" data-obt-index="${ln.index}" style="background: rgba(15, 23, 42, 0.85); border: 1px solid rgba(251, 191, 36, 0.35); border-radius: 10px; padding: 14px 16px; margin-bottom: 12px;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; flex-wrap: wrap; gap: 8px;">
            <div style="display: flex; align-items: center; gap: 8px;">
              <span class="badge" style="background: rgba(251, 191, 36, 0.2); color: #fbbf24; border: 1px solid rgba(251, 191, 36, 0.4); font-weight: 700;">
                ${de ? 'Aktiver Kredit' : 'Active Loan'} #${idx + 1} (${ln.type} • ID ${ln.id})
              </span>
              <span style="font-size: 0.78rem; color: var(--text-muted);">
                ${de ? 'Bisher getilgt:' : 'Paid so far:'} <strong>${ln.timesPaid} / ${ln.durationMonths} ${de ? 'Monate' : 'months'}</strong> (${de ? 'Restschuld:' : 'Remaining:'} ${fmtMoney(ln.remainingPrincipal)})
              </span>
            </div>
            <div style="display: flex; gap: 6px; flex-wrap: wrap;">
              <button type="button" class="btn btn-sm btn-glass" style="font-size: 0.74rem; padding: 3px 8px;" onclick="window.savegameEditor.applyObtainedPreset(${ln.index}, 100000000, 120, 3.5)">
                ⚡ $100M / 10${de ? 'J' : 'Y'} / 3.5%
              </button>
              <button type="button" class="btn btn-sm btn-glass" style="font-size: 0.74rem; padding: 3px 8px;" onclick="window.savegameEditor.applyObtainedPreset(${ln.index}, 100000000, 240, 1.0)">
                💎 $100M / 20${de ? 'J' : 'Y'} / 1.0%
              </button>
              <button type="button" class="btn btn-sm" style="font-size: 0.74rem; padding: 3px 8px; background: rgba(244, 63, 94, 0.2); color: var(--status-rose); border: 1px solid rgba(244, 63, 94, 0.4);" onclick="window.savegameEditor.removeSingleLoan(${ln.index})">
                🗑️ ${de ? 'Tilgen / Löschen' : 'Repay / Delete'}
              </button>
            </div>
          </div>

          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 12px; align-items: end;">
            <div>
              <label style="display: block; font-size: 0.75rem; color: var(--text-muted); margin-bottom: 4px;">${de ? 'Kreditsumme ($)' : 'Loan Amount ($)'}</label>
              <input type="number" id="sgeObtAmount_${ln.index}" value="${ln.amount}" step="1000000" min="100000"
                oninput="window.savegameEditor.recalcObtainedCard(${ln.index})"
                style="width: 100%; background: rgba(7, 10, 18, 0.9); border: 1px solid var(--border-glass); border-radius: 6px; padding: 8px 10px; color: #fff; font-family: var(--font-mono); font-weight: 700;">
            </div>
            <div>
              <label style="display: block; font-size: 0.75rem; color: var(--text-muted); margin-bottom: 4px;">${de ? 'Laufzeit in Monaten (12M = 1J)' : 'Duration in Months (12M = 1Y)'}</label>
              <input type="number" id="sgeObtDuration_${ln.index}" value="${ln.durationMonths}" step="12" min="12" max="1200"
                oninput="window.savegameEditor.recalcObtainedCard(${ln.index})"
                style="width: 100%; background: rgba(7, 10, 18, 0.9); border: 1px solid var(--border-glass); border-radius: 6px; padding: 8px 10px; color: #fff; font-family: var(--font-mono); font-weight: 700;">
            </div>
            <div>
              <label style="display: block; font-size: 0.75rem; color: var(--text-muted); margin-bottom: 4px;">${de ? 'Zinssatz (% p.a.)' : 'Interest Rate (% p.a.)'}</label>
              <input type="number" id="sgeObtInterest_${ln.index}" value="${ln.interestPct}" step="0.5" min="0" max="25"
                oninput="window.savegameEditor.recalcObtainedCard(${ln.index})"
                style="width: 100%; background: rgba(7, 10, 18, 0.9); border: 1px solid var(--border-glass); border-radius: 6px; padding: 8px 10px; color: #fbbf24; font-family: var(--font-mono); font-weight: 700;">
            </div>
            <div>
              <label style="display: flex; align-items: center; gap: 6px; font-size: 0.78rem; color: #cbd5e1; cursor: pointer; padding-bottom: 8px;">
                <input type="checkbox" id="sgeObtResetPaid_${ln.index}" ${ln.timesPaid === 0 ? 'checked' : ''} onchange="window.savegameEditor.recalcObtainedCard(${ln.index})">
                <span>${de ? 'Tilgungszähler auf 0 Mon. setzen' : 'Reset paid months counter to 0'}</span>
              </label>
            </div>
          </div>

          <div id="sgeObtCalcPreview_${ln.index}" style="margin-top: 10px; padding-top: 8px; border-top: 1px solid rgba(255,255,255,0.06); font-size: 0.8rem; font-family: var(--font-mono); color: #cbd5e1; display: flex; justify-content: space-between; flex-wrap: wrap; gap: 8px;">
          </div>
        </div>
      `;
    }).join('');

    obtained.forEach(ln => recalcObtainedCard(ln.index));
  }

  function recalcObtainedCard(idx) {
    const de = isDe();
    const amt = Math.max(0, Number(document.getElementById(`sgeObtAmount_${idx}`)?.value) || 0);
    const durM = Math.max(1, Number(document.getElementById(`sgeObtDuration_${idx}`)?.value) || 12);
    const pct = Math.max(0, Number(document.getElementById(`sgeObtInterest_${idx}`)?.value) || 0);
    const resetPaid = document.getElementById(`sgeObtResetPaid_${idx}`)?.checked;

    const origLoan = (currentInspection?.obtainedLoans || []).find(x => x.index === idx);
    const paidM = resetPaid ? 0 : (origLoan ? origLoan.timesPaid : 0);
    const remM = Math.max(0, durM - paidM);
    const remPrincipal = Math.round(amt * remM / durM);

    const durYears = (durM / 12).toFixed(1);
    const annPrincipal = Math.round(amt / (durM / 12));
    const annInterest = Math.round(remPrincipal * (pct / 100));
    const annTotal = annPrincipal + annInterest;

    const el = document.getElementById(`sgeObtCalcPreview_${idx}`);
    if (el) {
      el.innerHTML = de
        ? `
          <span>📅 Laufzeit: <strong style="color:#fff;">${durM} Mon. (${durYears} Jahre)</strong></span>
          <span>📉 Tilgung/Jahr: <strong style="color:#38bdf8;">${fmtMoney(annPrincipal)}</strong></span>
          <span>💳 Zinsen/Jahr: <strong style="color:#fbbf24;">${fmtMoney(annInterest)}</strong></span>
          <span>∑ Gesamtbelastung: <strong style="color:var(--status-rose);">${fmtMoney(annTotal)}/Jahr</strong> (${fmtMoney(Math.round(annTotal / 12))}/Monat)</span>
        `
        : `
          <span>📅 Duration: <strong style="color:#fff;">${durM} mo (${durYears} yrs)</strong></span>
          <span>📉 Principal/yr: <strong style="color:#38bdf8;">${fmtMoney(annPrincipal)}</strong></span>
          <span>💳 Interest/yr: <strong style="color:#fbbf24;">${fmtMoney(annInterest)}</strong></span>
          <span>∑ Total Burden: <strong style="color:var(--status-rose);">${fmtMoney(annTotal)}/yr</strong> (${fmtMoney(Math.round(annTotal / 12))}/mo)</span>
        `;
    }
  }

  function applyObtainedPreset(idx, amount, durationMonths, interestPct) {
    const elAmt = document.getElementById(`sgeObtAmount_${idx}`);
    const elDur = document.getElementById(`sgeObtDuration_${idx}`);
    const elPct = document.getElementById(`sgeObtInterest_${idx}`);
    const elRes = document.getElementById(`sgeObtResetPaid_${idx}`);
    if (elAmt) elAmt.value = amount;
    if (elDur) elDur.value = durationMonths;
    if (elPct) elPct.value = interestPct;
    if (elRes) elRes.checked = true;
    recalcObtainedCard(idx);
  }

  function renderAvailableLoans(available) {
    const de = isDe();
    const container = document.getElementById('sgeAvailableLoansContainer');
    if (!container) return;

    if (!available || available.length === 0) {
      container.innerHTML = `<div style="color: var(--text-dim); padding: 12px;">${de ? 'Keine Bank-Kreditangebote im Savegame gefunden.' : 'No bank loan offers found in savegame.'}</div>`;
      return;
    }

    container.innerHTML = available.map(av => {
      if (av.onCooldown) {
        return `
          <div style="background: rgba(15, 23, 42, 0.5); border: 1px solid rgba(255,255,255,0.08); border-radius: 8px; padding: 10px 14px; margin-bottom: 8px; display: flex; justify-content: space-between; align-items: center;">
            <div>
              <span class="badge" style="background: rgba(148, 163, 184, 0.15); color: #94a3b8;">Slot #${av.index + 1}: ${av.type}</span>
              <span style="font-size: 0.8rem; color: var(--text-dim); margin-left: 8px;">${de ? 'Bereits aufgenommen (Bank-Angebot auf Cooldown)' : 'Already taken (bank offer on cooldown)'}</span>
            </div>
            <span style="font-size: 0.75rem; color: var(--text-muted);">${de ? 'In Aktive Kredite editierbar' : 'Editable in Active Loans'}</span>
          </div>
        `;
      }

      return `
        <div class="sge-avail-card" data-avail-index="${av.index}" style="background: rgba(15, 23, 42, 0.75); border: 1px solid rgba(56, 189, 248, 0.25); border-radius: 8px; padding: 12px 14px; margin-bottom: 10px;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
            <span class="badge" style="background: rgba(56, 189, 248, 0.15); color: #38bdf8; font-weight: 700;">
              ${de ? 'Bank-Angebot' : 'Bank Offer'} #${av.index + 1}: ${av.type}
            </span>
            <span style="font-size: 0.76rem; color: var(--text-muted); font-family: var(--font-mono);">
              ${de ? 'Rate bei Aufnahme:' : 'Cost if taken:'} ${fmtMoney(av.annualTotal)}/${de ? 'Jahr' : 'yr'}
            </span>
          </div>
          <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px;">
            <div>
              <label style="display: block; font-size: 0.72rem; color: var(--text-muted); margin-bottom: 3px;">${de ? 'Angebotssumme ($)' : 'Offer Amount ($)'}</label>
              <input type="number" id="sgeAvailAmount_${av.index}" value="${av.amount}" step="1000000" min="100000"
                style="width: 100%; background: rgba(7, 10, 18, 0.9); border: 1px solid var(--border-glass); border-radius: 6px; padding: 6px 8px; color: #fff; font-family: var(--font-mono); font-size: 0.85rem;">
            </div>
            <div>
              <label style="display: block; font-size: 0.72rem; color: var(--text-muted); margin-bottom: 3px;">${de ? 'Laufzeit (Monate)' : 'Duration (Months)'}</label>
              <input type="number" id="sgeAvailDuration_${av.index}" value="${av.durationMonths}" step="12" min="12" max="1200"
                style="width: 100%; background: rgba(7, 10, 18, 0.9); border: 1px solid var(--border-glass); border-radius: 6px; padding: 6px 8px; color: #fff; font-family: var(--font-mono); font-size: 0.85rem;">
            </div>
            <div>
              <label style="display: block; font-size: 0.72rem; color: var(--text-muted); margin-bottom: 3px;">${de ? 'Zinssatz (% p.a.)' : 'Interest (% p.a.)'}</label>
              <input type="number" id="sgeAvailInterest_${av.index}" value="${av.interestPct}" step="0.5" min="0" max="25"
                style="width: 100%; background: rgba(7, 10, 18, 0.9); border: 1px solid var(--border-glass); border-radius: 6px; padding: 6px 8px; color: #38bdf8; font-family: var(--font-mono); font-size: 0.85rem;">
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  function applyTopBankOffersPreset() {
    if (!currentInspection || !currentInspection.availableLoans) return;
    const presets = [
      { amount: 25000000, duration: 120, pct: 1.5 },
      { amount: 50000000, duration: 180, pct: 1.5 },
      { amount: 100000000, duration: 240, pct: 1.0 },
      { amount: 250000000, duration: 360, pct: 1.0 }
    ];
    currentInspection.availableLoans.forEach((av, i) => {
      if (av.onCooldown) return;
      const p = presets[Math.min(i, presets.length - 1)];
      const elAmt = document.getElementById(`sgeAvailAmount_${av.index}`);
      const elDur = document.getElementById(`sgeAvailDuration_${av.index}`);
      const elPct = document.getElementById(`sgeAvailInterest_${av.index}`);
      if (elAmt) elAmt.value = p.amount;
      if (elDur) elDur.value = p.duration;
      if (elPct) elPct.value = p.pct;
    });
    showToastMsg(isDe()
      ? '✨ Bank-Angebote im Formular auf Top-Konditionen gesetzt! Klicke unten auf "Savegame schreiben", um sie zu speichern.'
      : '✨ Bank offers set to top conditions in the form! Click "Write Savegame" below to apply.', 'info');
  }

  function getTargetFileOption() {
    const mode = document.querySelector('input[name="sgeSaveMode"]:checked')?.value || 'overwrite';
    if (mode === 'newfile') {
      const inp = document.getElementById('sgeInputTargetFilename');
      const val = (inp?.value || inp?.placeholder || '').trim();
      return val;
    }
    return '';
  }

  async function saveAllChanges() {
    if (!currentInspection || isBusy) return;

    const file = currentInspection.filename;
    const newBalance = Math.round(Number(document.getElementById('sgeInputNewBalance')?.value) || 0);

    const obtainedUpdates = [];
    (currentInspection.obtainedLoans || []).forEach(ln => {
      const amt = Number(document.getElementById(`sgeObtAmount_${ln.index}`)?.value);
      const dur = Number(document.getElementById(`sgeObtDuration_${ln.index}`)?.value);
      const pct = Number(document.getElementById(`sgeObtInterest_${ln.index}`)?.value);
      const resetPaid = !!document.getElementById(`sgeObtResetPaid_${ln.index}`)?.checked;
      if (!isNaN(amt) && !isNaN(dur) && !isNaN(pct)) {
        obtainedUpdates.push({
          index: ln.index,
          amount: Math.round(amt),
          durationMonths: Math.max(1, Math.round(dur)),
          interestPct: Math.max(0, pct),
          resetTimesPaid: resetPaid
        });
      }
    });

    const availableUpdates = [];
    (currentInspection.availableLoans || []).forEach(av => {
      if (av.onCooldown) return;
      const amt = Number(document.getElementById(`sgeAvailAmount_${av.index}`)?.value);
      const dur = Number(document.getElementById(`sgeAvailDuration_${av.index}`)?.value);
      const pct = Number(document.getElementById(`sgeAvailInterest_${av.index}`)?.value);
      if (!isNaN(amt) && !isNaN(dur) && !isNaN(pct)) {
        availableUpdates.push({
          index: av.index,
          amount: Math.round(amt),
          durationMonths: Math.max(1, Math.round(dur)),
          interestPct: Math.max(0, pct)
        });
      }
    });

    const targetFile = getTargetFileOption();

    await executePatch({
      file,
      targetFile,
      createBackup: createBackupEnabled,
      newBalance,
      obtainedLoans: obtainedUpdates,
      availableLoans: availableUpdates
    });
  }

  async function addNewActiveLoan() {
    if (!currentInspection || isBusy) return;

    const amount = Math.round(Number(document.getElementById('sgeNewLoanAmount')?.value) || 100000000);
    const durationMonths = Math.max(1, Math.round(Number(document.getElementById('sgeNewLoanDuration')?.value) || 120));
    const interestPct = Math.max(0, Number(document.getElementById('sgeNewLoanInterest')?.value) || 3.5);
    const creditToBalance = !!document.getElementById('sgeNewLoanCreditBalance')?.checked;
    const targetFile = getTargetFileOption();

    await executePatch({
      file: currentInspection.filename,
      targetFile,
      createBackup: createBackupEnabled,
      addObtainedLoan: {
        type: 'ExtraLarge',
        amount,
        durationMonths,
        interestPct,
        creditToBalance
      }
    });
  }

  async function clearAllActiveLoans() {
    if (!currentInspection || isBusy) return;
    const targetFile = getTargetFileOption();
    await executePatch({
      file: currentInspection.filename,
      targetFile,
      createBackup: createBackupEnabled,
      clearObtainedLoans: true
    });
  }

  async function removeSingleLoan(idx) {
    if (!currentInspection || isBusy) return;
    const targetFile = getTargetFileOption();
    await executePatch({
      file: currentInspection.filename,
      targetFile,
      createBackup: createBackupEnabled,
      removeObtainedLoanIndex: idx
    });
  }

  async function executePatch(payload) {
    isBusy = true;
    const de = isDe();
    const btnSave = document.getElementById('sgeBtnSaveMain');
    if (btnSave) btnSave.disabled = true;

    setStatusBanner(de
      ? `⏳ Schreibe Änderungen und komprimiere Savegame <strong>${payload.targetFile || payload.file}</strong>...`
      : `⏳ Writing changes and compressing savegame <strong>${payload.targetFile || payload.file}</strong>...`, 'warn');

    try {
      const res = await fetch('/api/savegames/patch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || (de ? 'Fehler beim Patchen des Savegames.' : 'Error patching savegame.'));
      }

      currentInspection = data;
      renderInspectionData(data);

      const changesHtml = (data.changes || []).map(c => `<li>${c}</li>`).join('');
      const bakInfo = data.backupFile
        ? `<div style="margin-top:4px; font-size:0.8rem; color:#cbd5e1;">🛡️ ${de ? 'Sicherheits-Backup erstellt:' : 'Safety backup created:'} <code>${data.backupFile}</code></div>`
        : `<div style="margin-top:4px; font-size:0.8rem; color:var(--text-muted);">ℹ️ ${de ? 'Direkt gespeichert (Auto-Backup war deaktiviert oder als neue Datei gespeichert)' : 'Saved directly (Auto-Backup was disabled or saved as new file)'}</div>`;

      setStatusBanner(
        `<div>
          <strong>✅ ${de ? `Savegame "${data.filename}" erfolgreich gespeichert (${data.patchElapsedMs} ms)!` : `Savegame "${data.filename}" saved successfully (${data.patchElapsedMs} ms)!`}</strong>
          ${changesHtml ? `<ul style="margin:6px 0 0 18px; padding:0; font-size:0.84rem;">${changesHtml}</ul>` : ''}
          ${bakInfo}
          <div style="margin-top:6px; font-size:0.8rem; color:#fde68a;">👉 ${de ? `Lade <strong>${data.filename}</strong> jetzt in Transport Fever 3 über <em>Spiel laden</em>!` : `Load <strong>${data.filename}</strong> now in Transport Fever 3 via <em>Load Game</em>!`}</div>
        </div>`,
        'success'
      );
      showToastMsg(de ? `💾 Savegame "${data.filename}" erfolgreich gepatcht!` : `💾 Savegame "${data.filename}" patched successfully!`, 'success');

      await loadSavegamesList(data.filename);
    } catch (err) {
      setStatusBanner(`❌ ${de ? 'Fehler beim Speichern:' : 'Save error:'} ${err.message}`, 'error');
      showToastMsg(`${de ? 'Fehler:' : 'Error:'} ${err.message}`, 'error');
    } finally {
      isBusy = false;
      if (btnSave) btnSave.disabled = false;
    }
  }

  window.savegameEditor = {
    init: () => loadSavegamesList(),
    refreshList: () => loadSavegamesList(currentInspection?.filename),
    inspectSelected: () => inspectSelectedSavegame(),
    onLanguageChange: () => {
      syncBackupCheckboxUI();
      renderSavegameDropdown(currentInspection?.filename);
      if (currentInspection) renderInspectionData(currentInspection);
    },
    toggleFilterAutosaves,
    toggleBackupSetting,
    toggleFolderPanel,
    selectDiscoveredFolder,
    applyCustomFolder,
    resetCustomFolder,
    scanEntirePc,
    cleanupBackups,
    setBalancePreset,
    addBalanceDelta,
    updateBalancePreview,
    recalcObtainedCard,
    applyObtainedPreset,
    applyTopBankOffersPreset,
    saveAllChanges,
    addNewActiveLoan,
    clearAllActiveLoans,
    removeSingleLoan
  };
})();
