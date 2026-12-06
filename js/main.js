/* Raghukul Digital Campus — Phase 1 motion and interaction layer.
   All motion is progressive enhancement and respects reduced-motion settings. */
(() => {
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".primary-nav");
  const navLinks = document.querySelectorAll(".nav-link, .nav-cta");
  const year = document.querySelector("#current-year");
  const progressBar = document.querySelector(".scroll-progress span");
  const header = document.querySelector(".site-header");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (year) year.textContent = new Date().getFullYear();

  if (menuButton && navigation) {
    const closeMenu = () => {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
      navigation.classList.remove("is-open");
    };

    // Normalize the initial state so stale or mismatched markup cannot expose
    // the mobile links before the user opens the menu.
    closeMenu();

    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
      navigation.classList.toggle("is-open", !isOpen);
    });

    navLinks.forEach((link) => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
        closeMenu();
        menuButton.focus();
      }
    });
    document.addEventListener("click", (event) => {
      if (!navigation.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
    });
    window.addEventListener("resize", () => {
      if (window.matchMedia("(min-width: 721px)").matches) closeMenu();
    }, { passive: true });
  }

  // The homepage sections preview dedicated pages, so map each section to
  // its corresponding navigation destination instead of a stale #fragment.
  const sectionPageMap = {
    about: "about.html",
    learning: "academics.html",
    campus: "facilities.html",
    admissions: "admissions.html",
    contact: "contact.html"
  };
  const sections = [...document.querySelectorAll("main section[id]")];
  if ("IntersectionObserver" in window && sections.length) {
    const activeObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const destination = sectionPageMap[entry.target.id];
        if (!destination) return;
        const current = document.querySelector(`.primary-nav a[href="${destination}"]`);
        if (!current) return;
        document.querySelectorAll(".primary-nav .nav-link, .primary-nav .nav-cta")
          .forEach((link) => link.classList.remove("active"));
        current.classList.add("active");
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach((section) => activeObserver.observe(section));
  }

  // Reveal meaningful content as it enters the viewport.
  if (!reduceMotion && "IntersectionObserver" in window) {
    const revealTargets = document.querySelectorAll(
      ".intro-grid > *, .section-heading > *, .learning-card, .campus-grid > *, " +
      ".admissions-inner > *, .contact-grid > *, .footer-main > *"
    );
    revealTargets.forEach((element, index) => {
      element.classList.add("reveal");
      if (element.classList.contains("learning-card")) {
        element.style.setProperty("--reveal-delay", `${(index % 3) * 110}ms`);
      }
    });

    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -35px 0px" });
    revealTargets.forEach((element) => revealObserver.observe(element));
  }

  // Accessible category filters for the school notices board.
  const noticeFilters = document.querySelectorAll("[data-notice-filter]");
  const noticeEmptyTitle = document.querySelector("#notice-empty-title");
  const noticeEmptyCopy = document.querySelector("#notice-empty-copy");
  if (noticeFilters.length && noticeEmptyTitle && noticeEmptyCopy) {
    const emptyMessages = {
      all: {
        title: "No notices published yet",
        copy: "There are currently no school-approved notices available on this prototype. Please contact the school for urgent or time-sensitive information."
      },
      academic: {
        title: "No academic updates yet",
        copy: "School-approved academic notices will appear here when they are ready to publish."
      },
      events: {
        title: "No event announcements yet",
        copy: "Confirmed school event announcements and related updates will appear in this collection."
      },
      circulars: {
        title: "No circulars published yet",
        copy: "Official circulars will be listed here after they have been confirmed and approved by the school."
      }
    };

    noticeFilters.forEach((filter) => {
      filter.addEventListener("click", () => {
        const category = filter.dataset.noticeFilter;
        const message = emptyMessages[category] || emptyMessages.all;
        noticeFilters.forEach((item) => {
          const active = item === filter;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-pressed", String(active));
        });
        noticeEmptyTitle.textContent = message.title;
        noticeEmptyCopy.textContent = message.copy;
      });
    });
  }

  // Scroll progress and compact header treatment.
  let scrollTicking = false;
  const updateScrollUI = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
    if (progressBar) progressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 12);
    scrollTicking = false;
  };
  window.addEventListener("scroll", () => {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(updateScrollUI);
  }, { passive: true });
  updateScrollUI();

  // A restrained pointer-following highlight gives cards a little depth.
  if (!reduceMotion && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.querySelectorAll(".learning-card").forEach((card) => {
      card.addEventListener("pointermove", (event) => {
        const bounds = card.getBoundingClientRect();
        card.style.setProperty("--pointer-x", `${event.clientX - bounds.left}px`);
        card.style.setProperty("--pointer-y", `${event.clientY - bounds.top}px`);
      });
    });
  }
})();
        
