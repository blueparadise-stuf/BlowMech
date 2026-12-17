/**
 * Blowmech and Allied Machineries — Machinery, Components & Factory Gallery + Lightbox
 */

window.BLOWMECH_GALLERY_ITEMS = [
  {
    src: "assets/images/machines/all-electric-servo-main.jpg",
    title: "Fully Automatic PET Stretch Blow Molding Machine",
    category: "Machines",
    caption: "All Electric Servo Series main assembly with integrated preform elevator and operator HMI console."
  },
  {
    src: "assets/images/machines/hand-feed-automatic-pet-blow-molding.png",
    title: "Hand Feed Automatic PET Stretch Blow Molding Machine",
    category: "Machines",
    caption: "Compact enclosed automatic clamping & blowing machine with manual preform loading and HMI console."
  },
  {
    src: "assets/images/machines/semi-auto-pet-blow-molding.png",
    title: "Semi Auto PET Stretch Blow Molding Machine",
    category: "Machines",
    caption: "Two-unit semi-automatic stretch blow molding station paired with an independent IR preform heating tunnel."
  },
  {
    src: "assets/images/machines/20-ltr-semi-auto-pet-blow-molding.png",
    title: "20 Ltr Semi Auto PET Stretch Blow Molding Machine",
    category: "Machines",
    caption: "Heavy-duty large-format semi-automatic blow molding machine engineered for 20-litre PET water jars."
  },
  {
    src: "assets/images/machines/machine-front-hopper.jpg",
    title: "Machine & Preform Hopper Lineup",
    category: "Machines",
    caption: "Complete machine footprint showing preform hopper, incline conveyor, and main blow molding enclosure."
  },
  {
    src: "assets/images/machines/ir-preform-heating-oven.jpg",
    title: "Infrared Preform Heating Oven",
    category: "Machines",
    caption: "Precision IR lamp oven heating preforms uniformly prior to stretch blow molding."
  },
  {
    src: "assets/images/components/blowing-valves-manifold.jpg",
    title: "Norgren Blowing Valves Manifold",
    category: "Components",
    caption: "High-pressure blowing valve manifold with advanced sealing and rapid cycle response."
  },
  {
    src: "assets/images/components/mold-clamping-unit.jpg",
    title: "Mold Clamping Unit",
    category: "Components",
    caption: "Heavy-duty clamping assembly with high-pressure wedge locking and compensation."
  },
  {
    src: "assets/images/components/bottle-ejector.jpg",
    title: "Bottle Ejector Mechanism",
    category: "Components",
    caption: "Automated neck-up bottle ejection station after mold opening."
  },
  {
    src: "assets/images/components/bottle-ejector-takeoff-unit.jpg",
    title: "Bottle Ejector & Takeoff Unit",
    category: "Components",
    caption: "Servo-controlled pick-and-place takeoff unit feeding bottles directly to the air conveyor."
  },
  {
    src: "assets/images/components/air-cooling-tunnel.jpg",
    title: "Air Cooling Tunnel",
    category: "Components",
    caption: "Integrated oven air cooling tunnel protecting preform necks during IR heating."
  },
  {
    src: "assets/images/components/electrical-control-panel.jpg",
    title: "Electrical Control Panel",
    category: "Components",
    caption: "Structured industrial wiring cabinet with labeled MCBs, relays, and PLC/servo distribution."
  },
  {
    src: "assets/images/components/preforms-hopper.jpg",
    title: "Preforms Hopper & Elevator",
    category: "Components",
    caption: "Stainless steel preform hopper and inclined elevator feeding the unscrambler unit."
  },
  {
    src: "assets/images/components/pet-bottle-blow-molds-1.jpg",
    title: "PET Bottle Blow Molds — Multi-Cavity",
    category: "Components",
    caption: "Precision CNC-machined multi-cavity PET bottle blow molds."
  },
  {
    src: "assets/images/components/pet-bottle-blow-molds-2.jpg",
    title: "PET Bottle Blow Molds — 4-Cavity Set",
    category: "Components",
    caption: "Matched 4-cavity blow mold set with precision base inserts."
  },
  {
    src: "assets/images/components/ss-air-tanks.jpg",
    title: "SS Air Receiver Tanks",
    category: "Components",
    caption: "Stainless steel air tanks supporting stabilized high-pressure and low-pressure blowing circuits."
  },
  {
    src: "assets/images/components/motorised-lubrication-pump.jpg",
    title: "Motorised Lubrication Pump",
    category: "Components",
    caption: "Automated motorised central lubrication system for continuous mechanical wear protection."
  },
  {
    src: "assets/images/factory/blowmech-facility-exterior.jpg",
    title: "Blowmech Manufacturing Plant Exterior",
    category: "Manufacturing",
    caption: "Blowmech and Allied Machineries production facility in Vasai East, Maharashtra."
  },
  {
    src: "assets/images/factory/fabrication-assembly-floor.jpg",
    title: "Heavy Structural Fabrication Floor",
    category: "Manufacturing",
    caption: "In-house heavy steel frame fabrication and structural machine base assembly."
  },
  {
    src: "assets/images/factory/manufacturing-infrastructure.jpg",
    title: "100,000 Sq. Ft. Assembly Infrastructure",
    category: "Manufacturing",
    caption: "Main assembly bay within Blowmech's 100,000 sq. ft. manufacturing facility."
  },
  {
    src: "assets/images/factory/cnc-vmc-machining.jpg",
    title: "CNC & VMC Precision Machining",
    category: "Manufacturing",
    caption: "Dedicated CNC and VMC machining center for precision machine and mold components."
  },
  {
    src: "assets/images/projects/water-line-floor-plan.jpg",
    title: "Reference Turnkey Water Line Floor Plan (Brochure Schematic)",
    category: "Projects",
    caption: "Brochure reference layout (60 ft × 115 ft) illustrating 4-cavity 5,400 BPH blow machine, 90/120 BPM filling & capping line, 8,000 LPH SS RO plant, BOPP labeling, and shrink wrapping."
  }
];

