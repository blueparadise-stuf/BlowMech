/**
 * Blowmech and Allied Machineries — Core Navigation, Accordions, Scroll & UI
 */

(function () {
  function initHeaderScroll() {
    const header = document.getElementById("site-header");
    if (!header) return;
    const isHeroTransparent = header.getAttribute("data-hero-header") === "true";

    function updateHeader() {
      if (!isHeroTransparent || window.scrollY > 40) {
        header.classList.remove("header-transparent");
        header.classList.add("header-solid");
      } else {
        header.classList.add("header-transparent");
        header.classList.remove("header-solid");
      }
    }

    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
  }

  function initMobileMenu() {
    const openBtn = document.getElementById("mobile-menu-open");
    const closeBtn = document.getElementById("mobile-menu-close");
    const drawer = document.getElementById("mobile-menu-drawer");
    const backdrop = document.getElementById("mobile-menu-backdrop");
    if (!openBtn || !drawer) return;

    function open() {
      drawer.classList.remove("translate-x-full");
      if (backdrop) {
        backdrop.classList.remove("opacity-0", "pointer-events-none");
      }
      openBtn.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
    }

    function close() {
      drawer.classList.add("translate-x-full");
      if (backdrop) {
        backdrop.classList.add("opacity-0", "pointer-events-none");
      }
      openBtn.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    }

    openBtn.addEventListener("click", open);
    if (closeBtn) closeBtn.addEventListener("click", close);
    if (backdrop) backdrop.addEventListener("click", close);
    drawer.querySelectorAll("a, button[data-quote-trigger]").forEach((link) => {
      link.addEventListener("click", close);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") close();
    });
  }

  function initFaqAccordions() {
    document.querySelectorAll("[data-faq-group]").forEach((group) => {
      const items = group.querySelectorAll(".faq-item");
      items.forEach((item) => {
        const btn = item.querySelector(".faq-trigger");
        if (!btn) return;
        btn.addEventListener("click", () => {
          const isOpen = item.getAttribute("data-open") === "true";
          items.forEach((other) => {
            other.setAttribute("data-open", "false");
            const ob = other.querySelector(".faq-trigger");
            if (ob) ob.setAttribute("aria-expanded", "false");
          });
          if (!isOpen) {
            item.setAttribute("data-open", "true");
            btn.setAttribute("aria-expanded", "true");
          }
        });
      });
    });
  }

  function initBackToTop() {
    const btn = document.getElementById("back-to-top");
    if (!btn) return;

    function toggle() {
      if (window.scrollY > 420) {
        btn.classList.add("visible");
      } else {
        btn.classList.remove("visible");
      }
    }

    toggle();
    window.addEventListener("scroll", toggle, { passive: true });
    btn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  function initVideoModal() {
    document.querySelectorAll("[data-video-trigger]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        const videoId = btn.getAttribute("data-video-id") || "Tfbtp2au2MA";
        let modal = document.getElementById("bm-video-modal");
        if (!modal) {
          modal = document.createElement("div");
          modal.id = "bm-video-modal";
          modal.className =
            "modal-backdrop fixed inset-0 z-[105] bg-slate-900/55 backdrop-blur-sm flex items-center justify-center p-4";
          modal.innerHTML = `
            <div class="relative w-full max-w-4xl bg-white border border-zinc-200 shadow-2xl">
              <div class="flex items-center justify-between px-4 py-3 border-b border-zinc-200 bg-[#F5F5F5]">
                <span class="text-xs font-bold uppercase tracking-widest text-[#2B303A]">Blowmech Machine Operation Video</span>
                <button type="button" id="video-modal-close" class="text-[#555] hover:text-[#C22324] p-1" aria-label="Close video">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
                </button>
              </div>
              <div class="aspect-video bg-[#F8F9FB]">
                <iframe id="video-modal-frame" class="w-full h-full" src="" title="Blowmech Machine Video" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>
              </div>
            </div>
          `;
          document.body.appendChild(modal);
          const close = () => {
            modal.classList.remove("is-open");
            modal.querySelector("#video-modal-frame").src = "";
            document.body.style.overflow = "";
          };
          modal.querySelector("#video-modal-close").addEventListener("click", close);
          modal.addEventListener("click", (ev) => {
            if (ev.target === modal) close();
          });
          document.addEventListener("keydown", (ev) => {
            if (ev.key === "Escape" && modal.classList.contains("is-open")) close();
          });
        }
        modal.querySelector("#video-modal-frame").src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
        modal.classList.add("is-open");
        document.body.style.overflow = "hidden";
      });
    });
  }

  function initHeroSlider() {
    const slider = document.getElementById("hero-slider");
    if (!slider) return;

    const track = document.getElementById("hero-slide-track");
    const slides = Array.from(slider.querySelectorAll(".hero-slide"));
    const thumbs = Array.from(slider.querySelectorAll("[data-hero-thumb]"));
    const titleEl = document.getElementById("hero-slide-title");
    const counterEl = document.getElementById("hero-slide-counter");
    const subtitleEl = document.getElementById("hero-slide-subtitle");
    const linkEl = document.getElementById("hero-slide-link");
    const progressEl = document.getElementById("hero-slide-progress");
    const prevBtn = document.getElementById("hero-slide-prev");
    const nextBtn = document.getElementById("hero-slide-next");

    if (!slides.length) return;
    let active = 0;
    let timer = null;
    const INTERVAL_MS = 3200;

    function resetProgressBar() {
      if (!progressEl) return;
      progressEl.style.transition = "none";
      progressEl.style.width = "0%";
      void progressEl.offsetWidth;
      progressEl.style.transition = `width ${INTERVAL_MS}ms linear`;
      progressEl.style.width = "100%";
    }

    function goTo(index) {
      active = (index + slides.length) % slides.length;

      if (track) {
        track.style.transform = `translateX(-${active * 100}%)`;
      }

      thumbs.forEach((thumb, i) => {
        const isCurrent = i === active;
        thumb.classList.toggle("border-2", isCurrent);
        thumb.classList.toggle("border-[#C22324]", isCurrent);
        thumb.classList.toggle("border", !isCurrent);
        thumb.classList.toggle("border-zinc-200", !isCurrent);
        thumb.classList.toggle("opacity-70", !isCurrent);
      });

      const currentSlide = slides[active];
      if (titleEl) titleEl.textContent = currentSlide.getAttribute("data-title") || "";
      if (subtitleEl) subtitleEl.textContent = currentSlide.getAttribute("data-subtitle") || "";
      if (counterEl) {
        counterEl.textContent = `${String(active + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
      }
      if (linkEl) {
        linkEl.href = currentSlide.getAttribute("data-link") || "pet-stretch-blow-molding-machine.html";
        linkEl.innerHTML = `${currentSlide.getAttribute("data-link-label") || "Explore"} &rarr;`;
      }
    }

    function startAuto() {
      stopAuto();
      resetProgressBar();
      timer = window.setInterval(() => {
        goTo(active + 1);
        resetProgressBar();
      }, INTERVAL_MS);
    }

    function stopAuto() {
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
      if (progressEl) {
        progressEl.style.transition = "none";
        progressEl.style.width = "0%";
      }
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        goTo(active - 1);
        startAuto();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        goTo(active + 1);
        startAuto();
      });
    }
    thumbs.forEach((thumb) => {
      thumb.addEventListener("click", () => {
        goTo(Number(thumb.getAttribute("data-hero-thumb")));
        startAuto();
      });
    });

    slider.addEventListener("mouseenter", stopAuto);
    slider.addEventListener("mouseleave", startAuto);
    slider.addEventListener("focusin", stopAuto);
    slider.addEventListener("focusout", startAuto);

    goTo(0);
    startAuto();
  }

  document.addEventListener("DOMContentLoaded", () => {
    initHeaderScroll();
    initMobileMenu();
    initFaqAccordions();
    initBackToTop();
    initVideoModal();
    initHeroSlider();

    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons();
    }

    const yearEl = document.getElementById("footer-year");
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear();
    }
  });
})();
