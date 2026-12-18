// Standalone SCOUT-SLAM project page scripts: theme toggle, benchmark tabs, BibTeX copy, lightbox
(function () {
  const STORAGE_KEY = "scout-slam-theme";

  function applyTheme(theme) {
    const html = document.documentElement;
    const icon = document.getElementById("theme-icon");
    const label = document.getElementById("theme-label");
    if (theme === "dark") {
      html.setAttribute("data-theme", "dark");
      if (icon) {
        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");
      }
      if (label) label.textContent = "Light";
    } else {
      html.removeAttribute("data-theme");
      if (icon) {
        icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");
      }
      if (label) label.textContent = "Dark";
    }
  }

  const saved = localStorage.getItem(STORAGE_KEY);
  const initialTheme = saved ? saved : "dark";
  applyTheme(initialTheme);

  function ensureLightbox() {
    let backdrop = document.getElementById("figure-lightbox");
    if (backdrop) return backdrop;
    backdrop = document.createElement("div");
    backdrop.id = "figure-lightbox";
    backdrop.className = "lightbox-backdrop";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.innerHTML =
      '<div class="lightbox-dialog">' +
      '  <div class="lightbox-head">' +
      '    <span id="figure-lightbox-title">Figure</span>' +
      '    <button type="button" class="lightbox-close" id="figure-lightbox-close">Close</button>' +
      "  </div>" +
      '  <div class="lightbox-body">' +
      '    <img id="figure-lightbox-img" src="" alt="" />' +
      "  </div>" +
      "</div>";
    document.body.appendChild(backdrop);

    function close() {
      backdrop.classList.remove("is-open");
    }
    backdrop.addEventListener("click", function (e) {
      if (e.target === backdrop) close();
    });
    document
      .getElementById("figure-lightbox-close")
      .addEventListener("click", close);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") close();
    });
    return backdrop;
  }

  document.addEventListener("DOMContentLoaded", function () {
    applyTheme(document.documentElement.getAttribute("data-theme") || initialTheme);

    const toggleBtn = document.getElementById("theme-toggle-btn");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", function () {
        const isDark =
          document.documentElement.getAttribute("data-theme") === "dark";
        const nextTheme = isDark ? "light" : "dark";
        localStorage.setItem(STORAGE_KEY, nextTheme);
        applyTheme(nextTheme);
      });
    }

    document.querySelectorAll("[data-tab-group]").forEach(function (group) {
      const buttons = group.querySelectorAll("[data-tab-target]");
      const panels = group.querySelectorAll(".table-panel");
      buttons.forEach(function (btn) {
        btn.addEventListener("click", function () {
          const targetId = btn.getAttribute("data-tab-target");
          buttons.forEach(function (b) {
            b.classList.toggle("is-active", b === btn);
          });
          panels.forEach(function (p) {
            p.classList.toggle("is-active", p.id === targetId);
          });
        });
      });
    });

    document.querySelectorAll("[data-copy-target]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const id = btn.getAttribute("data-copy-target");
        const el = document.getElementById(id);
        if (!el || !navigator.clipboard) return;
        navigator.clipboard.writeText(el.textContent.trim()).then(function () {
          const prev = btn.textContent;
          btn.textContent = "Copied";
          setTimeout(function () {
            btn.textContent = prev;
          }, 1500);
        });
      });
    });

    document.querySelectorAll("[data-lightbox-src]").forEach(function (el) {
      el.addEventListener("click", function () {
        const src = el.getAttribute("data-lightbox-src");
        const title = el.getAttribute("data-lightbox-title") || "Figure";
        const backdrop = ensureLightbox();
        document.getElementById("figure-lightbox-img").src = src;
        document.getElementById("figure-lightbox-img").alt = title;
        document.getElementById("figure-lightbox-title").textContent = title;
        backdrop.classList.add("is-open");
      });
    });
  });
})();
