/* One portfolio (track) page. The page says which with <body data-track="id">. */
(function () {
  "use strict";

  const F = window.PF;
  const { $, esc, url, trackUrl, store, contactLinks } = F;
  const P = window.PROFILE;
  const t = F.getTrack(document.body.dataset.track);
  if (!t) return;
  const projects = F.trackProjects(t);

  document.title = `${t.name} · ${P.name}`;

  /* ---------- Hero ---------- */
  $("#trackName").textContent = t.name;
  $("#trackIntro").textContent = t.intro;
  $("#trackMeta").textContent = `${P.name} · ${P.school} · ${P.major} · ${P.year}`;
  $("#heroLinks").innerHTML = contactLinks(P);
  $("#trackSwitch").innerHTML = window.TRACKS.map((o) =>
    o.id === t.id
      ? `<span class="pill" aria-current="page">${esc(o.short)}</span>`
      : `<a class="pill" href="${esc(trackUrl(o.id))}">${esc(o.short)}</a>`
  ).join("");

  const fig = $("#trackFigure");
  if (t.heroImage) {
    fig.innerHTML = `<img class="${t.heroImageFit === "contain" ? "contain" : ""}" src="${esc(url(t.heroImage))}" alt="${esc(t.heroImageAlt || "")}">`;
  } else {
    // No hero image: show the portfolio's highlights instead.
    fig.classList.add("hero-list");
    fig.innerHTML = `<p class="eyebrow">In this portfolio</p><ol>${projects
      .map((p) => `<li><a href="${esc(F.projectUrl(p.id, t.id))}"><strong>${esc(p.title)}</strong>
        <span>${esc(p.subtitle.slice(0, 3).join(" · "))}</span></a></li>`)
      .join("")}</ol>`;
  }

  /* ---------- Projects ---------- */
  $("#projectCount").textContent = `${projects.length} project${projects.length === 1 ? "" : "s"}. Click any card for its full page.`;
  $("#projectList").innerHTML = projects.map((p, i) => F.cardHTML(p, i, t.id)).join("");

  const used = new Set(projects.flatMap((p) => p.categories));
  F.initChips(
    $("#filters"),
    Object.entries(window.CATEGORIES).filter(([k]) => used.has(k)),
    () => document.querySelectorAll("#projectList .project"),
    "cats",
    (empty) => ($("#emptyState").hidden = !empty)
  );

  /* ---------- Detail level ---------- */
  const hints = {
    summary: "Summary: one line and key numbers per project.",
    detailed: "Detailed: what I built, how it works, results and links.",
    deep: "Deep dive: adds signal/data paths, key components, design notes and extra images.",
  };
  const detailSwitch = $("#detailSwitch");

  function setDetail(level) {
    if (!hints[level]) level = "detailed";
    document.body.dataset.detail = level;
    detailSwitch.querySelectorAll("button").forEach((b) => {
      const on = b.dataset.level === level;
      b.setAttribute("aria-checked", on);
      b.tabIndex = on ? 0 : -1;
    });
    $("#detailHint").textContent = hints[level];
    store.set("detail", level);
  }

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
  setDetail(new URLSearchParams(location.search).get("detail") || store.get("detail") || "detailed");

  /* ---------- Skills, other portfolios, contact ---------- */
  $("#focusLine").textContent = t.focus;
  $("#skillGrid").innerHTML = F.skillsHTML(t.skills);
  $("#otherTracks").innerHTML = window.TRACKS.filter((o) => o.id !== t.id)
    .map((o) => `<a class="other-track card-link" href="${esc(trackUrl(o.id))}">
      <strong>${esc(o.name)}</strong><span class="muted small">${o.projects.length} projects</span></a>`)
    .join("");
  $("#contactLinks").innerHTML = contactLinks(P);
})();
