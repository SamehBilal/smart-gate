/* SmartGate landing page: small live visuals, the role explorer (from ../js/journeys.js),
   scroll reveal, and the language / theme switches (from ../js/i18n.js). */
(function () {
  "use strict";

  /* ---- settings: change these before publishing ---- */
  const DEMO_LINK = "mailto:sales@example.com?subject=SmartGate%20demo";

  const $ = (id) => document.getElementById(id);
  const T = window.T || ((s) => s);
  const AR = window.LANG === "ar";
  const icon = (n) => `<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`;
  const COL = { pms: "var(--acc)", crm: "var(--blue)", erp: "var(--green)", ai: "var(--violet)", bad: "var(--red)" };

  /* ---------- hero: occupancy strip ---------- */
  const occ = $("occ");
  if (occ) {
    const pat = "mmmmooooooooooooobbbbooooooooorrooooooobbbbbboooooooommmm";
    occ.innerHTML = Array.from(pat).map((c, i) => `<i class="${c === "m" ? "" : c}" style="animation-delay:${0.3 + i * 0.012}s"></i>`).join("");
  }

  /* ---------- front desk rack ---------- */
  const rack = $("rack");
  if (rack) {
    const s = "oooboogoorobgoooogbooooggoobooroo";
    rack.innerHTML = Array.from(s.slice(0, 32)).map((c, i) => `<i class="${c}">${String(101 + (i % 8) + Math.floor(i / 8) * 100)}</i>`).join("");
  }

  /* ---------- AI rate bars ---------- */
  const rates = $("rates");
  if (rates) {
    const days = AR ? ["إث", "ث", "أر", "خ", "ج", "س", "أح"] : ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    const cur = [62, 60, 64, 70, 82, 86, 66], ai = [58, 63, 68, 80, 96, 100, 61];
    rates.innerHTML = days.map((d, i) => `<div class="d"><div class="bars"><i style="height:${cur[i]}%;animation-delay:${i * 0.06}s"></i><i style="height:${ai[i]}%;animation-delay:${0.1 + i * 0.06}s"></i></div><small>${d}</small></div>`).join("");
  }

  /* ---------- guest journey ---------- */
  const gj = $("gj");
  if (gj) {
    const st = [["search", "Book"], ["chat", "Pre-arrival"], ["id", "Check-in"], ["qr", "Dine & request"], ["receipt", "Check-out"], ["star", "Review"]];
    gj.innerHTML = st.map(([ic, t]) => `<div class="js"><div class="jc">${icon(ic)}</div><small>${t}</small></div>`).join("");
  }

  /* ---------- role explorer ---------- */
  const D = window.CORALYA;
  const tabs = $("rtabs"), panel = $("rpanel");
  if (D && tabs && panel) {
    const gc = (r) => COL[D.GROUPS[r.group][1]];
    const SCR = {};
    D.ROLES.forEach((r) => r.screens.forEach((s) => { SCR[s.id] = s; }));
    tabs.innerHTML = D.ROLES.map((r, i) => `<button data-i="${i}" style="--c:${gc(r)}">${icon(r.icon)}<span>${T(r.name)}</span></button>`).join("");
    function show(i) {
      const r = D.ROLES[i];
      tabs.querySelectorAll("button").forEach((b, j) => b.classList.toggle("on", j === i));
      panel.style.setProperty("--c", gc(r));
      const sys = [...new Set(r.steps.map((s) => s[2]))];
      const sysBadge = (k) => `<span class="sy" style="--s:${COL[D.SYSTEMS[k][1]]}">${T(D.SYSTEMS[k][0])}</span>`;
      const used = [...new Set(r.steps.map((s) => s[3]))].map((id) => SCR[id]).filter(Boolean);
      panel.innerHTML =
        `<div class="rp-h"><div class="rp-i">${icon(r.icon)}</div><div><h3>${T(r.name)} <span>${T(r.tag)}</span></h3>` +
        `<small>${icon(D.DEVICES[r.screens[0].d][1])}${T(r.dev)}</small></div><div class="rp-sys">${sys.map(sysBadge).join("")}</div></div>` +
        `<div class="steps">${r.steps.map(([t, ic, sy], k) => `<div class="step" style="animation-delay:${k * 0.05}s"><div class="si">${icon(ic)}</div><b>${T(t)}</b>${sysBadge(sy)}</div>`).join("")}</div>` +
        `<div class="rp-scr"><em>${AR ? "الشاشات" : "Screens"}</em>${used.map((s) => `<span class="scr">${icon(D.DEVICES[s.d][1])}${T(s.n)}<small>${T(D.DEVICES[s.d][0])}</small></span>`).join("")}</div>`;
    }
    tabs.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) show(+b.dataset.i); });
    show(3); // receptionist first: the most recognisable day
  }

  /* ---------- icons ---------- */
  document.querySelectorAll("i[data-i]").forEach((el) => { el.outerHTML = icon(el.dataset.i); });

  /* ---------- language, theme, demo link ---------- */
  const lb = $("lang"), lt = $("lang-t"), tb = $("theme");
  if (lt) lt.textContent = AR ? "English" : "عربي";
  if (lb) lb.addEventListener("click", () => window.setPref && window.setPref("lang", AR ? "en" : "ar"));
  function themeIcon() { if (tb) tb.innerHTML = icon(window.THEME === "light" ? "moon" : "sun"); }
  if (tb) tb.addEventListener("click", () => { if (window.setPref) { window.setPref("theme", window.THEME === "light" ? "dark" : "light"); themeIcon(); } });
  themeIcon();
  const demo = $("demo-btn");
  if (demo) demo.href = DEMO_LINK;
  const yr = $("yr");
  if (yr) yr.textContent = new Date().getFullYear();

  /* ---------- Arabic: translate the static copy ---------- */
  if (window.translateTree) window.translateTree(document.body);

  /* ---------- reveal on scroll ---------- */
  const els = document.querySelectorAll(".rv, .cell");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12 });
    els.forEach((el) => io.observe(el));
  } else els.forEach((el) => el.classList.add("in"));
})();
