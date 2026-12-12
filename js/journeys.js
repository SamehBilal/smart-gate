/* ==========================================================
   Coralya platform — who uses it, how, and on which screens.
   Single source of truth for the journey slides, the guest-stay
   blueprint, the screen inventory and the phase plan.
   Edit this file to change the plan; every slide follows it.

   Role:   id, name, tag, group, icon, dev (device label), p (phase it goes live)
           bp:    { stageIndex: "what this role does at that stage of a stay" }
           steps: [title, icon, system, screenId]   system: pms | crm | erp | ai | gov
           screens: { id, n: name, d: device, p: phase, e: [what is on it] }
                  device: phone | tablet | desk | kds | web | wa | portal
   Phases: 1 = start (W1–5) · 2 = core switch (W6–9) · 3 = complete (W9–12) · 4 = later
   ========================================================== */
window.CORALYA = {
  STAGES: [["Book", "search"], ["Before arrival", "file"], ["Arrival", "door"], ["In stay", "bed"], ["Departure", "logout"], ["After", "star"]],

  GROUPS: [
    ["Guests & clients", "crm"],
    ["Front of house", "pms"],
    ["Back of house", "erp"],
    ["Office", "ai"],
  ],

  SYSTEMS: { pms: ["PMS", "pms"], crm: ["CRM", "crm"], erp: ["ERP", "erp"], ai: ["AI", "ai"], gov: ["GOV", "bad"] },

  DEVICES: { phone: ["Staff phone app", "phone"], tablet: ["Tablet", "grid"], desk: ["Desk · web app", "server"], kds: ["Kitchen screen", "food"],
             web: ["Guest website", "globe"], wa: ["WhatsApp", "chat"], portal: ["Partner portal", "building"] },

  PHASES: [
    { p: 1, name: "Start", weeks: "W1 – W5", gate: "Gate 1 · W5 · revenue results",
      goals: ["AI rate sheet every morning", "Housekeeping & repairs on phones", "Owner flash at 07:00"] },
    { p: 2, name: "Core switch", weeks: "W6 – W9", gate: "Gate 2 · W8 · go / no-go",
      goals: ["Front desk, folios, night audit", "Booking site + channel manager", "ZATCA · Shomoos · NTMP live"] },
    { p: 3, name: "Complete", weeks: "W9 – W12", gate: "Gate 3 · W12 · accept & hand over",
      goals: ["Restaurant POS + kitchen screen", "Partner portal & CRM", "Ledger, purchasing, payroll, BI"] },
    { p: 4, name: "Later", weeks: "After handover", gate: "Quoted separately",
      goals: ["Guest mobile app", "Spa & events", "Loyalty programme", "Second hotel"] },
  ],

  AGREE: [
    ["users", "These 22 roles are everyone who uses the system"],
    ["refresh", "Each journey matches how we really work"],
    ["grid", "Phase-1 screens are where we start"],
    ["flag", "Go-live order: revenue & housekeeping → front desk → outlets & office"],
    ["boss", "One named staff owner per role tests their screens"],
    ["lang", "Arabic + English on every screen"],
    ["scale", "Gates at W5 · W8 · W12 — we decide at each"],
    ["file", "Every change goes through one shared change list"],
  ],

  FIRST: [["Day 1", "Kick-off", "flag"], ["Week 1", "Name role owners", "boss"], ["Week 1", "Old PMS data access", "db"], ["Week 2", "Clickable Phase-1 screens", "phone"], ["Week 2", "Test with real staff", "users"]],

  ROLES: [
    /* ---------------- Guests & clients ---------------- */
    { id: "guest", name: "Guest", tag: "from search to review.", group: 0, icon: "user", dev: "Phone · web · WhatsApp", p: 2,
      bp: { 0: "Books online", 1: "Gets pre-arrival", 2: "Arrives", 3: "Orders by QR", 4: "Gets e-invoice", 5: "Leaves review" },
      steps: [["Find & book", "search", "pms", "web-book"], ["Pre-arrival", "chat", "crm", "wa-pre"], ["Check-in", "id", "gov", "desk-checkin"],
              ["Dine & request", "qr", "pms", "qr-menu"], ["Check-out", "receipt", "erp", "wa-invoice"], ["Review", "star", "ai", "wa-invoice"]],
      screens: [
        { id: "web-book", n: "Booking site", d: "web", p: 2, e: ["Dates & guests", "Room types & rates", "Pay · mada · Apple Pay"] },
        { id: "wa-pre", n: "Pre-arrival", d: "wa", p: 2, e: ["Arrival time?", "15:00 please", "Any requests?", "Extra pillows"] },
        { id: "qr-menu", n: "QR menu & requests", d: "web", p: 3, e: ["Menu by outlet", "Charge to room", "Ask housekeeping"] },
        { id: "wa-invoice", n: "e-Invoice & review", d: "wa", p: 2, e: ["Your invoice (ZATCA QR)", "Thank you!", "Rate your stay ★"] },
      ] },

    { id: "client", name: "Company & tour operator", tag: "from lead to loyal account.", group: 0, icon: "building", dev: "Partner portal", p: 3,
      bp: { 0: "Signs contract", 1: "Sends rooming list", 4: "Gets invoice", 5: "Account review" },
      steps: [["Enquiry", "chat", "crm", "portal-quote"], ["Quote", "calc", "crm", "portal-quote"], ["Contract", "contract", "crm", "portal-quote"],
              ["Rooming list", "users", "pms", "portal-rooming"], ["Invoices", "receipt", "erp", "portal-statement"], ["Account review", "bars", "crm", "portal-dash"]],
      screens: [
        { id: "portal-quote", n: "Quote & contract", d: "portal", p: 3, e: ["Dates & rooms", "Contract rate", "Accept & sign"] },
        { id: "portal-rooming", n: "Rooming list", d: "portal", p: 3, e: ["Upload names", "Room types", "Changes before cut-off"] },
        { id: "portal-statement", n: "Statement", d: "portal", p: 3, e: ["Open invoices", "ZATCA PDFs", "Payments"] },
        { id: "portal-dash", n: "Account dashboard", d: "portal", p: 3, e: ["Room nights", "Spend", "Upcoming stays"] },
      ] },

    /* ---------------- Front of house ---------------- */
    { id: "sales", name: "Sales & reservations", tag: "every enquiry to a booking.", group: 1, icon: "contract", dev: "Desk · web app", p: 2,
      bp: { 0: "Quotes & confirms", 1: "Confirms details", 5: "Follows up" },
      steps: [["New lead", "bell", "crm", "desk-leads"], ["Check availability", "cal", "pms", "desk-avail"], ["Build quote", "calc", "crm", "desk-quote"],
              ["Contract → rate + block", "contract", "crm", "desk-quote"], ["Confirm booking", "check", "pms", "desk-res"], ["Follow up", "refresh", "crm", "desk-leads"]],
      screens: [
        { id: "desk-leads", n: "Leads pipeline", d: "desk", p: 3, e: ["Stages", "Source", "Next action"] },
        { id: "desk-avail", n: "Availability & rates", d: "desk", p: 2, e: ["90-day grid", "By room type", "Group blocks"] },
        { id: "desk-quote", n: "Quote builder", d: "desk", p: 3, e: ["Dates & rooms", "Rate plan", "Send PDF / WhatsApp"] },
        { id: "desk-res", n: "Reservation", d: "desk", p: 2, e: ["Guest search", "Rate & deposit", "Company billing"] },
      ] },

    { id: "reception", name: "Receptionist", tag: "arrivals to cash-up.", group: 1, icon: "door", dev: "Front-desk PC", p: 2,
      bp: { 2: "Checks in · scans ID", 3: "Posts charges", 4: "Checks out" },
      steps: [["Today's arrivals", "cal", "pms", "desk-arr"], ["Scan ID", "id", "gov", "desk-checkin"], ["Room & key", "key", "pms", "desk-rack"],
              ["Post charges", "receipt", "erp", "desk-folio"], ["Check-out", "logout", "erp", "desk-folio"], ["Close shift", "calc", "erp", "desk-shift"]],
      screens: [
        { id: "desk-arr", n: "Arrivals & departures", d: "desk", p: 2, e: ["Arrivals list", "VIP · returning", "Rooms ready"] },
        { id: "desk-checkin", n: "Check-in", d: "desk", p: 2, e: ["ID / passport scan", "Shomoos auto-report", "Deposit & key"] },
        { id: "desk-rack", n: "Room rack", d: "desk", p: 2, e: ["Drag stays", "Room status", "Out of order"] },
        { id: "desk-folio", n: "Guest folio", d: "desk", p: 2, e: ["Charges & payments", "Split / company bill", "ZATCA invoice"] },
        { id: "desk-shift", n: "Cashier shift", d: "desk", p: 2, e: ["Cash count", "Card totals", "Hand-over"] },
      ] },

    { id: "fom", name: "Front office manager", tag: "approves, overrides, fixes.", group: 1, icon: "gauge", dev: "Desk + phone", p: 2,
      bp: { 2: "Handles VIPs & groups" },
      steps: [["Shift briefing", "users", "pms", "fo-board"], ["Approve rate override", "check", "pms", "fo-approve"], ["Cancel · no-show fee", "x", "pms", "fo-approve"],
              ["Group split & moves", "swap", "pms", "desk-rack"], ["Check cashier shifts", "calc", "erp", "desk-shift"], ["Hand over to night", "moon", "pms", "fo-board"]],
      screens: [
        { id: "fo-board", n: "Shift board", d: "desk", p: 2, e: ["Arrivals vs rooms ready", "Overbooking risk", "VIPs & groups"] },
        { id: "fo-approve", n: "Desk approvals", d: "phone", p: 2, e: ["Rate below limit", "Waive cancellation fee", "Refunds"] },
      ] },

    { id: "night", name: "Night auditor", tag: "close the day, open the next.", group: 1, icon: "moon", dev: "Desk · web app", p: 2,
      bp: { 3: "Night audit" },
      steps: [["In-house & no-shows", "users", "pms", "off-audit"], ["Post room & tax", "receipt", "erp", "off-audit"], ["Balance folios & shifts", "calc", "erp", "off-audit"],
              ["ZATCA check", "receipt", "gov", "off-zatca"], ["Roll business date", "lock", "erp", "off-audit"], ["Morning reports", "bars", "erp", "na-reports"]],
      screens: [
        { id: "off-audit", n: "Night audit", d: "desk", p: 2, e: ["Exceptions", "Shift totals", "Lock the day"] },
        { id: "na-reports", n: "Night reports", d: "desk", p: 2, e: ["Manager's report", "Arrivals pack", "Offline backup pack"] },
      ] },

    { id: "gr", name: "Guest relations & bell desk", tag: "know them, fix it fast.", group: 1, icon: "heart", dev: "Tablet + phone", p: 2,
      bp: { 1: "Preps VIP welcome", 3: "Solves complaint" },
      steps: [["VIP & returning list", "star", "crm", "gr-list"], ["Pre-arrival requests", "chat", "crm", "wa-pre"], ["Welcome & luggage", "door", "pms", "gr-list"],
              ["Complaint → task", "bell", "crm", "gr-case"], ["Follow until fixed", "refresh", "crm", "gr-case"], ["Courtesy call", "heart", "crm", "gr-case"]],
      screens: [
        { id: "gr-list", n: "VIP & arrivals", d: "tablet", p: 2, e: ["Returning guests", "Preferences", "Luggage & escort"] },
        { id: "gr-case", n: "Guest cases", d: "phone", p: 3, e: ["Open complaints", "Owner & deadline", "Guest told when done"] },
      ] },

    { id: "waiter", name: "Waiter & outlet cashier", tag: "every sale in the right place.", group: 1, icon: "qr", dev: "Tablet POS", p: 3,
      bp: { 3: "Serves · charges room" },
      steps: [["Open table", "grid", "pms", "pos-tables"], ["Take order", "food", "pms", "pos-order"], ["Send to kitchen", "send", "pms", "kds"],
              ["Charge room?", "door", "pms", "pos-pay"], ["Pay · ZATCA", "receipt", "gov", "pos-pay"], ["Close shift", "calc", "erp", "pos-pay"]],
      screens: [
        { id: "pos-tables", n: "Tables", d: "tablet", p: 3, e: ["Floor plan", "Open checks", "QR orders"] },
        { id: "pos-order", n: "Order", d: "tablet", p: 3, e: ["Menu", "Modifiers", "Course"] },
        { id: "pos-pay", n: "Payment", d: "tablet", p: 3, e: ["Room still in house?", "Card / cash", "ZATCA QR"] },
      ] },

    { id: "outlet", name: "Outlet manager", tag: "menus, voids, end of day.", group: 1, icon: "card", dev: "Tablet + desk", p: 3,
      bp: {},
      steps: [["Menu & prices", "book", "pms", "pos-menu"], ["Breakfast check", "users", "pms", "pos-meal"], ["Approve void / discount", "check", "pms", "pos-approve"],
              ["Cashier close", "calc", "erp", "pos-approve"], ["End of day", "lock", "erp", "pos-approve"], ["Sales & food cost", "chart", "erp", "pos-menu"]],
      screens: [
        { id: "pos-menu", n: "Menu & outlet setup", d: "desk", p: 3, e: ["Items & modifiers", "Prices by outlet", "Sales by item"] },
        { id: "pos-meal", n: "Breakfast check", d: "tablet", p: 3, e: ["Room number", "Meal plan included?", "Covers count"] },
        { id: "pos-approve", n: "Voids & day close", d: "tablet", p: 3, e: ["Void / discount approvals", "Cashier totals", "Day close"] },
      ] },

    /* ---------------- Back of house ---------------- */
    { id: "housekeeper", name: "Room attendant", tag: "one tap per room.", group: 2, icon: "sparkle", dev: "Phone app · offline", p: 1,
      bp: { 1: "Preps VIP room", 3: "Cleans · minibar", 4: "Turns the room" },
      steps: [["My rooms", "phone", "pms", "app-hk-list"], ["Clean", "sparkle", "pms", "app-hk-room"], ["Minibar", "food", "erp", "app-hk-room"],
              ["Report fault", "wrench", "pms", "app-fault"], ["Lost & found", "box", "pms", "app-fault"], ["Mark clean", "check", "pms", "app-hk-list"]],
      screens: [
        { id: "app-hk-list", n: "My rooms", d: "phone", p: 1, e: ["Rooms by priority", "Tap status", "Works offline"] },
        { id: "app-hk-room", n: "Room checklist", d: "phone", p: 1, e: ["Checklist", "Minibar count", "Photo"] },
        { id: "app-fault", n: "Report a fault", d: "phone", p: 1, e: ["Photo", "Category", "Urgent?"] },
      ] },

    { id: "supervisor", name: "Housekeeping supervisor", tag: "clean, checked, released.", group: 2, icon: "eye", dev: "Tablet + phone", p: 1,
      bp: { 2: "Releases room", 3: "Inspects" },
      steps: [["Room board", "grid", "pms", "tab-board"], ["Assign rooms", "users", "pms", "tab-board"], ["Inspect", "check", "pms", "app-inspect"],
              ["Release to desk", "send", "pms", "tab-board"], ["Out of order", "lock", "pms", "tab-board"], ["Day report", "bars", "pms", "app-inspect"]],
      screens: [
        { id: "tab-board", n: "Room board", d: "tablet", p: 1, e: ["All rooms by floor", "Drag to assign", "Block out of order"] },
        { id: "app-inspect", n: "Inspection", d: "phone", p: 1, e: ["Checklist score", "Photo", "Pass / redo"] },
      ] },

    { id: "maintenance", name: "Maintenance technician", tag: "from fault to back on sale.", group: 2, icon: "wrench", dev: "Phone app", p: 1,
      bp: { 3: "Fixes the AC", 4: "Room back on sale" },
      steps: [["Ticket arrives", "bell", "pms", "app-tickets"], ["Asset history", "search", "erp", "app-asset"], ["Fix + photo", "wrench", "pms", "app-ticket"],
              ["Need a part", "cart", "erp", "app-ticket"], ["Close → on sale", "check", "pms", "app-tickets"], ["Planned jobs", "cal", "erp", "app-asset"]],
      screens: [
        { id: "app-tickets", n: "My tickets", d: "phone", p: 1, e: ["By urgency", "Room / area", "Time left"] },
        { id: "app-ticket", n: "Ticket", d: "phone", p: 1, e: ["Photos", "Parts used", "Close & release room"] },
        { id: "app-asset", n: "Asset history", d: "phone", p: 1, e: ["Repeat faults", "Warranty", "Planned jobs"] },
      ] },

    { id: "chef", name: "Chef & kitchen", tag: "orders in, waste down.", group: 2, icon: "food", dev: "Kitchen screen + tablet", p: 3,
      bp: { 3: "Cooks room service" },
      steps: [["Order on screen", "food", "pms", "kds"], ["Cook by station", "clock", "pms", "kds"], ["Bump when ready", "check", "pms", "kds"],
              ["Stock deducted", "box", "erp", "desk-recipe"], ["Low stock → request", "cart", "erp", "tab-request"], ["Log waste", "alert", "erp", "tab-request"]],
      screens: [
        { id: "kds", n: "Kitchen display", d: "kds", p: 3, e: ["Grill", "Cold", "Pastry"] },
        { id: "desk-recipe", n: "Recipes & costing", d: "desk", p: 3, e: ["Recipe cards", "Cost per plate", "Allergens"] },
        { id: "tab-request", n: "Store request", d: "tablet", p: 3, e: ["Items & qty", "Needed by", "Waste log"] },
      ] },

    { id: "storekeeper", name: "Storekeeper", tag: "in, out, counted.", group: 2, icon: "truck", dev: "Phone + tablet", p: 3,
      bp: {},
      steps: [["Expected deliveries", "cal", "erp", "app-receive"], ["Receive vs PO", "truck", "erp", "app-receive"], ["Short / damaged", "alert", "erp", "app-receive"],
              ["Issue to departments", "box", "erp", "st-issue"], ["Store to store transfer", "swap", "erp", "st-issue"], ["Stock count", "calc", "erp", "app-count"]],
      screens: [
        { id: "app-receive", n: "Goods receipt", d: "phone", p: 3, e: ["Scan PO", "Photo of delivery", "Short / damaged"] },
        { id: "st-issue", n: "Issues & transfers", d: "tablet", p: 3, e: ["Requests to fill", "Store → store", "Signed by receiver"] },
        { id: "app-count", n: "Stock count", d: "phone", p: 3, e: ["Count by store", "Variance"] },
      ] },

    { id: "purchasing", name: "Purchasing & cost control", tag: "best price, no leaks.", group: 2, icon: "cart", dev: "Desk · web app", p: 3,
      bp: {},
      steps: [["Approved request", "bell", "erp", "off-pr"], ["Compare quotes", "calc", "erp", "pc-quotes"], ["PO through approval levels", "check", "erp", "off-pr"],
              ["3-way match", "grid", "erp", "off-ap"], ["Recipe & room cost", "chart", "erp", "pc-cost"], ["Month-end stock value", "coins", "erp", "pc-cost"]],
      screens: [
        { id: "off-pr", n: "Requests & POs", d: "desk", p: 3, e: ["Requests", "PO approval", "Suppliers"] },
        { id: "pc-quotes", n: "Quote comparison", d: "desk", p: 3, e: ["Suppliers side by side", "Best price", "Choose & justify"] },
        { id: "pc-cost", n: "Cost control", d: "desk", p: 3, e: ["Food cost %", "Cost per occupied room", "Variance by store"] },
      ] },

    { id: "dept", name: "Department head", tag: "my team, my budget.", group: 2, icon: "target", dev: "Desk + phone", p: 3,
      bp: {},
      steps: [["Team today", "users", "erp", "dh-dash"], ["Request supplies", "cart", "erp", "tab-request"], ["Approve requests · level 1", "check", "erp", "dh-approve"],
              ["Approve store usage", "box", "erp", "dh-approve"], ["Department KPIs", "bars", "erp", "dh-dash"], ["Cost vs budget", "coins", "erp", "dh-dash"]],
      screens: [
        { id: "dh-dash", n: "Department view", d: "desk", p: 3, e: ["Staff on shift", "Open tasks", "Cost vs budget"] },
        { id: "dh-approve", n: "My approvals", d: "phone", p: 3, e: ["Purchase requests", "Store usage", "Transfers"] },
      ] },

    /* ---------------- Office ---------------- */
    { id: "revenue", name: "Revenue manager", tag: "08:00, every day.", group: 3, icon: "tag", dev: "Desk · web app", p: 1,
      bp: { 0: "Prices every day", 5: "Reads reviews" },
      steps: [["Open rate sheet", "tag", "ai", "off-rates"], ["Pace & market", "chart", "ai", "off-pace"], ["Approve / change", "boss", "ai", "off-rates"],
              ["Publish everywhere", "globe", "pms", "off-rates"], ["Review signals", "star", "ai", "off-rep"], ["Override log", "pencil", "ai", "off-pace"]],
      screens: [
        { id: "off-rates", n: "Morning rate sheet", d: "desk", p: 1, e: ["90 days × room type", "AI vs current", "Approve all"] },
        { id: "off-pace", n: "Pace & market", d: "desk", p: 1, e: ["Pace curve", "Competitor rates", "Events"] },
        { id: "off-rep", n: "Reputation", d: "desk", p: 1, e: ["Score by area", "Review inbox", "Reply drafts"] },
      ] },

    { id: "income", name: "Income auditor", tag: "every riyal checked by 10:00.", group: 3, icon: "search", dev: "Desk · web app", p: 2,
      bp: {},
      steps: [["Night audit report", "file", "erp", "off-audit"], ["Rates vs contracts", "tag", "erp", "ia-check"], ["POS vs folios", "receipt", "erp", "ia-check"],
              ["Cards & cash vs bank", "card", "erp", "ia-recon"], ["Corrections", "pencil", "erp", "ia-check"], ["Sign off the day", "check", "erp", "ia-recon"]],
      screens: [
        { id: "ia-check", n: "Revenue check", d: "desk", p: 2, e: ["Rate exceptions", "Discounts & voids", "Comps & rebates"] },
        { id: "ia-recon", n: "Payments match", d: "desk", p: 2, e: ["Gateway settlement", "Terminal batches", "Differences"] },
      ] },

    { id: "accountant", name: "Accountant", tag: "ledgers to month end.", group: 3, icon: "coins", dev: "Desk · web app", p: 2,
      bp: { 4: "B2B invoice cleared" },
      steps: [["ZATCA queue", "receipt", "gov", "off-zatca"], ["Company balances", "building", "erp", "off-ar"], ["Statements & collection", "send", "erp", "off-ar"],
              ["Pay suppliers", "grid", "erp", "off-ap"], ["Close month", "lock", "erp", "off-gl"], ["Report", "bars", "erp", "off-gl"]],
      screens: [
        { id: "off-zatca", n: "e-Invoice queue", d: "desk", p: 2, e: ["Cleared · reported", "Rejected → fix"] },
        { id: "off-ar", n: "City ledger", d: "desk", p: 2, e: ["Company balances", "Statements", "Ageing"] },
        { id: "off-ap", n: "Payables", d: "desk", p: 3, e: ["PO · receipt · invoice", "Payment run"] },
        { id: "off-gl", n: "Ledger & close", d: "desk", p: 3, e: ["Journal", "Trial balance", "Month close"] },
      ] },

    { id: "hr", name: "HR & payroll", tag: "roster to Mudad.", group: 3, icon: "users", dev: "Desk + phone", p: 3,
      bp: {},
      steps: [["Build roster", "cal", "erp", "off-roster"], ["Clock in", "phone", "erp", "app-clock"], ["Leave & swaps", "refresh", "erp", "app-clock"],
              ["Payroll prep", "calc", "erp", "off-payroll"], ["Mudad file", "file", "gov", "off-payroll"], ["Saudisation", "flag", "erp", "off-payroll"]],
      screens: [
        { id: "off-roster", n: "Roster", d: "desk", p: 3, e: ["Week grid", "By department", "Cover gaps"] },
        { id: "app-clock", n: "Clock in / out", d: "phone", p: 3, e: ["Clock in", "My shifts", "Leave request"] },
        { id: "off-payroll", n: "Payroll prep", d: "desk", p: 3, e: ["Hours & overtime", "Mudad export", "Saudisation %"] },
      ] },

    { id: "admin", name: "System administrator", tag: "right people, right access.", group: 3, icon: "shield", dev: "Desk · web app", p: 1,
      bp: {},
      steps: [["Add a user", "plus", "pms", "ad-users"], ["Give roles", "users", "pms", "ad-users"], ["Approval limits", "scale", "pms", "ad-limits"],
              ["Approval chains", "layers", "pms", "ad-limits"], ["Audit trail", "eye", "pms", "ad-audit"], ["Rules & templates", "pencil", "pms", "ad-audit"]],
      screens: [
        { id: "ad-users", n: "Users & roles", d: "desk", p: 1, e: ["Roles by job", "Extra permissions", "2-step sign-in"] },
        { id: "ad-limits", n: "Approval setup", d: "desk", p: 1, e: ["Request · PO · receiving · transfer · usage", "Up to 4 levels", "Limits by amount"] },
        { id: "ad-audit", n: "Audit trail", d: "desk", p: 2, e: ["Who changed what", "Money · rates · access", "Cannot be edited"] },
      ] },

    { id: "gm", name: "Owner & GM", tag: "2 minutes a day.", group: 3, icon: "boss", dev: "Phone + desk", p: 1,
      bp: { 0: "Daily flash", 3: "Complaint alert", 5: "Month result" },
      steps: [["07:00 flash", "chat", "ai", "wa-flash"], ["Dashboard", "bars", "erp", "off-dash"], ["Approvals", "check", "crm", "app-approve"],
              ["Complaint alert", "bell", "crm", "app-approve"], ["Gate decisions", "flag", "erp", "off-dash"], ["Month result", "coins", "erp", "off-dash"]],
      screens: [
        { id: "wa-flash", n: "Daily flash", d: "wa", p: 1, e: ["Occupancy 71%", "ADR 232 · RevPAR 165", "3 repairs late"] },
        { id: "app-approve", n: "Approvals", d: "phone", p: 2, e: ["Rate overrides", "Discounts", "POs over limit"] },
        { id: "off-dash", n: "Owner dashboard", d: "desk", p: 3, e: ["KPIs", "Channels", "Needs attention"] },
      ] },
  ],
};
