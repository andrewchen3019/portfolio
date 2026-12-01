/* Home page: hero, project cards, detail switch, filters, skills. */
(function () {
  "use strict";

  const { $, esc, has, store, projectUrl, contactLinks } = window.PF;
  const F = window.PF;
  const P = window.PROFILE;
  const projects = window.PROJECTS;
  const cats = window.CATEGORIES;

  // Old links used "#project/<id>"; send them to the project's own page.
  const legacy = location.hash.match(/^#project\/(.+)$/);
  if (legacy) {
    location.replace(projectUrl(decodeURIComponent(legacy[1])));
    return;
  }

  /* ---------- Profile ---------- */
  document.title = `${P.name} · ${P.headline}`;
  $("#heroHeadline").textContent = P.headline;
  $("#heroName").textContent = P.name;
  $("#heroMeta").textContent = `${P.school} · ${P.major} · ${P.year}`;
  $("#heroTagline").textContent = P.tagline;
  $("#heroLinks").innerHTML = contactLinks(P);
  $("#heroImage").src = P.heroImage;
  $("#heroImage").alt = P.heroImageAlt;
  $("#focusLine").textContent = P.focus;
  $("#contactTagline").textContent = P.tagline;
  $("#contactLinks").innerHTML = contactLinks(P);

  /* ---------- Skills ---------- */
  $("#skillGrid").innerHTML = window.SKILLS.map(
    (s) => `<div class="skill-card"><h3>${esc(s.group)}</h3>
      <ul class="tags">${s.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul></div>`
  ).join("");

  /* ---------- Project cards ---------- */
  function cardHTML(p, idx) {
    const href = projectUrl(p.id);
    return `
    <article class="project" id="${esc(p.id)}" data-cats="${esc(p.categories.join(" "))}">
      <div class="project-media">${F.imageHTML(p, href)}</div>
      <div class="project-body">
        <p class="eyebrow">${String(idx + 1).padStart(2, "0")} / ${esc(p.org)}</p>
        <h3><a class="title-link" href="${esc(href)}">${esc(p.title)}</a></h3>
        ${F.subtitleHTML(p)}
        <p class="summary">${esc(p.summary)}</p>
        ${F.metricsHTML(p)}
        <div class="lvl-detailed">${F.sectionsHTML(p)}${F.linksHTML(p)}</div>
        ${F.deepAvailable(p) ? `<div class="lvl-deep deep">${F.deepHTML(p)}</div>` : ""}
        <div class="card-actions">
          <a class="btn btn-small" href="${esc(href)}">View project page →</a>
          ${has(p.links) ? `<span class="lvl-summary-only muted small">${p.links.length} link${p.links.length > 1 ? "s" : ""} on the project page</span>` : ""}
        </div>
      </div>
    </article>`;
  }

  $("#projectList").innerHTML = projects.map(cardHTML).join("");

  /* ---------- Detail level ---------- */
  const hints = {
    summary: "Summary: one line and key numbers per project.",
    detailed: "Detailed: the challenge, my contribution, architecture and links.",
    deep: "Deep dive: adds signal paths, key components, design notes and extra images.",
  };

  function setDetail(level) {
    if (!hints[level]) level = "detailed";
    document.body.dataset.detail = level;
    document.querySelectorAll("#detailSwitch button").forEach((b) => {
      const on = b.dataset.level === level;
      b.setAttribute("aria-checked", on);
      b.tabIndex = on ? 0 : -1;
    });
    $("#detailHint").textContent = hints[level];
    store.set("detail", level);
  }

  const detailSwitch = $("#detailSwitch");
  detailSwitch.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-level]");
    if (b) setDetail(b.dataset.level);
  });
  detailSwitch.addEventListener("keydown", (e) => {
    if (!["ArrowLeft", "ArrowRight"].includes(e.key)) return;
    const btns = [...detailSwitch.querySelectorAll("button")];
    const i = btns.findIndex((b) => b.getAttribute("aria-checked") === "true");
    const next = btns[(i + (e.key === "ArrowRight" ? 1 : btns.length - 1)) % btns.length];
    setDetail(next.dataset.level);
    next.focus();
    e.preventDefault();
  });

  const params = new URLSearchParams(location.search);
  setDetail(params.get("detail") || store.get("detail") || "detailed");

  /* ---------- Filters ---------- */
  const used = new Set(projects.flatMap((p) => p.categories));
  const filterEl = $("#filters");
  filterEl.innerHTML =
    `<button type="button" class="chip" data-cat="all" aria-pressed="true">All</button>` +
    Object.entries(cats)
      .filter(([k]) => used.has(k))
      .map(([k, v]) => `<button type="button" class="chip" data-cat="${esc(k)}" aria-pressed="false">${esc(v)}</button>`)
      .join("");

  function setFilter(cat) {
    filterEl.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", c.dataset.cat === cat));
    let shown = 0;
    document.querySelectorAll(".project").forEach((el) => {
      const ok = cat === "all" || el.dataset.cats.split(" ").includes(cat);
      el.hidden = !ok;
      if (ok) shown++;
    });
    $("#emptyState").hidden = shown > 0;
  }
  filterEl.addEventListener("click", (e) => {
    const c = e.target.closest(".chip");
    if (c) setFilter(c.dataset.cat);
  });
})();
