/* One portfolio (track) page. The page says which with <body data-track="id">. */
(function () {
  "use strict";

  const F = window.PF;
  const { $, esc, url, trackUrl, contactLinks } = F;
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

  // Header picture, like the home page. Falls back to the first project picture.
  const pic = t.heroImage
    ? { src: t.heroImage, alt: t.heroImageAlt || "", fit: t.heroImageFit }
    : (({ image, imageAlt, imageFit }) => ({ src: image, alt: imageAlt, fit: imageFit }))(projects.find((p) => p.image) || {});
  const fig = $("#trackFigure");
  if (pic.src) {
    fig.innerHTML = `<img class="${pic.fit === "contain" ? "contain" : ""}" src="${esc(url(pic.src))}" alt="${esc(pic.alt)}">`;
  } else {
    fig.remove();
  }

  /* ---------- Projects ---------- */
  $("#projectCount").textContent = `${projects.length} project${projects.length === 1 ? "" : "s"}. Click any card for its full page.`;
  $("#projectList").innerHTML = projects.map((p) => F.cardHTML(p, t.id)).join("");

  const used = new Set(projects.flatMap((p) => p.categories));
  F.initChips(
    $("#filters"),
    Object.entries(window.CATEGORIES).filter(([k]) => used.has(k)),
    () => document.querySelectorAll("#projectList .tile"),
    "cats",
    (empty) => ($("#emptyState").hidden = !empty)
  );

  /* ---------- Skills, other portfolios, contact ---------- */
  $("#focusLine").textContent = t.focus;
  $("#skillGrid").innerHTML = F.skillsHTML(t.skills);
  $("#otherTracks").innerHTML = window.TRACKS.filter((o) => o.id !== t.id)
    .map((o) => `<a class="other-track card-link" href="${esc(trackUrl(o.id))}">
      <strong>${esc(o.name)}</strong><span class="muted small">${o.projects.length} projects</span></a>`)
    .join("");
  $("#contactLinks").innerHTML = contactLinks(P);
})();
