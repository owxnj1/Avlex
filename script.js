/* ===== Matrix Rain Background ===== */
(function initMatrix() {
  const canvas = document.getElementById("matrix-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const chars = "01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン";
  let columns;
  let drops;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    columns = Math.floor(canvas.width / 14);
    drops = Array(columns).fill(1);
  }

  function draw() {
    ctx.fillStyle = "rgba(5, 5, 8, 0.05)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#00ff88";
    ctx.font = "14px JetBrains Mono, monospace";

    for (let i = 0; i < drops.length; i++) {
      const char = chars[Math.floor(Math.random() * chars.length)];
      ctx.fillText(char, i * 14, drops[i] * 14);
      if (drops[i] * 14 > canvas.height && Math.random() > 0.975) {
        drops[i] = 0;
      }
      drops[i]++;
    }
  }

  resize();
  window.addEventListener("resize", resize);
  setInterval(draw, 50);
})();

/* ===== Cursor Glow ===== */
(function initCursorGlow() {
  const glow = document.getElementById("cursor-glow");
  if (!glow || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  document.addEventListener("mousemove", (e) => {
    glow.style.left = e.clientX + "px";
    glow.style.top = e.clientY + "px";
  });
})();

/* ===== Header Scroll ===== */
const header = document.getElementById("header");
window.addEventListener("scroll", () => {
  header?.classList.toggle("scrolled", window.scrollY > 50);
});

/* ===== Mobile Nav ===== */
const navToggle = document.getElementById("nav-toggle");
const navLinks = document.getElementById("nav-links");

navToggle?.addEventListener("click", () => {
  const open = navLinks?.classList.toggle("open");
  navToggle.classList.toggle("active");
  navToggle.setAttribute("aria-expanded", open ? "true" : "false");
});

navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle?.classList.remove("active");
    navToggle?.setAttribute("aria-expanded", "false");
  });
});

/* ===== Terminal Typing ===== */
(function initTyping() {
  const line = document.getElementById("typing-line");
  if (!line) return;
  const text = "Portfolio loaded successfully. Welcome.";
  let i = 0;

  function type() {
    if (i < text.length) {
      line.textContent = text.slice(0, i + 1);
      i++;
      setTimeout(type, 60);
    }
  }

  setTimeout(type, 1200);
})();

/* ===== Reveal on Scroll ===== */
const revealEls = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
);

revealEls.forEach((el) => revealObserver.observe(el));

/* ===== Counter Animation ===== */
function animateCounters() {
  document.querySelectorAll(".stat-value[data-count]").forEach((el) => {
    const target = parseInt(el.dataset.count, 10);
    const duration = 2000;
    const start = performance.now();

    function update(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target);
      if (progress < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
  });
}

const statsObserver = new IntersectionObserver(
  (entries) => {
    if (entries[0].isIntersecting) {
      animateCounters();
      statsObserver.disconnect();
    }
  },
  { threshold: 0.5 }
);

const heroStats = document.querySelector(".hero-stats");
if (heroStats) statsObserver.observe(heroStats);

/* ===== Render Projects ===== */
const projectsGrid = document.getElementById("projects-grid");
const categoryLabels = {
  offensive: "Offensive",
  defensive: "Defensive",
  research: "Research",
};

function renderProjects(filter = "all") {
  if (!projectsGrid || typeof PROJECTS === "undefined") return;

  projectsGrid.innerHTML = "";

  const filtered =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  filtered.forEach((project, index) => {
    const card = document.createElement("article");
    card.className = "project-card reveal";
    card.dataset.id = project.id;
    card.style.transitionDelay = `${(index % 6) * 0.08}s`;
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `View details for ${project.title}`);

    card.innerHTML = `
      <div class="project-icon">${project.icon}</div>
      <h3>${project.title}</h3>
      <p class="short-desc">${project.shortDesc}</p>
      <div class="project-tags">
        ${project.tags.map((t) => `<span>${t}</span>`).join("")}
      </div>
      <div class="project-meta">
        <span class="project-category">${categoryLabels[project.category] || project.category}</span>
        <span class="project-cta">View details →</span>
      </div>
    `;

    card.addEventListener("click", () => openModal(project));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(project);
      }
    });

    projectsGrid.appendChild(card);
    revealObserver.observe(card);
  });
}

renderProjects();

/* ===== Project Filters ===== */
document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProjects(btn.dataset.filter);
  });
});

/* ===== Project Modal ===== */
const modalOverlay = document.getElementById("modal-overlay");
const modalContent = document.getElementById("modal-content");
const modalClose = document.getElementById("modal-close");

function openModal(project) {
  if (!modalOverlay || !modalContent) return;

  modalContent.innerHTML = `
    <div class="modal-header">
      <div class="modal-icon">${project.icon}</div>
      <h2 id="modal-title">${project.title}</h2>
      <p style="color: var(--text-muted); font-size: 0.9rem;">${project.year} · ${categoryLabels[project.category]}</p>
      <div class="modal-tags">
        ${project.tags.map((t) => `<span>${t}</span>`).join("")}
      </div>
    </div>
    <div class="modal-section">
      <h3>Overview</h3>
      <p>${project.overview}</p>
    </div>
    <div class="modal-section">
      <h3>Challenge</h3>
      <p>${project.challenge}</p>
    </div>
    <div class="modal-section">
      <h3>Approach</h3>
      <ul>
        ${project.approach.map((item) => `<li>${item}</li>`).join("")}
      </ul>
    </div>
    <div class="modal-section modal-outcomes">
      <h3>Outcomes</h3>
      <ul>
        ${project.outcomes.map((item) => `<li>${item}</li>`).join("")}
      </ul>
    </div>
    <div class="modal-links">
      ${project.links.repo ? `<a href="${project.links.repo}" target="_blank" rel="noopener noreferrer">View Repository</a>` : ""}
      ${project.links.demo && project.links.demo !== "#" ? `<a href="${project.links.demo}" target="_blank" rel="noopener noreferrer">Live Demo</a>` : ""}
    </div>
  `;

  modalOverlay.classList.add("active");
  modalOverlay.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  modalClose?.focus();
}

function closeModal() {
  modalOverlay?.classList.remove("active");
  modalOverlay?.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

modalClose?.addEventListener("click", closeModal);
modalOverlay?.addEventListener("click", (e) => {
  if (e.target === modalOverlay) closeModal();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modalOverlay?.classList.contains("active")) {
    closeModal();
  }
});

/* ===== Footer Year ===== */
document.getElementById("year").textContent = new Date().getFullYear();
