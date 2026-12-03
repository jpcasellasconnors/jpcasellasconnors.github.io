// Renders the publication list from publications.js, with theme filter + search.
(function () {
  const list = document.getElementById("pub-list");
  const count = document.getElementById("pub-count");
  const search = document.getElementById("pub-search");
  let theme = "all";

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  function highlightMe(authors) {
    let out = esc(authors);
    ME.forEach((name) => { out = out.split(name).join("<strong>" + name + "</strong>"); });
    return out;
  }

  const GROUPS = [
    { key: "review", label: "Under Review", test: (p) => p.status === "review" },
    { key: "articles", label: "Refereed Articles & Chapters", test: (p) => p.status === "published" && p.type !== "other" },
    { key: "other", label: "Public Scholarship, Letters & Briefs", test: (p) => p.type === "other" },
  ];

  function render() {
    const q = search.value.trim().toLowerCase();
    const matches = PUBLICATIONS.filter((p) =>
      (theme === "all" || p.themes.includes(theme)) &&
      (!q || [p.title, p.venue, p.authors, p.year].join(" ").toLowerCase().includes(q))
    );

    let html = "";
    GROUPS.forEach((g) => {
      const items = matches.filter(g.test);
      if (!items.length) return;
      html += `<h3 class="pub-group">${g.label}</h3><ol class="pubs">`;
      items.forEach((p) => {
        const href = p.doi ? "https://doi.org/" + p.doi : p.url;
        const title = href ? `<a href="${esc(href)}">${esc(p.title)}</a>` : esc(p.title);
        const tag = p.type === "chapter" ? '<span class="pill">Chapter</span>' : "";
        html += `<li class="pub">
          <span class="pub-year">${esc(p.year)}</span>
          <div>
            <p class="pub-title">${title} ${tag}</p>
            <p class="pub-authors">${highlightMe(p.authors)}</p>
            <p class="pub-venue">${esc(p.venue)}</p>
          </div>
        </li>`;
      });
      html += "</ol>";
    });

    list.innerHTML = html || '<p class="muted">No publications match.</p>';
    count.textContent = `Showing ${matches.length} of ${PUBLICATIONS.length}`;
  }

  function setTheme(t) {
    theme = t;
    document.querySelectorAll(".filter").forEach((b) => b.classList.toggle("active", b.dataset.filter === t));
    render();
  }

  document.querySelectorAll(".filter").forEach((b) => b.addEventListener("click", () => setTheme(b.dataset.filter)));
  document.querySelectorAll(".chip").forEach((b) =>
    b.addEventListener("click", () => {
      setTheme(b.dataset.filter);
      document.getElementById("publications").scrollIntoView({ behavior: "smooth" });
    })
  );
  search.addEventListener("input", render);

  document.getElementById("year").textContent = new Date().getFullYear();
  render();
})();
