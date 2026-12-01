/* Shared helpers and renderers used by every page. */
(function () {
  "use strict";

  const ROOT = document.body.dataset.root || "";
  const $ = (sel, root = document) => root.querySelector(sel);
  const has = (a) => Array.isArray(a) && a.length > 0;
  const projects = window.PROJECTS;
  const tracks = window.TRACKS;

  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } },
  };

  // Escape text before putting it into innerHTML.
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Resolve a site-relative path (e.g. "assets/img/x.jpg") from the current page.
  const url = (p) => (!p || /^([a-z]+:|\/|#)/i.test(p) ? p : ROOT + p);
  const projectUrl = (id, from) =>
    url(`projects/${encodeURIComponent(id)}.html`) + (from ? `?from=${encodeURIComponent(from)}` : "");
  const trackUrl = (id) => url(`portfolios/${encodeURIComponent(id)}.html`);

  const getProject = (id) => projects.find((p) => p.id === id);
  const getTrack = (id) => tracks.find((t) => t.id === id);
  const trackProjects = (t) => t.projects.map(getProject).filter(Boolean);
  const tracksFor = (pid) => tracks.filter((t) => t.projects.includes(pid));

  const icons = {
    mail: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm1 2.2V17h16V7.2l-8 5.3-8-5.3zM5.4 7 12 11.3 18.6 7H5.4z"/></svg>',
    github: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.4-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 2.9.8.1-.7.4-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.3 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3V9.5zm7 0h3.8v1.6h.1c.5-1 1.8-2 3.7-2 4 0 4.7 2.6 4.7 6V21h-4v-5.1c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4V9.5z"/></svg>',
    link: '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path fill="currentColor" d="M14 3h7v7h-2V6.4l-9.3 9.3-1.4-1.4L17.6 5H14V3zM5 5h6v2H5v12h12v-6h2v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/></svg>',
  };

  const contactLinks = (P) => `
    <a class="btn" href="mailto:${esc(P.email)}">${icons.mail}${esc(P.email)}</a>
    <a class="btn" href="${esc(P.github)}" target="_blank" rel="noopener">${icons.github}GitHub</a>
    <a class="btn" href="${esc(P.linkedin)}" target="_blank" rel="noopener">${icons.linkedin}LinkedIn</a>`;

  /* ---------- Project section renderers ---------- */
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
          .map((l) => `<a class="link" href="${esc(url(l.url))}" target="_blank" rel="noopener">${esc(l.label)}${icons.link}</a>`)
          .join("")}</div>`
      : "";

  const chainHTML = (p) =>
    has(p.signalChain)
      ? `<div class="deep-block"><h4>${esc(p.signalChainLabel || "Signal / data path")}</h4><ol class="chain">${p.signalChain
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
      ? p.deepDive.map((d) => `<div class="deep-block"><h4>${esc(d.heading)}</h4><p>${esc(d.text)}</p></div>`).join("")
      : "";

  const galleryHTML = (p) =>
    has(p.gallery)
      ? `<div class="deep-block"><h4>Gallery</h4><div class="gallery">${p.gallery
          .map(
            (g) => `<figure><button type="button" class="zoom" data-src="${esc(url(g.src))}" data-caption="${esc(g.caption || g.alt)}">
              <img src="${esc(url(g.src))}" alt="${esc(g.alt)}" loading="lazy"></button>
              ${g.caption ? `<figcaption>${esc(g.caption)}</figcaption>` : ""}</figure>`
          )
          .join("")}</div></div>`
      : "";

  const deepAvailable = (p) => has(p.signalChain) || has(p.components) || has(p.deepDive) || has(p.gallery);
  const deepHTML = (p) => chainHTML(p) + componentsHTML(p) + notesHTML(p) + galleryHTML(p);

  /* Generated cover for projects without an image. */
  const coverHTML = (p) => `
    <div class="cover" aria-hidden="true">
      <span class="cover-org">${esc(p.org)}</span>
      <span class="cover-title">${esc(p.title)}</span>
      <span class="cover-stack">${p.subtitle.map((s) => `<span>${esc(s)}</span>`).join("")}</span>
    </div>`;

  /* Static image/cover for cards (the card itself is the link). */
  const thumbHTML = (p) => {
    if (!p.image) return coverHTML(p);
    const fit = p.imageFit === "contain" ? " contain" : "";
    return `<div class="thumb${fit}"><img src="${esc(url(p.image))}" alt="${esc(p.imageAlt)}" loading="lazy">
      ${p.video ? '<span class="play" aria-hidden="true">▶</span>' : ""}</div>`;
  };

  /* Zoomable image for a project's own page. */
  const zoomImageHTML = (p) => {
    if (!p.image) return coverHTML(p);
    const fit = p.imageFit === "contain" ? " contain" : "";
    return `<button type="button" class="zoom media${fit}" data-src="${esc(url(p.image))}" data-caption="${esc(p.imageAlt)}"
      aria-label="Enlarge image"><img src="${esc(url(p.image))}" alt="${esc(p.imageAlt)}"></button>`;
  };

  const videoHTML = (p) =>
    `<div class="video"><iframe src="${esc(p.video)}" title="${esc(p.title)} demo video" loading="lazy"
      allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>`;

  const subtitleHTML = (p) =>
    `<p class="subtitle">${p.subtitle.map(esc).join(" <span aria-hidden='true'>•</span> ")}
      ${p.status ? `<span class="status">${esc(p.status)}</span>` : ""}</p>`;

  /*
   * Full project card for portfolio pages. The whole card links to the
   * project page (via the title link's stretched ::after); resource links
   * inside stay clickable on their own.
   */
  const cardHTML = (p, idx, from) => {
    const href = projectUrl(p.id, from);
    return `
    <article class="project card-link" id="${esc(p.id)}" data-cats="${esc(p.categories.join(" "))}">
      <div class="project-media">${thumbHTML(p)}</div>
      <div class="project-body">
        <p class="eyebrow">${String(idx + 1).padStart(2, "0")} / ${esc(p.org)}${p.year ? ` · ${esc(p.year)}` : ""}</p>
        <h3><a class="title-link" href="${esc(href)}">${esc(p.title)}</a></h3>
        ${subtitleHTML(p)}
        <p class="summary">${esc(p.summary)}</p>
        ${metricsHTML(p)}
        <div class="lvl-detailed">${sectionsHTML(p)}${linksHTML(p)}</div>
        ${deepAvailable(p) ? `<div class="lvl-deep deep">${deepHTML(p)}</div>` : ""}
        <p class="card-cta" aria-hidden="true">Open project page →</p>
      </div>
    </article>`;
  };

  /* Compact tile for grids on the home page. */
  const tileHTML = (p) => {
    const ts = tracksFor(p.id);
    return `
    <article class="tile card-link" data-tracks="${esc(ts.map((t) => t.id).join(" "))}">
      <div class="tile-media">${thumbHTML(p)}</div>
      <div class="tile-body">
        <p class="eyebrow">${esc(p.org)}${p.year ? ` · ${esc(p.year)}` : ""}</p>
        <h3><a class="title-link" href="${esc(projectUrl(p.id))}">${esc(p.title)}</a></h3>
        <p class="tile-summary">${esc(p.summary)}</p>
        <ul class="tile-tracks">${ts.map((t) => `<li>${esc(t.short)}</li>`).join("")}</ul>
      </div>
    </article>`;
  };

  const skillsHTML = (groups) =>
    groups
      .map(
        (s) => `<div class="skill-card"><h3>${esc(s.group)}</h3>
          <ul class="tags">${s.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul></div>`
      )
      .join("");

  /* ---------- Shared page chrome ---------- */
  function initLightbox() {
    const lightbox = $("#lightbox");
    if (!lightbox) return;
    document.addEventListener("click", (e) => {
      const zoom = e.target.closest(".zoom");
      if (!zoom) return;
      $("img", lightbox).src = zoom.dataset.src;
      $("img", lightbox).alt = zoom.dataset.caption;
      $(".lightbox-caption", lightbox).textContent = zoom.dataset.caption;
      lightbox.showModal();
    });
    lightbox.addEventListener("click", () => lightbox.close());
  }

  function initTheme() {
    const saved = store.get("theme");
    if (saved) document.documentElement.dataset.theme = saved;
    const btn = $("#themeToggle");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const cur = document.documentElement.dataset.theme;
      const dark = cur === "dark" || (!cur && matchMedia("(prefers-color-scheme: dark)").matches);
      const t = dark ? "light" : "dark";
      document.documentElement.dataset.theme = t;
      store.set("theme", t);
    });
  }

  /* Filter chips: `items` are elements with a space-separated data attribute. */
  function initChips(container, options, items, attr, onEmpty) {
    if (options.length < 2) {
      container.closest(".control")?.setAttribute("hidden", "");
      return;
    }
    container.innerHTML =
      `<button type="button" class="chip" data-key="all" aria-pressed="true">All</button>` +
      options.map(([k, v]) => `<button type="button" class="chip" data-key="${esc(k)}" aria-pressed="false">${esc(v)}</button>`).join("");
    container.addEventListener("click", (e) => {
      const c = e.target.closest(".chip");
      if (!c) return;
      const key = c.dataset.key;
      container.querySelectorAll(".chip").forEach((x) => x.setAttribute("aria-pressed", x === c));
      let shown = 0;
      items().forEach((el) => {
        const ok = key === "all" || el.dataset[attr].split(" ").includes(key);
        el.hidden = !ok;
        if (ok) shown++;
      });
      if (onEmpty) onEmpty(shown === 0);
    });
  }

  initTheme();
  initLightbox();
  const footer = $("#footerName");
  if (footer) footer.textContent = window.PROFILE.name;

  window.PF = {
    $, has, esc, url, projectUrl, trackUrl, store, icons, contactLinks,
    getProject, getTrack, trackProjects, tracksFor,
    metricsHTML, sectionsHTML, linksHTML, deepHTML, deepAvailable,
    thumbHTML, zoomImageHTML, coverHTML, videoHTML, subtitleHTML,
    cardHTML, tileHTML, skillsHTML, initChips,
  };
})();
