/* Coralya Hospitality Platform — deck engine and slide interactions */
(function () {
  "use strict";

  const stage = document.getElementById("stage");
  const slides = Array.from(document.querySelectorAll(".slide"));
  const progress = document.getElementById("progress");
  const counter = document.getElementById("counter");
  const secname = document.getElementById("secname");
  const overview = document.getElementById("overview");
  const ovGrid = document.getElementById("ov-grid");
  const help = document.getElementById("help");
  const W = 1600, H = 900;
  let cur = 0;

  /* ---------- scale the fixed canvas to the window ---------- */
  function fit() {
    const s = Math.min(window.innerWidth / W, window.innerHeight / H);
    stage.style.transform = `translate(-50%, -50%) scale(${s})`;
  }
  window.addEventListener("resize", fit);
  fit();

  /* ---------- stagger entrance animations ---------- */
  slides.forEach((sl) => {
    sl.querySelectorAll(".a").forEach((el, i) => el.style.setProperty("--i", i));
  });

  /* ---------- navigation ---------- */
  function go(n, fromHash) {
    n = Math.max(0, Math.min(slides.length - 1, n));
    slides.forEach((s, i) => {
      s.classList.toggle("active", i === n);
      s.classList.toggle("prev", i < n);
    });
    // restart entrance animations on re-entry
    const sl = slides[n];
    sl.querySelectorAll(".a").forEach((el) => { el.style.animation = "none"; void el.offsetWidth; el.style.animation = ""; });
    cur = n;
    progress.style.width = ((n + 1) / slides.length) * 100 + "%";
    counter.textContent = `${n + 1} / ${slides.length}`;
    secname.textContent = sl.dataset.section || "";
    if (!fromHash) history.replaceState(null, "", "#" + (n + 1));
    (enterHooks[n] || []).forEach((fn) => fn());
  }
  const next = () => go(cur + 1);
  const prev = () => go(cur - 1);

  function fromHash() {
    const n = parseInt(location.hash.slice(1), 10);
    return isNaN(n) ? 0 : n - 1;
  }
  window.addEventListener("hashchange", () => go(fromHash(), true));

  document.addEventListener("keydown", (e) => {
    if (e.target.closest("input, textarea")) return;
    const k = e.key;
    if (k === "Escape") { overview.classList.remove("open"); help.classList.remove("open"); return; }
    if (overview.classList.contains("open")) return;
    if (["ArrowRight", "PageDown", " ", "Enter"].includes(k)) { e.preventDefault(); next(); }
    else if (["ArrowLeft", "PageUp", "Backspace"].includes(k)) { e.preventDefault(); prev(); }
    else if (k === "Home") go(0);
    else if (k === "End") go(slides.length - 1);
    else if (k === "o" || k === "O") openOverview();
    else if (k === "f" || k === "F") toggleFs();
    else if (k === "?" || k === "h" || k === "H") help.classList.toggle("open");
  });

  // touch swipe
  let tx = null;
  document.addEventListener("touchstart", (e) => { tx = e.touches[0].clientX; }, { passive: true });
  document.addEventListener("touchend", (e) => {
    if (tx === null) return;
    const dx = e.changedTouches[0].clientX - tx;
    if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
    tx = null;
  });

  document.getElementById("b-next").onclick = next;
  document.getElementById("b-prev").onclick = prev;
  document.getElementById("b-ov").onclick = openOverview;
  document.getElementById("b-fs").onclick = toggleFs;

  function toggleFs() {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
    else document.exitFullscreen?.();
  }

  /* ---------- overview ---------- */
  function openOverview() {
    ovGrid.innerHTML = "";
    slides.forEach((s, i) => {
      const d = document.createElement("div");
      d.className = "ov" + (i === cur ? " cur" : "");
      d.innerHTML = `<div class="on">${String(i + 1).padStart(2, "0")}</div><div class="ot">${s.dataset.title}</div><div class="os">${s.dataset.section || ""}</div>`;
      d.onclick = () => { overview.classList.remove("open"); go(i); };
      ovGrid.appendChild(d);
    });
    overview.classList.add("open");
  }

  /* ---------- enter hooks ---------- */
  const enterHooks = {};
  function onEnter(slideEl, fn) {
    const i = slides.indexOf(slideEl);
    if (i < 0) return;
    (enterHooks[i] = enterHooks[i] || []).push(fn);
  }
  const slideOf = (el) => el && el.closest(".slide");

  /* ---------- rate sheet: approve buttons ---------- */
  (function () {
    const rs = document.getElementById("ratesheet");
    if (!rs) return;
    const cnt = document.getElementById("rs-count");
    const rows = Array.from(rs.querySelectorAll("tbody tr"));
    function update() {
      const left = rows.filter((r) => !r.classList.contains("done")).length;
      cnt.textContent = left ? `${left} need a decision` : "All approved · publishing to channels";
      cnt.className = left ? "c-warn" : "c-ok";
    }
    rows.forEach((r) => {
      r.querySelector(".btn.ap").addEventListener("click", (e) => {
        e.stopPropagation();
        r.classList.toggle("done");
        r.querySelector(".btn.ap").textContent = r.classList.contains("done") ? "Approved ✓" : "Approve";
        update();
      });
    });
    onEnter(slideOf(rs), () => { rows.forEach((r) => { r.classList.remove("done"); r.querySelector(".btn.ap").textContent = "Approve"; }); update(); });
  })();

  /* ---------- price builder ---------- */
  (function () {
    const root = document.getElementById("pricebuilder");
    if (!root) return;
    const steps = Array.from(root.querySelectorAll(".pb-step"));
    const price = document.getElementById("pb-price");
    const note = document.getElementById("pb-note");
    const ladder = document.getElementById("pb-ladder");
    const gPace = document.getElementById("g-pace");
    const gIdx = document.getElementById("g-idx");
    const gSt = document.getElementById("g-st");
    // 12-step ladder from the floor (180) upward; step 6 = 240, step 7 = 255 (illustrative)
    const rungs = [180, 190, 200, 215, 225, 240, 255, 270, 290, 320, 360, 420];
    rungs.forEach((v, i) => {
      const d = document.createElement("div");
      d.style.height = 22 + i * 8 + "px";
      d.title = v + " SAR";
      ladder.appendChild(d);
    });
    const bars = Array.from(ladder.children);
    const states = [
      { p: 240, rung: 5, note: "Start at the reference: <b>ladder step 6 of 12 = 240 SAR</b>.", pace: "–", idx: "–", st: "Draft" },
      { p: 255, rung: 6, was: 5, note: "Pace <b>1.28</b>: well ahead of the expected curve → move <b>one step up</b> the ladder.", pace: "1.28", idx: "–", st: "Draft", pc: "var(--ok)" },
      { p: 255, rung: 6, was: 5, note: "Price index <b>0.94</b> of the market median (255), under the 0.95–1.05 band → <b>supports the step</b>.", pace: "1.28", idx: "0.94", st: "Draft", ic: "var(--warn)" },
      { p: 255, rung: 6, was: 5, note: "Reputation 8.2 vs set 8.6 → <b>no positive adjustment</b> (0.0).", pace: "1.28", idx: "0.94", st: "Draft" },
      { p: 255, rung: 6, was: 5, note: "Floor 180 · ceiling 420 · +6.3% vs 10% max daily change · rounded to 5 SAR → <b>passed</b>.", pace: "1.28", idx: "0.94", st: "Checked" },
      { p: 255, rung: 6, was: 5, note: "<b>255 SAR, minimum stay 2 nights</b> → sent to the 08:00 rate sheet for the manager.", pace: "1.28", idx: "0.94", st: "Pending approval", final: true },
    ];
    let at = -1, animId = 0;
    function animatePrice(to) {
      const from = parseInt(price.textContent, 10) || to;
      const id = ++animId, t0 = performance.now(), dur = 500;
      (function tick(t) {
        if (id !== animId) return;
        const k = Math.min(1, (t - t0) / dur);
        price.firstChild.nodeValue = Math.round(from + (to - from) * k);
        if (k < 1) requestAnimationFrame(tick);
      })(t0);
    }
    function set(n) {
      at = n;
      steps.forEach((s, i) => { s.classList.toggle("on", i <= n); s.classList.toggle("cur", i === n); });
      if (n < 0) {
        price.firstChild.nodeValue = "240"; price.style.color = "";
        note.innerHTML = "Press <b>Next step</b> (or click a step) to build the price.";
        bars.forEach((b) => b.className = ""); bars[5].className = "was";
        gPace.textContent = "–"; gIdx.textContent = "–"; gSt.textContent = "Draft"; gSt.style.color = "";
        return;
      }
      const s = states[n];
      animatePrice(s.p);
      price.style.color = s.final ? "var(--ai)" : "";
      note.innerHTML = s.note;
      bars.forEach((b, i) => b.className = i === s.rung ? "at" : i === s.was ? "was" : "");
      gPace.textContent = s.pace; gPace.style.color = s.pc || (s.pace !== "–" ? "var(--ok)" : "");
      gIdx.textContent = s.idx; gIdx.style.color = s.idx !== "–" ? "var(--warn)" : "";
      gSt.textContent = s.st; gSt.style.color = s.final ? "var(--ai)" : "";
    }
    document.getElementById("pb-next").addEventListener("click", (e) => { e.stopPropagation(); set(at >= steps.length - 1 ? -1 : at + 1); });
    document.getElementById("pb-reset").addEventListener("click", (e) => { e.stopPropagation(); set(-1); });
    steps.forEach((s, i) => s.addEventListener("click", () => set(i)));
    onEnter(slideOf(root), () => set(-1));
    set(-1);
  })();

  /* ---------- room status cycle ---------- */
  (function () {
    const wrap = document.getElementById("cycle");
    if (!wrap) return;
    const nodes = Array.from(wrap.querySelectorAll(".cnode"));
    let i = 0;
    setInterval(() => {
      if (!slideOf(wrap).classList.contains("active")) return;
      nodes.forEach((n, j) => n.classList.toggle("lit", j === i));
      i = (i + 1) % nodes.length;
    }, 1300);
  })();

  /* ---------- gantt ---------- */
  (function () {
    const g = document.getElementById("gantt");
    if (!g) return;
    const C = { ai: "var(--ai)", pms: "var(--pms)", erp: "var(--erp)", crm: "var(--crm)", ok: "var(--ok)", mu: "var(--muted)", bad: "var(--bad)" };
    // [label, startWeek, endWeek, colour, type]  type: "s" stage row, "t" thin in-use bar
    const rows = [
      ["Stage 0 · Discover", 1, 1, C.mu, "s"],
      ["Stage 1 · Revenue & reputation", 1, 5, C.ai, "s"],
      ["Data feed, baseline, replay of last year", 1, 3, C.ai],
      ["Shadow mode", 2, 3, C.ai],
      ["Assisted mode: daily rate sheet", 4, 12, C.ok, "t"],
      ["Reputation intelligence", 3, 5, C.ai],
      ["Stage 2 · PMS core", 2, 6, C.pms, "s"],
      ["Interface prototypes, design system", 2, 3, C.pms],
      ["Front office, folios, guest records", 3, 6, C.pms],
      ["Housekeeping & maintenance apps", 3, 5, C.pms],
      ["Stage 3 · Distribution, accounts, compliance", 3, 8, C.erp, "s"],
      ["Channel manager link & certification", 3, 8, C.erp],
      ["Night audit, invoicing, ZATCA simulation", 4, 8, C.erp],
      ["Booking engine, allotments, city ledger", 5, 8, C.erp],
      ["NTMP & Shomoos registration", 1, 8, C.bad],
      ["Stage 4 · Cutover, CRM, F&B", 5, 10, C.crm, "s"],
      ["Guest CRM, sales CRM, partner portal", 6, 10, C.crm],
      ["Food & beverage point of sale", 7, 10, C.crm],
      ["Migration rehearsals, parallel run", 6, 8, C.crm],
      ["Front-office cutover, hypercare", 9, 12, C.crm],
      ["Stage 5 · ERP & handover", 5, 12, C.ok, "s"],
      ["Purchasing, stores, assets", 7, 10, C.ok],
      ["General ledger, payables, parallel closes", 8, 12, C.ok],
      ["People, payroll prep, parallel runs", 9, 12, C.ok],
      ["Management BI & portfolio", 10, 12, C.ok],
      ["Training & floor support", 2, 12, C.mu, "t"],
    ];
    const gates = [1, 5, 8, 12];
    let html = `<div class="gh" style="text-align:left;padding-left:12px">Week</div>`;
    for (let w = 1; w <= 12; w++) html += `<div class="gh${gates.includes(w) ? " gate-w" : ""}">${gates.includes(w) ? "◆ " : ""}W${w}</div>`;
    rows.forEach(([label, s, e, col, type], ri) => {
      html += `<div class="gl${type === "s" ? " stg-l" : ""}">${label}</div>`;
      for (let w = 1; w <= 12; w++) {
        let bar = "";
        if (w === s) {
          const span = e - s + 1;
          const delay = 0.15 + ri * 0.03;
          bar = `<div class="gbar${type === "t" ? " thin" : ""}" style="--acc:${col};left:3px;width:calc(${span * 100}% + ${span - 1}px - 6px);transition-delay:${delay}s;${type === "s" ? "opacity:.55;" : ""}"></div>`;
        }
        html += `<div class="gc${type === "s" ? " srow" : ""}${gates.includes(w) ? " gate-col" : ""}">${bar}</div>`;
      }
    });
    g.innerHTML = html;
  })();

  /* ---------- cutover night player ---------- */
  (function () {
    const root = document.getElementById("night");
    if (!root) return;
    const steps = Array.from(root.querySelectorAll(".nstep"));
    const fill = document.getElementById("night-fill");
    let timer = null;
    function set(n) {
      steps.forEach((s, i) => s.classList.toggle("on", i === n));
      fill.style.width = n < 0 ? "0" : ((n + 1) / steps.length) * 100 + "%";
    }
    steps.forEach((s, i) => s.addEventListener("click", (e) => { e.stopPropagation(); clearInterval(timer); set(i); }));
    document.getElementById("night-play").addEventListener("click", (e) => {
      e.stopPropagation();
      clearInterval(timer);
      let i = 0; set(0);
      timer = setInterval(() => { i++; if (i >= steps.length) { clearInterval(timer); return; } set(i); }, 1500);
    });
    onEnter(slideOf(root), () => { clearInterval(timer); set(-1); });
  })();

  /* ---------- checklist (remembered in this browser) ---------- */
  (function () {
    const root = document.getElementById("checklist");
    if (!root) return;
    const items = Array.from(root.querySelectorAll(".ck"));
    const KEY = "coralya-deck-checklist";
    let saved = [];
    try { saved = JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (_) {}
    const count = document.getElementById("ck-count");
    const bar = document.getElementById("ck-bar");
    function update() {
      const on = items.filter((x) => x.classList.contains("on")).length;
      count.textContent = `${on} / ${items.length}`;
      bar.style.width = (on / items.length) * 100 + "%";
      try { localStorage.setItem(KEY, JSON.stringify(items.map((x) => x.classList.contains("on")))); } catch (_) {}
    }
    items.forEach((it, i) => {
      if (saved[i]) it.classList.add("on");
      it.addEventListener("click", (e) => { e.stopPropagation(); it.classList.toggle("on"); update(); });
    });
    update();
  })();

  /* ---------- start ---------- */
  go(fromHash(), true);
  history.replaceState(null, "", "#" + (cur + 1));
})();
