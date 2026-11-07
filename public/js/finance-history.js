/* ==========================================================================
   FINANCE HISTORY — In-game style yearly charts + Earnings Details journal
   Data source: data.finances.* (computeFinanceTable, full year history)
   ========================================================================== */
(function () {
  'use strict';

  const charts = {};
  let yearSpan = 0;              // 0 = all years
  let tableSpan = 4;             // columns shown in journal table
  const expanded = new Set();    // expanded journal sections
  let lastFin = null;
  let lastLang = localStorage.getItem('tf3_telemetry_lang') || 'en';

  const COLORS = {
    revenue: '#7fb2ec',
    expenses: '#ef7676',
    bank: '#7fb2ec',
    net: '#e6dc3c',
    debt: '#ef7676',
    debtCash: '#7fb2ec',
    grid: 'rgba(148, 163, 184, 0.10)',
    tick: '#8392a8'
  };
  const CARRIER_COLORS = {
    ROAD: '#7fb2ec', RAIL: '#a78bfa', TRAM: '#f0abfc', WATER: '#22d3ee', AIR: '#fbbf24',
    GENERAL: '#94a3b8', INVESTMENTS: '#34d399', INTEREST: '#ef7676'
  };
  const CARRIER_ORDER = ['ROAD', 'RAIL', 'TRAM', 'WATER', 'AIR'];
  const ALWAYS_SHOWN = ['ROAD', 'RAIL', 'WATER', 'AIR'];

  const T = {
    de: {
      ROAD: 'Straße', RAIL: 'Schiene', TRAM: 'Tram', WATER: 'Wasser', AIR: 'Luft',
      GENERAL: 'Allgemein', INVESTMENTS: 'Investitionen', INTEREST: 'Kreditzinsen',
      earnings: 'Ergebnis', loanTx: 'Kredit-Transaktionen', borrowing: 'Aufnahme', repayment: 'Tilgung',
      bank: 'Kontostand', debt: 'Schulden', summary: 'Zusammenfassung', details: 'Ergebnis-Details',
      revenue: 'Einnahmen', expenses: 'Ausgaben', net: 'Netto (Konto − Schulden)', debtCash: 'Schulden + Konto',
      noData: 'Noch keine Jahresdaten vom Spiel empfangen.',
      noDataHint: 'Mod neu installieren (install_mod.bat) und Spielstand neu laden. Diagnose:',
      years: 'Jahre', all: 'Alle'
    },
    en: {
      ROAD: 'Road', RAIL: 'Rail', TRAM: 'Tram', WATER: 'Water', AIR: 'Air',
      GENERAL: 'General', INVESTMENTS: 'Investments', INTEREST: 'Loan Interest',
      earnings: 'Earnings', loanTx: 'Loan Transactions', borrowing: 'Borrowing', repayment: 'Repayment',
      bank: 'Bank Account', debt: 'Debt', summary: 'Summary', details: 'Earnings Details',
      revenue: 'Revenue', expenses: 'Expenses', net: 'Net (Bank − Debt)', debtCash: 'Debt + Cash',
      noData: 'No yearly data received from the game yet.',
      noDataHint: 'Reinstall the mod (install_mod.bat) and reload the savegame. Diagnostics:',
      years: 'Years', all: 'All'
    }
  };
  const tr = (k) => (T[lastLang] || T.en)[k] || k;

  // ---------- Row naming (journal keys come as "TYPE|MAINTENANCE|CONSTRUCTION") ----------
  const ROW_LABELS = {
    de: {
      revenue: 'Einnahmen', running: 'Betriebskosten Fahrzeuge', maint: 'Wartung Fahrzeuge',
      upRoads: 'Unterhalt Straßen', upTracks: 'Unterhalt Gleise', upBuild: 'Unterhalt Gebäude',
      upWare: 'Unterhalt Warenhäuser', vehicles: 'Fahrzeuge', roads: 'Straßen', tracks: 'Gleise',
      ware: 'Warenhäuser', infra: 'Infrastruktur'
    },
    en: {
      revenue: 'Revenue', running: 'Running Costs Vehicles', maint: 'Maintenance Vehicles',
      upRoads: 'Upkeep Roads', upTracks: 'Upkeep Tracks', upBuild: 'Upkeep Buildings',
      upWare: 'Upkeep Warehouses', vehicles: 'Vehicles', roads: 'Roads', tracks: 'Tracks',
      ware: 'Warehouses', infra: 'Infrastructure'
    }
  };
  function rowLabel(raw) {
    const L = ROW_LABELS[lastLang] || ROW_LABELS.en;
    const s = String(raw || '').toUpperCase();
    if (s.includes('INCOME') || s === 'REVENUE') return L.revenue;
    if (s.includes('VEHICLE_MAINTENANCE') || s === 'MAINTENANCE VEHICLES') return L.maint;
    if (s.includes('ACQUISITION')) return L.vehicles;
    const isConstr = s.startsWith('CONSTRUCTION');
    if (s.includes('MAINTENANCE') && s.includes('|VEHICLE|')) return L.running;
    if (s.includes('STREET') || s.includes('ROAD')) return isConstr ? L.roads : L.upRoads;
    if (s.includes('TRACK')) return isConstr ? L.tracks : L.upTracks;
    if (s.includes('WAREHOUSE')) return isConstr ? L.ware : L.upWare;
    if (isConstr) return L.infra;
    if (s.includes('MAINTENANCE')) return L.upBuild;
    // Unknown enum names → prettify
    return String(raw).split('|').filter(p => p && p !== 'NIL').map(p =>
      p.replace(/_/g, ' ').toLowerCase().replace(/\b\w/g, c => c.toUpperCase())).join(' · ') || String(raw);
  }

  // ---------- Data model ----------
  const arr = (a) => Array.isArray(a) ? a.map(v => Number(v) || 0) : [];
  const objOf = (o) => (o && typeof o === 'object' && !Array.isArray(o)) ? o : {};

  function sumRows(rows, n) {
    const out = new Array(n).fill(0);
    Object.values(rows).forEach(vals => arr(vals).forEach((v, i) => { if (i < n) out[i] += v; }));
    return out;
  }

  function buildModel(fin) {
    const years = Array.isArray(fin.tableYears) ? fin.tableYears.map(String) : [];
    const n = years.length;
    if (!n) return null;

    const transport = objOf(fin.transport);
    const sections = [];
    const carrierKeys = Object.keys(transport);
    const ordered = [...new Set([...ALWAYS_SHOWN, ...CARRIER_ORDER.filter(c => carrierKeys.includes(c)), ...carrierKeys])];
    ordered.forEach(key => {
      const rows = objOf(transport[key]);
      sections.push({ key, label: tr(key) !== key ? tr(key) : key, rows, subtotal: sumRows(rows, n) });
    });
    const other = objOf(fin.other);
    sections.push({ key: 'GENERAL', label: tr('GENERAL'), rows: other, subtotal: sumRows(other, n) });
    const inv = objOf(fin.investment);
    sections.push({ key: 'INVESTMENTS', label: tr('INVESTMENTS'), rows: inv, subtotal: sumRows(inv, n) });

    const interest = arr(fin.interestByYear).map(v => -Math.abs(v));
    const borrowing = arr(fin.loanBorrowingByYear);
    const repayment = arr(fin.loanRepaymentByYear);
    const loanTx = years.map((_, i) => (borrowing[i] || 0) + (repayment[i] || 0));
    const balance = arr(fin.balanceByYear);
    const debt = arr(fin.loanByYear).map(v => -Math.abs(v));

    let total = arr(fin.totalsByYear);
    if (!total.some(v => v !== 0)) {
      total = years.map((_, i) => sections.reduce((s, sec) => s + (sec.subtotal[i] || 0), 0) + (interest[i] || 0));
    }

    // Revenue / expenses by sign over every journal cell (incl. investments & interest, like the in-game chart)
    const revenue = new Array(n).fill(0);
    const expenses = new Array(n).fill(0);
    sections.forEach(sec => Object.values(sec.rows).forEach(vals => arr(vals).forEach((v, i) => {
      if (i >= n) return;
      if (v > 0) revenue[i] += v; else expenses[i] += -v;
    })));
    interest.forEach((v, i) => { expenses[i] += Math.abs(v); });

    return { years, n, sections, interest, borrowing, repayment, loanTx, balance, debt, total, revenue, expenses };
  }

  // ---------- Formatting ----------
  function money(v, compact) {
    const n = Number(v) || 0;
    if (compact) {
      const a = Math.abs(n);
      const s = a >= 1e9 ? (a / 1e9).toFixed(1) + 'B' : a >= 1e6 ? (a / 1e6).toFixed(a >= 1e8 ? 0 : 1) + 'M' : a >= 1e3 ? Math.round(a / 1e3) + 'k' : String(Math.round(a));
      return (n < 0 ? '-$' : '$') + s;
    }
    return (n < 0 ? '-$' : '$') + Math.abs(Math.round(n)).toLocaleString('de-DE');
  }
  function cell(v) {
    const n = Number(v) || 0;
    const cls = n < 0 ? 'neg' : (n > 0 ? 'pos' : 'zero');
    return `<td class="fh-num ${cls}">${money(n)}</td>`;
  }
  const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // ---------- Journal table ----------
  function renderTable(fin, lang) {
    lastFin = fin; lastLang = lang || 'de';
    const tbody = document.getElementById('financeJournalTableBody');
    const head = document.getElementById('financeJournalHeaderRow');
    if (!tbody || !head) return;

    const m = buildModel(fin || {});
    if (!m) {
      head.innerHTML = `<th style="text-align:left;">${tr('details')}</th>`;
      const diag = fin && fin.finDiag ? esc(JSON.stringify(fin.finDiag)) : 'n/a';
      tbody.innerHTML = `<tr><td style="padding:28px;text-align:center;color:var(--text-dim);">
        ${tr('noData')}<br><span style="font-size:0.75rem;">${tr('noDataHint')}</span>
        <pre class="fh-diag">${diag}</pre></td></tr>`;
      return;
    }

    const start = Math.max(0, m.n - tableSpan);
    const idx = [];
    for (let i = start; i < m.n; i++) idx.push(i);
    const cols = (vals) => idx.map(i => cell(vals[i] || 0)).join('');

    head.innerHTML = `<th style="min-width:260px;text-align:left;">${tr('details')}</th>` +
      idx.map(i => `<th class="fh-num">${esc(m.years[i])}</th>`).join('');

    let html = '';
    m.sections.forEach(sec => {
      const rowKeys = Object.keys(sec.rows);
      const open = expanded.has(sec.key);
      const can = rowKeys.length > 0;
      html += `<tr class="fh-sec ${open ? 'open' : ''} ${can ? 'clickable' : ''}" data-sec="${esc(sec.key)}">
        <td><span class="fh-caret">${can ? '›' : ''}</span>${esc(sec.label)}</td>${cols(sec.subtotal)}</tr>`;
      if (open) {
        rowKeys.map(k => ({ k, label: rowLabel(k) }))
          .sort((a, b) => a.label.localeCompare(b.label))
          .forEach(r => {
            html += `<tr class="fh-child"><td title="${esc(r.k)}">${esc(r.label)}</td>${cols(arr(sec.rows[r.k]))}</tr>`;
          });
      }
    });
    html += `<tr class="fh-sec"><td><span class="fh-caret"></span>${tr('INTEREST')}</td>${cols(m.interest)}</tr>`;

    // Summary block
    html += `<tr class="fh-divider"><td colspan="${idx.length + 1}">${tr('summary')}</td></tr>`;
    html += `<tr class="fh-sum"><td>${tr('earnings')}</td>${cols(m.total)}</tr>`;
    const ltOpen = expanded.has('__LOANTX');
    html += `<tr class="fh-sum clickable ${ltOpen ? 'open' : ''}" data-sec="__LOANTX"><td><span class="fh-caret">›</span>${tr('loanTx')}</td>${cols(m.loanTx)}</tr>`;
    if (ltOpen) {
      html += `<tr class="fh-child"><td>${tr('borrowing')}</td>${cols(m.borrowing)}</tr>`;
      html += `<tr class="fh-child"><td>${tr('repayment')}</td>${cols(m.repayment)}</tr>`;
    }
    html += `<tr class="fh-sum"><td>${tr('bank')}</td>${cols(m.balance)}</tr>`;
    html += `<tr class="fh-sum"><td>${tr('debt')}</td>${cols(m.debt)}</tr>`;
    tbody.innerHTML = html;

    tbody.querySelectorAll('tr.clickable').forEach(tr_ => {
      tr_.addEventListener('click', () => {
        const k = tr_.getAttribute('data-sec');
        if (expanded.has(k)) expanded.delete(k); else expanded.add(k);
        renderTable(lastFin, lastLang);
      });
    });
  }

  // ---------- Charts ----------
  function baseOptions(stacked) {
    return {
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: 450 },
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: { position: 'bottom', labels: { color: '#cbd5e1', boxWidth: 18, boxHeight: 3, font: { size: 11 } } },
        tooltip: {
          backgroundColor: 'rgba(15,23,42,0.95)', borderColor: 'rgba(148,163,184,0.25)', borderWidth: 1,
          callbacks: { label: (c) => ` ${c.dataset.label}: ${money(c.parsed.y)}` }
        }
      },
      scales: {
        x: { stacked: !!stacked, grid: { color: COLORS.grid }, ticks: { color: COLORS.tick, maxRotation: 0, autoSkipPadding: 14 } },
        y: { stacked: !!stacked, grid: { color: COLORS.grid }, ticks: { color: COLORS.tick, callback: (v) => money(v, true) } }
      }
    };
  }

  function upsert(id, type, labels, datasets, stacked) {
    const canvas = document.getElementById(id);
    if (!canvas || !window.Chart) return;
    const existing = charts[id];
    if (existing) {
      existing.data.labels = labels;
      existing.data.datasets.forEach((ds, i) => { if (datasets[i]) ds.data = datasets[i].data; });
      if (existing.data.datasets.length !== datasets.length) existing.data.datasets = datasets;
      existing.update('none');
      return;
    }
    charts[id] = new Chart(canvas.getContext('2d'), { type, data: { labels, datasets }, options: baseOptions(stacked) });
  }

  function areaGradient(id, color) {
    const canvas = document.getElementById(id);
    if (!canvas) return color;
    const g = canvas.getContext('2d').createLinearGradient(0, 0, 0, canvas.clientHeight || 240);
    g.addColorStop(0, color + '55');
    g.addColorStop(1, color + '00');
    return g;
  }

  function renderCharts(fin, lang) {
    lastFin = fin; lastLang = lang || 'de';
    const wrap = document.getElementById('financeHistoryGrid');
    if (!wrap) return;
    const m = buildModel(fin || {});
    const empty = document.getElementById('financeHistoryEmpty');
    if (!m) {
      wrap.style.display = 'none';
      if (empty) empty.style.display = 'block';
      return;
    }
    wrap.style.display = '';
    if (empty) empty.style.display = 'none';

    // Time scale slider
    const slider = document.getElementById('financeHistorySpan');
    const spanLbl = document.getElementById('financeHistorySpanLabel');
    if (slider) {
      slider.max = String(m.n);
      slider.min = String(Math.min(3, m.n));
      if (!yearSpan || yearSpan > m.n) slider.value = String(m.n);
    }
    const span = (!yearSpan || yearSpan > m.n) ? m.n : yearSpan;
    if (spanLbl) spanLbl.textContent = `${span} ${tr('years')}`;
    const s = m.n - span;
    const cut = (a) => a.slice(s);
    const labels = cut(m.years);

    upsert('chartFinRevExp', 'bar', labels, [
      { label: tr('revenue'), data: cut(m.revenue), backgroundColor: COLORS.revenue, borderRadius: 2, barPercentage: 0.9, categoryPercentage: 0.75 },
      { label: tr('expenses'), data: cut(m.expenses), backgroundColor: COLORS.expenses, borderRadius: 2, barPercentage: 0.9, categoryPercentage: 0.75 }
    ]);

    const net = m.balance.map((b, i) => b + (m.debt[i] || 0));
    upsert('chartFinBalance', 'line', labels, [
      { label: tr('bank'), data: cut(m.balance), borderColor: COLORS.bank, backgroundColor: areaGradient('chartFinBalance', COLORS.bank), fill: 'origin', tension: 0.35, pointRadius: 0, borderWidth: 2 },
      { label: tr('net'), data: cut(net), borderColor: COLORS.net, backgroundColor: 'transparent', fill: false, tension: 0.35, pointRadius: 0, borderWidth: 2 }
    ]);

    const debtCash = m.debt.map((d, i) => d + (m.balance[i] || 0));
    upsert('chartFinDebt', 'bar', labels, [
      { label: tr('debt'), data: cut(m.debt), backgroundColor: COLORS.debt, borderRadius: 2, barPercentage: 0.9, categoryPercentage: 0.75 },
      { label: tr('debtCash'), data: cut(debtCash), backgroundColor: COLORS.debtCash, borderRadius: 2, barPercentage: 0.9, categoryPercentage: 0.75 }
    ]);

    const carrierSets = m.sections
      .filter(sec => sec.subtotal.some(v => v !== 0))
      .map(sec => ({ label: sec.label, data: cut(sec.subtotal), backgroundColor: CARRIER_COLORS[sec.key] || '#64748b', borderRadius: 2, stack: 'p' }));
    if (m.interest.some(v => v !== 0)) {
      carrierSets.push({ label: tr('INTEREST'), data: cut(m.interest), backgroundColor: CARRIER_COLORS.INTEREST, borderRadius: 2, stack: 'p' });
    }
    // dataset set may change (new carrier) → rebuild if labels differ
    const ex = charts.chartFinCarrier;
    if (ex && ex.data.datasets.map(d => d.label).join() !== carrierSets.map(d => d.label).join()) {
      ex.destroy(); delete charts.chartFinCarrier;
    }
    upsert('chartFinCarrier', 'bar', labels, carrierSets, true);
  }

  function setSpan(v) {
    yearSpan = parseInt(v, 10) || 0;
    const slider = document.getElementById('financeHistorySpan');
    if (slider && yearSpan >= parseInt(slider.max, 10)) yearSpan = 0;
    if (lastFin) renderCharts(lastFin, lastLang);
  }
  function setTableSpan(v, btn) {
    tableSpan = parseInt(v, 10) || 4;
    if (btn && btn.parentElement) {
      btn.parentElement.querySelectorAll('.mode-toggle-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    }
    if (lastFin) renderTable(lastFin, lastLang);
  }

  window.FinanceHistory = { renderTable, renderCharts, setSpan, setTableSpan };
})();
