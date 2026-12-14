(function () {
  const { D, $, $$, esc } = PF;
  PF.common();
  $("#resumeBtn").href = D.resume;
  PF.put("#stats", PF.stats());
  $("#ticker").innerHTML = PF.spotlight() + PF.spotlight();
  PF.put("#expertiseGrid", PF.expertise());
  PF.put("#timeline", PF.timeline());
  PF.put("#edu", PF.education());
  PF.put("#deployFlow", PF.deploy());
  PF.put("#contactBtns", PF.contact());
  PF.put("#projectGrid", D.projects.map(PF.projectCard).join(""));
  PF.filter("#filters", "#projectGrid");

  // accordion case studies
  $("#caseAcc").innerHTML = D.caseStudies.map((c, i) => `<div class="row reveal" style="--i:${i}">
    <button class="row-h" aria-expanded="false">
      <span class="row-n">${String(i + 1).padStart(2, "0")}</span>
      <span class="row-t">${esc(c.title)}<small>${esc(c.sector)} · ${esc(c.stack.slice(0, 4).join(", "))}</small></span>
      <span class="kind kind-${c.kind.toLowerCase().replace(/\s+/g, "-")}">${esc(c.kind)}</span>
      <span class="row-ic">+</span></button>
    <div class="row-b"><div>${PF.caseDetail(c)}</div></div></div>`).join("");
  $("#caseAcc").addEventListener("click", (e) => {
    const h = e.target.closest(".row-h"); if (!h) return;
    const row = h.parentElement, open = !row.classList.contains("open");
    $$(".row", $("#caseAcc")).forEach((r) => { r.classList.remove("open"); r.firstElementChild.setAttribute("aria-expanded", "false"); });
    if (open) { row.classList.add("open"); h.setAttribute("aria-expanded", "true"); }
  });
  $(".row-h", $("#caseAcc")).click(); // first one open by default

  PF.typewriter($("#typed"), D.roles, 65, 1500);
  PF.reveal(); PF.counters(); PF.spy("#nav a"); PF.tilt(".project", 3);

  const bar = $("#progress");
  addEventListener("scroll", () => { const h = document.documentElement; bar.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100 + "%"; }, { passive: true });
})();
