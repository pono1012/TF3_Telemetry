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

  function fmtMoney(val) {
    if (val === null || val === undefined || isNaN(val)) return '$0';
    const num = Math.round(Number(val));
    const sign = num < 0 ? '-' : '';
    return sign + '$' + Math.abs(num).toLocaleString('de-DE');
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
        hint.innerHTML = '(mit Auto-Backup <code>_backup.sav</code>)';
      } else {
        hint.style.color = 'var(--status-amber)';
        hint.innerHTML = '(OHNE Backup — direkt überschreiben)';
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
          ? '🛡️ Auto-Backup aktiviert: Vor dem Überschreiben wird eine _backup.sav angelegt.'
          : '⚡ Auto-Backup deaktiviert: Spielstände werden direkt ohne _backup.sav überschrieben.',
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
        selDir.innerHTML = `<option value="${data.saveDir || ''}">${formatDisplayPath(data.saveDir) || 'Kein Ordner gefunden'}</option>`;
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
      sel.innerHTML = '<option value="">Lade Savegames...</option>';
      const res = await fetch('/api/savegames');
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Savegame-Liste konnte nicht geladen werden.');
      }
      applyListResponse(data, preferFilename);
    } catch (err) {
      setStatusBanner(`❌ Fehler beim Laden der Savegame-Liste: ${err.message}`, 'error');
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
      showToastMsg('Bitte gib einen gültigen Ordnerpfad ein.', 'error');
      return;
    }

    setStatusBanner(`⏳ Wechsle Savegame-Ordner auf <code>${customSaveDir}</code>...`, 'info');
    try {
      const res = await fetch('/api/savegames/patch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ file: '__CONFIG__', action: 'config', customSaveDir })
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Ordner konnte nicht gesetzt werden.');
      }
      applyListResponse(data);
      showToastMsg(`📂 Savegame-Ordner gewechselt (${data.count || 0} Spielstände gefunden)!`, 'success');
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
        showToastMsg('🔄 Automatische Savegame-Ordner-Erkennung wiederhergestellt!', 'info');
      }
    } catch (err) {
      showToastMsg(err.message, 'error');
    }
  }

  async function scanEntirePc() {
    setStatusBanner('🔍 Durchsuche alle Laufwerke (Steam, AppData, Dokumente, Spiele-Ordner) nach Transport Fever 3 Savegames (.sav)...', 'info');
    try {
      const res = await fetch('/api/savegames/patch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ file: '__SCAN__', action: 'scan' })
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Scan fehlgeschlagen.');
      }
      applyListResponse(data);
      const dirCount = (data.discoveredDirs || []).filter(d => d.saveCount > 0).length;
      setStatusBanner(`✅ PC-Scan abgeschlossen: <strong>${dirCount} Savegame-Ordner</strong> mit insgesamt <strong>${data.count || 0} Spielständen</strong> im aktuellen Ordner gefunden!`, 'success');
      showToastMsg(`🔍 PC-Scan fertig: ${dirCount} Ordner gefunden!`, 'success');
    } catch (err) {
      setStatusBanner(`❌ Fehler beim PC-Scan: ${err.message}`, 'error');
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
        throw new Error(data.error || 'Fehler beim Löschen der Backups.');
      }
      const removed = data.removedBackups || [];
      applyListResponse(data, currentInspection?.filename);
      showToastMsg(
        removed.length > 0
          ? `🧹 ${removed.length} Backup-Datei(en) gelöscht (${removed.join(', ')})`
          : 'Keine _backup.sav Dateien zum Löschen vorhanden.',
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
      sel.innerHTML = '<option value="">Keine Savegames in diesem Ordner gefunden (Klicke oben auf "Ordner ändern / PC scannen")</option>';
      return;
    }

    sel.innerHTML = filtered.map(f => {
      const tag = f.isBackup ? ' [BACKUP]' : (f.isAutosave ? ' [AUTO]' : '');
      return `<option value="${f.filename}">${f.filename}${tag} — Kontostand: ${fmtMoney(f.balance)} | EW: ${(f.population || 0).toLocaleString('de-DE')} | ${f.mtimeFormatted} (${f.sizeMB} MB)</option>`;
    }).join('');

    if (currentVal && filtered.some(f => f.filename === currentVal)) {
      sel.value = currentVal;
    } else {
      const primary = filtered.find(f => !f.isBackup && !f.isAutosave) || filtered[0];
      if (primary) sel.value = primary.filename;
    }

    if (sel.value) {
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
    setStatusBanner(`⏳ Lese und dekomprimiere Savegame <strong>${targetFile}</strong> (Zstandard)...`, 'info');

    try {
      const res = await fetch(`/api/savegames/inspect?file=${encodeURIComponent(targetFile)}`);
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Savegame konnte nicht analysiert werden.');
      }

      currentInspection = data;
      renderInspectionData(data);
      setStatusBanner(
        `✅ <strong>${data.filename}</strong> geladen (${data.sizeMB} MB komprimiert → ${data.decompressedMB} MB im Speicher, analysiert in ${data.elapsedMs} ms). Alle Offsets für Bargeld & Kredite verifiziert!`,
        'success'
      );
    } catch (err) {
      setStatusBanner(`❌ Fehler beim Analysieren von ${targetFile}: ${err.message}`, 'error');
    } finally {
      isBusy = false;
    }
  }

  function renderInspectionData(data) {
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
      elAnn.textContent = `${fmtMoney(data.annualLoanTotal)} / Jahr`;
      const sub = document.getElementById('sgeKpiAnnualSub');
      if (sub) {
        sub.textContent = `Tilgung: ${fmtMoney(data.annualLoanPrincipal)}/J • Zinsen: ${fmtMoney(data.annualLoanInterest)}/J`;
      }
    }
    if (elCv) {
      elCv.textContent = fmtMoney(data.companyValue);
    }
    if (elFileMeta) {
      elFileMeta.textContent = `Einwohner: ${(data.population || 0).toLocaleString('de-DE')} • Geändert: ${data.mtimeFormatted}`;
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

    const newVal = Math.round(Number(inp.value) || 0);
    const oldVal = currentInspection.balance || 0;
    const diff = newVal - oldVal;
    if (diff === 0) {
      prev.innerHTML = `<span style="color: var(--text-muted);">Unverändert (${fmtMoney(newVal)})</span>`;
    } else {
      const color = diff > 0 ? 'var(--status-emerald)' : 'var(--status-rose)';
      const sign = diff > 0 ? '+' : '';
      prev.innerHTML = `Neu: <strong style="color:#fff;">${fmtMoney(newVal)}</strong> (<span style="color:${color}; font-weight:700;">${sign}${fmtMoney(diff)}</span> gegenüber ${fmtMoney(oldVal)})`;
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
    const container = document.getElementById('sgeObtainedLoansContainer');
    const badge = document.getElementById('sgeObtainedCountBadge');
    const btnClearAll = document.getElementById('sgeBtnClearAllLoans');

    if (badge) {
      badge.textContent = `${obtained.length} aktiv`;
    }
    if (btnClearAll) {
      btnClearAll.style.display = obtained.length > 0 ? 'inline-flex' : 'none';
    }
    if (!container) return;

    if (obtained.length === 0) {
      container.innerHTML = `
        <div style="background: rgba(15, 23, 42, 0.65); border: 1px dashed rgba(255,255,255,0.15); border-radius: 10px; padding: 20px; text-align: center; color: var(--text-muted);">
          <div style="font-size: 1.4rem; margin-bottom: 6px;">🎉</div>
          <div style="font-weight: 700; color: #fff; margin-bottom: 4px;">Keine aktiven Kredite in diesem Savegame vorhanden ($0 Schulden)</div>
          <div style="font-size: 0.82rem;">
            Du kannst unten entweder <strong>direkt einen neuen aktiven Kredit ins Savegame einfügen</strong> oder rechts die <strong>Bank-Angebote anpassen</strong>, um den Kredit im Spiel mit 1 Klick aufzunehmen.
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
                Aktiver Kredit #${idx + 1} (${ln.type} • ID ${ln.id})
              </span>
              <span style="font-size: 0.78rem; color: var(--text-muted);">
                Bisher getilgt: <strong>${ln.timesPaid} / ${ln.durationMonths} Monate</strong> (Restschuld: ${fmtMoney(ln.remainingPrincipal)})
              </span>
            </div>
            <div style="display: flex; gap: 6px; flex-wrap: wrap;">
              <button type="button" class="btn btn-sm btn-glass" style="font-size: 0.74rem; padding: 3px 8px;" onclick="window.savegameEditor.applyObtainedPreset(${ln.index}, 100000000, 120, 3.5)">
                ⚡ $100M / 10J / 3.5%
              </button>
              <button type="button" class="btn btn-sm btn-glass" style="font-size: 0.74rem; padding: 3px 8px;" onclick="window.savegameEditor.applyObtainedPreset(${ln.index}, 100000000, 240, 1.0)">
                💎 $100M / 20J / 1.0%
              </button>
              <button type="button" class="btn btn-sm" style="font-size: 0.74rem; padding: 3px 8px; background: rgba(244, 63, 94, 0.2); color: var(--status-rose); border: 1px solid rgba(244, 63, 94, 0.4);" onclick="window.savegameEditor.removeSingleLoan(${ln.index})">
                🗑️ Tilgen / Löschen
              </button>
            </div>
          </div>

          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 12px; align-items: end;">
            <div>
              <label style="display: block; font-size: 0.75rem; color: var(--text-muted); margin-bottom: 4px;">Kreditsumme ($)</label>
              <input type="number" id="sgeObtAmount_${ln.index}" value="${ln.amount}" step="1000000" min="100000"
                oninput="window.savegameEditor.recalcObtainedCard(${ln.index})"
                style="width: 100%; background: rgba(7, 10, 18, 0.9); border: 1px solid var(--border-glass); border-radius: 6px; padding: 8px 10px; color: #fff; font-family: var(--font-mono); font-weight: 700;">
            </div>
            <div>
              <label style="display: block; font-size: 0.75rem; color: var(--text-muted); margin-bottom: 4px;">Laufzeit in Monaten (12M = 1J)</label>
              <input type="number" id="sgeObtDuration_${ln.index}" value="${ln.durationMonths}" step="12" min="12" max="1200"
                oninput="window.savegameEditor.recalcObtainedCard(${ln.index})"
                style="width: 100%; background: rgba(7, 10, 18, 0.9); border: 1px solid var(--border-glass); border-radius: 6px; padding: 8px 10px; color: #fff; font-family: var(--font-mono); font-weight: 700;">
            </div>
            <div>
              <label style="display: block; font-size: 0.75rem; color: var(--text-muted); margin-bottom: 4px;">Zinssatz (% p.a.)</label>
              <input type="number" id="sgeObtInterest_${ln.index}" value="${ln.interestPct}" step="0.5" min="0" max="25"
                oninput="window.savegameEditor.recalcObtainedCard(${ln.index})"
                style="width: 100%; background: rgba(7, 10, 18, 0.9); border: 1px solid var(--border-glass); border-radius: 6px; padding: 8px 10px; color: #fbbf24; font-family: var(--font-mono); font-weight: 700;">
            </div>
            <div>
              <label style="display: flex; align-items: center; gap: 6px; font-size: 0.78rem; color: #cbd5e1; cursor: pointer; padding-bottom: 8px;">
                <input type="checkbox" id="sgeObtResetPaid_${ln.index}" ${ln.timesPaid === 0 ? 'checked' : ''} onchange="window.savegameEditor.recalcObtainedCard(${ln.index})">
                <span>Tilgungszähler auf 0 Mon. setzen</span>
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
      el.innerHTML = `
        <span>📅 Laufzeit: <strong style="color:#fff;">${durM} Mon. (${durYears} Jahre)</strong></span>
        <span>📉 Tilgung/Jahr: <strong style="color:#38bdf8;">${fmtMoney(annPrincipal)}</strong></span>
        <span>💳 Zinsen/Jahr: <strong style="color:#fbbf24;">${fmtMoney(annInterest)}</strong></span>
        <span>∑ Gesamtbelastung: <strong style="color:var(--status-rose);">${fmtMoney(annTotal)}/Jahr</strong> (${fmtMoney(Math.round(annTotal / 12))}/Monat)</span>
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
    const container = document.getElementById('sgeAvailableLoansContainer');
    if (!container) return;

    if (!available || available.length === 0) {
      container.innerHTML = '<div style="color: var(--text-dim); padding: 12px;">Keine Bank-Kreditangebote im Savegame gefunden.</div>';
      return;
    }

    container.innerHTML = available.map(av => {
      if (av.onCooldown) {
        return `
          <div style="background: rgba(15, 23, 42, 0.5); border: 1px solid rgba(255,255,255,0.08); border-radius: 8px; padding: 10px 14px; margin-bottom: 8px; display: flex; justify-content: space-between; align-items: center;">
            <div>
              <span class="badge" style="background: rgba(148, 163, 184, 0.15); color: #94a3b8;">Slot #${av.index + 1}: ${av.type}</span>
              <span style="font-size: 0.8rem; color: var(--text-dim); margin-left: 8px;">Bereits aufgenommen (Bank-Angebot auf Cooldown)</span>
            </div>
            <span style="font-size: 0.75rem; color: var(--text-muted);">In Aktive Kredite editierbar</span>
          </div>
        `;
      }

      return `
        <div class="sge-avail-card" data-avail-index="${av.index}" style="background: rgba(15, 23, 42, 0.75); border: 1px solid rgba(56, 189, 248, 0.25); border-radius: 8px; padding: 12px 14px; margin-bottom: 10px;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
            <span class="badge" style="background: rgba(56, 189, 248, 0.15); color: #38bdf8; font-weight: 700;">
              Bank-Angebot #${av.index + 1}: ${av.type}
            </span>
            <span style="font-size: 0.76rem; color: var(--text-muted); font-family: var(--font-mono);">
              Rate bei Aufnahme: ${fmtMoney(av.annualTotal)}/Jahr
            </span>
          </div>
          <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px;">
            <div>
              <label style="display: block; font-size: 0.72rem; color: var(--text-muted); margin-bottom: 3px;">Angebotssumme ($)</label>
              <input type="number" id="sgeAvailAmount_${av.index}" value="${av.amount}" step="1000000" min="100000"
                style="width: 100%; background: rgba(7, 10, 18, 0.9); border: 1px solid var(--border-glass); border-radius: 6px; padding: 6px 8px; color: #fff; font-family: var(--font-mono); font-size: 0.85rem;">
            </div>
            <div>
              <label style="display: block; font-size: 0.72rem; color: var(--text-muted); margin-bottom: 3px;">Laufzeit (Monate)</label>
              <input type="number" id="sgeAvailDuration_${av.index}" value="${av.durationMonths}" step="12" min="12" max="1200"
                style="width: 100%; background: rgba(7, 10, 18, 0.9); border: 1px solid var(--border-glass); border-radius: 6px; padding: 6px 8px; color: #fff; font-family: var(--font-mono); font-size: 0.85rem;">
            </div>
            <div>
              <label style="display: block; font-size: 0.72rem; color: var(--text-muted); margin-bottom: 3px;">Zinssatz (% p.a.)</label>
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
    showToastMsg('✨ Bank-Angebote im Formular auf Top-Konditionen gesetzt! Klicke unten auf "Savegame schreiben", um sie zu speichern.', 'info');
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
    const btnSave = document.getElementById('sgeBtnSaveMain');
    if (btnSave) btnSave.disabled = true;

    setStatusBanner(`⏳ Schreibe Änderungen und komprimiere Savegame <strong>${payload.targetFile || payload.file}</strong>...`, 'warn');

    try {
      const res = await fetch('/api/savegames/patch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Fehler beim Patchen des Savegames.');
      }

      currentInspection = data;
      renderInspectionData(data);

      const changesHtml = (data.changes || []).map(c => `<li>${c}</li>`).join('');
      const bakInfo = data.backupFile
        ? `<div style="margin-top:4px; font-size:0.8rem; color:#cbd5e1;">🛡️ Sicherheits-Backup erstellt: <code>${data.backupFile}</code></div>`
        : `<div style="margin-top:4px; font-size:0.8rem; color:var(--text-muted);">ℹ️ Direkt gespeichert (Auto-Backup war deaktiviert oder als neue Datei gespeichert)</div>`;

      setStatusBanner(
        `<div>
          <strong>✅ Savegame "${data.filename}" erfolgreich gespeichert (${data.patchElapsedMs} ms)!</strong>
          ${changesHtml ? `<ul style="margin:6px 0 0 18px; padding:0; font-size:0.84rem;">${changesHtml}</ul>` : ''}
          ${bakInfo}
          <div style="margin-top:6px; font-size:0.8rem; color:#fde68a;">👉 Lade <strong>${data.filename}</strong> jetzt in Transport Fever 3 über <em>Spiel laden</em>!</div>
        </div>`,
        'success'
      );
      showToastMsg(`💾 Savegame "${data.filename}" erfolgreich gepatcht!`, 'success');

      await loadSavegamesList(data.filename);
    } catch (err) {
      setStatusBanner(`❌ Fehler beim Speichern: ${err.message}`, 'error');
      showToastMsg(`Fehler: ${err.message}`, 'error');
    } finally {
      isBusy = false;
      if (btnSave) btnSave.disabled = false;
    }
  }

  window.savegameEditor = {
    init: () => loadSavegamesList(),
    refreshList: () => loadSavegamesList(currentInspection?.filename),
    inspectSelected: () => inspectSelectedSavegame(),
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
