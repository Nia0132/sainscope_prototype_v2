/**
 * ═══════════════════════════════════════════════════
 * SAINSCOPE — script.js
 * Logika interaktif: content feed, animasi angka,
 * animasi grafik, navigasi, modal, scroll effects
 * ═══════════════════════════════════════════════════
 */

/* ──────────────────────────────────────────────────
   DATA: Konten simulasi feed
────────────────────────────────────────────────── */
const contentData = [
  {
    platform: "youtube",
    topic: "Kesehatan",
    title: "Apakah Vaksin mRNA Mengubah DNA Kita? Penjelasan Ilmiah",
    author: "dr. Tirta Mandira Hudhi",
    views: "1.2 Jt",
    status: "verified",
    statusLabel: "Terverifikasi",
    delay: 0
  },
  {
    platform: "tiktok",
    topic: "Gizi",
    title: "5 Makanan yang Katanya Sehat Tapi Ternyata Tidak — Cek Dulu!",
    author: "@nutritionscience.id",
    views: "4.7 Jt",
    status: "caution",
    statusLabel: "Perlu Dikritisi",
    delay: 0.08
  },
  {
    platform: "instagram",
    topic: "Iklim",
    title: "El Niño 2024 dan Dampaknya pada Ketahanan Pangan Indonesia",
    author: "BMKG Official",
    views: "890 Rb",
    status: "verified",
    statusLabel: "Terverifikasi",
    delay: 0.16
  },
  {
    platform: "x",
    topic: "Biologi",
    title: "Thread: Evolusi Tidak Bisa Menjelaskan Mata — Ini Bukti Salahnya",
    author: "@sains.sesat",
    views: "230 Rb",
    status: "misleading",
    statusLabel: "Menyesatkan",
    delay: 0.24
  },
  {
    platform: "youtube",
    topic: "Fisika",
    title: "Quantum Entanglement: Bisakah Teleportasi Jadi Kenyataan?",
    author: "Prof. Yohanes Surya",
    views: "2.1 Jt",
    status: "verified",
    statusLabel: "Terverifikasi",
    delay: 0.32
  },
  {
    platform: "tiktok",
    topic: "Kimia",
    title: "Bahaya Mencampur Pemutih dan Cuka — Reaksi Kimia Berbahaya",
    author: "@kimia.seru",
    views: "6.3 Jt",
    status: "verified",
    statusLabel: "Terverifikasi",
    delay: 0.4
  },
  {
    platform: "instagram",
    topic: "Teknologi",
    title: "AI Sudah Bisa Menyembuhkan Kanker? Klaim Viral yang Perlu Dicek",
    author: "@techcheck.id",
    views: "1.5 Jt",
    status: "caution",
    statusLabel: "Perlu Dikritisi",
    delay: 0.48
  },
  {
    platform: "x",
    topic: "Kesehatan",
    title: "Minum Air 8 Gelas Sehari: Mitos atau Fakta? Ini Kata Penelitian",
    author: "@medscape_id",
    views: "410 Rb",
    status: "verified",
    statusLabel: "Terverifikasi",
    delay: 0.56
  }
];

/* Platform icon emoji */
const platformIcons = {
  youtube: "▶",
  tiktok: "♪",
  instagram: "◈",
  x: "✕"
};

/* ──────────────────────────────────────────────────
   RENDER: Content Feed
────────────────────────────────────────────────── */
function renderFeed(data) {
  const feed = document.getElementById("contentFeed");
  feed.innerHTML = ""; // Clear existing

  if (data.length === 0) {
    feed.innerHTML = `
      <div style="grid-column:1/-1; text-align:center; padding:60px 0; color:var(--accent-muted);">
        <span style="font-size:2rem">🔍</span>
        <p style="margin-top:12px; font-size:0.95rem;">Tidak ada konten ditemukan.</p>
      </div>`;
    return;
  }

  data.forEach((item, i) => {
    const card = document.createElement("article");
    card.className = "content-card";
    card.style.animationDelay = `${item.delay}s`;
    card.dataset.status = item.status;
    card.dataset.topic = item.topic;

    card.innerHTML = `
      <div class="card-platform-bar ${item.platform}"></div>
      <div class="card-body">
        <div class="card-meta">
          <span class="platform-tag">${platformIcons[item.platform]} ${item.platform}</span>
          <span class="topic-tag">${item.topic}</span>
        </div>
        <h3 class="card-title">${item.title}</h3>
        <p class="card-author">${item.author}</p>
        <div class="card-footer">
          <span class="validation-badge ${item.status}">
            <span class="badge-dot"></span>
            ${item.statusLabel}
          </span>
          <span class="card-views">👁 ${item.views}</span>
        </div>
      </div>`;

    feed.appendChild(card);
  });
}

/* ──────────────────────────────────────────────────
   FILTER: Validasi Status (sidebar)
────────────────────────────────────────────────── */
let activeStatusFilter = "all"; // "all" | "verified" | "caution" | "misleading"
let activeTopicFilter  = "Semua";
let searchQuery        = "";

