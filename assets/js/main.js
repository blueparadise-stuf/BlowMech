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
            "modal-backdrop fixed inset-0 z-[105] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4";
          modal.innerHTML = `
            <div class="relative w-full max-w-4xl bg-[#202124] border border-zinc-700 shadow-2xl">
              <div class="flex items-center justify-between px-4 py-3 border-b border-zinc-800">
                <span class="text-xs font-bold uppercase tracking-widest text-white">Blowmech Machine Operation Video</span>
                <button type="button" id="video-modal-close" class="text-zinc-300 hover:text-white p-1" aria-label="Close video">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
                </button>
              </div>
              <div class="aspect-video bg-black">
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

  document.addEventListener("DOMContentLoaded", () => {
    initHeaderScroll();
    initMobileMenu();
    initFaqAccordions();
    initBackToTop();
    initVideoModal();

    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons();
    }

    const yearEl = document.getElementById("footer-year");
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear();
    }
  });
})();
