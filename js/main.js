document.addEventListener("DOMContentLoaded", function () {
  var header = document.querySelector("header");
  var scrollTimeout;
  window.addEventListener(
    "scroll",
    function () {
      if (scrollTimeout) {
        window.cancelAnimationFrame(scrollTimeout);
      }
      scrollTimeout = window.requestAnimationFrame(function () {
        header.classList.toggle("scrolled", window.scrollY > 50);
      });
    },
    { passive: true },
  );
  var currentLocation = window.location.pathname.split("/").pop();
  if (currentLocation === "" || currentLocation === "/")
    currentLocation = "index.html";
  var menuItems = document.querySelectorAll(".nav-menu a");
  menuItems.forEach(function (link) {
    link.classList.remove("active");
    var linkHref = link.getAttribute("href");
    if (linkHref === currentLocation) {
      link.classList.add("active");
    }
    if (
      window.location.hash === "#testimonios" &&
      linkHref === "#testimonios"
    ) {
      var homeLink = document.querySelector('a[href="index.html"]');
      if (homeLink) homeLink.classList.remove("active");
      link.classList.add("active");
    }
  });
  const menuToggle = document.getElementById("mobile-menu");
  const navMenu = document.querySelector(".nav-menu");
  const body = document.body;
  if (menuToggle && navMenu) {
    let overlay = document.querySelector(".menu-overlay");
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.className = "menu-overlay";
      overlay.setAttribute("aria-hidden", "true"); // Decorativo para lectores
      body.appendChild(overlay);
    }
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-controls", "nav-menu"); // ID que asignaremos al nav
    navMenu.setAttribute("id", "nav-menu");
    const closeMenu = () => {
      navMenu.classList.remove("active");
      overlay.classList.remove("active");
      body.classList.remove("no-scroll");
      menuToggle.setAttribute("aria-expanded", "false");
      const icon = menuToggle.querySelector("i");
      if (icon) {
        icon.classList.remove("fa-times");
        icon.classList.add("fa-bars");
      }
      menuToggle.focus(); // Retornar foco al botón
    };
    const openMenu = () => {
      navMenu.classList.add("active");
      overlay.classList.add("active");
      body.classList.add("no-scroll");
      menuToggle.setAttribute("aria-expanded", "true");
      const icon = menuToggle.querySelector("i");
      if (icon) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-times");
      }
      const firstLink = navMenu.querySelector("a");
      if (firstLink) setTimeout(() => firstLink.focus(), 100);
    };
    menuToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
      isExpanded ? closeMenu() : openMenu();
    });
    overlay.addEventListener("click", closeMenu);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && navMenu.classList.contains("active")) {
        closeMenu();
      }
    });
    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });
  }

  // Floating WhatsApp quick-consultation widget
  const waBtn = document.querySelector(".whatsapp-btn");
  if (waBtn) {
    const waBaseHref = (waBtn.getAttribute("href") || "https://wa.me/573217927495").split("?")[0];
    waBtn.setAttribute("aria-haspopup", "dialog");
    waBtn.setAttribute("aria-expanded", "false");

    const widget = document.createElement("div");
    widget.className = "wa-widget";
    widget.setAttribute("role", "dialog");
    widget.setAttribute("aria-modal", "false");
    widget.setAttribute("aria-labelledby", "wa-widget-title");
    widget.setAttribute("aria-hidden", "true");
    widget.innerHTML =
      '<div class="wa-widget-header">' +
      '  <div class="wa-widget-header-info">' +
      '    <span class="wa-widget-avatar" aria-hidden="true"><i class="fab fa-whatsapp"></i></span>' +
      '    <div>' +
      '      <strong id="wa-widget-title">Consulta por WhatsApp</strong>' +
      '      <span>Tu Abogado Laboral Barranquilla</span>' +
      '    </div>' +
      '  </div>' +
      '  <button type="button" class="wa-widget-close" aria-label="Cerrar formulario de WhatsApp">&times;</button>' +
      '</div>' +
      '<form class="wa-widget-form" novalidate>' +
      '  <p class="wa-widget-intro">Cuéntenos brevemente su caso para iniciar la conversación:</p>' +
      '  <div class="wa-widget-field">' +
      '    <label for="wa-client-name">Su nombre *</label>' +
      '    <input type="text" id="wa-client-name" name="nombre" required maxlength="80" autocomplete="name" placeholder="Ej. Carlos Pérez" />' +
      '  </div>' +
      '  <div class="wa-widget-field">' +
      '    <label for="wa-client-subject">Motivo de la consulta *</label>' +
      '    <textarea id="wa-client-subject" name="asunto" rows="3" required maxlength="300" placeholder="Ej. Despido sin justa causa, liquidación o pensión..."></textarea>' +
      '  </div>' +
      '  <p class="wa-widget-error" role="alert" aria-live="polite"></p>' +
      '  <button type="submit" class="wa-widget-submit">' +
      '    <i class="fab fa-whatsapp" aria-hidden="true"></i> Enviar por WhatsApp' +
      '  </button>' +
      '</form>';

    document.body.appendChild(widget);

    const closeBtn = widget.querySelector(".wa-widget-close");
    const form = widget.querySelector(".wa-widget-form");
    const nameInput = widget.querySelector("#wa-client-name");
    const subjectInput = widget.querySelector("#wa-client-subject");
    const errorEl = widget.querySelector(".wa-widget-error");

    const openWidget = () => {
      widget.classList.add("open");
      widget.setAttribute("aria-hidden", "false");
      waBtn.setAttribute("aria-expanded", "true");
      errorEl.textContent = "";
      setTimeout(() => nameInput.focus(), 120);
    };

    const closeWidget = (returnFocus) => {
      widget.classList.remove("open");
      widget.setAttribute("aria-hidden", "true");
      waBtn.setAttribute("aria-expanded", "false");
      errorEl.textContent = "";
      if (returnFocus) waBtn.focus();
    };

    waBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (widget.classList.contains("open")) {
        closeWidget(false);
      } else {
        openWidget();
      }
    });

    closeBtn.addEventListener("click", () => closeWidget(true));

    document.addEventListener("click", (e) => {
      if (
        widget.classList.contains("open") &&
        !widget.contains(e.target) &&
        !waBtn.contains(e.target)
      ) {
        closeWidget(false);
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && widget.classList.contains("open")) {
        closeWidget(true);
      }
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const nombre = nameInput.value.trim();
      const asunto = subjectInput.value.trim();

      if (!nombre) {
        errorEl.textContent = "Por favor, escriba su nombre.";
        nameInput.focus();
        return;
      }
      if (!asunto) {
        errorEl.textContent = "Por favor, indique brevemente el motivo de su consulta.";
        subjectInput.focus();
        return;
      }

      errorEl.textContent = "";
      const mensaje =
        "Hola, escribo desde tuabogadolaboralbarranquilla.com.\n\n" +
        "*Nombre:* " +
        nombre +
        "\n" +
        "*Motivo de consulta:* " +
        asunto;

      const waUrl = waBaseHref + "?text=" + encodeURIComponent(mensaje);
      window.open(waUrl, "_blank", "noopener,noreferrer");
      form.reset();
      closeWidget(false);
    });
  }

  // Registers Service Worker for Cache Policy
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").then(
        function (registration) {
          console.log("[Service Worker] Registered");
        },
        function (err) {
          console.log("[Service Worker] Failed: ", err);
        },
      );
    });
  }
});
