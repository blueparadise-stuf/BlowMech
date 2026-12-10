/**
 * Blowmech and Allied Machineries — GSAP + ScrollTrigger & AOS Animations
 * Strictly respects `prefers-reduced-motion: reduce`.
 */

(function () {
  document.addEventListener("DOMContentLoaded", () => {
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      return;
    }

    if (window.AOS && typeof window.AOS.init === "function") {
      window.AOS.init({
        duration: 650,
        easing: "ease-out-cubic",
        once: true,
        offset: 60
      });
    }

    if (window.gsap) {
      if (window.ScrollTrigger) {
        window.gsap.registerPlugin(window.ScrollTrigger);
      }

      // Hero Entrance Choreography (only runs where hero elements exist)
      const heroItems = document.querySelectorAll(".gsap-hero-stagger");
      const heroVisual = document.querySelector(".gsap-hero-visual");

      if (heroItems.length) {
        window.gsap.from(heroItems, {
          y: 22,
          opacity: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform,opacity"
        });
      }

      if (heroVisual) {
        window.gsap.from(heroVisual, {
          x: 28,
          opacity: 0,
          duration: 0.85,
          delay: 0.15,
          ease: "power3.out",
          clearProps: "transform,opacity"
        });
      }

      // Scroll-triggered section reveals for metric bars / architectural bands
      if (window.ScrollTrigger) {
        document.querySelectorAll(".gsap-reveal-row").forEach((row) => {
          window.gsap.from(row, {
            y: 24,
            opacity: 0,
            duration: 0.65,
            ease: "power2.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: row,
              start: "top 86%",
              once: true
            }
          });
        });
      }
    }
  });
})();