function getFilteredData() {
  return contentData.filter(item => {
    const matchStatus = activeStatusFilter === "all" || item.status === activeStatusFilter;
    const matchTopic  = activeTopicFilter  === "Semua" || item.topic === activeTopicFilter;
    const matchSearch = searchQuery === "" ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.topic.toLowerCase().includes(searchQuery.toLowerCase());
    return matchStatus && matchTopic && matchSearch;
  });
}

function applyFilters() {
  renderFeed(getFilteredData());
}

/* Sidebar validation filter chips */
document.querySelectorAll(".filter-chip").forEach(chip => {
  chip.addEventListener("click", () => {
    // Toggle: clicking active → reset to "all"
    if (chip.dataset.filter === activeStatusFilter) {
      activeStatusFilter = "all";
      document.querySelectorAll(".filter-chip").forEach(c => c.classList.remove("active-filter"));
    } else {
      activeStatusFilter = chip.dataset.filter;
      document.querySelectorAll(".filter-chip").forEach(c => c.classList.remove("active-filter"));
      chip.classList.add("active-filter");
    }
    applyFilters();
  });
});

/* ──────────────────────────────────────────────────
   FILTER: Topik (topic chips)
────────────────────────────────────────────────── */
document.querySelectorAll(".topic-chip").forEach(chip => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".topic-chip").forEach(c => c.classList.remove("active"));
    chip.classList.add("active");
    activeTopicFilter = chip.textContent;
    applyFilters();
  });
});

/* ──────────────────────────────────────────────────
   SEARCH: Input real-time
────────────────────────────────────────────────── */
const searchInput = document.getElementById("searchInput");
let searchTimeout;

searchInput.addEventListener("input", () => {
  clearTimeout(searchTimeout);
  searchTimeout = setTimeout(() => {
    searchQuery = searchInput.value.trim();
    applyFilters();
  }, 250); // debounce 250ms
});

/* ──────────────────────────────────────────────────
   ANIMASI ANGKA: Count-up effect
   Digunakan pada .big-number dan .stat-number
────────────────────────────────────────────────── */
function animateCounter(el, target, duration = 1800) {
  const start = performance.now();
  const startVal = 0;

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // Easing: ease-out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(startVal + (target - startVal) * eased);
    el.textContent = current.toLocaleString("id-ID");
    if (progress < 1) requestAnimationFrame(update);
  }

  requestAnimationFrame(update);
}

/* Trigger counters when they enter viewport */
function setupCounters() {
  const counterEls = document.querySelectorAll("[data-target]");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.counted) {
        entry.target.dataset.counted = "true";
        const target = parseInt(entry.target.dataset.target, 10);
        animateCounter(entry.target, target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counterEls.forEach(el => observer.observe(el));
}

/* ──────────────────────────────────────────────────
   ANIMASI GRAFIK: Accuracy bars (Lapis 2)
   Triggered by IntersectionObserver
────────────────────────────────────────────────── */
function setupAccuracyBars() {
  const bars = document.querySelectorAll(".acc-bar");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.animated) {
        entry.target.dataset.animated = "true";
        const targetWidth = entry.target.dataset.width + "%";
        // Small delay for stagger effect
        const index = Array.from(bars).indexOf(entry.target);
        setTimeout(() => {
          entry.target.style.width = targetWidth;
        }, index * 120);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.6 });

  bars.forEach(bar => observer.observe(bar));
}

/* ──────────────────────────────────────────────────
   SCROLL ANIMATIONS: fade-up-scroll
────────────────────────────────────────────────── */
function setupScrollAnimations() {
  const els = document.querySelectorAll(".fade-up-scroll");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger children within parent (e.g., arch-layers)
        setTimeout(() => {
          entry.target.classList.add("visible");
        }, 0);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  els.forEach(el => observer.observe(el));
}

/* ──────────────────────────────────────────────────
   STAGGER: arch-layer cards
────────────────────────────────────────────────── */
function setupArchLayerStagger() {
  const layers = document.querySelectorAll(".arch-layer");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.staggered) {
        entry.target.dataset.staggered = "true";
        const layerNum = parseInt(entry.target.dataset.layer || "1", 10);
        setTimeout(() => {
          entry.target.classList.add("visible");
        }, (layerNum - 1) * 150);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  layers.forEach(l => observer.observe(l));
}

/* ──────────────────────────────────────────────────
   SIDEBAR: Mobile toggle
────────────────────────────────────────────────── */
const sidebar   = document.getElementById("sidebar");
const hamburger = document.getElementById("hamburger");

hamburger.addEventListener("click", () => {
  sidebar.classList.toggle("open");
});

// Close sidebar when clicking outside (mobile)
document.addEventListener("click", (e) => {
  if (
    !sidebar.contains(e.target) &&
    !hamburger.contains(e.target) &&
    sidebar.classList.contains("open")
  ) {
    sidebar.classList.remove("open");
  }
});

