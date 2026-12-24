(function () {
  const S = window.SCHOOL;
  const UI = {
    nav: { home: ["Home", "ہوم"], about: ["About", "تعارف"], campuses: ["Campuses", "کیمپس"], classes: ["Classes", "کلاسیں"], admissions: ["Admissions", "داخلہ"], news: ["News", "خبریں"], portal: ["Parents", "والدین"], gallery: ["Gallery", "گیلری"], contact: ["Contact", "رابطہ"] },
    apply: ["Apply for Admission", "داخلے کے لیے درخواست"], whatsapp: ["WhatsApp Us", "واٹس ایپ کریں"],
    aboutK: ["Who we are", "ہم کون ہیں"],
    campK: ["Our campuses", "ہمارے کیمپس"], campT: ["Three campuses, one family", "تین کیمپس، ایک خاندان"],
    classK: ["Academics", "تعلیم"], classT: ["Classes & Subjects", "جماعتیں اور مضامین"],
    admK: ["Admissions", "داخلہ"], admT: ["Join the ATSS family", "ATSS خاندان کا حصہ بنیں"],
    formT: ["Admission enquiry", "داخلے کی معلومات"], fChild: ["Child's name", "بچے کا نام"], fParent: ["Parent / Guardian name", "والد / سرپرست کا نام"],
    fClass: ["Class", "جماعت"], fCampus: ["Campus", "کیمپس"], fPhone: ["Phone / WhatsApp", "فون / واٹس ایپ"],
    send: ["Send on WhatsApp", "واٹس ایپ پر بھیجیں"], formNote: ["Your details open in WhatsApp; nothing is stored on this website.", "آپ کی تفصیل واٹس ایپ میں کھلے گی، ویب سائٹ پر کچھ محفوظ نہیں ہوتا۔"],
    newsK: ["Latest", "تازہ ترین"], newsT: ["News & Announcements", "خبریں اور اعلانات"], dlT: ["Downloads", "ڈاؤن لوڈ"],
    dlGet: ["Download", "ڈاؤن لوڈ"], soon: ["Coming soon", "جلد دستیاب"],
    porK: ["Parent portal", "والدین کا پورٹل"], porT: ["Results and homework online", "رزلٹ اور ہوم ورک آن لائن"], open: ["Open", "کھولیں"],
    galK: ["School life", "اسکول کی زندگی"], galT: ["Gallery", "گیلری"],
    conK: ["Get in touch", "رابطہ کریں"], conT: ["We'd love to hear from you", "ہم سے رابطہ کریں"],
    cWa: ["WhatsApp", "واٹس ایپ"], cCall: ["Call", "کال"], cAddr: ["Address", "پتہ"], cMail: ["Email", "ای میل"],
    campusWord: ["Campus No.", "کیمپس نمبر"], anyCampus: ["Any campus", "کوئی بھی کیمپس"],
    instT: ["Install the school app", "اسکول کی ایپ انسٹال کریں"], instS: ["Open it from your home screen anytime", "ہوم اسکرین سے جب چاہیں کھولیں"],
    install: ["Install", "انسٹال"], iosHint: ["Tap Share, then 'Add to Home Screen'", "شیئر دبائیں، پھر 'Add to Home Screen'"],
    waMsg: ["Assalam o Alaikum, I want admission information.", "السلام علیکم، مجھے داخلے کی معلومات چاہییں۔"]
  };
  const ICONS = {
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5Z"/><path d="M4 19a2 2 0 0 1 2-2h13"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
    moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z"/>',
    monitor: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
    phone: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
    shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z"/><path d="m9 12 2 2 4-4"/>',
    girl: '<circle cx="12" cy="7" r="4"/><path d="M6 21c0-4 2.7-7 6-7s6 3 6 7"/><path d="M8 7c0-3 2-5 4-5s4 2 4 5"/>',
    boy: '<circle cx="12" cy="7" r="4"/><path d="M5 21c0-4 3-7 7-7s7 3 7 7"/>',
    blocks: '<rect x="3" y="13" width="8" height="8" rx="1"/><rect x="13" y="13" width="8" height="8" rx="1"/><rect x="8" y="3" width="8" height="8" rx="1"/>',
    trophy: '<path d="M8 21h8M12 17v4M7 4h10v4a5 5 0 0 1-10 0V4Z"/><path d="M7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4"/>',
    run: '<circle cx="14" cy="4" r="2"/><path d="m6 21 3-6 3 2 1 4M9 15l2-6 4 2 3 1M11 9 7 10l-2 3"/>',
    flask: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3"/><path d="M7.5 14h9"/>',
    flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
    school: '<path d="M3 21h18M5 21V10l7-5 7 5v11"/><path d="M10 21v-5h4v5M9 11h.01M15 11h.01"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.5 3-6 6.5-6s6.5 2.5 6.5 6"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14c2 .8 3.5 3 3.5 6"/>',
    form: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9l-6-6Z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
    list: '<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    diary: '<path d="M6 3h11a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6V3Z"/><path d="M6 3v18M10 8h5M10 12h5"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    dl: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
    wa: '<path d="M4 20l1.3-3.8A8 8 0 1 1 8 19Z"/>',
    call: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
    pin: '<path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12Z"/><circle cx="12" cy="9" r="2.5"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'
  };
  const GRAD = ["#1e3a8a,#3b82f6", "#15803d,#4ade80", "#b45309,#fbbf24", "#7c3aed,#c084fc", "#be185d,#f472b6", "#0e7490,#22d3ee"];
  const svg = (k) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[k] || ICONS.book}</svg>`;
  const $ = (q) => document.querySelector(q);
  let L = localStorage.getItem("site-lang") || "en";
  const i = () => (L === "ur" ? 1 : 0);
  const t = (o) => (o && typeof o === "object" ? o[L] ?? o.en : o || "");
  const u = (k) => UI[k][i()];
  const get = (path) => path.split(".").reduce((o, k) => o && o[k], S);

  // colours from config
  const TH = window.THEMES || {};
  const tm = document.querySelector('meta[name="theme-color"]');
  function applyTheme(key) {
    const c = TH[key] || S.colors, r = document.documentElement.style;
    r.setProperty("--p", c.primary); r.setProperty("--a", c.accent);
    r.setProperty("--g", c.green); r.setProperty("--deep", c.deep);
    if (tm) tm.content = c.primary;
  }
  let themeKey = (S.showThemePicker && localStorage.getItem("site-theme")) || S.theme;
  applyTheme(themeKey);
  function themePicker() {
    const box = $("#themeBox");
    if (!box) return;
    if (!S.showThemePicker) { box.remove(); return; }
    $("#themeList").innerHTML = Object.keys(TH).map((k) => `<button data-k="${k}" class="${k === themeKey ? "on" : ""}" style="--c1:${TH[k].primary};--c2:${TH[k].accent}"><i></i>${TH[k].name[L]}</button>`).join("");
  }
  document.querySelectorAll("[data-logo]").forEach((im) => (im.src = S.logo));
  const waLink = () => `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(u("waMsg"))}`;

  function render() {
    document.documentElement.lang = L; document.documentElement.dir = L === "ur" ? "rtl" : "ltr";
    const lb = $("#langBtn"); lb.textContent = L === "ur" ? "English" : "اردو"; lb.classList.toggle("to-ur", L !== "ur");
    document.querySelectorAll("[data-t]").forEach((el) => { const o = get(el.dataset.t); el.textContent = el.dataset.lang ? o[el.dataset.lang] : t(o); });
    document.querySelectorAll("[data-ui]").forEach((el) => (el.textContent = u(el.dataset.ui)));
    document.querySelectorAll("[data-wa]").forEach((a) => { a.href = waLink(); a.target = "_blank"; a.rel = "noopener"; });

    $("#links").innerHTML = Object.keys(UI.nav).map((k) => `<a href="#${k}">${UI.nav[k][i()]}</a>`).join("");
    $("#stats").innerHTML = S.stats.map((s) => `<div class="stat"><b>${s.n}</b><span>${s[L]}</span></div>`).join("");
    $("#points").innerHTML = S.about.points.map((p) => `<div class="pt rv"><div class="ic">${svg(p.icon)}</div><p>${p[L]}</p></div>`).join("");
    $("#campusList").innerHTML = S.campuses.map((c) => `<div class="campus rv"><div class="top${c.photo ? " ph" : ""}" style="background:${c.photo ? `url('${c.photo}') center/cover` : `linear-gradient(135deg,${c.color},${c.color}aa)`}"><span class="no">${u("campusWord")} ${c.no}</span>${c.photo ? "" : svg(c.icon)}</div><div class="body"><h3>${t(c.name)}</h3><p>${t(c.text)}</p></div></div>`).join("");
    $("#classList").innerHTML = S.classes.map((c) => `<div class="cls rv"><h3>${t(c.level)}</h3><div class="gr">${t(c.grades)}</div><div class="tags">${c.subjects[L].map((s) => `<span>${s}</span>`).join("")}</div></div>`).join("");
    $("#steps").innerHTML = S.admissions.steps.map((s) => `<li>${s[L]}</li>`).join("");
    const fmt = (d) => new Date(d + "T00:00:00").toLocaleDateString(L === "ur" ? "ur-PK" : "en-GB", { day: "numeric", month: "long", year: "numeric" });
    $("#newsList").innerHTML = (S.news || []).map((n) => `<article class="news rv"><time>${fmt(n.date)}</time><h3>${n[L]}</h3><p>${t(n.text)}</p></article>`).join("");
    $("#dlList").innerHTML = (S.downloads || []).map((d) => d.file
      ? `<a class="dl" href="${d.file}" target="_blank" rel="noopener"><div class="ic">${svg(d.icon)}</div><span>${d[L]}</span><em>${svg("dl")}</em></a>`
      : `<div class="dl off"><div class="ic">${svg(d.icon)}</div><span>${d[L]}</span><small>${u("soon")}</small></div>`).join("");
    $("#portalList").innerHTML = (S.portal || []).map((p) => `<a class="por rv" href="${p.url}" target="_blank" rel="noopener"><div class="ic big">${svg(p.icon)}</div><div><h3>${p[L]}</h3><p>${t(p.text)}</p><span class="go">${u("open")} ${svg("arrow")}</span></div></a>`).join("");
    $("#galList").innerHTML = S.gallery.map((g, n) => g.src
      ? `<div class="gi rv"><img src="${g.src}" alt="${g[L]}" loading="lazy"><span>${g[L]}</span></div>`
      : `<div class="gi rv" style="background:linear-gradient(135deg,${GRAD[n % GRAD.length]})">${svg(g.icon)}<span>${g[L]}</span></div>`).join("");

    const cls = ["Playgroup", "Nursery", "Prep", "Grade 1", "Grade 2", "Grade 3", "Grade 4", "Grade 5", "Grade 6", "Grade 7", "Grade 8", "Grade 9", "Grade 10"];
    $("#clsSel").innerHTML = cls.map((c) => `<option>${c}</option>`).join("");
    $("#campSel").innerHTML = `<option value="">${u("anyCampus")}</option>` + S.campuses.map((c) => `<option>${u("campusWord")} ${c.no} ${t(c.name)}</option>`).join("");

    const items = [
      ["wa", u("cWa"), S.whatsappText, waLink()],
      ["call", u("cCall"), S.phoneText, `tel:${S.phone}`],
      ["pin", u("cAddr"), t(S.city), `https://maps.google.com/?q=${encodeURIComponent(S.mapQuery)}`]
    ];
    if (S.email) items.push(["mail", u("cMail"), S.email, `mailto:${S.email}`]);
    $("#contactList").innerHTML = items.map(([ic, b, s, h]) => `<a class="ci" href="${h}" target="_blank" rel="noopener"><div class="ic">${svg(ic)}</div><div><b>${b}</b><span dir="ltr">${s}</span></div></a>`).join("");
    $("#footCampus").innerHTML = S.campuses.map((c) => `${u("campusWord")} ${c.no} ${t(c.name)}`).join(" · ") + `<br>${t(S.city)} · WhatsApp <span dir="ltr">${S.whatsappText}</span> · ${u("cCall")} <span dir="ltr">${S.phoneText}</span>`;
    themePicker();
    observe();
  }

  const mapQ = encodeURIComponent(S.mapQuery);
  if (window.top === window) $("#map").src = `https://maps.google.com/maps?q=${mapQ}&z=13&output=embed`;
  else $("#map").outerHTML = `<a class="map map-link" href="https://maps.google.com/?q=${mapQ}" target="_blank" rel="noopener">${svg("pin")}<span>Google Maps</span></a>`;
  $("#yr").textContent = new Date().getFullYear();
  $("#langBtn").onclick = () => { L = L === "ur" ? "en" : "ur"; localStorage.setItem("site-lang", L); render(); };
  if (S.showThemePicker) {
    $("#themeBtn").onclick = () => $("#themeBox").classList.toggle("open");
    $("#themeList").onclick = (e) => { const b = e.target.closest("button"); if (!b) return; themeKey = b.dataset.k; localStorage.setItem("site-theme", themeKey); applyTheme(themeKey); themePicker(); };
  }
  $("#menuBtn").onclick = () => $("#links").classList.toggle("open");
  $("#links").addEventListener("click", (e) => { if (e.target.tagName === "A") $("#links").classList.remove("open"); });

  $("#admForm").onsubmit = (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const msg = `${u("waMsg")}\n${u("fChild")}: ${f.get("child")}\n${u("fParent")}: ${f.get("parent")}\n${u("fClass")}: ${f.get("cls")}\n${u("fCampus")}: ${f.get("campus") || u("anyCampus")}\n${u("fPhone")}: ${f.get("phone")}`;
    window.open(`https://wa.me/${S.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank");
  };

  // reveal on scroll
  let io;
  function observe() {
    if (!("IntersectionObserver" in window)) { document.querySelectorAll(".rv").forEach((x) => x.classList.add("in")); return; }
    io = io || new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: 0.12 });
    document.querySelectorAll(".rv:not(.in)").forEach((x) => io.observe(x));
  }
  // active nav link
  window.addEventListener("scroll", () => {
    let cur = "home";
    document.querySelectorAll("main section").forEach((s) => { if (scrollY >= s.offsetTop - 120) cur = s.id; });
    document.querySelectorAll("#links a").forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + cur));
  }, { passive: true });

  // install app (PWA)
  let deferred = null;
  const bar = $("#installBar");
  const standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  const dismissed = sessionStorage.getItem("inst-x");
  window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); deferred = e; if (!standalone && !dismissed) bar.hidden = false; });
  $("#installBtn").onclick = async () => {
    if (deferred) { deferred.prompt(); await deferred.userChoice; deferred = null; bar.hidden = true; }
    else { $("#instMsg").textContent = u("iosHint"); }
  };
  $("#installX").onclick = () => { bar.hidden = true; sessionStorage.setItem("inst-x", "1"); };
  if (/iphone|ipad|ipod/i.test(navigator.userAgent) && !standalone && !dismissed) setTimeout(() => (bar.hidden = false), 2500);
  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});

  render();
})();
