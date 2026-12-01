(function () {
  "use strict";

  const P = window.PROFILE;
  const projects = window.PROJECTS;
  const cats = window.CATEGORIES;
  const $ = (sel, root = document) => root.querySelector(sel);

  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } },
  };

  // Escape text before putting it into innerHTML.
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const icons = {
    mail: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm1 2.2V17h16V7.2l-8 5.3-8-5.3zM5.4 7 12 11.3 18.6 7H5.4z"/></svg>',
    github: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.4-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 2.9.8.1-.7.4-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.3 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3V9.5zm7 0h3.8v1.6h.1c.5-1 1.8-2 3.7-2 4 0 4.7 2.6 4.7 6V21h-4v-5.1c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4V9.5z"/></svg>',
    link: '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path fill="currentColor" d="M14 3h7v7h-2V6.4l-9.3 9.3-1.4-1.4L17.6 5H14V3zM5 5h6v2H5v12h12v-6h2v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/></svg>',
  };

  const contactLinks = () => `
    <a class="btn" href="mailto:${esc(P.email)}">${icons.mail}${esc(P.email)}</a>
    <a class="btn" href="${esc(P.github)}" target="_blank" rel="noopener">${icons.github}GitHub</a>
    <a class="btn" href="${esc(P.linkedin)}" target="_blank" rel="noopener">${icons.linkedin}LinkedIn</a>`;

  /* ---------- Profile ---------- */
  document.title = `${P.name} · ${P.headline}`;
  $("#heroHeadline").textContent = P.headline;
  $("#heroName").textContent = P.name;
  $("#heroMeta").textContent = `${P.school} · ${P.major} · ${P.year}`;
  $("#heroTagline").textContent = P.tagline;
  $("#heroLinks").innerHTML = contactLinks();
  $("#heroImage").src = P.heroImage;
  $("#heroImage").alt = P.heroImageAlt;
  $("#focusLine").textContent = P.focus;
  $("#contactTagline").textContent = P.tagline;
  $("#contactLinks").innerHTML = contactLinks();
  $("#footerName").textContent = P.name;

  /* ---------- Skills ---------- */
  $("#skillGrid").innerHTML = window.SKILLS.map(
    (s) => `<div class="skill-card"><h3>${esc(s.group)}</h3>
      <ul class="tags">${s.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul></div>`
  ).join("");

  /* ---------- Project rendering ---------- */
  const has = (a) => Array.isArray(a) && a.length > 0;

  const metricsHTML = (p) =>
    has(p.metrics)
      ? `<dl class="metrics">${p.metrics
          .map((m) => `<div class="metric"><dt>${esc(m.label)}</dt><dd>${esc(m.value)}</dd></div>`)
          .join("")}</dl>`
      : "";

  const sectionsHTML = (p) =>
    has(p.sections)
      ? `<div class="blocks">${p.sections
          .map((s) => `<div class="block"><h4>${esc(s.label)}</h4><p>${esc(s.text)}</p></div>`)
          .join("")}</div>`
      : "";

  const linksHTML = (p) =>
    has(p.links)
      ? `<div class="links">${p.links
          .map((l) => `<a class="link" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}${icons.link}</a>`)
          .join("")}</div>`
      : "";

  const chainHTML = (p) =>
    has(p.signalChain)
      ? `<div class="deep-block"><h4>Signal / data path</h4><ol class="chain">${p.signalChain
          .map((c) => `<li><strong>${esc(c.stage)}</strong><span>${esc(c.detail)}</span></li>`)
          .join("")}</ol></div>`
      : "";

  const componentsHTML = (p) =>
    has(p.components)
      ? `<div class="deep-block"><h4>Key components</h4><table class="components"><tbody>${p.components
          .map((c) => `<tr><th scope="row">${esc(c.part)}</th><td>${esc(c.role)}</td></tr>`)
          .join("")}</tbody></table></div>`
      : "";

  const notesHTML = (p) =>
    has(p.deepDive)
      ? p.deepDive
          .map((d) => `<div class="deep-block"><h4>${esc(d.heading)}</h4><p>${esc(d.text)}</p></div>`)
          .join("")
      : "";

  const galleryHTML = (p) =>
    has(p.gallery)
      ? `<div class="deep-block"><h4>Gallery</h4><div class="gallery">${p.gallery
          .map(
            (g) => `<figure><button type="button" class="zoom" data-src="${esc(g.src)}" data-caption="${esc(g.caption || "")}">
              <img src="${esc(g.src)}" alt="${esc(g.alt)}" loading="lazy"></button>
              ${g.caption ? `<figcaption>${esc(g.caption)}</figcaption>` : ""}</figure>`
          )
          .join("")}</div></div>`
      : "";

  const mediaHTML = (p, inModal) => {
    if (p.video && inModal) {
      return `<div class="video"><iframe src="${esc(p.video)}" title="${esc(p.title)} demo video" loading="lazy"
        allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>`;
    }
    const fit = p.imageFit === "contain" ? " contain" : "";
    const play = p.video ? '<span class="play" aria-hidden="true">▶</span>' : "";
    return `<button type="button" class="zoom media${fit}" data-src="${esc(p.image)}" data-caption="${esc(p.imageAlt)}"
      ${p.video ? `data-open="${esc(p.id)}"` : ""} aria-label="${p.video ? "Play demo video for " + esc(p.title) : "Enlarge image"}">
      <img src="${esc(p.image)}" alt="${esc(p.imageAlt)}" loading="lazy">${play}</button>`;
  };

  const headHTML = (p, idx, tag = "h3", idAttr = "") => `
    <p class="eyebrow">${String(idx + 1).padStart(2, "0")} / ${esc(p.org)}</p>
    <${tag} ${idAttr}>${esc(p.title)}</${tag}>
    <p class="subtitle">${p.subtitle.map(esc).join(" <span aria-hidden='true'>•</span> ")}
      ${p.status ? `<span class="status">${esc(p.status)}</span>` : ""}</p>`;

  const deepAvailable = (p) =>
    has(p.signalChain) || has(p.components) || has(p.deepDive) || has(p.gallery);

  function cardHTML(p, idx) {
    return `
    <article class="project" id="${esc(p.id)}" data-cats="${esc(p.categories.join(" "))}">
      <div class="project-media">${mediaHTML(p, false)}</div>
      <div class="project-body">
        ${headHTML(p, idx)}
        <p class="summary">${esc(p.summary)}</p>
        ${metricsHTML(p)}
        <div class="lvl-detailed">${sectionsHTML(p)}${linksHTML(p)}</div>
        ${deepAvailable(p) ? `<div class="lvl-deep deep">${chainHTML(p)}${componentsHTML(p)}${notesHTML(p)}${galleryHTML(p)}</div>` : ""}
        <div class="card-actions">
          <button type="button" class="btn btn-small" data-open="${esc(p.id)}">Full write-up</button>
          ${has(p.links) ? `<span class="lvl-summary-only muted small">${p.links.length} link${p.links.length > 1 ? "s" : ""} inside</span>` : ""}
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

  /* ---------- Full write-up modal ---------- */
  const modal = $("#projectModal");

  function openProject(id, push = true) {
    const idx = projects.findIndex((p) => p.id === id);
    if (idx < 0) return;
    const p = projects[idx];
    const prev = projects[(idx + projects.length - 1) % projects.length];
    const next = projects[(idx + 1) % projects.length];
    $("#modalBody").innerHTML = `
      <div class="modal-bar">
        <button type="button" class="icon-btn" data-close aria-label="Close">✕</button>
      </div>
      <div class="modal-head">${headHTML(p, idx, "h2", 'id="modalTitle"')}</div>
      <div class="modal-media">${mediaHTML(p, true)}</div>
      <p class="summary lead">${esc(p.summary)}</p>
      ${metricsHTML(p)}
      ${sectionsHTML(p)}
      ${linksHTML(p)}
      <div class="deep">${chainHTML(p)}${componentsHTML(p)}${notesHTML(p)}${galleryHTML(p)}</div>
      <nav class="modal-nav" aria-label="Other projects">
        <button type="button" class="btn btn-small" data-open="${esc(prev.id)}">← ${esc(prev.title)}</button>
        <button type="button" class="btn btn-small" data-open="${esc(next.id)}">${esc(next.title)} →</button>
      </nav>`;
    if (!modal.open) modal.showModal();
    modal.scrollTop = 0;
    if (push) history.replaceState(null, "", "#project/" + id);
  }

  function closeModal() {
    if (modal.open) modal.close();
  }
  modal.addEventListener("close", () => {
    $("#modalBody").innerHTML = ""; // stops any playing video
    if (location.hash.startsWith("#project/")) history.replaceState(null, "", location.pathname + location.search);
  });
  modal.addEventListener("click", (e) => {
    if (e.target === modal || e.target.closest("[data-close]")) closeModal();
  });

  /* ---------- Lightbox ---------- */
  const lightbox = $("#lightbox");
  function openLightbox(src, caption) {
    $("img", lightbox).src = src;
    $("img", lightbox).alt = caption;
    $(".lightbox-caption", lightbox).textContent = caption;
    lightbox.showModal();
  }
  lightbox.addEventListener("click", () => lightbox.close());

  /* ---------- Global click routing ---------- */
  document.addEventListener("click", (e) => {
    const opener = e.target.closest("[data-open]");
    if (opener) {
      e.preventDefault();
      openProject(opener.dataset.open);
      return;
    }
    const zoom = e.target.closest(".zoom");
    if (zoom) openLightbox(zoom.dataset.src, zoom.dataset.caption);
  });

  // Deep link: index.html#project/<id>
  const m = location.hash.match(/^#project\/(.+)$/);
  if (m) openProject(decodeURIComponent(m[1]), false);

  /* ---------- Theme ---------- */
  const savedTheme = store.get("theme");
  if (savedTheme) document.documentElement.dataset.theme = savedTheme;
  $("#themeToggle").addEventListener("click", () => {
    const dark =
      document.documentElement.dataset.theme === "dark" ||
      (!document.documentElement.dataset.theme && matchMedia("(prefers-color-scheme: dark)").matches);
    const t = dark ? "light" : "dark";
    document.documentElement.dataset.theme = t;
    store.set("theme", t);
  });
})();
