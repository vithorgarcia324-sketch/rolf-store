/* ============================================================
   ROLF · Catálogo público
   Lê as peças do Store e desenha uma secção por categoria.
   ============================================================ */

(function () {
  const catalogEl = document.getElementById("catalog");
  const catsNavEl = document.getElementById("catsNav");
  document.getElementById("year").textContent = new Date().getFullYear();

  function render() {
    const items = Store.getAll();
    catalogEl.innerHTML = "";
    catsNavEl.innerHTML = "";

    if (!items.length) {
      catalogEl.innerHTML = `
        <div class="empty">
          <h2>Ainda não há peças no catálogo</h2>
          <p>O dono pode adicionar produtos no painel.</p>
        </div>`;
      return;
    }

    const grouped = {};
    CATEGORIES.forEach(c => (grouped[c.id] = []));
    items.forEach(it => {
      if (!grouped[it.category]) grouped[it.category] = [];
      grouped[it.category].push(it);
    });

    CATEGORIES.forEach(c => {
      if (!grouped[c.id].length) return;
      const a = document.createElement("a");
      a.href = "#cat-" + c.id;
      a.textContent = c.label;
      catsNavEl.appendChild(a);
    });

    CATEGORIES.forEach(c => {
      const list = grouped[c.id];
      if (!list.length) return;

      const section = document.createElement("section");
      section.className = "category";
      section.id = "cat-" + c.id;

      const head = document.createElement("div");
      head.className = "category-head";
      head.innerHTML = `
        <h2>${c.label}</h2>
        <span class="count">${list.length} ${list.length === 1 ? "peça" : "peças"}</span>`;
      section.appendChild(head);

      const grid = document.createElement("div");
      grid.className = "grid";

      list.forEach(item => {
        const card = document.createElement("article");
        card.className = "card";

        const img = item.image
          ? `<img class="card-img" src="${item.image}" alt="${escapeHtml(item.name)}" loading="lazy">`
          : `<div class="card-img" style="display:flex;align-items:center;justify-content:center;color:#1f4fd8;font-weight:700;font-size:.85rem">Sem foto</div>`;

        card.innerHTML = `
          ${img}
          <div class="card-body">
            <h3>${escapeHtml(item.name)}</h3>
            <div class="price">${Store.formatPrice(item.price)}</div>
          </div>`;
        grid.appendChild(card);
      });

      section.appendChild(grid);
      catalogEl.appendChild(section);
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  render();

  window.addEventListener("storage", e => {
    if (e.key === STORE_KEY) render();
  });
})();