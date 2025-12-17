/* ======================================================
   KILANGI – INTERACTION LAYER
   Clean • Scalable • Vanilla JS
====================================================== */

(() => {
  "use strict";

  /* -------------------------
     Utilities
  -------------------------- */
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

  const log = (msg) => console.log(`[Kilangi] ${msg}`);


  /* -------------------------
     State
  -------------------------- */
  const state = {
    activeCategory: "Rings",
    testimonialIndex: 0
  };


  /* ======================================================
     HEADER SEARCH
  ====================================================== */
  const searchInput = $(".search-box input");

  if (searchInput) {
    searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        const query = searchInput.value.trim();

        if (!query) return;

        log(`Search initiated: ${query}`);
        searchInput.blur();
      }
    });
  }


  /* ======================================================
     BESTSELLER TABS
  ====================================================== */
  const tabs = $$(".tabs button");

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(btn => btn.classList.remove("active"));
      tab.classList.add("active");

      state.activeCategory = tab.innerText;
      log(`Category switched → ${state.activeCategory}`);

      animateProducts();
    });
  });

  function animateProducts() {
    const cards = $$(".product-card");
    cards.forEach((card, index) => {
      card.style.opacity = "0";
      card.style.transform = "translateY(10px)";

      setTimeout(() => {
        card.style.opacity = "1";
        card.style.transform = "translateY(0)";
        card.style.transition = "0.4s ease";
      }, index * 120);
    });
  }


  /* ======================================================
     PRODUCT CARD UX
  ====================================================== */
  $$(".product-card").forEach(card => {
    card.addEventListener("mouseenter", () => {
      card.style.transform = "translateY(-6px)";
      card.style.transition = "0.3s ease";
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "translateY(0)";
    });
  });


  /* ======================================================
     CTA BUTTON FEEDBACK
  ====================================================== */
  const ctas = $$("button, .hero-btn, .banner-content a, .gift-card a");

  ctas.forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();

      btn.classList.add("clicked");
      setTimeout(() => btn.classList.remove("clicked"), 300);

      log(`CTA clicked → ${btn.innerText.trim()}`);
    });
  });


  /* ======================================================
     TESTIMONIAL DOTS
  ====================================================== */
  const dots = $$(".testimonial-dots .dot");

  function setActiveDot(index) {
    dots.forEach(dot => dot.style.background = "transparent");
    dots[index].style.background = "#214f48";
    state.testimonialIndex = index;

    log(`Testimonial focused → ${index + 1}`);
  }

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => setActiveDot(index));
  });

  if (dots.length) setActiveDot(0);


  /* ======================================================
     HEADER ICONS (Wishlist / Profile / Cart)
  ====================================================== */
  $$(".header-icons span").forEach(icon => {
    icon.addEventListener("click", () => {
      icon.style.transform = "scale(1.2)";
      setTimeout(() => (icon.style.transform = "scale(1)"), 200);

      log("Header icon interaction");
    });
  });


  /* ======================================================
     SCROLL REVEAL (Lightweight)
  ====================================================== */
  const revealElements = $$(
    ".bestseller, .gift-notes, .collection, .gifts-moment, .ethos-section, .future-section, .testimonials"
  );

  const revealOnScroll = () => {
    const trigger = window.innerHeight * 0.85;

    revealElements.forEach(el => {
      const top = el.getBoundingClientRect().top;
      if (top < trigger) {
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
      }
    });
  };

  revealElements.forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "0.8s ease";
  });

  window.addEventListener("scroll", revealOnScroll);
  revealOnScroll();


  /* ======================================================
     PAGE LOAD
  ====================================================== */
  window.addEventListener("load", () => {
    log("Homepage fully loaded");
    animateProducts();
  });

})();
