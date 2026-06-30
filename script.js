// =========================================================
// MARYAM NABEEL — CV WEBSITE SCRIPT
// =========================================================

document.addEventListener("DOMContentLoaded", () => {

  // ---- Footer year ----
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ---- Scroll reveal animation ----
  const revealEls = document.querySelectorAll("[data-reveal]");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    revealEls.forEach((el) => observer.observe(el));
  } else {
    // Fallback: just show everything
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // ---- Mobile nav toggle ----
  const burger = document.getElementById("navBurger");
  const navLinks = document.querySelector(".nav__links");
  const navCta = document.querySelector(".nav__cta");

  if (burger && navLinks) {
    burger.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("nav__links--open");
      navCta.classList.toggle("nav__cta--open");
      burger.classList.toggle("nav__burger--active");
      burger.setAttribute("aria-expanded", isOpen);
    });

    // Close menu when a link is clicked (mobile)
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("nav__links--open");
        navCta.classList.remove("nav__cta--open");
        burger.classList.remove("nav__burger--active");
      });
    });
  }

  // ---- Shrink nav on scroll ----
  const nav = document.getElementById("nav");
  let lastScroll = 0;

  window.addEventListener("scroll", () => {
    const currentScroll = window.scrollY;
    if (currentScroll > 40) {
      nav.style.padding = "14px 5vw";
      nav.style.boxShadow = "0 6px 20px rgba(0,71,65,0.08)";
    } else {
      nav.style.padding = "22px 5vw";
      nav.style.boxShadow = "none";
    }
    lastScroll = currentScroll;
  });

  // ---- Active nav link highlight ----
  const sections = document.querySelectorAll("section[id], header[id]");
  const navAnchors = document.querySelectorAll(".nav__links a");

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navAnchors.forEach((a) => {
            a.style.color = a.getAttribute("href") === `#${id}` ? "#c89b5c" : "";
          });
        }
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );

  sections.forEach((section) => sectionObserver.observe(section));

});
