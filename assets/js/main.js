(function () {
  var prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var smallViewport = window.matchMedia && window.matchMedia("(max-width: 980px)").matches;
  var saveData = !!(navigator.connection && navigator.connection.saveData);
  var lowCpu = !!(navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);
  var enableAdvancedMotion = !(prefersReducedMotion || smallViewport || saveData || lowCpu);

  var menuBtn = document.getElementById("menuBtn");
  var navLinks = document.getElementById("navLinks");

  if (menuBtn && navLinks) {
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.addEventListener("click", function () {
      navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", navLinks.classList.contains("open") ? "true" : "false");
    });

    navLinks.addEventListener("click", function (event) {
      if (!event.target.closest("a")) return;
      navLinks.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    });

    document.addEventListener("keydown", function (event) {
      if (event.key !== "Escape") return;
      navLinks.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  }

  function normalizePath(pathname) {
    var path = (pathname || "/").replace(/\/+$/, "");
    path = path || "/";
    path = path.replace(/\/index\.html$/, "/");
    path = path.replace(/\.html$/, "");
    return path || "/";
  }

  if (navLinks) {
    var currentPath = normalizePath(window.location.pathname);
    Array.prototype.forEach.call(navLinks.querySelectorAll("a"), function (link) {
      var href = link.getAttribute("href") || "";
      var hrefPath = normalizePath(href);
      var isLearnArticle = hrefPath === "/learn" && currentPath.indexOf("/learn/") === 0;
      if (hrefPath === currentPath || isLearnArticle) {
        link.classList.add("active");
      }
    });
  }

  function injectServiceWayfinder() {
    var host = document.querySelector(".hero .hero-grid > div") || document.querySelector(".page-hero .container");
    if (!host || host.querySelector(".service-wayfinder")) return;

    var wayfinder = document.createElement("nav");
    wayfinder.className = "service-wayfinder";
    wayfinder.setAttribute("aria-label", "Service anchors");

    var items = [
      { label: "Managed IT", icon: "mdi-laptop-account", href: "/solutions.html#managed-it" },
      { label: "Security", icon: "mdi-shield-check", href: "/solutions.html#cybersecurity" },
      { label: "M365", icon: "mdi-cloud-lock", href: "/solutions.html#m365" },
      { label: "Backup", icon: "mdi-cloud-check-variant", href: "/solutions.html#backup" },
      { label: "Network", icon: "mdi-access-point-network", href: "/solutions.html#network" },
      { label: "Projects", icon: "mdi-domain-switch", href: "/solutions.html#projects" }
    ];

    wayfinder.innerHTML = items
      .map(function (item) {
        return (
          '<a class="service-wayfinder-link" href="' +
          item.href +
          '">' +
          '<span class="icon-chip chip-red" aria-hidden="true">' +
          '<svg class="mdi-icon" viewBox="0 0 24 24">' +
          '<use href="/assets/icons/mdi-sprite.svg?v=20260206k#' +
          item.icon +
          '"></use>' +
          "</svg>" +
          "</span>" +
          "<span>" +
          item.label +
          "</span>" +
          "</a>"
        );
      })
      .join("");

    var afterEl = host.querySelector(".lead") || host.querySelector("h1");
    if (afterEl && afterEl.parentNode) {
      afterEl.insertAdjacentElement("afterend", wayfinder);
    } else {
      host.appendChild(wayfinder);
    }
  }

  injectServiceWayfinder();

  var revealEls = document.querySelectorAll(".card, .step, .k, .panel, .faq-item");
  if ("IntersectionObserver" in window && revealEls.length) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.1 }
    );

    Array.prototype.forEach.call(revealEls, function (el, index) {
      el.classList.add("reveal");
      el.style.transitionDelay = Math.min(index % 7, 6) * 0.05 + "s";
      observer.observe(el);
    });
  }

  var consultBtn = document.getElementById("lane-consult");
  var supportBtn = document.getElementById("lane-support");
  var consultForm = document.getElementById("consult-form");
  var supportForm = document.getElementById("support-form");

  function setLane(mode) {
    if (!consultBtn || !supportBtn || !consultForm || !supportForm) {
      return;
    }

    var consultActive = mode === "consult";
    consultBtn.setAttribute("aria-pressed", consultActive ? "true" : "false");
    supportBtn.setAttribute("aria-pressed", consultActive ? "false" : "true");
    consultBtn.classList.toggle("active", consultActive);
    supportBtn.classList.toggle("active", !consultActive);
    consultForm.classList.toggle("is-visible", consultActive);
    supportForm.classList.toggle("is-visible", !consultActive);
  }

  if (consultBtn && supportBtn && consultForm && supportForm) {
    consultBtn.addEventListener("click", function () {
      setLane("consult");
    });

    supportBtn.addEventListener("click", function () {
      setLane("support");
    });

    setLane("consult");
  }

  if (!enableAdvancedMotion) return;

  var progressBar = document.createElement("div");
  progressBar.className = "scroll-progress";
  progressBar.innerHTML = "<span></span>";
  document.body.appendChild(progressBar);

  var field = document.createElement("div");
  field.className = "transistor-field";
  field.setAttribute("aria-hidden", "true");
  document.body.appendChild(field);

  var rows = ["11%", "20%", "28%", "36%", "45%", "54%", "63%", "72%", "80%", "88%"];
  for (var i = 0; i < rows.length; i += 1) {
    var node = document.createElement("span");
    node.className = "transistor-node";
    node.style.setProperty("--node-top", rows[i]);
    node.style.setProperty("--node-delay", i * 1.4 + "s");
    node.style.setProperty("--node-speed", 14 + (i % 4) * 3 + "s");
    field.appendChild(node);
  }

  var parallaxEls = document.querySelectorAll("[data-parallax]");
  var ticking = false;

  function updateScrollEffects() {
    ticking = false;
    var docEl = document.documentElement;
    var maxScroll = Math.max(docEl.scrollHeight - window.innerHeight, 1);
    var scrolled = window.scrollY || window.pageYOffset || 0;
    var progress = Math.min(Math.max((scrolled / maxScroll) * 100, 0), 100);
    document.documentElement.style.setProperty("--scroll-progress", progress.toFixed(2) + "%");

    Array.prototype.forEach.call(parallaxEls, function (el) {
      var speed = parseFloat(el.getAttribute("data-parallax-speed") || "0.12");
      var y = (scrolled * speed * -1).toFixed(2);
      el.style.setProperty("--parallax-y", y + "px");
    });
  }

  function requestUpdate() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(updateScrollEffects);
  }

  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate);
  requestUpdate();

  var tiltEls = document.querySelectorAll(".card, .panel, .hero-card");
  Array.prototype.forEach.call(tiltEls, function (el) {
    el.classList.add("interactive");

    el.addEventListener("pointermove", function (event) {
      var rect = el.getBoundingClientRect();
      var x = (event.clientX - rect.left) / rect.width - 0.5;
      var y = (event.clientY - rect.top) / rect.height - 0.5;
      var rx = (y * -4).toFixed(2) + "deg";
      var ry = (x * 5).toFixed(2) + "deg";
      el.style.setProperty("--rx", rx);
      el.style.setProperty("--ry", ry);
    });

    el.addEventListener("pointerleave", function () {
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    });
  });
})();
