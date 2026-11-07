/**
 * TF3 QUANTUM TELEMETRY TERMINAL v3.0
 * Tactical Operations Matrix, In-Table Sparkline Graphs, Financial Runway & Insolvency Prediction
 * Bilingual (EN/DE) with English Primary
 */

(function () {
  'use strict';

  // --- Internationalization (Bilingual EN/DE) ---
  const I18N = {
    en: {
      appTitle: "TF3 Telemetry",
      appSubtitle: "Fleet & Financial Operations",
      statusLabel: "STATUS:",
      tabDashboard: "Executive Dashboard",
      tabFleet: "All Lines",
      tabFinances: "Finances",
      tabTactical: "Top & Flop Lines",
      tabWall: "Charts",
      tabPatterns: "Vehicle Advisor",
      tabInspector: "Line Details",
      tabAutoFleet: "Auto-Fleet & Line Manager",
      tabSavegameEditor: "Savegame Editor",
      tabSavegameBadge: "Money & Loans",
      resetBtn: "Reset",
      mobileBtn: "Mobile",

      // Horizon & Averaging Mode Bar
      horizonBarLabel: "📅 <strong>In-Game Timeframe</strong> <span style=\"color: var(--text-dim); font-size: 0.72rem; text-transform: none; font-weight: 500;\">(which period is averaged?):</span>",
      horizonBtnAll: "🌐 All-Time Avg",
      horizonBtnAllTitle: "Average across all recorded in-game years",
      horizonBtnYear: "🗓️ 1 Year Avg",
      horizonBtnYearTitle: "Average of the last 365 in-game days",
      horizonBtnMonth: "📅 1 Month Avg",
      horizonBtnMonthTitle: "Average of the last 30 in-game days",
      horizonBtnWeek: "📆 7 Days Avg",
      horizonBtnWeekTitle: "Average of the last 7 in-game days",
      horizonBtnLive: "⚡ Live (60s)",
      horizonBtnLiveTitle: "Real-time 60-second snapshot",
      unitBarLabel: "💰 <strong>Display Unit:</strong>",
      unitBtnYear: "/ Year",
      unitBtnMonth: "/ Month",
      unitBtnDay: "/ Day",
      unitBtnMin: "/ Min",

      // Top Macro KPIs
      treasuryTitle: "Bank Balance",
      nettoTitle: "Net Profit (All-Time Avg)",
      revTitle: "Revenue / Min",
      revSub: "Ticket sales & freight delivery revenue",
      costsTitle: "Fleet Costs",
      utilTitle: "Fleet Utilization",
      kpiPaxTitle: "👥 Passengers (Public Transit)",
      kpiCargoTitle: "📦 Freight & Logistics",
      kpiLoanTitle: "🏦 Loan & Interest",
      kpiLoanSub: "Interest: 1.5% p.a. (~$150k/yr)",
      citiesLabel: "🏙️ Corridor Cities:",

      // Tab 1: Executive Dashboard
      cockpitChartBalance: "💰 Bank Balance Trend",
      cockpitChartLoan: "🏦 Loan & Monthly Interest",
      cockpitChartUtil: "📊 Network Utilization (%)",
      trendSectionTitle: "Significant Line Trend Analysis (Gainers & Decliners)",
      trendSectionSubtitle: "Multi-window comparison (Recent vs. 5m Baseline) — only real, strong shifts (>20% / >$25k) are reported",
      trendFilterBadge: "🎯 Smart Threshold Filter Active",
      trendColGainers: "Strong Gainers (Improving)",
      trendColDecliners: "Strong Decliners (Deteriorating)",
      waitingTrendAnalysis: "Waiting for trend analysis...",
      topEarnersTitle: "Top 5 Most Profitable Lines",
      topEarnersSub: "Highest profit in selected timeframe",
      topLosersTitle: "Top 5 Loss-Making Lines",
      topLosersSub: "Lines with deficit (Action required!)",
      waitingForData: "Waiting for data...",
      btnCollapse: "Collapse",
      operativeWarningsTitle: "Operational Line Warnings",
      filterAllShort: "All",
      warnFilterPax: "🚌 Passenger",
      warnFilterCargo: "🚚 Cargo",
      allCitiesOption: "🏙️ All Cities",
      allRoutesNominal: "All routes operating within nominal parameters.",
      warehouseMonitorTitle: "Station & Warehouse Capacity Monitor",
      warehouseMonitorSub: "Detects whether stations/warehouses are too small (congestion!) or oversized",
      warehouseSearchPh: "Search station or city...",
      whFilterSmall: "🔴 Too Small (Congested)",
      whFilterLarge: "🟢 Oversized (Empty)",
      whFilterCargo: "📦 Warehouses Only",
      whThStation: "Station / Warehouse",
      whThType: "Type",
      whThLiveWait: "Waiting (Live)",
      whThAvgWait: "5m Avg",
      whThStatus: "Capacity Status",
      whThLines: "Connected Lines",
      whWaitingData: "Waiting for station data from game...",
      smartTransfersTitle: "Smart Fleet Reassignment ($0 Investment)",
      smartTransfersBadge: "Zero-Cost Optimization",
      smartTransfersSub: "Withdraws vehicles from underutilized lines (<25%) and reassigns them to congested lines with identical cargo",
      smartTransfersChecking: "Checking network for free vehicle transfer opportunities...",

      // Tab 2: Fleet Matrix Toolbar
      searchPlaceholder: "Search routes, cargo, towns, vehicles...",
      filterAll: "All Lines",
      filterSwap: "Vehicle Swaps",
      filterDeficit: "Loss Makers",
      filterMaint: "Old Vehicles",
      filterBacklog: "High Waiting",
      filterGhost: "Low Load (<20%)",
      btnFleetAdvisor: "Vehicle Advisor",
      fleetAdvisorTitle: "Vehicle Modernization & Replacement",
      fleetAdvisorSubtitle: "Vehicle upgrade suggestions with separate Passenger and Cargo categories",
      viewYear: "🗓️ / Year",
      viewMonth: "📅 / Month",
      viewDay: "📆 / Day",
      viewLive: "⚡ Live",
      view5m: "⏱️ 5m Avg",
      viewSession: "🌐 Session",
      catAll: "🌐 All",
      catRoadCargo: "🚚 Road Cargo",
      catRoadPax: "🚌 Public Transit",
      catRail: "🚆 Rail",
      catWater: "🚢 Water",
      catAir: "✈️ Aviation",

      // Table Headers
      thStatus: "Status",
      thLine: "Line / Route",
      thCarrier: "Type & Fleet",
      thLoadCap: "Load / Capacity",
      thUtilGraph: "Utilization & Trend",
      thCashflow: "Cashflow",
      thFreq: "Interval",
      thMaint: "Condition & Penalties",
      thBacklog: "Waiting",
      thInspect: "Details",

      // Tab 3: Finances Tab
      treasuryHeading: "Liquid Cash Reserves",
      burnRate: "Net Change / Min",
      creditLoan: "Bank Loan & Interest",
      ytdEarnings: "Fiscal Year Result",
      finSgeBannerTitle: "Direct Savegame Money & Loan Editor (.sav)",
      finSgeBannerSub: "Directly adjust bank balance (e.g. $500M), active loans, loan duration in months, or interest rate (% p.a.) in the savegame!",
      finSgeBannerBtn: "Open Savegame Editor ➔",
      finHorizonsTitle: "Profit & Balance Across All In-Game Timeframes",
      finHorizonsSub: "Compare how your transport empire performs across the entire recording, 1 year, 1 month, 7 days, and live",
      finHorizonsBadge: "Auto-Saved to Disk",
      finTreasuryChartTitle: "Bank Balance History (Proportional Scaling)",
      finTreasuryChartSub: "Proportional time scaling — recorded points are automatically persisted",
      finAutoSavedPill: "💾 Auto-saved",
      finArchTitle: "Financial Architecture: Why \"All Lines Profit\" and \"Bank Balance Change\" Differ",
      finArchBadge: "Accounting Info",
      finArchLeftTitle: "1. Operating Line Cashflow (Vehicles Only)",
      finArchLeftDesc: "In the <strong>All Lines</strong> and <strong>Charts</strong> tabs, you see the pure operating profit of your routes:",
      finArchLeftPlus: "Ticket revenue & freight delivery payouts upon arrival",
      finArchLeftMinus: "Running vehicle costs & vehicle maintenance",
      finArchLeftFoot: "➔ Shows whether your vehicles and routes themselves operate profitably.",
      finArchRightTitle: "2. Bank Balance Change (Total Company Cashflow)",
      finArchRightDesc: "Your <strong>Bank Balance</strong> also pays for all <strong>company-wide overheads & capex</strong> not assigned to any single line:",
      finArchRightB1: "🏗️ <strong>Infrastructure & Property Upkeep:</strong> Warehouses (~$4.5M/yr), stations, depots, roads & tracks (~$14M+/yr)",
      finArchRightB2: "🏦 <strong>Loan Interest:</strong> Ongoing interest payments to the bank",
      finArchRightB3: "🔨 <strong>Construction & Capex:</strong> New vehicles, road/track construction & station upgrades",
      finArchRightFoot: "➔ Therefore, your bank balance can shrink during heavy infrastructure expansion even when all lines are profitable!",
      advisoriesTitle: "Financial Tips",
      advisoriesBadge: "Recommendations",
      analyzingFinStructure: "Analyzing financial structure...",
      fhTitle: "Financial History (All Years)",
      fhSubtitle: "4 charts + expandable accounting journal directly from the game",
      fhSpanLabel: "Timeframe:",
      fhBtn4Y: "4Y",
      fhBtn8Y: "8Y",
      fhEmptyMsg: "No yearly data received from the game yet. Reinstall the mod (<code>install_mod.bat</code>) and reload the savegame.",
      fhCardRevExp: "Revenue vs. Expenses",
      fhCardBalance: "Account Balance",
      fhCardDebt: "Debt",
      fhCardCarrier: "Profit by Carrier",
      journalTitle: "Accounting Journal (Earnings Details)",
      journalSub: "Click a category (Road, Rail, Water, Air, Investments) to expand sub-items",

      // Tab 4: Wall of Charts
      wallAnalyticsTitle: "Lines & Network Analytics (In-Game Years & Months)",
      wallAnalyticsSubtitle: "Complete historical performance across all in-game years, months, and carriers",
      wallLineFocusLabel: "🔍 Line Focus:",
      wallAllLinesOption: "🌟 All Lines (Entire Network)",
      wallOpenInspectorBtn: "➔ Open in Line Details",
      wallCarrierLabel: "Carrier:",
      wallCarrierAll: "🌐 All",
      wallCarrierRoad: "🚚 Road (Truck/Bus)",
      wallCarrierRail: "🚂 Rail (Train)",
      wallCarrierWater: "🚢 Water (Ship)",
      wallCarrierAir: "✈️ Air (Plane)",
      wallHorizonLabel: "Timeframe:",
      wallHorizonYear: "📅 In-Game Years",
      wallHorizonMonth: "🗓️ In-Game Months",
      wallHorizonLive: "⚡ Live Ticks",
      wallSpanLabel: "Span:",
      wallSpan10: "10Y",
      wallSpan25: "25Y",
      wallSpan50: "50Y",
      wallSpanAll: "All",
      wallKpiProfitTitle: "Operating Profit (Period)",
      wallKpiProfitSub: "All Carriers Balance",
      wallKpiUtilTitle: "Avg Fleet Utilization",
      wallKpiUtilSub: "Weighted Network Efficiency",
      wallKpiVolTitle: "Transported Load / Capacity",
      wallKpiVolSub: "Active Cargo + Passengers",
      wallKpiWaitTitle: "Waiting Cargo & Passengers",
      wallKpiWaitSub: "Total Station Backlog",
      wallChart1Title: "All Lines Profit & Carrier Breakdown",
      wallChart1Sub: "Operating profit by carrier over in-game years",
      wallChart2Title: "Fleet Utilization (%) Over Time",
      wallChart2Sub: "Efficiency comparison: Road, Rail, Water, Air & Total",
      wallChart3Title: "Transport Volume vs. Network Capacity",
      wallChart3Sub: "Actual transported units vs. total fleet capacity",
      wallChart4Title: "Waiting Cargo & Passengers (Backlog)",
      wallChart4Sub: "Station congestion & backlog trend over time",
      wallChart5Title: "Average Fleet Speed (km/h)",
      wallChart5Sub: "Traffic flow & congestion monitoring across all routes",
      wallChart6Title: "Top Lines Performance Comparison",
      wallChart6Sub: "Historical earnings progression of the strongest routes",

      // Tab 5: Vehicle Advisor & Patterns
      patternsTitle: "Optimization Suggestions & Warnings",
      patternsBadge: "Recommendations",
      scanningPatterns: "Scanning telemetry for inefficiencies...",
      projectionsTitle: "Profit Projections (5m to 60m)",
      projectionsSub: "Expected profit based on current line performance",
      projThRoute: "Route",
      projThType: "Type",
      projTh1m: "1m Avg Rate",
      projTh5m: "5m Projection",
      projTh10m: "10m Projection",
      projTh30m: "30m Projection",
      projTh1h: "1h Projection",
      projThPattern: "Detected Pattern",
      projThRec: "Recommended Action",
      loadingForecasts: "Loading forecasts...",

      // Tab 6: Route Inspector
      inspectorHeaderTitle: "Line Details & Vehicles",
      inspectorSelectPrompt: "Select a line...",
      inspectorEmptyPrompt: "Select a line from the dropdown above or click a line in the table.",

      // Tab 7: Auto-Fleet & Line Manager
      afBannerTitle: "Auto-Fleet & Dynamic Line Manager",
      afBannerBadge: "In-Game Engine Control",
      afBannerSub: "Fully automatic vehicle purchasing on congestion, maintenance overhaul for aging vehicles (<40% condition), and 1-click vehicle transfers between lines.",
      afStatusLabel: "Autopilot Status",
      afPresetsTitle: "Quick-Select Mode:",
      afPresetsSub: "Choose what the autopilot should execute:",
      afPresetShift: "🔁 Shift Only ($0)",
      afPresetBuy: "🛒 Buy Only",
      afPresetSell: "📉 Also Sell (Empty Runs)",
      afPresetFull: "🚀 Full Auto (All 4)",
      afCardBuyTitle: "1. Auto-Buy (Expansion)",
      afCardBuyDesc: "Automatically buys a matching duplicate vehicle when a line has persistent backlog (>45 waiting) and high utilization (>75%).",
      afMaxVehLabel: "Max Vehicles per Line:",
      afOpt5Veh: "5 Vehicles",
      afOpt10Veh: "10 Vehicles",
      afOpt15Veh: "15 Vehicles",
      afOpt25Veh: "25 Vehicles",
      afOpt50Veh: "50 Vehicles",
      afMinBufferLabel: "Minimum Bank Balance Buffer:",
      afOpt150kSafe: "$150k (Safe)",
      afCardBuyFoot: "✓ Clones active vehicle model of the line",
      afCardRepTitle: "2. Auto-Overhaul (100% Condition)",
      afCardRepDesc: "Automatically replaces worn-out vehicles (<40% condition or ≥10% cost penalty) 1:1 with a brand-new duplicate.",
      afTriggerLabel: "Trigger Threshold:",
      afTriggerVal: "< 40% Condition / +10% Penalty",
      afMethodLabel: "Method:",
      afCardRepFoot: "✓ Eliminates maintenance penalty surcharges",
      afCardShiftTitle: "3. Auto-Shift ($0 Reassign)",
      afCardShiftDesc: "Automatically withdraws vehicles from empty donor lines (<25% load) and reassigns them to congested lines with the same vehicle type.",
      afDonorLabel: "Donor Protection:",
      afDonorVal: "At least 2 vehicles remain on donor line",
      afSafetyLabel: "Safety:",
      afSafetyVal: "Anti-Ping-Pong & 3m Cooldown",
      afCardShiftFoot: "✓ $0 Capex (sells donor & buys on target line)",
      afCardSellTitle: "4. Auto-Sell (Downsize)",
      afCardSellDesc: "Automatically sells 1 surplus vehicle on chronic ghost lines (<15% utilization, <5 waiting, negative cashflow).",
      afMinFleetLabel: "Minimum Fleet:",
      afMinFleetVal: "Never sells the last vehicle (≥ 2 vehicles)",
      afProtLabel: "Protection:",
      afProtVal: "Multi-window verification (1m & 5m Avg)",
      afCardSellFoot: "✓ Permanently saves running vehicle costs",
      afQuickTitle: "Manual 1-Click Line Control",
      afQuickSub: "Select any line to immediately buy a duplicate vehicle in-game or overhaul the oldest vehicle.",
      afQuickSelectOption: "Select route for quick action...",
      afQuickBuyBtn: "+1 Vehicle Buy Now",
      afQuickModBtn: "Modernize Oldest Vehicle",
      afModCenterTitle: "1-Click Fleet Modernization & Vehicle Replacement",
      afModCenterSub: "Replaces aged vehicles on a line in-game with brand-new units (100% condition, 0% maintenance penalty) via automatic buy & sell",
      afModAllBtn: "⚡ Modernize All Recommended Lines at Once",
      afModThLine: "Line / Route",
      afModThModel: "Current Model ➔ Target",
      afModThFleet: "Fleet",
      afModThCond: "Avg Condition",
      afModThPenalty: "Penalty Surcharge",
      afModThSavings: "Savings / Mo",
      afModThAction: "1-Click Execution",
      afModLoading: "Loading modernization candidates...",
      afEvalTitle: "Impact Verification & Traffic Guard (Before / After Analysis)",
      afEvalBadge1: "Anti-Jam Protection Active",
      afEvalSub: "Every action is automatically verified after execution: Did waiting backlog drop? Did utilization improve? Or did adding vehicles cause a traffic jam?",
      afEvalBadge2: "100% Rule-Based & Verified",
      afEvalThTime: "Time",
      afEvalThAction: "Action",
      afEvalThLine: "Line / Route",
      afEvalThBefore: "Before (Baseline)",
      afEvalThCurrent: "Current (Live)",
      afEvalThRating: "Rating",
      afEvalThImpact: "Measured Impact & Traffic Status",
      afEvalEmpty: "No action evaluations recorded yet. As soon as the autopilot or a 1-click action runs, the automated impact analysis will appear here.",
      afLogTitle: "Executed Fleet Actions (Live Protocol)",
      afLogSub: "Every automatic and manual vehicle transaction with timestamp and reason",
      btnRefresh: "Refresh",
      afLogThTime: "Time / Game Date",
      afLogThType: "Action Type",
      afLogThLine: "Line",
      afLogThVeh: "Vehicle",
      afLogThReason: "Reason / Trigger",
      afLogThStatus: "Status",
      afLogEmpty: "No automatic actions recorded yet. Autopilot scans the simulation every 6 seconds.",

      // Tab 8: Savegame Editor
      sgeMainTitle: "Transport Fever 3 — Savegame Money & Loan Editor",
      sgeMainBadge: "Direct .sav Binary Patcher (Zstd)",
      sgeSaveFolderLabel: "📂 Savegame Folder:",
      sgeChangeFolderBtn: "⚙️ Change Folder / Scan PC",
      sgeAutoBackupLabel: "🛡️ Create Auto-Backup (<code>_backup.sav</code>)",
      sgeHideAutosavesLabel: "Hide Autosaves & Backups",
      sgeRefreshBtn: "🔄 Refresh List",
      sgeFolderBoxTitle: "📂 Configure Savegame Directory (Works on Any PC)",
      sgeCleanupBtn: "🧹 Delete Old _backup.sav Files",
      sgeScanPcBtn: "🔍 Scan Entire PC for TF3 Savegames",
      sgeDiscoveredLabel: "Automatically Discovered Savegame Folders on This PC:",
      sgeAutoDetectedOpt: "Auto-detected...",
      sgeCustomDirLabel: "Or Enter Custom Folder Path:",
      sgeCustomDirPh: "e.g. C:\\Users\\...\\AppData\\Roaming\\Transport Fever 3\\save",
      sgeSetFolderBtn: "✓ Set Folder",
      sgeSelectFileLabel: "📂 Select Savegame (.sav):",
      sgeLoadingSavesOpt: "Loading savegames...",
      sgeAnalyzeBtn: "🔍 Re-Analyze",
      sgeKpiBalTitle: "💰 Current Bank Balance",
      sgeKpiBalSub: "Liquid Cash (Double + Int64)",
      sgeKpiLoanTitle: "🏦 Active Loan Debt",
      sgeKpiLoanSub: "Sum of all active loans (obtainedLoans)",
      sgeKpiAnnTitle: "📉 Annual Loan Burden",
      sgeKpiCompTitle: "🏢 Company Value",
      sgeSec1Title: "1. Edit Bank Balance / Liquid Cash",
      sgeSec1Sub: "Synchronously patches the binary double balance and all matching int64 journal counters in the savegame.",
      sgeNewBalLabel: "New Bank Balance ($):",
      sgeSetToLabel: "Set directly to:",
      sgeAddDeltaLabel: "Add / Subtract to current balance:",
      sgeSec2Title: "2. Edit Active Loans (Repayment, Interest & Duration)",
      sgeSec2Sub: "Directly change loan amount, duration in months (more months = lower annual repayment!), or interest rate (% p.a.).",
      sgeClearLoansBtn: "🗑️ Clear All Active Loans ($0 Debt)",
      sgeAddLoanBoxTitle: "➕ Insert New Active Loan Directly into Savegame",
      sgeLoanAmountLabel: "Loan Amount ($)",
      sgeLoanDurLabel: "Duration (Months, 120 = 10 Yrs)",
      sgeLoanIntLabel: "Interest Rate (% p.a.)",
      sgeLoanPayoutChk: "Also credit loan amount to bank balance (+Cash)",
      sgeAddLoanBtn: "➕ Insert Loan Now",
      sgeSec3Title: "3. Customize Bank Loan Offers (Available in Game)",
      sgeSec3Sub: "Customize the 4 loan offers that the bank offers you in-game under Finances (Amount, Duration & Interest Rate).",
      sgeTopOffersBtn: "✨ Set All Offers to Top Conditions",
      sgeSec4Title: "4. Write Changes to Savegame (.sav)",
      sgeOverwriteLabel: "Overwrite original savegame",
      sgeOverwriteHint: "(with auto-backup <code>_backup.sav</code>)",
      sgeNewFileLabel: "Save as new savegame file:",
      sgeNewFilePh: "e.g. Saratoga_Springs_Rich.sav",
      sgeSaveAllBtn: "💾 Write & Compress Savegame Now",

      // Modal Tabs
      modalTabAll: "🌐 All Suggestions",
      modalTabPax: "🚌 Passenger / Transit Only",
      modalTabCargo: "🚚 Freight / Cargo Only"
    },
    de: {
      appTitle: "TF3 Telemetrie",
      appSubtitle: "Linien- & Finanz-Übersicht",
      statusLabel: "STATUS:",
      tabDashboard: "Executive Dashboard",
      tabFleet: "Alle Linien",
      tabFinances: "Finanzen",
      tabTactical: "Top & Flop Linien",
      tabWall: "Diagramme",
      tabPatterns: "Fahrzeug-Berater",
      tabInspector: "Linien-Details",
      tabAutoFleet: "Auto-Flotte & Linien-Manager",
      tabSavegameEditor: "Savegame-Editor",
      tabSavegameBadge: "Geld & Kredite",
      resetBtn: "Zurücksetzen",
      mobileBtn: "Tablet / Mobil",

      // Horizon & Averaging Mode Bar
      horizonBarLabel: "📅 <strong>Ingame-Zeitraum</strong> <span style=\"color: var(--text-dim); font-size: 0.72rem; text-transform: none; font-weight: 500;\">(welcher Zeitraum wird gemittelt?):</span>",
      horizonBtnAll: "🌐 Gesamt-Schnitt",
      horizonBtnAllTitle: "Durchschnitt über alle aufgezeichneten Ingame-Jahre",
      horizonBtnYear: "🗓️ 1 Jahr Ø",
      horizonBtnYearTitle: "Durchschnitt des letzten Ingame-Jahres (365 Tage)",
      horizonBtnMonth: "📅 1 Monat Ø",
      horizonBtnMonthTitle: "Durchschnitt des letzten Ingame-Monats (30 Tage)",
      horizonBtnWeek: "📆 7 Tage Ø",
      horizonBtnWeekTitle: "Durchschnitt der letzten 7 Ingame-Tage",
      horizonBtnLive: "⚡ Live (60s)",
      horizonBtnLiveTitle: "Echtzeit 60-Sekunden Momentaufnahme",
      unitBarLabel: "💰 <strong>Einheit:</strong>",
      unitBtnYear: "/ Jahr",
      unitBtnMonth: "/ Monat",
      unitBtnDay: "/ Tag",
      unitBtnMin: "/ Min",

      // Top Macro KPIs
      treasuryTitle: "Kontostand",
      nettoTitle: "Netto-Saldo (Gesamt Ø)",
      revTitle: "Einnahmen / Min",
      revSub: "Summe aller verbuchten Fahrgelder & Frachterlöse",
      costsTitle: "Flottenkosten",
      utilTitle: "Flotten-Auslastung",
      kpiPaxTitle: "👥 Personenverkehr (ÖPNV)",
      kpiCargoTitle: "📦 Güterverkehr & Logistik",
      kpiLoanTitle: "🏦 Kredit & Zinslast",
      kpiLoanSub: "Zins: 1.5% p.a. (~$150k/J)",
      citiesLabel: "🏙️ Städte-Korridore:",

      // Tab 1: Executive Dashboard
      cockpitChartBalance: "💰 Kontostand Verlauf",
      cockpitChartLoan: "🏦 Kredit & Zinsen / Monat",
      cockpitChartUtil: "📊 Netzwerk-Auslastung (%)",
      trendSectionTitle: "Signifikante Linien-Trendanalyse (Aufsteiger & Absteiger)",
      trendSectionSubtitle: "Mehr-Fenster-Vergleich (Aktuell vs. 5m-Basis) – nur echte, starke Veränderungen (>20% / >$25k) werden gemeldet",
      trendFilterBadge: "🎯 Smart-Schwellenwert-Filter aktiv",
      trendColGainers: "Starke Aufsteiger (Verbessert)",
      trendColDecliners: "Starke Absteiger (Verschlechtert)",
      waitingTrendAnalysis: "Warte auf Trend-Analyse...",
      topEarnersTitle: "Top 5 Profitabelste Linien",
      topEarnersSub: "Höchster Gewinn im gewählten Zeitraum",
      topLosersTitle: "Top 5 Verlust-Linien",
      topLosersSub: "Linien mit Defizit (Handlungsbedarf!)",
      waitingForData: "Warte auf Daten...",
      btnCollapse: "Einklappen",
      operativeWarningsTitle: "Operative Linien-Warnungen",
      filterAllShort: "Alle",
      warnFilterPax: "🚌 Personen",
      warnFilterCargo: "🚚 Güter",
      allCitiesOption: "🏙️ Alle Städte",
      allRoutesNominal: "Alle Linien arbeiten im grünen Bereich.",
      warehouseMonitorTitle: "Warenhaus- & Stations-Kapazitäts-Monitor",
      warehouseMonitorSub: "Erkennt ob Stationen/Warenhäuser zu klein (Stau!) oder überdimensioniert sind",
      warehouseSearchPh: "Station oder Stadt suchen...",
      whFilterSmall: "🔴 Zu klein (Stau)",
      whFilterLarge: "🟢 Zu groß (Leer)",
      whFilterCargo: "📦 Nur Warenhäuser",
      whThStation: "Station / Warenhaus",
      whThType: "Typ",
      whThLiveWait: "Wartend (Live)",
      whThAvgWait: "5m Schnitt",
      whThStatus: "Kapazitäts-Status",
      whThLines: "Angebundene Linien",
      whWaitingData: "Warte auf Stationsdaten vom Spiel...",
      smartTransfersTitle: "Intelligente Fahrzeug-Umverteilung ($0 Investition)",
      smartTransfersBadge: "Null-Kosten-Optimierung",
      smartTransfersSub: "Zieht Fahrzeuge von unausgelasteten Linien (<25%) ab und weist sie überlasteten Linien mit gleicher Fracht zu",
      smartTransfersChecking: "Prüfe Netzwerk auf kostenlose Fahrzeug-Verschiebungen...",

      // Tab 2: Fleet Matrix Toolbar
      searchPlaceholder: "Linien, Fracht, Städte oder Fahrzeuge suchen...",
      filterAll: "Alle Linien",
      filterSwap: "Fahrzeugwechsel",
      filterDeficit: "Verlustbringer",
      filterMaint: "Alte Fahrzeuge",
      filterBacklog: "Wartende Staus",
      filterGhost: "Geringe Last (<20%)",
      btnFleetAdvisor: "Fahrzeug-Berater",
      fleetAdvisorTitle: "Fahrzeug-Modernisierung & Tausch-Empfehlungen",
      fleetAdvisorSubtitle: "Fahrzeug-Empfehlungen mit getrennter Passagier- und Güter-Auswahl",
      viewYear: "🗓️ / Jahr",
      viewMonth: "📅 / Monat",
      viewDay: "📆 / Tag",
      viewLive: "⚡ Live",
      view5m: "⏱️ 5m Schnitt",
      viewSession: "🌐 Gesamtschnitt",
      catAll: "🌐 Alle",
      catRoadCargo: "🚚 LKW / Güter",
      catRoadPax: "🚌 ÖPNV / Bus & Tram",
      catRail: "🚆 Schiene",
      catWater: "🚢 Wasser",
      catAir: "✈️ Luftfahrt",

      // Table Headers
      thStatus: "Status",
      thLine: "Linie / Route",
      thCarrier: "Typ & Fuhrpark",
      thLoadCap: "Ladung / Kapazität",
      thUtilGraph: "Auslastung & Verlauf",
      thCashflow: "Cashflow",
      thFreq: "Takt",
      thMaint: "Zustand & Strafaufschlag",
      thBacklog: "Wartende",
      thInspect: "Details",

      // Tab 3: Finances Tab
      treasuryHeading: "Barvermögen & Kontostand",
      burnRate: "Netto-Veränderung / Min",
      creditLoan: "Kreditstand & Zinsen",
      ytdEarnings: "Jahresergebnis",
      finSgeBannerTitle: "Direkter Savegame Geld- & Kredit-Editor (.sav)",
      finSgeBannerSub: "Kontostand (z. B. $500M), aktive Kredite, Kreditlaufzeit in Monaten oder Zinssatz (% p.a.) direkt im Spielstand anpassen!",
      finSgeBannerBtn: "Zum Savegame-Editor ➔",
      finHorizonsTitle: "Gewinn & Bilanz über alle Ingame-Zeiträume",
      finHorizonsSub: "Vergleiche wie dein Imperium über die gesamte Aufzeichnung, 1 Jahr, 1 Monat, 7 Tage und Live abschneidet",
      finHorizonsBadge: "Automatisch auf Festplatte gespeichert",
      finTreasuryChartTitle: "Kontostand-Verlauf (Proportionale Skalierung)",
      finTreasuryChartSub: "Proportionale Zeitskalierung – Aufgezeichnete Punkte werden automatisch gesichert",
      finAutoSavedPill: "💾 Automatisch gespeichert",
      finArchTitle: "Finanz-Architektur: Warum weichen \"Linien-Gewinn\" und \"Kontostand-Veränderung\" voneinander ab?",
      finArchBadge: "Buchhaltungs-Info",
      finArchLeftTitle: "1. Operativer Linien-Cashflow (Nur Fahrzeuge)",
      finArchLeftDesc: "In der <strong>Linien-Tabelle</strong> und im <strong>Diagramme-Tab</strong> siehst du das reine operative Ergebnis deiner Linien:",
      finArchLeftPlus: "Fahrgelder & Fracht-Auszahlungen bei Ankunft",
      finArchLeftMinus: "Laufende Fahrzeug-Betriebskosten & Fahrzeug-Wartung",
      finArchLeftFoot: "➔ Zeigt dir, ob deine Fahrzeuge selbst profitabel fahren.",
      finArchRightTitle: "2. Kontostand-Veränderung (Gesamtes Unternehmen)",
      finArchRightDesc: "Dein <strong>Bankkonto</strong> bezahlt zusätzlich alle <strong>allgemeinen Unternehmens-Fixkosten & Investitionen</strong>, die keiner einzelnen Linie gehören:",
      finArchRightB1: "🏗️ <strong>Infrastruktur- & Gebäude-Unterhalt:</strong> Warenhäuser (~$4.5M/J), Bahnhöfe, Depots, Straßen & Gleise (~$14M+/J)",
      finArchRightB2: "🏦 <strong>Kreditzinsen:</strong> Laufende Zinszahlungen an die Bank",
      finArchRightB3: "🔨 <strong>Baukosten & Investitionen:</strong> Neue Fahrzeuge, Straßenbau & Stationsausbau",
      finArchRightFoot: "➔ Deshalb kann der Kontostand bei hohem Infrastruktur-Ausbau sinken, obwohl alle Linien im Plus fahren!",
      advisoriesTitle: "Finanz-Hinweise",
      advisoriesBadge: "Empfehlungen",
      analyzingFinStructure: "Analysiere Finanzstruktur...",
      fhTitle: "Finanz-Historie (Alle Jahre)",
      fhSubtitle: "4 Diagramme + aufklappbares Buchungsjournal direkt aus dem Spiel",
      fhSpanLabel: "Zeitraum:",
      fhBtn4Y: "4J",
      fhBtn8Y: "8J",
      fhEmptyMsg: "Noch keine Jahresdaten vom Spiel empfangen. Mod neu installieren (<code>install_mod.bat</code>) und Spielstand neu laden.",
      fhCardRevExp: "Einnahmen vs. Ausgaben",
      fhCardBalance: "Kontostand",
      fhCardDebt: "Schulden",
      fhCardCarrier: "Ergebnis nach Sparte",
      journalTitle: "Buchungsjournal (Ergebnis-Details)",
      journalSub: "Klick auf eine Kategorie (Straße, Schiene, Wasser, Luft, Investitionen) klappt die Einzelposten auf",

      // Tab 4: Wall of Charts
      wallAnalyticsTitle: "Linien- & Netzwerk-Analytics (In-Game Jahre & Monate)",
      wallAnalyticsSubtitle: "Vollständige historische Auswertung über alle In-Game-Jahre, Monate und Transportträger",
      wallLineFocusLabel: "🔍 Linien-Fokus:",
      wallAllLinesOption: "🌟 Alle Linien (Gesamtnetzwerk)",
      wallOpenInspectorBtn: "➔ In Linien-Details öffnen",
      wallCarrierLabel: "Träger:",
      wallCarrierAll: "🌐 Alle",
      wallCarrierRoad: "🚚 Straße (Lkw/Bus)",
      wallCarrierRail: "🚂 Schiene (Zug)",
      wallCarrierWater: "🚢 Wasser (Schiff)",
      wallCarrierAir: "✈️ Luft (Flugzeug)",
      wallHorizonLabel: "Zeithorizont:",
      wallHorizonYear: "📅 In-Game Jahre",
      wallHorizonMonth: "🗓️ In-Game Monate",
      wallHorizonLive: "⚡ Live Ticks",
      wallSpanLabel: "Spanne:",
      wallSpan10: "10J",
      wallSpan25: "25J",
      wallSpan50: "50J",
      wallSpanAll: "Alle",
      wallKpiProfitTitle: "Operativer Gewinn (Periode)",
      wallKpiProfitSub: "Alle Träger Saldo",
      wallKpiUtilTitle: "Ø Flotten-Auslastung",
      wallKpiUtilSub: "Gewichtete Netzeffizienz",
      wallKpiVolTitle: "Beförderte Last / Kapazität",
      wallKpiVolSub: "Aktive Fracht + Passagiere",
      wallKpiWaitTitle: "Wartende Fracht & PAX",
      wallKpiWaitSub: "Gesamter Rückstau an Stationen",
      wallChart1Title: "Profit aller Linien & Träger-Aufteilung",
      wallChart1Sub: "Operativer Gewinn nach Land, Wasser & Luft über In-Game Jahre",
      wallChart2Title: "Flotten-Auslastung (%) über Zeit",
      wallChart2Sub: "Effizienz-Vergleich Land, Wasser, Luft & Gesamtnetz",
      wallChart3Title: "Transportvolumen vs. Netzkapazität",
      wallChart3Sub: "Tatsächlich bewegte Fracht & Passagiere im Verhältnis zur Kapazität",
      wallChart4Title: "Wartende Fracht & Passagiere (Rückstau)",
      wallChart4Sub: "Stations-Überlastung und Stau-Entwicklung über Zeit",
      wallChart5Title: "Durchschnitts-Geschwindigkeit (km/h)",
      wallChart5Sub: "Verkehrsfluss & Stau-Überwachung über alle Linien",
      wallChart6Title: "Top Linien Performance-Vergleich",
      wallChart6Sub: "Ertragsverlauf der stärksten Linien über Zeit",

      // Tab 5: Vehicle Advisor & Patterns
      patternsTitle: "Optimierungsvorschläge & Warnungen",
      patternsBadge: "Empfehlungen",
      scanningPatterns: "Suche nach Ineffizienzen...",
      projectionsTitle: "Gewinn-Prognose (5m bis 60m)",
      projectionsSub: "Erwarteter Gewinn basierend auf der aktuellen Linien-Leistung",
      projThRoute: "Linie",
      projThType: "Typ",
      projTh1m: "1m Schnitt",
      projTh5m: "5m Prognose",
      projTh10m: "10m Prognose",
      projTh30m: "30m Prognose",
      projTh1h: "1h Prognose",
      projThPattern: "Muster",
      projThRec: "Empfehlung",
      loadingForecasts: "Lade Prognosen...",

      // Tab 6: Route Inspector
      inspectorHeaderTitle: "Linien-Details & Fahrzeuge",
      inspectorSelectPrompt: "Linie auswählen...",
      inspectorEmptyPrompt: "Wähle oben eine Linie aus oder klicke in der Tabelle auf eine Linie.",

      // Tab 7: Auto-Fleet & Line Manager
      afBannerTitle: "Auto-Flotten & Dynamischer Linien-Manager",
      afBannerBadge: "In-Game Engine Steuerung",
      afBannerSub: "Vollautomatischer Fahrzeugkauf bei Überlastung, Wartungs-Überholung bei Alterung (<40% Zustand) und 1-Klick Fahrzeug-Verschiebung zwischen Linien.",
      afStatusLabel: "Autopilot Status",
      afPresetsTitle: "Modus-Schnellwahl:",
      afPresetsSub: "Wähle, was der Autopilot ausführen soll:",
      afPresetShift: "🔁 Nur Schieben ($0)",
      afPresetBuy: "🛒 Nur Kaufen",
      afPresetSell: "📉 Auch Verkaufen (Leerfahrten)",
      afPresetFull: "🚀 Vollautomatik (Alle 4)",
      afCardBuyTitle: "1. Auto-Nachkauf (Kaufen)",
      afCardBuyDesc: "Kauft automatisch ein passendes Duplikat-Fahrzeug nach, wenn eine Linie dauerhaft Stau (>45 Wartende) und hohe Auslastung (>75%) hat.",
      afMaxVehLabel: "Max. Fahrzeuge pro Linie:",
      afOpt5Veh: "5 Fahrzeuge",
      afOpt10Veh: "10 Fahrzeuge",
      afOpt15Veh: "15 Fahrzeuge",
      afOpt25Veh: "25 Fahrzeuge",
      afOpt50Veh: "50 Fahrzeuge",
      afMinBufferLabel: "Mindest-Kontostand Puffer:",
      afOpt150kSafe: "$150k (Sicher)",
      afCardBuyFoot: "✓ Klont aktives Fahrzeugmodell der Linie",
      afCardRepTitle: "2. Auto-Erneuerung (100% Zustand)",
      afCardRepDesc: "Ersetzt abgenutzte Fahrzeuge (<40% Zustand oder ≥10% Strafkosten) automatisch 1:1 durch ein fabrikneues Duplikat.",
      afTriggerLabel: "Auslöse-Schwelle:",
      afTriggerVal: "< 40% Zustand / +10% Strafe",
      afMethodLabel: "Methode:",
      afCardRepFoot: "✓ Beseitigt Wartungs-Strafaufschläge",
      afCardShiftTitle: "3. Auto-Schieben ($0 Umverteilen)",
      afCardShiftDesc: "Zieht Fahrzeuge von leeren Spenderlinien (<25% Last) automatisch ab und setzt sie auf überlastete Linien mit gleichem Fahrzeugtyp.",
      afDonorLabel: "Spender-Schutz:",
      afDonorVal: "Mind. 2 Fahrzeuge bleiben auf Spenderlinie",
      afSafetyLabel: "Sicherheit:",
      afSafetyVal: "Anti-Ping-Pong & 3 Min. Cooldown",
      afCardShiftFoot: "✓ $0 Investitionskosten (Verkauf & Kauf)",
      afCardSellTitle: "4. Auto-Verkauf (Abbau)",
      afCardSellDesc: "Verkauft automatisch 1 überflüssiges Fahrzeug auf chronischen Geisterlinien (<15% Auslastung, <5 Wartende, negativer Cashflow).",
      afMinFleetLabel: "Mindest-Flotte:",
      afMinFleetVal: "Verkauft nie das letzte Fahrzeug (≥ 2 Fzg)",
      afProtLabel: "Schutz:",
      afProtVal: "Mehr-Fenster-Prüfung (1m & 5m Schnitt)",
      afCardSellFoot: "✓ Spart laufende Betriebskosten dauerhaft",
      afQuickTitle: "Manuelle 1-Klick Linien-Steuerung",
      afQuickSub: "Wähle eine beliebige Linie aus, um sofort im Spiel ein Duplikat-Fahrzeug zu kaufen oder das älteste Fahrzeug zu überholen.",
      afQuickSelectOption: "Linie für Schnellaktion wählen...",
      afQuickBuyBtn: "+1 Fahrzeug jetzt kaufen",
      afQuickModBtn: "Ältestes Fahrzeug modernisieren",
      afModCenterTitle: "1-Klick Flotten-Modernisierung & Fahrzeug-Austausch",
      afModCenterSub: "Ersetzt veraltete Fahrzeuge einer Linie im Spiel durch fabrikneue Einheiten (100% Zustand, 0% Strafkosten) per automatischem Kauf & Verkauf",
      afModAllBtn: "⚡ Alle empfohlenen Linien auf einmal modernisieren",
      afModThLine: "Linie / Route",
      afModThModel: "Aktuelles Modell ➔ Ziel",
      afModThFleet: "Flotte",
      afModThCond: "Ø Zustand",
      afModThPenalty: "Strafaufschlag",
      afModThSavings: "Ersparnis / Mo",
      afModThAction: "1-Klick Ausführung",
      afModLoading: "Lade Modernisierungs-Kandidaten...",
      afEvalTitle: "Wirkungs-Kontrolle & Stau-Wächter (Vorher / Nachher Analyse)",
      afEvalBadge1: "Anti-Stau-Schutz aktiv",
      afEvalSub: "Jede Aktion wird nach Ausführung automatisch überprüft: Ist der Rückstau gesunken? Hat sich die Auslastung verbessert? Oder hat das Zufügen von Fahrzeugen einen Stau ausgelöst?",
      afEvalBadge2: "100% Regelbasiert & Verifiziert",
      afEvalThTime: "Zeitpunkt",
      afEvalThAction: "Aktion",
      afEvalThLine: "Linie / Route",
      afEvalThBefore: "Vorher (Baseline)",
      afEvalThCurrent: "Aktuell (Live)",
      afEvalThRating: "Bewertung",
      afEvalThImpact: "Gemessene Wirkung & Verkehrs-Status",
      afEvalEmpty: "Noch keine Aktionen zur Wirkungsprüfung aufgezeichnet. Sobald der Autopilot oder eine 1-Klick-Aktion ausgeführt wird, erscheint hier die automatisierte Erfolgsanalyse.",
      afLogTitle: "Ausgeführte Flotten-Aktionen (Live-Protokoll)",
      afLogSub: "Jede automatische und manuelle Fahrzeug-Transaktion mit Zeitstempel und Begründung",
      btnRefresh: "Aktualisieren",
      afLogThTime: "Zeit / Spieldatum",
      afLogThType: "Aktionstyp",
      afLogThLine: "Linie",
      afLogThVeh: "Fahrzeug",
      afLogThReason: "Begründung / Auslöser",
      afLogThStatus: "Status",
      afLogEmpty: "Noch keine automatischen Aktionen registriert. Der Autopilot scannt das Spiel alle 6 Sekunden.",

      // Tab 8: Savegame Editor
      sgeMainTitle: "Transport Fever 3 — Savegame Geld- & Kredit-Editor",
      sgeMainBadge: "Direkter .sav Binär-Patcher (Zstd)",
      sgeSaveFolderLabel: "📂 Savegame-Ordner:",
      sgeChangeFolderBtn: "⚙️ Ordner ändern / PC scannen",
      sgeAutoBackupLabel: "🛡️ Auto-Backup (<code>_backup.sav</code>) erstellen",
      sgeHideAutosavesLabel: "Autosaves & Backups ausblenden",
      sgeRefreshBtn: "🔄 Liste aktualisieren",
      sgeFolderBoxTitle: "📂 Savegame-Verzeichnis konfigurieren (Funktioniert auf jedem PC)",
      sgeCleanupBtn: "🧹 Alte _backup.sav Dateien löschen",
      sgeScanPcBtn: "🔍 Ganzen PC nach TF3 Savegames durchsuchen",
      sgeDiscoveredLabel: "Automatisch gefundene Savegame-Ordner auf diesem PC:",
      sgeAutoDetectedOpt: "Automatisch erkannt...",
      sgeCustomDirLabel: "Oder eigenen Ordnerpfad eingeben:",
      sgeCustomDirPh: "z. B. C:\\Users\\...\\AppData\\Roaming\\Transport Fever 3\\save",
      sgeSetFolderBtn: "✓ Ordner setzen",
      sgeSelectFileLabel: "📂 Spielstand (.sav) auswählen:",
      sgeLoadingSavesOpt: "Lade Savegames...",
      sgeAnalyzeBtn: "🔍 Neu analysieren",
      sgeKpiBalTitle: "💰 Aktueller Kontostand",
      sgeKpiBalSub: "Verfügbares Bargeld (Double + Int64)",
      sgeKpiLoanTitle: "🏦 Aktive Kreditschuld",
      sgeKpiLoanSub: "Summe aller laufenden Kredite (obtainedLoans)",
      sgeKpiAnnTitle: "📉 Jährliche Kreditbelastung",
      sgeKpiCompTitle: "🏢 Unternehmenswert",
      sgeSec1Title: "1. Kontostand / Bargeld bearbeiten",
      sgeSec1Sub: "Patcht synchron den binären Double-Kontostand sowie alle zugehörigen Int64-Journalzähler im Savegame.",
      sgeNewBalLabel: "Neuer Kontostand ($):",
      sgeSetToLabel: "Direkt setzen auf:",
      sgeAddDeltaLabel: "Zum aktuellen Stand addieren / abziehen:",
      sgeSec2Title: "2. Aktive Kredite bearbeiten (Tilgung, Zinsen & Laufzeit)",
      sgeSec2Sub: "Ändere direkt die Kreditsumme, die Laufzeit in Monaten (mehr Monate = geringere jährliche Tilgung!) oder den Zinssatz (% p.a.).",
      sgeClearLoansBtn: "🗑️ Alle aktiven Kredite tilgen ($0 Schulden)",
      sgeAddLoanBoxTitle: "➕ Neuen aktiven Kredit direkt ins Savegame einfügen",
      sgeLoanAmountLabel: "Kreditsumme ($)",
      sgeLoanDurLabel: "Laufzeit (Monate, 120 = 10 J.)",
      sgeLoanIntLabel: "Zinssatz (% p.a.)",
      sgeLoanPayoutChk: "Kreditsumme gleichzeitig dem Kontostand gutschreiben (+Bargeld)",
      sgeAddLoanBtn: "➕ Kredit jetzt einfügen",
      sgeSec3Title: "3. Bank-Kreditangebote anpassen (Im Spiel verfügbar)",
      sgeSec3Sub: "Passe die 4 Kreditangebote an, die dir die Bank im Spiel unter Finanzen anbietet (Betrag, Laufzeit & Zinssatz).",
      sgeTopOffersBtn: "✨ Alle Angebote auf Top-Konditionen setzen",
      sgeSec4Title: "4. Änderungen ins Savegame (.sav) schreiben",
      sgeOverwriteLabel: "Original-Savegame überschreiben",
      sgeOverwriteHint: "(mit Auto-Backup <code>_backup.sav</code>)",
      sgeNewFileLabel: "Als neue Savegame-Datei speichern:",
      sgeNewFilePh: "z.B. Saratoga_Springs_Rich.sav",
      sgeSaveAllBtn: "💾 Savegame jetzt schreiben & komprimieren",

      // Modal Tabs
      modalTabAll: "🌐 Alle Empfehlungen",
      modalTabPax: "🚌 Nur Personenverkehr (ÖPNV)",
      modalTabCargo: "🚚 Nur Güterverkehr (Fracht)"
    }
  };

  let currentLang = localStorage.getItem('tf3_telemetry_lang') || 'en';

  function translateServerText(str) {
    if (!str || currentLang === 'de') return str;
    return String(str)
      .replace(/\(Personen-Terminal\)/g, '(Passenger Terminal)')
      .replace(/\(Warenhaus \/ Güter\)/g, '(Warehouse / Cargo)')
      .replace(/\bPassagiere\b/g, 'Passengers')
      .replace(/\bFracht\b/g, 'Cargo')
      .replace(/\bGüter-Fahrzeug\b/g, 'Cargo Vehicle')
      .replace(/\bPersonenfahrzeug\b/g, 'Passenger Vehicle')
      .replace(/\bPersonenbus\b/g, 'Passenger Bus')
      .replace(/\bLKW\b/g, 'Truck')
      .replace(/1 Fahrzeug verschieben:/g, 'Reassign 1 vehicle:')
      .replace(/Autopilot: Kauf wegen Überlastung/g, 'Autopilot: Purchased due to congestion')
      .replace(/Autopilot: Erneuerung wegen Verschleiß/g, 'Autopilot: Overhauled due to wear')
      .replace(/Autopilot: Verkauf wegen Leerfahrt/g, 'Autopilot: Sold due to empty runs')
      .replace(/Autopilot: Umverteilung von/g, 'Autopilot: Reassigned from')
      .replace(/Manuelle 1-Klick Aktion:/g, 'Manual 1-Click Action:')
      .replace(/Manuelle 1-Klick Überholung/g, 'Manual 1-Click Overhaul')
      .replace(/Manueller 1-Klick Nachkauf/g, 'Manual 1-Click Purchase')
      .replace(/Manuelle 1-Klick Umverteilung von/g, 'Manual 1-Click Reassignment from')
      .replace(/Flotten-Modernisierung:/g, 'Fleet Modernization:')
      .replace(/Fahrzeuge auf 100% Neuzustand erneuert/g, 'vehicles modernized to 100% condition')
      .replace(/Wartend/g, 'waiting')
      .replace(/Auslastung/g, 'utilization')
      .replace(/Zustand/g, 'condition')
      .replace(/Strafe/g, 'penalty')
      .replace(/Neues Fahrzeug erfolgreich gekauft und auf Linie eingereiht/g, 'New vehicle successfully purchased and assigned to line')
      .replace(/Flotte von (\d+) auf (\d+) Fahrzeuge erweitert\./g, 'Fleet expanded from $1 to $2 vehicles.')
      .replace(/Rückstau um (\d+) reduziert/g, 'Backlog reduced by $1')
      .replace(/Erfolgreich umverteilt:/g, 'Successfully reassigned:')
      .replace(/Fahrzeug von Spenderlinie abgezogen und auf Empfängerlinie eingesetzt/g, 'Vehicle withdrawn from donor line and deployed on target line')
      .replace(/Fahrzeug erfolgreich auf 100% Neuzustand modernisiert/g, 'Vehicle successfully modernized to 100% condition')
      .replace(/Noch keine Fahrzeug-Änderung im Spiel erkannt/g, 'No vehicle count change detected in game yet')
      .replace(/Aktion fehlgeschlagen:/g, 'Action failed:')
      .replace(/Stau-Warnung:/g, 'Traffic jam warning:')
      .replace(/Geschwindigkeit um (\d+)% eingebrochen!/g, 'Speed dropped by $1%!');
  }

  // --- Global State ---
  let ws = null;
  let latestData = null;
  let activeTab = 'tab-dashboard'; // PRIMARY FIRST VIEW: Executive Summary Dashboard!
  let tableCategory = 'ALL';
  let tableCity = 'ALL';
  let tableRiskFilter = 'ALL'; // ALL, DEFICIT, MAINT, BACKLOG, GHOST
  let tableSortColumn = 'cashflow60s';
  let tableSortAsc = false;
  let selectedRouteId = null;
  let chartHorizon = '1m';
  let selectedAvgWindow = '5m';
  let selectedHorizon = localStorage.getItem('tf3_horizon') || 'all'; // 'all', 'year', 'month', 'week', 'live'
  let selectedUnit = localStorage.getItem('tf3_unit') || 'year'; // 'year', 'month', 'day', 'min'
  let tableDisplayMode = localStorage.getItem('tf3_table_mode') || 'year'; // 'year', 'month', 'day', 'live', 'session'
  let treasuryHorizon = '5m';
  let localTreasuryHistory = []; // Cumulative frontend store for treasury balance points
  let warnTypeFilter = 'ALL'; // ALL, PAX, CARGO
  let warnCityFilter = 'ALL';
  let showAllWarnings = false;
  let warningsPanelCollapsed = false;
  let showAllTransfers = false;
  let transfersPanelCollapsed = false;
  let warehousePanelCollapsed = false;

  // Chart instances & analytics state
  let wallCarrierFilter = 'ALL'; // 'ALL', 'LAND', 'WATER', 'AIR'
  let wallHorizonMode = 'year'; // 'year', 'month', 'live'
  let wallSpan = 'all'; // '10', '25', 'all'
  let wallLineFocusId = 'ALL';
  let chartWallProfit = null;
  let chartWallUtil = null;
  let chartWallTop5 = null;
  let chartWallFlop5 = null;
  let chartWallVolume = null;
  let chartWallWaiting = null;
  let chartWallSpeed = null;
  let chartWallMaint = null;
  let chartTreasury = null;
  let chartCockpitBalance = null;
  let chartCockpitLoan = null;
  let chartCockpitUtil = null;
  let chartRouteInspector = null;
  let inspectorMetric = 'cashflow'; // 'util', 'load', 'cashflow', 'waiting', 'speed'
  let inspectorHorizon = 'year'; // 'year', 'month', '1m', '5m', '15m', '30m', 'all'
  let lastRenderedInspectorRouteId = null;
  let routeHistoryCache = {};
  let warehouseFilter = 'ALL';
  let warehouseSearchQuery = '';

  // Format Helpers
  function formatMoney(val, showPlus = false) {
    if (val === null || val === undefined || isNaN(val)) return '$0';
    const sign = val < 0 ? '-' : (showPlus && val > 0 ? '+' : '');
    const av = Math.abs(val);
    if (av >= 10000000) return `${sign}$${(av / 1000000).toFixed(1)}M`;
    if (av >= 1000000) return `${sign}$${(av / 1000000).toFixed(2)}M`;
    if (av >= 10000) return `${sign}$${Math.round(av / 1000)}k`;
    if (av >= 1000) return `${sign}$${(av / 1000).toFixed(1)}k`;
    return `${sign}$${Math.round(av)}`;
  }

  function formatFreq(s) {
    if (!s || s <= 0) return '-';
    if (s < 120) return `${s}s`;
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return rem > 0 ? `${m}m${rem < 10 ? '0' : ''}${rem}s` : `${m}m`;
  }

  function formatAge(ageYears) {
    if (!ageYears || ageYears <= 0) return '-';
    if (ageYears < 1.0) {
      const mo = Math.max(1, Math.round(ageYears * 12));
      return currentLang === 'de' ? `${mo} Mo` : `${mo} mo`;
    }
    return currentLang === 'de' ? `${ageYears.toFixed(1)} J` : `${ageYears.toFixed(1)} yr`;
  }

  function escapeHtml(str) {
    if (!str) return '';
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function extractCityFromLineName(name) {
    const fallback = currentLang === 'de' ? 'Unbekannt' : 'Unknown';
    if (!name) return fallback;
    const parts = name.split(/\s*-\s*/);
    if (parts.length > 1) return parts[0].trim();
    const colonParts = name.split(':');
    if (colonParts.length > 1) return colonParts[0].trim();
    return name.split(' ')[0] || fallback;
  }

  // --- Inline Sparkline SVG Generator ---
  function renderSparklineSvg(points, width = 85, height = 24, customMin = null, customMax = null) {
    if (!points || points.length === 0) {
      return `<svg class="sparkline-svg" viewBox="0 0 ${width} ${height}"><line x1="0" y1="${height / 2}" x2="${width}" y2="${height / 2}" stroke="rgba(255,255,255,0.15)" stroke-width="1.5"/></svg>`;
    }
    
    const numeric = points.map(p => typeof p === 'number' ? p : 0);
    const minVal = customMin !== null ? customMin : (numeric.every(p => p >= 0 && p <= 100) ? 0 : Math.min(...numeric));
    const maxVal = customMax !== null ? customMax : (numeric.every(p => p >= 0 && p <= 100) ? 100 : Math.max(...numeric));
    const range = (maxVal - minVal) || 1;
    const stepX = width / Math.max(1, numeric.length - 1);

    const coords = numeric.map((p, i) => {
      const x = Math.round(i * stepX);
      const clamped = Math.max(minVal, Math.min(maxVal, p));
      const y = Math.round(height - ((clamped - minVal) / range) * (height - 6) - 3);
      return `${x},${y}`;
    });

    const lastVal = numeric[numeric.length - 1];
    let color = '#38bdf8';
    if (customMin === null && customMax === null && minVal === 0 && maxVal === 100) {
      color = lastVal >= 65 ? '#10b981' : (lastVal >= 25 ? '#f59e0b' : '#f43f5e');
    } else {
      color = lastVal >= 0 ? '#10b981' : '#f43f5e';
    }
    const polyline = coords.join(' ');
    const areaCoords = `0,${height} ${polyline} ${width},${height}`;

    return `
      <svg class="sparkline-svg" viewBox="0 0 ${width} ${height}">
        <polygon points="${areaCoords}" fill="${color}" fill-opacity="0.18"/>
        <polyline points="${polyline}" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="${coords[coords.length - 1].split(',')[0]}" cy="${coords[coords.length - 1].split(',')[1]}" r="2.5" fill="${color}"/>
      </svg>
    `;
  }

  // Toast Notification System
  function showToast(message, type = 'info') {
    let container = document.getElementById('dashboardToastContainer');
    if (!container) return;
    const toast = document.createElement('div');
    toast.style.cssText = 'pointer-events: auto; padding: 12px 18px; border-radius: 8px; font-weight: 600; font-size: 0.88rem; box-shadow: 0 10px 25px rgba(0,0,0,0.5); backdrop-filter: blur(10px); transition: all 0.3s ease; transform: translateY(10px); opacity: 0; display: flex; align-items: center; gap: 10px; border: 1px solid rgba(255,255,255,0.15);';
    if (type === 'error') {
      toast.style.background = 'rgba(239, 68, 68, 0.9)';
      toast.style.color = '#fff';
    } else {
      toast.style.background = 'rgba(15, 23, 42, 0.92)';
      toast.style.color = '#38bdf8';
      toast.style.borderColor = 'rgba(56, 189, 248, 0.4)';
    }
    toast.textContent = message;
    container.appendChild(toast);

    requestAnimationFrame(() => {
      toast.style.transform = 'translateY(0)';
      toast.style.opacity = '1';
    });

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      setTimeout(() => toast.remove(), 350);
    }, 3200);
  }

  // --- WebSocket Connection ---
  function initWebSocket() {
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const wsUrl = `${protocol}//${window.location.host}/ws`;

    ws = new WebSocket(wsUrl);

    ws.onopen = function () {
      updateConnectionStatus(true);
    };

    ws.onmessage = function (event) {
      try {
        const msg = JSON.parse(event.data);
        if (msg.type === 'TELEMETRY_UPDATE' && msg.data) {
          handleTelemetryTick(msg.data, msg.server);
        } else if (msg.type === 'SESSION_RESET') {
          showToast(currentLang === 'de' ? '✅ Session erfolgreich zurückgesetzt!' : '✅ Session statistics reset successfully!');
          if (latestData) {
            renderTopKPIs(latestData);
            renderTableView(latestData);
          }
        }
      } catch (e) {
        console.error('Error parsing WS message:', e);
      }
    };

    ws.onclose = function () {
      updateConnectionStatus(false);
      setTimeout(initWebSocket, 3000);
    };

    ws.onerror = function () {
      updateConnectionStatus(false);
    };
  }

  function updateConnectionStatus(isLive, data) {
    const pill = document.getElementById('gameStatusIndicator');
    const txt = document.getElementById('statusValText');
    const ping = document.getElementById('radarPingDot');
    if (!pill || !txt) return;

    if (!isLive) {
      pill.classList.remove('paused');
      pill.classList.add('offline');
      txt.textContent = currentLang === 'de' ? 'VERBINDUNG GETRENNT' : 'DISCONNECTED';
      txt.style.color = '#f43f5e';
      if (ping) ping.style.background = '#f43f5e';
    } else if (data && data.simState === 'PAUSED') {
      pill.classList.remove('offline');
      pill.classList.add('paused');
      txt.textContent = currentLang === 'de' ? '⏸️ SPIEL PAUSIERT' : '⏸️ SIM PAUSED';
      txt.style.color = '#f59e0b';
      if (ping) ping.style.background = '#f59e0b';
    } else {
      pill.classList.remove('offline', 'paused');
      const speed = data && data.simSpeed && data.simSpeed > 1 ? ` (${data.simSpeed}x)` : ' (1x)';
      txt.textContent = currentLang === 'de' ? `TF3 LIVE${speed}` : `TF3 LIVE${speed}`;
      txt.style.color = '#10b981';
      if (ping) ping.style.background = '#10b981';
    }
  }

  // --- Main Data Dispatcher ---
  function handleTelemetryTick(data, serverMeta) {
    latestData = data;
    updateConnectionStatus(true, data);

    // Header Game Date & Duration
    const headerDate = document.getElementById('headerGameDate');
    if (headerDate) headerDate.textContent = data.gameDate || '--.--.----';

    const headerDuration = document.getElementById('headerPlayDuration');
    if (headerDuration) {
      headerDuration.textContent = data.playDuration || (data.sessionElapsedMinutes ? `${Math.floor(data.sessionElapsedMinutes)}m` : '--');
    }

    renderHealthScore(data);
    renderTopKPIs(data);

    // Tab-specific view renders
    if (activeTab === 'tab-dashboard' || activeTab === 'tab-cockpit') {
      renderCockpitView(data);
    } else if (activeTab === 'tab-table') {
      renderTableView(data);
    } else if (activeTab === 'tab-finances') {
      renderFinancesView(data);
    } else if (activeTab === 'tab-wall-charts') {
      renderWallOfCharts(data);
    } else if (activeTab === 'tab-patterns') {
      renderPatternsAndForecasting(data);
    } else if (activeTab === 'tab-inspector') {
      renderRouteInspector(data);
    } else if (activeTab === 'tab-auto-fleet') {
      renderAutoFleetView(data);
    }

    updateCityFilterBar(data.lines || []);
    updateRouteDropdowns(data.lines || []);

    if (serverMeta) {
      const modalQr = document.getElementById('modalQrCodeImg');
      if (modalQr && serverMeta.qrCode) modalQr.src = serverMeta.qrCode;
      const modalUrl = document.getElementById('modalTabletUrl');
      if (modalUrl && serverMeta.tabletUrl) modalUrl.textContent = serverMeta.tabletUrl;
    }
  }

  // --- Health Score Calculation ---
  function renderHealthScore(data) {
    const badge = document.getElementById('networkHealthBadge');
    const txt = document.getElementById('networkHealthText');
    if (!badge || !txt) return;

    const lines = data.lines || [];
    if (lines.length === 0) {
      txt.textContent = '100% HEALTH';
      return;
    }

    let penaltyDeduction = lines.reduce((s, l) => s + (l.costPenalty || 0), 0) / lines.length;
    let deficitDeduction = (lines.filter(l => l.cashflow60s < 0).length / lines.length) * 30;
    let jamDeduction = lines.filter(l => l.avgSpeed60s === 0 && l.load > 0).length * 5;

    let score = Math.max(10, Math.min(100, Math.round(100 - penaltyDeduction - deficitDeduction - jamDeduction)));
    txt.textContent = `${score}% HEALTH`;

    if (score >= 80) {
      badge.style.background = 'rgba(16, 185, 129, 0.12)';
      badge.style.borderColor = 'rgba(16, 185, 129, 0.3)';
      badge.style.color = 'var(--status-emerald)';
    } else if (score >= 50) {
      badge.style.background = 'rgba(245, 158, 11, 0.12)';
      badge.style.borderColor = 'rgba(245, 158, 11, 0.3)';
      badge.style.color = 'var(--status-amber)';
    } else {
      badge.style.background = 'rgba(244, 63, 94, 0.12)';
      badge.style.borderColor = 'rgba(244, 63, 94, 0.3)';
      badge.style.color = 'var(--status-rose)';
    }
  }

  // --- Top Macro KPIs ---
  function renderTopKPIs(data) {
    const nettoMin = data.nettoPerMin || (data.finances && data.finances.ratePerMin) || (data.totalCashflow60s || 0);
    const revenueMin = data.revenuePerMin || (data.totalRevenue60s || 0);
    const runningCostsMin = data.runningCostsPerMin || (data.totalRunningCosts60s || 0);

    const avg = data.treasuryAverages || (data.finances && data.finances.averages) || {};
    const hData = avg[selectedHorizon] || avg['all'] || null;

    let netVal = 0;
    let netFormatted = '$0';
    let subtext = '';

    if (hData) {
      if (selectedUnit === 'year') {
        netVal = hData.ratePerYear;
        netFormatted = `${formatMoney(netVal, true)} ${currentLang === 'de' ? '/ Jahr' : '/ yr'}`;
      } else if (selectedUnit === 'month') {
        netVal = hData.ratePerMonth;
        netFormatted = `${formatMoney(netVal, true)} ${currentLang === 'de' ? '/ Monat' : '/ mo'}`;
      } else if (selectedUnit === 'day') {
        netVal = hData.ratePerDay;
        netFormatted = `${formatMoney(netVal, true)} ${currentLang === 'de' ? '/ Tag' : '/ day'}`;
      } else {
        netVal = hData.ratePerMin;
        netFormatted = `${formatMoney(netVal, true)} ${currentLang === 'de' ? '/ Min' : '/ min'}`;
      }

      if (selectedHorizon === 'all') {
        subtext = currentLang === 'de'
          ? `Ø über ${hData.years || 0} Ingame-Jahre (${hData.startDate || ''} – ${hData.endDate || ''})`
          : `Avg across ${hData.years || 0} in-game years (${hData.startDate || ''} – ${hData.endDate || ''})`;
      } else if (selectedHorizon === 'year') {
        subtext = currentLang === 'de'
          ? `Ø Letztes Ingame-Jahr (${hData.startDate || ''} – ${hData.endDate || ''})`
          : `Avg last in-game year (${hData.startDate || ''} – ${hData.endDate || ''})`;
      } else if (selectedHorizon === 'month') {
        subtext = currentLang === 'de'
          ? `Ø Letzter Ingame-Monat (${hData.startDate || ''} – ${hData.endDate || ''})`
          : `Avg last in-game month (${hData.startDate || ''} – ${hData.endDate || ''})`;
      } else if (selectedHorizon === 'week') {
        subtext = currentLang === 'de'
          ? `Ø Letzte 7 Ingame-Tage (${hData.startDate || ''} – ${hData.endDate || ''})`
          : `Avg last 7 in-game days (${hData.startDate || ''} – ${hData.endDate || ''})`;
      } else {
        subtext = currentLang === 'de' ? 'Live 60-Sekunden Echtzeit' : 'Live 60s real-time';
      }
    } else {
      netVal = data.nettoPerMin || (data.finances && data.finances.ratePerMin) || (data.totalCashflow60s || 0);
      netFormatted = `${formatMoney(netVal, true)} ${currentLang === 'de' ? '/ Min' : '/ min'}`;
      subtext = currentLang === 'de' ? 'Live 60s' : 'Live 60s';
    }

    const elTitle = document.getElementById('kpiNettoTitle');
    if (elTitle) {
      const horizonLabels = {
        all: currentLang === 'de' ? 'Netto-Saldo (Gesamt Ø)' : 'Net Profit (All-Time Avg)',
        year: currentLang === 'de' ? 'Netto-Saldo (1 Jahr Ø)' : 'Net Profit (1y Avg)',
        month: currentLang === 'de' ? 'Netto-Saldo (1 Monat Ø)' : 'Net Profit (1mo Avg)',
        week: currentLang === 'de' ? 'Netto-Saldo (7 Tage Ø)' : 'Net Profit (7d Avg)',
        live: currentLang === 'de' ? 'Netto-Saldo (Live 60s)' : 'Net Profit (Live 60s)'
      };
      elTitle.textContent = horizonLabels[selectedHorizon] || (currentLang === 'de' ? 'Operativer Netto-Saldo' : 'Operating Net Balance');
    }

    const elNetto = document.getElementById('kpiNettoMin');
    if (elNetto) {
      elNetto.textContent = netFormatted;
      elNetto.style.color = netVal >= 0 ? 'var(--status-emerald)' : 'var(--status-rose)';
    }

    const elSub = document.getElementById('kpiNettoSub');
    if (elSub) {
      elSub.textContent = subtext;
    }

    const elMargin = document.getElementById('kpiProfitMargin');
    if (elMargin) {
      const margin = revenueMin > 0 ? Math.round((nettoMin / revenueMin) * 100) : 0;
      elMargin.textContent = `${margin}% ${currentLang === 'de' ? 'Marge' : 'Margin'}`;
      elMargin.className = `kpi-trend ${margin >= 0 ? 'trend-up' : 'trend-down'}`;
    }

    const elRev = document.getElementById('kpiRevenueMin');
    if (elRev) elRev.textContent = `${formatMoney(revenueMin, false)}/m`;

    const elCosts = document.getElementById('kpiCostsMin');
    if (elCosts) elCosts.textContent = `${formatMoney(runningCostsMin, false)}/m`;

    const elCostsYear = document.getElementById('kpiCostsYear');
    if (elCostsYear) elCostsYear.textContent = `${formatMoney(data.totalRunningCostsPerYear, false)}/${currentLang === 'de' ? 'Jahr' : 'yr'}`;

    // Wasted Penalty
    const elPenalty = document.getElementById('kpiPenaltyWasted');
    if (elPenalty) {
      const lines = data.lines || [];
      const totalWastedYear = lines.reduce((s, l) => s + (l.potentialSavingsYear || 0), 0);
      elPenalty.textContent = totalWastedYear > 0 
        ? (currentLang === 'de' ? `⚠️ ${formatMoney(totalWastedYear)}/J Strafkosten durch Alterung` : `⚠️ ${formatMoney(totalWastedYear)}/yr aging penalty waste`)
        : (currentLang === 'de' ? `✅ Keine Wartungs-Strafen aktiv` : `✅ Zero aging penalties active`);
      elPenalty.style.color = totalWastedYear > 0 ? 'var(--status-amber)' : 'var(--status-emerald)';
    }

    // Bank Balance & Trend
    const fin = data.finances || {};
    const elBank = document.getElementById('kpiBankBalance');
    if (elBank) {
      elBank.textContent = formatMoney(fin.bankBalance || 0, false);
    }

    const elTrend = document.getElementById('kpiBalanceTrend');
    if (elTrend) {
      const rate = fin.ratePerMin || 0;
      if (rate > 1000) {
        elTrend.textContent = `▲ +${formatMoney(rate, false)}/m`;
        elTrend.style.background = 'rgba(16, 185, 129, 0.18)';
        elTrend.style.color = 'var(--status-emerald)';
        elTrend.style.borderColor = 'rgba(16, 185, 129, 0.35)';
      } else if (rate < -1000) {
        elTrend.textContent = `▼ ${formatMoney(rate, false)}/m`;
        elTrend.style.background = 'rgba(244, 63, 94, 0.18)';
        elTrend.style.color = 'var(--status-rose)';
        elTrend.style.borderColor = 'rgba(244, 63, 94, 0.35)';
      } else {
        elTrend.textContent = `▶ ±$0/m`;
        elTrend.style.background = 'rgba(148, 163, 184, 0.15)';
        elTrend.style.color = 'var(--text-muted)';
        elTrend.style.borderColor = 'rgba(148, 163, 184, 0.3)';
      }
    }

    const elBalSub = document.getElementById('kpiBalanceSub');
    if (elBalSub) {
      const debtLabel = currentLang === 'de' ? 'Schulden' : 'Debt';
      const ytdLabel = currentLang === 'de' ? 'Jhr' : 'YTD';
      if (fin.runwayMinutes !== null && fin.runwayMinutes < 60) {
        elBalSub.innerHTML = `<span style="color: var(--status-rose); font-weight: 700;">⚠️ Runway: ~${fin.runwayMinutes} Min</span> • ${debtLabel}: ${formatMoney(fin.loan || 0)}`;
      } else {
        elBalSub.textContent = `${debtLabel}: ${formatMoney(fin.loan || 0)} • ${ytdLabel}: ${formatMoney(fin.earningsYear || 0, true)}`;
      }
    }

    const badgeFin = document.getElementById('badgeFinanceTrend');
    if (badgeFin) {
      const rate = fin.ratePerMin || 0;
      badgeFin.textContent = `${formatMoney(rate, true)}/m`;
      badgeFin.style.color = rate >= 0 ? 'var(--status-emerald)' : 'var(--status-rose)';
      badgeFin.style.background = rate >= 0 ? 'rgba(16, 185, 129, 0.2)' : 'rgba(244, 63, 94, 0.2)';
    }

    // Utilization
    const elUtil = document.getElementById('kpiUtilization');
    if (elUtil) elUtil.textContent = `${data.overallUtilization || 0}%`;

    const elAvgBadge = document.getElementById('kpiAvgUtilBadge');
    if (elAvgBadge) {
      const netAverages = data.networkAverages || {};
      const win = netAverages[selectedAvgWindow] || { util: data.overallUtilization || 0 };
      elAvgBadge.textContent = `Avg 5m: ${win.util}%`;
    }

    const elWaiting = document.getElementById('kpiWaitingCount');
    if (elWaiting) {
      elWaiting.textContent = currentLang === 'de'
        ? `Wartend: ${(data.totalNetworkWaiting || 0).toLocaleString()} Fracht & PAX an Haltestellen`
        : `Waiting: ${(data.totalNetworkWaiting || 0).toLocaleString()} cargo & pax at terminals`;
    }

    // Top Macro Grid: Live PAX Metrics
    const pax = data.paxSummary || { load: 0, capacity: 0, waiting: 0, lineCount: 0, vehicleCount: 0, util: 0 };
    const elPaxUtil = document.getElementById('kpiPaxUtil');
    if (elPaxUtil) elPaxUtil.textContent = `${pax.util}%`;
    const elPaxLoadCap = document.getElementById('kpiPaxLoadCap');
    if (elPaxLoadCap) elPaxLoadCap.textContent = `${pax.load} / ${pax.capacity} Pax`;
    const elPaxBar = document.getElementById('kpiPaxBar');
    if (elPaxBar) elPaxBar.style.width = `${Math.min(100, pax.util)}%`;
    const elPaxWait = document.getElementById('kpiPaxWaiting');
    if (elPaxWait) elPaxWait.textContent = currentLang === 'de' ? `Wartend: ${pax.waiting} Pax an Terminals` : `Waiting: ${pax.waiting} Pax at stops`;

    // Top Macro Grid: Live Cargo Metrics
    const cargo = data.cargoSummary || { load: 0, capacity: 0, waiting: 0, lineCount: 0, vehicleCount: 0, util: 0 };
    const elCargoUtil = document.getElementById('kpiCargoUtil');
    if (elCargoUtil) elCargoUtil.textContent = `${cargo.util}%`;
    const elCargoLoadCap = document.getElementById('kpiCargoLoadCap');
    if (elCargoLoadCap) elCargoLoadCap.textContent = `${cargo.load} / ${cargo.capacity} ${currentLang === 'de' ? 'Fracht' : 'Cargo'}`;
    const elCargoBar = document.getElementById('kpiCargoBar');
    if (elCargoBar) elCargoBar.style.width = `${Math.min(100, cargo.util)}%`;
    const elCargoWait = document.getElementById('kpiCargoWaiting');
    if (elCargoWait) elCargoWait.textContent = currentLang === 'de' ? `Wartend: ${cargo.waiting} Fracht in Lagern` : `Waiting: ${cargo.waiting} Cargo in warehouses`;

    // Top Macro Grid: Loan & Interest
    const elLoan = document.getElementById('kpiLoanVal');
    if (elLoan) elLoan.textContent = formatMoney(fin.loan || 0, false);
    const elInterest = document.getElementById('kpiInterestVal');
    if (elInterest) {
      const interestM = fin.interestPerMonth || Math.round(((fin.loan || 0) * 0.015) / 12);
      elInterest.textContent = `${formatMoney(interestM, false)}/${currentLang === 'de' ? 'M' : 'mo'}`;
    }
    const elLoanSub = document.getElementById('kpiLoanSub');
    if (elLoanSub) {
      const annualInt = fin.interest || Math.round((fin.loan || 0) * 0.015);
      elLoanSub.textContent = currentLang === 'de' ? `Zins: 1.5% p.a. (~${formatMoney(annualInt)}/J)` : `Interest: 1.5% p.a. (~${formatMoney(annualInt)}/yr)`;
    }

    const badgeAll = document.getElementById('badgeAllLines');
    if (badgeAll) badgeAll.textContent = data.totalLines || (data.lines || []).length;

    const af = data.autoFleet || {};
    const badgeAf = document.getElementById('badgeAutoFleet');
    if (badgeAf) {
      if (af.enabled) {
        badgeAf.textContent = currentLang === 'de' ? 'Autopilot An' : 'Autopilot On';
        badgeAf.style.background = 'rgba(16, 185, 129, 0.2)';
        badgeAf.style.color = 'var(--status-emerald)';
      } else {
        badgeAf.textContent = currentLang === 'de' ? 'Pausiert' : 'Paused';
        badgeAf.style.background = 'rgba(245, 158, 11, 0.2)';
        badgeAf.style.color = 'var(--status-amber)';
      }
    }
  }

  // ==========================================================================
  // TAB 1: FLEET OPERATIONS MATRIX (PRIMARY FIRST VIEW WITH IN-TABLE GRAPHS)
  // ==========================================================================
  function renderTableView(data) {
    // Render Top PAX & Cargo Split KPI Header
    const pax = data.paxSummary || { load: 0, capacity: 0, waiting: 0, lineCount: 0, vehicleCount: 0, util: 0 };
    const cargo = data.cargoSummary || { load: 0, capacity: 0, waiting: 0, lineCount: 0, vehicleCount: 0, util: 0 };

    const elPaxFleet = document.getElementById('paxFleetSub');
    if (elPaxFleet) elPaxFleet.textContent = currentLang === 'de' ? `${pax.lineCount} Linien • ${pax.vehicleCount} Fahrzeuge` : `${pax.lineCount} Lines • ${pax.vehicleCount} Vehicles`;
    const elPaxUtil = document.getElementById('paxUtilVal');
    if (elPaxUtil) elPaxUtil.textContent = `${pax.util}%`;
    const elPaxBar = document.getElementById('paxUtilBar');
    if (elPaxBar) elPaxBar.style.width = `${Math.min(100, pax.util)}%`;
    const elPaxLoad = document.getElementById('paxLoadCap');
    if (elPaxLoad) elPaxLoad.textContent = `${pax.load} / ${pax.capacity} Pax`;
    const elPaxWait = document.getElementById('paxWaitingVal');
    if (elPaxWait) elPaxWait.textContent = `${pax.waiting} Pax`;

    const elCargoFleet = document.getElementById('cargoFleetSub');
    if (elCargoFleet) elCargoFleet.textContent = currentLang === 'de' ? `${cargo.lineCount} Linien • ${cargo.vehicleCount} Fahrzeuge` : `${cargo.lineCount} Lines • ${cargo.vehicleCount} Vehicles`;
    const elCargoUtil = document.getElementById('cargoUtilVal');
    if (elCargoUtil) elCargoUtil.textContent = `${cargo.util}%`;
    const elCargoBar = document.getElementById('cargoUtilBar');
    if (elCargoBar) elCargoBar.style.width = `${Math.min(100, cargo.util)}%`;
    const elCargoLoad = document.getElementById('cargoLoadCap');
    if (elCargoLoad) elCargoLoad.textContent = `${cargo.load} / ${cargo.capacity} ${currentLang === 'de' ? 'Fracht' : 'Cargo'}`;
    const elCargoWait = document.getElementById('cargoWaitingVal');
    if (elCargoWait) elCargoWait.textContent = `${cargo.waiting} ${currentLang === 'de' ? 'Fracht' : 'Cargo'}`;

    const totalWaiting = (pax.waiting || 0) + (cargo.waiting || 0);
    const elTotWait = document.getElementById('totalWaitingVal');
    if (elTotWait) elTotWait.textContent = `${totalWaiting.toLocaleString()}`;
    const elPaxSplit = document.getElementById('paxWaitSplit');
    if (elPaxSplit) elPaxSplit.textContent = `👥 ${pax.waiting || 0} Pax`;
    const elCargoSplit = document.getElementById('cargoWaitSplit');
    if (elCargoSplit) elCargoSplit.textContent = `📦 ${cargo.waiting || 0} ${currentLang === 'de' ? 'Fracht' : 'Cargo'}`;

    const tbody = document.getElementById('telemetryTableBody');
    if (!tbody) return;

    let lines = [...(data.lines || [])];

    // Update Swap Count Badge
    const swapCount = (data.lines || []).filter(l => l.vehicleAdvice && (l.vehicleAdvice.action === 'SWAP' || l.vehicleAdvice.action === 'UPGRADE')).length;
    const badgeSwap = document.getElementById('badgeSwapCount');
    if (badgeSwap) badgeSwap.textContent = swapCount;

    // 1. Filter Category (Road Cargo, Pax, Rail, Water, Air)
    if (tableCategory !== 'ALL') {
      lines = lines.filter(l => l.carrier === tableCategory || l.carrierCategory === tableCategory);
    }

    // 2. Filter City Corridor
    if (tableCity !== 'ALL') {
      lines = lines.filter(l => {
        if (l.towns && Array.isArray(l.towns)) {
          return l.towns.includes(tableCity);
        }
        return extractCityFromLineName(l.name) === tableCity;
      });
    }

    // 3. Filter Risk Category (User Request!)
    if (tableRiskFilter === 'SWAP') {
      lines = lines.filter(l => l.vehicleAdvice && (l.vehicleAdvice.action === 'SWAP' || l.vehicleAdvice.action === 'UPGRADE'));
    } else if (tableRiskFilter === 'DEFICIT') {
      lines = lines.filter(l => (l.cashflow60s || 0) < 0);
    } else if (tableRiskFilter === 'MAINT') {
      lines = lines.filter(l => (l.costPenalty || 0) >= 10);
    } else if (tableRiskFilter === 'BACKLOG') {
      lines = lines.filter(l => (l.totalWaiting || 0) >= 40);
    } else if (tableRiskFilter === 'GHOST') {
      lines = lines.filter(l => (l.vehicleCount || 0) >= 2 && (l.avgUtil60s || l.utilization || 0) < 20);
    }

    // 4. Search Filter
    const searchInput = document.getElementById('tableSearchInput');
    const query = (searchInput ? searchInput.value : '').trim().toLowerCase();
    if (query) {
      lines = lines.filter(l => {
        const n = (l.name || '').toLowerCase();
        const c = (l.cargoType || '').toLowerCase();
        const t = (l.towns || []).join(' ').toLowerCase();
        return n.includes(query) || c.includes(query) || t.includes(query);
      });
    }

    // 5. Sorting
    lines.sort((a, b) => {
      let valA, valB;
      if (tableSortColumn === 'vehicleCount' || tableSortColumn === 'carrier') {
        valA = a.vehicleCount || (a.vehicles ? a.vehicles.length : 0);
        valB = b.vehicleCount || (b.vehicles ? b.vehicles.length : 0);
      } else if (tableSortColumn === 'load') {
        valA = (tableDisplayMode === 'live' ? (a.liveLoad !== undefined ? a.liveLoad : a.load) : (tableDisplayMode === 'session' ? a.sessionAvgLoad : a.avgLoad60s)) || 0;
        valB = (tableDisplayMode === 'live' ? (b.liveLoad !== undefined ? b.liveLoad : b.load) : (tableDisplayMode === 'session' ? b.sessionAvgLoad : b.avgLoad60s)) || 0;
      } else if (tableSortColumn === 'avgUtil60s') {
        valA = (tableDisplayMode === 'live' ? (a.liveUtil !== undefined ? a.liveUtil : a.utilization) : a.avgUtil60s) || 0;
        valB = (tableDisplayMode === 'live' ? (b.liveUtil !== undefined ? b.liveUtil : b.utilization) : b.avgUtil60s) || 0;
      } else if (tableSortColumn === 'cashflow60s') {
        const getCash = (x) => {
          if (tableDisplayMode === 'year') return x.lineAvgPerYear !== undefined ? x.lineAvgPerYear : (x.cashflow60s || 0);
          if (tableDisplayMode === 'month') return x.lineAvgPerMonth !== undefined ? x.lineAvgPerMonth : (x.cashflow60s || 0);
          if (tableDisplayMode === 'day') return x.lineAvgPerDay !== undefined ? x.lineAvgPerDay : (x.cashflow60s || 0);
          if (tableDisplayMode === 'live') return x.liveCashflow !== undefined ? x.liveCashflow : (x.cashflow || 0);
          if (tableDisplayMode === 'session') return x.sessionTotalCashflow !== undefined ? x.sessionTotalCashflow : (x.sessionEarningsPerMin || 0);
          return x.cashflow60s || 0;
        };
        valA = getCash(a);
        valB = getCash(b);
      } else {
        valA = a[tableSortColumn];
        valB = b[tableSortColumn];
      }
      if (typeof valA === 'string') {
        valA = valA.toLowerCase();
        valB = (valB || '').toLowerCase();
        return tableSortAsc ? valA.localeCompare(valB) : valB.localeCompare(valA);
      }
      valA = valA || 0;
      valB = valB || 0;
      return tableSortAsc ? valA - valB : valB - valA;
    });

    if (lines.length === 0) {
      tbody.innerHTML = `<tr><td colspan="10" style="text-align: center; padding: 40px; color: var(--text-dim);">${currentLang === 'de' ? 'Keine Linien mit aktuellen Filtern gefunden.' : 'No routes found matching active filters.'}</td></tr>`;
      return;
    }

    tbody.innerHTML = lines.map(l => {
      let curLoad, curUtil, curCash, cashSubtext, cashUnit;
      if (tableDisplayMode === 'year') {
        curLoad = (l.avg5m && typeof l.avg5m.load === 'number') ? Math.round(l.avg5m.load * 10) / 10 : (l.avgLoad60s || l.load || 0);
        curUtil = (l.avg5m && typeof l.avg5m.util === 'number') ? l.avg5m.util : (l.avgUtil60s || l.utilization || 0);
        curCash = l.lineAvgPerYear !== undefined ? l.lineAvgPerYear : (l.cashflow60s * 525600 / 60);
        cashSubtext = currentLang === 'de' ? 'Ø Ingame-Jahr' : 'Avg in-game year';
        cashUnit = currentLang === 'de' ? '/J' : '/yr';
      } else if (tableDisplayMode === 'month') {
        curLoad = (l.avg5m && typeof l.avg5m.load === 'number') ? Math.round(l.avg5m.load * 10) / 10 : (l.avgLoad60s || l.load || 0);
        curUtil = (l.avg5m && typeof l.avg5m.util === 'number') ? l.avg5m.util : (l.avgUtil60s || l.utilization || 0);
        curCash = l.lineAvgPerMonth !== undefined ? l.lineAvgPerMonth : (l.cashflow60s * 43800 / 60);
        cashSubtext = currentLang === 'de' ? 'Ø Ingame-Monat' : 'Avg in-game month';
        cashUnit = currentLang === 'de' ? '/M' : '/mo';
      } else if (tableDisplayMode === 'day') {
        curLoad = (l.avg5m && typeof l.avg5m.load === 'number') ? Math.round(l.avg5m.load * 10) / 10 : (l.avgLoad60s || l.load || 0);
        curUtil = (l.avg5m && typeof l.avg5m.util === 'number') ? l.avg5m.util : (l.avgUtil60s || l.utilization || 0);
        curCash = l.lineAvgPerDay !== undefined ? l.lineAvgPerDay : (l.cashflow60s * 1440 / 60);
        cashSubtext = currentLang === 'de' ? 'Ø Ingame-Tag' : 'Avg in-game day';
        cashUnit = currentLang === 'de' ? '/T' : '/d';
      } else if (tableDisplayMode === 'live') {
        curLoad = l.liveLoad !== undefined ? l.liveLoad : (l.load || 0);
        curUtil = l.liveUtil !== undefined ? l.liveUtil : (l.utilization || 0);
        curCash = l.liveCashflow !== undefined ? l.liveCashflow : (l.cashflow || 0);
        cashSubtext = currentLang === 'de' ? 'Live-Tick' : 'Live tick';
        cashUnit = '';
      } else {
        // session
        curLoad = l.sessionAvgLoad !== undefined ? Math.round(l.sessionAvgLoad * 10) / 10 : (l.load || 0);
        curUtil = (l.avgSession && typeof l.avgSession.util === 'number') ? l.avgSession.util : (l.avgUtil60s || l.utilization || 0);
        curCash = l.sessionTotalCashflow !== undefined ? l.sessionTotalCashflow : (l.sessionEarningsPerMin !== undefined ? l.sessionEarningsPerMin : (l.cashflow60s || 0));
        cashSubtext = currentLang === 'de' ? 'Gesamt Session' : 'Total session';
        cashUnit = ' Σ';
      }
      const curCap = l.capacity || 0;

      // Carrier Tag styling
      let carrierTagClass = 'tag-cargo';
      let carrierTagText = '🚚 CARGO';
      if (l.carrier === 'ROAD_PERSON' || l.isOpnv) {
        carrierTagClass = 'tag-pax';
        carrierTagText = '🚌 TRANSIT';
      } else if (l.carrier === 'RAIL') {
        carrierTagClass = 'tag-rail';
        carrierTagText = '🚆 RAIL';
      } else if (l.carrier === 'WATER') {
        carrierTagClass = 'tag-water';
        carrierTagText = '🚢 WATER';
      } else if (l.carrier === 'AIR') {
        carrierTagClass = 'tag-air';
        carrierTagText = '✈️ AIR';
      }

      // Load Bar Color
      const barClass = curUtil >= 70 ? 'fill-green' : (curUtil >= 30 ? 'fill-amber' : 'fill-rose');

      // Sparkline points (compact 64x20)
      const sparkPoints = (l.sparklineUtil && l.sparklineUtil.length > 0) ? l.sparklineUtil : [curUtil, curUtil];
      const sparkSvg = renderSparklineSvg(sparkPoints, 64, 20);

      // Status Pill
      let statusDotClass = 'var(--status-emerald)';
      let statusText = 'ACTIVE';
      if (curCash < -3000) {
        statusDotClass = 'var(--status-rose)';
        statusText = 'DEFICIT';
      } else if ((l.costPenalty || 0) >= 15) {
        statusDotClass = 'var(--status-amber)';
        statusText = 'MAINT';
      } else if ((l.totalWaiting || 0) > 80) {
        statusDotClass = 'var(--accent-cyan)';
        statusText = 'BACKLOG';
      }

      // Towns corridor badge
      const townsStr = (l.towns && l.towns.length > 0) ? l.towns.join(' ➔ ') : '';

      // Vehicle Advice Badge
      const va = l.vehicleAdvice;
      let vaBadgeHtml = '';
      if (va && va.action === 'SWAP') {
        vaBadgeHtml = `
          <div class="va-chip va-swap" title="${escapeHtml(currentLang === 'de' ? va.reason : va.reasonEn)}" onclick="event.stopPropagation(); window.dashboard.openVehicleAdviceModal(${l.id})">
            <span>🔄</span>
            <span>${escapeHtml(va.currentShort)} ➔ <span class="va-target">${escapeHtml(va.targetShort)}</span></span>
          </div>`;
      } else if (va && va.action === 'UPGRADE') {
        vaBadgeHtml = `
          <div class="va-chip va-upgrade" title="${escapeHtml(currentLang === 'de' ? va.reason : va.reasonEn)}" onclick="event.stopPropagation(); window.dashboard.openVehicleAdviceModal(${l.id})">
            <span>⬆️</span>
            <span>${escapeHtml(va.currentShort)} ➔ <span class="va-target">${escapeHtml(va.targetShort)}</span></span>
          </div>`;
      } else if (va && va.action === 'ADD') {
        vaBadgeHtml = `
          <div class="va-chip va-add" title="${escapeHtml(currentLang === 'de' ? va.reason : va.reasonEn)}" onclick="event.stopPropagation(); window.dashboard.openVehicleAdviceModal(${l.id})">
            <span>➕</span>
            <span>+1 ${escapeHtml(va.targetShort)}</span>
          </div>`;
      } else if (va && va.action === 'REMOVE') {
        vaBadgeHtml = `
          <div class="va-chip va-remove" title="${escapeHtml(currentLang === 'de' ? va.reason : va.reasonEn)}" onclick="event.stopPropagation(); window.dashboard.openVehicleAdviceModal(${l.id})">
            <span>➖</span>
            <span>${currentLang === 'de' ? '-1 Fzg abziehen' : '-1 Unit'}</span>
          </div>`;
      }

      return `
        <tr class="tech-line-row" onclick="window.dashboard.openRouteDetails(${l.id})">
          <!-- 1. Status -->
          <td style="padding: 7px 8px;">
            <div style="display: flex; align-items: center; gap: 5px;">
              <span style="width: 7px; height: 7px; border-radius: 50%; background: ${statusDotClass}; box-shadow: 0 0 6px ${statusDotClass};"></span>
              <span style="font-family: var(--font-mono); font-size: 0.7rem; font-weight: 700; color: #fff;">${statusText}</span>
            </div>
          </td>

          <!-- 2. Route Corridor & Cargo -->
          <td style="padding: 7px 8px; max-width: 240px;">
            <div style="font-weight: 700; color: #fff; font-size: 0.88rem; margin-bottom: 2px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
              ${escapeHtml(l.name)}
            </div>
            <div style="display: flex; align-items: center; gap: 4px; flex-wrap: wrap;">
              ${townsStr ? `<span style="font-size: 0.7rem; color: var(--text-muted); font-family: var(--font-mono);">📍 ${escapeHtml(townsStr)}</span>` : ''}
              ${l.cargoType ? `<span style="background: rgba(255,255,255,0.06); padding: 1px 5px; border-radius: 3px; font-size: 0.68rem; color: var(--accent-cyan); font-family: var(--font-mono);">${escapeHtml(translateServerText(l.cargoType))}</span>` : ''}
            </div>
          </td>

          <!-- 3. Carrier & Fleet -->
          <td style="padding: 7px 8px;">
            <div style="margin-bottom: 2px;">
              <span class="carrier-tag ${carrierTagClass}">${carrierTagText}</span>
            </div>
            <div style="font-size: 0.74rem; color: var(--text-muted); font-family: var(--font-mono);">
              <strong style="color: #e2e8f0;">${l.vehicleCount || 0}</strong> ${currentLang === 'de' ? 'Fzg' : 'units'} • Ø ${formatAge(l.avgAgeYears)}
            </div>
            ${vaBadgeHtml}
          </td>

          <!-- 4. Load / Capacity Dual-Tone Cyber Bar -->
          <td style="padding: 7px 8px;">
            <div class="load-bar-box">
              <div class="load-bar-track">
                <div class="load-bar-fill ${barClass}" style="width: ${Math.min(100, curUtil)}%;"></div>
              </div>
              <div style="display: flex; justify-content: space-between; font-family: var(--font-mono); font-size: 0.74rem; color: var(--text-muted);">
                <strong style="color: #fff;">${curLoad}</strong>
                <span>/ ${curCap}</span>
              </div>
            </div>
          </td>

          <!-- 5. IN-TABLE UTILIZATION TIME GRAPH -->
          <td style="padding: 7px 8px;">
            <div class="sparkline-wrapper" style="gap: 6px;">
              ${sparkSvg}
              <span class="sparkline-val" style="font-size: 0.78rem; color: ${curUtil >= 65 ? 'var(--status-emerald)' : (curUtil >= 25 ? 'var(--status-amber)' : 'var(--status-rose)')};">
                ${curUtil}%
              </span>
            </div>
          </td>

          <!-- 6. Waiting (Pax / Cargo) -->
          <td style="padding: 7px 8px; font-family: var(--font-mono); font-size: 0.8rem;">
            ${(() => {
              const wait = l.totalWaiting || 0;
              const isPax = !!l.isOpnv || l.carrierCategory === 'ROAD_PERSON';
              const unit = isPax ? 'Pax' : (currentLang === 'de' ? 'Fracht' : 'Cargo');
              const icon = isPax ? '👥' : '📦';
              if (wait > 50) {
                return `<span style="color: var(--status-amber); font-weight: 700;">⚠️ ${wait} ${unit}</span>`;
              } else if (wait > 0) {
                return `<span style="color: #cbd5e1; font-weight: 600;">${icon} ${wait} ${unit}</span>`;
              } else {
                return `<span style="color: var(--text-dim); font-size: 0.74rem;">0 ${unit}</span>`;
              }
            })()}
          </td>

          <!-- 7. Cashflow -->
          <td style="padding: 7px 8px; text-align: right;">
            <div style="font-family: var(--font-mono); font-weight: 700; font-size: 0.86rem; color: ${curCash >= 0 ? 'var(--status-emerald)' : 'var(--status-rose)'};">
              ${formatMoney(curCash, true)}${cashUnit}
            </div>
            <div style="font-size: 0.68rem; color: var(--text-dim); font-family: var(--font-mono);">
              ${cashSubtext}
            </div>
          </td>

          <!-- 8. Headway -->
          <td style="padding: 7px 8px; font-family: var(--font-mono); font-size: 0.8rem; color: var(--text-muted);">
            ${formatFreq(l.frequency)}
          </td>

          <!-- 9. Fleet Condition & Penalties -->
          <td style="padding: 7px 8px;">
            <div style="display: flex; align-items: center; gap: 5px;">
              <span style="font-family: var(--font-mono); font-weight: 700; font-size: 0.78rem; color: ${(l.maintState || 100) >= 70 ? 'var(--status-emerald)' : 'var(--status-amber)'};">
                ${l.maintState || 100}%
              </span>
              ${(l.costPenalty || 0) > 0 ? `
                <span style="background: rgba(244,63,94,0.18); border: 1px solid rgba(244,63,94,0.3); color: var(--status-rose); font-size: 0.68rem; padding: 1px 4px; border-radius: 3px; font-family: var(--font-mono);">
                  +${l.costPenalty}% (${formatMoney(l.potentialSavingsYear)}/${currentLang === 'de' ? 'J' : 'yr'})
                </span>
              ` : `
                <span style="color: var(--text-dim); font-size: 0.7rem;">✓ OK</span>
              `}
            </div>
          </td>

          <!-- 10. Action Button -->
          <td style="padding: 7px 8px; text-align: center; white-space: nowrap;">
            <div style="display: flex; align-items: center; justify-content: center; gap: 4px;">
              <button class="btn btn-sm btn-primary" style="padding: 3px 6px; font-size: 0.7rem;" title="${currentLang === 'de' ? '1 Duplikat kaufen und auf Linie setzen' : 'Buy 1 duplicate vehicle'}" onclick="event.stopPropagation(); window.dashboard.triggerManualBuy(${l.id}, '${escapeHtml(l.name)}')">
                <span>${currentLang === 'de' ? '+ Fzg' : '+ Veh'}</span>
              </button>
              <button class="btn btn-sm btn-outline" style="padding: 3px 6px; font-size: 0.7rem; border-color: rgba(56, 189, 248, 0.4); color: #38bdf8;" title="${currentLang === 'de' ? 'Ältestes / schlechtestes Fahrzeug überholen' : 'Overhaul worn out vehicle'}" onclick="event.stopPropagation(); window.dashboard.triggerManualOverhaul(${l.id}, '${escapeHtml(l.name)}')">
                <span>🔄</span>
              </button>
              <button class="btn btn-glass" style="padding: 3px 6px; font-size: 0.72rem;" title="${currentLang === 'de' ? 'Details öffnen' : 'Inspect'}" onclick="event.stopPropagation(); window.dashboard.openRouteDetails(${l.id})">
                <span>➔</span>
              </button>
            </div>
          </td>
        </tr>
      `;
    }).join('');
  }

  // ==========================================================================
  // TAB 2: TREASURY, RUNWAY & IN-GAME ACCOUNTING JOURNAL
  // ==========================================================================
  const INGAME_FINANCE_ARCHIVE = {
    1980: {
      roadTotal: 5726565,
      runningCosts: -17578111,
      maintenance: -2373054,
      upkeepRoads: -1370624,
      upkeepBuildings: -12925303,
      revenue: 39973657,
      warehouses: -4619775,
      invRoads: -1770068,
      invInfra: -2050597,
      invWarehouses: 0,
      invVehicles: 0
    },
    1981: {
      roadTotal: 5963459,
      runningCosts: -17072834,
      maintenance: -2282389,
      upkeepRoads: -1354212,
      upkeepBuildings: -12627870,
      revenue: 39300764,
      warehouses: -4463726,
      invRoads: -35058,
      invInfra: -6712598,
      invWarehouses: -1897783,
      invVehicles: -2821179
    },
    1982: {
      roadTotal: 4052644,
      runningCosts: -17906353,
      maintenance: -2376218,
      upkeepRoads: -1442019,
      upkeepBuildings: -13301883,
      revenue: 39079117,
      warehouses: -4825075,
      invRoads: -321901,
      invInfra: -1462277,
      invWarehouses: 0,
      invVehicles: -2997205
    },
    1983: {
      roadTotal: 6174156,
      runningCosts: -17260878,
      maintenance: -2630136,
      upkeepRoads: -1428053,
      upkeepBuildings: -13241400,
      revenue: 40734623,
      warehouses: -4825075,
      invRoads: 0,
      invInfra: 0,
      invWarehouses: 0,
      invVehicles: 0
    },
    1984: {
      roadTotal: 5688398,
      runningCosts: -13931890,
      maintenance: -2294903,
      upkeepRoads: -1156834,
      upkeepBuildings: -10768782,
      revenue: 33840807,
      warehouses: -4500000,
      invRoads: 0,
      invInfra: 0,
      invWarehouses: 0,
      invVehicles: 0
    }
  };

  function renderFinancesView(data) {
    const fin = data.finances || {};

    // 1. Runway / Insolvency Banner
    const banner = document.getElementById('runwayAlertBanner');
    const title = document.getElementById('runwayBannerTitle');
    const sub = document.getElementById('runwayBannerSub');
    const pill = document.getElementById('runwayCountdownPill');

    const rate = fin.ratePerMin || 0;
    const balance = fin.bankBalance || 0;

    if (banner && rate < -1000 && balance > 0) {
      banner.style.display = 'flex';
      const runwayMin = Math.round(balance / Math.abs(rate));
      if (title) {
        title.textContent = currentLang === 'de' ? 'KRITISCHER KAPITALVERLUST ERKANNT' : 'CRITICAL CASH BURN DETECTED';
      }
      if (sub) {
        sub.textContent = currentLang === 'de'
          ? `Bei aktuellem Verlust von ${formatMoney(rate)}/min (${formatMoney(rate * 60)}/h) ist das Barvermögen in ca. ${runwayMin} Minuten ($0) aufgebraucht!`
          : `At current burn rate of ${formatMoney(rate)}/min (${formatMoney(rate * 60)}/hr), enterprise cash will be depleted in approx. ${runwayMin} minutes!`;
      }
      if (pill) {
        pill.textContent = `~${runwayMin} MIN RUNWAY`;
      }
    } else if (banner) {
      banner.style.display = 'none';
    }

    // 2. Macro Cards
    const elBank = document.getElementById('finBankBalanceVal');
    if (elBank) elBank.textContent = formatMoney(balance, false);

    const elTrend = document.getElementById('finTrendPill');
    if (elTrend) {
      if (rate > 1000) {
        elTrend.textContent = currentLang === 'de' ? `🟢 Steigend (+${formatMoney(rate)}/m)` : `🟢 Accumulating (+${formatMoney(rate)}/m)`;
        elTrend.style.color = 'var(--status-emerald)';
      } else if (rate < -1000) {
        elTrend.textContent = currentLang === 'de' ? `🔴 Schrumpfend (${formatMoney(rate)}/m)` : `🔴 Depleting (${formatMoney(rate)}/m)`;
        elTrend.style.color = 'var(--status-rose)';
      } else {
        elTrend.textContent = currentLang === 'de' ? '⚪ Ausgeglichen' : '⚪ Balanced';
        elTrend.style.color = 'var(--text-muted)';
      }
    }

    const elRateMin = document.getElementById('finRatePerMinVal');
    if (elRateMin) {
      elRateMin.textContent = `${formatMoney(rate, true)}/m`;
      elRateMin.style.color = rate >= 0 ? 'var(--status-emerald)' : 'var(--status-rose)';
    }

    const elRateHr = document.getElementById('finRatePerHourVal');
    if (elRateHr) {
      elRateHr.textContent = `${currentLang === 'de' ? 'Prognose' : 'Projected'}: ${formatMoney(rate * 60, true)}/h`;
    }

    const elLoan = document.getElementById('finLoanVal');
    if (elLoan) elLoan.textContent = formatMoney(fin.loan || 0, false);

    const elEarnYear = document.getElementById('finEarningsYearVal');
    if (elEarnYear) {
      const ey = fin.earningsYear || 0;
      elEarnYear.textContent = `${formatMoney(ey, true)}`;
      elEarnYear.style.color = ey >= 0 ? 'var(--status-emerald)' : 'var(--status-rose)';
    }

    // 3. AI Financial Advisory Cards ("Was muss man ändern?")
    const advContainer = document.getElementById('financialAdvisoryContainer');
    if (advContainer) {
      const topLosers = (data.topLosers || []).slice(0, 3);
      const totalDeficit = topLosers.reduce((s, l) => s + Math.abs(l.cashflow60s || 0), 0);

      const advisories = [];
      if (topLosers.length > 0) {
        advisories.push({
          severity: 'danger',
          icon: '📉',
          title: currentLang === 'de' ? `${topLosers.length} Hauptverlustbringer identifiziert` : `${topLosers.length} Major Bleeder Routes Identified`,
          description: currentLang === 'de'
            ? `Diese Linien (${topLosers.map(l => l.name).join(', ')}) verbrennen zusammen ca. ${formatMoney(totalDeficit)}/m. Stilllegen oder Fahrzeuge abziehen!`
            : `These routes (${topLosers.map(l => l.name).join(', ')}) burn approx. ${formatMoney(totalDeficit)}/min. Halt or downscale fleet!`,
          action: currentLang === 'de' ? 'Verlustbringer filtern' : 'Filter Bleeders',
          actionType: 'DEFICIT_LINES'
        });
      }

      const maintPenaltyTotal = (data.lines || []).reduce((s, l) => s + (l.potentialSavingsYear || 0), 0);
      if (maintPenaltyTotal > 0) {
        advisories.push({
          severity: 'warn',
          icon: '🔧',
          title: currentLang === 'de' ? 'Alterungs-Strafkosten minimieren' : 'Eliminate Aging Maintenance Penalties',
          description: currentLang === 'de'
            ? `Überalterte Fahrzeuge verursachen jährlich ca. ${formatMoney(maintPenaltyTotal)} an 10%-20% Strafaufschlägen. Fahrzeugerneuerung rechnet sich sofort!`
            : `Overaged vehicles trigger approx. ${formatMoney(maintPenaltyTotal)}/yr in operating surcharges (+10-20%). Fleet replacement pays off immediately!`,
          action: currentLang === 'de' ? 'Betroffene Linien anzeigen' : 'View Affected Lines',
          actionType: 'FLEET_MAINTENANCE'
        });
      }

      advContainer.innerHTML = advisories.map(adv => `
        <div class="panel-box" style="border-left: 3px solid ${adv.severity === 'danger' ? 'var(--status-rose)' : 'var(--status-amber)'}; background: rgba(15, 23, 42, 0.7); padding: 14px 16px;">
          <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 6px;">
            <span style="font-size: 1.25rem;">${adv.icon}</span>
            <strong style="color: #fff; font-size: 0.92rem;">${escapeHtml(adv.title)}</strong>
          </div>
          <div style="font-size: 0.82rem; color: var(--text-muted); line-height: 1.45; margin-bottom: 10px;">
            ${escapeHtml(adv.description)}
          </div>
          <button class="btn btn-glass" style="font-size: 0.75rem; padding: 4px 10px;" onclick="window.dashboard.handleAdvisoryAction('${adv.actionType}')">
            <span>➔</span> <span>${escapeHtml(adv.action)}</span>
          </button>
        </div>
      `).join('');
    }

    // Accumulate into local history cache
    if (Array.isArray(fin.history) && fin.history.length > 0) {
      fin.history.forEach(pt => {
        if (pt && typeof pt.time === 'number' && typeof pt.balance === 'number') {
          if (!localTreasuryHistory.some(p => p.time === pt.time)) {
            localTreasuryHistory.push(pt);
          }
        }
      });
      localTreasuryHistory.sort((a, b) => a.time - b.time);
      if (localTreasuryHistory.length > 3600) {
        localTreasuryHistory = localTreasuryHistory.slice(-3600);
      }
    }

    // 4. Ingame Horizon Matrix
    renderFinanceHorizons(data);

    // 5. In-Game Journal Table
    renderFinanceJournalTable(fin, data);

    // 6. Treasury Chart with Proportional Scaling
    renderTreasuryChart();
  }

  function renderFinanceHorizons(data) {
    const grid = document.getElementById('financeHorizonGrid');
    if (!grid) return;
    const avg = data.treasuryAverages || (data.finances && data.finances.averages) || {};

    const configs = [
      {
        key: 'all',
        icon: '🌐',
        title: currentLang === 'de' ? 'Gesamt-Aufzeichnung' : 'All-Time Recording',
        sub: (h) => currentLang === 'de' ? `${h.days || 0} Ingame-Tage (${h.years || 0} J)` : `${h.days || 0} in-game days (${h.years || 0} y)`
      },
      {
        key: 'year',
        icon: '🗓️',
        title: currentLang === 'de' ? '1 Ingame-Jahr (Ø)' : '1 In-game Year (Avg)',
        sub: (h) => currentLang === 'de' ? `Letzte ${h.days || 365} Ingame-Tage` : `Last ${h.days || 365} in-game days`
      },
      {
        key: 'month',
        icon: '📅',
        title: currentLang === 'de' ? '1 Ingame-Monat (Ø)' : '1 In-game Month (Avg)',
        sub: (h) => currentLang === 'de' ? `Letzte ${h.days || 30} Ingame-Tage` : `Last ${h.days || 30} in-game days`
      },
      {
        key: 'week',
        icon: '📆',
        title: currentLang === 'de' ? '7 Ingame-Tage (Ø)' : '7 In-game Days (Avg)',
        sub: (h) => currentLang === 'de' ? `Letzte 7 Ingame-Tage` : `Last 7 in-game days`
      },
      {
        key: 'live',
        icon: '⚡',
        title: currentLang === 'de' ? 'Live 60-Sekunden' : 'Live 60-Seconds',
        sub: (h) => currentLang === 'de' ? 'Live-Kurzzeit' : 'Live short slice'
      }
    ];

    grid.innerHTML = configs.map(cfg => {
      const h = avg[cfg.key] || { ratePerYear: 0, ratePerMonth: 0, ratePerDay: 0, ratePerMin: 0, delta: 0, days: 0 };
      const isActive = selectedHorizon === cfg.key;
      const rateVal = selectedUnit === 'year' ? h.ratePerYear : (selectedUnit === 'month' ? h.ratePerMonth : (selectedUnit === 'day' ? h.ratePerDay : h.ratePerMin));
      const rateUnitText = selectedUnit === 'year' ? (currentLang === 'de' ? '/Jahr' : '/yr') : (selectedUnit === 'month' ? (currentLang === 'de' ? '/Monat' : '/mo') : (selectedUnit === 'day' ? (currentLang === 'de' ? '/Tag' : '/day') : '/min'));
      const isPos = (rateVal || 0) >= 0;

      return `
        <div class="horizon-card ${isActive ? 'active' : ''}" onclick="window.dashboard.setGlobalHorizon('${cfg.key}')">
          <div class="horizon-header">
            <span>${cfg.icon} ${cfg.title}</span>
            ${isActive ? `<span style="font-size: 0.72rem; color: #38bdf8; font-weight: 700;">● ${currentLang === 'de' ? 'AKTIV' : 'ACTIVE'}</span>` : ''}
          </div>
          <div class="horizon-rate" style="color: ${isPos ? 'var(--status-emerald)' : 'var(--status-rose)'};">
            ${formatMoney(rateVal, true)} <span style="font-size: 0.8rem; color: var(--text-muted); font-weight: 500;">${rateUnitText}</span>
          </div>
          <div class="horizon-meta">
            <span>📅 ${h.startDate || '-'} ➔ ${h.endDate || '-'} (${cfg.sub(h)})</span>
            <span style="color: ${h.delta >= 0 ? '#6ee7b7' : '#fca5a5'};">${currentLang === 'de' ? 'Netto-Delta' : 'Net Delta'}: ${formatMoney(h.delta, true)}</span>
          </div>
        </div>
      `;
    }).join('');
  }

  function renderFinanceJournalTable(fin, data) {
    // Real in-game journal + yearly history charts (public/js/finance-history.js)
    if (window.FinanceHistory) {
      window.FinanceHistory.renderTable(fin || {}, currentLang);
      window.FinanceHistory.renderCharts(fin || {}, currentLang);
      return;
    }
    const tbody = document.getElementById('financeJournalTableBody');
    const theadRow = document.getElementById('financeJournalHeaderRow');
    if (!tbody || !theadRow) return;

    let years = (fin && fin.tableYears && fin.tableYears.length > 0) ? fin.tableYears : [];
    if (years.length === 0) {
      let curYear = 1984;
      if (data.gameDate) {
        const m = data.gameDate.match(/\b(19\d\d|20\d\d)\b/);
        if (m) curYear = parseInt(m[1], 10);
      }
      years = [(curYear - 3).toString(), (curYear - 2).toString(), (curYear - 1).toString(), curYear.toString()];
    }

    theadRow.innerHTML = `
      <th style="min-width: 280px; text-align: left; padding: 12px 16px;">${currentLang === 'de' ? 'Kategorie / Buchungsposten' : 'Category / Accounting Item'}</th>
      ${years.map(y => `<th style="text-align: right; min-width: 140px; padding: 12px 16px; font-family: var(--font-mono); font-size: 0.9rem;">${y}</th>`).join('')}
    `;

    function fmtVal(val) {
      if (val === null || val === undefined || val === 0) return '<span style="color: var(--text-dim); font-family: var(--font-mono);">$0</span>';
      const isNeg = val < 0;
      const color = isNeg ? 'var(--status-rose)' : 'var(--status-emerald)';
      const sign = isNeg ? '-$' : '$';
      const formatted = Math.abs(val).toLocaleString();
      return `<span style="color: ${color}; font-weight: 600; font-family: var(--font-mono);">${sign}${formatted}</span>`;
    }

    const getVal = (carrierKey, rowKey, archiveProp, idx, yStr) => {
      const yNum = parseInt(yStr, 10);
      const arch = INGAME_FINANCE_ARCHIVE[yNum] || {};

      if (carrierKey && fin.transport && fin.transport[carrierKey]) {
        const cData = fin.transport[carrierKey];
        if (cData[rowKey] && cData[rowKey][idx] !== undefined) {
          return cData[rowKey][idx];
        }
      }
      if (carrierKey === 'INVESTMENT' && fin.investment && fin.investment[rowKey]) {
        if (fin.investment[rowKey][idx] !== undefined) {
          return fin.investment[rowKey][idx];
        }
      }
      if (carrierKey === 'OTHER' && fin.other && fin.other[rowKey]) {
        if (fin.other[rowKey][idx] !== undefined) {
          return fin.other[rowKey][idx];
        }
      }
      if (archiveProp && arch[archiveProp] !== undefined) {
        return arch[archiveProp];
      }
      return 0;
    };

    const getRoadTotal = (idx, yStr) => {
      if (fin.totalsByYear && fin.totalsByYear[idx] !== undefined && fin.totalsByYear[idx] !== 0) {
        return fin.totalsByYear[idx];
      }
      const yNum = parseInt(yStr, 10);
      const arch = INGAME_FINANCE_ARCHIVE[yNum];
      return arch ? arch.roadTotal : 0;
    };

    const rows = [
      {
        header: currentLang === 'de' ? 'Road (Straße & LKW/Busse)' : 'Road (Trucks & Buses)',
        isHeader: true,
        subtotal: years.map((y, idx) => getRoadTotal(idx, y)),
        children: [
          { name: currentLang === 'de' ? 'Betriebskosten Fahrzeuge' : 'Running Costs Vehicles', vals: years.map((y, idx) => getVal('ROAD', 'Running Costs Vehicles', 'runningCosts', idx, y)) },
          { name: currentLang === 'de' ? 'Wartung Fahrzeuge' : 'Maintenance Vehicles', vals: years.map((y, idx) => getVal('ROAD', 'Maintenance Vehicles', 'maintenance', idx, y)) },
          { name: currentLang === 'de' ? 'Unterhalt Straßen' : 'Upkeep Roads', vals: years.map((y, idx) => getVal('ROAD', 'Upkeep Roads', 'upkeepRoads', idx, y)) },
          { name: currentLang === 'de' ? 'Unterhalt Gebäude' : 'Upkeep Buildings', vals: years.map((y, idx) => getVal('ROAD', 'Upkeep Buildings', 'upkeepBuildings', idx, y)) },
          { name: currentLang === 'de' ? 'Einnahmen' : 'Revenue', vals: years.map((y, idx) => getVal('ROAD', 'Revenue', 'revenue', idx, y)) }
        ]
      },
      {
        header: currentLang === 'de' ? 'Rail (Schiene)' : 'Rail (Trains & Stations)',
        isHeader: true,
        subtotal: years.map(() => 0),
        children: []
      },
      {
        header: currentLang === 'de' ? 'Allgemeine Fixkosten' : 'General Overheads',
        isHeader: true,
        subtotal: years.map((y, idx) => getVal('OTHER', 'Upkeep Warehouses', 'warehouses', idx, y)),
        children: [
          { name: currentLang === 'de' ? 'Unterhalt Warenhäuser' : 'Upkeep Warehouses', vals: years.map((y, idx) => getVal('OTHER', 'Upkeep Warehouses', 'warehouses', idx, y)) }
        ]
      },
      {
        header: currentLang === 'de' ? 'Investitionen & Neubauten' : 'Capital Investments',
        isHeader: true,
        subtotal: years.map((y, idx) => {
          const r = getVal('INVESTMENT', 'Roads', 'invRoads', idx, y);
          const i = getVal('INVESTMENT', 'Infrastructure', 'invInfra', idx, y);
          const w = getVal('INVESTMENT', 'Warehouses', 'invWarehouses', idx, y);
          const v = getVal('INVESTMENT', 'Vehicles', 'invVehicles', idx, y);
          return r + i + w + v;
        }),
        children: [
          { name: currentLang === 'de' ? 'Straßenbau' : 'Roads Construction', vals: years.map((y, idx) => getVal('INVESTMENT', 'Roads', 'invRoads', idx, y)) },
          { name: currentLang === 'de' ? 'Gleisbau' : 'Track Construction', vals: years.map(() => 0) },
          { name: currentLang === 'de' ? 'Infrastruktur (Stationen & Depots)' : 'Infrastructure (Stations & Depots)', vals: years.map((y, idx) => getVal('INVESTMENT', 'Infrastructure', 'invInfra', idx, y)) },
          { name: currentLang === 'de' ? 'Warenhäuser Bau' : 'Warehouses Construction', vals: years.map((y, idx) => getVal('INVESTMENT', 'Warehouses', 'invWarehouses', idx, y)) },
          { name: currentLang === 'de' ? 'Fahrzeugkäufe' : 'Vehicle Purchases', vals: years.map((y, idx) => getVal('INVESTMENT', 'Vehicles', 'invVehicles', idx, y)) }
        ]
      },
      {
        header: currentLang === 'de' ? 'Finanzierung & Kredite' : 'Financing & Debt',
        isHeader: true,
        subtotal: years.map((y, idx) => (fin.interestByYear && fin.interestByYear[idx] !== undefined) ? -Math.abs(fin.interestByYear[idx]) : 0),
        children: [
          { name: currentLang === 'de' ? 'Kreditbestand' : 'Loan Principal', vals: years.map((y, idx) => (fin.loanByYear && fin.loanByYear[idx] !== undefined) ? fin.loanByYear[idx] : (fin.loan || 0)) },
          { name: currentLang === 'de' ? 'Zinsaufwand' : 'Interest Expense', vals: years.map((y, idx) => (fin.interestByYear && fin.interestByYear[idx] !== undefined) ? -Math.abs(fin.interestByYear[idx]) : 0) }
        ]
      }
    ];

    let html = '';
    rows.forEach(sec => {
      html += `
        <tr style="background: rgba(30, 41, 59, 0.75); font-weight: 700; border-top: 1px solid var(--border-glass);">
          <td style="padding: 10px 16px; color: #fff;">
            <span>▾</span> <span style="margin-left: 6px;">${sec.header}</span>
          </td>
          ${years.map((y, idx) => `<td style="text-align: right; padding: 10px 16px;">${fmtVal(sec.subtotal[idx] || 0)}</td>`).join('')}
        </tr>
      `;
      (sec.children || []).forEach(child => {
        html += `
          <tr style="background: rgba(15, 23, 42, 0.35); border-bottom: 1px solid rgba(255, 255, 255, 0.03);">
            <td style="padding: 8px 16px 8px 36px; color: var(--text-muted); font-size: 0.84rem;">
              ${child.name}
            </td>
            ${years.map((y, idx) => `<td style="text-align: right; padding: 8px 16px; font-size: 0.84rem;">${fmtVal(child.vals[idx] || 0)}</td>`).join('')}
          </tr>
        `;
      });
    });

    tbody.innerHTML = html;
  }

  function renderTreasuryChart() {
    const canvas = document.getElementById('chartTreasuryCanvas');
    if (!canvas || !window.Chart) return;

    if (!chartTreasury) {
      const ctx = canvas.getContext('2d');
      chartTreasury = new Chart(ctx, {
        type: 'line',
        data: {
          labels: [],
          datasets: [{
            label: 'Treasury ($)',
            data: [],
            borderColor: '#38bdf8',
            backgroundColor: 'rgba(56, 189, 248, 0.12)',
            fill: true,
            spanGaps: false,
            tension: 0.2,
            borderWidth: 2.2,
            pointRadius: 0
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          animation: false,
          plugins: {
            legend: { display: false },
            tooltip: {
              callbacks: {
                label: function (ctx) {
                  if (ctx.raw === null || ctx.raw === undefined) return '';
                  return `Balance: ${formatMoney(ctx.raw, false)}`;
                }
              }
            }
          },
          scales: {
            x: {
              grid: { color: 'rgba(255, 255, 255, 0.05)' },
              ticks: { color: '#64748b', font: { size: 10 }, maxTicksLimit: 8 }
            },
            y: {
              grid: { color: 'rgba(255, 255, 255, 0.05)' },
              ticks: {
                color: '#64748b',
                font: { size: 10 },
                callback: function (val) { return formatMoney(val, false); }
              }
            }
          }
        }
      });
    }

    if (localTreasuryHistory.length === 0) return;

    const msMap = { '5m': 300000, '15m': 900000, '30m': 1800000, '1h': 3600000 };
    const windowMs = msMap[treasuryHorizon] || 300000;
    const now = Date.now();
    const windowStart = now - windowMs;
    const earliestTime = localTreasuryHistory[0].time;

    // Update Live Status Pill
    const statusPill = document.getElementById('treasuryHistoryStatusPill');
    if (statusPill) {
      const recSecTotal = Math.max(0, Math.round((now - earliestTime) / 1000));
      const m = Math.floor(recSecTotal / 60);
      const s = recSecTotal % 60;
      const timeStr = m > 0 ? `${m}m ${s}s` : `${s}s`;
      const totalPts = localTreasuryHistory.length;
      statusPill.innerHTML = currentLang === 'de'
        ? `💾 <strong>${totalPts} Datenpunkte</strong> (${timeStr} Historie) • Gespeichert in <span style="color:#fff;">telemetry_history.json</span>`
        : `💾 <strong>${totalPts} points</strong> (${timeStr} recorded) • Auto-saved to <span style="color:#fff;">telemetry_history.json</span>`;
    }

    // Generate fixed-time slots across windowMs to maintain true proportional width
    const NUM_SLOTS = 60;
    const slotMs = windowMs / NUM_SLOTS;
    const labels = [];
    const dataPoints = [];

    for (let i = 0; i <= NUM_SLOTS; i++) {
      const t = windowStart + (i * slotMs);

      // Find closest point within reasonable proximity
      let closest = null;
      let minDiff = Infinity;
      for (let j = 0; j < localTreasuryHistory.length; j++) {
        const diff = Math.abs(localTreasuryHistory[j].time - t);
        if (diff < minDiff) {
          minDiff = diff;
          closest = localTreasuryHistory[j];
        }
      }

      // X-Axis Game Calendar Date (USER REQUIREMENT!)
      if (closest && closest.gameDate) {
        labels.push(closest.gameDate);
      } else {
        const d = new Date(t);
        const mm = d.getMinutes().toString().padStart(2, '0');
        const ss = d.getSeconds().toString().padStart(2, '0');
        labels.push(`${mm}:${ss}`);
      }

      if (t < earliestTime - 3000) {
        dataPoints.push(null);
      } else {
        dataPoints.push(closest ? closest.balance : null);
      }
    }

    chartTreasury.data.labels = labels;
    chartTreasury.data.datasets[0].data = dataPoints;

    // Trend coloring
    const inWindow = localTreasuryHistory.filter(p => p.time >= windowStart);
    if (inWindow.length >= 2) {
      const delta = inWindow[inWindow.length - 1].balance - inWindow[0].balance;
      chartTreasury.data.datasets[0].borderColor = delta >= 0 ? '#10b981' : '#f43f5e';
      chartTreasury.data.datasets[0].backgroundColor = delta >= 0 ? 'rgba(16, 185, 129, 0.12)' : 'rgba(244, 63, 94, 0.12)';
    }

    chartTreasury.update('none');
  }

  // ==========================================================================
  // TAB 3: HAUPT-DASHBOARD / EXECUTIVE COCKPIT
  // ==========================================================================
  function renderCockpitCharts(data) {
    if (!window.Chart) return;
    const fin = data.finances || {};
    const pts = (localTreasuryHistory.length > 0) ? localTreasuryHistory : (fin.history || []);
    const netHistory = data.networkHistory || [];

    // Badges
    const badgeBal = document.getElementById('badgeCockpitBalance');
    if (badgeBal) badgeBal.textContent = formatMoney(fin.bankBalance || 0);

    const badgeLoan = document.getElementById('badgeCockpitLoan');
    if (badgeLoan) {
      const loan = fin.loan || 0;
      const interestM = fin.interestPerMonth || Math.round((loan * 0.015) / 12);
      badgeLoan.textContent = `${formatMoney(loan)} (${currentLang === 'de' ? 'Zins' : 'Int'}: ${formatMoney(interestM)}/${currentLang === 'de' ? 'M' : 'mo'})`;
    }

    const badgeUtil = document.getElementById('badgeCockpitUtil');
    if (badgeUtil) badgeUtil.textContent = `${data.overallUtilization || 0}%`;

    if (pts.length === 0) return;

    // Use last 40 data points
    const recentPts = pts.slice(-40);
    const dateLabels = recentPts.map(p => {
      if (p.gameDate) return p.gameDate;
      const d = new Date(p.time);
      return `${d.getMinutes().toString().padStart(2, '0')}:${d.getSeconds().toString().padStart(2, '0')}`;
    });

    // 1. Chart Balance
    const cvsBal = document.getElementById('chartCockpitBalance');
    if (cvsBal) {
      if (!chartCockpitBalance) {
        chartCockpitBalance = new Chart(cvsBal.getContext('2d'), {
          type: 'line',
          data: {
            labels: dateLabels,
            datasets: [{
              label: currentLang === 'de' ? 'Kontostand ($)' : 'Balance ($)',
              data: recentPts.map(p => p.balance),
              borderColor: '#38bdf8',
              backgroundColor: 'rgba(56, 189, 248, 0.12)',
              fill: true,
              tension: 0.25,
              borderWidth: 2,
              pointRadius: 1
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            animation: false,
            plugins: { legend: { display: false } },
            scales: {
              x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#64748b', font: { size: 9 }, maxTicksLimit: 6 } },
              y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#64748b', font: { size: 9 }, callback: v => formatMoney(v) } }
            }
          }
        });
      } else {
        chartCockpitBalance.data.labels = dateLabels;
        chartCockpitBalance.data.datasets[0].label = currentLang === 'de' ? 'Kontostand ($)' : 'Balance ($)';
        chartCockpitBalance.data.datasets[0].data = recentPts.map(p => p.balance);
        const lastBal = recentPts[recentPts.length - 1].balance;
        chartCockpitBalance.data.datasets[0].borderColor = lastBal >= 0 ? '#10b981' : '#f43f5e';
        chartCockpitBalance.data.datasets[0].backgroundColor = lastBal >= 0 ? 'rgba(16, 185, 129, 0.12)' : 'rgba(244, 63, 94, 0.12)';
        chartCockpitBalance.update('none');
      }
    }

    // 2. Chart Loan & Interest
    const cvsLoan = document.getElementById('chartCockpitLoan');
    if (cvsLoan) {
      if (!chartCockpitLoan) {
        chartCockpitLoan = new Chart(cvsLoan.getContext('2d'), {
          type: 'line',
          data: {
            labels: dateLabels,
            datasets: [
              {
                label: currentLang === 'de' ? 'Kredit ($)' : 'Loan ($)',
                data: recentPts.map(p => p.loan || 0),
                borderColor: '#f43f5e',
                backgroundColor: 'rgba(244, 63, 94, 0.08)',
                fill: true,
                tension: 0.2,
                borderWidth: 2,
                pointRadius: 1,
                yAxisID: 'y'
              },
              {
                label: currentLang === 'de' ? 'Zinsen/Monat ($)' : 'Interest/Mo ($)',
                data: recentPts.map(p => p.interest ? Math.round(p.interest / 12) : Math.round((p.loan || 0) * 0.015 / 12)),
                borderColor: '#fbbf24',
                borderDash: [3, 3],
                borderWidth: 1.8,
                pointRadius: 0,
                yAxisID: 'yInterest'
              }
            ]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            animation: false,
            plugins: { legend: { display: true, labels: { color: '#94a3b8', font: { size: 9 } } } },
            scales: {
              x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#64748b', font: { size: 9 }, maxTicksLimit: 6 } },
              y: { position: 'left', grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#f43f5e', font: { size: 9 }, callback: v => formatMoney(v) } },
              yInterest: { position: 'right', grid: { display: false }, ticks: { color: '#fbbf24', font: { size: 9 }, callback: v => formatMoney(v) } }
            }
          }
        });
      } else {
        chartCockpitLoan.data.labels = dateLabels;
        chartCockpitLoan.data.datasets[0].label = currentLang === 'de' ? 'Kredit ($)' : 'Loan ($)';
        chartCockpitLoan.data.datasets[1].label = currentLang === 'de' ? 'Zinsen/Monat ($)' : 'Interest/Mo ($)';
        chartCockpitLoan.data.datasets[0].data = recentPts.map(p => p.loan || 0);
        chartCockpitLoan.data.datasets[1].data = recentPts.map(p => p.interest ? Math.round(p.interest / 12) : Math.round((p.loan || 0) * 0.015 / 12));
        chartCockpitLoan.update('none');
      }
    }

    // 3. Chart Network Utilization
    const cvsUtil = document.getElementById('chartCockpitUtil');
    if (cvsUtil && netHistory.length > 0) {
      const recentNet = netHistory.slice(-40);
      const utilLabels = recentNet.map(p => {
        if (p.gameDate) return p.gameDate;
        const d = new Date(p.time);
        return `${d.getMinutes().toString().padStart(2, '0')}:${d.getSeconds().toString().padStart(2, '0')}`;
      });

      if (!chartCockpitUtil) {
        chartCockpitUtil = new Chart(cvsUtil.getContext('2d'), {
          type: 'line',
          data: {
            labels: utilLabels,
            datasets: [{
              label: currentLang === 'de' ? 'Auslastung %' : 'Utilization %',
              data: recentNet.map(p => p.utilization || 0),
              borderColor: '#a855f7',
              backgroundColor: 'rgba(168, 85, 247, 0.15)',
              fill: true,
              tension: 0.25,
              borderWidth: 2,
              pointRadius: 1
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            animation: false,
            plugins: { legend: { display: false } },
            scales: {
              x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#64748b', font: { size: 9 }, maxTicksLimit: 6 } },
              y: { min: 0, max: 100, grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#64748b', font: { size: 9 }, callback: v => `${v}%` } }
            }
          }
        });
      } else {
        chartCockpitUtil.data.labels = utilLabels;
        chartCockpitUtil.data.datasets[0].label = currentLang === 'de' ? 'Auslastung %' : 'Utilization %';
        chartCockpitUtil.data.datasets[0].data = recentNet.map(p => p.utilization || 0);
        chartCockpitUtil.update('none');
      }
    }
  }

  function toggleTransfersExpand() {
    showAllTransfers = !showAllTransfers;
    if (latestData) renderTransferSuggestions(latestData);
  }

  function toggleTransfersPanel() {
    transfersPanelCollapsed = !transfersPanelCollapsed;
    const body = document.getElementById('transfersPanelBody');
    const icon = document.getElementById('iconTransfersPanelToggle');
    const text = document.getElementById('textTransfersPanelToggle');
    if (body) body.style.display = transfersPanelCollapsed ? 'none' : 'block';
    if (icon) icon.textContent = transfersPanelCollapsed ? '▶' : '▼';
    if (text) text.textContent = transfersPanelCollapsed 
      ? (currentLang === 'de' ? 'Aufklappen' : 'Expand') 
      : (currentLang === 'de' ? 'Einklappen' : 'Collapse');
  }

  function toggleWarehousePanel() {
    warehousePanelCollapsed = !warehousePanelCollapsed;
    const body = document.getElementById('warehouseMonitorBody');
    const icon = document.getElementById('iconWarehousePanelToggle');
    const text = document.getElementById('textWarehousePanelToggle');
    if (body) body.style.display = warehousePanelCollapsed ? 'none' : 'block';
    if (icon) icon.textContent = warehousePanelCollapsed ? '▶' : '▼';
    if (text) text.textContent = warehousePanelCollapsed 
      ? (currentLang === 'de' ? 'Aufklappen' : 'Expand') 
      : (currentLang === 'de' ? 'Einklappen' : 'Collapse');
  }

  function renderTransferSuggestions(data) {
    const container = document.getElementById('transferSuggestionsContainer');
    const expandBar = document.getElementById('transfersExpandBar');
    if (!container) return;

    const suggestions = data.transferSuggestions || [];
    if (suggestions.length === 0) {
      container.innerHTML = `
        <div style="grid-column: 1 / -1; padding: 12px 16px; background: rgba(16, 185, 129, 0.08); border: 1px solid rgba(16, 185, 129, 0.25); border-radius: var(--radius-sm); display: flex; align-items: center; gap: 10px;">
          <span style="font-size: 1.3rem;">✅</span>
          <div>
            <strong style="color: var(--status-emerald); font-size: 0.88rem;">${currentLang === 'de' ? 'Flotten optimal ausbalanciert' : 'Fleets Optimally Balanced'}</strong>
            <div style="font-size: 0.76rem; color: #cbd5e1;">
              ${currentLang === 'de'
                ? 'Aktuell gibt es keine unausgelasteten Spenderlinien mit Stau auf Empfängerlinien ($0 Investition nötig).'
                : 'Currently no underutilized donor lines matching congested receiver lines ($0 investment needed).'}
            </div>
          </div>
        </div>
      `;
      if (expandBar) expandBar.style.display = 'none';
      return;
    }

    const displayList = showAllTransfers ? suggestions : suggestions.slice(0, 2);

    container.innerHTML = displayList.map(s => `
      <div class="panel-box" style="padding: 10px 14px; border-left: 3px solid ${s.urgency === 'HIGH' ? 'var(--status-rose)' : 'var(--status-amber)'}; background: rgba(15, 23, 42, 0.9);">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px; flex-wrap: wrap; gap: 6px;">
          <strong style="color: #fff; font-size: 0.88rem;">💡 ${escapeHtml(currentLang === 'de' ? s.title : (s.titleEn || translateServerText(s.title)))}</strong>
          <span class="badge" style="background: rgba(16, 185, 129, 0.2); color: var(--status-emerald); border: 1px solid rgba(16, 185, 129, 0.35); font-weight: 700; font-size: 0.7rem;">
            ${currentLang === 'de' ? '$0 Investition' : '$0 Investment'}
          </span>
        </div>
        <div style="font-size: 0.78rem; color: #cbd5e1; line-height: 1.35; margin-bottom: 6px;">
          ${escapeHtml(currentLang === 'de' ? s.reason : (s.reasonEn || translateServerText(s.reason)))}
        </div>
        <div style="display: flex; justify-content: space-between; align-items: center; background: rgba(0,0,0,0.35); padding: 6px 10px; border-radius: 4px; font-size: 0.74rem; flex-wrap: wrap; gap: 6px;">
          <span style="color: var(--status-emerald); font-weight: 600;">✨ ${escapeHtml(currentLang === 'de' ? s.benefit : (s.benefitEn || translateServerText(s.benefit)))}</span>
          <div style="display: flex; gap: 6px; align-items: center;">
            <button class="btn btn-sm btn-primary" style="font-size: 0.72rem; padding: 3px 10px; background: linear-gradient(135deg, rgba(16, 185, 129, 0.3), rgba(16, 185, 129, 0.15)); border-color: rgba(16, 185, 129, 0.4); color: #34d399;" onclick="window.dashboard.executeTransfer(${s.fromLineId}, ${s.toLineId}, ${s.vehicleId || 'null'}, '${escapeHtml(s.fromLineName)}', '${escapeHtml(s.toLineName)}')">
              🔁 ${currentLang === 'de' ? 'Jetzt umverteilen ($0)' : 'Reassign ($0)'}
            </button>
            <button class="btn btn-glass" style="font-size: 0.72rem; padding: 2px 7px;" onclick="window.dashboard.openRouteDetails(${s.fromLineId})">
              ${currentLang === 'de' ? 'Linie ➔' : 'Route ➔'}
            </button>
          </div>
        </div>
      </div>
    `).join('');

    if (expandBar) {
      if (suggestions.length > 2) {
        expandBar.style.display = 'block';
        if (!showAllTransfers) {
          expandBar.innerHTML = `
            <button class="btn btn-sm btn-glass" onclick="window.dashboard.toggleTransfersExpand()" style="padding: 6px 18px; font-size: 0.8rem; font-weight: 700; color: var(--status-emerald); border: 1px solid rgba(16, 185, 129, 0.4); background: rgba(16, 185, 129, 0.1); cursor: pointer;">
              <span>▼ ${currentLang === 'de' ? `Weitere ${suggestions.length - 2} Fahrzeug-Verschiebungen anzeigen (Alle ${suggestions.length})` : `Show ${suggestions.length - 2} more suggestions (All ${suggestions.length})`}</span>
            </button>
          `;
        } else {
          expandBar.innerHTML = `
            <button class="btn btn-sm btn-glass" onclick="window.dashboard.toggleTransfersExpand()" style="padding: 6px 18px; font-size: 0.8rem; font-weight: 700; color: #94a3b8; border: 1px solid var(--border-glass); cursor: pointer;">
              <span>▲ ${currentLang === 'de' ? 'Auf Top 2 reduzieren' : 'Collapse to Top 2'}</span>
            </button>
          `;
        }
      } else {
        expandBar.style.display = 'none';
      }
    }
  }

  function renderWarehouseMonitor(data) {
    const tbody = document.getElementById('warehouseTableBody');
    if (!tbody) return;

    let stations = data.stations || [];
    const countBadge = document.getElementById('badgeWarehouseCount');
    if (countBadge) countBadge.textContent = stations.length;

    // Filter by type / status
    if (warehouseFilter === 'OVERFLOW') {
      stations = stations.filter(s => s.status === 'OVERFLOW');
    } else if (warehouseFilter === 'UNDERUTILIZED') {
      stations = stations.filter(s => s.status === 'UNDERUTILIZED');
    } else if (warehouseFilter === 'CARGO') {
      stations = stations.filter(s => s.isCargo);
    }

    // Filter by search
    if (warehouseSearchQuery) {
      const q = warehouseSearchQuery.toLowerCase();
      stations = stations.filter(s => (s.name && s.name.toLowerCase().includes(q)) || (s.town && s.town.toLowerCase().includes(q)));
    }

    if (stations.length === 0) {
      tbody.innerHTML = `<tr><td colspan="6" style="text-align: center; padding: 30px; color: var(--text-dim);">${currentLang === 'de' ? 'Keine Stationen/Warenhäuser für diesen Filter gefunden.' : 'No stations found.'}</td></tr>`;
      return;
    }

    tbody.innerHTML = stations.map(s => {
      const isPax = s.isPax;
      const typeBadge = isPax
        ? `<span class="badge" style="background: rgba(6,182,212,0.15); color: var(--accent-cyan);">👥 ${currentLang === 'de' ? 'Personen' : 'Passenger'}</span>`
        : `<span class="badge" style="background: rgba(168,85,247,0.15); color: #d8b4fe;">📦 ${currentLang === 'de' ? 'Warenhaus' : 'Warehouse'}</span>`;

      let statBadge = '';
      if (s.status === 'OVERFLOW') {
        statBadge = `<span class="badge" style="background: rgba(244,63,94,0.2); color: var(--status-rose); border: 1px solid rgba(244,63,94,0.4); font-weight: 700;">🔴 ${currentLang === 'de' ? 'ZU KLEIN (Stau!)' : 'TOO SMALL (Congested!)'}</span>`;
      } else if (s.status === 'BUSY') {
        statBadge = `<span class="badge" style="background: rgba(245,158,11,0.2); color: var(--status-amber); border: 1px solid rgba(245,158,11,0.4); font-weight: 700;">🟡 ${currentLang === 'de' ? 'Hohe Auslastung' : 'High Load'}</span>`;
      } else if (s.status === 'UNDERUTILIZED') {
        statBadge = `<span class="badge" style="background: rgba(148,163,184,0.15); color: #94a3b8; border: 1px solid rgba(148,163,184,0.3);">🟢 ${currentLang === 'de' ? 'ZU GROSS (Geringer Durchsatz)' : 'OVERSIZED (Low Throughput)'}</span>`;
      } else {
        statBadge = `<span class="badge" style="background: rgba(16,185,129,0.15); color: var(--status-emerald); border: 1px solid rgba(16,185,129,0.3);">⚖️ Optimal</span>`;
      }

      const linesStr = (s.lines && s.lines.length > 0) ? s.lines.join(', ') : (currentLang === 'de' ? 'Keine' : 'None');

      return `
        <tr style="background: rgba(15, 23, 42, 0.35); border-bottom: 1px solid rgba(255, 255, 255, 0.04);">
          <td style="padding: 9px 14px; font-weight: 600; color: #fff;">
            ${escapeHtml(translateServerText(s.name))}
            ${s.town ? `<div style="font-size: 0.72rem; color: var(--text-dim); font-weight: normal;">📍 ${escapeHtml(s.town)}</div>` : ''}
          </td>
          <td style="padding: 9px 14px;">${typeBadge}</td>
          <td style="padding: 9px 14px; text-align: right; font-family: var(--font-mono); font-weight: 700; color: ${s.liveWaiting >= 40 ? 'var(--status-rose)' : (s.liveWaiting >= 15 ? 'var(--status-amber)' : '#fff')};">
            ${(s.liveWaiting || 0).toLocaleString()} ${isPax ? 'Pax' : (currentLang === 'de' ? 'Fracht' : 'Cargo')}
          </td>
          <td style="padding: 9px 14px; text-align: right; font-family: var(--font-mono); color: var(--text-muted);">
            ${(s.avgWaiting5m || 0).toLocaleString()}
          </td>
          <td style="padding: 9px 14px; text-align: center;">${statBadge}</td>
          <td style="padding: 9px 14px; font-size: 0.76rem; color: var(--text-muted); max-width: 250px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${escapeHtml(linesStr)}">
            ${escapeHtml(linesStr)}
          </td>
        </tr>
      `;
    }).join('');
  }

  function toggleWarningsExpand() {
    showAllWarnings = !showAllWarnings;
    if (latestData) renderCockpitView(latestData);
  }

  function toggleWarningsPanel() {
    warningsPanelCollapsed = !warningsPanelCollapsed;
    const body = document.getElementById('operativeWarningsBody');
    const icon = document.getElementById('iconWarningsPanelToggle');
    const text = document.getElementById('textWarningsPanelToggle');
    if (body) {
      body.style.display = warningsPanelCollapsed ? 'none' : 'block';
    }
    if (icon) {
      icon.textContent = warningsPanelCollapsed ? '▶' : '▼';
    }
    if (text) {
      text.textContent = warningsPanelCollapsed 
        ? (currentLang === 'de' ? 'Aufklappen' : 'Expand') 
        : (currentLang === 'de' ? 'Einklappen' : 'Collapse');
    }
  }

  function renderExecutiveTrendAnalysis(data) {
    const listGainers = document.getElementById('listTrendGainers');
    const listDecliners = document.getElementById('listTrendDecliners');
    if (!listGainers || !listDecliners) return;

    const allLines = data.lines || [];
    if (allLines.length === 0) {
      listGainers.innerHTML = `<div style="color: var(--text-dim); text-align: center; padding: 18px; font-size: 0.82rem;">${currentLang === 'de' ? 'Keine Liniendaten verfügbar.' : 'No line data available.'}</div>`;
      listDecliners.innerHTML = `<div style="color: var(--text-dim); text-align: center; padding: 18px; font-size: 0.82rem;">${currentLang === 'de' ? 'Keine Liniendaten verfügbar.' : 'No line data available.'}</div>`;
      return;
    }

    const gainers = [];
    const decliners = [];
    let stableCount = 0;

    allLines.forEach(l => {
      // 1. Current / Recent Cashflow
      const recentCash = (l.avg1m && l.avg1m.cashflow !== undefined) ? l.avg1m.cashflow : (l.cashflow60s || 0);

      // 2. Baseline Cashflow (Multi-window established baseline: 5m rolling or session average)
      let baselineCash = recentCash;
      if (l.avg5m && l.avg5m.samples >= 6 && l.avg5m.cashflow !== undefined) {
        baselineCash = l.avg5m.cashflow;
      } else if (l.avgSession && l.avgSession.samples >= 6 && l.avgSession.cashflow !== undefined) {
        baselineCash = l.avgSession.cashflow;
      } else if (l.lineAvgPerYear) {
        baselineCash = Math.round(l.lineAvgPerYear / 525600 * 60);
      }

      // 3. Absolute & Relative Change
      const deltaCash = recentCash - baselineCash;
      let pctCash = 0;
      if (Math.abs(baselineCash) > 1000) {
        pctCash = Math.round((deltaCash / Math.abs(baselineCash)) * 100);
      } else if (Math.abs(recentCash) > 1000) {
        pctCash = recentCash > 0 ? 100 : -100;
      }

      // 4. Utilization Shift
      const curUtil = l.avgUtil60s !== undefined ? l.avgUtil60s : (l.utilization || 0);
      let baseUtil = curUtil;
      if (l.avg5m && l.avg5m.samples >= 6 && l.avg5m.util !== undefined) {
        baseUtil = l.avg5m.util;
      } else if (l.avgSession && l.avgSession.samples >= 6 && l.avgSession.util !== undefined) {
        baseUtil = l.avgSession.util;
      }
      const deltaUtil = curUtil - baseUtil;

      // 5. Backlog
      const waiting = l.totalWaiting || 0;

      // SIGNIFICANCE THRESHOLD FILTER:
      // Filter out small oscillations (<20% or small dollar amounts) so only REAL, strong shifts appear!
      const isStrongGainer = 
        (pctCash >= 20 && deltaCash >= 25000) || // Significant cash surge
        (baselineCash <= -10000 && recentCash >= 15000) || // Turnaround from loss into profit
        (deltaUtil >= 20 && curUtil >= 55 && recentCash > 0); // Large utilization surge with profit

      const isStrongDecliner =
        (pctCash <= -20 && deltaCash <= -25000) || // Significant cash drop
        (baselineCash >= 15000 && recentCash <= -5000) || // Margin collapse into the red
        (deltaUtil <= -25 && curUtil <= 30) || // Demand drop / Ghost line
        (waiting >= 60 && waiting > (l.avgWaiting5m || 20) * 1.5 && (l.avgSpeed60s === 0 || curUtil > 90)); // Bottleneck surge

      if (isStrongGainer && !isStrongDecliner) {
        let badgeText = `▲ +${Math.max(1, pctCash)}% ${currentLang === 'de' ? 'GEWINN' : 'GAIN'}`;
        let reason = '';
        if (baselineCash <= -10000 && recentCash >= 15000) {
          badgeText = currentLang === 'de' ? '🔄 TURNAROUND' : '🔄 TURNAROUND';
          reason = currentLang === 'de'
            ? `Turnaround geglückt: Linie hat die Verlustzone (${formatMoney(baselineCash)}/m) verlassen und erzielt jetzt satten Gewinn (${formatMoney(recentCash)}/m).`
            : `Turnaround: Route left deficit territory (${formatMoney(baselineCash)}/m) and generates solid profit (${formatMoney(recentCash)}/m).`;
        } else if (deltaUtil >= 20) {
          badgeText = currentLang === 'de' ? '🔥 NACHFRAGE-BOOM' : '🔥 DEMAND SURGE';
          reason = currentLang === 'de'
            ? `Auslastungs-Sprung: Flottennutzung stieg um +${deltaUtil}% auf ${curUtil}%. Hoher Durchsatz bei stabiler Taktung.`
            : `Utilization surge: Fleet usage jumped by +${deltaUtil}% to ${curUtil}%. Strong throughput.`;
        } else {
          reason = currentLang === 'de'
            ? `Starker Cashflow-Sprung: Erlöse liegen ${formatMoney(deltaCash, true)}/m über dem etablierten 5m-Basisschnitt (+${pctCash}%).`
            : `Strong cashflow breakout: Revenue is ${formatMoney(deltaCash, true)}/m above established 5m baseline (+${pctCash}%).`;
        }

        gainers.push({
          line: l,
          recentCash,
          baselineCash,
          deltaCash,
          pctCash,
          curUtil,
          baseUtil,
          deltaUtil,
          badgeText,
          reason
        });
      } else if (isStrongDecliner) {
        let badgeText = `▼ ${pctCash}% ${currentLang === 'de' ? 'EINBRUCH' : 'DROP'}`;
        let reason = '';
        if (baselineCash >= 15000 && recentCash <= -5000) {
          badgeText = currentLang === 'de' ? '🚨 MARGENKOLLAPS' : '🚨 MARGIN COLLAPSE';
          reason = currentLang === 'de'
            ? `Margenkollaps: Linie rutschte von zuvor ${formatMoney(baselineCash)}/m in den Verlust (${formatMoney(recentCash)}/m). Sofort prüfen!`
            : `Margin collapse: Route slipped from previously ${formatMoney(baselineCash)}/m into the red (${formatMoney(recentCash)}/m). Action required!`;
        } else if (waiting >= 60) {
          badgeText = currentLang === 'de' ? '📦 STAU-SURGE' : '📦 BOTTLENECK';
          reason = currentLang === 'de'
            ? `Stau-Explosion: ${waiting} Einheiten warten an Stationen. Abtransport stockt (${l.carrierCategory || 'Linie'}).`
            : `Congestion surge: ${waiting} units waiting at stations. Transport delay detected.`;
        } else if (deltaUtil <= -25) {
          badgeText = currentLang === 'de' ? '📉 NACHFRAGE-TIEF' : '📉 DEMAND CRASH';
          reason = currentLang === 'de'
            ? `Auslastungseinbruch um ${deltaUtil}% auf nur noch ${curUtil}%. Leerfahrten vermeiden & Fuhrpark prüfen.`
            : `Utilization crash by ${deltaUtil}% down to ${curUtil}%. Avoid empty runs & check vehicles.`;
        } else {
          reason = currentLang === 'de'
            ? `Spürbarer Erlöseinbruch: Cashflow fiel um ${formatMoney(deltaCash)}/m gegenüber der 5m-Basis (${pctCash}%).`
            : `Noticeable revenue drop: Cashflow fell by ${formatMoney(deltaCash)}/m compared to 5m baseline (${pctCash}%).`;
        }

        decliners.push({
          line: l,
          recentCash,
          baselineCash,
          deltaCash,
          pctCash,
          curUtil,
          baseUtil,
          deltaUtil,
          badgeText,
          reason
        });
      } else {
        stableCount++;
      }
    });

    // Sort Gainers by highest absolute improvement
    gainers.sort((a, b) => b.deltaCash - a.deltaCash);
    // Sort Decliners by worst drop
    decliners.sort((a, b) => a.deltaCash - b.deltaCash);

    // Update Pulse Pills
    const pillG = document.getElementById('pillGainersCount');
    if (pillG) pillG.textContent = `🚀 ${gainers.length} ${currentLang === 'de' ? 'Aufsteiger' : (gainers.length === 1 ? 'Gainer' : 'Gainers')}`;

    const pillD = document.getElementById('pillDeclinersCount');
    if (pillD) pillD.textContent = `🔻 ${decliners.length} ${currentLang === 'de' ? 'Absteiger' : (decliners.length === 1 ? 'Decliner' : 'Decliners')}`;

    const pillS = document.getElementById('pillStableCount');
    if (pillS) pillS.textContent = `⚖️ ${stableCount} ${currentLang === 'de' ? 'Stabil im Plan' : 'Stable'}`;

    const statusTxt = document.getElementById('trendAnalysisStatusText');
    if (statusTxt) {
      if (decliners.length > 0) {
        statusTxt.innerHTML = `<span style="color: var(--status-rose); font-weight: 700;">⚠️ ${decliners.length} ${currentLang === 'de' ? 'Linien mit starkem Einbruch erfordern Beachtung' : 'routes with severe decline require attention'}</span>`;
      } else if (gainers.length > 0) {
        statusTxt.innerHTML = `<span style="color: var(--status-emerald); font-weight: 700;">✨ ${gainers.length} ${currentLang === 'de' ? 'Linien im dynamischen Aufschwung' : 'routes in strong upward trend'}</span>`;
      } else {
        statusTxt.innerHTML = `<span style="color: #38bdf8; font-weight: 600;">✓ ${currentLang === 'de' ? 'Netzwerk balanciert: Alle Linien im gewohnten Schwankungsbereich (±20%)' : 'Network balanced: All routes within normal band'}</span>`;
      }
    }

    const badgeGCount = document.getElementById('badgeGainerListCount');
    if (badgeGCount) badgeGCount.textContent = `${gainers.length} ${currentLang === 'de' ? 'Linien' : 'routes'}`;

    const badgeDCount = document.getElementById('badgeDeclinerListCount');
    if (badgeDCount) badgeDCount.textContent = `${decliners.length} ${currentLang === 'de' ? 'Linien' : 'routes'}`;

    // Render Gainers List (Top 3)
    if (gainers.length === 0) {
      listGainers.innerHTML = `
        <div style="background: rgba(15, 23, 42, 0.4); border: 1px dashed rgba(255, 255, 255, 0.1); border-radius: var(--radius-sm); padding: 12px; text-align: center; color: var(--text-dim); font-size: 0.78rem;">
          ${currentLang === 'de' ? 'Aktuell keine extremen Gewinnsprünge über der 20%-Signalschwelle.' : 'No major upward breakouts right now.'}
        </div>
      `;
    } else {
      listGainers.innerHTML = gainers.slice(0, 3).map(g => {
        const l = g.line;
        return `
          <div class="trend-item-card gain" onclick="window.dashboard.openRouteDetails(${l.id})">
            <div class="trend-item-header">
              <div style="display: flex; align-items: center; gap: 6px; min-width: 0; overflow: hidden;">
                <span class="trend-badge-delta gain">${g.badgeText}</span>
                <span class="trend-item-name" title="${escapeHtml(l.name)}">${escapeHtml(l.name)}</span>
                <span style="font-size: 0.7rem; color: var(--text-dim); font-family: var(--font-mono); white-space: nowrap;">(${l.vehicleCount || 0} ${currentLang === 'de' ? 'Fzg' : 'units'})</span>
              </div>
              <div style="font-family: var(--font-mono); font-weight: 700; color: var(--status-emerald); font-size: 0.82rem; white-space: nowrap;">
                ${formatMoney(g.recentCash, true)}/m
              </div>
            </div>

            <div class="trend-item-metrics">
              <span style="color: var(--text-dim);">5m Base: <strong style="color: #cbd5e1;">${formatMoney(g.baselineCash, true)}/m</strong></span>
              <span style="color: var(--text-dim);">${currentLang === 'de' ? 'Last' : 'Load'}: <strong style="color: ${g.curUtil >= 65 ? 'var(--status-emerald)' : '#cbd5e1'};">${g.curUtil}% (${g.deltaUtil >= 0 ? '+' : ''}${g.deltaUtil}%)</strong></span>
            </div>

            <div class="trend-item-reason" title="${escapeHtml(g.reason)}">
              💡 ${escapeHtml(g.reason)}
            </div>
          </div>
        `;
      }).join('');
    }

    // Render Decliners List (Top 3)
    if (decliners.length === 0) {
      listDecliners.innerHTML = `
        <div style="background: rgba(16, 185, 129, 0.06); border: 1px solid rgba(16, 185, 129, 0.25); border-radius: var(--radius-sm); padding: 12px; text-align: center; color: var(--status-emerald); font-size: 0.78rem;">
          🌟 ${currentLang === 'de' ? 'Ausgezeichnet! Keine Linien mit kritischem Verfall.' : 'No routes experiencing severe decline.'}
        </div>
      `;
    } else {
      listDecliners.innerHTML = decliners.slice(0, 3).map(d => {
        const l = d.line;
        return `
          <div class="trend-item-card loss" onclick="window.dashboard.openRouteDetails(${l.id})">
            <div class="trend-item-header">
              <div style="display: flex; align-items: center; gap: 6px; min-width: 0; overflow: hidden;">
                <span class="trend-badge-delta loss">${d.badgeText}</span>
                <span class="trend-item-name" title="${escapeHtml(l.name)}">${escapeHtml(l.name)}</span>
                <span style="font-size: 0.7rem; color: var(--text-dim); font-family: var(--font-mono); white-space: nowrap;">(${l.vehicleCount || 0} ${currentLang === 'de' ? 'Fzg' : 'units'})</span>
              </div>
              <div style="font-family: var(--font-mono); font-weight: 700; color: ${d.recentCash >= 0 ? 'var(--status-emerald)' : 'var(--status-rose)'}; font-size: 0.82rem; white-space: nowrap;">
                ${formatMoney(d.recentCash, true)}/m
              </div>
            </div>

            <div class="trend-item-metrics">
              <span style="color: var(--text-dim);">5m Base: <strong style="color: #cbd5e1;">${formatMoney(d.baselineCash, true)}/m</strong></span>
              <span style="color: var(--text-dim);">${currentLang === 'de' ? 'Last' : 'Load'}: <strong style="color: ${d.curUtil <= 30 ? 'var(--status-rose)' : '#cbd5e1'};">${d.curUtil}% (${d.deltaUtil >= 0 ? '+' : ''}${d.deltaUtil}%)</strong></span>
            </div>

            <div class="trend-item-reason" title="${escapeHtml(d.reason)}">
              ⚠️ ${escapeHtml(d.reason)}
            </div>
          </div>
        `;
      }).join('');
    }
  }

  function renderCockpitView(data) {
    renderCockpitCharts(data);
    renderExecutiveTrendAnalysis(data);
    renderWarehouseMonitor(data);
    renderTransferSuggestions(data);

    function getLineCashByUnit(l) {
      if (selectedUnit === 'year') {
        const val = (l.lineAvgPerYear || (l.sessionTotalCashflow ? 0 : Math.round((l.cashflow60s || 0) * 525600 / 60)));
        return { val, formatted: `${formatMoney(val, true)}${currentLang === 'de' ? '/J' : '/yr'}` };
      }
      if (selectedUnit === 'month') {
        const val = (l.lineAvgPerMonth || (l.sessionTotalCashflow ? 0 : Math.round((l.cashflow60s || 0) * 43800 / 60)));
        return { val, formatted: `${formatMoney(val, true)}${currentLang === 'de' ? '/M' : '/mo'}` };
      }
      if (selectedUnit === 'day') {
        const val = (l.lineAvgPerDay || (l.sessionTotalCashflow ? 0 : Math.round((l.cashflow60s || 0) * 1440 / 60)));
        return { val, formatted: `${formatMoney(val, true)}${currentLang === 'de' ? '/T' : '/d'}` };
      }
      return { val: l.cashflow60s || 0, formatted: `${formatMoney(l.cashflow60s || 0, true)}/m` };
    }

    const allLines = data.lines || [];

    const listTop = document.getElementById('listTopEarners');
    if (listTop) {
      const earners = allLines.filter(l => getLineCashByUnit(l).val > 0)
        .sort((a, b) => getLineCashByUnit(b).val - getLineCashByUnit(a).val)
        .slice(0, 5);

      if (earners.length === 0) {
        listTop.innerHTML = `<div style="color: var(--text-dim); text-align: center; padding: 20px;">${currentLang === 'de' ? 'Keine Linien im Plus.' : 'No profitable lines.'}</div>`;
      } else {
        listTop.innerHTML = earners.map((l, i) => {
          const cash = getLineCashByUnit(l);
          return `
          <div class="rank-item" onclick="window.dashboard.openRouteDetails(${l.id})">
            <span class="rank-pos ${i === 0 ? 'gold' : ''}">#${i + 1}</span>
            <div class="rank-info">
              <div class="rank-name">${escapeHtml(l.name)}</div>
              <div class="rank-sub">${l.carrierCategory} • ${l.vehicleCount} units • Util: ${l.avgUtil60s || l.utilization || 0}%</div>
            </div>
            <div class="rank-val" style="color: var(--status-emerald);">${cash.formatted}</div>
          </div>
        `;
        }).join('');
      }
    }

    const listFlop = document.getElementById('listTopLosers');
    if (listFlop) {
      const losers = allLines.filter(l => getLineCashByUnit(l).val < 0)
        .sort((a, b) => getLineCashByUnit(a).val - getLineCashByUnit(b).val)
        .slice(0, 5);

      if (losers.length === 0) {
        listFlop.innerHTML = `<div style="color: var(--text-dim); text-align: center; padding: 20px;">${currentLang === 'de' ? 'Keine Verlustlinien.' : 'No losing lines.'}</div>`;
      } else {
        listFlop.innerHTML = losers.map((l, i) => {
          const cash = getLineCashByUnit(l);
          return `
          <div class="rank-item" onclick="window.dashboard.openRouteDetails(${l.id})">
            <span class="rank-pos" style="background: rgba(244, 63, 94, 0.2); color: var(--status-rose);">#${i + 1}</span>
            <div class="rank-info">
              <div class="rank-name">${escapeHtml(l.name)}</div>
              <div class="rank-sub">${l.carrierCategory} • Util: ${l.avgUtil60s || l.utilization || 0}%</div>
            </div>
            <div class="rank-val" style="color: var(--status-rose);">${cash.formatted}</div>
          </div>
        `;
        }).join('');
      }
    }

    const probContainer = document.getElementById('problemLinesContainer');
    if (probContainer) {
      let problems = data.problemLines || [];

      // Update City Filter Dropdown options
      const citySelect = document.getElementById('warnCitySelect');
      if (citySelect) {
        const allTowns = new Set();
        (data.lines || []).forEach(l => (l.towns || []).forEach(t => allTowns.add(t)));
        const sortedTowns = Array.from(allTowns).sort();
        const curSelected = warnCityFilter;
        citySelect.innerHTML = `<option value="ALL">🏙️ ${currentLang === 'de' ? 'Alle Städte' : 'All Cities'}</option>` +
          sortedTowns.map(t => `<option value="${escapeHtml(t)}" ${t === curSelected ? 'selected' : ''}>${escapeHtml(t)}</option>`).join('');
      }

      // Filter by Type (Cargo / Pax)
      const lineIsPax = (l) => (l.vehicleAdvice ? !!l.vehicleAdvice.isPax : (!!l.isOpnv || l.carrierCategory === 'ROAD_PERSON'));
      if (warnTypeFilter === 'PAX') {
        problems = problems.filter(l => lineIsPax(l));
      } else if (warnTypeFilter === 'CARGO') {
        problems = problems.filter(l => !lineIsPax(l));
      }

      // Filter by City
      if (warnCityFilter !== 'ALL') {
        problems = problems.filter(l => (l.towns || []).includes(warnCityFilter));
      }

      const badgeProb = document.getElementById('badgeProblemCount');
      if (badgeProb) badgeProb.textContent = problems.length;

      const expandBar = document.getElementById('warningsExpandBar');

      if (problems.length === 0) {
        probContainer.innerHTML = `<div style="color: var(--text-dim); text-align: center; padding: 20px; grid-column: 1 / -1;">${currentLang === 'de' ? 'Keine Engpässe für diesen Filter.' : 'No bottlenecks found matching active filters.'}</div>`;
        if (expandBar) expandBar.style.display = 'none';
      } else {
        const displayProblems = showAllWarnings ? problems : problems.slice(0, 3);
        probContainer.innerHTML = displayProblems.map(l => {
          const recText = currentLang === 'de' ? l.recommendation : (l.recommendationEn || l.recommendation);
          const statText = currentLang === 'de' ? l.statusText : (l.statusTextEn || l.statusText);
          return `
            <div class="problem-card ${l.statusLevel || 'warn'}" onclick="window.dashboard.openRouteDetails(${l.id})">
              <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 8px;">
                <strong style="color: #fff; font-size: 0.92rem; line-height: 1.25;">${escapeHtml(l.name)}</strong>
                <span class="badge-state ${l.statusLevel || 'warn'}">${statText}</span>
              </div>
              <div style="display: flex; justify-content: space-between; font-size: 0.74rem; color: var(--text-muted); font-family: var(--font-mono); margin-top: 2px;">
                <span>${l.carrierCategory || l.carrier} • ${l.vehicleCount} ${currentLang === 'de' ? 'Fzg' : 'units'}</span>
                <span style="color: ${l.cashflow60s >= 0 ? 'var(--status-emerald)' : 'var(--status-rose)'}; font-weight: 700;">${formatMoney(l.cashflow60s, true)}/m</span>
              </div>
              <div style="font-size: 0.78rem; color: #cbd5e1; background: rgba(0,0,0,0.3); padding: 6px 10px; border-radius: 4px; line-height: 1.35; margin-top: 4px;">
                💡 ${escapeHtml(recText || 'Check route configuration')}
              </div>
            </div>
          `;
        }).join('');

        if (expandBar) {
          if (problems.length > 3) {
            expandBar.style.display = 'block';
            if (!showAllWarnings) {
              expandBar.innerHTML = `
                <button class="btn btn-sm btn-glass" onclick="window.dashboard.toggleWarningsExpand()" style="padding: 5px 16px; font-size: 0.8rem; font-weight: 700; color: #f59e0b; border: 1px solid rgba(245, 158, 11, 0.4); background: rgba(245, 158, 11, 0.12); cursor: pointer; transition: all 0.2s;">
                  <span>▼ ${currentLang === 'de' ? `Weitere ${problems.length - 3} Warnungen anzeigen (Alle ${problems.length})` : `Show ${problems.length - 3} more warnings (All ${problems.length})`}</span>
                </button>
              `;
            } else {
              expandBar.innerHTML = `
                <button class="btn btn-sm btn-glass" onclick="window.dashboard.toggleWarningsExpand()" style="padding: 5px 16px; font-size: 0.8rem; font-weight: 700; color: #94a3b8; border: 1px solid var(--border-glass); cursor: pointer; transition: all 0.2s;">
                  <span>▲ ${currentLang === 'de' ? 'Auf Top 3 reduzieren' : 'Collapse to Top 3'}</span>
                </button>
              `;
            }
          } else {
            expandBar.style.display = 'none';
          }
        }
      }
    }
  }

  // ==========================================================================
  // TAB 4: WALL OF CHARTS & TIME-SERIES ANALYTICS (YEAR / MONTH / LIVE)
  // ==========================================================================
  async function renderWallOfCharts(data) {
    if (!window.Chart) return;

    // Ensure starting state is always ALL lines if not explicitly focused
    if (!wallLineFocusId) wallLineFocusId = 'ALL';

    // Populate Line Focus Dropdown (dynamically filtered by carrier)
    const lineSelect = document.getElementById('wallLineFocusSelect');
    if (lineSelect && data.lines && data.lines.length > 0) {
      const prevVal = wallLineFocusId || 'ALL';
      const carrierLines = (wallCarrierFilter === 'ALL')
        ? [...data.lines]
        : (wallCarrierFilter === 'ROAD')
          ? data.lines.filter(l => (l.carrierCategory === 'ROAD' || String(l.carrier || '').toUpperCase().includes('ROAD') || String(l.carrier || '').toUpperCase().includes('BUS') || String(l.carrier || '').toUpperCase().includes('TRUCK') || String(l.carrier || '').toUpperCase().includes('TRAM')))
          : (wallCarrierFilter === 'RAIL')
            ? data.lines.filter(l => (l.carrierCategory === 'RAIL' || String(l.carrier || '').toUpperCase().includes('RAIL') || String(l.carrier || '').toUpperCase().includes('TRAIN')))
            : data.lines.filter(l => (l.carrierCategory === wallCarrierFilter || String(l.carrier || '').toUpperCase().includes(wallCarrierFilter)));

      const allLabel = wallCarrierFilter === 'ROAD'
        ? (currentLang === 'de' ? '🚚 Alle Straßen-Linien (Lkw & Bus)' : '🚚 All Road Lines (Road & Bus)')
        : (wallCarrierFilter === 'RAIL'
          ? (currentLang === 'de' ? '🚂 Alle Schienen-Linien (Züge)' : '🚂 All Rail Lines (Trains)')
          : (wallCarrierFilter === 'WATER'
            ? (currentLang === 'de' ? '🚢 Alle Schiffs-Linien (Wasser)' : '🚢 All Water Lines (Ships)')
            : (wallCarrierFilter === 'AIR'
              ? (currentLang === 'de' ? '✈️ Alle Flug-Linien (Luft)' : '✈️ All Air Lines (Planes)')
              : (currentLang === 'de' ? '🌟 Alle Linien (Gesamtnetzwerk)' : '🌟 All Lines (Entire Network)'))));

      lineSelect.innerHTML = `<option value="ALL">${allLabel}</option>`;
      const sortedLines = carrierLines.sort((a, b) => a.name.localeCompare(b.name));
      let foundPrev = false;
      for (const l of sortedLines) {
        const opt = document.createElement('option');
        opt.value = l.id.toString();
        opt.textContent = `${l.name} (${l.carrier || 'ROAD'})`;
        if (opt.value === prevVal) foundPrev = true;
        lineSelect.appendChild(opt);
      }
      if (!foundPrev && prevVal !== 'ALL') {
        wallLineFocusId = 'ALL';
      }
      lineSelect.value = wallLineFocusId;
    }

    const btnOpenFocus = document.getElementById('btnOpenFocusedLine');
    if (btnOpenFocus) {
      btnOpenFocus.style.display = (wallLineFocusId && wallLineFocusId !== 'ALL') ? 'inline-flex' : 'none';
    }

    // Fetch analytics data from server endpoint
    let analytics = null;
    try {
      const q = new URLSearchParams({
        groupBy: wallHorizonMode,
        carrier: wallCarrierFilter,
        span: wallSpan
      });
      if (wallLineFocusId && wallLineFocusId !== 'ALL') {
        q.set('lineId', wallLineFocusId);
      }
      const res = await fetch(`/api/analytics/lines-history?${q.toString()}`);
      if (res.ok) {
        analytics = await res.json();
      }
    } catch (e) {
      console.warn('Error fetching analytics history:', e);
    }

    if (!analytics || !analytics.labels || analytics.labels.length === 0) {
      // Fallback from live networkHistory if server hasn't aggregated yet
      const history = data.networkHistory || [];
      const msMap = { '1m': 60000, '5m': 300000, '15m': 900000, '30m': 1800000, '1h': 3600000, 'all': Infinity };
      const maxAge = msMap[wallSpan] || 1800000;
      const now = Date.now();
      const pts = history.filter(p => (now - p.time) <= maxAge);
      const labels = pts.map(p => p.gameDate || new Date(p.time).toLocaleTimeString());
      analytics = {
        labels,
        profit: { all: pts.map(p => p.cashflow || 0), road: pts.map(p => p.cashflow || 0), rail: pts.map(() => 0), land: pts.map(p => p.cashflow || 0), water: pts.map(() => 0), air: pts.map(() => 0) },
        util: { all: pts.map(p => p.utilization || 0), road: pts.map(p => p.utilization || 0), rail: pts.map(() => 0), land: pts.map(p => p.utilization || 0), water: pts.map(() => 0), air: pts.map(() => 0) },
        volume: {
          all: { load: pts.map(p => p.load || 0), capacity: pts.map(p => p.capacity || 0) },
          road: { load: pts.map(p => p.load || 0), capacity: pts.map(p => p.capacity || 0) },
          rail: { load: pts.map(() => 0), capacity: pts.map(() => 0) },
          land: { load: pts.map(p => p.load || 0), capacity: pts.map(p => p.capacity || 0) },
          water: { load: pts.map(() => 0), capacity: pts.map(() => 0) },
          air: { load: pts.map(() => 0), capacity: pts.map(() => 0) },
          load: pts.map(p => p.load || 0),
          capacity: pts.map(p => p.capacity || 0)
        },
        waiting: { all: pts.map(p => p.waiting || 0), road: pts.map(p => p.waiting || 0), rail: pts.map(() => 0), land: pts.map(p => p.waiting || 0), water: pts.map(() => 0), air: pts.map(() => 0) },
        speed: { all: pts.map(p => p.speed || 0), road: pts.map(p => p.speed || 0), rail: pts.map(() => 0), land: pts.map(p => p.speed || 0), water: pts.map(() => 0), air: pts.map(() => 0) },
        topLines: []
      };
    }

    const labels = analytics.labels;

    // Dynamically update header badge with count of years/periods without hardcoded limits
    const badgeYears = document.getElementById('badgeWallYearsCount');
    if (badgeYears && labels && labels.length > 0) {
      if (wallHorizonMode === 'year') {
        badgeYears.textContent = `${labels.length} ${currentLang === 'de' ? 'In-Game Jahre' : 'In-Game Years'} (${wallSpan === 'all' ? (currentLang === 'de' ? 'Unbegrenzt' : 'All') : wallSpan + (currentLang === 'de' ? 'J' : 'Y')})`;
      } else if (wallHorizonMode === 'month') {
        badgeYears.textContent = `${labels.length} ${currentLang === 'de' ? 'In-Game Monate' : 'In-Game Months'}`;
      } else {
        badgeYears.textContent = `${labels.length} Live Ticks`;
      }
    }

    // Update KPI Bar
    const kpiProfitEl = document.getElementById('kpiWallProfit');
    const kpiProfitSubEl = document.getElementById('kpiWallProfitSub');
    const kpiUtilEl = document.getElementById('kpiWallUtil');
    const kpiVolumeEl = document.getElementById('kpiWallVolume');
    const kpiWaitingEl = document.getElementById('kpiWallWaiting');

    if (kpiProfitEl) {
      let curP = 0;
      if (analytics.lineFocus) {
        curP = analytics.lineFocus.profit[analytics.lineFocus.profit.length - 1] || 0;
      } else if (wallCarrierFilter === 'ROAD') {
        const arr = analytics.profit.road || analytics.profit.land || [];
        curP = arr[arr.length - 1] || 0;
      } else if (wallCarrierFilter === 'RAIL') {
        const arr = analytics.profit.rail || [];
        curP = arr[arr.length - 1] || 0;
      } else if (wallCarrierFilter === 'LAND') {
        curP = (analytics.profit.land && analytics.profit.land[analytics.profit.land.length - 1]) || 0;
      } else if (wallCarrierFilter === 'WATER') {
        curP = (analytics.profit.water && analytics.profit.water[analytics.profit.water.length - 1]) || 0;
      } else if (wallCarrierFilter === 'AIR') {
        curP = (analytics.profit.air && analytics.profit.air[analytics.profit.air.length - 1]) || 0;
      } else {
        curP = (analytics.profit.all && analytics.profit.all[analytics.profit.all.length - 1]) || 0;
      }
      kpiProfitEl.textContent = formatMoney(curP, true) + (wallHorizonMode === 'year' ? (currentLang === 'de' ? '/J' : '/yr') : '/m');
      kpiProfitEl.style.color = curP >= 0 ? 'var(--status-emerald)' : 'var(--status-rose)';
      if (kpiProfitSubEl) {
        kpiProfitSubEl.textContent = wallLineFocusId !== 'ALL'
          ? (analytics.lineFocus ? analytics.lineFocus.name : (currentLang === 'de' ? 'Linie' : 'Line'))
          : (wallCarrierFilter === 'ALL'
            ? (currentLang === 'de' ? 'Alle Träger Saldo' : 'All Carriers Balance')
            : (wallCarrierFilter === 'ROAD' ? (currentLang === 'de' ? 'Straße Saldo (Lkw & Bus)' : 'Road Balance')
              : (wallCarrierFilter === 'RAIL' ? (currentLang === 'de' ? 'Schiene Saldo (Züge)' : 'Rail Balance')
                : (wallCarrierFilter === 'WATER' ? (currentLang === 'de' ? 'Wasser Saldo (Schiffe)' : 'Water Balance')
                  : (currentLang === 'de' ? 'Luft Saldo (Flugzeuge)' : 'Aviation Balance')))));
      }
    }

    if (kpiUtilEl) {
      const uArr = analytics.lineFocus ? analytics.lineFocus.util : (analytics.util[wallCarrierFilter.toLowerCase()] || analytics.util.all);
      const curU = uArr && uArr.length > 0 ? (uArr[uArr.length - 1] || 0) : 0;
      kpiUtilEl.textContent = `${curU}%`;
      kpiUtilEl.style.color = curU >= 65 ? 'var(--status-emerald)' : (curU >= 35 ? 'var(--status-amber)' : 'var(--status-rose)');
    }

    if (kpiVolumeEl) {
      const volCat = analytics.volume[wallCarrierFilter.toLowerCase()] || analytics.volume.all || {};
      const lArr = analytics.lineFocus ? analytics.lineFocus.load : (volCat.load || analytics.volume.load);
      const cArr = analytics.lineFocus ? analytics.lineFocus.capacity : (volCat.capacity || analytics.volume.capacity);
      const curL = lArr && lArr.length > 0 ? (lArr[lArr.length - 1] || 0) : 0;
      const curC = cArr && cArr.length > 0 ? (cArr[cArr.length - 1] || 0) : 0;
      kpiVolumeEl.textContent = `${curL.toLocaleString()} / ${curC.toLocaleString()}`;
    }

    if (kpiWaitingEl) {
      const wArr = analytics.lineFocus ? analytics.lineFocus.waiting : (analytics.waiting[wallCarrierFilter.toLowerCase()] || analytics.waiting.all);
      const curW = wArr && wArr.length > 0 ? (wArr[wArr.length - 1] || 0) : 0;
      kpiWaitingEl.textContent = curW.toLocaleString();
    }

    function getOrCreateChart(chartVar, canvasId, config) {
      if (chartVar) return chartVar;
      const cvs = document.getElementById(canvasId);
      if (!cvs) return null;
      return new Chart(cvs.getContext('2d'), config);
    }

    // =========================================================================
    // Chart 1: Profit / Cashflow über Zeit
    // =========================================================================
    let profitDatasets = [];
    if (analytics.lineFocus) {
      profitDatasets = [{
        label: `${analytics.lineFocus.name} ($)`,
        data: analytics.lineFocus.profit,
        borderColor: '#38bdf8',
        backgroundColor: 'rgba(56, 189, 248, 0.2)',
        fill: true,
        tension: 0.25,
        borderWidth: 2.4,
        pointRadius: labels.length > 50 ? 0 : 3
      }];
    } else if (wallCarrierFilter === 'ROAD') {
      profitDatasets = [
        { label: currentLang === 'de' ? 'Straße Saldo ($)' : 'Road Balance ($)', data: analytics.profit.road || analytics.profit.land || [], borderColor: '#10b981', backgroundColor: 'rgba(16, 185, 129, 0.15)', fill: true, tension: 0.2, borderWidth: 2.4, pointRadius: labels.length > 50 ? 0 : 3 },
        { label: currentLang === 'de' ? 'Gesamtnetz ($)' : 'Network ($)', data: analytics.profit.all, borderColor: '#64748b', borderDash: [4, 4], fill: false, tension: 0.2, borderWidth: 1.5, pointRadius: 0 }
      ];
    } else if (wallCarrierFilter === 'RAIL') {
      profitDatasets = [
        { label: currentLang === 'de' ? 'Schiene Saldo ($)' : 'Rail Balance ($)', data: analytics.profit.rail || [], borderColor: '#8b5cf6', backgroundColor: 'rgba(139, 92, 246, 0.18)', fill: true, tension: 0.2, borderWidth: 2.4, pointRadius: labels.length > 50 ? 0 : 3 },
        { label: currentLang === 'de' ? 'Gesamtnetz ($)' : 'Network ($)', data: analytics.profit.all, borderColor: '#64748b', borderDash: [4, 4], fill: false, tension: 0.2, borderWidth: 1.5, pointRadius: 0 }
      ];
    } else if (wallCarrierFilter === 'WATER') {
      profitDatasets = [
        { label: currentLang === 'de' ? 'Wasser / Schiffe ($)' : 'Water / Ships ($)', data: analytics.profit.water, borderColor: '#06b6d4', backgroundColor: 'rgba(6, 182, 212, 0.2)', fill: true, tension: 0.25, borderWidth: 2.4, pointRadius: labels.length > 50 ? 0 : 3 },
        { label: currentLang === 'de' ? 'Gesamtnetz ($)' : 'Network ($)', data: analytics.profit.all, borderColor: '#64748b', borderDash: [4, 4], fill: false, tension: 0.2, borderWidth: 1.5, pointRadius: 0 }
      ];
    } else if (wallCarrierFilter === 'AIR') {
      profitDatasets = [
        { label: currentLang === 'de' ? 'Luftfahrt ($)' : 'Aviation ($)', data: analytics.profit.air, borderColor: '#f59e0b', backgroundColor: 'rgba(245, 158, 11, 0.2)', fill: true, tension: 0.25, borderWidth: 2.4, pointRadius: labels.length > 50 ? 0 : 3 },
        { label: currentLang === 'de' ? 'Gesamtnetz ($)' : 'Network ($)', data: analytics.profit.all, borderColor: '#64748b', borderDash: [4, 4], fill: false, tension: 0.2, borderWidth: 1.5, pointRadius: 0 }
      ];
    } else {
      profitDatasets = [
        { label: currentLang === 'de' ? 'Alle Linien Gesamt ($)' : 'All Lines Total ($)', data: analytics.profit.all, borderColor: '#38bdf8', backgroundColor: 'rgba(56, 189, 248, 0.12)', fill: true, tension: 0.25, borderWidth: 2.6, pointRadius: labels.length > 50 ? 0 : 3 },
        { label: currentLang === 'de' ? 'Straße (Lkw & Bus)' : 'Road (Truck & Bus)', data: analytics.profit.road || analytics.profit.land || [], borderColor: '#10b981', fill: false, tension: 0.2, borderWidth: 1.8, pointRadius: 0 },
        { label: currentLang === 'de' ? 'Schiene (Züge)' : 'Rail (Trains)', data: analytics.profit.rail || [], borderColor: '#8b5cf6', fill: false, tension: 0.2, borderWidth: 1.8, pointRadius: 0 },
        { label: currentLang === 'de' ? 'Wasser (Schiffe)' : 'Water (Ships)', data: analytics.profit.water, borderColor: '#06b6d4', fill: false, tension: 0.2, borderWidth: 1.8, pointRadius: 0 },
        { label: currentLang === 'de' ? 'Luft (Flugzeuge)' : 'Air (Planes)', data: analytics.profit.air, borderColor: '#f59e0b', fill: false, tension: 0.2, borderWidth: 1.8, pointRadius: 0 }
      ];
    }

    const titleEl = document.getElementById('titleChartWallProfit');
    const subTitleEl = document.getElementById('subChartWallProfit');
    if (titleEl) {
      if (analytics.lineFocus) titleEl.textContent = `${currentLang === 'de' ? 'Gewinn' : 'Profit'}: ${analytics.lineFocus.name}`;
      else if (wallCarrierFilter === 'ALL') titleEl.textContent = currentLang === 'de' ? 'Profit aller Linien & Träger-Aufteilung' : 'All Lines Profit & Carrier Breakdown';
      else if (wallCarrierFilter === 'ROAD') titleEl.textContent = currentLang === 'de' ? 'Profit Straßen-Transport (Lkw & Busse)' : 'Road Transport Profit (Trucks & Buses)';
      else if (wallCarrierFilter === 'RAIL') titleEl.textContent = currentLang === 'de' ? 'Profit Schienen-Transport (Züge)' : 'Rail Transport Profit (Trains)';
      else if (wallCarrierFilter === 'WATER') titleEl.textContent = currentLang === 'de' ? 'Profit Schiffsverkehr (Wasser)' : 'Water Transport Profit (Ships)';
      else if (wallCarrierFilter === 'AIR') titleEl.textContent = currentLang === 'de' ? 'Profit Luftfahrt (Flugzeuge)' : 'Air Transport Profit (Aviation)';
    }
    if (subTitleEl) {
      subTitleEl.textContent = wallHorizonMode === 'year' ? (currentLang === 'de' ? 'Entwicklung über In-Game Jahre' : 'Trend across In-Game Years') : (wallHorizonMode === 'month' ? (currentLang === 'de' ? 'Monatliche Entwicklung' : 'Monthly Trend') : 'Live Ticks');
    }

    chartWallProfit = getOrCreateChart(chartWallProfit, 'chartWallProfit', {
      type: 'line',
      data: { labels, datasets: profitDatasets },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: false,
        plugins: {
          legend: { display: true, labels: { color: '#cbd5e1', font: { size: 10 } } },
          tooltip: {
            callbacks: {
              label: (ctx) => `${ctx.dataset.label}: ${formatMoney(ctx.raw, true)}`
            }
          }
        },
        scales: {
          x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#64748b', font: { size: 10 } } },
          y: {
            grid: { color: 'rgba(255,255,255,0.06)' },
            ticks: { color: '#cbd5e1', font: { size: 10 }, callback: (v) => formatMoney(v) }
          }
        }
      }
    });
    if (chartWallProfit) {
      chartWallProfit.data.labels = labels;
      chartWallProfit.data.datasets = profitDatasets;
      chartWallProfit.update('none');
    }

    // =========================================================================
    // Chart 2: Auslastung (%) über Zeit
    // =========================================================================
    const titleUtilEl = document.getElementById('titleChartWallUtil');
    const subUtilEl = document.getElementById('subChartWallUtil');
    if (titleUtilEl) {
      if (analytics.lineFocus) titleUtilEl.textContent = `${currentLang === 'de' ? 'Auslastung' : 'Utilization'}: ${analytics.lineFocus.name}`;
      else if (wallCarrierFilter === 'ROAD') titleUtilEl.textContent = currentLang === 'de' ? 'Straßen-Auslastung (%) über Zeit' : 'Road Fleet Utilization (%)';
      else if (wallCarrierFilter === 'RAIL') titleUtilEl.textContent = currentLang === 'de' ? 'Schienen-Auslastung (%) über Zeit' : 'Rail Fleet Utilization (%)';
      else if (wallCarrierFilter === 'WATER') titleUtilEl.textContent = currentLang === 'de' ? 'Wasser-Auslastung (%) über Zeit' : 'Water Fleet Utilization (%)';
      else if (wallCarrierFilter === 'AIR') titleUtilEl.textContent = currentLang === 'de' ? 'Luftfahrt-Auslastung (%) über Zeit' : 'Aviation Utilization (%)';
      else titleUtilEl.textContent = currentLang === 'de' ? 'Flotten-Auslastung (%) über Zeit' : 'Fleet Utilization (%)';
    }
    if (subUtilEl) {
      subUtilEl.textContent = wallCarrierFilter === 'ALL'
        ? (currentLang === 'de' ? 'Effizienz nach Trägern (Straße, Schiene, Wasser, Luft & Gesamt)' : 'Efficiency across carriers (Road, Rail, Water, Air & Total)')
        : (currentLang === 'de' ? `Fokus: Träger ${wallCarrierFilter} vs. Gesamtnetz-Referenz` : `Focus: ${wallCarrierFilter} vs Benchmark`);
    }

    let utilDatasets = [];
    if (analytics.lineFocus) {
      utilDatasets = [{
        label: `${analytics.lineFocus.name} (%)`,
        data: analytics.lineFocus.util,
        borderColor: '#10b981',
        backgroundColor: 'rgba(16, 185, 129, 0.2)',
        fill: true,
        tension: 0.25,
        borderWidth: 2.2,
        pointRadius: labels.length > 50 ? 0 : 3
      }];
    } else if (wallCarrierFilter === 'ROAD') {
      utilDatasets = [
        { label: currentLang === 'de' ? 'Straßen-Auslastung (%)' : 'Road Util (%)', data: analytics.util.road || analytics.util.land || [], borderColor: '#10b981', backgroundColor: 'rgba(16, 185, 129, 0.2)', fill: true, tension: 0.25, borderWidth: 2.4, pointRadius: labels.length > 50 ? 0 : 3 },
        { label: currentLang === 'de' ? 'Gesamtnetz-Referenz (%)' : 'Network Benchmark (%)', data: analytics.util.all, borderColor: '#64748b', borderDash: [4, 4], fill: false, tension: 0.2, borderWidth: 1.5, pointRadius: 0 }
      ];
    } else if (wallCarrierFilter === 'RAIL') {
      utilDatasets = [
        { label: currentLang === 'de' ? 'Schienen-Auslastung (%)' : 'Rail Util (%)', data: analytics.util.rail || [], borderColor: '#8b5cf6', backgroundColor: 'rgba(139, 92, 246, 0.2)', fill: true, tension: 0.25, borderWidth: 2.4, pointRadius: labels.length > 50 ? 0 : 3 },
        { label: currentLang === 'de' ? 'Gesamtnetz-Referenz (%)' : 'Network Benchmark (%)', data: analytics.util.all, borderColor: '#64748b', borderDash: [4, 4], fill: false, tension: 0.2, borderWidth: 1.5, pointRadius: 0 }
      ];
    } else if (wallCarrierFilter === 'WATER') {
      utilDatasets = [
        { label: currentLang === 'de' ? 'Wasser-Auslastung (%)' : 'Water Util (%)', data: analytics.util.water, borderColor: '#06b6d4', backgroundColor: 'rgba(6, 182, 212, 0.2)', fill: true, tension: 0.25, borderWidth: 2.4, pointRadius: labels.length > 50 ? 0 : 3 },
        { label: currentLang === 'de' ? 'Gesamtnetz-Referenz (%)' : 'Network Benchmark (%)', data: analytics.util.all, borderColor: '#64748b', borderDash: [4, 4], fill: false, tension: 0.2, borderWidth: 1.5, pointRadius: 0 }
      ];
    } else if (wallCarrierFilter === 'AIR') {
      utilDatasets = [
        { label: currentLang === 'de' ? 'Luftfahrt-Auslastung (%)' : 'Air Util (%)', data: analytics.util.air, borderColor: '#f59e0b', backgroundColor: 'rgba(245, 158, 11, 0.2)', fill: true, tension: 0.25, borderWidth: 2.4, pointRadius: labels.length > 50 ? 0 : 3 },
        { label: currentLang === 'de' ? 'Gesamtnetz-Referenz (%)' : 'Network Benchmark (%)', data: analytics.util.all, borderColor: '#64748b', borderDash: [4, 4], fill: false, tension: 0.2, borderWidth: 1.5, pointRadius: 0 }
      ];
    } else {
      utilDatasets = [
        { label: currentLang === 'de' ? 'Gesamt-Auslastung (%)' : 'Overall Util (%)', data: analytics.util.all, borderColor: '#38bdf8', backgroundColor: 'rgba(56, 189, 248, 0.12)', fill: true, tension: 0.2, borderWidth: 2.2, pointRadius: labels.length > 50 ? 0 : 3 },
        { label: currentLang === 'de' ? 'Straße (%)' : 'Road (%)', data: analytics.util.road || analytics.util.land || [], borderColor: '#10b981', fill: false, tension: 0.2, borderWidth: 1.6, pointRadius: 0 },
        { label: currentLang === 'de' ? 'Schiene (%)' : 'Rail (%)', data: analytics.util.rail || [], borderColor: '#8b5cf6', fill: false, tension: 0.2, borderWidth: 1.6, pointRadius: 0 },
        { label: currentLang === 'de' ? 'Wasser (%)' : 'Water (%)', data: analytics.util.water, borderColor: '#06b6d4', fill: false, tension: 0.2, borderWidth: 1.6, pointRadius: 0 },
        { label: currentLang === 'de' ? 'Luft (%)' : 'Air (%)', data: analytics.util.air, borderColor: '#f59e0b', fill: false, tension: 0.2, borderWidth: 1.6, pointRadius: 0 }
      ];
    }

    chartWallUtil = getOrCreateChart(chartWallUtil, 'chartWallUtil', {
      type: 'line',
      data: { labels, datasets: utilDatasets },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: false,
        plugins: { legend: { display: true, labels: { color: '#cbd5e1', font: { size: 10 } } } },
        scales: {
          x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#64748b', font: { size: 10 } } },
          y: {
            grid: { color: 'rgba(255,255,255,0.06)' },
            min: 0,
            ticks: { color: '#cbd5e1', font: { size: 10 }, callback: (v) => `${v}%` }
          }
        }
      }
    });
    if (chartWallUtil) {
      chartWallUtil.data.labels = labels;
      chartWallUtil.data.datasets = utilDatasets;
      chartWallUtil.update('none');
    }

    // =========================================================================
    // Chart 3: Transportvolumen vs. Kapazität
    // =========================================================================
    const titleVolEl = document.getElementById('titleChartWallVolume');
    const subVolEl = document.getElementById('subChartWallVolume');
    if (titleVolEl) {
      if (analytics.lineFocus) titleVolEl.textContent = `${currentLang === 'de' ? 'Volumen' : 'Volume'}: ${analytics.lineFocus.name}`;
      else if (wallCarrierFilter === 'ROAD') titleVolEl.textContent = currentLang === 'de' ? 'Straßen-Volumen vs. Kapazität' : 'Road Volume vs. Capacity';
      else if (wallCarrierFilter === 'RAIL') titleVolEl.textContent = currentLang === 'de' ? 'Schienen-Volumen vs. Zugkapazität' : 'Rail Volume vs. Capacity';
      else if (wallCarrierFilter === 'WATER') titleVolEl.textContent = currentLang === 'de' ? 'Wasser-Volumen vs. Hafen-Kapazität' : 'Water Volume vs. Capacity';
      else if (wallCarrierFilter === 'AIR') titleVolEl.textContent = currentLang === 'de' ? 'Luft-Volumen vs. Flottenkapazität' : 'Air Volume vs. Capacity';
      else titleVolEl.textContent = currentLang === 'de' ? 'Transportvolumen vs. Kapazität' : 'Transport Volume vs. Capacity';
    }
    if (subVolEl) {
      subVolEl.textContent = wallCarrierFilter === 'ALL'
        ? (currentLang === 'de' ? 'Beförderte Fracht & Passagiere (Gesamtnetz)' : 'Transported Cargo & Passengers (Entire Network)')
        : (currentLang === 'de' ? `Beförderte Einheiten Träger ${wallCarrierFilter}` : `Transported Units for ${wallCarrierFilter}`);
    }

    let volLoad, volCap, volLoadLabel, volCapLabel, volLoadColor, volLoadBg;
    if (analytics.lineFocus) {
      volLoad = analytics.lineFocus.load;
      volCap = analytics.lineFocus.capacity;
      volLoadLabel = `${analytics.lineFocus.name}: ${currentLang === 'de' ? 'Befördert' : 'Transported'}`;
      volCapLabel = `${analytics.lineFocus.name}: ${currentLang === 'de' ? 'Kapazität' : 'Capacity'}`;
      volLoadColor = '#06b6d4';
      volLoadBg = 'rgba(6,182,212,0.18)';
    } else if (wallCarrierFilter === 'ROAD') {
      const vCat = analytics.volume.road || analytics.volume.land || {};
      volLoad = vCat.load || analytics.volume.load;
      volCap = vCat.capacity || analytics.volume.capacity;
      volLoadLabel = currentLang === 'de' ? 'Straße: Beförderte Einheiten' : 'Road: Transported Load';
      volCapLabel = currentLang === 'de' ? 'Straße: Netzkapazität' : 'Road: Network Capacity';
      volLoadColor = '#10b981';
      volLoadBg = 'rgba(16,185,129,0.18)';
    } else if (wallCarrierFilter === 'RAIL') {
      const vCat = analytics.volume.rail || {};
      volLoad = vCat.load || [];
      volCap = vCat.capacity || [];
      volLoadLabel = currentLang === 'de' ? 'Schiene: Beförderte Einheiten' : 'Rail: Transported Load';
      volCapLabel = currentLang === 'de' ? 'Schiene: Zugkapazität' : 'Rail: Train Capacity';
      volLoadColor = '#8b5cf6';
      volLoadBg = 'rgba(139,92,246,0.18)';
    } else if (wallCarrierFilter === 'WATER') {
      const vCat = analytics.volume.water || {};
      volLoad = vCat.load || analytics.volume.load;
      volCap = vCat.capacity || analytics.volume.capacity;
      volLoadLabel = currentLang === 'de' ? 'Wasser: Beförderte Fracht/Pax' : 'Water: Transported Cargo/Pax';
      volCapLabel = currentLang === 'de' ? 'Wasser: Flottenkapazität' : 'Water: Fleet Capacity';
      volLoadColor = '#06b6d4';
      volLoadBg = 'rgba(6,182,212,0.18)';
    } else if (wallCarrierFilter === 'AIR') {
      const vCat = analytics.volume.air || {};
      volLoad = vCat.load || analytics.volume.load;
      volCap = vCat.capacity || analytics.volume.capacity;
      volLoadLabel = currentLang === 'de' ? 'Luft: Fluggäste / Fracht' : 'Air: Transported Cargo/Pax';
      volCapLabel = currentLang === 'de' ? 'Luft: Flottenkapazität' : 'Air: Fleet Capacity';
      volLoadColor = '#f59e0b';
      volLoadBg = 'rgba(245,158,11,0.18)';
    } else {
      const vCat = analytics.volume.all || {};
      volLoad = vCat.load || analytics.volume.load;
      volCap = vCat.capacity || analytics.volume.capacity;
      volLoadLabel = currentLang === 'de' ? 'Beförderte Einheiten' : 'Transported Load';
      volCapLabel = currentLang === 'de' ? 'Netz-Kapazität' : 'Network Capacity';
      volLoadColor = '#06b6d4';
      volLoadBg = 'rgba(6,182,212,0.18)';
    }

    const volDatasets = [
      { label: volLoadLabel, data: volLoad, borderColor: volLoadColor, backgroundColor: volLoadBg, fill: true, tension: 0.25, borderWidth: 2, pointRadius: labels.length > 50 ? 0 : 2 },
      { label: volCapLabel, data: volCap, borderColor: '#a855f7', borderDash: [4, 4], fill: false, tension: 0, borderWidth: 1.5, pointRadius: 0 }
    ];

    chartWallVolume = getOrCreateChart(chartWallVolume, 'chartWallVolume', {
      type: 'line',
      data: { labels, datasets: volDatasets },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: false,
        plugins: { legend: { display: true, labels: { color: '#cbd5e1', font: { size: 10 } } } },
        scales: {
          x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#64748b', font: { size: 10 } } },
          y: { grid: { color: 'rgba(255,255,255,0.06)' }, ticks: { color: '#cbd5e1', font: { size: 10 } } }
        }
      }
    });
    if (chartWallVolume) {
      chartWallVolume.data.labels = labels;
      chartWallVolume.data.datasets = volDatasets;
      chartWallVolume.update('none');
    }

    // =========================================================================
    // Chart 4: Wartende Fracht & Passagiere (Rückstau)
    // =========================================================================
    const titleWaitEl = document.getElementById('titleChartWallWaiting');
    const subWaitEl = document.getElementById('subChartWallWaiting');
    if (titleWaitEl) {
      if (analytics.lineFocus) titleWaitEl.textContent = `${currentLang === 'de' ? 'Wartend' : 'Waiting'}: ${analytics.lineFocus.name}`;
      else if (wallCarrierFilter === 'ROAD') titleWaitEl.textContent = currentLang === 'de' ? 'Straßen-Rückstau: Haltestellen & Terminals' : 'Road Backlog: Stops & Depots';
      else if (wallCarrierFilter === 'RAIL') titleWaitEl.textContent = currentLang === 'de' ? 'Schienen-Rückstau: Bahnhöfe & Terminals' : 'Rail Backlog: Train Stations';
      else if (wallCarrierFilter === 'WATER') titleWaitEl.textContent = currentLang === 'de' ? 'Wasser-Rückstau: Häfen & Docks' : 'Water Backlog: Ports & Docks';
      else if (wallCarrierFilter === 'AIR') titleWaitEl.textContent = currentLang === 'de' ? 'Luft-Rückstau: Terminals & Hangars' : 'Air Backlog: Terminals & Hangars';
      else titleWaitEl.textContent = currentLang === 'de' ? 'Wartende Fracht & Passagiere' : 'Waiting Units & Backlog';
    }
    if (subWaitEl) {
      subWaitEl.textContent = wallCarrierFilter === 'ALL'
        ? (currentLang === 'de' ? 'Netzwerk-Rückstau & Überlastungswellen' : 'Network Backlog & Congestion Waves')
        : (currentLang === 'de' ? `Wartende Einheiten an ${wallCarrierFilter}-Stationen` : `Waiting units at ${wallCarrierFilter} stations`);
    }

    let waitData, waitLabel, waitColor, waitBg;
    if (analytics.lineFocus) {
      waitData = analytics.lineFocus.waiting;
      waitLabel = `${analytics.lineFocus.name}: ${currentLang === 'de' ? 'Wartend' : 'Waiting'}`;
      waitColor = '#f59e0b';
      waitBg = 'rgba(245,158,11,0.18)';
    } else if (wallCarrierFilter === 'ROAD') {
      waitData = (analytics.waiting && (analytics.waiting.road || analytics.waiting.land)) || [];
      waitLabel = currentLang === 'de' ? 'Straße: Wartend an Haltestellen' : 'Road: Waiting at Stops';
      waitColor = '#10b981';
      waitBg = 'rgba(16,185,129,0.18)';
    } else if (wallCarrierFilter === 'RAIL') {
      waitData = (analytics.waiting && analytics.waiting.rail) || [];
      waitLabel = currentLang === 'de' ? 'Schiene: Wartend an Bahnhöfen' : 'Rail: Waiting at Stations';
      waitColor = '#8b5cf6';
      waitBg = 'rgba(139,92,246,0.18)';
    } else if (wallCarrierFilter === 'WATER') {
      waitData = (analytics.waiting && analytics.waiting.water) || [];
      waitLabel = currentLang === 'de' ? 'Wasser: Hafen-Rückstau' : 'Water: Harbor Backlog';
      waitColor = '#06b6d4';
      waitBg = 'rgba(6,182,212,0.18)';
    } else if (wallCarrierFilter === 'AIR') {
      waitData = (analytics.waiting && analytics.waiting.air) || [];
      waitLabel = currentLang === 'de' ? 'Luft: Terminal-Rückstau' : 'Air: Terminal Backlog';
      waitColor = '#f59e0b';
      waitBg = 'rgba(245,158,11,0.18)';
    } else {
      waitData = (analytics.waiting && analytics.waiting.all) || [];
      waitLabel = currentLang === 'de' ? 'Wartende Einheiten (Gesamt)' : 'Waiting Units (Total)';
      waitColor = '#f59e0b';
      waitBg = 'rgba(245,158,11,0.18)';
    }

    const waitDatasets = [{
      label: waitLabel,
      data: waitData,
      borderColor: waitColor,
      backgroundColor: waitBg,
      fill: true,
      tension: 0.25,
      borderWidth: 2,
      pointRadius: labels.length > 50 ? 0 : 2
    }];

    chartWallWaiting = getOrCreateChart(chartWallWaiting, 'chartWallWaiting', {
      type: 'line',
      data: { labels, datasets: waitDatasets },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: false,
        plugins: {
          legend: { display: true, labels: { color: '#cbd5e1', font: { size: 10 } } }
        },
        scales: {
          x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#64748b', font: { size: 10 } } },
          y: { grid: { color: 'rgba(255,255,255,0.06)' }, ticks: { color: '#cbd5e1', font: { size: 10 } } }
        }
      }
    });
    if (chartWallWaiting) {
      chartWallWaiting.data.labels = labels;
      chartWallWaiting.data.datasets = waitDatasets;
      chartWallWaiting.update('none');
    }

    // =========================================================================
    // Chart 5: Reisegeschwindigkeit (km/h)
    // =========================================================================
    const titleSpeedEl = document.getElementById('titleChartWallSpeed');
    const subSpeedEl = document.getElementById('subChartWallSpeed');
    if (titleSpeedEl) {
      if (analytics.lineFocus) titleSpeedEl.textContent = `${currentLang === 'de' ? 'Geschwindigkeit' : 'Speed'}: ${analytics.lineFocus.name}`;
      else if (wallCarrierFilter === 'ROAD') titleSpeedEl.textContent = currentLang === 'de' ? 'Straßen-Geschwindigkeit (km/h)' : 'Road Fleet Speed (km/h)';
      else if (wallCarrierFilter === 'RAIL') titleSpeedEl.textContent = currentLang === 'de' ? 'Zug-Geschwindigkeit (km/h)' : 'Rail Fleet Speed (km/h)';
      else if (wallCarrierFilter === 'WATER') titleSpeedEl.textContent = currentLang === 'de' ? 'Schiffs-Geschwindigkeit (km/h)' : 'Ship Speed (km/h)';
      else if (wallCarrierFilter === 'AIR') titleSpeedEl.textContent = currentLang === 'de' ? 'Flugzeug-Geschwindigkeit (km/h)' : 'Aircraft Speed (km/h)';
      else titleSpeedEl.textContent = currentLang === 'de' ? 'Durchschnitts-Geschwindigkeit (km/h)' : 'Average Fleet Speed (km/h)';
    }
    if (subSpeedEl) {
      subSpeedEl.textContent = wallCarrierFilter === 'ALL'
        ? (currentLang === 'de' ? 'Verkehrsfluss & Stauüberwachung nach Trägern' : 'Traffic Flow & Speed across Carriers')
        : (currentLang === 'de' ? `Flottengeschwindigkeit ${wallCarrierFilter} vs. Referenz` : `Speed for ${wallCarrierFilter} vs Benchmark`);
    }

    let speedDatasets = [];
    if (analytics.lineFocus) {
      speedDatasets = [{
        label: `${analytics.lineFocus.name} (km/h)`,
        data: analytics.lineFocus.speed,
        borderColor: '#a855f7',
        backgroundColor: 'rgba(168,85,247,0.15)',
        fill: true,
        tension: 0.25,
        borderWidth: 2.2,
        pointRadius: labels.length > 50 ? 0 : 2
      }];
    } else if (wallCarrierFilter === 'ROAD') {
      speedDatasets = [
        { label: currentLang === 'de' ? 'Straßen-Geschwindigkeit (km/h)' : 'Road Speed (km/h)', data: analytics.speed.road || analytics.speed.land || [], borderColor: '#10b981', backgroundColor: 'rgba(16,185,129,0.15)', fill: true, tension: 0.25, borderWidth: 2.4, pointRadius: labels.length > 50 ? 0 : 2 },
        { label: currentLang === 'de' ? 'Flottenschnitt Referenz' : 'Fleet Avg Benchmark', data: analytics.speed.all, borderColor: '#64748b', borderDash: [4, 4], fill: false, tension: 0.2, borderWidth: 1.5, pointRadius: 0 }
      ];
    } else if (wallCarrierFilter === 'RAIL') {
      speedDatasets = [
        { label: currentLang === 'de' ? 'Zug-Geschwindigkeit (km/h)' : 'Train Speed (km/h)', data: analytics.speed.rail || [], borderColor: '#8b5cf6', backgroundColor: 'rgba(139,92,246,0.15)', fill: true, tension: 0.25, borderWidth: 2.4, pointRadius: labels.length > 50 ? 0 : 2 },
        { label: currentLang === 'de' ? 'Flottenschnitt Referenz' : 'Fleet Avg Benchmark', data: analytics.speed.all, borderColor: '#64748b', borderDash: [4, 4], fill: false, tension: 0.2, borderWidth: 1.5, pointRadius: 0 }
      ];
    } else if (wallCarrierFilter === 'WATER') {
      speedDatasets = [
        { label: currentLang === 'de' ? 'Schiffs-Geschwindigkeit (km/h)' : 'Ship Speed (km/h)', data: analytics.speed.water, borderColor: '#06b6d4', backgroundColor: 'rgba(6,182,212,0.15)', fill: true, tension: 0.25, borderWidth: 2.4, pointRadius: labels.length > 50 ? 0 : 2 },
        { label: currentLang === 'de' ? 'Flottenschnitt Referenz' : 'Fleet Avg Benchmark', data: analytics.speed.all, borderColor: '#64748b', borderDash: [4, 4], fill: false, tension: 0.2, borderWidth: 1.5, pointRadius: 0 }
      ];
    } else if (wallCarrierFilter === 'AIR') {
      speedDatasets = [
        { label: currentLang === 'de' ? 'Flugzeug-Geschwindigkeit (km/h)' : 'Aircraft Speed (km/h)', data: analytics.speed.air, borderColor: '#f59e0b', backgroundColor: 'rgba(245,158,11,0.15)', fill: true, tension: 0.25, borderWidth: 2.4, pointRadius: labels.length > 50 ? 0 : 2 },
        { label: currentLang === 'de' ? 'Flottenschnitt Referenz' : 'Fleet Avg Benchmark', data: analytics.speed.all, borderColor: '#64748b', borderDash: [4, 4], fill: false, tension: 0.2, borderWidth: 1.5, pointRadius: 0 }
      ];
    } else {
      speedDatasets = [
        { label: currentLang === 'de' ? 'Flottenschnitt (km/h)' : 'Fleet Avg (km/h)', data: analytics.speed.all, borderColor: '#38bdf8', backgroundColor: 'rgba(56,189,248,0.12)', fill: true, tension: 0.25, borderWidth: 2.2, pointRadius: 0 },
        { label: currentLang === 'de' ? 'Straße' : 'Road', data: analytics.speed.road || analytics.speed.land || [], borderColor: '#10b981', borderDash: [4, 4], tension: 0.2, borderWidth: 1.5, pointRadius: 0 },
        { label: currentLang === 'de' ? 'Schiene' : 'Rail', data: analytics.speed.rail || [], borderColor: '#8b5cf6', borderDash: [4, 4], tension: 0.2, borderWidth: 1.5, pointRadius: 0 },
        { label: currentLang === 'de' ? 'Wasser' : 'Water', data: analytics.speed.water, borderColor: '#06b6d4', borderDash: [4, 4], tension: 0.2, borderWidth: 1.5, pointRadius: 0 },
        { label: currentLang === 'de' ? 'Luft' : 'Air', data: analytics.speed.air, borderColor: '#f59e0b', borderDash: [4, 4], tension: 0.2, borderWidth: 1.5, pointRadius: 0 }
      ];
    }

    chartWallSpeed = getOrCreateChart(chartWallSpeed, 'chartWallSpeed', {
      type: 'line',
      data: { labels, datasets: speedDatasets },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: false,
        plugins: { legend: { display: true, labels: { color: '#cbd5e1', font: { size: 10 } } } },
        scales: {
          x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#64748b', font: { size: 10 } } },
          y: { grid: { color: 'rgba(255,255,255,0.06)' }, ticks: { color: '#cbd5e1', font: { size: 10 }, callback: (v) => `${v} km/h` } }
        }
      }
    });
    if (chartWallSpeed) {
      chartWallSpeed.data.labels = labels;
      chartWallSpeed.data.datasets = speedDatasets;
      chartWallSpeed.update('none');
    }

    // =========================================================================
    // Chart 6: Top Linien Ranking / Performance
    // =========================================================================
    const titleTop5El = document.getElementById('titleChartWallTop5');
    const subTop5El = document.getElementById('subChartWallTop5');
    if (titleTop5El) {
      if (analytics.lineFocus) titleTop5El.textContent = `${currentLang === 'de' ? 'Linie' : 'Line'}: ${analytics.lineFocus.name}`;
      else if (wallCarrierFilter === 'ROAD') titleTop5El.textContent = currentLang === 'de' ? 'Top Straßen-Linien Performance' : 'Top Road Lines Performance';
      else if (wallCarrierFilter === 'RAIL') titleTop5El.textContent = currentLang === 'de' ? 'Top Schienen-Linien Performance' : 'Top Rail Lines Performance';
      else if (wallCarrierFilter === 'WATER') titleTop5El.textContent = currentLang === 'de' ? 'Top Schiffs-Linien Performance' : 'Top Ship Lines Performance';
      else if (wallCarrierFilter === 'AIR') titleTop5El.textContent = currentLang === 'de' ? 'Top Flug-Linien Performance' : 'Top Aviation Lines Performance';
      else titleTop5El.textContent = currentLang === 'de' ? 'Top Linien Performance-Vergleich' : 'Top Lines Performance';
    }
    if (subTop5El) {
      subTop5El.textContent = wallCarrierFilter === 'ALL'
        ? (currentLang === 'de' ? 'Verlauf der stärksten Linien über Zeit' : 'Performance of strongest lines over time')
        : (currentLang === 'de' ? `Stärkste Linien im Bereich ${wallCarrierFilter}` : `Strongest lines in ${wallCarrierFilter}`);
    }

    const topLineColors = ['#10b981', '#38bdf8', '#a855f7', '#f59e0b', '#ec4899', '#6366f1'];
    const topDatasets = (analytics.topLines || []).slice(0, 6).map((tl, i) => ({
      label: tl.name.length > 20 ? tl.name.substring(0, 18) + '…' : tl.name,
      data: tl.data,
      borderColor: topLineColors[i % topLineColors.length],
      backgroundColor: 'transparent',
      borderWidth: 1.8,
      tension: 0.2,
      pointRadius: labels.length > 50 ? 0 : 2
    }));

    chartWallTop5 = getOrCreateChart(chartWallTop5, 'chartWallTop5', {
      type: 'line',
      data: { labels, datasets: topDatasets },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: false,
        plugins: {
          legend: { display: true, labels: { color: '#cbd5e1', font: { size: 9 } } },
          tooltip: { callbacks: { label: (ctx) => `${ctx.dataset.label}: ${formatMoney(ctx.raw, true)}` } }
        },
        scales: {
          x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#64748b', font: { size: 10 } } },
          y: { grid: { color: 'rgba(255,255,255,0.06)' }, ticks: { color: '#cbd5e1', font: { size: 10 }, callback: (v) => formatMoney(v) } }
        }
      }
    });
    if (chartWallTop5) {
      chartWallTop5.data.labels = labels;
      chartWallTop5.data.datasets = topDatasets;
      chartWallTop5.update('none');
    }
  }

  // ==========================================================================
  // TAB 5: AI INSIGHTS & FORECASTING
  // ==========================================================================
  function renderPatternsAndForecasting(data) {
    const alertsContainer = document.getElementById('patternCardsContainer');

    // Line -> Line reassignment block above the pattern cards
    if (alertsContainer) {
      let transferBox = document.getElementById('lineTransferContainer');
      if (!transferBox) {
        transferBox = document.createElement('div');
        transferBox.id = 'lineTransferContainer';
        transferBox.className = 'transfer-list';
        alertsContainer.parentNode.insertBefore(transferBox, alertsContainer);
      }
      const transfers = computeLineTransfers(data.lines || []);
      transferBox.innerHTML = renderTransferCards(transfers, false);
    }

    const tagLabel = (tag) => {
      const map = {
        DEFICIT_SPIRAL: { de: 'Verlust', en: 'Deficit' },
        CASH_CHAMPION: { de: 'Top-Verdiener', en: 'Top Earner' },
        BOTTLENECK: { de: 'Engpass', en: 'Bottleneck' },
        GHOST_FLEET: { de: 'Leerfahrten', en: 'Empty Runs' },
        AGING_FLEET: { de: 'Veraltet', en: 'Aging' },
        MAINT_PENALTY: { de: 'Wartungsstrafe', en: 'Maint Penalty' }
      };
      const m = map[tag];
      return m ? (currentLang === 'de' ? m.de : m.en) : String(tag || '').replace(/_/g, ' ');
    };
    const cleanRec = (t) => {
      let str = String(t || '').replace(/\s*\((saves ~\$0\/yr|spart ca\. \$0\/J)\)/g, '');
      if (currentLang === 'en') {
        str = str.replace(/Flotte tauschen:/g, 'Modernize fleet:')
                 .replace(/Modernisierung:/g, 'Modernize fleet:')
                 .replace(/\(spart ca\. \$([0-9.,]+)\/J\)/g, '(saves ~$1/yr)');
      } else {
        str = str.replace(/Flotte tauschen:/g, 'Modernisierung:')
                 .replace(/Swap fleet:/g, 'Modernisierung:')
                 .replace(/\(saves ~\$([0-9.,]+)\/yr\)/g, '(spart ca. $$1/J)');
      }
      return str;
    };

    if (alertsContainer) {
      const alerts = data.patternAlerts || [];
      const badgePat = document.getElementById('badgePatternCount');
      if (badgePat) badgePat.textContent = alerts.length;

      if (alerts.length === 0) {
        alertsContainer.innerHTML = `<div style="color: var(--text-dim); text-align: center; padding: 20px; grid-column: 1 / -1;">${currentLang === 'de' ? 'Keine Anomalien oder Gefahrenmuster erkannt.' : 'Zero anomalies or danger patterns detected.'}</div>`;
      } else {
        alertsContainer.innerHTML = alerts.map(a => {
          const recText = cleanRec(currentLang === 'de' ? a.recommendation : (a.recommendationEn || a.recommendation));
          const isModernize = a.tag === 'MAINT_PENALTY' || (recText && (recText.includes('Modernis') || recText.includes('Moderniz')));
          return `
            <div class="problem-card ${a.severity}" onclick="window.dashboard.openRouteDetails(${a.lineId})" style="cursor: pointer; display: flex; flex-direction: column; justify-content: space-between;">
              <div>
                <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 8px;">
                  <strong style="color: #fff; font-size: 0.92rem; line-height: 1.25;">${escapeHtml(a.lineName)}</strong>
                  <span class="badge-state ${a.severity}" style="white-space: nowrap; flex-shrink: 0;">${tagLabel(a.tag)}</span>
                </div>
                <div style="display: flex; justify-content: space-between; font-size: 0.74rem; color: var(--text-muted); font-family: var(--font-mono); margin-top: 2px;">
                  <span>${a.carrier}</span>
                  <span style="color: ${a.cashflow60s >= 0 ? 'var(--status-emerald)' : 'var(--status-rose)'}; font-weight: 700;">${formatMoney(a.cashflow60s, true)}/m</span>
                </div>
                <div style="font-size: 0.78rem; color: #cbd5e1; background: rgba(0,0,0,0.3); padding: 6px 10px; border-radius: 4px; line-height: 1.35; margin-top: 6px;">
                  💡 ${escapeHtml(recText)}
                </div>
              </div>
              <div style="margin-top: 8px; display: flex; justify-content: flex-end; gap: 6px;">
                ${isModernize ? `
                  <button class="btn btn-sm" style="background: rgba(168, 85, 247, 0.25); border: 1px solid rgba(168, 85, 247, 0.5); color: #d8b4fe; font-size: 0.72rem; padding: 4px 10px; font-weight: 700;" onclick="event.stopPropagation(); window.dashboard.triggerSwapLine(${a.lineId}, '${escapeHtml(a.lineName)}')">
                    <span>✨ ${currentLang === 'de' ? 'Jetzt modernisieren' : 'Modernize Now'}</span>
                  </button>
                ` : ''}
                <button class="btn btn-sm btn-glass" style="font-size: 0.72rem; padding: 4px 8px;" onclick="event.stopPropagation(); window.dashboard.openRouteDetails(${a.lineId})">
                  <span>${currentLang === 'de' ? 'Details ➔' : 'Inspect ➔'}</span>
                </button>
              </div>
            </div>
          `;
        }).join('');
      }
    }

    const tbody = document.getElementById('projectionsTableBody');
    if (tbody) {
      const lines = [...(data.lines || [])].sort((a, b) => (b.proj1h || 0) - (a.proj1h || 0));
      tbody.innerHTML = lines.map(l => `
        <tr onclick="window.dashboard.openRouteDetails(${l.id})" style="cursor: pointer;">
          <td style="font-weight: 700; color: #fff;">${escapeHtml(l.name)}</td>
          <td><span class="carrier-tag tag-cargo">${l.carrierCategory || l.carrier}</span></td>
          <td class="td-mono" style="color: ${l.cashflow60s >= 0 ? 'var(--status-emerald)' : 'var(--status-rose)'}; font-weight: 700;">${formatMoney(l.cashflow60s, true)}/m</td>
          <td class="td-mono">${formatMoney(l.proj5m, true)}</td>
          <td class="td-mono">${formatMoney(l.proj10m, true)}</td>
          <td class="td-mono">${formatMoney(l.proj30m, true)}</td>
          <td class="td-mono" style="font-weight: 700; color: ${l.proj1h >= 0 ? 'var(--status-emerald)' : 'var(--status-rose)'};">${formatMoney(l.proj1h, true)}</td>
          <td><span class="badge-state ${l.patternSeverity || 'info'}">${l.patternTag || 'STABLE'}</span></td>
          <td style="font-size: 0.8rem; color: var(--text-muted);">${escapeHtml(currentLang === 'de' ? l.recommendation : (l.recommendationEn || translateServerText(l.recommendation)))}</td>
        </tr>
      `).join('');
    }
  }

  // ==========================================================================
  // TAB 6: ROUTE DEEP-DIVE INSPECTOR
  // ==========================================================================
  function renderRouteInspector(data) {
    const container = document.getElementById('inspectorDetailsContent');
    if (!container) return;

    if (!selectedRouteId) {
      lastRenderedInspectorRouteId = null;
      if (chartRouteInspector) {
        try { chartRouteInspector.destroy(); } catch (e) {}
        chartRouteInspector = null;
      }
      container.innerHTML = `<div style="color: var(--text-dim); text-align: center; padding: 40px;">${currentLang === 'de' ? 'Wähle eine Linie oben aus oder klicke in der Matrix auf Details.' : 'Select a route above or click Inspect in the fleet operations matrix.'}</div>`;
      return;
    }

    const line = (data.lines || []).find(l => l.id === selectedRouteId);
    if (!line) {
      lastRenderedInspectorRouteId = null;
      if (chartRouteInspector) {
        try { chartRouteInspector.destroy(); } catch (e) {}
        chartRouteInspector = null;
      }
      container.innerHTML = `<div style="color: var(--text-dim); text-align: center; padding: 40px;">Route ID #${selectedRouteId} not found.</div>`;
      return;
    }

    let adviceHtml = '';
    const va = line.vehicleAdvice;
    if (va && va.action && va.action !== 'OK') {
      const actionMap = {
        SWAP: {
          title: currentLang === 'de' ? '🔄 Flottentausch empfohlen' : '🔄 Fleet Swap Recommended',
          color: '#38bdf8',
          bg: 'rgba(56, 189, 248, 0.15)',
          border: 'rgba(56, 189, 248, 0.35)',
          badge: currentLang === 'de' ? 'Kosten-Senker' : 'Cost Reducer'
        },
        UPGRADE: {
          title: currentLang === 'de' ? '🚀 Kapazitäts-Upgrade empfohlen' : '🚀 Capacity Upgrade Recommended',
          color: 'var(--status-emerald)',
          bg: 'rgba(16, 185, 129, 0.15)',
          border: 'rgba(16, 185, 129, 0.35)',
          badge: currentLang === 'de' ? 'Stau-Auflöser' : 'Backlog Clearer'
        },
        ADD: {
          title: currentLang === 'de' ? '➕ Weiteres Fahrzeug einsetzen' : '➕ Add Additional Unit',
          color: '#fbbf24',
          bg: 'rgba(251, 191, 36, 0.15)',
          border: 'rgba(251, 191, 36, 0.35)',
          badge: currentLang === 'de' ? 'Taktverdichtung' : 'Frequency Boost'
        },
        REMOVE: {
          title: currentLang === 'de' ? '➖ Leerfahrten abbauen / Fahrzeug abziehen' : '➖ Downsize / Remove Unit',
          color: 'var(--status-rose)',
          bg: 'rgba(244, 63, 94, 0.15)',
          border: 'rgba(244, 63, 94, 0.35)',
          badge: currentLang === 'de' ? 'Überkapazität' : 'Overcapacity'
        }
      };

      const actConfig = actionMap[va.action] || {
        title: currentLang === 'de' ? '💡 Optimierungsempfehlung' : '💡 Fleet Recommendation',
        color: '#38bdf8',
        bg: 'rgba(56, 189, 248, 0.15)',
        border: 'rgba(56, 189, 248, 0.35)',
        badge: 'Advisor'
      };

      const reasonText = currentLang === 'de'
        ? (va.reason || line.recommendation || '')
        : (va.reasonEn || va.reason || line.recommendationEn || line.recommendation || '');

      const savingsYear = va.potentialSavingsYear || line.potentialSavingsYear || 0;
      const savingsStr = savingsYear > 0
        ? (currentLang === 'de'
            ? `💵 Potenzielle Ersparnis: ca. ${formatMoney(savingsYear)} / Jahr (${formatMoney(Math.round(savingsYear / 12))} / Monat)`
            : `💵 Potential Savings: ~${formatMoney(savingsYear)} / yr (${formatMoney(Math.round(savingsYear / 12))} / mo)`)
        : '';

      adviceHtml = `
        <div class="panel-box" style="margin-bottom: 20px; border-left: 4px solid ${actConfig.color}; background: rgba(15, 23, 42, 0.9); box-shadow: 0 4px 20px rgba(0,0,0,0.35);">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; flex-wrap: wrap; gap: 8px;">
            <div style="display: flex; align-items: center; gap: 10px;">
              <span style="font-size: 1.5rem;">🧠</span>
              <div>
                <strong style="color: #fff; font-size: 1.05rem;">${actConfig.title}</strong>
                <div style="font-size: 0.76rem; color: var(--text-dim);">${currentLang === 'de' ? 'Linien- & Fahrzeug-Berater Analyse' : 'Fleet Advisor Diagnostic'}</div>
              </div>
            </div>
            <span class="badge" style="background: ${actConfig.bg}; color: ${actConfig.color}; border: 1px solid ${actConfig.border}; font-weight: 700; font-size: 0.82rem; padding: 4px 12px;">
              ${actConfig.badge}
            </span>
          </div>

          <div style="display: flex; align-items: center; justify-content: space-around; background: rgba(0,0,0,0.28); border-radius: var(--radius-md); padding: 14px; margin-bottom: 12px; flex-wrap: wrap; gap: 12px;">
            <div style="text-align: center;">
              <div style="font-size: 0.72rem; color: var(--text-dim); text-transform: uppercase; font-weight: 700;">${currentLang === 'de' ? 'Aktuelles Modell' : 'Current Model'}</div>
              <div style="font-weight: 700; color: #cbd5e1; font-size: 0.95rem; margin-top: 2px;">${escapeHtml(va.currentModel || va.currentShort || (currentLang === 'de' ? 'Bestehende Flotte' : 'Current Fleet'))}</div>
              <div style="font-size: 0.76rem; color: var(--text-muted); font-family: var(--font-mono);">${va.currentCount || line.vehicleCount || 1}x ${currentLang === 'de' ? 'Einheiten' : 'units'}</div>
            </div>
            <div style="font-size: 1.5rem; color: var(--accent-cyan); font-weight: 800;">➔</div>
            <div style="text-align: center;">
              <div style="font-size: 0.72rem; color: var(--accent-cyan); text-transform: uppercase; font-weight: 700;">${currentLang === 'de' ? 'Empfohlenes Zielmodell' : 'Target Model'}</div>
              <div style="font-weight: 800; color: #38bdf8; font-size: 0.95rem; margin-top: 2px;">${escapeHtml(va.targetModel || va.targetShort || (currentLang === 'de' ? 'Neues Modell' : 'New Model'))}</div>
              <div style="font-size: 0.76rem; color: var(--status-emerald); font-family: var(--font-mono); font-weight: 700;">${va.recommendedCount || line.vehicleCount || 1}x ${currentLang === 'de' ? 'Einheiten' : 'units'}</div>
            </div>
          </div>

          <div style="background: rgba(255,255,255,0.03); padding: 12px 14px; border-radius: 6px; font-size: 0.84rem; color: #e2e8f0; line-height: 1.5; margin-bottom: 12px;">
            💡 <strong>${currentLang === 'de' ? 'Begründung & Diagnose:' : 'Diagnosis & Rationale:'}</strong> ${escapeHtml(reasonText)}
            ${savingsStr ? `<div style="margin-top: 6px; color: var(--status-emerald); font-weight: 700; font-family: var(--font-mono);">${savingsStr}</div>` : ''}
          </div>

          <div style="display: flex; justify-content: space-between; align-items: center; font-size: 0.76rem; color: var(--text-muted); border-top: 1px solid rgba(255,255,255,0.05); padding-top: 10px;">
            <span>🎮 <em>${currentLang === 'de' ? 'TF3 Schritt: Linie auswählen ➔ Fahrzeuge verwalten ➔ Fahrzeuge ersetzen' : 'TF3: Select Line ➔ Manage Vehicles ➔ Replace'}</em></span>
            <button class="btn btn-glass" onclick="window.dashboard.openVehicleAdviceModal(${line.id})" style="font-size: 0.76rem; padding: 4px 12px; color: var(--accent-cyan);">
              🔍 ${currentLang === 'de' ? 'Im Berater öffnen' : 'Open Advisor Modal'}
            </button>
          </div>
        </div>
      `;
    }

    // Keep activeRouteHistory cache updated
    if (!routeHistoryCache[line.id]) {
      fetchRouteHistory(line.id);
    }

    const curUtil = line.liveUtil !== undefined ? line.liveUtil : (line.avgUtil60s || line.utilization || 0);
    const barClass = curUtil >= 70 ? 'fill-green' : (curUtil >= 30 ? 'fill-amber' : 'fill-rose');
    const isPax = !!line.isOpnv || line.carrierCategory === 'ROAD_PERSON';
    const unitLabel = isPax ? 'Pax' : (currentLang === 'de' ? 'Fracht' : 'Cargo');
    const waitCount = line.totalWaiting || 0;

    // Sparkline points
    const sparkPoints = (line.sparklineUtil && line.sparklineUtil.length > 0) ? line.sparklineUtil : [curUtil, curUtil];
    const minUtil = Math.min(...sparkPoints);
    const maxUtil = Math.max(...sparkPoints);
    const sparkSvgLarge = renderSparklineSvg(sparkPoints, 220, 42);

    // Period cashflows
    const cashYear = line.lineAvgPerYear || (line.cashflow60s * 525600 / 60);
    const cashMonth = line.lineAvgPerMonth || (line.cashflow60s * 43800 / 60);
    const cashDay = line.lineAvgPerDay || (line.cashflow60s * 1440 / 60);
    let curCash = line.cashflow60s || 0;
    let cashUnit = '/m';
    if (selectedUnit === 'year') {
      curCash = cashYear;
      cashUnit = currentLang === 'de' ? '/J' : '/yr';
    } else if (selectedUnit === 'month') {
      curCash = cashMonth;
      cashUnit = currentLang === 'de' ? '/M' : '/mo';
    } else if (selectedUnit === 'day') {
      curCash = cashDay;
      cashUnit = currentLang === 'de' ? '/T' : '/d';
    }

    // Carrier badge
    let carrierTagClass = 'tag-pax';
    let carrierTagText = '🚌 PASSENGER';
    if (line.carrierCategory === 'ROAD_CARGO' || (!line.isOpnv && line.carrier === 'ROAD')) {
      carrierTagClass = 'tag-cargo';
      carrierTagText = '🚚 ROAD CARGO';
    } else if (line.carrier === 'RAIL') {
      carrierTagClass = 'tag-rail';
      carrierTagText = '🚆 RAIL';
    } else if (line.carrier === 'WATER') {
      carrierTagClass = 'tag-water';
      carrierTagText = '🚢 WATER';
    } else if (line.carrier === 'AIR') {
      carrierTagClass = 'tag-air';
      carrierTagText = '✈️ AIR';
    }

    // Towns corridor
    const townsStr = (line.towns && line.towns.length > 0) ? line.towns.join(' ➔ ') : '';

    const isNewRoute = (selectedRouteId !== lastRenderedInspectorRouteId || !document.getElementById('chartInspectorCanvas'));

    if (isNewRoute) {
      lastRenderedInspectorRouteId = selectedRouteId;
      if (chartRouteInspector) {
        try { chartRouteInspector.destroy(); } catch (e) {}
        chartRouteInspector = null;
      }

      container.innerHTML = `
        <div style="background: rgba(15, 23, 42, 0.7); border: 1px solid var(--border-glass); border-radius: var(--radius-lg); padding: 20px;">
          
          <!-- Header -->
          <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; margin-bottom: 16px;">
            <div>
              <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
                <h2 style="font-size: 1.35rem; font-weight: 800; color: #fff; margin: 0;">${escapeHtml(line.name)}</h2>
                <span class="carrier-tag ${carrierTagClass}">${carrierTagText}</span>
                ${line.cargoType ? `<span style="background: rgba(255,255,255,0.08); padding: 2px 8px; border-radius: 4px; font-size: 0.76rem; color: var(--accent-cyan); font-family: var(--font-mono);">📦 ${escapeHtml(translateServerText(line.cargoType))}</span>` : ''}
              </div>
              <div id="inspHeaderSub" style="font-size: 0.82rem; color: var(--text-muted); font-family: var(--font-mono); margin-top: 4px;">
                ID: ${line.id} • ${townsStr ? `📍 ${escapeHtml(townsStr)} • ` : ''}${line.vehicleCount || 0} ${currentLang === 'de' ? 'Fahrzeuge' : 'units'} • Ø ${formatAge(line.avgAgeYears)}
              </div>
            </div>
            <div style="text-align: right;">
              <div id="inspCurCash" style="font-size: 1.45rem; font-weight: 800; font-family: var(--font-mono); color: ${curCash >= 0 ? 'var(--status-emerald)' : 'var(--status-rose)'};">
                ${formatMoney(curCash, true)}${cashUnit}
              </div>
              <div style="font-size: 0.74rem; color: var(--text-dim); font-family: var(--font-mono);">
                ${currentLang === 'de' ? 'Operativer Ertrag' : 'Operating Earnings'}
              </div>
            </div>
          </div>

          ${adviceHtml}

          <!-- 4 Table-Style Quick Graphs & Live Indicators -->
          <div class="route-graphs-grid">
            
            <!-- Graph Card 1: Auslastungs-Verlauf (Sparkline & Trend) -->
            <div class="route-graph-card">
              <div class="route-graph-card-header">
                <span class="route-graph-card-title">📈 ${currentLang === 'de' ? 'Auslastungs-Verlauf' : 'Utilization Sparkline'}</span>
                <span id="inspCurUtilBadge" class="route-graph-card-badge" style="color: ${curUtil >= 65 ? 'var(--status-emerald)' : (curUtil >= 25 ? 'var(--status-amber)' : 'var(--status-rose)')};">
                  ${curUtil}%
                </span>
              </div>
              <div id="inspSparkSvgWrap" style="margin: 6px 0 8px 0; background: rgba(0,0,0,0.25); border-radius: 6px; padding: 6px 8px; display: flex; justify-content: center;">
                ${sparkSvgLarge}
              </div>
              <div id="inspUtilSub" class="route-graph-subtext">
                Ø: <strong style="color: #fff;">${line.avgUtil60s || curUtil}%</strong> • Min: ${minUtil}% • Max: ${maxUtil}%
              </div>
            </div>

            <!-- Graph Card 2: Ladung vs. Kapazität Cyber Bar -->
            <div class="route-graph-card">
              <div class="route-graph-card-header">
                <span class="route-graph-card-title">📦 ${currentLang === 'de' ? 'Ladung / Kapazität' : 'Load / Capacity'}</span>
                <span id="inspLoadBadge" class="route-graph-card-badge" style="color: var(--accent-cyan); font-family: var(--font-mono);">
                  ${line.load || 0} / ${line.capacity || 0}
                </span>
              </div>
              <div style="margin: 10px 0 12px 0;">
                <div class="load-bar-track" style="height: 12px; background: rgba(255,255,255,0.08); border-radius: 6px; overflow: hidden;">
                  <div id="inspLoadBarFill" class="load-bar-fill ${barClass}" style="width: ${Math.min(100, curUtil)}%; height: 100%; border-radius: 6px; transition: width 0.4s ease;"></div>
                </div>
              </div>
              <div id="inspLoadSub" class="route-graph-subtext">
                ${Math.max(0, (line.capacity || 0) - (line.load || 0))} ${currentLang === 'de' ? 'freie Plätze' : 'free slots'} • <strong style="color: #fff;">${line.vehicleCount || 0}</strong> ${currentLang === 'de' ? 'Fahrzeuge' : 'units'}
              </div>
            </div>

            <!-- Graph Card 3: Wartende Passagiere / Frachtstau -->
            <div class="route-graph-card">
              <div class="route-graph-card-header">
                <span class="route-graph-card-title">${isPax ? '👥' : '📦'} ${currentLang === 'de' ? 'Wartende Einheiten' : 'Waiting Backlog'}</span>
                <span id="inspWaitBadge" class="route-graph-card-badge" style="color: ${waitCount > 50 ? 'var(--status-amber)' : (waitCount > 0 ? '#cbd5e1' : 'var(--text-dim)')};">
                  ${waitCount} ${unitLabel}
                </span>
              </div>
              <div style="margin: 10px 0 12px 0;">
                <div style="height: 12px; background: rgba(255,255,255,0.08); border-radius: 6px; overflow: hidden;">
                  <div id="inspWaitBarFill" style="width: ${Math.min(100, Math.round((waitCount / Math.max(1, line.capacity || 50)) * 100))}%; height: 100%; background: ${waitCount > 50 ? 'var(--status-amber)' : (waitCount > 0 ? '#38bdf8' : 'rgba(255,255,255,0.2)')}; border-radius: 6px;"></div>
                </div>
              </div>
              <div id="inspWaitSub" class="route-graph-subtext">
                ${waitCount > 50 ? `⚠️ ${currentLang === 'de' ? 'Hoher Haltestellen-Rückstau' : 'Terminal backlog warning'}` : (waitCount > 0 ? `ℹ️ ${currentLang === 'de' ? 'Puffer im Normalbereich' : 'Normal buffering'}` : `✅ ${currentLang === 'de' ? 'Keine Wartezeiten' : 'Zero wait times'}`)}
              </div>
            </div>

            <!-- Graph Card 4: Cashflow & Perioden-Saldo -->
            <div class="route-graph-card">
              <div class="route-graph-card-header">
                <span class="route-graph-card-title">💰 ${currentLang === 'de' ? 'Ertrag & Saldo' : 'Earnings & Cashflow'}</span>
                <span id="inspEarnBadge" class="route-graph-card-badge" style="color: ${curCash >= 0 ? 'var(--status-emerald)' : 'var(--status-rose)'};">
                  ${formatMoney(curCash, true)}${cashUnit}
                </span>
              </div>
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 4px; margin: 6px 0; font-family: var(--font-mono); font-size: 0.76rem;">
                <div style="background: rgba(255,255,255,0.03); padding: 4px 6px; border-radius: 4px;">
                  <span style="color: var(--text-dim); font-size: 0.68rem;">${currentLang === 'de' ? 'Ø Jahr:' : 'Ø Year:'}</span> <strong id="inspEarnYear" style="color: ${cashYear >= 0 ? '#6ee7b7' : '#fca5a5'};">${formatMoney(cashYear, true)}</strong>
                </div>
                <div style="background: rgba(255,255,255,0.03); padding: 4px 6px; border-radius: 4px;">
                  <span style="color: var(--text-dim); font-size: 0.68rem;">${currentLang === 'de' ? 'Ø Monat:' : 'Ø Month:'}</span> <strong id="inspEarnMonth" style="color: ${cashMonth >= 0 ? '#6ee7b7' : '#fca5a5'};">${formatMoney(cashMonth, true)}</strong>
                </div>
              </div>
              <div id="inspEarnLive" class="route-graph-subtext">
                Live: <strong style="color: #fff;">${formatMoney(line.cashflow60s || 0, true)}/m</strong> • ${currentLang === 'de' ? 'Takt:' : 'Interval:'} ${formatFreq(line.frequency)}
              </div>
            </div>

          </div>

          <!-- High-Resolution Route Telemetry Time-Series Chart Box -->
          <div class="route-chart-box">
            <div class="route-chart-toolbar">
              <div>
                <div style="display: flex; align-items: center; gap: 8px;">
                  <span style="font-size: 1.25rem;">📊</span>
                  <strong style="font-size: 1rem; color: #fff;">${currentLang === 'de' ? 'Live-Telemetriekurve & Zeitverlauf' : 'Route Telemetry Time-Series'}</strong>
                </div>
                <div style="font-size: 0.76rem; color: var(--text-muted); margin-top: 2px;">
                  ${currentLang === 'de' ? 'Geplottet über Ingame-Datum & Zeitverlauf dieser Linie' : 'Plotted over in-game calendar date & route time-series'}
                </div>
              </div>

              <!-- Metric Selector Pills -->
              <div class="route-chart-pills">
                <button class="route-chart-pill ${inspectorMetric === 'util' ? 'active' : ''}" id="btnMetricUtil" onclick="window.dashboard.setInspectorMetric('util')">📊 ${currentLang === 'de' ? 'Auslastung' : 'Utilization'}</button>
                <button class="route-chart-pill ${inspectorMetric === 'load' ? 'active' : ''}" id="btnMetricLoad" onclick="window.dashboard.setInspectorMetric('load')">📦 ${currentLang === 'de' ? 'Ladung / Kapazität' : 'Load / Cap'}</button>
                <button class="route-chart-pill ${inspectorMetric === 'cashflow' ? 'active' : ''}" id="btnMetricCash" onclick="window.dashboard.setInspectorMetric('cashflow')">💰 ${currentLang === 'de' ? 'Cashflow' : 'Cashflow'}</button>
                <button class="route-chart-pill ${inspectorMetric === 'waiting' ? 'active' : ''}" id="btnMetricWait" onclick="window.dashboard.setInspectorMetric('waiting')">👥 ${currentLang === 'de' ? 'Wartende' : 'Waiting'}</button>
                <button class="route-chart-pill ${inspectorMetric === 'speed' ? 'active' : ''}" id="btnMetricSpeed" onclick="window.dashboard.setInspectorMetric('speed')">⚡ ${currentLang === 'de' ? 'Speed' : 'Speed'}</button>
              </div>

              <!-- Time Horizon Pills -->
              <div class="route-chart-pills">
                <button class="route-chart-pill ${inspectorHorizon === 'year' ? 'active' : ''}" id="btnInspHYear" onclick="window.dashboard.setInspectorHorizon('year')">📅 ${currentLang === 'de' ? 'In-Game Jahr' : 'Game Year'}</button>
                <button class="route-chart-pill ${inspectorHorizon === 'month' ? 'active' : ''}" id="btnInspHMonth" onclick="window.dashboard.setInspectorHorizon('month')">🗓️ ${currentLang === 'de' ? 'In-Game Monat' : 'Game Month'}</button>
                <button class="route-chart-pill ${inspectorHorizon === '1m' ? 'active' : ''}" id="btnInspH1m" onclick="window.dashboard.setInspectorHorizon('1m')">⚡ 1m</button>
                <button class="route-chart-pill ${inspectorHorizon === '5m' ? 'active' : ''}" id="btnInspH5m" onclick="window.dashboard.setInspectorHorizon('5m')">⏱️ 5m</button>
                <button class="route-chart-pill ${inspectorHorizon === '15m' ? 'active' : ''}" id="btnInspH15m" onclick="window.dashboard.setInspectorHorizon('15m')">⏳ 15m</button>
                <button class="route-chart-pill ${inspectorHorizon === '30m' ? 'active' : ''}" id="btnInspH30m" onclick="window.dashboard.setInspectorHorizon('30m')">📅 30m</button>
                <button class="route-chart-pill ${inspectorHorizon === 'all' ? 'active' : ''}" id="btnInspHall" onclick="window.dashboard.setInspectorHorizon('all')">🌐 ${currentLang === 'de' ? 'Gesamt' : 'All'}</button>
              </div>
            </div>

            <div class="route-chart-canvas-wrapper">
              <canvas id="chartInspectorCanvas"></canvas>
            </div>

            <div class="route-chart-stats-footer">
              <div>${currentLang === 'de' ? 'Aktuell' : 'Current'}: <strong style="color: #fff;" id="statInspectorCur">--</strong></div>
              <div>${currentLang === 'de' ? 'Minimum' : 'Minimum'}: <strong style="color: var(--status-rose);" id="statInspectorMin">--</strong></div>
              <div>${currentLang === 'de' ? 'Maximum' : 'Maximum'}: <strong style="color: var(--status-emerald);" id="statInspectorMax">--</strong></div>
              <div>${currentLang === 'de' ? 'Durchschnitt' : 'Average'}: <strong style="color: var(--accent-cyan);" id="statInspectorAvg">--</strong></div>
            </div>
          </div>

          <!-- Assigned Vehicles Table -->
          <h3 style="font-size: 0.95rem; font-weight: 700; color: #fff; margin-bottom: 10px;">${currentLang === 'de' ? 'Eingesetzte Fahrzeugflotte' : 'Assigned Vehicle Units'}</h3>
          <div style="overflow-x: auto;">
            <table class="telemetry-table" style="font-size: 0.82rem;">
              <thead>
                <tr>
                  <th>${currentLang === 'de' ? 'Fahrzeug' : 'Vehicle Name'}</th>
                  <th>${currentLang === 'de' ? 'Kapazität' : 'Capacity'}</th>
                  <th>${currentLang === 'de' ? 'Aktuelle Ladung' : 'Current Load'}</th>
                  <th>${currentLang === 'de' ? 'Zustand %' : 'Condition %'}</th>
                  <th>${currentLang === 'de' ? 'Kostenstrafe' : 'Cost Penalty'}</th>
                  <th>${currentLang === 'de' ? 'Alter' : 'Age'}</th>
                </tr>
              </thead>
              <tbody id="inspVehiclesBody">
                ${(line.vehicles || []).map(v => `
                  <tr>
                    <td style="font-weight: 600; color: #fff;">${escapeHtml(v.name || `Vehicle #${v.id}`)}</td>
                    <td class="td-mono">${v.capacity || 0}</td>
                    <td class="td-mono" style="font-weight: 700; color: var(--accent-cyan);">${v.load || 0}</td>
                    <td class="td-mono" style="color: ${v.maintState >= 70 ? 'var(--status-emerald)' : 'var(--status-amber)'};">${v.maintState || 100}%</td>
                    <td class="td-mono" style="color: ${v.costPenalty > 0 ? 'var(--status-rose)' : 'var(--text-muted)'};">${v.costPenalty > 0 ? `+${v.costPenalty}%` : '0%'}</td>
                    <td class="td-mono">${formatAge(v.ageYears)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else {
      // Route has not changed: update live values directly to preserve the canvas and chart instance
      const elCurCash = document.getElementById('inspCurCash');
      if (elCurCash) {
        elCurCash.textContent = `${formatMoney(curCash, true)}${cashUnit}`;
        elCurCash.style.color = curCash >= 0 ? 'var(--status-emerald)' : 'var(--status-rose)';
      }
      const elSub = document.getElementById('inspHeaderSub');
      if (elSub) {
        elSub.textContent = `ID: ${line.id} • ${townsStr ? `📍 ${townsStr} • ` : ''}${line.vehicleCount || 0} ${currentLang === 'de' ? 'Fahrzeuge' : 'units'} • Ø ${formatAge(line.avgAgeYears)}`;
      }
      const elSparkWrap = document.getElementById('inspSparkSvgWrap');
      if (elSparkWrap) elSparkWrap.innerHTML = sparkSvgLarge;
      const elUtilBadge = document.getElementById('inspCurUtilBadge');
      if (elUtilBadge) {
        elUtilBadge.textContent = `${curUtil}%`;
        elUtilBadge.style.color = curUtil >= 65 ? 'var(--status-emerald)' : (curUtil >= 25 ? 'var(--status-amber)' : 'var(--status-rose)');
      }
      const elUtilSub = document.getElementById('inspUtilSub');
      if (elUtilSub) elUtilSub.innerHTML = `Ø: <strong style="color: #fff;">${line.avgUtil60s || curUtil}%</strong> • Min: ${minUtil}% • Max: ${maxUtil}%`;
      
      const elLoadBadge = document.getElementById('inspLoadBadge');
      if (elLoadBadge) elLoadBadge.textContent = `${line.load || 0} / ${line.capacity || 0}`;
      const elLoadBar = document.getElementById('inspLoadBarFill');
      if (elLoadBar) {
        elLoadBar.className = `load-bar-fill ${barClass}`;
        elLoadBar.style.width = `${Math.min(100, curUtil)}%`;
      }
      const elLoadSub = document.getElementById('inspLoadSub');
      if (elLoadSub) elLoadSub.innerHTML = `${Math.max(0, (line.capacity || 0) - (line.load || 0))} ${currentLang === 'de' ? 'freie Plätze' : 'free slots'} • <strong style="color: #fff;">${line.vehicleCount || 0}</strong> ${currentLang === 'de' ? 'Fahrzeuge' : 'units'}`;

      const elWaitBadge = document.getElementById('inspWaitBadge');
      if (elWaitBadge) {
        elWaitBadge.textContent = `${waitCount} ${unitLabel}`;
        elWaitBadge.style.color = waitCount > 50 ? 'var(--status-amber)' : (waitCount > 0 ? '#cbd5e1' : 'var(--text-dim)');
      }
      const elWaitBar = document.getElementById('inspWaitBarFill');
      if (elWaitBar) {
        elWaitBar.style.width = `${Math.min(100, Math.round((waitCount / Math.max(1, line.capacity || 50)) * 100))}%`;
        elWaitBar.style.background = waitCount > 50 ? 'var(--status-amber)' : (waitCount > 0 ? '#38bdf8' : 'rgba(255,255,255,0.2)');
      }
      const elWaitSub = document.getElementById('inspWaitSub');
      if (elWaitSub) elWaitSub.innerHTML = waitCount > 50 ? `⚠️ ${currentLang === 'de' ? 'Hoher Haltestellen-Rückstau' : 'Terminal backlog warning'}` : (waitCount > 0 ? `ℹ️ ${currentLang === 'de' ? 'Puffer im Normalbereich' : 'Normal buffering'}` : `✅ ${currentLang === 'de' ? 'Keine Wartezeiten' : 'Zero wait times'}`);

      const elEarnBadge = document.getElementById('inspEarnBadge');
      if (elEarnBadge) {
        elEarnBadge.textContent = `${formatMoney(curCash, true)}${cashUnit}`;
        elEarnBadge.style.color = curCash >= 0 ? 'var(--status-emerald)' : 'var(--status-rose)';
      }
      const elEarnYear = document.getElementById('inspEarnYear');
      if (elEarnYear) {
        elEarnYear.textContent = formatMoney(cashYear, true);
        elEarnYear.style.color = cashYear >= 0 ? '#6ee7b7' : '#fca5a5';
      }
      const elEarnMonth = document.getElementById('inspEarnMonth');
      if (elEarnMonth) {
        elEarnMonth.textContent = formatMoney(cashMonth, true);
        elEarnMonth.style.color = cashMonth >= 0 ? '#6ee7b7' : '#fca5a5';
      }
      const elEarnLive = document.getElementById('inspEarnLive');
      if (elEarnLive) elEarnLive.innerHTML = `Live: <strong style="color: #fff;">${formatMoney(line.cashflow60s || 0, true)}/m</strong> • ${currentLang === 'de' ? 'Takt:' : 'Interval:'} ${formatFreq(line.frequency)}`;

      const elVehiclesBody = document.getElementById('inspVehiclesBody');
      if (elVehiclesBody) {
        elVehiclesBody.innerHTML = (line.vehicles || []).map(v => `
          <tr>
            <td style="font-weight: 600; color: #fff;">${escapeHtml(v.name || `Vehicle #${v.id}`)}</td>
            <td class="td-mono">${v.capacity || 0}</td>
            <td class="td-mono" style="font-weight: 700; color: var(--accent-cyan);">${v.load || 0}</td>
            <td class="td-mono" style="color: ${v.maintState >= 70 ? 'var(--status-emerald)' : 'var(--status-amber)'};">${v.maintState || 100}%</td>
            <td class="td-mono" style="color: ${v.costPenalty > 0 ? 'var(--status-rose)' : 'var(--text-muted)'};">${v.costPenalty > 0 ? `+${v.costPenalty}%` : '0%'}</td>
            <td class="td-mono">${formatAge(v.ageYears)}</td>
          </tr>
        `).join('');
      }
    }

    renderInspectorChart();
  }

  async function fetchRouteHistory(lid) {
    if (!lid) return;
    try {
      const res = await fetch(`/api/line/${lid}/history`);
      if (res.ok) {
        const json = await res.json();
        routeHistoryCache[lid] = json;
        if (selectedRouteId === lid) {
          renderInspectorChart();
        }
      }
    } catch (e) {
      console.warn('Error fetching line history:', e);
    }
  }

  function renderInspectorChart() {
    const canvas = document.getElementById('chartInspectorCanvas');
    if (!canvas || !window.Chart || !selectedRouteId) return;

    if (chartRouteInspector && (chartRouteInspector.canvas !== canvas || !document.body.contains(chartRouteInspector.canvas))) {
      try { chartRouteInspector.destroy(); } catch (e) {}
      chartRouteInspector = null;
    }

    const cached = routeHistoryCache[selectedRouteId];
    if (!cached) {
      fetchRouteHistory(selectedRouteId);
      return;
    }
    const history = Array.isArray(cached) ? cached : (cached.history || []);
    const calendar = (!Array.isArray(cached) && cached.calendar) ? cached.calendar : { byYear: [], byMonth: [] };

    let pts = [];
    let labels = [];

    if (inspectorHorizon === 'year') {
      pts = calendar.byYear || [];
      if (pts.length === 0 && history.length > 0) {
        const yMap = {};
        for (const pt of history) {
          const yr = pt.gameDate ? (pt.gameDate.split('.')[2] || '2181') : '2181';
          if (!yMap[yr]) yMap[yr] = { year: yr, cashflow: pt.cashflow || 0, util: pt.utilization || 0, load: pt.load || 0, capacity: pt.capacity || 0, waiting: pt.waiting || 0, speed: pt.speed || 0, count: 1 };
          else {
            yMap[yr].cashflow += (pt.cashflow || 0);
            yMap[yr].util += (pt.utilization || 0);
            yMap[yr].load += (pt.load || 0);
            yMap[yr].capacity += (pt.capacity || 0);
            yMap[yr].waiting += (pt.waiting || 0);
            yMap[yr].speed += (pt.speed || 0);
            yMap[yr].count++;
          }
        }
        pts = Object.keys(yMap).sort().map(k => {
          const y = yMap[k];
          return {
            year: k,
            cashflow: Math.round(y.cashflow / y.count),
            utilization: Math.round(y.util / y.count),
            load: Math.round((y.load / y.count) * 10) / 10,
            capacity: Math.round(y.capacity / y.count),
            waiting: Math.round(y.waiting / y.count),
            speed: Math.round(y.speed / y.count)
          };
        });
      }
      labels = pts.map(p => `${p.year}`);
    } else if (inspectorHorizon === 'month') {
      pts = calendar.byMonth || [];
      if (pts.length === 0 && history.length > 0) {
        const mMap = {};
        for (const pt of history) {
          const mKey = pt.gameDate ? (pt.gameDate.length >= 7 ? pt.gameDate.substring(3) : pt.gameDate) : 'Mon';
          if (!mMap[mKey]) mMap[mKey] = { label: mKey, cashflow: pt.cashflow || 0, util: pt.utilization || 0, load: pt.load || 0, capacity: pt.capacity || 0, waiting: pt.waiting || 0, speed: pt.speed || 0, count: 1 };
          else {
            mMap[mKey].cashflow += (pt.cashflow || 0);
            mMap[mKey].util += (pt.utilization || 0);
            mMap[mKey].load += (pt.load || 0);
            mMap[mKey].capacity += (pt.capacity || 0);
            mMap[mKey].waiting += (pt.waiting || 0);
            mMap[mKey].speed += (pt.speed || 0);
            mMap[mKey].count++;
          }
        }
        pts = Object.keys(mMap).map(k => {
          const m = mMap[k];
          return {
            label: m.label,
            cashflow: Math.round(m.cashflow / m.count),
            utilization: Math.round(m.util / m.count),
            load: Math.round((m.load / m.count) * 10) / 10,
            capacity: Math.round(m.capacity / m.count),
            waiting: Math.round(m.waiting / m.count),
            speed: Math.round(m.speed / m.count)
          };
        });
      }
      labels = pts.map(p => p.label || p.monthKey || (currentLang === 'de' ? 'Monat' : 'Month'));
    } else {
      if (history.length === 0) return;
      const msMap = { '1m': 60000, '5m': 300000, '15m': 900000, '30m': 1800000, 'all': Infinity };
      const maxAge = msMap[inspectorHorizon] || 300000;
      const now = Date.now();
      pts = maxAge === Infinity ? history : history.filter(p => (now - p.time) <= maxAge);
      if (pts.length === 0) pts = history.slice(-30);
      labels = pts.map(p => {
        if (p.gameDate) return p.gameDate;
        const d = new Date(p.time);
        return `${d.getMinutes()}:${d.getSeconds().toString().padStart(2, '0')}`;
      });
    }

    if (pts.length === 0) return;

    let datasets = [];
    let yFormat = (val) => val;
    let statVals = [];
    const pRadius = pts.length <= 1 ? 7 : (pts.length <= 5 ? 5 : (pts.length > 50 ? 0 : 3));

    if (inspectorMetric === 'util') {
      const dataUtil = pts.map(p => p.utilization || p.util || 0);
      statVals = dataUtil;
      datasets = [{
        label: currentLang === 'de' ? 'Auslastung (%)' : 'Utilization (%)',
        data: dataUtil,
        borderColor: '#10b981',
        backgroundColor: 'rgba(16, 185, 129, 0.15)',
        fill: true,
        tension: 0.25,
        borderWidth: 2.2,
        pointRadius: pRadius,
        pointBackgroundColor: '#10b981',
        pointHoverRadius: 8
      }];
      yFormat = (val) => `${val}%`;
    } else if (inspectorMetric === 'load') {
      const dataLoad = pts.map(p => p.load || 0);
      const dataCap = pts.map(p => p.capacity || 0);
      statVals = dataLoad;
      datasets = [
        {
          label: currentLang === 'de' ? 'Ladung' : 'Load',
          data: dataLoad,
          borderColor: '#06b6d4',
          backgroundColor: 'rgba(6, 182, 212, 0.2)',
          fill: true,
          tension: 0.25,
          borderWidth: 2.2,
          pointRadius: pRadius,
          pointBackgroundColor: '#06b6d4',
          pointHoverRadius: 8
        },
        {
          label: currentLang === 'de' ? 'Kapazität' : 'Capacity',
          data: dataCap,
          borderColor: 'rgba(255, 255, 255, 0.35)',
          borderDash: [4, 4],
          fill: false,
          tension: 0,
          borderWidth: 1.5,
          pointRadius: 0
        }
      ];
      yFormat = (val) => `${val}`;
    } else if (inspectorMetric === 'cashflow') {
      const dataCash = pts.map(p => p.cashflow || 0);
      statVals = dataCash;
      const rateLabel = inspectorHorizon === 'year' ? (currentLang === 'de' ? 'Gewinn / Cashflow ($/Jahr)' : 'Cashflow ($/yr)') : (inspectorHorizon === 'month' ? (currentLang === 'de' ? 'Gewinn / Cashflow ($/Monat)' : 'Cashflow ($/mo)') : 'Cashflow ($/m)');
      datasets = [{
        label: rateLabel,
        data: dataCash,
        borderColor: '#38bdf8',
        backgroundColor: 'rgba(56, 189, 248, 0.15)',
        fill: true,
        tension: 0.25,
        borderWidth: 2.2,
        pointRadius: pRadius,
        pointBackgroundColor: '#38bdf8',
        pointHoverRadius: 8
      }];
      yFormat = (val) => formatMoney(val, true) + (inspectorHorizon === 'year' ? (currentLang === 'de' ? '/J' : '/yr') : (inspectorHorizon === 'month' ? (currentLang === 'de' ? '/M' : '/mo') : '/m'));
    } else if (inspectorMetric === 'waiting') {
      const dataWait = pts.map(p => p.waiting || 0);
      statVals = dataWait;
      datasets = [{
        label: currentLang === 'de' ? 'Wartende Einheiten' : 'Waiting Units',
        data: dataWait,
        borderColor: '#f59e0b',
        backgroundColor: 'rgba(245, 158, 11, 0.15)',
        fill: true,
        tension: 0.25,
        borderWidth: 2.2,
        pointRadius: pRadius,
        pointBackgroundColor: '#f59e0b',
        pointHoverRadius: 8
      }];
      yFormat = (val) => `${val}`;
    } else if (inspectorMetric === 'speed') {
      const dataSpeed = pts.map(p => p.speed || 0);
      statVals = dataSpeed;
      datasets = [{
        label: currentLang === 'de' ? 'Geschwindigkeit (km/h)' : 'Speed (km/h)',
        data: dataSpeed,
        borderColor: '#a855f7',
        backgroundColor: 'rgba(168, 85, 247, 0.15)',
        fill: true,
        tension: 0.25,
        borderWidth: 2.2,
        pointRadius: pRadius,
        pointBackgroundColor: '#a855f7',
        pointHoverRadius: 8
      }];
      yFormat = (val) => `${val} km/h`;
    }

    // Update Footer Stats
    if (statVals.length > 0) {
      const cur = statVals[statVals.length - 1];
      const min = Math.min(...statVals);
      const max = Math.max(...statVals);
      const avg = Math.round(statVals.reduce((a, b) => a + b, 0) / statVals.length);

      const elCur = document.getElementById('statInspectorCur');
      const elMin = document.getElementById('statInspectorMin');
      const elMax = document.getElementById('statInspectorMax');
      const elAvg = document.getElementById('statInspectorAvg');
      if (elCur) elCur.textContent = yFormat(cur);
      if (elMin) elMin.textContent = yFormat(min);
      if (elMax) elMax.textContent = yFormat(max);
      if (elAvg) elAvg.textContent = yFormat(avg);
    }

    if (chartRouteInspector) {
      chartRouteInspector.data.labels = labels;
      chartRouteInspector.data.datasets = datasets;
      if (chartRouteInspector.options.scales.y) {
        chartRouteInspector.options.scales.y.min = inspectorMetric === 'util' ? 0 : undefined;
        chartRouteInspector.options.scales.y.suggestedMax = inspectorMetric === 'util' ? 100 : undefined;
        chartRouteInspector.options.scales.y.ticks.callback = (v) => yFormat(v);
      }
      if (chartRouteInspector.options.plugins && chartRouteInspector.options.plugins.tooltip) {
        chartRouteInspector.options.plugins.tooltip.callbacks.label = (ctx) => `${ctx.dataset.label}: ${yFormat(ctx.raw)}`;
      }
      chartRouteInspector.update('none');
      return;
    }

    const ctx = canvas.getContext('2d');
    chartRouteInspector = new Chart(ctx, {
      type: 'line',
      data: {
        labels: labels,
        datasets: datasets
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: false,
        plugins: {
          legend: {
            display: inspectorMetric === 'load',
            labels: { color: '#cbd5e1', font: { size: 10 } }
          },
          tooltip: {
            callbacks: {
              label: (ctx) => `${ctx.dataset.label}: ${yFormat(ctx.raw)}`
            }
          }
        },
        scales: {
          x: {
            grid: { color: 'rgba(255, 255, 255, 0.05)' },
            ticks: { color: '#64748b', font: { size: 10 } }
          },
          y: {
            min: inspectorMetric === 'util' ? 0 : undefined,
            suggestedMax: inspectorMetric === 'util' ? 100 : undefined,
            grid: { color: 'rgba(255, 255, 255, 0.06)' },
            ticks: {
              color: '#cbd5e1',
              font: { size: 10 },
              callback: (v) => yFormat(v)
            }
          }
        }
      }
    });
  }

  function updateCityFilterBar(lines) {
    const bar = document.getElementById('cityFilterBar');
    if (!bar) return;
    const cities = new Set();
    lines.forEach(l => {
      if (l.towns && Array.isArray(l.towns) && l.towns.length > 0) {
        l.towns.forEach(t => { if (t && t.length <= 25) cities.add(t); });
      } else {
        const city = extractCityFromLineName(l.name);
        if (city && city.length <= 16) cities.add(city);
      }
    });

    const cityList = Array.from(cities).sort();
    const currentActive = tableCity;

    bar.innerHTML = `
      <span style="font-size: 0.78rem; font-weight: 700; color: var(--accent-cyan); text-transform: uppercase;">${currentLang === 'de' ? '🏙️ Städte-Korridore:' : '🏙️ Corridor Cities:'}</span>
      <button class="city-pill ${currentActive === 'ALL' ? 'active' : ''}" data-city="ALL" onclick="window.dashboard.setCityFilter('ALL')">${currentLang === 'de' ? 'Alle' : 'All'}</button>
      ${cityList.map(c => `
        <button class="city-pill ${currentActive === c ? 'active' : ''}" data-city="${escapeHtml(c)}" onclick="window.dashboard.setCityFilter('${escapeHtml(c)}')">${escapeHtml(c)}</button>
      `).join('')}
    `;
  }

  function updateRouteDropdowns(lines) {
    const select = document.getElementById('selectInspectorRoute');
    if (!select) return;
    const curVal = select.value || (selectedRouteId ? selectedRouteId.toString() : '');
    select.innerHTML = '<option value="">' + (currentLang === 'de' ? 'Linie zum Untersuchen auswählen...' : 'Select a route to inspect...') + '</option>' +
      lines.map(l => `<option value="${l.id}" ${l.id.toString() === curVal ? 'selected' : ''}>${escapeHtml(l.name)} (${l.carrierCategory || l.carrier})</option>`).join('');
    if (selectedRouteId) select.value = selectedRouteId;
  }

  // --- Public Interface ---
  window.dashboard = {
    getLanguage: function () {
      return currentLang;
    },

    setLanguage: function (lang) {
      currentLang = lang;
      localStorage.setItem('tf3_telemetry_lang', lang);

      const btnEn = document.getElementById('btnLangEN');
      const btnDe = document.getElementById('btnLangDE');
      if (btnEn) btnEn.classList.toggle('active', lang === 'en');
      if (btnDe) btnDe.classList.toggle('active', lang === 'de');

      // Update all elements with data-i18n, data-i18n-ph, data-i18n-title
      const dict = I18N[lang] || I18N.en;
      document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        if (dict[key] !== undefined) {
          if (dict[key].includes('<')) el.innerHTML = dict[key];
          else el.textContent = dict[key];
        }
      });
      document.querySelectorAll('[data-i18n-ph]').forEach(el => {
        const key = el.dataset.i18nPh;
        if (dict[key] !== undefined) el.placeholder = dict[key];
      });
      document.querySelectorAll('[data-i18n-title]').forEach(el => {
        const key = el.dataset.i18nTitle;
        if (dict[key] !== undefined) el.title = dict[key];
      });

      // Update dynamic collapse toggle texts based on current collapse state
      const txtWarn = document.getElementById('textWarningsPanelToggle');
      if (txtWarn) txtWarn.textContent = warningsPanelCollapsed ? (lang === 'de' ? 'Einblenden' : 'Show') : (lang === 'de' ? 'Einklappen' : 'Collapse');
      const txtWh = document.getElementById('textWarehousePanelToggle');
      if (txtWh) txtWh.textContent = warehousePanelCollapsed ? (lang === 'de' ? 'Einblenden' : 'Show') : (lang === 'de' ? 'Einklappen' : 'Collapse');
      const txtTrans = document.getElementById('textTransfersPanelToggle');
      if (txtTrans) txtTrans.textContent = transfersPanelCollapsed ? (lang === 'de' ? 'Einblenden' : 'Show') : (lang === 'de' ? 'Einklappen' : 'Collapse');

      // Reset route inspector & quick action dropdown so they re-render in new language
      lastRenderedInspectorRouteId = null;
      const selQuick = document.getElementById('selQuickActionLine');
      if (selQuick) selQuick.options.length = 0;

      if (latestData) {
        updateCityFilterBar(latestData.lines || []);
        updateRouteDropdowns(latestData.lines || []);
        renderTopKPIs(latestData);
        if (activeTab === 'tab-dashboard' || activeTab === 'tab-cockpit') renderCockpitView(latestData);
        else if (activeTab === 'tab-table') renderTableView(latestData);
        else if (activeTab === 'tab-finances') renderFinancesView(latestData);
        else if (activeTab === 'tab-wall-charts') renderWallOfCharts(latestData);
        else if (activeTab === 'tab-patterns') renderPatternsAndForecasting(latestData);
        else if (activeTab === 'tab-inspector') renderRouteInspector(latestData);
        else if (activeTab === 'tab-auto-fleet') renderAutoFleetView(latestData);

        if (window.FinanceHistory && latestData.finances) {
          window.FinanceHistory.renderTable(latestData.finances, lang);
          window.FinanceHistory.renderCharts(latestData.finances, lang);
        }

        const advModal = document.getElementById('fleetAdvisorModal');
        if (advModal && advModal.style.display !== 'none') {
          renderFleetAdvisorList();
        }
      }

      if (window.savegameEditor && typeof window.savegameEditor.onLanguageChange === 'function') {
        window.savegameEditor.onLanguageChange(lang);
      }
    },

    setRiskFilter: function (filter) {
      tableRiskFilter = filter;
      document.querySelectorAll('.filter-pill').forEach(b => {
        b.classList.remove('active');
      });
      const map = {
        'ALL': 'filterBtnAll',
        'SWAP': 'filterBtnSwap',
        'DEFICIT': 'filterBtnDeficit',
        'MAINT': 'filterBtnMaint',
        'BACKLOG': 'filterBtnBacklog',
        'GHOST': 'filterBtnGhost'
      };
      const activeBtn = document.getElementById(map[filter]);
      if (activeBtn) activeBtn.classList.add('active');

      if (latestData) renderTableView(latestData);
    },

    filterTopBleeders: function () {
      window.dashboard.switchTab('tab-table');
      window.dashboard.setRiskFilter('DEFICIT');
    },

    setTableCategory: function (cat) {
      tableCategory = cat;
      document.querySelectorAll('.cat-pill').forEach(b => {
        b.classList.toggle('active', b.dataset.cat === cat);
      });
      if (latestData) renderTableView(latestData);
    },

    setCityFilter: function (city) {
      tableCity = city;
      document.querySelectorAll('.city-pill').forEach(b => {
        b.classList.toggle('active', b.dataset.city === city);
      });
      if (latestData) renderTableView(latestData);
    },

    setWarningTypeFilter: function (type) {
      warnTypeFilter = type;
      const bAll = document.getElementById('btnWarnFilterAll');
      const bPax = document.getElementById('btnWarnFilterPax');
      const bCargo = document.getElementById('btnWarnFilterCargo');
      if (bAll) bAll.classList.toggle('active', type === 'ALL');
      if (bPax) bPax.classList.toggle('active', type === 'PAX');
      if (bCargo) bCargo.classList.toggle('active', type === 'CARGO');
      if (latestData) renderCockpitView(latestData);
    },

    setWarningCityFilter: function (city) {
      warnCityFilter = city;
      if (latestData) renderCockpitView(latestData);
    },

    setTableMode: function (mode) {
      tableDisplayMode = mode;
      localStorage.setItem('tf3_table_mode', mode);
      const bYear = document.getElementById('btnTableModeYear');
      const bMonth = document.getElementById('btnTableModeMonth');
      const bDay = document.getElementById('btnTableModeDay');
      const bLive = document.getElementById('btnTableModeLive');
      const bSess = document.getElementById('btnTableModeSession');
      if (bYear) bYear.classList.toggle('active', mode === 'year');
      if (bMonth) bMonth.classList.toggle('active', mode === 'month');
      if (bDay) bDay.classList.toggle('active', mode === 'day');
      if (bLive) bLive.classList.toggle('active', mode === 'live');
      if (bSess) bSess.classList.toggle('active', mode === 'session');
      if (latestData) renderTableView(latestData);
    },

    setGlobalHorizon: function (h) {
      selectedHorizon = h;
      localStorage.setItem('tf3_horizon', h);
      document.querySelectorAll('.horizon-pill').forEach(b => {
        b.classList.toggle('active', b.dataset.horizon === h);
      });

      if (latestData) {
        renderTopKPIs(latestData);
        if (activeTab === 'tab-finances') renderFinancesView(latestData);
        if (activeTab === 'tab-dashboard' || activeTab === 'tab-cockpit') renderCockpitView(latestData);
      }
    },

    setGlobalUnit: function (u) {
      selectedUnit = u;
      localStorage.setItem('tf3_unit', u);
      document.querySelectorAll('.unit-pill').forEach(b => {
        b.classList.toggle('active', b.dataset.unit === u);
      });

      if (latestData) {
        renderTopKPIs(latestData);
        if (activeTab === 'tab-finances') renderFinancesView(latestData);
        if (activeTab === 'tab-dashboard' || activeTab === 'tab-cockpit') renderCockpitView(latestData);
      }
    },

    sortTable: function (col) {
      if (tableSortColumn === col) {
        tableSortAsc = !tableSortAsc;
      } else {
        tableSortColumn = col;
        tableSortAsc = false;
      }
      if (latestData) renderTableView(latestData);
    },

    filterTable: function () {
      if (latestData) renderTableView(latestData);
    },

    setWarehouseFilter: function (filter) {
      warehouseFilter = filter;
      document.querySelectorAll('#btnWhFilterAll, #btnWhFilterSmall, #btnWhFilterLarge, #btnWhFilterCargo').forEach(btn => {
        btn.classList.remove('active');
      });
      const activeBtn = document.getElementById(
        filter === 'ALL' ? 'btnWhFilterAll' :
        filter === 'OVERFLOW' ? 'btnWhFilterSmall' :
        filter === 'UNDERUTILIZED' ? 'btnWhFilterLarge' : 'btnWhFilterCargo'
      );
      if (activeBtn) activeBtn.classList.add('active');
      if (latestData) renderWarehouseMonitor(latestData);
    },

    filterWarehouses: function () {
      const input = document.getElementById('warehouseSearchInput');
      warehouseSearchQuery = input ? input.value.trim() : '';
      if (latestData) renderWarehouseMonitor(latestData);
    },

    selectRoute: function (id) {
      if (!id) return;
      selectedRouteId = parseInt(id, 10);
      lastRenderedInspectorRouteId = null;
      if (chartRouteInspector) {
        try { chartRouteInspector.destroy(); } catch (e) {}
        chartRouteInspector = null;
      }
      fetchRouteHistory(selectedRouteId);
      if (latestData) renderRouteInspector(latestData);
    },

    openRouteDetails: function (id) {
      if (!id) return;
      selectedRouteId = parseInt(id, 10);
      lastRenderedInspectorRouteId = null;
      if (chartRouteInspector) {
        try { chartRouteInspector.destroy(); } catch (e) {}
        chartRouteInspector = null;
      }
      fetchRouteHistory(selectedRouteId);
      const sel = document.getElementById('selectInspectorRoute');
      if (sel) sel.value = selectedRouteId.toString();
      const btn = document.querySelector('.tab-btn[data-tab="tab-inspector"]');
      if (btn) btn.click();
    },

    setInspectorMetric: function (metric) {
      inspectorMetric = metric;
      document.querySelectorAll('#btnMetricUtil, #btnMetricLoad, #btnMetricCash, #btnMetricWait, #btnMetricSpeed').forEach(b => {
        b.classList.remove('active');
      });
      const map = {
        'util': 'btnMetricUtil',
        'load': 'btnMetricLoad',
        'cashflow': 'btnMetricCash',
        'waiting': 'btnMetricWait',
        'speed': 'btnMetricSpeed'
      };
      const activeBtn = document.getElementById(map[metric]);
      if (activeBtn) activeBtn.classList.add('active');
      if (chartRouteInspector) {
        chartRouteInspector.destroy();
        chartRouteInspector = null;
      }
      renderInspectorChart();
    },

    setInspectorHorizon: function (h) {
      inspectorHorizon = h;
      document.querySelectorAll('#btnInspHYear, #btnInspHMonth, #btnInspH1m, #btnInspH5m, #btnInspH15m, #btnInspH30m, #btnInspHall').forEach(b => {
        b.classList.remove('active');
      });
      const map = {
        'year': 'btnInspHYear',
        'month': 'btnInspHMonth',
        '1m': 'btnInspH1m',
        '5m': 'btnInspH5m',
        '15m': 'btnInspH15m',
        '30m': 'btnInspH30m',
        'all': 'btnInspHall'
      };
      const activeBtn = document.getElementById(map[h]);
      if (activeBtn) activeBtn.classList.add('active');
      if (chartRouteInspector) {
        chartRouteInspector.destroy();
        chartRouteInspector = null;
      }
      renderInspectorChart();
    },

    setWallCarrierFilter: function (cat) {
      wallCarrierFilter = cat;
      const bAll = document.getElementById('btnWallCarrierAll');
      const bRoad = document.getElementById('btnWallCarrierRoad');
      const bRail = document.getElementById('btnWallCarrierRail');
      const bWater = document.getElementById('btnWallCarrierWater');
      const bAir = document.getElementById('btnWallCarrierAir');
      if (bAll) bAll.classList.toggle('active', cat === 'ALL');
      if (bRoad) bRoad.classList.toggle('active', cat === 'ROAD');
      if (bRail) bRail.classList.toggle('active', cat === 'RAIL');
      if (bWater) bWater.classList.toggle('active', cat === 'WATER');
      if (bAir) bAir.classList.toggle('active', cat === 'AIR');
      if (latestData) renderWallOfCharts(latestData);
    },

    setWallHorizonMode: function (mode) {
      wallHorizonMode = mode;
      const bYear = document.getElementById('btnWallHorizonYear');
      const bMonth = document.getElementById('btnWallHorizonMonth');
      const bLive = document.getElementById('btnWallHorizonLive');
      if (bYear) bYear.classList.toggle('active', mode === 'year');
      if (bMonth) bMonth.classList.toggle('active', mode === 'month');
      if (bLive) bLive.classList.toggle('active', mode === 'live');
      if (latestData) renderWallOfCharts(latestData);
    },

    setWallSpan: function (span) {
      wallSpan = span;
      const b10 = document.getElementById('btnWallSpan10');
      const b25 = document.getElementById('btnWallSpan25');
      const b50 = document.getElementById('btnWallSpan50');
      const bAll = document.getElementById('btnWallSpanAll');
      if (b10) b10.classList.toggle('active', span === '10');
      if (b25) b25.classList.toggle('active', span === '25');
      if (b50) b50.classList.toggle('active', span === '50');
      if (bAll) bAll.classList.toggle('active', span === 'all');
      if (latestData) renderWallOfCharts(latestData);
    },

    setWallLineFocus: function (lineId) {
      wallLineFocusId = (lineId && lineId !== 'ALL') ? lineId.toString() : 'ALL';
      const sel = document.getElementById('wallLineFocusSelect');
      if (sel && sel.value !== wallLineFocusId) sel.value = wallLineFocusId;
      const btnOpen = document.getElementById('btnOpenFocusedLine');
      if (btnOpen) btnOpen.style.display = (wallLineFocusId !== 'ALL') ? 'inline-flex' : 'none';
      if (latestData) renderWallOfCharts(latestData);
    },

    openSelectedWallLineDetails: function () {
      const sel = document.getElementById('wallLineFocusSelect');
      const lid = (sel && sel.value) ? sel.value : wallLineFocusId;
      if (lid && lid !== 'ALL') {
        window.dashboard.openRouteDetails(parseInt(lid, 10));
      } else {
        showToast(currentLang === 'de' ? 'Bitte zuerst eine Linie im Dropdown auswählen' : 'Please select a line in the dropdown first', 'info');
      }
    },

    setChartHorizon: function (h) {
      chartHorizon = h;
      document.querySelectorAll('.horizon-pill').forEach(btn => {
        btn.classList.toggle('active', btn.textContent.includes(h));
      });
      if (latestData) renderWallOfCharts(latestData);
    },

    setTreasuryHorizon: function (h, btn) {
      treasuryHorizon = h;
      document.querySelectorAll('#btnTreasury5m, #btnTreasury15m, #btnTreasury30m, #btnTreasury1h').forEach(b => {
        b.classList.remove('active');
      });
      const activeBtn = document.getElementById(h === '5m' ? 'btnTreasury5m' : (h === '15m' ? 'btnTreasury15m' : (h === '30m' ? 'btnTreasury30m' : 'btnTreasury1h')));
      if (activeBtn) activeBtn.classList.add('active');
      else if (btn) btn.classList.add('active');

      renderTreasuryChart();
    },

    resetSession: async function () {
      try {
        showToast(currentLang === 'de' ? '⏳ Setze Session & Saldo zurück...' : '⏳ Resetting session statistics...');
        const res = await fetch('/api/reset', { method: 'POST' });
        const json = await res.json();
        showToast('✅ ' + (json.message || 'Session reset successful!'));
        const liveRes = await fetch('/api/live');
        if (liveRes.ok) {
          const d = await liveRes.json();
          handleTelemetryTick(d);
        }
      } catch (e) {
        showToast('❌ Error resetting: ' + e.message, 'error');
      }
    },

    switchTab: function (tabId) {
      const btn = document.querySelector(`.tab-btn[data-tab="${tabId}"]`);
      if (btn) btn.click();
    },

    handleAdvisoryAction: function (type) {
      if (type === 'DEFICIT_LINES') {
        window.dashboard.switchTab('tab-table');
        window.dashboard.setRiskFilter('DEFICIT');
      } else if (type === 'FLEET_MAINTENANCE') {
        window.dashboard.switchTab('tab-table');
        window.dashboard.setRiskFilter('MAINT');
      }
    },

    openDateCalibration: function () {
      const modal = document.getElementById('dateCalibModal');
      if (modal) modal.classList.add('open');
    },

    closeDateCalibration: function () {
      const modal = document.getElementById('dateCalibModal');
      if (modal) modal.classList.remove('open');
    },

    syncGameDate: async function () {
      const input = document.getElementById('inputCalibDate');
      const selectSpeed = document.getElementById('selectCalibSpeed');
      const msg = document.getElementById('dateCalibSuccessMsg');
      const msgText = document.getElementById('dateCalibSuccessText');

      const anchorDate = input ? input.value.trim() : '1984-06-15';
      const speedFactor = selectSpeed ? parseFloat(selectSpeed.value) : 1.0;
      const isPaused = speedFactor === 0.0;

      try {
        const res = await fetch('/api/calibration/date', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ anchorDate, speedFactor, isPaused, syncWithCurrentTime: true })
        });
        const json = await res.json();
        if (json.success) {
          const headerDate = document.getElementById('headerGameDate');
          if (headerDate && json.currentDate) headerDate.textContent = json.currentDate;
          if (msg) {
            msg.style.display = 'flex';
            if (msgText) msgText.textContent = `✓ ${json.currentDate || anchorDate}`;
            setTimeout(() => { msg.style.display = 'none'; }, 3000);
          }
        }
      } catch (e) {
        alert('Date sync error: ' + e.message);
      }
    },

    openQrModal: function () {
      const modal = document.getElementById('qrModalBackdrop');
      if (modal) modal.classList.add('open');
    },

    closeQrModal: function (e, force) {
      if (force || (e && e.target.id === 'qrModalBackdrop')) {
        const modal = document.getElementById('qrModalBackdrop');
        if (modal) modal.classList.remove('open');
      }
    },

    openFleetAdvisorModal: function () {
      const modal = document.getElementById('fleetAdvisorModal');
      if (modal) {
        modal.style.display = 'flex';
        renderFleetAdvisorList();
      }
    },

    closeFleetAdvisorModal: function () {
      const modal = document.getElementById('fleetAdvisorModal');
      if (modal) modal.style.display = 'none';
    },

    setAdvisorModalTab: function (tab) {
      advisorModalTab = tab;
      document.querySelectorAll('.cyber-modal-tabs .modal-tab-btn').forEach(btn => btn.classList.remove('active'));
      const activeBtn = document.getElementById(tab === 'ALL' ? 'modalTabAll' : (tab === 'PAX' ? 'modalTabPax' : 'modalTabCargo'));
      if (activeBtn) activeBtn.classList.add('active');
      renderFleetAdvisorList();
    },

    openVehicleAdviceModal: function (lineId) {
      if (!latestData || !latestData.lines) return;
      const line = latestData.lines.find(l => l.id === lineId);
      if (!line || !line.vehicleAdvice) return;
      window.dashboard.openFleetAdvisorModal();
      setTimeout(() => {
        const card = document.getElementById(`advCard-${lineId}`);
        if (card) {
          card.scrollIntoView({ behavior: 'smooth', block: 'center' });
          card.style.borderColor = 'var(--accent-cyan)';
          card.style.boxShadow = '0 0 25px rgba(6, 182, 212, 0.5)';
        }
      }, 100);
    },

    triggerManualBuy: function (lineId, lineName) {
      triggerManualBuy(lineId, lineName);
    },

    triggerManualOverhaul: function (lineId, lineName) {
      triggerManualOverhaul(lineId, lineName);
    },

    executeFleetAction: function (cmd, lineId, vehicleId, lineName) {
      executeFleetAction(cmd, lineId, vehicleId, lineName);
    },

    executeTransfer: function (fromLineId, toLineId, vehicleId, fromLineName, toLineName) {
      executeTransfer(fromLineId, toLineId, vehicleId, fromLineName, toLineName);
    },

    toggleAutopilotMaster: function () {
      toggleAutopilotMaster();
    },

    updateFleetConfig: function () {
      updateFleetConfig();
    },

    refreshFleetLog: function () {
      refreshFleetLog();
    },

    setAutopilotPreset: function (preset) {
      setAutopilotPreset(preset);
    },

    triggerSwapLine: function (lineId, lineName, targetModel) {
      triggerSwapLine(lineId, lineName, targetModel);
    },

    triggerSwapAllLines: function () {
      triggerSwapAllLines();
    },

    executeAllTransfers: function () {
      executeAllTransfers();
    },

    toggleAutoShift: function () {
      toggleAutoShift();
    },

    renderAutoFleetView: function (data) {
      renderAutoFleetView(data);
    },

    toggleWarningsExpand: function () {
      toggleWarningsExpand();
    },

    toggleWarningsPanel: function () {
      toggleWarningsPanel();
    },

    toggleTransfersExpand: function () {
      toggleTransfersExpand();
    },

    toggleTransfersPanel: function () {
      toggleTransfersPanel();
    },

    toggleWarehousePanel: function () {
      toggleWarehousePanel();
    },

    showToast: function (msg, type) {
      showToast(msg, type);
    }
  };

  let advisorModalTab = 'ALL';

  // Smart Anti-Ping-Pong Vehicle Reassignment Engine
  // Always respects server-verified transferSuggestions with multi-window confirmation,
  // traffic-jam and anti-ping-pong/circular cooldown guards!
  function computeLineTransfers(allLines) {
    if (latestData && Array.isArray(latestData.transferSuggestions)) {
      return latestData.transferSuggestions.map(s => {
        const fromLine = allLines.find(l => Number(l.id) === Number(s.fromLineId));
        const toLine = allLines.find(l => Number(l.id) === Number(s.toLineId));
        const fromTowns = s.fromTowns || fromLine?.towns || [];
        const toTowns = s.toTowns || toLine?.towns || [];
        const sameCity = fromTowns.length > 0 && toTowns.length > 0 && fromTowns.some(t => toTowns.includes(t));
        return {
          from: fromLine || { id: s.fromLineId, name: s.fromLineName, avgUtil60s: s.donorUtil1m, vehicleCount: 1, towns: fromTowns },
          to: toLine || { id: s.toLineId, name: s.toLineName, totalWaiting: s.receiverWaiting, cargoType: s.cargoType, towns: toTowns },
          fromId: s.fromLineId,
          toId: s.toLineId,
          fromName: s.fromLineName,
          toName: s.toLineName,
          vehicleId: s.vehicleId,
          count: s.count || 1,
          isPax: s.isPax !== undefined ? s.isPax : (s.carrier === 'ROAD_PERSON' || s.cargoType === 'Passagiere' || !!fromLine?.isOpnv),
          model: s.vehicleModel || fromLine?.vehicleAdvice?.currentShort || '',
          cargoType: s.cargoType || 'Fracht',
          sameCity,
          benefit: s.benefit,
          benefitEn: s.benefitEn,
          reason: s.reason,
          reasonEn: s.reasonEn,
          antiPingPong: true
        };
      });
    }
    return [];
  }

  function renderTransferCards(transfers, withPerLineTitle = true) {
    const de = currentLang === 'de';
    const autoShiftActive = !!(latestData?.autoFleet?.autoShift);

    if (transfers.length === 0) {
      return `
        <div style="background: rgba(15, 23, 42, 0.6); border: 1px solid var(--border-glass); border-radius: 8px; padding: 14px 18px; margin-bottom: 14px;">
          <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px;">
            <div style="display: flex; align-items: center; gap: 8px;">
              <span style="font-size: 1.1rem;">🔁</span>
              <strong style="color: #fff; font-size: 0.92rem;">${de ? 'Fahrzeuge umverteilen (Linie ➔ Linie)' : 'Reassign Vehicles (Line ➔ Line)'}</strong>
              <span class="badge" style="background: rgba(16, 185, 129, 0.15); color: var(--status-emerald); font-size: 0.7rem; border: 1px solid rgba(16, 185, 129, 0.3);">
                🛡️ ${de ? 'Anti-Ping-Pong aktiv' : 'Anti-Ping-Pong active'}
              </span>
            </div>
            <button class="btn btn-sm ${autoShiftActive ? 'btn-primary' : 'btn-outline'}" onclick="window.dashboard.toggleAutoShift()" style="font-size: 0.74rem; padding: 4px 10px;">
              <span>🤖 ${de ? (autoShiftActive ? '✓ Auto-Schieben AKTIV' : 'Auto-Schieben aktivieren') : (autoShiftActive ? '✓ Auto-Shift ACTIVE' : 'Enable Auto-Shift')}</span>
            </button>
          </div>
          <div style="color: var(--text-dim); font-size: 0.8rem; margin-top: 6px;">
            ${de ? 'Aktuell keine sinnvolle Umverteilung – alle Linien sind im Gleichgewicht oder geschützt vor Kreislauf-Verschiebungen.' : 'No reassignment needed right now – all lines are balanced or protected against circular shifting.'}
          </div>
        </div>
        ${withPerLineTitle ? `<div class="advisor-section-title" style="margin-top: 10px;">🚗 ${de ? 'Einzelempfehlungen je Linie' : 'Per-Line Recommendations'}</div>` : ''}
      `;
    }

    return `
      <div style="margin-bottom: 16px;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; flex-wrap: wrap; gap: 10px;">
          <div style="display: flex; align-items: center; gap: 8px;">
            <div class="advisor-section-title" style="margin: 0;">🔁 ${de ? 'Fahrzeuge umverteilen (Linie ➔ Linie)' : 'Reassign Vehicles (Line ➔ Line)'}</div>
            <span class="badge" style="background: rgba(56, 189, 248, 0.15); color: #38bdf8; font-size: 0.7rem; border: 1px solid rgba(56, 189, 248, 0.3);">
              🛡️ ${de ? 'Anti-Ping-Pong aktiv' : 'Anti-Ping-Pong active'}
            </span>
          </div>
          <div style="display: flex; gap: 8px; align-items: center; flex-wrap: wrap;">
            <button class="btn btn-sm btn-primary" onclick="window.dashboard.executeAllTransfers()" style="background: linear-gradient(135deg, #10b981, #059669); border: 1px solid rgba(16, 185, 129, 0.5); font-size: 0.76rem; font-weight: 700; padding: 5px 12px; box-shadow: 0 0 12px rgba(16, 185, 129, 0.25);">
              <span>⚡ ${de ? `Alle ${transfers.length} Umverteilungen jetzt ausführen ($0)` : `Execute all ${transfers.length} reassignments now ($0)`}</span>
            </button>
            <button class="btn btn-sm ${autoShiftActive ? 'btn-primary' : 'btn-outline'}" onclick="window.dashboard.toggleAutoShift()" style="font-size: 0.74rem; padding: 4px 10px;" title="${de ? 'Autopilot führt passende Umverteilungen automatisch im Hintergrund durch' : 'Autopilot executes matching reassignments automatically in the background'}">
              <span>🤖 ${de ? (autoShiftActive ? '✓ Auto-Schieben: AN' : 'Auto-Schieben: AUS') : (autoShiftActive ? '✓ Auto-Shift: ON' : 'Auto-Shift: OFF')}</span>
            </button>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(360px, 1fr)); gap: 12px;">
          ${transfers.map(t => {
            const fva = t.from.vehicleAdvice;
            const townsOf = (l) => (l && l.towns && l.towns.length) ? l.towns.join(' ➔ ') : (de ? 'Stadt unbekannt' : 'Unknown city');
            const modelName = t.model || (fva ? (fva.currentShort || fva.currentModel) : (de ? 'Fahrzeug' : 'Vehicle'));
            const fromId = t.fromId || t.from.id;
            const toId = t.toId || t.to.id;
            const fromName = t.fromName || t.from.name;
            const toName = t.toName || t.to.name;
            const vehId = t.vehicleId || null;

            return `
            <div class="transfer-card" style="display: flex; flex-direction: column; justify-content: space-between; cursor: pointer; transition: transform 0.15s ease, border-color 0.15s ease;" onclick="window.dashboard.executeTransfer(${fromId}, ${toId}, ${vehId ? vehId : 'null'}, '${escapeHtml(fromName)}', '${escapeHtml(toName)}')">
              <div style="display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 8px;">
                <div class="transfer-side">
                  <div class="transfer-label">${de ? 'VON' : 'FROM'}</div>
                  <div class="transfer-name" onclick="event.stopPropagation(); window.dashboard.closeFleetAdvisorModal(); window.dashboard.openRouteDetails(${fromId})">${escapeHtml(fromName)}</div>
                  <div class="transfer-city">📍 ${escapeHtml(townsOf(t.from))}</div>
                  <div class="transfer-meta">${t.from.avgUtil60s || 0}% ${de ? 'Auslastung' : 'utilization'} • ${t.from.vehicleCount || 1} ${de ? 'Fzg' : 'units'}</div>
                </div>
                <div class="transfer-arrow">
                  <strong>➔</strong>
                  <span style="font-weight: 700; color: #fff; font-size: 0.85rem;">${t.count}× ${escapeHtml(modelName)}</span>
                  <div class="transfer-scope" style="display: flex; flex-direction: column; gap: 2px; align-items: center; margin-top: 4px;">
                    <span class="badge" style="background: rgba(16, 185, 129, 0.2); color: var(--status-emerald); font-size: 0.68rem; padding: 1px 6px; border: 1px solid rgba(16, 185, 129, 0.35);">
                      ✓ ${de ? 'Gleiches Modell & Gut' : 'Same Model & Goods'}
                    </span>
                    <span>${t.sameCity ? (de ? 'Gleiche Stadt' : 'Same City') : (de ? 'Andere Stadt' : 'Other City')}</span>
                  </div>
                </div>
                <div class="transfer-side">
                  <div class="transfer-label">${de ? 'NACH' : 'TO'}</div>
                  <div class="transfer-name" onclick="event.stopPropagation(); window.dashboard.closeFleetAdvisorModal(); window.dashboard.openRouteDetails(${toId})">${escapeHtml(toName)}</div>
                  <div class="transfer-city">📍 ${escapeHtml(townsOf(t.to))}</div>
                  <div class="transfer-meta">${t.to.totalWaiting || 0} ${de ? 'wartend' : 'waiting'} • ${t.isPax ? (de ? 'Passagiere' : 'Passengers') : escapeHtml(translateServerText(t.cargoType || (de ? 'Fracht' : 'Cargo')))}</div>
                </div>
              </div>
              <div style="margin-top: 10px; padding-top: 8px; border-top: 1px solid rgba(255,255,255,0.06); display: flex; justify-content: space-between; align-items: center; gap: 6px;">
                <span style="font-size: 0.72rem; color: var(--status-emerald);">✨ ${de ? 'Anti-Ping-Pong geprüft • $0 Investition' : 'Anti-Ping-Pong verified • $0 invest'}</span>
                <button class="btn btn-sm btn-primary" style="font-size: 0.74rem; padding: 4px 10px; background: rgba(16, 185, 129, 0.25); border-color: rgba(16, 185, 129, 0.45); color: #6ee7b7;" onclick="event.stopPropagation(); window.dashboard.executeTransfer(${fromId}, ${toId}, ${vehId ? vehId : 'null'}, '${escapeHtml(fromName)}', '${escapeHtml(toName)}')">
                  <span>⚡ ${de ? 'Jetzt umverteilen (Kauf & Verkauf)' : 'Reassign (Buy & Sell)'}</span>
                </button>
              </div>
            </div>`;
          }).join('')}
        </div>
      </div>
      ${withPerLineTitle ? `<div class="advisor-section-title" style="margin-top: 10px;">🚗 ${de ? 'Einzelempfehlungen je Linie' : 'Per-Line Recommendations'}</div>` : ''}
    `;
  }

  function renderFleetAdvisorList() {
    const container = document.getElementById('fleetAdvisorList');
    if (!container || !latestData || !latestData.lines) return;

    let transfers = computeLineTransfers(latestData.lines);
    if (advisorModalTab === 'PAX') transfers = transfers.filter(t => t.isPax);
    else if (advisorModalTab === 'CARGO') transfers = transfers.filter(t => !t.isPax);
    const transferHtml = renderTransferCards(transfers);

    let lines = latestData.lines.filter(l => l.vehicleAdvice && (l.vehicleAdvice.action === 'SWAP' || l.vehicleAdvice.action === 'UPGRADE' || l.vehicleAdvice.action === 'ADD' || l.vehicleAdvice.action === 'REMOVE'));

    if (advisorModalTab === 'PAX') {
      lines = lines.filter(l => l.vehicleAdvice.isPax);
    } else if (advisorModalTab === 'CARGO') {
      lines = lines.filter(l => !l.vehicleAdvice.isPax);
    }

    if (lines.length === 0) {
      container.innerHTML = transferHtml + `<div style="text-align: center; padding: 40px; color: var(--text-dim);">${currentLang === 'de' ? 'Keine Fahrzeugwechsel für diesen Filter nötig. Alle Flotten optimal!' : 'No vehicle replacements needed for this category. All fleets operating optimally!'}</div>`;
      return;
    }

    container.innerHTML = transferHtml + lines.map(l => {
      const va = l.vehicleAdvice;
      const isPax = va.isPax;
      const typeBadge = isPax
        ? `<span class="carrier-tag tag-pax">🚌 ${currentLang === 'de' ? 'PASSAGIERE / ÖPNV' : 'PASSENGER / TRANSIT'}</span>`
        : `<span class="carrier-tag tag-cargo">🚚 ${currentLang === 'de' ? 'GÜTERVERKEHR / FRACHT' : 'FREIGHT / CARGO'}</span>`;

      let actionBadge = `<span class="va-chip va-swap">✨ ${currentLang === 'de' ? 'MODERNISIERUNG' : 'MODERNIZATION'}</span>`;
      if (va.action === 'UPGRADE') {
        actionBadge = `<span class="va-chip va-upgrade">⬆️ ${currentLang === 'de' ? 'KAPAZITÄTS-UPGRADE' : 'CAPACITY UPGRADE'}</span>`;
      } else if (va.action === 'ADD') {
        actionBadge = `<span class="va-chip va-add">➕ ${currentLang === 'de' ? 'FAHRZEUG ZUFÜGEN' : 'ADD UNIT'}</span>`;
      } else if (va.action === 'REMOVE') {
        actionBadge = `<span class="va-chip va-remove">➖ ${currentLang === 'de' ? 'FAHRZEUG ABZIEHEN' : 'WITHDRAW UNIT'}</span>`;
      }

      const reasonText = currentLang === 'de' ? va.reason : va.reasonEn;
      const savingsStr = va.potentialSavingsYear > 0 ? (currentLang === 'de' ? `💰 Ersparnis: ca. ${formatMoney(va.potentialSavingsYear)}/Jahr` : `💰 Savings: ~${formatMoney(va.potentialSavingsYear)}/yr`) : '';

      return `
        <div class="advisor-card" id="advCard-${l.id}">
          <div class="advisor-card-header">
            <div>
              <strong style="color: #fff; font-size: 1rem;">${escapeHtml(l.name)}</strong>
              ${(l.towns && l.towns.length) ? `<div class="transfer-city">📍 ${escapeHtml(l.towns.join(' ➔ '))}</div>` : ''}
              <div style="font-size: 0.76rem; color: var(--text-muted); margin-top: 2px;">
                ${l.cargoType ? `📦 ${escapeHtml(translateServerText(l.cargoType))}` : ''} • ID: ${l.id}
              </div>
            </div>
            <div style="display: flex; gap: 8px; align-items: center;">
              ${typeBadge}
              ${actionBadge}
            </div>
          </div>

          <div class="advisor-flow">
            <!-- CURRENT VEHICLE -->
            <div class="advisor-flow-box">
              <div style="font-size: 0.72rem; color: var(--text-dim); text-transform: uppercase; font-weight: 700; margin-bottom: 2px;">
                ${currentLang === 'de' ? 'Aktuelle Flotte' : 'Current Fleet'}
              </div>
              <div style="color: #cbd5e1; font-weight: 600; font-size: 0.9rem;">
                ${va.currentCount}x ${escapeHtml(va.currentModel || va.currentShort)}
              </div>
              <div style="font-size: 0.76rem; color: var(--text-muted); margin-top: 2px;">
                ${l.avgAgeYears ? `Ø ${formatAge(l.avgAgeYears)}` : ''} ${(l.costPenalty || 0) > 0 ? `<span style="color: var(--status-rose);">(+${l.costPenalty}% ${currentLang === 'de' ? 'Strafe' : 'penalty'})</span>` : ''}
              </div>
            </div>

            <!-- ARROW -->
            <div class="advisor-flow-arrow">➔</div>

            <!-- TARGET VEHICLE -->
            <div class="advisor-flow-box">
              <div style="font-size: 0.72rem; color: var(--accent-cyan); text-transform: uppercase; font-weight: 700; margin-bottom: 2px;">
                ${currentLang === 'de' ? 'Empfohlenes Zielfahrzeug' : 'Target Vehicle Upgrade'}
              </div>
              <div style="color: #38bdf8; font-weight: 700; font-size: 0.9rem;">
                ${va.recommendedCount}x ${escapeHtml(va.targetModel || va.targetShort)}
              </div>
              <div style="font-size: 0.76rem; color: var(--status-emerald); margin-top: 2px;">
                ${currentLang === 'de' ? '0% Strafaufschlag • Hohe Effizienz' : '0% Maintenance Penalty • High Efficiency'}
              </div>
            </div>
          </div>

          <div style="font-size: 0.82rem; color: #e2e8f0; line-height: 1.4; background: rgba(255,255,255,0.03); padding: 8px 12px; border-radius: 6px;">
            💡 <strong>${currentLang === 'de' ? 'Analyse & Wirkung:' : 'Strategic Impact:'}</strong> ${escapeHtml(reasonText)}
            ${savingsStr ? `<div style="margin-top: 4px; color: var(--status-emerald); font-weight: 600;">${savingsStr}</div>` : ''}
          </div>

          <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid rgba(255,255,255,0.05); padding-top: 8px; font-size: 0.75rem; color: var(--text-muted); flex-wrap: wrap; gap: 8px;">
            <div style="display: flex; gap: 6px;">
              ${va.action === 'ADD' ? `
                <button class="btn btn-sm btn-primary" style="padding: 4px 10px; font-size: 0.76rem;" onclick="window.dashboard.triggerManualBuy(${l.id}, '${escapeHtml(l.name)}')">
                  <span>⚡ +1 ${currentLang === 'de' ? 'Fzg jetzt kaufen' : 'Unit Buy Now'}</span>
                </button>
              ` : (va.action === 'SWAP' || va.action === 'UPGRADE') ? `
                <button class="btn btn-sm btn-primary" style="padding: 4px 10px; font-size: 0.76rem; background: linear-gradient(135deg, #9333ea, #7c3aed); border-color: rgba(192, 132, 252, 0.5); box-shadow: 0 0 10px rgba(168, 85, 247, 0.3);" onclick="window.dashboard.triggerSwapLine(${l.id}, '${escapeHtml(l.name)}', '${escapeHtml(va.targetShort || va.targetModel)}')">
                  <span>✨ ${currentLang === 'de' ? 'Jetzt modernisieren' : 'Modernize Now'}</span>
                </button>
              ` : (va.action === 'REMOVE') ? `
                <button class="btn btn-sm btn-outline" style="padding: 4px 10px; font-size: 0.76rem; border-color: rgba(244, 63, 94, 0.4); color: var(--status-rose);" onclick="window.dashboard.triggerManualSell(${l.id}, '${escapeHtml(l.name)}')">
                  <span>💰 ${currentLang === 'de' ? '1 Fzg abziehen' : 'Withdraw 1 Unit'}</span>
                </button>
              ` : ''}
              <button class="btn btn-sm btn-outline" onclick="window.dashboard.closeFleetAdvisorModal(); window.dashboard.openRouteDetails(${l.id})">
                ${currentLang === 'de' ? 'Linie öffnen ➔' : 'Inspect Route ➔'}
              </button>
            </div>
            <span>🎮 <em>${currentLang === 'de' ? 'Autopilot & 1-Klick Integration aktiv' : 'Autopilot & 1-Click active'}</em></span>
          </div>
        </div>
      `;
    }).join('');
  }

  // ==========================================================================
  // TAB 7: AUTOPILOT & LINE MANAGER FLEET ENGINE
  // ==========================================================================
  function showToast(message, type = 'info') {
    const container = document.getElementById('dashboardToastContainer');
    if (!container) return;
    const toast = document.createElement('div');
    toast.style.cssText = `
      background: rgba(15, 23, 42, 0.95);
      backdrop-filter: blur(8px);
      border: 1px solid ${type === 'success' ? 'rgba(16, 185, 129, 0.5)' : (type === 'error' ? 'rgba(244, 63, 94, 0.5)' : 'rgba(56, 189, 248, 0.5)')};
      border-radius: 8px;
      padding: 10px 16px;
      color: #fff;
      font-size: 0.85rem;
      box-shadow: 0 4px 16px rgba(0,0,0,0.4);
      display: flex;
      align-items: center;
      gap: 10px;
      transition: opacity 0.3s ease, transform 0.3s ease;
      min-width: 240px;
    `;
    const icon = type === 'success' ? '✅' : (type === 'error' ? '⚠️' : 'ℹ️');
    toast.innerHTML = `<span>${icon}</span> <span>${escapeHtml(message)}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      setTimeout(() => toast.remove(), 350);
    }, 4000);
  }

  async function executeFleetAction(cmd, lineId, vehicleId, lineName) {
    try {
      showToast(currentLang === 'de' ? `Sende Befehl: ${cmd}...` : `Sending command: ${cmd}...`, 'info');
      const res = await fetch('/api/fleet/action', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cmd, lineId, vehicleId, lineName })
      });
      const json = await res.json();
      if (res.ok && json.success) {
        showToast(json.message ? translateServerText(json.message) : (currentLang === 'de' ? 'Befehl erfolgreich eingereiht!' : 'Command successfully queued!'), 'success');
        refreshFleetLog();
      } else {
        showToast(json.error ? translateServerText(json.error) : (currentLang === 'de' ? 'Fehler beim Senden' : 'Error sending command'), 'error');
      }
    } catch (e) {
      showToast((currentLang === 'de' ? 'Verbindungsfehler: ' : 'Connection error: ') + e.message, 'error');
    }
  }

  function setAutopilotPreset(preset) {
    const chkBuy = document.getElementById('chkAutoBuy');
    const chkRep = document.getElementById('chkAutoReplace');
    const chkShift = document.getElementById('chkAutoShift');
    const chkSell = document.getElementById('chkAutoSell');

    if (preset === 'shift_only') {
      if (chkShift) chkShift.checked = true;
      if (chkBuy) chkBuy.checked = false;
      if (chkRep) chkRep.checked = false;
      if (chkSell) chkSell.checked = false;
      showToast(currentLang === 'de' ? 'Modus: Nur Schieben ($0 Investition) aktiviert' : 'Mode: Shift only ($0 invest) activated', 'info');
    } else if (preset === 'buy_only') {
      if (chkBuy) chkBuy.checked = true;
      if (chkShift) chkShift.checked = false;
      if (chkRep) chkRep.checked = false;
      if (chkSell) chkSell.checked = false;
      showToast(currentLang === 'de' ? 'Modus: Nur Kaufen aktiviert' : 'Mode: Buy only activated', 'info');
    } else if (preset === 'with_sell') {
      if (chkSell) chkSell.checked = true;
      if (chkBuy) chkBuy.checked = true;
      if (chkRep) chkRep.checked = true;
      if (chkShift) chkShift.checked = true;
      showToast(currentLang === 'de' ? 'Modus: Auch Verkaufen (Geisterlinien) aktiviert' : 'Mode: Also Sell on ghost routes activated', 'info');
    } else if (preset === 'full_auto') {
      if (chkBuy) chkBuy.checked = true;
      if (chkRep) chkRep.checked = true;
      if (chkShift) chkShift.checked = true;
      if (chkSell) chkSell.checked = true;
      showToast(currentLang === 'de' ? 'Vollautomatik: Alle 4 Module aktiv' : 'Full Auto: All 4 modules active', 'success');
    }
    updateFleetConfig();
  }

  async function updateFleetConfig() {
    const chkBuy = document.getElementById('chkAutoBuy');
    const chkRep = document.getElementById('chkAutoReplace');
    const chkShift = document.getElementById('chkAutoShift');
    const chkSell = document.getElementById('chkAutoSell');
    const selMax = document.getElementById('selMaxVehicles');
    const selBuf = document.getElementById('selMinBalanceBuffer');
    
    const maxVal = selMax ? parseInt(selMax.value, 10) : 15;
    const bufVal = selBuf ? parseInt(selBuf.value, 10) : 150000;
    const buyVal = chkBuy ? chkBuy.checked : true;
    const repVal = chkRep ? chkRep.checked : true;
    const shiftVal = chkShift ? chkShift.checked : false;
    const sellVal = chkSell ? chkSell.checked : false;

    localStorage.setItem('tf3_fleet_max_vehicles', String(maxVal));
    localStorage.setItem('tf3_fleet_min_buffer', String(bufVal));
    localStorage.setItem('tf3_fleet_auto_buy', String(buyVal));
    localStorage.setItem('tf3_fleet_auto_replace', String(repVal));
    localStorage.setItem('tf3_fleet_auto_shift', String(shiftVal));
    localStorage.setItem('tf3_fleet_auto_sell', String(sellVal));

    if (latestData) {
      if (!latestData.autoFleet) latestData.autoFleet = {};
      latestData.autoFleet.maxVehiclesPerLine = maxVal;
      latestData.autoFleet.minBalanceBuffer = bufVal;
      latestData.autoFleet.autoBuy = buyVal;
      latestData.autoFleet.autoReplace = repVal;
      latestData.autoFleet.autoShift = shiftVal;
      latestData.autoFleet.autoSell = sellVal;
    }

    try {
      const res = await fetch('/api/fleet/config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          autoBuy: buyVal,
          autoReplace: repVal,
          autoShift: shiftVal,
          autoSell: sellVal,
          maxVehiclesPerLine: maxVal,
          minBalanceBuffer: bufVal
        })
      });
      const json = await res.json();
      if (json && json.config && latestData) {
        Object.assign(latestData.autoFleet, json.config);
      }
      showToast(currentLang === 'de' ? 'Autopilot-Optionen aktualisiert' : 'Autopilot options updated', 'success');
    } catch (e) {
      console.warn('Update fleet config:', e);
    }
  }

  async function toggleAutopilotMaster() {
    if (!latestData) latestData = {};
    if (!latestData.autoFleet) latestData.autoFleet = {};
    const curEnabled = latestData.autoFleet.enabled === true;
    const nextState = !curEnabled;

    // Immediately reflect state in local data & UI for instant feedback
    latestData.autoFleet.enabled = nextState;
    renderAutoFleetView(latestData);

    const badgeAf = document.getElementById('badgeAutoFleet');
    if (badgeAf) {
      if (nextState) {
        badgeAf.textContent = currentLang === 'de' ? 'Autopilot An' : 'Autopilot On';
        badgeAf.style.background = 'rgba(16, 185, 129, 0.2)';
        badgeAf.style.color = 'var(--status-emerald)';
      } else {
        badgeAf.textContent = currentLang === 'de' ? 'Pausiert' : 'Paused';
        badgeAf.style.background = 'rgba(245, 158, 11, 0.2)';
        badgeAf.style.color = 'var(--status-amber)';
      }
    }

    try {
      const res = await fetch('/api/fleet/config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ enabled: nextState })
      });
      const json = await res.json();
      if (json && json.config) {
        Object.assign(latestData.autoFleet, json.config);
        renderAutoFleetView(latestData);
      }
      showToast(nextState ? (currentLang === 'de' ? 'Autopilot AKTIVIERT' : 'Autopilot ENABLED') : (currentLang === 'de' ? 'Autopilot PAUSIERT' : 'Autopilot PAUSED'), nextState ? 'success' : 'info');
    } catch (e) {
      showToast((currentLang === 'de' ? 'Fehler beim Umschalten: ' : 'Toggle error: ') + e.message, 'error');
    }
  }

  function triggerManualBuy(lineId, lineName) {
    const targetLineId = lineId || document.getElementById('selQuickActionLine')?.value;
    if (!targetLineId) {
      showToast(currentLang === 'de' ? 'Bitte zuerst eine Linie auswählen!' : 'Please select a line first!', 'error');
      return;
    }
    const lObj = (latestData?.lines || []).find(l => String(l.id) === String(targetLineId));
    const targetName = lineName || (lObj ? lObj.name : `${currentLang === 'de' ? 'Linie' : 'Line'} ${targetLineId}`);
    executeFleetAction('BUY_VEHICLE', targetLineId, null, targetName);
  }

  function triggerManualOverhaul(lineId, lineName) {
    const targetLineId = lineId || document.getElementById('selQuickActionLine')?.value;
    if (!targetLineId) {
      showToast(currentLang === 'de' ? 'Bitte zuerst eine Linie auswählen!' : 'Please select a line first!', 'error');
      return;
    }
    const lObj = (latestData?.lines || []).find(l => String(l.id) === String(targetLineId));
    const targetName = lineName || (lObj ? lObj.name : `${currentLang === 'de' ? 'Linie' : 'Line'} ${targetLineId}`);
    const vList = (lObj && lObj.vehicles && lObj.vehicles.length > 0) ? lObj.vehicles : [];
    let worstVehId = null;
    let worstMaint = 999;
    for (const v of vList) {
      if ((v.maintState || 100) < worstMaint) {
        worstMaint = v.maintState;
        worstVehId = v.id;
      }
    }
    executeFleetAction('REPLACE_VEHICLE', targetLineId, worstVehId, targetName);
  }

  async function executeTransfer(fromLineId, toLineId, vehicleId, fromLineName, toLineName) {
    if (!fromLineId || !toLineId) return;
    try {
      const res = await fetch('/api/fleet/transfer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fromLineId, toLineId, vehicleId, fromLineName, toLineName })
      });
      const json = await res.json();
      if (res.ok && json.success) {
        showToast(json.message ? translateServerText(json.message) : (currentLang === 'de' ? 'Fahrzeug erfolgreich umverteilt!' : 'Vehicle successfully reassigned!'), 'success');
        refreshFleetLog();
      } else {
        showToast(json.error ? translateServerText(json.error) : (currentLang === 'de' ? 'Fehler beim Umverteilen' : 'Transfer error'), 'error');
      }
    } catch (e) {
      showToast((currentLang === 'de' ? 'Verbindungsfehler: ' : 'Connection error: ') + e.message, 'error');
    }
  }

  async function executeAllTransfers() {
    try {
      showToast(currentLang === 'de' ? '⚡ Führe alle Umverteilungen synchron aus...' : '⚡ Executing all vehicle reassignments...', 'info');
      const res = await fetch('/api/fleet/transfer-all', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({})
      });
      const json = await res.json();
      if (res.ok && json.success) {
        showToast(json.message ? translateServerText(json.message) : (currentLang === 'de' ? 'Alle Umverteilungen erfolgreich eingereiht!' : 'All reassignments successfully queued!'), 'success');
        refreshFleetLog();
      } else {
        showToast(json.error ? translateServerText(json.error) : (currentLang === 'de' ? 'Fehler beim Umverteilen' : 'Transfer error'), 'error');
      }
    } catch (e) {
      showToast((currentLang === 'de' ? 'Verbindungsfehler: ' : 'Connection error: ') + e.message, 'error');
    }
  }

  async function toggleAutoShift() {
    if (!latestData) latestData = {};
    if (!latestData.autoFleet) latestData.autoFleet = {};
    const curVal = !!latestData.autoFleet.autoShift;
    const nextVal = !curVal;
    latestData.autoFleet.autoShift = nextVal;

    const chkShift = document.getElementById('chkAutoShift');
    if (chkShift) chkShift.checked = nextVal;

    try {
      await fetch('/api/fleet/config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ autoShift: nextVal })
      });
      showToast(nextVal 
        ? (currentLang === 'de' ? '🤖 Auto-Schieben AKTIVIERT (Autopilot schiebt automatisch)' : '🤖 Auto-Shift ENABLED (Autopilot shifts automatically)')
        : (currentLang === 'de' ? 'Auto-Schieben deaktiviert' : 'Auto-Shift disabled'), 
        nextVal ? 'success' : 'info'
      );
      if (activeTab === 'tab-patterns') renderPatternsAndForecasting(latestData);
      else if (activeTab === 'tab-auto-fleet') renderAutoFleetView(latestData);
      const advModal = document.getElementById('fleetAdvisorModal');
      if (advModal && advModal.style.display !== 'none') renderFleetAdvisorList();
    } catch (e) {
      showToast((currentLang === 'de' ? 'Fehler: ' : 'Error: ') + e.message, 'error');
    }
  }

  function renderActionEvaluations(data) {
    const tbody = document.getElementById('fleetActionEvaluationBody');
    if (!tbody) return;

    const evals = data?.actionEvaluations || [];
    if (evals.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="7" style="text-align: center; color: var(--text-dim); padding: 30px;">
            ${currentLang === 'de' ? 'Noch keine Aktionen zur Wirkungsprüfung aufgezeichnet. Sobald der Autopilot oder eine 1-Klick-Aktion ausgeführt wird, erscheint hier die automatisierte Erfolgsanalyse.' : 'No action evaluations recorded yet.'}
          </td>
        </tr>
      `;
      return;
    }

    const de = currentLang === 'de';
    tbody.innerHTML = evals.map(ev => {
      const timeStr = ev.gameDate || (new Date(ev.time).toLocaleTimeString());
      let typeBadge = `<span class="badge" style="background: rgba(16, 185, 129, 0.2); color: var(--status-emerald);">+ ${de ? 'KAUF' : 'BUY'}</span>`;
      if (ev.type === 'REPLACE') {
        typeBadge = `<span class="badge" style="background: rgba(6, 182, 212, 0.2); color: var(--accent-cyan);">🔄 ${de ? 'ERNEUERN' : 'OVERHAUL'}</span>`;
      } else if (ev.type === 'TRANSFER') {
        typeBadge = `<span class="badge" style="background: rgba(245, 158, 11, 0.2); color: var(--status-amber);">🔁 ${de ? 'UMVERTEILUNG' : 'SHIFT'}</span>`;
      } else if (ev.type === 'SELL') {
        typeBadge = `<span class="badge" style="background: rgba(239, 68, 68, 0.2); color: var(--status-rose);">❌ ${de ? 'VERKAUF' : 'SELL'}</span>`;
      }

      const b = ev.baseline || {};
      const baseStr = `${b.waiting || 0} ${de ? 'Wartend' : 'waiting'} • ${b.util || 0}% ${de ? 'Last' : 'load'} • ${b.speed || 0} km/h`;

      let curStr = de ? 'In Beobachtung...' : 'Under observation...';
      let evalBadge = `<span class="badge" style="background: rgba(245, 158, 11, 0.2); color: var(--status-amber);">🟡 ${de ? 'IN PRÜFUNG' : 'EVALUATING'}</span>`;
      let verdict = de ? 'Wirkung wird nach Takt-Einreihung gemessen (ca. 10s)...' : 'Measuring impact after fleet integration (~10s)...';

      if (ev.evaluation) {
        const e = ev.evaluation;
        curStr = `${e.currentWaiting} ${de ? 'Wartend' : 'waiting'} • ${e.currentUtil}% ${de ? 'Last' : 'load'} • ${e.currentSpeed} km/h`;
        if (e.status === 'ERFOLGREICH') {
          evalBadge = `<span class="badge" style="background: rgba(16, 185, 129, 0.2); color: var(--status-emerald); border: 1px solid rgba(16, 185, 129, 0.4); font-weight: 700;">🟢 ${de ? 'ERFOLGREICH' : 'SUCCESSFUL'}</span>`;
        } else if (e.status === 'FEHLGESCHLAGEN') {
          evalBadge = `<span class="badge" style="background: rgba(239, 68, 68, 0.2); color: var(--status-rose); border: 1px solid rgba(239, 68, 68, 0.4); font-weight: 700;">❌ ${de ? 'NICHT AUSGEFÜHRT' : 'NOT EXECUTED'}</span>`;
        } else if (e.status === 'STAU_GEFAHR') {
          evalBadge = `<span class="badge" style="background: rgba(239, 68, 68, 0.2); color: var(--status-rose); border: 1px solid rgba(239, 68, 68, 0.4); font-weight: 700;">⚠️ ${de ? 'STAU-STOPP' : 'TRAFFIC GUARD'}</span>`;
        } else if (e.status === 'UNWIRKSAM') {
          evalBadge = `<span class="badge" style="background: rgba(239, 68, 68, 0.2); color: var(--status-rose); border: 1px solid rgba(239, 68, 68, 0.4); font-weight: 700;">❌ ${de ? 'UNWIRKSAM' : 'INEFFECTIVE'}</span>`;
        } else {
          evalBadge = `<span class="badge" style="background: rgba(245, 158, 11, 0.2); color: var(--status-amber); font-weight: 700;">🟡 NEUTRAL</span>`;
        }
        verdict = translateServerText(e.verdict || '');
      }

      return `
        <tr>
          <td style="font-family: var(--font-mono); font-size: 0.82rem; color: #cbd5e1;">${escapeHtml(timeStr)}</td>
          <td>${typeBadge}</td>
          <td>
            <strong style="color: #fff; font-size: 0.88rem;">${escapeHtml(ev.lineName)}</strong>
            ${ev.donorLineName ? `<div style="font-size: 0.72rem; color: var(--text-muted);">${de ? 'Spender:' : 'Donor:'} ${escapeHtml(ev.donorLineName)}</div>` : ''}
            <div style="font-size: 0.74rem; color: var(--text-dim);">${escapeHtml(translateServerText(ev.reason))}</div>
          </td>
          <td style="font-size: 0.8rem; color: #94a3b8; font-family: var(--font-mono);">${escapeHtml(baseStr)}</td>
          <td style="font-size: 0.8rem; color: #e2e8f0; font-family: var(--font-mono);">${escapeHtml(curStr)}</td>
          <td>${evalBadge}</td>
          <td style="font-size: 0.8rem; color: #e2e8f0; line-height: 1.4;">${escapeHtml(verdict)}</td>
        </tr>
      `;
    }).join('');
  }

  async function refreshFleetLog() {
    try {
      const res = await fetch('/api/fleet/status');
      if (res.ok) {
        const json = await res.json();
        if (latestData) latestData.autoFleet = json.autoFleet;
        renderAutoFleetView(latestData);
      }
    } catch (e) {
      console.warn('Refresh fleet log:', e);
    }
  }

  async function triggerSwapLine(lineId, lineName, targetModel) {
    if (!lineId) return;
    try {
      const targetDesc = targetModel
        ? (currentLang === 'de' ? ` (Wechsel auf: ${targetModel})` : ` (Swap to: ${targetModel})`)
        : (currentLang === 'de' ? ' (100% Neuzustand)' : ' (100% fresh condition)');
      showToast(currentLang === 'de' ? `✨ Modernisiere Linie '${lineName || lineId}'${targetDesc}...` : `✨ Modernizing route '${lineName || lineId}'${targetDesc}...`, 'info');
      const res = await fetch('/api/fleet/swap-line', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lineId, lineName, targetModel })
      });
      const json = await res.json();
      if (res.ok && json.success) {
        showToast(json.message ? translateServerText(json.message) : (currentLang === 'de' ? `Linie '${lineName}' erfolgreich auf 100% Zustand modernisiert!` : `Route '${lineName}' modernized to 100% condition!`), 'success');
        refreshFleetLog();
      } else {
        showToast(json.error ? translateServerText(json.error) : (currentLang === 'de' ? 'Fehler beim Modernisieren' : 'Error modernizing route'), 'error');
      }
    } catch (e) {
      showToast((currentLang === 'de' ? 'Verbindungsfehler: ' : 'Connection error: ') + e.message, 'error');
    }
  }

  async function triggerSwapAllLines() {
    try {
      showToast(currentLang === 'de' ? '⚡ Flottenweite Modernisierung: Alle betroffenen Linien werden synchron auf 100% Neuzustand gebracht...' : '⚡ Modernizing all candidate routes to 100% condition...', 'info');
      const res = await fetch('/api/fleet/swap-all', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({})
      });
      const json = await res.json();
      if (res.ok && json.success) {
        showToast(json.message ? translateServerText(json.message) : (currentLang === 'de' ? 'Flottenweite Modernisierung erfolgreich eingereiht!' : 'Fleet-wide modernization successfully queued!'), 'success');
        refreshFleetLog();
      } else {
        showToast(json.error ? translateServerText(json.error) : (currentLang === 'de' ? 'Fehler bei der Flotten-Modernisierung' : 'Fleet modernization error'), 'error');
      }
    } catch (e) {
      showToast((currentLang === 'de' ? 'Verbindungsfehler: ' : 'Connection error: ') + e.message, 'error');
    }
  }

  function renderFleetModernizationCenter(lines) {
    const tbody = document.getElementById('fleetModernizationBody');
    const badge = document.getElementById('badgeModernizeSwapCount');
    const btnSwapAll = document.getElementById('btnSwapAllLines');
    if (!tbody || !lines) return;

    const de = currentLang === 'de';
    const candidates = [];
    lines.forEach(l => {
      const vCnt = l.vehicleCount || (l.vehicles ? l.vehicles.length : 0);
      if (vCnt <= 0) return;
      const maint = l.maintState !== undefined ? l.maintState : 100;
      const penalty = l.costPenalty !== undefined ? l.costPenalty : 0;
      let hasWornVehicle = false;
      if (l.vehicles && l.vehicles.length > 0) {
        hasWornVehicle = l.vehicles.some(v => (v.maintState || 100) < 65 || (v.costPenalty || 0) >= 5);
      }
      if (maint < 75 || penalty >= 5 || hasWornVehicle) {
        const curMod = l.vehicleAdvice?.currentShort || l.vehicleAdvice?.currentModel || (l.vehicles && l.vehicles[0] ? l.vehicles[0].name : (l.isOpnv ? (de ? 'Personenbus' : 'Passenger Bus') : (de ? 'LKW' : 'Truck')));
        const tarMod = l.vehicleAdvice?.targetShort || l.vehicleAdvice?.targetModel || (de ? '100% Neuzustand ($0 Strafe)' : '100% fresh condition ($0 penalty)');
        candidates.push({
          id: l.id,
          name: l.name,
          carrier: l.carrier || (l.isOpnv ? 'Bus' : (de ? 'Lkw' : 'Truck')),
          isOpnv: l.isOpnv,
          vehicleCount: vCnt,
          currentModel: translateServerText(curMod),
          targetModel: tarMod,
          maintState: maint,
          costPenalty: penalty,
          runningCosts: l.runningCosts || 0,
          estimatedSavings: Math.round((l.runningCosts || 25000) * (penalty > 0 ? (penalty / 100) : 0.12))
        });
      }
    });

    if (badge) {
      badge.textContent = `${candidates.length} ${de ? (candidates.length === 1 ? 'Linie bereit' : 'Linien bereit') : (candidates.length === 1 ? 'route ready' : 'routes ready')}`;
      badge.style.background = candidates.length > 0 ? 'rgba(168, 85, 247, 0.25)' : 'rgba(16, 185, 129, 0.2)';
      badge.style.color = candidates.length > 0 ? '#c084fc' : 'var(--status-emerald)';
      badge.style.borderColor = candidates.length > 0 ? 'rgba(168, 85, 247, 0.5)' : 'rgba(16, 185, 129, 0.4)';
    }

    if (btnSwapAll) {
      if (candidates.length > 0) {
        btnSwapAll.disabled = false;
        btnSwapAll.style.opacity = '1';
        btnSwapAll.style.cursor = 'pointer';
        btnSwapAll.innerHTML = `<span>⚡ ${de ? `Alle ${candidates.length} Linien auf einmal modernisieren` : `Modernize all ${candidates.length} lines at once`}</span>`;
      } else {
        btnSwapAll.disabled = true;
        btnSwapAll.style.opacity = '0.5';
        btnSwapAll.style.cursor = 'not-allowed';
        btnSwapAll.innerHTML = `<span>✓ ${de ? 'Alle Flotten bereits modernisiert (100%)' : 'All fleets already modernized (100%)'}</span>`;
      }
    }

    if (candidates.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="7" style="text-align: center; color: var(--status-emerald); padding: 32px; font-weight: 600;">
            🌟 ${de 
              ? 'Deine gesamte Flotte befindet sich in exzellentem Zustand (100% Wartung, 0% Strafzuschlag)!' 
              : 'Your entire fleet is in pristine condition (100% condition, 0% penalty costs)!'}
          </td>
        </tr>`;
      return;
    }

    candidates.sort((a, b) => b.costPenalty - a.costPenalty || a.maintState - b.maintState);

    tbody.innerHTML = candidates.map(c => {
      const maintColor = c.maintState < 40 ? 'var(--status-rose)' : (c.maintState < 65 ? 'var(--status-amber)' : 'var(--status-emerald)');
      const carrierIcon = c.isOpnv ? '🚌' : '🚛';
      return `
        <tr>
          <td>
            <div style="font-weight: 700; color: #fff; display: flex; align-items: center; gap: 8px;">
              <span>${carrierIcon}</span>
              <span>${escapeHtml(c.name)}</span>
            </div>
            <div style="font-size: 0.74rem; color: var(--text-dim); margin-top: 2px;">
              ${escapeHtml(c.carrier)} • ID #${c.id}
            </div>
          </td>
          <td>
            <div style="font-size: 0.82rem; color: #fff; font-weight: 600; display: flex; align-items: center; gap: 6px;">
              <span style="font-size: 0.9rem;">🚗</span>
              <span style="color: #e2e8f0;">${escapeHtml(c.currentModel)}</span>
            </div>
            <div style="font-size: 0.74rem; color: #c084fc; margin-top: 3px; display: flex; align-items: center; gap: 4px;">
              <span>➔ ${de ? 'Ziel:' : 'Target:'}</span>
              <span style="font-weight: 700; color: #38bdf8;">${escapeHtml(c.targetModel)}</span>
            </div>
          </td>
          <td style="font-family: var(--font-mono); font-size: 0.85rem; color: #fff; font-weight: 700;">
            ${c.vehicleCount} ${de ? 'Fzg' : 'units'}
          </td>
          <td>
            <div style="display: flex; align-items: center; gap: 8px;">
              <div style="flex-grow: 1; height: 6px; background: rgba(255,255,255,0.1); border-radius: 3px; overflow: hidden; max-width: 90px;">
                <div style="width: ${c.maintState}%; height: 100%; background: ${maintColor};"></div>
              </div>
              <span style="font-family: var(--font-mono); font-weight: 700; color: ${maintColor}; font-size: 0.82rem;">${c.maintState}%</span>
            </div>
          </td>
          <td>
            <span style="color: ${c.costPenalty >= 10 ? 'var(--status-rose)' : 'var(--status-amber)'}; font-weight: 700; font-family: var(--font-mono); font-size: 0.85rem;">
              +${c.costPenalty}% ${de ? 'Mehrkosten' : 'surcharge'}
            </span>
          </td>
          <td style="font-family: var(--font-mono); font-size: 0.85rem; color: #34d399; font-weight: 700;">
            ~$${c.estimatedSavings.toLocaleString()} ${de ? '/ Mo' : '/ mo'}
          </td>
          <td style="text-align: right;">
            <button class="btn btn-sm" onclick="window.dashboard.triggerSwapLine(${c.id}, '${escapeHtml(c.name)}', '${escapeHtml(c.targetModel)}')" style="background: rgba(168, 85, 247, 0.22); border: 1px solid rgba(168, 85, 247, 0.5); color: #d8b4fe; font-size: 0.76rem; font-weight: 700; padding: 5px 12px; white-space: nowrap;">
              <span>✨ ${de ? 'Diese Linie modernisieren' : 'Modernize this line'}</span>
            </button>
          </td>
        </tr>
      `;
    }).join('');
  }

  function renderAutoFleetView(data) {
    if (!data) return;
    const af = data.autoFleet || {
      enabled: false,
      autoBuy: true,
      autoReplace: true,
      autoShift: false,
      autoSell: false,
      maxVehiclesPerLine: 15,
      minBalanceBuffer: 150000,
      recentActions: []
    };

    const elStatus = document.getElementById('fleetAutopilotStatusText');
    const elBtnIcon = document.getElementById('btnToggleGlobalAutopilotIcon');
    const elBtnText = document.getElementById('btnToggleGlobalAutopilotText');
    const elBtn = document.getElementById('btnToggleGlobalAutopilot');

    if (elStatus) {
      if (af.enabled) {
        elStatus.textContent = currentLang === 'de' ? '● AKTIV & BEREIT' : '● ACTIVE & READY';
        elStatus.style.color = 'var(--status-emerald)';
        if (elBtnIcon) elBtnIcon.textContent = '⏸️';
        if (elBtnText) elBtnText.textContent = currentLang === 'de' ? 'Autopilot pausieren' : 'Pause Autopilot';
        if (elBtn) {
          elBtn.style.background = 'linear-gradient(135deg, rgba(245, 158, 11, 0.3), rgba(245, 158, 11, 0.15))';
          elBtn.style.borderColor = 'rgba(245, 158, 11, 0.4)';
          elBtn.style.color = '#fde68a';
        }
      } else {
        elStatus.textContent = currentLang === 'de' ? '⏸️ PAUSIERT' : '⏸️ PAUSED';
        elStatus.style.color = 'var(--status-amber)';
        if (elBtnIcon) elBtnIcon.textContent = '▶️';
        if (elBtnText) elBtnText.textContent = currentLang === 'de' ? 'Autopilot starten' : 'Resume Autopilot';
        if (elBtn) {
          elBtn.style.background = 'linear-gradient(135deg, rgba(16, 185, 129, 0.3), rgba(16, 185, 129, 0.15))';
          elBtn.style.borderColor = 'rgba(16, 185, 129, 0.4)';
          elBtn.style.color = '#34d399';
        }
      }
    }

    const badgeAf = document.getElementById('badgeAutoFleet');
    if (badgeAf) {
      if (af.enabled) {
        badgeAf.textContent = currentLang === 'de' ? 'Autopilot An' : 'Autopilot On';
        badgeAf.style.background = 'rgba(16, 185, 129, 0.2)';
        badgeAf.style.color = 'var(--status-emerald)';
      } else {
        badgeAf.textContent = currentLang === 'de' ? 'Pausiert' : 'Paused';
        badgeAf.style.background = 'rgba(245, 158, 11, 0.2)';
        badgeAf.style.color = 'var(--status-amber)';
      }
    }

    const chkBuy = document.getElementById('chkAutoBuy');
    const savedBuy = localStorage.getItem('tf3_fleet_auto_buy');
    const targetBuy = (af.autoBuy !== undefined) ? (af.autoBuy !== false) : (savedBuy !== null ? savedBuy === 'true' : true);
    if (chkBuy && document.activeElement !== chkBuy) chkBuy.checked = targetBuy;

    const chkRep = document.getElementById('chkAutoReplace');
    const savedRep = localStorage.getItem('tf3_fleet_auto_replace');
    const targetRep = (af.autoReplace !== undefined) ? (af.autoReplace !== false) : (savedRep !== null ? savedRep === 'true' : true);
    if (chkRep && document.activeElement !== chkRep) chkRep.checked = targetRep;

    const chkShift = document.getElementById('chkAutoShift');
    const savedShift = localStorage.getItem('tf3_fleet_auto_shift');
    const targetShift = (af.autoShift !== undefined) ? (af.autoShift === true) : (savedShift !== null ? savedShift === 'true' : false);
    if (chkShift && document.activeElement !== chkShift) chkShift.checked = targetShift;

    const chkSell = document.getElementById('chkAutoSell');
    const savedSell = localStorage.getItem('tf3_fleet_auto_sell');
    const targetSell = (af.autoSell !== undefined) ? (af.autoSell === true) : (savedSell !== null ? savedSell === 'true' : false);
    if (chkSell && document.activeElement !== chkSell) chkSell.checked = targetSell;

    const selMax = document.getElementById('selMaxVehicles');
    const savedMax = localStorage.getItem('tf3_fleet_max_vehicles');
    const targetMax = (af.maxVehiclesPerLine !== undefined) ? af.maxVehiclesPerLine : (savedMax ? parseInt(savedMax, 10) : 15);
    if (selMax && document.activeElement !== selMax && String(selMax.value) !== String(targetMax)) {
      selMax.value = String(targetMax);
    }

    const selBuf = document.getElementById('selMinBalanceBuffer');
    const savedBuf = localStorage.getItem('tf3_fleet_min_buffer');
    const targetBuf = (af.minBalanceBuffer !== undefined) ? af.minBalanceBuffer : (savedBuf ? parseInt(savedBuf, 10) : 150000);
    if (selBuf && document.activeElement !== selBuf && String(selBuf.value) !== String(targetBuf)) {
      selBuf.value = String(targetBuf);
    }

    const de = currentLang === 'de';
    const selQuick = document.getElementById('selQuickActionLine');
    if (selQuick && selQuick.options.length <= 1 && data.lines) {
      const curVal = selQuick.value;
      selQuick.innerHTML = `<option value="">${de ? 'Linie für Schnellaktion wählen...' : 'Select route for quick action...'}</option>`;
      data.lines.forEach(l => {
        const opt = document.createElement('option');
        opt.value = l.id;
        opt.textContent = `${l.name} (${l.vehicleCount || 0} ${de ? 'Fzg' : 'units'}, ${l.utilization || 0}% ${de ? 'Last' : 'load'}, ${l.totalWaiting || 0} ${de ? 'Wartend' : 'waiting'})`;
        selQuick.appendChild(opt);
      });
      if (curVal) selQuick.value = curVal;
    }

    renderFleetModernizationCenter(data.lines || []);
    renderActionEvaluations(data);

    const tbody = document.getElementById('fleetActionLogBody');
    if (!tbody) return;

    const actions = af.recentActions || [];
    if (actions.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="6" style="text-align: center; padding: 28px; color: var(--text-dim);">
            ${de 
              ? 'Noch keine automatischen Aktionen registriert. Der Autopilot scannt das Spiel alle 6 Sekunden.' 
              : 'No automatic actions recorded yet. Autopilot scans the simulation every 6 seconds.'}
          </td>
        </tr>`;
      return;
    }

    tbody.innerHTML = actions.map(act => {
      let badgeStyle = 'background: rgba(16, 185, 129, 0.2); color: var(--status-emerald); border: 1px solid rgba(16, 185, 129, 0.4);';
      let actionLabel = de ? '🛒 KAUF' : '🛒 BUY';
      if (act.action === 'REPLACE') {
        badgeStyle = 'background: rgba(56, 189, 248, 0.2); color: #38bdf8; border: 1px solid rgba(56, 189, 248, 0.4);';
        actionLabel = de ? '🔄 ÜBERHOLUNG' : '🔄 OVERHAUL';
      } else if (act.action === 'SELL') {
        badgeStyle = 'background: rgba(244, 63, 94, 0.2); color: var(--status-rose); border: 1px solid rgba(244, 63, 94, 0.4);';
        actionLabel = de ? '💰 VERKAUF' : '💰 SELL';
      }

      const statusBadge = act.success !== false
        ? `<span style="color: var(--status-emerald); font-weight: 700; font-family: var(--font-mono);">✓ ${de ? 'ERFOLG' : 'SUCCESS'}</span>`
        : `<span style="color: var(--status-rose); font-weight: 700; font-family: var(--font-mono);">✕ ${de ? 'FEHLER' : 'ERROR'}</span>`;

      return `
        <tr>
          <td style="font-family: var(--font-mono); font-size: 0.78rem; color: var(--text-muted);">${escapeHtml(act.date || '')}</td>
          <td><span style="${badgeStyle} font-size: 0.72rem; font-weight: 700; padding: 2px 7px; border-radius: 4px;">${actionLabel}</span></td>
          <td style="font-weight: 700; color: #fff;">${escapeHtml(act.lineName || ((de ? 'Linie ' : 'Line ') + act.lineId))}</td>
          <td style="font-family: var(--font-mono); font-size: 0.78rem; color: var(--accent-cyan);">${act.vehicleId ? ('#' + act.vehicleId) : (de ? 'Neu' : 'New')}</td>
          <td style="font-size: 0.8rem; color: #e2e8f0;">${escapeHtml(translateServerText(act.reason || ''))}</td>
          <td style="text-align: right;">${statusBadge}</td>
        </tr>
      `;
    }).join('');
  }

  // --- DOM Setup ---
  document.addEventListener('DOMContentLoaded', function () {
    // 1. Language Setup
    window.dashboard.setLanguage(currentLang);

    // 1b. Horizon & Unit & Table Mode Setup
    window.dashboard.setGlobalHorizon(selectedHorizon);
    window.dashboard.setGlobalUnit(selectedUnit);
    window.dashboard.setTableMode(tableDisplayMode);

    // 2. Tab Navigation
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
      btn.addEventListener('click', function () {
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        activeTab = btn.dataset.tab;
        document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
        const panel = document.getElementById(activeTab);
        if (panel) panel.classList.add('active');

        if (activeTab === 'tab-savegame-editor' && window.savegameEditor) {
          window.savegameEditor.init();
        }

        if (latestData) {
          if (activeTab === 'tab-dashboard' || activeTab === 'tab-cockpit') renderCockpitView(latestData);
          else if (activeTab === 'tab-table') renderTableView(latestData);
          else if (activeTab === 'tab-finances') renderFinancesView(latestData);
          else if (activeTab === 'tab-wall-charts') {
            wallLineFocusId = 'ALL';
            const sel = document.getElementById('wallLineFocusSelect');
            if (sel) sel.value = 'ALL';
            const btnOpen = document.getElementById('btnOpenFocusedLine');
            if (btnOpen) btnOpen.style.display = 'none';
            renderWallOfCharts(latestData);
          }
          else if (activeTab === 'tab-patterns') renderPatternsAndForecasting(latestData);
          else if (activeTab === 'tab-inspector') renderRouteInspector(latestData);
          else if (activeTab === 'tab-auto-fleet') renderAutoFleetView(latestData);
        }
      });
    });

    async function fetchInitialData() {
      try {
        const res = await fetch('/api/live');
        if (res.ok) {
          const data = await res.json();
          handleTelemetryTick(data);
        }
      } catch (e) {
        console.warn('Initial telemetry fetch:', e);
      }
    }

    initWebSocket();
    fetchInitialData();
  });

})();
