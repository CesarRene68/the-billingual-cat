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

  /* -------------------------------------------------
     Video del hero: reproducción automática + control de pausa
  ------------------------------------------------- */
  var video = document.getElementById("heroVideo");
  var videoToggle = document.getElementById("videoToggle");
  var videoLoaded = false;
  var videoUserPaused = false;

  // Respaldo para navegadores sin WebP: usa el poster JPEG.
  var supportsWebp = function () {
    try {
      var canvas = document.createElement("canvas");
      return canvas.toDataURL("image/webp").indexOf("data:image/webp") === 0;
    } catch (error) {
      return false;
    }
  };

  if (video && !supportsWebp()) {
    video.setAttribute("poster", "assets/hero-poster.jpg");
  }

  var pickSource = function () {
    if (!video) return "";
    var mobile = window.matchMedia("(max-width: 960px)").matches;
    return mobile
      ? video.getAttribute("data-src-mobile") || video.getAttribute("data-src-desktop")
      : video.getAttribute("data-src-desktop") || video.getAttribute("data-src-mobile");
  };

  var setVideoState = function (paused) {
    if (!videoToggle) return;
    videoToggle.setAttribute("data-paused", paused ? "true" : "false");
    videoToggle.setAttribute(
      "aria-label",
      paused ? "Reproducir video de fondo" : "Pausar video de fondo"
    );
  };

  var playVideo = function () {
    if (!video || video.paused === false) return;
    var attemptPlay = video.play();
    if (attemptPlay && typeof attemptPlay.catch === "function") {
      attemptPlay.catch(function () {
        // El navegador puede bloquear el autoplay: el botón permite iniciarlo.
        setVideoState(true);
      });
    }
  };

  var loadVideo = function () {
    if (!video || videoLoaded) return;

    var source = pickSource();
    if (!source) return;

    videoLoaded = true;
    video.src = source;
    video.load();
    playVideo();
  };

  if (video) {
    video.addEventListener("playing", function () {
      setVideoState(false);
    });
    video.addEventListener("pause", function () {
      setVideoState(true);
    });
    video.addEventListener("error", function () {
      videoLoaded = false;
      setVideoState(true);
    });

    // El video arranca en cuanto se abre la página.
    loadVideo();

    if (videoToggle) {
      setVideoState(video.paused);

      videoToggle.addEventListener("click", function () {
        if (!videoLoaded) {
          loadVideo();
          return;
        }

        if (video.paused) {
          videoUserPaused = false;
          playVideo();
        } else {
          videoUserPaused = true;
          video.pause();
        }
      });
    }

    // Si el navegador bloqueó el autoplay, el primer toque o tecla lo inicia.
    var retryAutoplay = function (event) {
      if (event && event.target && event.target.closest && event.target.closest("#videoToggle")) {
        return;
      }
      if (!videoUserPaused) {
        if (!videoLoaded) {
          loadVideo();
        } else {
          playVideo();
        }
      }
    };

    window.addEventListener("pointerdown", retryAutoplay, { once: true, passive: true });
    window.addEventListener("keydown", retryAutoplay, { once: true });
  }

  // Si el usuario cambia la preferencia de movimiento, se detiene el video.
  var handleMotionPreference = function (event) {
    if (event.matches && video && !video.paused) {
      videoUserPaused = true;
      video.pause();
    }
  };

  if (typeof reduceMotion.addEventListener === "function") {
    reduceMotion.addEventListener("change", handleMotionPreference);
  } else if (typeof reduceMotion.addListener === "function") {
    reduceMotion.addListener(handleMotionPreference);
  }
})();
