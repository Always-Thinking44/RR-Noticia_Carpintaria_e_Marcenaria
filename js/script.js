(function () {
  "use strict";

  /* ============ ANO NO RODAPÉ ============ */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ============ HEADER: sombra ao rolar ============ */
  var header = document.getElementById("siteHeader");
  function onScrollHeader() {
    if (window.scrollY > 12) header.classList.add("scrolled");
    else header.classList.remove("scrolled");
  }
  onScrollHeader();
  window.addEventListener("scroll", onScrollHeader, { passive: true });

  /* ============ MENU MÓVEL ============ */
  var navToggle = document.getElementById("navToggle");
  var mainNav = document.getElementById("mainNav");
  navToggle.addEventListener("click", function () {
    var isOpen = mainNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });
  mainNav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      mainNav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  /* ============ REVEAL ON SCROLL ============ */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ============ CONTADORES ANIMADOS ============ */
  var counters = document.querySelectorAll(".counter-num");
  function animateCounter(el) {
    var target = parseInt(el.getAttribute("data-target"), 10) || 0;
    var duration = 1600;
    var startTime = null;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      el.textContent = Math.floor(eased * target);
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target;
      }
    }
    requestAnimationFrame(step);
  }

  if ("IntersectionObserver" in window && counters.length) {
    var counterObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach(function (el) { counterObserver.observe(el); });
  }

  /* ============ CARROSSEL DE PRODUTOS ============ */
  var track = document.getElementById("carouselTrack");
  var viewport = document.getElementById("carouselViewport");
  var prevBtn = document.getElementById("carouselPrev");
  var nextBtn = document.getElementById("carouselNext");
  var dotsWrap = document.getElementById("carouselDots");
  var slides = track ? Array.from(track.children) : [];

  if (track && slides.length) {
    var currentIndex = 0;
    var perView = getPerView();
    var autoplayTimer = null;

    function getPerView() {
      var w = window.innerWidth;
      if (w <= 760) return 1;
      if (w <= 980) return 2;
      return 3;
    }

    function maxIndex() {
      return Math.max(0, slides.length - perView);
    }

    function buildDots() {
      dotsWrap.innerHTML = "";
      var dotCount = maxIndex() + 1;
      for (var i = 0; i < dotCount; i++) {
        var dot = document.createElement("button");
        dot.className = "carousel-dot" + (i === currentIndex ? " active" : "");
        dot.setAttribute("aria-label", "Ir para o grupo de produtos " + (i + 1));
        (function (idx) {
          dot.addEventListener("click", function () { goTo(idx); resetAutoplay(); });
        })(i);
        dotsWrap.appendChild(dot);
      }
    }

    function updateDots() {
      Array.from(dotsWrap.children).forEach(function (dot, i) {
        dot.classList.toggle("active", i === currentIndex);
      });
    }

    function update() {
      var slideWidth = slides[0].getBoundingClientRect().width;
      var gap = parseFloat(getComputedStyle(track).gap) || 22;
      var offset = currentIndex * (slideWidth + gap);
      track.style.transform = "translateX(-" + offset + "px)";
      updateDots();
      prevBtn.disabled = currentIndex === 0;
      nextBtn.disabled = currentIndex === maxIndex();
      prevBtn.style.opacity = prevBtn.disabled ? ".4" : "1";
      nextBtn.style.opacity = nextBtn.disabled ? ".4" : "1";
    }

    function goTo(index) {
      currentIndex = Math.max(0, Math.min(index, maxIndex()));
      update();
    }

    function next() {
      currentIndex = currentIndex >= maxIndex() ? 0 : currentIndex + 1;
      update();
    }

    function prev() {
      currentIndex = currentIndex <= 0 ? maxIndex() : currentIndex - 1;
      update();
    }

    function resetAutoplay() {
      if (autoplayTimer) clearInterval(autoplayTimer);
      autoplayTimer = setInterval(next, 5000);
    }

    nextBtn.addEventListener("click", function () { next(); resetAutoplay(); });
    prevBtn.addEventListener("click", function () { prev(); resetAutoplay(); });

    /* pausa no hover */
    viewport.addEventListener("mouseenter", function () { if (autoplayTimer) clearInterval(autoplayTimer); });
    viewport.addEventListener("mouseleave", resetAutoplay);

    /* deslizar (touch) */
    var touchStartX = 0, touchDeltaX = 0, isTouching = false;
    viewport.addEventListener("touchstart", function (e) {
      isTouching = true;
      touchStartX = e.touches[0].clientX;
    }, { passive: true });
    viewport.addEventListener("touchmove", function (e) {
      if (!isTouching) return;
      touchDeltaX = e.touches[0].clientX - touchStartX;
    }, { passive: true });
    viewport.addEventListener("touchend", function () {
      if (!isTouching) return;
      if (touchDeltaX > 50) prev();
      else if (touchDeltaX < -50) next();
      isTouching = false;
      touchDeltaX = 0;
      resetAutoplay();
    });

    /* teclado quando o carrossel está focado */
    viewport.setAttribute("tabindex", "0");
    viewport.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { next(); resetAutoplay(); }
      if (e.key === "ArrowLeft") { prev(); resetAutoplay(); }
    });

    var resizeTimeout;
    window.addEventListener("resize", function () {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(function () {
        var newPerView = getPerView();
        if (newPerView !== perView) {
          perView = newPerView;
          currentIndex = Math.min(currentIndex, maxIndex());
          buildDots();
        }
        update();
      }, 150);
    });

    buildDots();
    update();
    resetAutoplay();
  }

})();
