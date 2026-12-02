/* Home page: hub linking to each portfolio and every project. */
(function () {
  "use strict";

  const F = window.PF;
  const { $, esc, has, url, projectUrl, trackUrl, contactLinks } = F;
  const P = window.PROFILE;

  // Old links used "#project/<id>"; send them to the project's own page.
  const legacy = location.hash.match(/^#project\/(.+)$/);
  if (legacy) {
    location.replace(projectUrl(decodeURIComponent(legacy[1])));
    return;
  }

  /* ---------- Hero ---------- */
  $("#heroName").textContent = P.name;
  $("#heroMeta").textContent = `${P.school} · ${P.major} · ${P.year}`;
  $("#heroTagline").textContent = P.tagline;
  $("#heroLinks").innerHTML = contactLinks(P);
  $("#heroImage").src = url(P.heroImage);
  $("#heroImage").alt = P.heroImageAlt;
  $("#contactTagline").textContent = P.tagline;
  $("#contactLinks").innerHTML = contactLinks(P);

  /* ---------- Portfolio cards ---------- */
  $("#trackGrid").innerHTML = window.TRACKS.map((t) => {
    const ps = F.trackProjects(t);
    const media = t.heroImage
      ? `<div class="thumb${t.heroImageFit === "contain" ? " contain" : ""}"><img src="${esc(url(t.heroImage))}" alt="" loading="lazy"></div>`
      : `<div class="cover cover-track" aria-hidden="true"><span class="cover-title">${esc(t.name)}</span>
          <span class="cover-stack">${t.skills.slice(0, 2).flatMap((g) => g.items.slice(0, 3)).map((s) => `<span>${esc(s)}</span>`).join("")}</span></div>`;
    return `
      <article class="track-card card-link">
        <div class="track-media">${media}</div>
        <div class="track-body">
          <p class="eyebrow">${ps.length} projects</p>
          <h3><a class="title-link" href="${esc(trackUrl(t.id))}">${esc(t.name)}</a></h3>
          <p>${esc(t.intro)}</p>
          <ul class="track-projects">${ps.slice(0, 4).map((p) => `<li>${esc(p.title)}</li>`).join("")}</ul>
          <p class="card-cta" aria-hidden="true">Open ${esc(t.short)} portfolio →</p>
        </div>
      </article>`;
  }).join("");

  /* ---------- All projects ---------- */
  $("#tileGrid").innerHTML = window.PROJECTS.map((p) => F.cardHTML(p)).join("");
  F.initChips(
    $("#trackFilters"),
    window.TRACKS.map((t) => [t.id, t.short]),
    () => document.querySelectorAll("#tileGrid .tile"),
    "tracks"
  );

  /* ---------- About ---------- */
  $("#experience").innerHTML = window.EXPERIENCE.map((e) => {
    const p = e.project && F.getProject(e.project);
    return `<li>
      <p class="tl-dates">${esc(e.dates)} · ${esc(e.place)}</p>
      <h4>${esc(e.org)}</h4>
      <p class="tl-role">${esc(e.role)}</p>
      <p>${esc(e.text)}</p>
      ${p ? `<a class="link" href="${esc(projectUrl(p.id))}">${esc(p.title)} →</a>` : ""}
    </li>`;
  }).join("");

  const E = window.EDUCATION;
  $("#education").innerHTML = `
    <h4 class="edu-school">${esc(E.school)}</h4>
    <p class="muted small">${esc(E.location)} · ${esc(E.dates)}</p>
    <p>${esc(E.degree)}</p>
    ${has(E.coursework) ? `<p class="aside-title">Selected coursework</p>
      <ul class="tags">${E.coursework.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>` : ""}`;

  $("#awards").innerHTML = window.AWARDS.map((a) => `<li><span>${esc(a.name)}</span><span class="muted">${esc(a.year)}</span></li>`).join("");
  $("#activities").innerHTML = window.ACTIVITIES.map((a) => `<li><span>${esc(a.name)}</span><span class="muted">${esc(a.dates)}</span></li>`).join("");

  /* ---------- Skills ---------- */
  $("#skillGrid").innerHTML = F.skillsHTML(window.SKILLS);
})();
