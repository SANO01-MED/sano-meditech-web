(function () {
  "use strict";

  function getNavMenu(toggle) {
    var controlledId = toggle.getAttribute("aria-controls");
    if (controlledId) {
      var controlledMenu = document.getElementById(controlledId);
      if (controlledMenu) return controlledMenu;
    }

    var header = toggle.closest(".site-header");
    return header ? header.querySelector(".nav-links") : null;
  }

  function setMenuOpen(toggle, menu, isOpen) {
    menu.classList.toggle("is-open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
  }

  function initMobileNavigation() {
    var toggles = document.querySelectorAll(".nav-toggle");

    toggles.forEach(function (toggle) {
      var menu = getNavMenu(toggle);
      if (!menu) return;

      setMenuOpen(toggle, menu, menu.classList.contains("is-open"));

      toggle.addEventListener("click", function () {
        setMenuOpen(toggle, menu, toggle.getAttribute("aria-expanded") !== "true");
      });

      menu.addEventListener("click", function (event) {
        if (event.target.closest("a")) setMenuOpen(toggle, menu, false);
      });

      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && menu.classList.contains("is-open")) {
          setMenuOpen(toggle, menu, false);
          toggle.focus();
        }
      });
    });
  }

  function normalizePath(pathname) {
    var path = pathname.replace(/\/{2,}/g, "/");
    if (/\/index\.html$/i.test(path)) path = path.slice(0, -10) || "/";
    if (path.length > 1) path = path.replace(/\/+$/, "");
    return path || "/";
  }

  function initActiveNavigation() {
    var currentPath = normalizePath(window.location.pathname);

    document.querySelectorAll("nav a[href]").forEach(function (link) {
      var href = link.getAttribute("href");
      if (!href || href.charAt(0) === "#") return;

      var url = link;
      if (url.origin !== window.location.origin) return;
      var isActive = normalizePath(url.pathname) === currentPath;
      link.classList.toggle("active", isActive);

      if (isActive) {
        link.setAttribute("aria-current", "page");
      } else if (link.getAttribute("aria-current") === "page") {
        link.removeAttribute("aria-current");
      }
    });
  }

  function initScrolledHeaders() {
    var headers = document.querySelectorAll(".site-header, .site-nav, .clinical-nav");
    if (!headers.length) return;

    function updateHeaders() {
      var isScrolled = window.scrollY > 12;
      headers.forEach(function (header) {
        header.classList.toggle("is-scrolled", isScrolled);
      });
    }

    updateHeaders();
    window.addEventListener("scroll", updateHeaders, { passive: true });
  }

  function initReveals() {
    var reveals = document.querySelectorAll(".reveal");
    if (!reveals.length) return;

    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      reveals.forEach(function (element) {
        element.classList.add("is-visible");
      });
      return;
    }

    document.documentElement.classList.add("sano-reveal-enabled");
    var observer = new IntersectionObserver(function (entries, currentObserver) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12 });

    reveals.forEach(function (element) {
      observer.observe(element);
    });
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function toast(message, type) {
    var allowedTypes = ["info", "success", "warning", "error"];
    var toastType = allowedTypes.indexOf(type) !== -1 ? type : "info";
    var region = document.querySelector("[data-sano-toast-region]");

    if (!region) {
      region = document.createElement("div");
      region.className = "sano-toast-region";
      region.setAttribute("data-sano-toast-region", "");
      region.setAttribute("aria-live", "polite");
      region.setAttribute("aria-relevant", "additions");
      document.body.appendChild(region);
    }

    var item = document.createElement("div");
    item.className = "sano-toast sano-toast--" + toastType;
    item.setAttribute("role", toastType === "error" ? "alert" : "status");
    item.textContent = String(message == null ? "" : message);
    region.appendChild(item);

    window.setTimeout(function () {
      item.remove();
      if (!region.childElementCount) region.remove();
    }, 4000);

    return item;
  }

  window.SanoUI = Object.assign(window.SanoUI || {}, {
    escapeHtml: escapeHtml,
    toast: toast
  });

  function init() {
    initMobileNavigation();
    initActiveNavigation();
    initScrolledHeaders();
    initReveals();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
