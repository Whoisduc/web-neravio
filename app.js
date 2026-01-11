// app.js — Tailwind Version (Full, Compatible)

/* =========================
   HELPERS
========================= */
const $ = (q, el = document) => el.querySelector(q);
const $$ = (q, el = document) => [...el.querySelectorAll(q)];

/* =========================
   TOAST
========================= */
function toast(msg, ms = 2200) {
  const t = $("#toast");
  const tx = $("#toastText");
  if (!t || !tx) return;

  tx.textContent = msg;
  t.classList.remove("hidden");

  clearTimeout(toast._tm);
  toast._tm = setTimeout(() => {
    t.classList.add("hidden");
  }, ms);
}

/* =========================
   DATE FORMAT
========================= */
function formatIDDate(date) {
  try {
    return new Intl.DateTimeFormat("id-ID", {
      weekday: "long",
      day: "2-digit",
      month: "long",
      year: "numeric",
    }).format(date);
  } catch {
    return date.toDateString();
  }
}

/* =========================
   COPY TEXT
========================= */
async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    toast("Tersalin.");
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
    toast("Tersalin.");
  }
}

/* =========================
   DATA: TEMPLATE LIST
========================= */
const TEMPLATES = [
  {
    id: "wedding-aurora",
    title: "Wedding — Aurora",
    category: "Undangan",
    tag: "Premium",
    desc: "Elegan, interaktif, cocok untuk undangan modern. Placeholder foto siap ganti.",
    demoUrl: "https://classc23.vercel.app/",
    thumbnail: "assets/thumbs/wedding-aurora.jpg",
  },
  {
    id: "landing-nebula",
    title: "Landing — Nebula",
    category: "Landing Page",
    tag: "Fast",
    desc: "Landing page clean untuk bisnis/jasa. Fokus CTA dan conversion.",
    demoUrl: "https://YOUR-VERCEL-LINK.vercel.app",
    thumbnail: "",
  },
  {
    id: "portfolio-slate",
    title: "Portfolio — Slate",
    category: "Portfolio",
    tag: "Minimal",
    desc: "Portofolio elegan untuk personal brand / agency kecil.",
    demoUrl: "https://YOUR-VERCEL-LINK.vercel.app",
    thumbnail: "",
  },
  {
    id: "catalog-olive",
    title: "Catalog — Olive",
    category: "Katalog",
    tag: "Grid",
    desc: "Template katalog produk sederhana dengan highlight fitur.",
    demoUrl: "https://YOUR-VERCEL-LINK.vercel.app",
    thumbnail: "",
  },
  {
    id: "catalog-olive",
    title: "Catalog — Olive",
    category: "Katalog",
    tag: "Grid",
    desc: "Template katalog produk sederhana dengan highlight fitur.",
    demoUrl: "https://YOUR-VERCEL-LINK.vercel.app",
    thumbnail: "",
  },
]; 


/* =========================
   THEME (Tailwind Dark Mode)
========================= */
function initTheme() {
  const saved = localStorage.getItem("neravio_theme");
  if (saved === "light") {
    document.documentElement.classList.remove("dark");
  } else {
    document.documentElement.classList.add("dark");
  }
}

function toggleTheme() {
  const html = document.documentElement;
  const isDark = html.classList.contains("dark");

  if (isDark) {
    html.classList.remove("dark");
    localStorage.setItem("neravio_theme", "light");
    toast("Tema: Terang");
  } else {
    html.classList.add("dark");
    localStorage.setItem("neravio_theme", "dark");
    toast("Tema: Gelap");
  }
}

/* =========================
   UTIL
========================= */
function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function uniqueCategories(list) {
  return [...new Set(list.map((x) => x.category))].sort((a, b) =>
    a.localeCompare(b)
  );
}

function getThumbnail(t) {
  return t.thumbnail
    ? t.thumbnail
    : `https://image.thum.io/get/width/1200/${t.demoUrl}`;
}

/* =========================
   RENDER CATEGORY
========================= */
function renderCategoryOptions() {
  const select = $("#categorySelect");
  if (!select) return;

  const cats = uniqueCategories(TEMPLATES);
  select.innerHTML =
    `<option value="all">Semua Kategori</option>` +
    cats
      .map(
        (c) =>
          `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`
      )
      .join("");
}

