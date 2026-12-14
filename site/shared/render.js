/* Shared helpers: markup builders + behaviours. Themes style the classes and choose layout. */
(function () {
  const D = window.PORTFOLIO;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  const PF = {
    D, esc, $, $$,
    chips: (arr, cls = "chip") => arr.map((t) => `<span class="${cls}">${esc(t)}</span>`).join(""),

    projectCard(p, i) {
      const links = `<a class="btn-link" href="${p.url}" target="_blank" rel="noopener">Code</a>` +
        (p.live ? `<a class="btn-link live" href="${p.live}" target="_blank" rel="noopener">Live demo</a>` : "");
      return `<article class="card project reveal" style="--i:${i}" data-tag="${esc(p.tag)}">
        <span class="tag">${esc(p.tag)}</span>
        <h3>${esc(p.name)}</h3>
        <p>${esc(p.desc)}</p>
        ${p.note ? `<p class="note">${esc(p.note)}</p>` : ""}
        <div class="chips">${PF.chips(p.stack)}</div>
        <div class="links">${links}</div>
      </article>`;
    },

    flow(steps) {
      return `<ol class="flow">${steps.map((s, i) => `<li style="--d:${i * 120}ms"><span class="n">${i + 1}</span><span class="t">${esc(s)}</span></li>`).join("")}</ol>`;
    },

    caseDetail(c) {
      return `<div class="case-body">
        <div class="case-meta"><span class="kind kind-${c.kind.toLowerCase().replace(/\s+/g, "-")}">${esc(c.kind)}</span><span class="sector">${esc(c.sector)}</span></div>
        <h3>${esc(c.title)}</h3>
        <div class="chips">${PF.chips(c.stack)}</div>
        <div class="case-cols">
          <section><h4>Problem</h4><p>${esc(c.problem)}</p></section>
          <section><h4>Approach</h4><p>${esc(c.approach)}</p></section>
          <section><h4>Delivery</h4><p>${esc(c.delivery)}</p></section>
        </div>
        <h4>Architecture flow</h4>
        ${PF.flow(c.flow)}
        <h4>Outcome</h4>
        <ul class="outcomes">${c.outcomes.map((o) => `<li>${esc(o)}</li>`).join("")}</ul>
      </div>`;
    },

    expertise() {
      return D.expertise.map((g, i) => `<div class="card exp reveal" style="--i:${i}">
        <div class="exp-head"><h3>${esc(g.group)}</h3><span class="lvl lvl-${g.level}">${g.level === "core" ? "Core" : "Working"}</span></div>
        <div class="chips">${PF.chips(g.items)}</div></div>`).join("");
    },

    timeline() {
      return D.experience.map((e) => `<div class="tl-item reveal"><div class="tl-dot"></div><div class="tl-card card">
        <div class="tl-top"><h3>${esc(e.role)} <span class="at">@ ${esc(e.org)}</span></h3><span class="period">${esc(e.period)}</span></div>
        <ul>${e.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul></div></div>`).join("");
    },

    education() {
      return D.education.map((e, i) => `<div class="card edu reveal" style="--i:${i}"><h3>${esc(e.title)}</h3><p>${esc(e.where)}</p><span class="period">${esc(e.when)}</span></div>`).join("");
    },

    deploy() {
      return `<div class="deploy">${D.deployStages.map((s, i) => `<div class="stage reveal" style="--i:${i}">
        <span class="stage-n">${i + 1}</span><h4>${esc(s.name)}</h4><b>${esc(s.tool)}</b><small>${esc(s.detail)}</small></div>`).join('<div class="pipe"><i></i></div>')}</div>`;
    },

    stats() {
      return D.stats.map((s) => `<div class="stat"><div class="num"><span data-count="${s.value}">0</span><em>${esc(s.suffix)}</em></div><div class="lab">${esc(s.label)}</div></div>`).join("");
    },

    spotlight() {
      return D.spotlight.map((t) => `<span class="spot">${esc(t)}</span>`).join("");
    },

    contact() {
      return `<a class="btn primary" href="mailto:${D.email}">${esc(D.email)}</a>
        <a class="btn" href="${D.linkedin}" target="_blank" rel="noopener">LinkedIn</a>
        <a class="btn" href="${D.github}" target="_blank" rel="noopener">GitHub</a>
        <a class="btn" href="${D.resume}" download>Download resume</a>`;
    },

    put(sel, html) { const el = $(sel); if (el) el.innerHTML = html; return el; },

    /* Behaviours */
    reveal() {
      const els = $$(".reveal");
      if (!("IntersectionObserver" in window)) return els.forEach((e) => e.classList.add("in"));
      const io = new IntersectionObserver((en) => en.forEach((x) => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), { threshold: 0.12 });
      els.forEach((e) => io.observe(e));
    },

    counters() {
      const run = (el) => {
        const end = parseFloat(el.dataset.count), dur = 1400, t0 = performance.now(), dec = end % 1 ? 1 : 0;
        const tick = (t) => { const p = Math.min((t - t0) / dur, 1), e = 1 - Math.pow(1 - p, 3); el.textContent = (end * e).toFixed(dec); if (p < 1) requestAnimationFrame(tick); };
        requestAnimationFrame(tick);
      };
      const io = new IntersectionObserver((en) => en.forEach((x) => { if (x.isIntersecting) { run(x.target); io.unobserve(x.target); } }), { threshold: 0.6 });
      $$("[data-count]").forEach((e) => io.observe(e));
    },

    typewriter(el, words, speed = 70, pause = 1400) {
      if (!el) return; let w = 0, c = 0, del = false;
      const loop = () => {
        const word = words[w];
        el.textContent = word.slice(0, c);
        if (!del && c === word.length) { del = true; return setTimeout(loop, pause); }
        if (del && c === 0) { del = false; w = (w + 1) % words.length; }
        c += del ? -1 : 1;
        setTimeout(loop, del ? speed / 2 : speed);
      };
      loop();
    },

    tilt(sel, max = 6) {
      $$(sel).forEach((el) => {
        el.addEventListener("pointermove", (e) => {
          const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
          el.style.transform = `perspective(700px) rotateX(${(-y * max).toFixed(2)}deg) rotateY(${(x * max).toFixed(2)}deg) translateY(-2px)`;
        });
        el.addEventListener("pointerleave", () => (el.style.transform = ""));
      });
    },

    spy(linkSel) {
      const links = $$(linkSel), map = new Map(links.map((a) => [a.getAttribute("href").slice(1), a]));
      const io = new IntersectionObserver((en) => en.forEach((x) => { if (x.isIntersecting) { links.forEach((l) => l.classList.remove("active")); map.get(x.target.id)?.classList.add("active"); } }), { rootMargin: "-45% 0px -50% 0px" });
      map.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
    },

    filter(barSel, gridSel) {
      const tags = ["All", ...new Set(D.projects.map((p) => p.tag))];
      const bar = $(barSel); if (!bar) return;
      bar.innerHTML = tags.map((t, i) => `<button class="fbtn${i ? "" : " active"}" data-t="${esc(t)}">${esc(t)}</button>`).join("");
      bar.addEventListener("click", (e) => {
        const b = e.target.closest(".fbtn"); if (!b) return;
        $$(".fbtn", bar).forEach((x) => x.classList.remove("active")); b.classList.add("active");
        $$(".project", $(gridSel)).forEach((c) => c.classList.toggle("hide", b.dataset.t !== "All" && c.dataset.tag !== b.dataset.t));
      });
    },

    common() {
      document.title = `${D.name} | ${D.role}`;
      $$("[data-bind='name']").forEach((e) => (e.textContent = D.name));
      $$("[data-bind='role']").forEach((e) => (e.textContent = D.role));
      $$("[data-bind='tagline']").forEach((e) => (e.textContent = D.tagline));
      $$("[data-bind='location']").forEach((e) => (e.textContent = D.location));
      $$("[data-bind='about']").forEach((e) => (e.innerHTML = D.about.map((p) => `<p>${esc(p)}</p>`).join("")));
      $$("[data-bind='year']").forEach((e) => (e.textContent = new Date().getFullYear()));
    }
  };
  window.PF = PF;
})();
