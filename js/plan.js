/* Builds the journey plan from window.CORALYA (js/journeys.js):
   cast, guest-stay blueprint, one slide per role, screen inventory, phases and the agreement list.
   Runs before app.js so the deck engine sees the generated slides. */
(function () {
  "use strict";
  const D = window.CORALYA;
  if (!D) return;
  const $ = (id) => document.getElementById(id);
  const editing = () => document.body.classList.contains("editing");
  const PCOL = { 1: "var(--o)", 2: "var(--crm)", 3: "var(--ai)", 4: "var(--dim)" };
  const gcol = (r) => `var(--${D.GROUPS[r.group][1]})`;
  const pad = (n) => String(n).padStart(2, "0");
  const phase = (p) => D.PHASES.find((x) => x.p === p);
  const T = window.T || ((x) => x);
  const AR = window.LANG === "ar";
  const L = (en, ar) => (AR ? ar : en);
  const ARW = AR ? "←" : "→";
  const pb = (p) => `<em class="pb" style="--pc:${PCOL[p]}">P${p}</em>`;

  // screen id → { s: screen, r: owning role }
  const SCR = {};
  D.ROLES.forEach((r) => r.screens.forEach((s) => { SCR[s.id] = { s, r }; }));
  const ALL = Object.values(SCR);
  const nSteps = D.ROLES.reduce((a, r) => a + r.steps.length, 0);

  // jump to a role slide (slide numbers are known only after the role slides exist)
  const roleNo = {};
  function goRole(id) { if (!editing() && roleNo[id]) location.hash = "#" + roleNo[id]; }

  /* ---------- device mock-ups ---------- */
  function mock(s) {
    const rows = s.e.map((x) => `<span>${x}</span>`).join("");
    switch (s.d) {
      case "phone": return `<div class="mk mk-phone"><div class="mk-notch"></div>${rows}<div class="mk-btn"></div></div>`;
      case "tablet": return `<div class="mk mk-tab"><div class="mk-grid">${rows}</div></div>`;
      case "kds": return `<div class="mk mk-kds">${s.e.map((x, i) => `<div class="tk${i === 0 ? " hot" : ""}"><span>${x}</span><u></u><u></u><u></u></div>`).join("")}</div>`;
      case "wa": return `<div class="mk mk-wa"><div class="mk-wh">Coralya</div>${s.e.map((x, i) => `<span class="${i % 2 ? "me" : ""}">${x}</span>`).join("")}</div>`;
      case "web": return `<div class="mk mk-web"><div class="mk-top"><u></u><u></u><u></u></div><div class="mk-hero"></div>${rows}</div>`;
      default: return `<div class="mk mk-desk${s.d === "portal" ? " portal" : ""}"><div class="mk-top"><u></u><u></u><u></u></div><div class="mk-body"><div class="mk-side"></div><div class="mk-main">${rows}</div></div></div>`;
    }
  }

  /* ---------- role slides ---------- */
  const slot = $("role-slot");
  if (slot) {
    const frag = document.createDocumentFragment();
    D.ROLES.forEach((r, k) => {
      const ph = phase(r.p);
      const sys = [...new Set(r.steps.map((s) => s[2]))];
      const shared = [...new Set(r.steps.map((s) => s[3]))].filter((id) => SCR[id] && SCR[id].r !== r);
      const steps = r.steps.map(([t, ic, sy, sid], i) => {
        const S = D.SYSTEMS[sy], sc = SCR[sid];
        return (i ? `<div class="jarr"></div>` : "") +
          `<div class="jstp" data-s="${sid}"><em>${i + 1}</em><div class="ji"><i data-i="${ic}"></i></div><b>${t}</b>` +
          `<span class="sy" style="--sc:var(--${S[1]})">${S[0]}</span><small>${ARW} ${T(sc ? sc.s.n : sid)}</small></div>`;
      }).join("");
      const own = r.screens.map((s) => {
        const dv = D.DEVICES[s.d];
        return `<div class="scr" data-s="${s.id}">${mock(s)}<div class="scr-t"><b>${s.n}</b>${pb(s.p)}</div><small><i data-i="${dv[1]}"></i>${dv[0]}</small></div>`;
      }).join("");
      const sh = shared.map((id) => {
        const { s, r: o } = SCR[id], dv = D.DEVICES[s.d];
        return `<div class="scr shared" data-s="${id}" data-goto="${o.id}">${mock(s)}<div class="scr-t"><b>${s.n}</b>${pb(s.p)}</div><small><i data-i="link"></i>${L("Shared", "مشتركة")} · ${T(o.name)}</small></div>`;
      }).join("");

      const sec = document.createElement("section");
      sec.className = "slide role-slide";
      sec.dataset.title = r.name;
      sec.dataset.section = "Journeys";
      sec.dataset.role = r.id;
      sec.style.setProperty("--acc", gcol(r));
      sec.innerHTML = `
  <div class="topline"><span>${L("Journey", "الرحلة")} ${pad(k + 1)} / ${pad(D.ROLES.length)} · ${T(D.GROUPS[r.group][0])}</span><span>${L("Live from Phase", "تعمل من المرحلة")} ${r.p} · ${T(ph.weeks)}</span></div>
  <div class="rhead a">
    <div class="rbig"><i data-i="${r.icon}"></i></div>
    <div class="rtitle"><div class="kicker">${D.GROUPS[r.group][0]}</div><h2>${r.name} <span class="o">${r.tag}</span></h2></div>
    <div class="rpills"><span class="pl"><i data-i="${D.DEVICES[r.screens[0].d][1]}"></i>${r.dev}</span>${sys.map((s) => `<span class="pl sysp" style="--sc:var(--${D.SYSTEMS[s][1]})">${D.SYSTEMS[s][0]}</span>`).join("")}<span class="pl o" style="--pc:${PCOL[r.p]}">${L("Phase", "المرحلة")} ${r.p}</span></div>
  </div>
  <div class="jcap a"><span>${L(`Journey · ${r.steps.length} steps`, `الرحلة · ${r.steps.length} خطوات`)}</span><i></i><span>${L("hover a step to see its screen", "مرّر على خطوة لترى شاشتها")}</span></div>
  <div class="jr a">${steps}</div>
  <div class="jcap a"><span>${L("Screens needed", "الشاشات المطلوبة")} · ${r.screens.length}${shared.length ? ` + ${shared.length} ${L("shared", "مشتركة")}` : ""}</span><i></i></div>
  <div class="scr-row a" style="--cols:${Math.max(4, r.screens.length + shared.length)}">${own}${sh}</div>`;
      window.translateTree && window.translateTree(sec);
      frag.appendChild(sec);
    });
    slot.replaceWith(frag);
  }
  // slide numbers of the role slides
  Array.from(document.querySelectorAll(".slide")).forEach((sl, i) => { if (sl.dataset.role) roleNo[sl.dataset.role] = i + 1; });

  // hover a step ↔ its screen
  document.querySelectorAll(".role-slide").forEach((sl) => {
    sl.addEventListener("mouseover", (e) => {
      const t = e.target.closest("[data-s]");
      sl.querySelectorAll(".on").forEach((x) => x.classList.remove("on"));
      sl.classList.toggle("hov", !!t);
      if (t) sl.querySelectorAll(`[data-s="${t.dataset.s}"]`).forEach((x) => x.classList.add("on"));
    });
    sl.addEventListener("mouseleave", () => { sl.classList.remove("hov"); sl.querySelectorAll(".on").forEach((x) => x.classList.remove("on")); });
    sl.querySelectorAll("[data-goto]").forEach((x) => x.addEventListener("click", () => goRole(x.dataset.goto)));
  });

  /* ---------- counts ---------- */
  const COUNTS = { roles: D.ROLES.length, screens: ALL.length, steps: nSteps, phases: D.PHASES.length - 1,
    p1: ALL.filter((x) => x.s.p === 1).length, p2: ALL.filter((x) => x.s.p === 2).length, p3: ALL.filter((x) => x.s.p === 3).length };
  document.querySelectorAll("[data-count]").forEach((el) => { el.textContent = COUNTS[el.dataset.count]; });

  /* ---------- cast ---------- */
  const cast = $("cast");
  if (cast) {
    cast.innerHTML = D.GROUPS.map(([g, c], gi) => {
      const rs = D.ROLES.filter((r) => r.group === gi);
      return `<div class="cg" style="--acc:var(--${c})"><div class="cgh"><b>${g}</b><em>${rs.length}</em></div>` +
        rs.map((r) => `<div class="cr" data-role="${r.id}"><div class="cri"><i data-i="${r.icon}"></i></div><div><b>${r.name}</b><small>${r.dev}</small></div>${pb(r.p)}</div>`).join("") + `</div>`;
    }).join("");
    cast.querySelectorAll(".cr").forEach((x) => x.addEventListener("click", () => goRole(x.dataset.role)));
  }

  /* ---------- guest-stay blueprint ---------- */
  const bp = $("blueprint");
  if (bp) {
    const rows = D.ROLES.filter((r) => Object.keys(r.bp).length);
    let h = `<div class="bh0"></div>` + D.STAGES.map(([s, ic], i) => `<div class="bh" data-c="${i}"><i data-i="${ic}"></i><b>${s}</b></div>`).join("");
    rows.forEach((r) => {
      h += `<div class="brl" data-role="${r.id}" style="--acc:${gcol(r)}"><i data-i="${r.icon}"></i><b>${r.name}</b></div>`;
      D.STAGES.forEach((_, i) => {
        h += `<div class="bc" data-c="${i}">${r.bp[i] ? `<span style="--acc:${gcol(r)}">${r.bp[i]}</span>` : ""}</div>`;
      });
    });
    bp.innerHTML = h;
    bp.style.setProperty("--rows", rows.length);
    bp.querySelectorAll(".brl").forEach((x) => x.addEventListener("click", () => goRole(x.dataset.role)));
    bp.addEventListener("mouseover", (e) => {
      const c = e.target.closest("[data-c]");
      bp.querySelectorAll(".col-on").forEach((x) => x.classList.remove("col-on"));
      if (c) bp.querySelectorAll(`[data-c="${c.dataset.c}"]`).forEach((x) => x.classList.add("col-on"));
    });
    bp.addEventListener("mouseleave", () => bp.querySelectorAll(".col-on").forEach((x) => x.classList.remove("col-on")));
  }

  /* ---------- screen inventory ---------- */
  const inv = $("inventory");
  if (inv) {
    const order = ["phone", "tablet", "desk", "kds", "web", "wa", "portal"];
    inv.innerHTML = order.map((d) => {
      const list = ALL.filter((x) => x.s.d === d).sort((a, b) => a.s.p - b.s.p);
      const dv = D.DEVICES[d];
      return `<div class="iv"><div class="ivh"><i data-i="${dv[1]}"></i><b>${dv[0]}</b><em>${list.length}</em></div><div class="ivc">` +
        list.map(({ s, r }) => `<div class="ich" data-p="${s.p}" data-role="${r.id}" style="--pc:${PCOL[s.p]}"><b>${s.n}</b><small>${r.name}</small></div>`).join("") + `</div></div>`;
    }).join("");
    // stacked bar by phase
    const bar = $("inv-bar");
    if (bar) bar.innerHTML = [1, 2, 3].map((p) => `<div style="flex:${COUNTS["p" + p]};--pc:${PCOL[p]}"><b>${COUNTS["p" + p]}</b><span>${L("Phase", "المرحلة")} ${p} · ${T(phase(p).name)}</span></div>`).join("");
    inv.querySelectorAll(".ich").forEach((x) => x.addEventListener("click", () => goRole(x.dataset.role)));
    const flt = $("inv-filter");
    if (flt) {
      flt.innerHTML = [["all", L("All", "الكل")], ["1", L("Phase 1", "المرحلة 1")], ["2", L("Phase 2", "المرحلة 2")], ["3", L("Phase 3", "المرحلة 3")]].map(([v, t]) => `<button data-v="${v}"${v === "all" ? ' class="on"' : ""}>${t}</button>`).join("");
      flt.addEventListener("click", (e) => {
        const b = e.target.closest("button"); if (!b || editing()) return;
        e.stopPropagation();
        flt.querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
        inv.querySelectorAll(".ich").forEach((x) => x.classList.toggle("off", b.dataset.v !== "all" && x.dataset.p !== b.dataset.v));
      });
    }
  }

  /* ---------- phases: where it's going ---------- */
  const phs = $("phases");
  if (phs) {
    let cum = 0;
    phs.innerHTML = D.PHASES.map((ph) => {
      const rs = D.ROLES.filter((r) => r.p === ph.p);
      const n = ph.p < 4 ? COUNTS["p" + ph.p] : 0;
      cum += n;
      const later = ph.p === 4;
      return `<div class="phc${later ? " later" : ""}" style="--pc:${PCOL[ph.p]}">
        <div class="phh"><em>${later ? L("Next", "التالي") : L("Phase ", "المرحلة ") + ph.p}</em><b>${ph.name}</b><small>${ph.weeks}</small></div>
        <div class="phn">${later ? `<b>+</b><span>${L("after handover", "بعد التسليم")}</span>` : `<b>+${n}</b><span>${L(`screens · ${cum} of ${ALL.length} live`, `شاشة · ${cum} من ${ALL.length} تعمل`)}</span>`}</div>
        <div class="phbar"><i style="width:${later ? 100 : (cum / ALL.length) * 100}%"></i></div>
        <div class="phr">${rs.map((r) => `<span class="pl" data-role="${r.id}"><i data-i="${r.icon}"></i>${r.name}</span>`).join("") || `<span class="pl dimp">${L("New modules", "وحدات جديدة")}</span>`}</div>
        <div class="phg">${ph.goals.map((g) => `<div><i data-i="${later ? "plus" : "check"}"></i><span>${g}</span></div>`).join("")}</div>
        <div class="phgate"><i data-i="flag"></i><span>${ph.gate}</span></div>
      </div>`;
    }).join("");
    phs.querySelectorAll("[data-role]").forEach((x) => x.addEventListener("click", () => goRole(x.dataset.role)));
  }

  /* ---------- what we agree today ---------- */
  const ag = $("agree");
  if (ag) {
    const KEY = "coralya-agree";
    let saved = [];
    try { saved = JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (_) {}
    ag.innerHTML = D.AGREE.map(([ic, t], i) => `<div class="agr${saved[i] ? " on" : ""}"><div class="agi"><i data-i="${ic}"></i></div><b>${t}</b><div class="agk"></div></div>`).join("");
    const items = Array.from(ag.querySelectorAll(".agr"));
    const cnt = $("agree-count"), box = $("agree-box");
    function update() {
      const on = items.filter((x) => x.classList.contains("on")).length;
      if (cnt) cnt.textContent = on;
      if (box) box.classList.toggle("done", on === items.length);
      try { localStorage.setItem(KEY, JSON.stringify(items.map((x) => x.classList.contains("on")))); } catch (_) {}
    }
    items.forEach((it) => it.addEventListener("click", (e) => { if (editing()) return; e.stopPropagation(); it.classList.toggle("on"); update(); }));
    update();
    const first = $("first");
    if (first) first.innerHTML = D.FIRST.map(([w, t, ic]) => `<div class="fs"><div class="fsd"><i data-i="${ic}"></i></div><div><em>${w}</em><b>${t}</b></div></div>`).join("");
  }

  /* ---------- Arabic: translate every remaining exact-match string ---------- */
  if (window.translateTree) window.translateTree(document.body);
})();
