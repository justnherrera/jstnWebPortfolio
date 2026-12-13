/* JUSTINE PORTFOLIO: UI, interaction, and animation layer.
   No build step required. All content comes from window.PORTFOLIO. */
(() => {
  "use strict";
  const D = window.PORTFOLIO;
  if (!D) {
    return;
  }
  const $ = (s, root = document) => root.querySelector(s),
    $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const coarse = window.matchMedia("(pointer:coarse)");
  const esc = (s) =>
    String(s ?? "").replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  const validLink = (url) =>
    typeof url === "string" && /^https:\/\//i.test(url);
  const rootPrefix = document.body.dataset.page === "case-study" ? "../" : "";
  const asset = (url) => {
    if (!url) return "";
    if (/^https?:/.test(url)) return url;
    return rootPrefix + url;
  };
  const iconText = {
    instagram: "bi bi-instagram",
    facebook: "bi bi-facebook",
    linkedin: "bi bi-linkedin",
  };
  const socials = () =>
    D.socials
      .map(
        (s) =>
          `<a class="social-icon" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer" title="${esc(s.label)}" aria-label="${esc(s.label)}"><i class="${iconText[s.icon] || "bi bi-link-45deg"}" aria-hidden="true"></i></a>`,
      )
      .join("");
  const toast = (msg) => {
    const t = $("#toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => t.classList.remove("show"), 2600);
  };
  function themeInit() {
    document.documentElement.dataset.theme = "dark";
    try {
      localStorage.removeItem("jstn-theme");
    } catch (_) {}
  }
  function preloader() {
    const el = $("#preloader");
    if (!el) return;
    const once = sessionStorage.getItem("jstn-intro-seen");
    let completed = false;
    function finish() {
      if (completed) return;
      completed = true;
      sessionStorage.setItem("jstn-intro-seen", "1");
      el.classList.add("done");
      setTimeout(() => el.remove(), 700);
    }
    if (once || reduce.matches) {
      finish();
      return;
    }
    let value = 0;
    const fill = $("#bootFill"),
      counter = $("#bootPercent");
    const start = performance.now();
    let raf;
    function frame(now) {
      const t = Math.min(1, (now - start) / 2150);
      value = Math.min(100, Math.round((1 - Math.pow(1 - t, 2)) * 100));
      if (fill) fill.style.width = value + "%";
      if (counter) counter.textContent = String(value).padStart(2, "0") + "%";
      if (t < 1) raf = requestAnimationFrame(frame);
      else setTimeout(finish, 420);
    }
    raf = requestAnimationFrame(frame);
    $("#skipIntro")?.addEventListener("click", () => {
      cancelAnimationFrame(raf);
      finish();
    });
    window.addEventListener("load", () => {}, { once: true });
    setTimeout(finish, 4500);
  }
  function navbar() {
    const head = $("#siteHeader"),
      menu = $("#mobileMenu"),
      toggle = $("#menuToggle");
    let lastY = window.scrollY;
    function closeMenu() {
      menu?.classList.remove("open");
      menu?.setAttribute("aria-hidden", "true");
      toggle?.classList.remove("open");
      toggle?.setAttribute("aria-expanded", "false");
      document.body.classList.remove("no-scroll");
    }
    function openMenu() {
      menu?.classList.add("open");
      menu?.setAttribute("aria-hidden", "false");
      toggle?.classList.add("open");
      toggle?.setAttribute("aria-expanded", "true");
      document.body.classList.add("no-scroll");
    }
    toggle?.addEventListener("click", () =>
      menu.classList.contains("open") ? closeMenu() : openMenu(),
    );
    $$(".mobile-menu a").forEach((a) => a.addEventListener("click", closeMenu));
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMenu();
    });
    window.addEventListener(
      "scroll",
      () => {
        const y = window.scrollY;
        head?.classList.toggle(
          "is-hidden",
          y > 160 && y > lastY + 3 && !menu?.classList.contains("open"),
        );
        lastY = y;
        const progress =
          (100 * y) /
          Math.max(
            1,
            document.documentElement.scrollHeight - window.innerHeight,
          );
        const bar = $("#scrollProgress");
        if (bar) bar.style.width = progress + "%";
      },
      { passive: true },
    );
    const sections = $$("main section[id]");
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              $$(".nav-link").forEach((a) =>
                a.classList.toggle(
                  "active",
                  a.getAttribute("href") === "#" + e.target.id,
                ),
              );
            }
          });
        },
        { rootMargin: "-28% 0px -60% 0px" },
      );
      sections.forEach((s) => io.observe(s));
    }
  }
  function reveals() {
    const els = $$(".reveal");
    if (reduce.matches || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            obs.unobserve(e.target);
          }
        }),
      { threshold: 0.08, rootMargin: "0px 0px -35px 0px" },
    );
    els.forEach((el) => obs.observe(el));
  }
  function hero() {
    const set = (s, v) => {
      let e = $(s);
      if (e) e.textContent = v;
    };
    set("#heroEyebrow", D.eyebrow);
    set("#heroName1", D.heroTitle[0]);
    const h2 = $("#heroName2");
    if (h2)
      h2.innerHTML = esc(D.heroTitle[1]) + '<span class="accent">.</span>';
    set("#heroTagline", D.tagline);
    const stats = [
      { v: D.projects.length, t: "PROJECTS" },
      { v: D.skills.length, t: "TECHNOLOGIES" },
      { v: 4, t: "DISCIPLINES" },
    ];
    const box = $("#heroStats");
    if (box)
      box.innerHTML = stats
        .map(
          (s) =>
            `<div class="stat"><strong data-count="${s.v}">0</strong><small>${s.t}</small></div>`,
        )
        .join("");
    const io = new IntersectionObserver((entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          $$("[data-count]", box).forEach((n) =>
            animateCount(n, +n.dataset.count),
          );
          io.disconnect();
        }
      }),
    );
    if (box) io.observe(box);
    const roles = D.roles || [];
    let i = 0,
      letters = roles[0]?.length || 0,
      deleting = false;
    const role = $("#typedRole");
    if (role && roles.length && !reduce.matches) {
      setTimeout(function tick() {
        let word = roles[i];
        role.textContent = word.slice(0, letters);
        if (!deleting && letters < word.length) {
          letters++;
          setTimeout(tick, 58);
        } else if (!deleting) {
          deleting = true;
          setTimeout(tick, 1700);
        } else if (letters > 0) {
          letters--;
          setTimeout(tick, 26);
        } else {
          deleting = false;
          i = (i + 1) % roles.length;
          setTimeout(tick, 250);
        }
      }, 1800);
    } else if (role) role.textContent = roles[0] || "";
    const code = $("#heroCode");
    const snippet =
      'const justine = {\n  passion: ["hardware", "code"],\n  mindset: "keep building",\n  status: "always learning"\n};';
    if (code) {
      if (reduce.matches) {
        code.textContent = snippet;
      } else {
        let pos = 0;
        const t = setInterval(() => {
          code.textContent = snippet.slice(0, ++pos);
          if (pos >= snippet.length) clearInterval(t);
        }, 31);
      }
    }
    const g = $("#heroPaths");
    if (g) {
      g.innerHTML = Array.from({ length: 32 }, (_, i) => {
        let y = 100 + i * 8;
        return `<path d="M -100 ${y + 150} C 260 ${y - 150}, 480 ${y + 250}, 850 ${y + 40} S 1260 ${y - 90}, 1550 ${y + 70}" style="animation-delay:-${i * 0.7}s" />`;
      }).join("");
    }
    function animateCount(el, to) {
      if (reduce.matches) {
        el.textContent = to;
        return;
      }
      const st = performance.now();
      const step = (now) => {
        let t = Math.min(1, (now - st) / 1050);
        el.textContent = Math.round(to * (1 - (1 - t) ** 3));
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }
  }
  function particles() {
    const canvas = $("#heroCanvas");
    if (!canvas || reduce.matches) return;
    const ctx = canvas.getContext("2d");
    let particles = [],
      w = 0,
      h = 0,
      active = true,
      raf;
    function resize() {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * devicePixelRatio);
      canvas.height = Math.round(h * devicePixelRatio);
      ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
      particles = Array.from(
        { length: Math.min(70, Math.round(w / 18)) },
        (_, i) => ({
          x: (i * 151 + 31) % w,
          y: (i * 79 + 19) % h,
          r: i % 8 === 0 ? 1.8 : 0.85,
          speed: 0.1 + (i % 5) * 0.09,
        }),
      );
    }
    resize();
    window.addEventListener("resize", resize, { passive: true });
    const io = new IntersectionObserver((es) => {
      active = es[0].isIntersecting;
      if (active && !raf) raf = requestAnimationFrame(draw);
    });
    io.observe(canvas);
    function draw() {
      raf = 0;
      if (!active || document.hidden) return;
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.y -= p.speed;
        if (p.y < 0) p.y = h;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(116,231,223,.38)";
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    }
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && active && !raf) raf = requestAnimationFrame(draw);
    });
    raf = requestAnimationFrame(draw);
  }
  function about() {
    const b = $("#aboutBio"),
      x = $("#aboutExtra"),
      h = $("#aboutHighlights");
    if (b) b.textContent = D.bio;
    if (x) x.textContent = D.shortBio;
    if (h)
      h.innerHTML = D.highlights
        .map(
          (a) =>
            `<div class="highlight"><i aria-hidden="true">✳</i><strong>${esc(a.title)}</strong><small>${esc(a.text)}</small></div>`,
        )
        .join("");
    let index = 0,
      startX = 0;
    const stage = $("#galleryStage");
    if (!stage) return;
    function render() {
      const photos = D.gallery;
      stage.innerHTML = photos
        .map((p, i) => ({
          p,
          rank: (i - index + photos.length) % photos.length,
        }))
        .sort((a, b) => b.rank - a.rank)
        .map(
          ({ p, rank }) =>
            `<div class="gallery-card" style="order:${rank}" data-rank="${rank}" ${rank ? 'aria-hidden="true"' : ""}><img src="${asset(p.src)}" alt="${esc(p.alt)}" loading="lazy"></div>`,
        )
        .join("");
      $$(".gallery-card", stage).forEach((card) => {
        const rank = +card.dataset.rank;
        card.style.zIndex = photos.length - rank;
        if (rank === 0) {
          card.style.transform = "translate(0,0) rotate(-2deg)";
          card.style.opacity = "1";
        } else if (rank === 1) {
          card.style.transform = "translate(13px,7px) rotate(4deg) scale(.97)";
          card.style.opacity = ".82";
        } else if (rank === 2) {
          card.style.transform =
            "translate(-10px,11px) rotate(-6deg) scale(.94)";
          card.style.opacity = ".52";
        } else {
          card.style.transform = "scale(.85)";
          card.style.opacity = "0";
        }
      });
      $("#galleryCounter").textContent =
        String(index + 1).padStart(2, "0") +
        " / " +
        String(photos.length).padStart(2, "0");
    }
    const move = (d) => {
      index = (index + d + D.gallery.length) % D.gallery.length;
      render();
    };
    $("#galleryPrev")?.addEventListener("click", () => move(-1));
    $("#galleryNext")?.addEventListener("click", () => move(1));
    stage.addEventListener("pointerdown", (e) => {
      startX = e.clientX;
    });
    stage.addEventListener("pointerup", (e) => {
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 45) move(dx < 0 ? 1 : -1);
    });
    stage.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        move(1);
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        move(-1);
      }
    });
    render();
  }
  function skills() {
    const filters = $("#skillFilters"),
      grid = $("#skillsTiles"),
      ticker = $("#skillsTicker"),
      count = $("#skillsCount");
    if (!grid || !filters) return;
    const categories = ["All", ...new Set(D.skills.map((s) => s.category))];
    const icon = (s) =>
      s.bootstrap
        ? `<i class="bi bi-${esc(s.bootstrap)}" style="color:${esc(s.color || "#77e9ef")}" aria-hidden="true"></i>`
        : s.icon
          ? `<i class="${esc(s.icon)}" aria-hidden="true"></i>`
          : `<i class="bi bi-${s.symbol === "cpu" ? "cpu" : s.symbol === "router" ? "router" : "diagram-3"}" aria-hidden="true"></i>`;
    filters.innerHTML = categories
      .map(
        (c) =>
          `<button class="filter-chip ${c === "All" ? "active" : ""}" data-category="${esc(c)}" aria-pressed="${c === "All"}">${esc(c)}</button>`,
      )
      .join("");
    function draw(category) {
      let list = D.skills.filter(
        (s) => category === "All" || s.category === category,
      );
      count.textContent = String(list.length).padStart(2, "0") + " TOOLS";
      grid.innerHTML = list
        .map(
          (s, i) =>
            `<div class="skill-tile" tabindex="0" style="--tile-index:${i % 10}" title="${esc(s.name)} · ${esc(s.category)}"><span class="skill-tile-icon">${icon(s)}</span><strong>${esc(s.name)}</strong><small>${esc(s.category)}</small></div>`,
        )
        .join("");
      grid.classList.remove("tiles-in");
      void grid.offsetWidth;
      grid.classList.add("tiles-in");
      if (ticker) {
        const items = list.slice(0, 15);
        ticker.innerHTML = [...items, ...items]
          .map(
            (s) =>
              `<span class="ticker-item">${icon(s)} ${esc(s.name)} <span class="ticker-sep">✳</span></span>`,
          )
          .join("");
      }
    }
    draw("All");
    filters.addEventListener("click", (e) => {
      let btn = e.target.closest("[data-category]");
      if (!btn) return;
      filters.querySelectorAll("[data-category]").forEach((b) => {
        let on = b === btn;
        b.classList.toggle("active", on);
        b.setAttribute("aria-pressed", String(on));
      });
      draw(btn.dataset.category);
    });
  }
  function sortedProjects(category = "All") {
    return D.projects
      .filter((p) => category === "All" || p.category === category)
      .sort((a, b) => b.date.localeCompare(a.date));
  }
  let lastTrigger = null,
    activeProject = null;
  function findPortfolioProject(id) {
    return [...D.projects, ...(D.activities || [])].find((p) => p.id === id);
  }
  function projects() {
    const grid = $("#projectGrid"),
      filters = $("#projectFilters"),
      count = $("#projectCount"),
      crumb = $("#folderBreadcrumb");
    if (!grid) return;
    let currentCategory = "All",
      currentFolder = null;
    const categories = ["All", ...new Set(D.projects.map((p) => p.category))];
    filters.innerHTML = categories
      .map(
        (c) =>
          `<button class="explorer-category ${c === "All" ? "active" : ""}" data-category="${esc(c)}" aria-pressed="${c === "All"}"><i class="bi bi-${c === "All" ? "collection" : c === "Web" ? "code-slash" : c === "Data" ? "bar-chart" : c === "IoT" ? "cpu" : "folder"}" aria-hidden="true"></i><span>${esc(c === "All" ? "All Projects" : c)}</span><small>${c === "All" ? D.projects.length : D.projects.filter((p) => p.category === c).length}</small></button>`,
      )
      .join("");
    function folderCard(p, i) {
      const nested = !!p.children?.length;
      return `<button type="button" class="project-folder ${nested ? "folder-nested" : ""}" data-${nested ? "folder" : "project"}="${esc(p.id)}" aria-label="${nested ? "Browse" : "Open"} ${esc(p.title)} ${nested ? "activity folders" : "project details"}" style="--folder-delay:${i * 55}ms"><span class="folder-tab"><i class="bi bi-${nested ? "folder2-open" : "folder-fill"}" aria-hidden="true"></i> ${esc(p.category.toUpperCase())} / ${esc(p.date)}</span><span class="folder-preview"><img src="${asset(p.thumbnail)}" alt="${esc(p.title)} thumbnail" loading="lazy"><span class="folder-open"><i class="bi bi-${nested ? "folder2-open" : "arrow-up-right"}"></i></span></span><span class="folder-info"><span class="folder-title">${esc(p.title)}</span><span class="folder-summary">${esc(p.tagline)}</span><span class="folder-tags">${p.technologies
        .slice(0, 3)
        .map((t) => `<span>${esc(t)}</span>`)
        .join(
          "",
        )}</span><span class="folder-status mono">${nested ? p.children.length + " ACTIVITY FOLDERS" : esc(p.status)} <i class="bi bi-arrow-right" aria-hidden="true"></i></span></span></button>`;
    }
    function draw() {
      const parent = D.projects.find((p) => p.id === currentFolder);
      const ps = parent
        ? (D.activities || [])
            .filter((a) => parent.children.includes(a.id))
            .sort((a, b) => a.title.localeCompare(b.title))
        : sortedProjects(currentCategory);
      grid.innerHTML = ps.map(folderCard).join("");
      if (count)
        count.textContent =
          ps.length + (ps.length === 1 ? " folder" : " folders");
      if (crumb) {
        const categorySlug =
          currentCategory === "All"
            ? "all-projects"
            : currentCategory.toLowerCase().replace(/\s+/g, "-");
        crumb.innerHTML = parent
          ? `<button type="button" class="crumb-back" data-folder-back aria-label="Back to ${esc(categorySlug)}"><i class="bi bi-arrow-left"></i> ${esc(categorySlug)}</button><span class="crumb-separator">/</span><strong>${esc(parent.title)}</strong>`
          : esc(categorySlug);
      }
      const old = $("#projectFolderIntro");
      if (old) old.remove();
      if (parent) {
        const intro = document.createElement("div");
        intro.className = "folder-intro";
        intro.id = "projectFolderIntro";
        intro.innerHTML = `<span class="mono"><i class="bi bi-folder2-open"></i> OPEN DIRECTORY / DATA ANALYTICS</span><h3>${esc(parent.title)}</h3><p>Select an activity below to see its specific analysis, screenshots and downloadable notebook where available.</p>`;
        grid.before(intro);
      }
    }
    draw();
    filters.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-category]");
      if (!btn) return;
      currentCategory = btn.dataset.category;
      currentFolder = null;
      filters.querySelectorAll("[data-category]").forEach((b) => {
        const on = b === btn;
        b.classList.toggle("active", on);
        b.setAttribute("aria-pressed", String(on));
      });
      draw();
    });
    crumb?.addEventListener("click", (e) => {
      if (e.target.closest("[data-folder-back]")) {
        currentFolder = null;
        draw();
        grid.scrollIntoView({
          block: "nearest",
          behavior: reduce.matches ? "instant" : "smooth",
        });
      }
    });
    grid.addEventListener("click", (e) => {
      const folder = e.target.closest("[data-folder]");
      if (folder) {
        currentFolder = folder.dataset.folder;
        draw();
        return;
      }
      const card = e.target.closest("[data-project]");
      if (card) openProject(card.dataset.project, card);
    });
  }
  function openProject(id, trigger) {
    const p = findPortfolioProject(id);
    if (!p) return;
    const outer = $("#projectModal"),
      content = $("#modalContent");
    if (!outer || !content) return;
    activeProject = p;
    lastTrigger = trigger || document.activeElement;
    const images = p.gallery || [];
    const displayImages = images.length ? images : [p.thumbnail];
    content.innerHTML = `<div class="modal-body"><p class="modal-kicker">${esc(p.category)} / ${esc(p.date)} / ${esc(p.status)}</p><h2 id="modalTitle">${esc(p.title)}</h2><p class="modal-sub">${esc(p.tagline)}</p><div class="modal-gallery-frame"><div class="modal-marquee" id="modalMarquee">${[...displayImages, ...displayImages].map((src, i) => `<button data-image="${esc(src)}" aria-label="Enlarge image ${(i % displayImages.length) + 1}"><img src="${asset(src)}" alt="${esc(p.title)} screenshot ${(i % displayImages.length) + 1}" loading="lazy"></button>`).join("")}</div></div><div class="modal-grid"><div class="modal-block"><h3>Overview</h3><p>${esc(p.summary)}</p></div><div class="modal-block"><h3>Problem</h3><p>${esc(p.problem)}</p></div><div class="modal-block"><h3>Solution</h3><p>${esc(p.solution)}</p></div><div class="modal-block"><h3>My role</h3><p>${esc(p.role)}</p></div><div class="modal-block"><h3>Features</h3><ul>${p.features.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div><div class="modal-block"><h3>Results & status</h3><p>${esc(p.results)}</p></div></div><div class="tag-list" style="margin-top:20px">${p.technologies.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div><div class="modal-actions">${validLink(p.live) ? `<a class="button button-primary" href="${esc(p.live)}" target="_blank" rel="noopener noreferrer">Live demo ↗</a>` : ""}${validLink(p.github) ? `<a class="button button-ghost" href="${esc(p.github)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>` : ""}<a class="button button-ghost" href="html/project-case-study-template.html?id=${encodeURIComponent(p.id)}">Full case study ↗</a>${p.source ? `<a class="button button-ghost" href="${asset(p.source)}" download><i class="bi bi-file-earmark-code"></i> Download notebook</a>` : ""}${p.dataset ? `<a class="button button-ghost" href="${asset(p.dataset)}" download><i class="bi bi-database"></i> Download CSV</a>` : ""}</div>${p.placeholderNotes ? `<p class="modal-note">Content note: ${esc(p.placeholderNotes)}</p>` : ""}</div>`;
    outer.classList.add("open");
    outer.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
    $("#modalClose")?.focus();
    const marquee = $("#modalMarquee");
    let down = 0;
    marquee?.addEventListener("pointerdown", (e) => {
      down = e.clientX;
      marquee.classList.add("paused");
    });
    marquee?.addEventListener("pointerup", (e) => {
      if (Math.abs(e.clientX - down) > 25) {
        const offset =
          parseFloat(getComputedStyle(marquee).transform.split(",")[4]) || 0;
        marquee.style.animation = "none";
        marquee.style.transform = `translateX(${offset + (e.clientX - down)}px)`;
      } else {
        const btn = e.target.closest("[data-image]");
        if (btn) openLightbox(btn.dataset.image, p.title);
      }
      marquee.classList.remove("paused");
    });
    marquee?.addEventListener("click", (e) => {
      if (e.detail === 0) {
        const btn = e.target.closest("[data-image]");
        if (btn) openLightbox(btn.dataset.image, p.title);
      }
    });
  }
  function closeProject() {
    const m = $("#projectModal");
    if (!m?.classList.contains("open")) return;
    m.classList.remove("open");
    m.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
    lastTrigger?.focus?.();
  }
  function openLightbox(src, title) {
    const l = $("#lightbox");
    if (!l) return;
    $("#lightboxImage").src = asset(src);
    $("#lightboxImage").alt = title + " enlarged image";
    l.classList.add("open");
    l.setAttribute("aria-hidden", "false");
    $("#lightboxClose")?.focus();
  }
  function closeLightbox() {
    const l = $("#lightbox");
    if (!l?.classList.contains("open")) return;
    l.classList.remove("open");
    l.setAttribute("aria-hidden", "true");
    $("#modalClose")?.focus();
  }
  function modalSetup() {
    const m = $("#projectModal"),
      l = $("#lightbox");
    $("#modalClose")?.addEventListener("click", closeProject);
    m?.addEventListener("click", (e) => {
      if (e.target === m) closeProject();
    });
    $("#lightboxClose")?.addEventListener("click", closeLightbox);
    l?.addEventListener("click", (e) => {
      if (e.target === l) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (l?.classList.contains("open")) closeLightbox();
        else closeProject();
      }
      if (e.key === "Tab") {
        const target = l?.classList.contains("open")
          ? l
          : m?.classList.contains("open")
            ? $(".modal", m)
            : null;
        if (!target) return;
        let focus = $$(
          'a[href],button:not([disabled]),[tabindex="0"]',
          target,
        ).filter((x) => x.offsetParent !== null);
        if (!focus.length) return;
        let first = focus[0],
          last = focus.at(-1);
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }
  function timeline() {
    for (const [id, entries] of [
      ["experienceTimeline", D.experience || []],
      ["educationTimeline", D.education || []],
    ]) {
      const t = $("#" + id);
      if (!t) continue;
      t.classList.add("career-archive");
      t.innerHTML = entries
        .map(
          (x, i) =>
            `<article class="career-entry reveal ${i === 0 ? "career-featured" : ""}"><div class="career-date"><span class="career-number mono">${String(i + 1).padStart(2, "0")}</span><span class="mono">${esc(x.date)}</span></div><div class="career-content"><div class="career-top"><span class="career-type mono"><i class="bi bi-${id === "educationTimeline" ? "mortarboard" : "briefcase"}"></i> ${id === "educationTimeline" ? "ACADEMIC RECORD" : "PROFESSIONAL RECORD"}</span><i class="bi bi-arrow-up-right"></i></div><h3>${esc(x.title)}</h3><strong>${esc(x.org)}</strong><p>${esc(x.details)}</p></div></article>`,
        )
        .join("");
    }
  }

  /* ==========================================
   CERTIFICATIONS - CONTINUOUS CAROUSEL
========================================== */

  function certifications() {
    const viewer = $("#certificateViewer");
    const viewport = $("#certificateViewport");
    const track = $("#certificateTrack");
    const slider = $("#certificateSlider");
    const expandBtn = $("#certificateExpand");

    const lightbox = $("#certificateLightbox");
    const fullImage = $("#certificateFullImage");
    const fullTitle = $("#certificateFullTitle");
    const fullIssuer = $("#certificateFullIssuer");
    const closeBtn = $("#certificateClose");

    const certs = D.certifications || [];

    if (!viewer || !track || !certs.length) return;

    const buildCards = (duplicate = false) => {
      return certs
        .map(
          (cert, index) => `
      <button
        type="button"
        class="certificate-card"
        data-cert="${index}"
        ${duplicate ? 'tabindex="-1"' : ""}
        aria-label="View ${esc(cert.title)}"
      >
        <div class="certificate-image">
          <img
            src="${esc(asset(cert.image))}"
            alt="${esc(cert.title)}"
            loading="lazy"
            draggable="false"
          >
          <span class="certificate-overlay">
            <i class="bi bi-zoom-in"></i>
          </span>
        </div>

        <div class="certificate-details">
          <span class="mono certificate-type">
            ${esc(cert.type)}
          </span>
          <h3>${esc(cert.title)}</h3>
          <p>${esc(cert.issuer)}</p>
        </div>
      </button>
    `,
        )
        .join("");
    };

    track.innerHTML = `
    <div class="certificate-set">
      ${buildCards()}
    </div>
    <div class="certificate-set" aria-hidden="true">
      ${buildCards(true)}
    </div>
  `;

    const firstSet = track.querySelector(".certificate-set");

    let offset = 0;
    let lastTime = 0;
    let frame = null;
    let dragging = false;
    let expanded = false;
    let visible = true;
    let cycleWidth = 1;
    let lastFocused = null;

    const speed = 36; // Pixels per second

    function measure() {
      const gap = parseFloat(getComputedStyle(track).gap) || 0;
      cycleWidth = firstSet.getBoundingClientRect().width + gap;
      cycleWidth = Math.max(1, cycleWidth);
      offset = offset % cycleWidth;
    }

    function draw() {
      track.style.transform = `translate3d(${-offset}px, 0, 0)`;

      if (!dragging) {
        slider.value = Math.round((offset / cycleWidth) * 1000);
      }
    }

    function animate(time) {
      if (!lastTime) lastTime = time;

      const delta = Math.min((time - lastTime) / 1000, 0.05);
      lastTime = time;

      if (!dragging && !expanded && visible && !reduce.matches) {
        offset = (offset + speed * delta) % cycleWidth;
        draw();
      }

      frame = requestAnimationFrame(animate);
    }

    function setDragging(value) {
      dragging = value;
      lastTime = 0;
    }

    // Dragging the slider pauses movement
    slider.addEventListener("pointerdown", () => {
      setDragging(true);
    });

    slider.addEventListener("input", () => {
      setDragging(true);

      offset = (Number(slider.value) / 1000) * cycleWidth;

      draw();
    });

    const stopDragging = () => {
      setDragging(false);
    };

    window.addEventListener("pointerup", stopDragging);
    window.addEventListener("pointercancel", stopDragging);
    slider.addEventListener("change", stopDragging);
    slider.addEventListener("blur", stopDragging);

    // Maximize / minimize all certificates
    expandBtn.addEventListener("click", () => {
      expanded = !expanded;

      viewer.classList.toggle("is-expanded", expanded);

      expandBtn.setAttribute("aria-expanded", String(expanded));

      expandBtn.innerHTML = expanded
        ? '<i class="bi bi-arrows-angle-contract"></i><span>Minimize</span>'
        : '<i class="bi bi-arrows-fullscreen"></i><span>Maximize</span>';

      if (expanded) {
        track.style.transform = "none";
      } else {
        measure();
        draw();
        lastTime = 0;
      }
    });

    // Open full-screen certificate preview
    track.addEventListener("click", (event) => {
      const card = event.target.closest("[data-cert]");
      if (!card || !lightbox) return;

      const cert = certs[Number(card.dataset.cert)];
      if (!cert) return;

      lastFocused = document.activeElement;

      fullImage.src = asset(cert.image);
      fullImage.alt = cert.title;
      fullTitle.textContent = cert.title;
      fullIssuer.textContent = cert.issuer;

      if (!lightbox.open) {
        lightbox.showModal();
      }
    });

    function closePreview() {
      if (lightbox.open) lightbox.close();
      lastFocused?.focus?.();
    }

    closeBtn.addEventListener("click", closePreview);

    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) closePreview();
    });

    // Pause rendering work when section is offscreen
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          visible = entries[0].isIntersecting;
          lastTime = 0;
        },
        { threshold: 0 },
      );

      observer.observe(viewer);
    }

    // Recalculate after resizing and image loading
    const resizeObserver = new ResizeObserver(() => {
      if (!expanded) {
        measure();
        draw();
      }
    });

    resizeObserver.observe(firstSet);

    window.addEventListener("resize", () => {
      if (!expanded) {
        measure();
        draw();
      }
    });

    measure();
    draw();
    frame = requestAnimationFrame(animate);
  }
  function contact() {
    const url =
      "mailto:" +
      D.email +
      "?subject=" +
      encodeURIComponent("Hello Justine — Portfolio Inquiry");
    const a = $("#emailButton");
    if (a) a.href = url;
    const t = $("#emailText");
    if (t) {
      t.textContent = D.email;
      t.href = "mailto:" + D.email;
    }
    $("#copyEmail")?.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(D.email);
        toast("Email address copied!");
      } catch {
        toast(D.email);
      }
    });
    for (const id of ["navSocial", "contactSocial", "footerSocial"]) {
      const el = $("#" + id);
      if (el) el.innerHTML = socials();
    }
    const y = $("#year");
    if (y) y.textContent = new Date().getFullYear();
  }
  function cursor() {
    if (coarse.matches || reduce.matches) return;
    const dot = $("#cursorDot"),
      ring = $("#cursorRing");
    if (!dot || !ring) return;
    document.body.classList.add("cursor-enabled");
    let x = -100,
      y = -100,
      rx = x,
      ry = y;
    document.addEventListener(
      "pointermove",
      (e) => {
        x = e.clientX;
        y = e.clientY;
        dot.style.left = x + "px";
        dot.style.top = y + "px";
      },
      { passive: true },
    );
    function draw() {
      rx += (x - rx) * 0.14;
      ry += (y - ry) * 0.14;
      ring.style.left = rx + "px";
      ring.style.top = ry + "px";
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
    document.addEventListener("pointerover", (e) =>
      ring.classList.toggle(
        "hover",
        !!e.target.closest("a,button,[role=button]"),
      ),
    );
  }
  function parallax() {
    if (coarse.matches || reduce.matches) return;
    const art = $("#heroArt");
    if (!art) return;
    const hero = $("#home");
    hero?.addEventListener(
      "pointermove",
      (e) => {
        const r = hero.getBoundingClientRect(),
          dx = (e.clientX - r.left) / r.width - 0.5,
          dy = (e.clientY - r.top) / r.height - 0.5;
        art.style.transform = `translate3d(${dx * 12}px,${dy * 12}px,0)`;
      },
      { passive: true },
    );
    hero?.addEventListener("pointerleave", () => (art.style.transform = ""));
    $$(".magnetic").forEach((a) => {
      a.addEventListener("pointermove", (e) => {
        const r = a.getBoundingClientRect();
        a.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.08}px,${(e.clientY - r.top - r.height / 2) * 0.08}px)`;
      });
      a.addEventListener("pointerleave", () => (a.style.transform = ""));
    });
  }
  /* Case study mode uses the same data.js and shared utilities. */
  function caseStudy() {
    if (document.body.dataset.page !== "case-study") return;
    const id = new URLSearchParams(location.search).get("id");
    const p = findPortfolioProject(id) || D.projects[0];
    document.title = p.title + " | Justine Herrera";
    const wrap = $("#caseContent");
    if (!wrap) return;
    wrap.innerHTML = `<div class="case-hero"><p class="eyebrow mono">${esc(p.category)} / ${esc(p.date)} / ${esc(p.status)}</p><h1>${esc(p.title)}</h1><p>${esc(p.tagline)}</p><img src="${asset(p.thumbnail)}" alt="${esc(p.title)} preview"></div><div class="case-grid"><div><h2>Overview</h2><p>${esc(p.summary)}</p></div><div><h2>The challenge</h2><p>${esc(p.problem)}</p></div><div><h2>The solution</h2><p>${esc(p.solution)}</p></div><div><h2>My contribution</h2><p>${esc(p.role)}</p></div><div><h2>Results & progress</h2><p>${esc(p.results)}</p></div><div><h2>Tech stack</h2><div class="tag-list">${p.technologies.map((x) => `<span class="tag">${esc(x)}</span>`).join("")}</div></div></div><h2 class="case-gallery-heading">Project gallery</h2><div class="case-gallery">${(p.gallery || []).map((src) => `<button data-image="${esc(src)}" aria-label="Enlarge screenshot"><img loading="lazy" src="${asset(src)}" alt="${esc(p.title)} gallery screenshot"></button>`).join("")}</div><div class="case-resource-links">${p.source ? `<a class="button button-primary" href="${asset(p.source)}" download>Download Python notebook ↓</a>` : ""}${p.dataset ? `<a class="button button-ghost" href="${asset(p.dataset)}" download>Download dataset CSV ↓</a>` : ""}</div>${p.placeholderNotes ? `<p class="modal-note">Content note: ${esc(p.placeholderNotes)}</p>` : ""}`;
    const list = (D.activities || []).some((a) => a.id === p.id)
        ? (D.activities || []).filter((a) =>
            D.projects
              .find((pr) => pr.id === "analytics")
              ?.children?.includes(a.id),
          )
        : sortedProjects(),
      idx = list.findIndex((x) => x.id === p.id),
      prev = list[(idx - 1 + list.length) % list.length],
      next = list[(idx + 1) % list.length];
    $("#casePrev").href = "?id=" + encodeURIComponent(prev.id);
    $("#casePrev").textContent = "← " + prev.title;
    $("#caseNext").href = "?id=" + encodeURIComponent(next.id);
    $("#caseNext").textContent = next.title + " →";
    wrap.addEventListener("click", (e) => {
      const b = e.target.closest("[data-image]");
      if (b) openLightbox(b.dataset.image, p.title);
    });
  }
  function init() {
    themeInit();
    preloader();
    navbar();
    contact();
    modalSetup();
    caseStudy();
    if (document.body.dataset.page === "case-study") {
      reveals();
      return;
    }
    hero();
    particles();
    about();
    certifications();
    skills();
    projects();
    timeline();
    reveals();
    cursor();
    parallax();
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", init);
  else init();
})();
document.addEventListener("DOMContentLoaded", () => {
  const copyrightYear = document.getElementById("copyright-year");

  if (copyrightYear) {
    copyrightYear.textContent = new Date().getFullYear();
  }
});
