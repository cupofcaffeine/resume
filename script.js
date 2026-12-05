/**
 * Portfolio & Interactive Resume Scripts
 * Zero dependencies — pure vanilla JS for GitHub Pages.
 */

(function () {
  "use strict";

  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const toggleAllExperienceBtn = document.getElementById("toggleAllExperience");
  const currentYearEl = document.getElementById("currentYear");
  const askUbuntuFlair = document.getElementById("askUbuntuFlair");

  /* ========================================================================
     1. Footer Year
     ======================================================================== */
  if (currentYearEl) {
    currentYearEl.textContent = String(new Date().getFullYear());
  }

  /* ========================================================================
     2. Light / Dark Theme Toggle
     ======================================================================== */
  const THEME_KEY = "tohid-portfolio-theme";

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (themeToggle) {
      const nextLabel = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
      themeToggle.setAttribute("aria-label", nextLabel);
      themeToggle.setAttribute("title", nextLabel);
    }
    if (askUbuntuFlair && !askUbuntuFlair.hidden) {
      const flairTheme = theme === "dark" ? "dark" : "clean";
      askUbuntuFlair.src = `https://askubuntu.com/users/flair/207187.png?theme=${flairTheme}`;
    }
  }

  if (askUbuntuFlair) {
    askUbuntuFlair.addEventListener("error", () => {
      askUbuntuFlair.hidden = true;
      const fallback = askUbuntuFlair.nextElementSibling;
      if (fallback) {
        fallback.hidden = false;
      }
    });
  }

  function initTheme() {
    let saved = null;
    try {
      saved = localStorage.getItem(THEME_KEY);
    } catch (_) {
      saved = null;
    }

    if (saved === "light" || saved === "dark") {
      applyTheme(saved);
      return;
    }

    const prefersDark =
      window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(prefersDark ? "dark" : "light");
  }

  initTheme();

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
      const next = current === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch (_) {
        // Ignore storage errors in restricted browsing modes
      }
    });
  }

  /* ========================================================================
     3. Mobile Navigation Menu
     ======================================================================== */
  function closeMobileMenu() {
    if (!navMenu || !navToggle) return;
    navMenu.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMobileMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
        closeMobileMenu();
        navToggle.focus();
      }
    });
  }

  /* ========================================================================
     4. Interactive Experience Timeline (Expand / Collapse)
     ======================================================================== */
  const timelineToggles = Array.from(document.querySelectorAll(".timeline-toggle"));

  function setCardExpanded(button, expand) {
    const targetId = button.getAttribute("aria-controls");
    const details = targetId ? document.getElementById(targetId) : null;
    const labelEl = button.querySelector(".toggle-text");
    const card = button.closest(".timeline-card");

    button.setAttribute("aria-expanded", String(expand));
    if (labelEl) {
      labelEl.textContent = expand ? "Hide details" : "View details";
    }
    if (details) {
      details.hidden = !expand;
    }
    if (card) {
      card.classList.toggle("is-expanded", expand);
    }
  }

  function syncExpandAllButton() {
    if (!toggleAllExperienceBtn || timelineToggles.length === 0) return;
    const allExpanded = timelineToggles.every(
      (btn) => btn.getAttribute("aria-expanded") === "true"
    );
    toggleAllExperienceBtn.textContent = allExpanded
      ? "Collapse All Details"
      : "Expand All Details";
    toggleAllExperienceBtn.setAttribute("aria-pressed", String(allExpanded));
  }

  timelineToggles.forEach((button) => {
    button.addEventListener("click", () => {
      const isExpanded = button.getAttribute("aria-expanded") === "true";
      setCardExpanded(button, !isExpanded);
      syncExpandAllButton();
    });
  });

  if (toggleAllExperienceBtn) {
    toggleAllExperienceBtn.addEventListener("click", () => {
      const allExpanded = timelineToggles.every(
        (btn) => btn.getAttribute("aria-expanded") === "true"
      );
      const nextState = !allExpanded;
      timelineToggles.forEach((btn) => setCardExpanded(btn, nextState));
      syncExpandAllButton();
    });
    syncExpandAllButton();
  }

  /* ========================================================================
     6. Scroll-Reveal Animations & Active Nav Highlighting
     ======================================================================== */
  const revealItems = document.querySelectorAll(".reveal");
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -30px 0px",
      }
    );

    revealItems.forEach((el) => revealObserver.observe(el));
  }

  // Active section highlight in navbar
  const navLinks = Array.from(document.querySelectorAll(".nav-links a[href^='#']"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = "#" + entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === id);
          });
        });
      },
      {
        rootMargin: "-35% 0px -55% 0px",
      }
    );

    sections.forEach((sec) => navObserver.observe(sec));
  }
})();