(function () {
  let currentFilter = "All";
  let currentFilteredItems = [...window.BLOWMECH_GALLERY_ITEMS];
  let currentIndex = 0;

  function renderGalleryGrid() {
    const grid = document.getElementById("product-gallery-grid");
    if (!grid) return;

    currentFilteredItems =
      currentFilter === "All"
        ? window.BLOWMECH_GALLERY_ITEMS
        : window.BLOWMECH_GALLERY_ITEMS.filter((item) => item.category === currentFilter);

    grid.innerHTML = currentFilteredItems
      .map(
        (item, idx) => `
      <button
        type="button"
        data-lightbox-idx="${idx}"
        class="group relative text-left bg-white border border-zinc-200 overflow-hidden industrial-card focus:outline-none focus:ring-2 focus:ring-[#C22324]"
      >
        <div class="aspect-[4/3] bg-zinc-100 overflow-hidden relative">
          <img
            src="${item.src}"
            alt="${item.title} — ${item.caption}"
            loading="lazy"
            class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div class="absolute inset-0 bg-white/0 group-hover:bg-white/25 transition-colors flex items-center justify-center">
            <span class="opacity-0 group-hover:opacity-100 transition-opacity bg-white text-[#2B303A] border border-zinc-200 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider shadow-md">
              View Full Size
            </span>
          </div>
          <span class="absolute top-2.5 left-2.5 bg-white/95 text-[#2B303A] border border-zinc-200 text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 shadow-sm">
            ${item.category}
          </span>
        </div>
        <div class="p-3.5 border-t border-zinc-100">
          <h4 class="text-sm font-bold text-[#202124] truncate">${item.title}</h4>
          <p class="text-xs text-[#777777] line-clamp-2 mt-1">${item.caption}</p>
        </div>
      </button>
    `
      )
      .join("");

    grid.querySelectorAll("[data-lightbox-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openLightbox(Number(btn.getAttribute("data-lightbox-idx")));
      });
    });
  }

  function ensureLightboxModal() {
    let modal = document.getElementById("bm-lightbox");
    if (modal) return modal;

    modal = document.createElement("div");
    modal.id = "bm-lightbox";
    modal.className =
      "modal-backdrop fixed inset-0 z-[100] bg-slate-900/55 backdrop-blur-sm flex items-center justify-center p-4 md:p-8";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-label", "Image preview");
    modal.innerHTML = `
      <div class="relative max-w-5xl w-full bg-white border border-zinc-200 shadow-2xl overflow-hidden">
        <div class="flex items-center justify-between px-4 py-3 border-b border-zinc-200 bg-[#F5F5F5]">
          <div>
            <span id="lb-category" class="text-[10px] font-bold uppercase tracking-widest text-[#C22324] block"></span>
            <h3 id="lb-title" class="text-sm md:text-base font-bold text-[#2B303A]"></h3>
          </div>
          <button
            type="button"
            id="lb-close"
            class="text-[#555] hover:text-[#C22324] p-2 border border-zinc-300 bg-white transition-colors"
            aria-label="Close image preview"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
        </div>
        <div class="relative bg-[#F8F9FB] flex items-center justify-center max-h-[72vh] overflow-auto">
          <img id="lb-img" src="" alt="" class="max-h-[72vh] w-auto object-contain mx-auto" />
          <button
            type="button"
            id="lb-prev"
            class="absolute left-3 top-1/2 -translate-y-1/2 bg-white/95 hover:bg-[#C22324] text-[#2B303A] hover:text-white p-2.5 border border-zinc-300 shadow-md transition-colors"
            aria-label="Previous image"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m15 18-6-6 6-6"/></svg>
          </button>
          <button
            type="button"
            id="lb-next"
            class="absolute right-3 top-1/2 -translate-y-1/2 bg-white/95 hover:bg-[#C22324] text-[#2B303A] hover:text-white p-2.5 border border-zinc-300 shadow-md transition-colors"
            aria-label="Next image"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg>
          </button>
        </div>
        <div class="px-4 py-3 bg-[#F5F5F5] border-t border-zinc-200 flex items-center justify-between gap-4">
          <p id="lb-caption" class="text-xs text-[#555555]"></p>
          <span id="lb-counter" class="text-xs font-mono text-[#777777] shrink-0"></span>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    modal.querySelector("#lb-close").addEventListener("click", closeLightbox);
    modal.querySelector("#lb-prev").addEventListener("click", () => stepLightbox(-1));
    modal.querySelector("#lb-next").addEventListener("click", () => stepLightbox(1));
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
      if (!modal.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
    });

    return modal;
  }

  function updateLightboxContent() {
    const modal = ensureLightboxModal();
    const item = currentFilteredItems[currentIndex];
    if (!item) return;
    modal.querySelector("#lb-img").src = item.src;
    modal.querySelector("#lb-img").alt = item.title;
    modal.querySelector("#lb-title").textContent = item.title;
    modal.querySelector("#lb-category").textContent = item.category;
    modal.querySelector("#lb-caption").textContent = item.caption;
    modal.querySelector("#lb-counter").textContent = `${currentIndex + 1} / ${currentFilteredItems.length}`;
  }

  function openLightbox(idx) {
    currentIndex = idx;
    const modal = ensureLightboxModal();
    updateLightboxContent();
    modal.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function openSingleLightbox(src, title, category, caption) {
    currentFilteredItems = [{ src, title, category: category || "Preview", caption: caption || title }];
    openLightbox(0);
  }

  function closeLightbox() {
    const modal = document.getElementById("bm-lightbox");
    if (modal) modal.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  function stepLightbox(delta) {
    if (!currentFilteredItems.length) return;
    currentIndex = (currentIndex + delta + currentFilteredItems.length) % currentFilteredItems.length;
    updateLightboxContent();
  }

  document.addEventListener("DOMContentLoaded", () => {
    const filterBtns = document.querySelectorAll("[data-gallery-filter]");
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        currentFilter = btn.getAttribute("data-gallery-filter");
        filterBtns.forEach((b) => {
          b.classList.remove("bg-[#C22324]", "text-white", "border-[#C22324]");
          b.classList.add("bg-white", "text-[#202124]", "border-zinc-300");
        });
        btn.classList.remove("bg-white", "text-[#202124]", "border-zinc-300");
        btn.classList.add("bg-[#C22324]", "text-white", "border-[#C22324]");
        renderGalleryGrid();
      });
    });

    renderGalleryGrid();

    // Standalone lightbox triggers on Home & About pages
    document.querySelectorAll("[data-lightbox-single]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        openSingleLightbox(
          el.getAttribute("data-src"),
          el.getAttribute("data-title") || "Blowmech Machinery",
          el.getAttribute("data-category") || "Gallery",
          el.getAttribute("data-caption") || ""
        );
      });
    });
  });
})();