/* =========================
   CARD HTML
========================= */
function cardHTML(t) {
  const host = (() => {
    try {
      return new URL(t.demoUrl).host;
    } catch {
      return "vercel.app";
    }
  })();

  const thumbStyle = t.thumbnail
    ? `style="background-image:url('${encodeURI(t.thumbnail)}')"`
    : "";

  return `
    <article class="rounded-3xl border border-white/10 bg-white/5 overflow-hidden">
      <div class="border-b border-white/10 p-4">
        <div class="rounded-xl border border-white/10 overflow-hidden bg-black/30">
          <div class="flex items-center gap-2 px-3 py-2 border-b border-white/10 text-xs text-white/60">
            <span class="w-2.5 h-2.5 rounded-full border border-white/20"></span>
            <span class="w-2.5 h-2.5 rounded-full border border-white/20"></span>
            <span class="w-2.5 h-2.5 rounded-full border border-white/20"></span>
            <span class="ml-2 truncate">${escapeHtml(host)}</span>
          </div>
          <div class="relative aspect-[16/10] bg-gradient-to-br from-white/10 to-white/5">
            <div class="absolute inset-0 bg-cover bg-center opacity-90" ${thumbStyle}></div>
            <span class="absolute left-3 bottom-3 text-xs px-3 py-1 rounded-full border border-white/20 bg-black/50 backdrop-blur">
              ${escapeHtml(t.category)} • ${escapeHtml(t.tag)}
            </span>
          </div>
        </div>
      </div>

      <div class="p-4">
        <h3 class="font-bold text-lg">${escapeHtml(t.title)}</h3>
        <div class="flex gap-2 mt-2 text-xs text-white/60">
          <span class="px-3 py-1 rounded-full border border-white/20">${escapeHtml(t.category)}</span>
          <span class="px-3 py-1 rounded-full border border-white/20">${escapeHtml(t.tag)}</span>
        </div>
        <p class="mt-3 text-white/60 leading-relaxed">
          ${escapeHtml(t.desc)}
        </p>
      </div>

      <div class="p-4 pt-0 flex flex-wrap gap-2">
        <a href="${escapeHtml(
          t.demoUrl
        )}" target="_blank" rel="noopener"
          class="px-4 py-2 rounded-full border border-white/30 bg-white/10 font-bold">
          Buka Demo
        </a>
        <button data-detail="${escapeHtml(
          t.id
        )}" class="px-4 py-2 rounded-full border border-white/20">
          Detail
        </button>
        <button data-copy="${escapeHtml(
          t.demoUrl
        )}" class="px-4 py-2 rounded-full border border-white/20">
          Salin
        </button>
      </div>
    </article>
  `;
}

/* =========================
   FILTER + RENDER
========================= */
function applyFilters() {
  const q = ($("#searchInput")?.value || "").trim().toLowerCase();
  const cat = $("#categorySelect")?.value || "all";

  return TEMPLATES.filter((t) => {
    const matchQ =
      !q ||
      t.title.toLowerCase().includes(q) ||
      t.category.toLowerCase().includes(q) ||
      t.tag.toLowerCase().includes(q) ||
      t.desc.toLowerCase().includes(q);

    const matchCat = cat === "all" ? true : t.category === cat;
    return matchQ && matchCat;
  });
}

function render() {
  const list = applyFilters();
  $("#statCount").textContent = String(TEMPLATES.length);

  const grid = $("#grid");
  if (!grid) return;

  if (list.length === 0) {
    grid.innerHTML =
      `<div class="p-6 rounded-3xl border border-white/10 text-white/60">
        Tidak ada template yang cocok. Coba kata kunci lain.
       </div>`;
    return;
  }

  grid.innerHTML = list.map(cardHTML).join("");
}

/* =========================
   MODAL
========================= */
function openModal(t) {
  $("#modalTitle").textContent = t.title;
  $("#modalCat").textContent = t.category;
  $("#modalTag").textContent = t.tag;
  $("#modalDesc").textContent = t.desc;

  const demo = $("#modalDemo");
  demo.href = t.demoUrl;

  $("#modalCopy").onclick = () => copyText(t.demoUrl);

  const modalThumb = $("#modalThumb");
  if (modalThumb) {
    const thumb = getThumbnail(t);
    modalThumb.innerHTML = `
      <div class="w-full h-full bg-cover bg-center"
        style="background-image:url('${encodeURI(thumb)}')">
      </div>`;
}
  
  $("#modal").classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  $("#modal").classList.add("hidden");
  $("#modalThumb") && ($("#modalThumb").innerHTML = "");
  document.body.style.overflow = "auto";
}

/* =========================
   BOOT
========================= */
document.addEventListener("DOMContentLoaded", () => {
  initTheme();

  $("#todayLabel").textContent = formatIDDate(new Date());
  $("#yearNow").textContent = String(new Date().getFullYear());

  renderCategoryOptions();
  render();

  $("#btnTheme")?.addEventListener("click", toggleTheme);
  $("#btnCopySite")?.addEventListener("click", () =>
    copyText(window.location.href)
  );
  $("#btnBackTop")?.addEventListener("click", () =>
    window.scrollTo({ top: 0, behavior: "smooth" })
  );
  $("#btnScrollHow")?.addEventListener("click", () =>
    $("#how")?.scrollIntoView({ behavior: "smooth" })
  );

  $("#btnShuffle")?.addEventListener("click", () => {
    for (let i = TEMPLATES.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [TEMPLATES[i], TEMPLATES[j]] = [TEMPLATES[j], TEMPLATES[i]];
    }
    render();
    toast("Diacak.");
  });

  $("#btnContact")?.addEventListener("click", () => {
    toast("Isi tombol kontak: WA / IG / Email kamu di app.js");
  });

  $("#searchInput")?.addEventListener("input", render);
  $("#categorySelect")?.addEventListener("change", render);

  document.addEventListener("click", (e) => {
    const detail = e.target.closest("[data-detail]");
    if (detail) {
      const t = TEMPLATES.find((x) => x.id === detail.dataset.detail);
      if (t) openModal(t);
      return;
    }

    const copy = e.target.closest("[data-copy]");
    if (copy) {
      copyText(copy.dataset.copy);
      return;
    }

    if (e.target.closest("[data-close-modal]")) {
      closeModal();
    }
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !$("#modal").classList.contains("hidden")) {
      closeModal();
    }
  });
});
