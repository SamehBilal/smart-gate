/* Coralya Hospitality Platform — deck engine, chart renderers, flow map and edit mode */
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
  const NS = "http://www.w3.org/2000/svg";
  const col = (c) => (c ? `var(--${c})` : "var(--pms)");
  let cur = 0;

  /* ================= helpers ================= */
  const icon = (name) => `<svg class="i" aria-hidden="true"><use href="#i-${name}"/></svg>`;
  function expandIcons(root) {
    root.querySelectorAll("i[data-i]").forEach((el) => { el.outerHTML = icon(el.dataset.i); });
  }
  const scale = () => stage.getBoundingClientRect().width / W;

  /* ================= renderers ================= */

  // Orbit: items placed on ellipses around the centre
  function renderOrbit(el) {
    const cfg = JSON.parse(el.dataset.cfg);
    const w = cfg.w, h = cfg.h, cx = w / 2, cy = h / 2;
    el.style.width = w + "px"; el.style.height = h + "px";
    let svg = `<svg class="ob" viewBox="0 0 ${w} ${h}">`;
    let pins = "";
    cfg.rings.forEach((r) => {
      svg += `<ellipse class="ring-e${r.dash ? " dash" : ""}" cx="${cx}" cy="${cy}" rx="${r.rx}" ry="${r.ry}"/>`;
      const n = r.items.length;
      r.items.forEach((it, k) => {
        const a = ((r.start || -90) + (360 / n) * k) * Math.PI / 180;
        const x = cx + r.rx * Math.cos(a), y = cy + r.ry * Math.sin(a);
        const cls = "pin" + (r.row ? " row" : "") + (it.h ? " human" : "") + (r.sm ? " sm" : "");
        pins += `<div class="${cls}" style="--acc:${col(it.c)};left:${x.toFixed(0)}px;top:${y.toFixed(0)}px"><div class="pc">${icon(it.i)}</div><b>${it.t}</b>${it.s && !r.row ? `<span>${it.s}</span>` : ""}</div>`;
      });
    });
    svg += "</svg>";
    el.insertAdjacentHTML("afterbegin", svg + pins);
  }

  // Horizontal bars
  function renderHb(el) {
    const max = +el.dataset.max, items = JSON.parse(el.dataset.items);
    el.innerHTML = items.map(([l, v, c, hi]) =>
      `<div class="r${hi ? " hi" : ""}" style="--acc:${col(c)}"><span>${l}</span><div class="tr"><i style="--w:${(v / max) * 100}%;background:${col(c)}"></i></div><b>${v}</b></div>`).join("");
  }

  // Columns
  function renderCols(el) {
    const max = +el.dataset.max, sfx = el.dataset.suffix || "", items = JSON.parse(el.dataset.items);
    el.innerHTML = items.map(([l, v, c], k) =>
      `<div class="c" style="--acc:${col(c)}"><b>${v}${sfx}</b><div class="bar" style="--h:calc((100% - 70px) * ${v / max});transition-delay:${0.4 + k * 0.15}s"></div><span>${l}</span></div>`).join("");
  }

  // Progress ring
  function renderRing(el) {
    const pct = +el.dataset.pct, C = 2 * Math.PI * 42;
    el.insertAdjacentHTML("afterbegin",
      `<div class="wrap"><svg viewBox="0 0 100 100"><circle class="bgc" cx="50" cy="50" r="42" stroke-width="9"/>` +
      `<circle class="fgc" cx="50" cy="50" r="42" stroke-width="9" stroke="${col(el.dataset.color)}" stroke-dasharray="${C.toFixed(1)}" style="--c0:${C.toFixed(1)};--off:${(C * (1 - pct / 100)).toFixed(1)}"/></svg>` +
      `<div class="val" style="color:${col(el.dataset.color)}">${el.dataset.text}</div></div>`);
  }

  // Semicircle gauge
  function renderGauge(el) {
    const min = +el.dataset.min, max = +el.dataset.max, val = +el.dataset.val;
    const f = (v) => Math.max(0, Math.min(1, (v - min) / (max - min)));
    const L = Math.PI * 80;
    const pt = (fr) => { const a = Math.PI * (1 - fr); return [100 + 80 * Math.cos(a), 100 - 80 * Math.sin(a)]; };
    let band = "";
    if (el.dataset.band) {
      const [b1, b2] = el.dataset.band.split(",").map(Number);
      const p1 = pt(f(b1)), p2 = pt(f(b2));
      band = `<path class="gband" d="M${p1[0].toFixed(1)} ${p1[1].toFixed(1)} A80 80 0 0 1 ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}"/>`;
    }
    let mark = "";
    if (el.dataset.mark) {
      const a = Math.PI * (1 - f(+el.dataset.mark));
      mark = `<line x1="${100 + 66 * Math.cos(a)}" y1="${100 - 66 * Math.sin(a)}" x2="${100 + 96 * Math.cos(a)}" y2="${100 - 96 * Math.sin(a)}" stroke="var(--text)" stroke-width="3" stroke-linecap="round"/>`;
    }
    const c = col(el.dataset.color);
    el.insertAdjacentHTML("afterbegin",
      `<svg viewBox="0 0 200 118"><path class="gbg" d="M20 100 A80 80 0 0 1 180 100"/>${band}` +
      `<path class="gfg" d="M20 100 A80 80 0 0 1 180 100" stroke="${c}" stroke-dasharray="${L.toFixed(1)}" style="--c0:${L.toFixed(1)};--off:${(L * (1 - f(val))).toFixed(1)};opacity:${el.dataset.band ? 0 : 1}"/>${mark}` +
      `<g class="needle" style="--rot:${(-90 + 180 * f(val)).toFixed(1)}deg"><line x1="100" y1="100" x2="100" y2="34" stroke="${c}" stroke-width="5" stroke-linecap="round"/><circle cx="100" cy="100" r="9" fill="${c}"/></g></svg>` +
      `<b style="color:${c}">${el.dataset.text}</b>`);
  }

  // Donut
  function renderDonut(el) {
    const size = +el.dataset.size, r = (size - 34) / 2, C = 2 * Math.PI * r;
    const vals = el.dataset.values.split(",").map(Number), cols = el.dataset.colors.split(",");
    const tot = vals.reduce((a, b) => a + b, 0);
    let acc = 0, segs = "";
    vals.forEach((v, k) => {
      const len = (v / tot) * C - 3;
      segs += `<circle class="seg" cx="${size / 2}" cy="${size / 2}" r="${r}" stroke="${col(cols[k])}" stroke-dashoffset="${(-acc).toFixed(1)}" style="--len:${len.toFixed(1)};--c:${C.toFixed(1)};transition-delay:${0.3 + k * 0.12}s"/>`;
      acc += (v / tot) * C;
    });
    el.innerHTML = `<svg width="${size}" height="${size}">${segs}</svg><div class="dc"><b>${el.dataset.text}</b><span>${el.dataset.sub || ""}</span></div>`;
  }

  // 24-hour clock
  function renderDayClock(el) {
    const S = 720, c = S / 2, R = 250;
    const items = [
      [5.4, "Rates computed", "06:00", "cpu", "ai"],
      [7, "Owner flash", "07:00 · WhatsApp", "chat", "pms"],
      [8.6, "Manager approves", "08:00", "boss", "crm"],
      [10.2, "Room board", "09:00", "sparkle", "pms"],
      [12, "Check-outs", "12:00 · e-invoice", "logout", "erp"],
      [14.5, "Check-ins", "15:00 · Shomoos", "id", "pms"],
      [17, "Review digest", "17:00", "star", "warn"],
      [19.5, "Restaurant peak", "19:30 · POS", "food", "crm"],
      [23, "Night audit", "23:00", "moon", "ai"],
      [1.2, "Ledger posted", "01:30", "coins", "erp"],
      [3.3, "Backups", "03:30", "refresh", "ok"],
    ];
    const pos = (hr, rad) => { const a = (hr / 24) * 2 * Math.PI - Math.PI / 2; return [c + rad * Math.cos(a), c + rad * Math.sin(a)]; };
    const arc = (h1, h2, rad) => { const [x1, y1] = pos(h1, rad), [x2, y2] = pos(h2, rad); const big = ((h2 - h1 + 24) % 24) > 12 ? 1 : 0; return `M${x1} ${y1} A${rad} ${rad} 0 ${big} 1 ${x2} ${y2}`; };
    let svg = `<svg viewBox="0 0 ${S} ${S}" width="${S}" height="${S}">`;
    svg += `<circle cx="${c}" cy="${c}" r="${R}" fill="none" stroke="var(--line)" stroke-width="2"/>`;
    svg += `<path d="${arc(22, 6, R)}" fill="none" stroke="#2b2b33" stroke-width="26" stroke-linecap="round"/>`;
    svg += `<path d="${arc(6, 22, R)}" fill="none" stroke="rgba(249,129,46,.22)" stroke-width="26" stroke-linecap="round"/>`;
    for (let h = 0; h < 24; h++) {
      const [x1, y1] = pos(h, R - 26), [x2, y2] = pos(h, R - (h % 6 ? 34 : 44));
      svg += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--dim)" stroke-width="${h % 6 ? 1.5 : 3}"/>`;
      if (h % 6 === 0) { const [tx, ty] = pos(h, R - 62); svg += `<text x="${tx}" y="${ty + 5}" text-anchor="middle" class="tm" font-size="15" font-family="Consolas,monospace">${String(h).padStart(2, "0")}</text>`; }
    }
    svg += `<text x="${c}" y="${c - 6}" text-anchor="middle" class="tx" font-size="60" font-weight="800">24h</text>`;
    svg += `<text x="${c}" y="${c + 26}" text-anchor="middle" class="tm" font-size="17">one database, all day</text></svg>`;
    let pins = "";
    items.forEach(([hr, t, s, ic, cl]) => {
      const [x, y] = pos(hr, R);
      const left = x < c - 5;
      pins += `<div class="dpin${left ? " left" : ""}" style="--acc:${col(cl)};left:${x.toFixed(0)}px;top:${y.toFixed(0)}px;transform:translate(${left ? "calc(-100% + 23px)" : "-23px"},-50%)"><div class="pc">${icon(ic)}</div><div class="lb"><b>${t}</b><span>${s}</span></div></div>`;
    });
    el.innerHTML = svg + pins;
  }

  // Meeting / training cadence grid
  function renderCadence(el) {
    const rows = [
      ["Weekly status", "cal", "pms", [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]],
      ["Steering committee", "boss", "crm", [2, 4, 6, 8, 10, 12]],
      ["Demo of new work", "eye", "ai", [3, 5, 7, 9, 11]],
      ["Gate decision", "flag", "warn", [1, 5, 8, 12], true],
      ["Staff training", "users", "ok", [4, 5, 6, 7, 8, 9, 10, 11, 12]],
    ];
    let html = `<div></div>`;
    for (let w = 1; w <= 12; w++) html += `<div class="cw">W${w}</div>`;
    rows.forEach(([l, ic, c, wks, dm]) => {
      html += `<div class="cl" style="--acc:${col(c)}">${icon(ic)}${l}</div>`;
      for (let w = 1; w <= 12; w++) html += `<div class="cd" style="--acc:${col(c)}">${wks.includes(w) ? `<i class="${dm ? "dm2" : ""}"></i>` : ""}</div>`;
    });
    el.innerHTML = html;
  }

  /* ================= data flow map ================= */
  // Each scenario: source cards (L) → processing step (link.via) → where it lands (R).
  // type: direct | calc | lookup | ai | gov
  const TYPE = { direct: ["pms", "direct"], calc: ["erp", "calculated"], lookup: ["crm", "lookup"], ai: ["ai", "AI"], gov: ["bad", "gov link"] };
  const FLOWS = [
    { name: "Guest check-in", icon: "id", lh: "At the desk", rh: "Lands in",
      L: [["scan", "ID / passport scan", "id", "pms"], ["res", "Reservation", "cal", "pms"], ["pay", "Deposit · card", "card", "erp"], ["prof", "Returning guest?", "user", "crm"]],
      R: [["shom", "Shomoos", "gov", "bad"], ["ntmp", "NTMP", "gov", "bad"], ["rec", "Encrypted guest record", "lock", "pms"], ["rack", "Room rack · occupied", "bed", "pms"], ["folio", "Folio opened", "receipt", "erp"], ["lock", "Door key encoded", "key", "pms"], ["crm", "CRM profile", "heart", "crm"]],
      links: [["scan", "shom", "gov", "Report the guest"], ["scan", "rec", "direct", "Store in KSA"], ["res", "ntmp", "gov", "Occupancy report"], ["res", "rack", "direct", "Assign room"],
        ["res", "folio", "calc", "Rate × nights"], ["pay", "folio", "calc", "Post deposit"], ["res", "lock", "lookup", "Room → key"], ["prof", "crm", "lookup", "Match phone / ID"]] },
    { name: "OTA booking", icon: "globe", lh: "From Booking.com", rh: "Lands in",
      L: [["guest", "Guest name & contact", "user", "crm"], ["dates", "Dates", "cal", "pms"], ["rtype", "Room type", "bed", "pms"], ["rate", "Rate paid", "tag", "erp"], ["chan", "Channel", "globe", "erp"]],
      R: [["resv", "Reservation", "cal", "pms"], ["inv", "Availability −1 everywhere", "grid", "pms"], ["prof", "Guest profile", "heart", "crm"], ["comm", "Commission ledger", "coins", "erp"], ["rev", "Revenue AI pickup", "cpu", "ai"]],
      links: [["dates", "resv", "direct", "Create booking"], ["rate", "resv", "direct", "Rate plan"], ["rtype", "inv", "calc", "Deduct all channels"], ["guest", "prof", "lookup", "Merge or new"],
        ["rate", "comm", "calc", "Commission %"], ["chan", "comm", "lookup", "Channel contract"], ["dates", "rev", "ai", "Pace update"]] },
    { name: "Restaurant sale", icon: "food", lh: "At the POS", rh: "Lands in",
      L: [["items", "Items ordered", "food", "crm"], ["room", "Room number", "door", "pms"], ["pay", "Payment", "card", "erp"], ["dev", "POS device", "qr", "ai"]],
      R: [["kds", "Kitchen screen", "food", "warn"], ["stock", "Stock", "box", "erp"], ["folio", "Guest folio", "receipt", "pms"], ["zatca", "ZATCA simplified invoice", "file", "bad"], ["prof", "Guest profile", "heart", "crm"], ["gl", "Ledger", "coins", "erp"]],
      links: [["items", "kds", "direct", "Route by station"], ["items", "stock", "calc", "Recipe deducts"], ["room", "folio", "lookup", "Still checked in?"], ["room", "prof", "lookup", "Spend tracked"],
        ["pay", "zatca", "gov", "Report invoice"], ["dev", "zatca", "direct", "Device certificate"], ["pay", "gl", "calc", "Post at night audit"]] },
    { name: "Night audit", icon: "moon", lh: "At 23:00", rh: "Produces",
      L: [["folios", "Open folios", "receipt", "pms"], ["rc", "Room charges", "bed", "pms"], ["shifts", "Cashier shifts", "calc", "erp"], ["settle", "Card settlements", "card", "erp"]],
      R: [["gl", "Ledger journal", "coins", "erp"], ["rep", "Manager report", "bars", "ai"], ["lockd", "Business day locked", "lock", "pms"], ["exc", "Exceptions list", "alert", "bad"]],
      links: [["rc", "gl", "calc", "Post room + VAT"], ["folios", "exc", "lookup", "Unbalanced?"], ["shifts", "gl", "calc", "Close cash"], ["settle", "exc", "lookup", "Match the bank"],
        ["folios", "rep", "calc", "Occupancy · ADR"], ["shifts", "lockd", "direct", "All closed → lock"]] },
    { name: "Guest review", icon: "star", lh: "From review sites", rh: "Becomes",
      L: [["text", "Review text", "chat", "warn"], ["score", "Score", "star", "warn"], ["room", "Room mentioned", "door", "pms"], ["staff", "Staff mentioned", "users", "crm"]],
      R: [["area", "Area scores", "bars", "pms"], ["tick", "Repair ticket (person confirms)", "wrench", "erp"], ["recog", "Staff recognition", "heart", "crm"], ["reply", "Reply draft", "send", "ai"], ["rep", "Reputation → pricing", "cpu", "ai"]],
      links: [["text", "area", "ai", "Tag topics"], ["score", "area", "calc", "Weighted score"], ["room", "tick", "ai", "Fault found"], ["staff", "recog", "ai", "Praise found"],
        ["text", "reply", "ai", "Draft AR / EN"], ["score", "rep", "calc", "Reputation input"]] },
  ];

  function renderFlowMap() {
    const tabs = document.getElementById("fm-tabs"), fm = document.getElementById("fm");
    if (!tabs || !fm) return;
    let at = 0;
    // marks: click a step to cycle  normal → discuss → out of scope → normal (saved in this browser)
    const MKEY = "coralya-flow-marks";
    let marks = {};
    try { marks = JSON.parse(localStorage.getItem(MKEY) || "{}"); } catch (_) {}
    const cnt = document.getElementById("fm-count");
    function countMarks() {
      if (!cnt) return;
      const v = Object.values(marks), d = v.filter((x) => x === "discuss").length, c = v.filter((x) => x === "cut").length;
      const ar = window.LANG === "ar";
      cnt.textContent = d || c ? (ar ? `${d} للنقاش · ${c} خارج النطاق` : `${d} to discuss · ${c} out of scope`) : (ar ? "لا شيء محدد" : "0 marked");
    }
    tabs.innerHTML = FLOWS.map((f, k) => `<button data-k="${k}">${icon(f.icon)}${f.name}</button>`).join("");
    if (window.translateTree) window.translateTree(tabs);
    tabs.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; e.stopPropagation(); show(+b.dataset.k); });

    function card(id, side, [key, label, ic, c]) {
      return `<div class="fc" data-${side}="${key}" style="--acc:${col(c)}">${icon(ic)}<div><b>${label}</b></div></div>`;
    }
    function show(k) {
      at = k;
      const f = FLOWS[k];
      tabs.querySelectorAll("button").forEach((b, j) => b.classList.toggle("on", j === k));
      fm.innerHTML =
        `<svg class="fsv"></svg>` +
        `<div class="fcol"><div class="fh" style="--acc:var(--pms)">${icon("file")}${f.lh}</div>${f.L.map((x) => card(x[0], "l", x)).join("")}</div>` +
        `<div class="fcol"><div class="fh" style="--acc:var(--ai)">${icon("cpu")}Platform does</div>${f.links.map(([a, b, t, via], j) => `<div class="hc ${marks[k + ":" + j] || ""}" data-h="${j}" style="--acc:${col(TYPE[t][0])}"><span>${via}</span><em>${TYPE[t][1]}</em></div>`).join("")}</div>` +
        `<div class="fcol"><div class="fh" style="--acc:var(--ok)">${icon("db")}${f.rh}</div>${f.R.map((x) => card(x[0], "r", x)).join("")}</div>`;
      if (window.translateTree) window.translateTree(fm);
      requestAnimationFrame(draw);
    }
    function draw() {
      const f = FLOWS[at], svg = fm.querySelector(".fsv");
      if (!svg || !fm.offsetWidth) return;
      const s = fm.getBoundingClientRect().width / fm.offsetWidth || 1;
      const box = fm.getBoundingClientRect();
      const P = (el, side) => { const r = el.getBoundingClientRect(); return [((side === "r" ? r.right : r.left) - box.left) / s, ((r.top + r.bottom) / 2 - box.top) / s]; };
      const curve = ([x1, y1], [x2, y2]) => { const mx = (x1 + x2) / 2; return `M${x1.toFixed(1)},${y1.toFixed(1)} C${mx.toFixed(1)},${y1.toFixed(1)} ${mx.toFixed(1)},${y2.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}`; };
      let html = "";
      f.links.forEach(([a, b, t], j) => {
        const l = fm.querySelector(`[data-l="${a}"]`), h = fm.querySelector(`[data-h="${j}"]`), r = fm.querySelector(`[data-r="${b}"]`);
        if (!l || !h || !r) return;
        const c = col(TYPE[t][0]);
        const cut = marks[at + ":" + j] === "cut" ? " class=\"cut\"" : "";
        const [O, I] = document.documentElement.dir === "rtl" ? ["l", "r"] : ["r", "l"]; // out / in edge: mirrored in Arabic
        html += `<path data-j="${j}"${cut} style="--acc:${c}" d="${curve(P(l, O), P(h, I))}"/><path data-j="${j}"${cut} style="--acc:${c}" d="${curve(P(h, O), P(r, I))}"/>`;
      });
      svg.setAttribute("viewBox", `0 0 ${fm.offsetWidth} ${fm.offsetHeight}`);
      svg.innerHTML = html;
    }
    function hi(js) {
      const f = FLOWS[at];
      fm.classList.toggle("hov", js.length > 0);
      fm.querySelectorAll(".on").forEach((x) => x.classList.remove("on"));
      js.forEach((j) => {
        const [a, b] = f.links[j];
        fm.querySelectorAll(`[data-j="${j}"], [data-h="${j}"], [data-l="${a}"], [data-r="${b}"]`).forEach((x) => x.classList.add("on"));
      });
    }
    fm.addEventListener("mouseover", (e) => {
      const f = FLOWS[at], el = e.target.closest(".fc, .hc");
      if (!el) return hi([]);
      const js = [];
      f.links.forEach(([a, b], j) => {
        if (el.dataset.l === a || el.dataset.r === b || el.dataset.h === String(j)) js.push(j);
      });
      hi(js);
    });
    fm.addEventListener("mouseleave", () => hi([]));
    fm.addEventListener("click", (e) => {
      const h = e.target.closest(".hc");
      if (!h || editing) return;
      e.stopPropagation();
      const key = at + ":" + h.dataset.h, next = { "": "discuss", discuss: "cut", cut: "" }[marks[key] || ""];
      if (next) marks[key] = next; else delete marks[key];
      try { localStorage.setItem(MKEY, JSON.stringify(marks)); } catch (_) {}
      h.classList.remove("discuss", "cut"); if (next) h.classList.add(next);
      countMarks(); draw(); hi([]);
    });
    countMarks();
    window.addEventListener("resize", () => requestAnimationFrame(draw));
    onEnter(slideOf(fm), () => setTimeout(draw, 60));
    show(0);
  }

  /* ================= navigation ================= */
  function fit() {
    const s = Math.min(window.innerWidth / W, window.innerHeight / H);
    stage.style.transform = `translate(-50%, -50%) scale(${s})`;
  }
  window.addEventListener("resize", fit);
  fit();

  const enterHooks = {};
  function onEnter(slideEl, fn) {
    const i = slides.indexOf(slideEl);
    if (i < 0) return;
    (enterHooks[i] = enterHooks[i] || []).push(fn);
  }
  const slideOf = (el) => el && el.closest(".slide");

  function go(n, fromHash) {
    n = Math.max(0, Math.min(slides.length - 1, n));
    if (editing) stopTextEdit();
    slides.forEach((s, i) => {
      s.classList.toggle("active", i === n);
      s.classList.toggle("prev", i < n);
    });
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
  function fromHash() { const n = parseInt(location.hash.slice(1), 10); return isNaN(n) ? 0 : n - 1; }
  window.addEventListener("hashchange", () => go(fromHash(), true));

  document.addEventListener("keydown", (e) => {
    if (e.target.closest("input, textarea") || e.target.isContentEditable) {
      if (e.key === "Escape" || (e.key === "Enter" && !e.shiftKey)) { e.preventDefault(); stopTextEdit(); }
      return;
    }
    const k = e.key;
    if (k === "Escape") { overview.classList.remove("open"); help.classList.remove("open"); if (editing) setEditing(false); return; }
    if (overview.classList.contains("open")) return;
    if (["ArrowRight", "PageDown", " ", "Enter"].includes(k)) { e.preventDefault(); next(); }
    else if (["ArrowLeft", "PageUp", "Backspace"].includes(k)) { e.preventDefault(); prev(); }
    else if (k === "Home") go(0);
    else if (k === "End") go(slides.length - 1);
    else if (k === "o" || k === "O") openOverview();
    else if (k === "f" || k === "F") toggleFs();
    else if (k === "e" || k === "E") setEditing(!editing);
    else if (k === "l" || k === "L") toggleLang();
    else if (k === "t" || k === "T") toggleTheme();
    else if (k === "?" || k === "h" || k === "H") help.classList.toggle("open");
  });

  let tx = null;
  document.addEventListener("touchstart", (e) => { tx = e.touches[0].clientX; }, { passive: true });
  document.addEventListener("touchend", (e) => {
    if (tx === null || editing) return;
    const dx = e.changedTouches[0].clientX - tx;
    if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
    tx = null;
  });

  document.getElementById("b-next").onclick = next;
  document.getElementById("b-prev").onclick = prev;
  document.getElementById("b-ov").onclick = openOverview;
  document.getElementById("b-fs").onclick = toggleFs;
  document.getElementById("b-edit").onclick = () => setEditing(!editing);
  document.getElementById("b-lang").onclick = toggleLang;
  document.getElementById("b-theme").onclick = toggleTheme;
  function toggleLang() { if (window.setPref) window.setPref("lang", window.LANG === "ar" ? "en" : "ar"); }
  function toggleTheme() {
    if (!window.setPref) return;
    window.setPref("theme", window.THEME === "light" ? "dark" : "light");
    themeLabel();
    window.dispatchEvent(new Event("resize"));
  }
  function themeLabel() { document.getElementById("b-theme").textContent = window.THEME === "light" ? "☾" : "☀"; }
  themeLabel();
  document.getElementById("b-lang").textContent = window.LANG === "ar" ? "English" : "عربي";

  function toggleFs() {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
    else document.exitFullscreen?.();
  }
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

  /* ================= render everything ================= */
  expandIcons(document);
  document.querySelectorAll(".orbit[data-cfg]").forEach(renderOrbit);
  document.querySelectorAll(".hb[data-items]").forEach(renderHb);
  document.querySelectorAll(".cols[data-items]").forEach(renderCols);
  document.querySelectorAll(".ring2[data-pct]").forEach(renderRing);
  document.querySelectorAll(".gauge3[data-val]").forEach(renderGauge);
  document.querySelectorAll(".donut[data-values]").forEach(renderDonut);
  const dc = document.getElementById("dayclock"); if (dc) renderDayClock(dc);
  const cd = document.getElementById("cadence"); if (cd) renderCadence(cd);

  slides.forEach((sl) => sl.querySelectorAll(".a").forEach((el, i) => el.style.setProperty("--i", i)));

  /* ---------- price waterfall ---------- */
  (function () {
    const wf = document.getElementById("wf");
    if (!wf) return;
    const cols = Array.from(wf.querySelectorAll(".wc"));
    const labels = Array.from(document.querySelectorAll("#wfl > div"));
    let at = 0;
    function set(n) {
      at = n;
      cols.forEach((c, i) => { c.classList.toggle("on", i <= n); c.classList.toggle("cur", i === n); });
      labels.forEach((l, i) => l.classList.toggle("on", i <= n));
    }
    document.getElementById("pb-next").addEventListener("click", (e) => { e.stopPropagation(); set(at >= cols.length - 1 ? 0 : at + 1); });
    document.getElementById("pb-reset").addEventListener("click", (e) => { e.stopPropagation(); set(0); });
    cols.forEach((c, i) => c.addEventListener("click", (e) => { e.stopPropagation(); set(i); }));
    onEnter(slideOf(wf), () => set(0));
    set(0);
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
    rows.forEach(([label, s, e, c, type], ri) => {
      html += `<div class="gl${type === "s" ? " stg-l" : ""}">${label}</div>`;
      for (let w = 1; w <= 12; w++) {
        let bar = "";
        if (w === s) {
          const span = e - s + 1;
          bar = `<div class="gbar${type === "t" ? " thin" : ""}" style="--acc:${c};left:3px;width:calc(${span * 100}% + ${span - 1}px - 6px);transition-delay:${0.15 + ri * 0.03}s;${type === "s" ? "opacity:.55;" : ""}"></div>`;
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
    steps.forEach((s, i) => s.addEventListener("click", (e) => { if (editing) return; e.stopPropagation(); clearInterval(timer); set(i); }));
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
    const items = Array.from(root.querySelectorAll(".ick"));
    const KEY = "coralya-deck-checklist";
    let saved = [];
    try { saved = JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (_) {}
    const count = document.getElementById("ck-count");
    function update() {
      const on = items.filter((x) => x.classList.contains("on")).length;
      count.textContent = `${on} / ${items.length}`;
      try { localStorage.setItem(KEY, JSON.stringify(items.map((x) => x.classList.contains("on")))); } catch (_) {}
    }
    items.forEach((it, i) => {
      if (saved[i]) it.classList.add("on");
      it.addEventListener("click", (e) => { if (editing) return; e.stopPropagation(); it.classList.toggle("on"); update(); });
    });
    update();
  })();

  renderFlowMap();

  /* ================= edit mode ================= */
  // Text: click any label to retype it. Layout: drag absolutely-placed pieces. Alt+click hides an item.
  // Everything is stored in this browser (localStorage) per slide and element index.
  const EKEY = "coralya-deck-edits-v3" + (window.LANG === "ar" ? "-ar" : "");
  let edits = {};
  try { edits = JSON.parse(localStorage.getItem(EKEY) || "{}"); } catch (_) {}
  let editing = false, editingEl = null;
  const DRAG = ".pin, .vchip, .ctr, .dpin, .mile, .cnode, .stagebox > .tagx, .orbit > .tagx";
  const TEXT = "h1, h2, h3, b, span, small, p, .kicker, .tagx, .chk, .dec, .wk, .wv, .rl, .rb, .tm, .ph, .cap, .sheet, .rn, .bar, .pyr > div, .sev b, .ick b, .qt b";
  const EXCLUDE = "#fm, #fm-tabs, #gantt, #cadence, .hb, .cols, .ring2 .val, .gauge3 > b, .donut, button, .rdot";

  // stable ids: index of each element inside its slide (assigned after rendering)
  slides.forEach((sl) => sl.querySelectorAll("*").forEach((el, k) => { el.dataset.eid = k; }));
  slides.forEach((sl, si) => {
    const e = edits[si]; if (!e) return;
    Object.entries(e).forEach(([eid, v]) => {
      const el = sl.querySelector(`[data-eid="${eid}"]`); if (!el) return;
      if (v.html != null) { el.innerHTML = v.html; }
      if (v.left != null) el.style.left = v.left + "px";
      if (v.top != null) { el.style.top = v.top + "px"; el.style.right = "auto"; el.style.bottom = "auto"; }
      if (v.hid) el.dataset.hid = "1";
    });
  });
  slides.forEach((sl) => sl.querySelectorAll(DRAG).forEach((el) => { if (!el.closest(EXCLUDE)) el.dataset.drag = "1"; }));

  function save(el, patch) {
    const si = slides.indexOf(slideOf(el)), eid = el.dataset.eid;
    if (si < 0 || eid == null) return;
    edits[si] = edits[si] || {};
    edits[si][eid] = Object.assign(edits[si][eid] || {}, patch);
    try { localStorage.setItem(EKEY, JSON.stringify(edits)); } catch (_) {}
  }
  function setEditing(on) {
    editing = on;
    document.body.classList.toggle("editing", on);
    if (!on) stopTextEdit();
  }
  function stopTextEdit() {
    if (!editingEl) return;
    const el = editingEl; editingEl = null;
    el.removeAttribute("contenteditable");
    save(el, { html: el.innerHTML });
    requestAnimationFrame(() => window.dispatchEvent(new Event("resize")));
  }
  function textTarget(t) {
    const el = t.closest(TEXT);
    if (!el || el.closest(EXCLUDE) || !slideOf(el)) return null;
    return el;
  }

  // hover hint
  document.addEventListener("mouseover", (e) => {
    document.querySelectorAll(".ed-hover").forEach((x) => x.classList.remove("ed-hover"));
    if (!editing || editingEl) return;
    const el = textTarget(e.target); if (el) el.classList.add("ed-hover");
  });

  let drag = null;
  document.addEventListener("pointerdown", (e) => {
    if (!editing || e.button !== 0 || e.target.closest("#editbar, #hud")) return;
    if (editingEl && editingEl.contains(e.target)) return;
    const d = e.target.closest("[data-drag]");
    if (d && slideOf(d) === slides[cur]) {
      drag = { el: d, x: e.clientX, y: e.clientY, l: d.offsetLeft, t: d.offsetTop, moved: false };
      e.preventDefault();
    }
  });
  document.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const s = scale(), dx = (e.clientX - drag.x) / s, dy = (e.clientY - drag.y) / s;
    if (!drag.moved && Math.hypot(dx, dy) < 4) return;
    drag.moved = true;
    drag.el.style.right = "auto"; drag.el.style.bottom = "auto";
    drag.el.style.left = Math.round(drag.l + dx) + "px";
    drag.el.style.top = Math.round(drag.t + dy) + "px";
  });
  document.addEventListener("pointerup", (e) => {
    if (!drag) return;
    const d = drag; drag = null;
    if (d.moved) { save(d.el, { left: parseInt(d.el.style.left, 10), top: parseInt(d.el.style.top, 10) }); d.el.dataset.justDragged = "1"; setTimeout(() => delete d.el.dataset.justDragged, 0); }
  });

  document.addEventListener("click", (e) => {
    if (!editing || e.target.closest("#editbar, #hud")) return;
    if (editingEl && editingEl.contains(e.target)) return;
    const dragged = e.target.closest("[data-just-dragged]");
    if (dragged) { e.preventDefault(); e.stopPropagation(); return; }
    if (e.altKey) {
      const el = e.target.closest("[data-drag], .tile, .badge, .vchip, .tagx, .pin, .panel, .kn, .qt, .ick, .slab, .gk") ;
      if (el && slideOf(el)) {
        e.preventDefault(); e.stopPropagation();
        if (el.dataset.hid) { delete el.dataset.hid; save(el, { hid: false }); } else { el.dataset.hid = "1"; save(el, { hid: true }); }
      }
      return;
    }
    const el = textTarget(e.target);
    if (!el) return;
    e.preventDefault(); e.stopPropagation();
    stopTextEdit();
    editingEl = el;
    el.classList.remove("ed-hover");
    el.setAttribute("contenteditable", "true");
    el.focus();
    const r = document.createRange(); r.selectNodeContents(el);
    const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
  }, true);
  document.addEventListener("focusout", (e) => { if (editingEl && e.target === editingEl) stopTextEdit(); });

  document.getElementById("e-done").onclick = () => setEditing(false);
  document.getElementById("e-reset-slide").onclick = () => {
    if (!confirm("Reset every change on this slide?")) return;
    delete edits[cur];
    try { localStorage.setItem(EKEY, JSON.stringify(edits)); } catch (_) {}
    location.reload();
  };
  document.getElementById("e-reset-all").onclick = () => {
    if (!confirm("Reset every edit on every slide?")) return;
    try { localStorage.removeItem(EKEY); } catch (_) {}
    location.reload();
  };

  /* ---------- start ---------- */
  go(fromHash(), true);
  history.replaceState(null, "", "#" + (cur + 1));
})();