/* ──────────────────────────────────────────────────
   SIDEBAR: Nav item active state + page simulation
────────────────────────────────────────────────── */
document.querySelectorAll(".nav-item[data-page]").forEach(item => {
  item.addEventListener("click", (e) => {
    e.preventDefault();
    document.querySelectorAll(".nav-item").forEach(n => n.classList.remove("active"));
    item.classList.add("active");

    // Scroll to relevant section
    const page = item.dataset.page;
    if (page === "beranda") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (page === "telusuri") {
      document.getElementById("contentFeed").scrollIntoView({ behavior: "smooth" });
    } else if (page === "komunitas") {
      openModal();
    } else if (page === "lapor") {
      showToast("⚑ Fitur laporan konten akan segera hadir.");
    }
  });
});

/* ──────────────────────────────────────────────────
   MODAL: Gabung sebagai Science Communicator
────────────────────────────────────────────────── */
const joinModal  = document.getElementById("joinModal");
const joinBtn    = document.getElementById("joinBtn");
const modalClose = document.getElementById("modalClose");

function openModal()  { joinModal.classList.add("visible"); }
function closeModal() { joinModal.classList.remove("visible"); }

joinBtn.addEventListener("click", openModal);
modalClose.addEventListener("click", closeModal);

joinModal.addEventListener("click", (e) => {
  if (e.target === joinModal) closeModal();
});

// Intercept form submit in modal
const modalForm = joinModal.querySelector(".modal-form");
modalForm.querySelector(".btn-primary").addEventListener("click", () => {
  showToast("✓ Pendaftaran diterima! Kami akan menghubungi Anda.");
  closeModal();
});

/* ──────────────────────────────────────────────────
   TOAST: Simple notification
────────────────────────────────────────────────── */
function showToast(message) {
  // Remove existing toast
  const existing = document.querySelector(".toast");
  if (existing) existing.remove();

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  toast.style.cssText = `
    position: fixed;
    bottom: 32px;
    left: 50%;
    transform: translateX(-50%) translateY(20px);
    background: var(--accent-ink);
    color: var(--cream-50);
    padding: 12px 24px;
    border-radius: 50px;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.9rem;
    font-weight: 500;
    box-shadow: 0 8px 32px rgba(44,31,14,0.3);
    z-index: 1000;
    opacity: 0;
    transition: opacity 0.3s, transform 0.3s;
    pointer-events: none;
  `;
  document.body.appendChild(toast);

  // Animate in
  requestAnimationFrame(() => {
    toast.style.opacity = "1";
    toast.style.transform = "translateX(-50%) translateY(0)";
  });

  // Animate out after 3s
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(-50%) translateY(20px)";
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

/* ──────────────────────────────────────────────────
   CARD CLICK: Simulate detail view
────────────────────────────────────────────────── */
document.getElementById("contentFeed").addEventListener("click", (e) => {
  const card = e.target.closest(".content-card");
  if (!card) return;
  const title = card.querySelector(".card-title").textContent;
  showToast(`📋 Membuka: "${title.substring(0, 40)}…"`);
});

/* ──────────────────────────────────────────────────
   CONNECTOR ANIMATION: draw line on scroll
────────────────────────────────────────────────── */
function setupConnectors() {
  const connectors = document.querySelectorAll(".connector-line");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.transition = "height 0.6s cubic-bezier(0.22,1,0.36,1)";
        entry.target.style.height = "24px";
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  connectors.forEach(c => {
    c.style.height = "0";
    observer.observe(c);
  });
}

/* ──────────────────────────────────────────────────
   KEYBOARD SHORTCUTS
────────────────────────────────────────────────── */
document.addEventListener("keydown", (e) => {
  // "/" focuses search
  if (e.key === "/" && document.activeElement !== searchInput) {
    e.preventDefault();
    searchInput.focus();
    searchInput.select();
  }
  // Escape closes modal or clears search
  if (e.key === "Escape") {
    if (joinModal.classList.contains("visible")) {
      closeModal();
    } else if (searchInput === document.activeElement) {
      searchInput.blur();
    }
  }
});

/* ──────────────────────────────────────────────────
   INIT: Run everything on DOM ready
────────────────────────────────────────────────── */
document.addEventListener("DOMContentLoaded", () => {
  // 1. Render initial feed
  renderFeed(contentData);

  // 2. Counter animations (sidebar + hero stats)
  setupCounters();

  // 3. Accuracy bar chart animation
  setupAccuracyBars();

  // 4. Scroll-triggered fade-up
  setupScrollAnimations();

  // 5. Architecture layer stagger
  setupArchLayerStagger();

  // 6. Connector line draw
  setupConnectors();

  // 7. Hint toast on first load
  setTimeout(() => {
    showToast("💡 Tekan / untuk mencari konten sains");
  }, 2500);
});
