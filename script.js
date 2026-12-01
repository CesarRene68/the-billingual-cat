(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* -------------------------------------------------
     Año dinámico del footer
  ------------------------------------------------- */
  var year = document.getElementById("year");
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  /* -------------------------------------------------
     Header: estado al hacer scroll
  ------------------------------------------------- */
  var header = document.getElementById("siteHeader");
  if (header) {
    var lastScrolled = null;
    var updateHeader = function () {
      var scrolled = window.scrollY > 24;
      if (scrolled !== lastScrolled) {
        header.classList.toggle("is-scrolled", scrolled);
        lastScrolled = scrolled;
      }
    };

    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
  }

  /* -------------------------------------------------
     Menú móvil (dialog)
  ------------------------------------------------- */
  var menu = document.getElementById("mobileMenu");
  var menuToggle = document.querySelector(".menu-toggle");
  var menuClose = menu ? menu.querySelector(".mobile-menu__close") : null;

  var openMenu = function () {
    if (!menu || typeof menu.showModal !== "function") return;
    if (!menu.open) {
      menu.showModal();
    }
    if (menuToggle) menuToggle.setAttribute("aria-expanded", "true");
    document.body.classList.add("menu-open");

    var firstLink = menu.querySelector(".mobile-menu__nav a");
    if (firstLink) {
      window.setTimeout(function () {
        firstLink.focus();
      }, 60);
    }
  };

  var closeMenu = function () {
    if (!menu || !menu.open) return;
    menu.close();
  };

  if (menu && menuToggle) {
    menuToggle.addEventListener("click", openMenu);

    if (menuClose) {
      menuClose.addEventListener("click", closeMenu);
    }

    menu.addEventListener("click", function (event) {
      if (event.target === menu) {
        closeMenu();
      }
    });

    menu.addEventListener("close", function () {
      document.body.classList.remove("menu-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.focus();
    });

    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        closeMenu();
      });
    });
  }

  /* -------------------------------------------------
     Aparición de secciones al hacer scroll
  ------------------------------------------------- */
  var revealItems = document.querySelectorAll(".reveal");

  if (revealItems.length) {
    if ("IntersectionObserver" in window && !reduceMotion.matches) {
      var revealObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
      );

      revealItems.forEach(function (item) {
        revealObserver.observe(item);
      });
    } else {
      revealItems.forEach(function (item) {
        item.classList.add("is-visible");
      });
    }
  }

})();
