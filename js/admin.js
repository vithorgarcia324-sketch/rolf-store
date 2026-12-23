/* ============================================================
   ROLF · Painel do dono
   - Preenche o select de categorias
   - Lê e comprime a foto
   - Guarda a peça e atualiza a lista
   ============================================================ */

(function () {
  const form       = document.getElementById("addForm");
  const photoInput = document.getElementById("photoInput");
  const dropText   = document.getElementById("dropText");
  const preview    = document.getElementById("preview");
  const nameInput  = document.getElementById("nameInput");
  const priceInput = document.getElementById("priceInput");
  const catInput   = document.getElementById("catInput");
  const listEl     = document.getElementById("adminList");

  let currentImage = "";

  CATEGORIES.forEach(c => {
    const opt = document.createElement("option");
    opt.value = c.id;
    opt.textContent = c.label;
    catInput.appendChild(opt);
  });

  photoInput.addEventListener("change", () => {
    const file = photoInput.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Escolha um ficheiro de imagem válido.");
      photoInput.value = "";
      return;
    }

    dropText.textContent = file.name;

    const reader = new FileReader();
    reader.onload = e => {
      compressImage(e.target.result, 900, 0.82, dataUrl => {
        currentImage = dataUrl;
        preview.src = dataUrl;
        preview.style.display = "block";
      });
    };
    reader.readAsDataURL(file);
  });

  function compressImage(src, maxW, quality, cb) {
    const img = new Image();
    img.onload = () => {
      let { width, height } = img;
      if (width > maxW) {
        height = Math.round(height * (maxW / width));
        width = maxW;
      }
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      canvas.getContext("2d").drawImage(img, 0, 0, width, height);
      cb(canvas.toDataURL("image/jpeg", quality));
    };
    img.src = src;
  }

  form.addEventListener("submit", e => {
    e.preventDefault();

    const name = nameInput.value.trim();
    const price = parseFloat(priceInput.value);
    const category = catInput.value;

    if (!name || isNaN(price) || price < 0) {
      alert("Preencha o nome e um preço válido.");
      return;
    }
    if (!currentImage) {
      alert("Escolha a foto da roupa.");
      return;
    }

    try {
      Store.add({ name, price, category, image: currentImage });
    } catch (err) {
      alert("Não foi possível guardar (armazenamento cheio). Tente uma foto menor.");
      console.error(err);
      return;
    }

    resetForm();
    renderList();
  });

  form.addEventListener("reset", () => {
    currentImage = "";
    preview.style.display = "none";
    preview.src = "";
    dropText.textContent = "Clique para escolher uma foto";
  });

  function resetForm() {
    form.reset();
    currentImage = "";
    preview.style.display = "none";
    preview.src = "";
    dropText.textContent = "Clique para escolher uma foto";
  }

  function renderList() {
    const items = Store.getAll();
    listEl.innerHTML = "";

    if (!items.length) {
      listEl.innerHTML = `<p style="color:#6b7280">Nenhuma peça no catálogo ainda.</p>`;
      return;
    }

    items.forEach(item => {
      const cat = CATEGORIES.find(c => c.id === item.category);
      const el = document.createElement("div");
      el.className = "admin-item";

      el.innerHTML = `
        ${item.image
          ? `<img src="${item.image}" alt="${escapeHtml(item.name)}">`
          : `<div style="width:64px;height:80px;border-radius:8px;background:#e8eeff;display:flex;align-items:center;justify-content:center;color:#1f4fd8;font-size:.7rem;font-weight:700">Sem foto</div>`}
        <div class="info">
          <strong>${escapeHtml(item.name)}</strong>
          <span>${cat ? cat.label : item.category}</span>
          <div class="p">${Store.formatPrice(item.price)}</div>
        </div>
        <button class="btn btn-danger" data-id="${item.id}">Remover</button>
      `;

      el.querySelector("button").addEventListener("click", () => {
        if (confirm(`Remover "${item.name}" do catálogo?`)) {
          Store.remove(item.id);
          renderList();
        }
      });

      listEl.appendChild(el);
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  renderList();

  window.addEventListener("storage", e => {
    if (e.key === STORE_KEY) renderList();
  });
})();