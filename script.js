// Builds the page from DATA (data.js). You normally don't need to edit this file.
(() => {
  const D = DATA;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fullName = `${D.firstName} ${D.lastName}`;

  // ---------- Basics ----------
  $("crumbUser").textContent = D.username;
  $("badges").innerHTML =
    D.badges.map((b, i) => `<span class="pill ${i % 2 ? "cyan" : ""}">${esc(b)}</span>`).join("") +
    (D.openToWork ? `<span class="pill green">OPEN TO WORK ✓</span>` : "");
  $("profileTag").textContent = `▸ PROFILE · ${D.profileId}`;
  $("firstName").textContent = D.firstName;
  $("lastName").textContent = D.lastName;
  $("role").textContent = D.role;
  $("bio").textContent = D.bio;
  $("heroLinks").innerHTML = [
    ["LinkedIn", D.contact.linkedin && `https://${D.contact.linkedin}`, true],
    ["GitHub", D.contact.github && `https://${D.contact.github}`, true],
    ["Resume", D.resume, true],
    ["Email", D.contact.email && `mailto:${D.contact.email}`, false],
  ].filter((l) => l[1])
    .map(([t, href, tab], i) => `<a class="hero-link${i ? "" : " primary"}" href="${esc(href)}"${tab ? ' target="_blank" rel="noopener"' : ""}>${t}</a>`)
    .join("");
  $("chips").innerHTML = D.chips.map((c) => `<span class="chip">${esc(c)}</span>`).join("");
  $("heroStats").innerHTML = D.heroStats
    .map((s) => `<div><b data-count="${s.value}" data-suffix="${esc(s.suffix)}">0</b><small>${esc(s.label)}</small></div>`)
    .join("");

  if (D.resume) $("resumeBtn").href = D.resume;
  else $("resumeBtn").remove();

  // ---------- Clock ----------
  const tick = () => ($("clock").textContent = new Date().toLocaleTimeString([], { hour12: false }));
  tick(); setInterval(tick, 1000);

  // ---------- Theme toggle ----------
  const isDark = () => {
    const t = document.documentElement.dataset.theme;
    return t ? t === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  };
  $("themeBtn").addEventListener("click", () => {
    const next = isDark() ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
    buildCharts();
  });

  // ---------- Terminal typing ----------
  const term = $("terminal");
  const termLines = [
    `<span class="t-cmd">$ profile</span> <span class="t-dim">--load ${esc(D.terminal.file)}</span>`,
    ...D.terminal.lines.map(([k, v]) => `<span class="t-key">${esc(k)}:</span> <span class="t-val">${esc(v)}</span>`),
  ];
  let li = 0;
  const typeNext = () => {
    if (li >= termLines.length) { term.innerHTML = termLines.join("\n") + '<span class="cursor"></span>'; return; }
    term.innerHTML = termLines.slice(0, li + 1).join("\n") + '<span class="cursor"></span>';
    li++; setTimeout(typeNext, 420);
  };
  setTimeout(typeNext, 500);

  // ---------- KPIs ----------
  $("kpiCount").textContent = `${D.kpis.length} METRICS`;
  $("kpis").innerHTML = D.kpis
    .map((k) => `<div class="kpi"><div class="kpi-top"><span>${esc(k.label.toUpperCase())}</span><span>${k.icon}</span></div>
      <b data-count="${k.value}" data-prefix="${esc(k.prefix || "")}" data-suffix="${esc(k.suffix || "")}">0</b><small>${esc(k.note)}</small></div>`)
    .join("");

  // ---------- Skills ----------
  const skillTable = (t) => `<div class="skill-table"><h3>${esc(t.title)}</h3><table>
    <thead><tr><th>SKILL</th><th>AREA</th><th>USED AT</th></tr></thead><tbody>
    ${t.rows.map(([n, d, p]) => `<tr><td>${esc(n)}</td><td class="domain">${esc(d)}</td>
      <td class="domain">${esc(p)}</td></tr>`).join("")}
    </tbody></table></div>`;
  $("skills").innerHTML = skillTable(D.skillsLeft) + skillTable(D.skillsRight);
  $("skillCount").textContent = `${D.skillsLeft.rows.length + D.skillsRight.rows.length} SKILLS`;

  // ---------- Gantt ----------
  const s = D.timelineStart, e = D.timelineEnd, span = e - s;
  const years = Array.from({ length: span }, (_, i) => s + i);
  $("ganttRange").textContent = `${s} → PRESENT`;
  $("gantt").innerHTML =
    `<div class="gantt-years" style="grid-template-columns:repeat(${span},1fr)">${years.map((y) => `<span>${y}</span>`).join("")}</div>` +
    D.timeline.map((t, i) => {
      const left = ((t.from - s) / span) * 100, width = ((t.to - t.from) / span) * 100;
      return `<div class="gantt-row"><div class="gantt-label"><b>${esc(t.title)}</b><small>${esc(t.org)}${width < 18 ? " · " + esc(t.detail) : ""}</small></div>
        <div class="gantt-track"><div class="gantt-bar" title="${esc(t.title + " · " + t.detail)}" style="left:${left}%;width:${width}%;background:${t.color};transition-delay:${i * 0.15}s">${width < 18 ? "" : esc(t.detail)}</div></div></div>`;
    }).join("");

  // ---------- Experience ----------
  $("expCount").textContent = `${D.experience.length} RECORDS`;
  $("expBody").innerHTML = D.experience
    .map((x) => `<tr>
      <td><b>${esc(x.role)}</b><div class="mini-tags">${x.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div></td>
      <td>${esc(x.org)}<small>${esc(x.place)}</small></td>
      <td class="period">${esc(x.from)}<small>${esc(x.to)}</small></td>
      <td class="impact">${x.impact.map((i) => `<div>${esc(i)}</div>`).join("")}</td></tr>`)
    .join("");

  // ---------- Projects ----------
  $("projCount").textContent = `${D.projects.length} PROJECTS`;
  $("projects").innerHTML = D.projects
    .map((p) => `<div class="flip" tabindex="0"><div class="flip-inner">
      <div class="face front">
        <div class="p-top"><span class="p-icon">${p.icon}</span><span class="hover-hint">HOVER ↗</span></div>
        <div class="p-cat">${esc(p.category)}</div>
        <h3>${esc(p.title)}</h3>
        <div class="mini-tags">${p.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
      </div>
      <div class="face back">
        <div class="p-cat">${esc(p.category)}</div>
        <h3>${esc(p.backTitle)}</h3>
        <p>${esc(p.desc)}</p>
        <div class="p-metrics">${p.metrics.map(([v, l]) => `<div><b>${esc(v)}</b><small>${esc(l)}</small></div>`).join("")}
          ${p.page ? `<a class="p-link" href="${esc(p.page)}">Case study →</a>` : p.link ? `<a class="p-link" href="${esc(p.link)}" target="_blank" rel="noopener">Code ↗</a>` : ""}</div>
      </div></div></div>`)
    .join("");
  // tap to flip on touch screens
  document.querySelectorAll(".flip").forEach((f) =>
    f.addEventListener("click", (ev) => { if (!ev.target.closest("a")) f.classList.toggle("flipped"); }));

  // ---------- References ----------
  if (!D.references.length) $("refSection").remove();
  else {
    $("refCount").textContent = `${D.references.length} TOTAL`;
    $("refs").innerHTML = D.references
      .map((r) => `<div class="ref"><div class="ref-head"><span class="avatar">${esc(r.name[0])}</span>
        <div><b>${esc(r.name)}</b><small>${esc(r.title)}</small></div></div><p>${r.quote ? `"${esc(r.quote)}"` : esc(r.summary)}</p></div>`)
      .join("");
  }

  if (D.referencesUrl && $("refLink")) $("refLink").href = D.referencesUrl;

  // ---------- Awards & certifications ----------
  if (!D.credentials || !D.credentials.length) $("credSection").remove();
  else {
    $("credCount").textContent = `${D.credentials.length} TOTAL`;
    $("creds").innerHTML = D.credentials
      .map(([n, by, when]) => `<li><b>${esc(n)}</b><small>${esc(by)}${when ? " · " + esc(when) : ""}</small></li>`)
      .join("");
  }

  // ---------- Contact ----------
  const c = D.contact;
  const items = [
    ["✉", "EMAIL", c.email, `mailto:${c.email}`],
    ["☎", "PHONE", c.phone, `tel:${c.phone}`],
    ["📍", "LOCATION", c.location, ""],
    ["🔗", "LINKEDIN", c.linkedin, `https://${c.linkedin}`],
    ["🐙", "GITHUB", c.github, `https://${c.github}`],
    ["📄", "RESUME", D.resume ? "Download PDF" : "", D.resume],
    ["✅", "STATUS", D.openToWork ? "Open to Opportunities" : "", ""],
  ].filter((i) => i[2]);
  $("contactList").innerHTML = items
    .map(([ic, l, v, href]) => `<li><span class="ic">${ic}</span><div><small>${l}</small>
      ${href ? `<a href="${esc(href)}" target="_blank" rel="noopener">${esc(v)}</a>` : esc(v)}</div></li>`)
    .join("");
  $("contactForm").addEventListener("submit", (ev) => {
    ev.preventDefault();
    const f = new FormData(ev.target);
    const subject = encodeURIComponent(`Portfolio message from ${f.get("name")}`);
    const body = encodeURIComponent(`${f.get("message")}\n\n— ${f.get("name")} (${f.get("email")})`);
    location.href = `mailto:${c.email}?subject=${subject}&body=${body}`;
  });

  $("footer").innerHTML = `© ${new Date().getFullYear()} ${esc(fullName)} · Built with HTML, CSS &amp; JS · Hosted on GitHub Pages`;

  // ---------- Counters ----------
  const countUp = (el) => {
    const target = +el.dataset.count, prefix = el.dataset.prefix || "", suffix = el.dataset.suffix || "", t0 = performance.now(), dur = 1400;
    const step = (now) => {
      const p = Math.min((now - t0) / dur, 1), v = Math.round(target * (1 - Math.pow(1 - p, 3)));
      el.textContent = prefix + v.toLocaleString() + suffix;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  // ---------- Reveal on scroll ----------
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target;
      el.classList.add("in");
      el.querySelectorAll("[data-count]").forEach(countUp);
      io.unobserve(el);
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  // ---------- Charts ----------
  const charts = [];
  function buildCharts() {
    if (typeof Chart === "undefined") return;
    charts.forEach((ch) => ch.destroy()); charts.length = 0;
    const css = getComputedStyle(document.documentElement);
    const v = (n) => css.getPropertyValue(n).trim();
    const accent = v("--accent"), accent2 = v("--accent-2"), accent3 = v("--accent-3"), green = v("--green");
    const muted = v("--muted"), border = v("--border");
    Chart.defaults.color = muted;
    Chart.defaults.font.family = "'JetBrains Mono', monospace";
    Chart.defaults.font.size = 11;
    const grid = { color: border }, noLegend = { legend: { display: false } };
    const C = D.charts;
    [["c1", C.impact], ["c2", C.radar], ["c3", C.donut], ["c4", C.line]].forEach(([id, d]) => {
      $(id + "t").textContent = d.title; $(id + "s").textContent = d.sub;
    });

    charts.push(new Chart($("chartBar"), {
      type: "bar",
      data: { labels: C.impact.labels, datasets: [{ data: C.impact.values, backgroundColor: [accent, accent2, accent3, green], borderRadius: 8 }] },
      options: { plugins: noLegend, scales: { x: { grid: { display: false } }, y: { grid, beginAtZero: true, ticks: { precision: 0 } } } },
    }));
    charts.push(new Chart($("chartRadar"), {
      type: "radar",
      data: { labels: C.radar.labels, datasets: [{ data: C.radar.values, borderColor: accent, backgroundColor: accent + "33", pointBackgroundColor: accent }] },
      options: { plugins: noLegend, scales: { r: { grid, angleLines: grid, suggestedMin: 0, ticks: { display: false } } } },
    }));
    charts.push(new Chart($("chartDonut"), {
      type: "doughnut",
      data: { labels: C.donut.labels, datasets: [{ data: C.donut.values, backgroundColor: [accent, accent2, accent3, green], borderWidth: 0 }] },
      options: { cutout: "68%", plugins: { legend: { position: "bottom", labels: { boxWidth: 10, usePointStyle: true } } } },
    }));
    charts.push(new Chart($("chartLine"), {
      type: "line",
      data: { labels: C.line.labels, datasets: [{ data: C.line.values, borderColor: accent2, backgroundColor: accent2 + "26", fill: true, tension: 0.4, pointBackgroundColor: accent2 }] },
      options: { plugins: noLegend, scales: { x: { grid: { display: false } }, y: { grid, beginAtZero: true } } },
    }));
  }
  buildCharts();
})();
