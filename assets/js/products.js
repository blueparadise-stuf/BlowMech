/**
 * Blowmech and Allied Machineries — Product & Technical Specification Data
 * Extensible catalog array supporting multiple machine families and brochure models.
 *
 * - All Electric Servo Series table values strictly follow the 2026 Brochure (Page 6).
 * - Newly added machine offerings (Hand Feed Automatic, Semi Auto, 20 Ltr Semi Auto)
 *   describe standard industrial architecture without fabricating unconfirmed Blowmech
 *   numerical BPH/kW figures; specs are marked "Available on Engineering Request".
 */

window.BLOWMECH_CATALOG = {
  seriesName: "Fully Automatic PET Stretch Blow Molding Machine — All Electric Servo Series",
  brochurePath: "assets/documents/blowmech-brochure-2026.pdf",

  productRange: [
    {
      id: "all-electric-servo-series",
      name: "Fully Automatic PET Stretch Blow Molding Machine",
      subtitle: "All Electric Servo Series (BAM-2/1000 & BAM-4/1000)",
      category: "Automatic",
      badge: "Flagship Series",
      image: "assets/images/machines/blowmech-all-electric-servo-cutout.png",
      imageAlt: "Blowmech Fully Automatic PET Stretch Blow Molding Machine — All Electric Servo Series",
      description:
        "High-speed fully automatic PET stretch blow molding platform with automated preform hopper, electric servo stretching unit, Norgren blowing valve manifold, IR preform oven, and direct neck-up discharge into air conveyors.",
      highlights: [
        "2 & 4 cavity configurations (3,600 – 7,200 BPH @ 1 Ltr per brochure table)",
        "200 – 1,500 ml bottle volume range (model dependent)",
        "Electric servo stretching & high-pressure wedge-lock clamping",
        "Air recovery system & optional Industry 4.0 Ready controller"
      ],
      specAction: { label: "View Brochure Specs", href: "pet-stretch-blow-molding-machine.html#specifications" }
    },
    {
      id: "hand-feed-automatic",
      name: "Hand Feed Automatic PET Stretch Blow Molding Machine",
      subtitle: "Compact Automatic Clamping & Blowing with Manual Preform Loading",
      category: "Automatic",
      badge: "Hand-Feed Automatic",
      image: "assets/images/machines/hand-feed-automatic-pet-blow-molding.png",
      imageAlt: "Blowmech Hand Feed Automatic PET Stretch Blow Molding Machine",
      description:
        "Engineered for medium-scale bottling plants seeking automated PLC-controlled heating, indexing, clamping, stretching, and high-pressure blowing with lower capital investment—operators load preforms manually without requiring an automatic hopper/elevator.",
      highlights: [
        "Manual preform feeding with automated PLC heating, transfer & blowing cycle",
        "Compact enclosed footprint with user-friendly HMI touchscreen console",
        "Quick mold changeover ideal for water, soft drinks, juice, dairy & household bottles",
        "Detailed cavity & BPH specs available on engineering request"
      ],
      specAction: { label: "Request Specifications", quoteModel: "Hand Feed Automatic PET Stretch Blow Molding Machine" }
    },
    {
      id: "semi-auto-pet",
      name: "Semi Auto PET Stretch Blow Molding Machine",
      subtitle: "Two-Stage Preform Heating & Pneumatic/Hydro-Pneumatic Blowing",
      category: "Semi-Automatic",
      badge: "Semi-Automatic",
      image: "assets/images/machines/semi-auto-pet-blow-molding.png",
      imageAlt: "Blowmech Semi Auto PET Stretch Blow Molding Machine",
      description:
        "Versatile two-unit semi-automatic PET stretch blow molding system pairing an independent infrared conveyorized preform heater with a rigid vertical clamping and blowing station—built for flexible multi-shape bottle runs and startup-to-medium production floors.",
      highlights: [
        "Separate IR preform heating tunnel with chilled water neck protection",
        "Manual & Auto cycle modes for easy testing, maintenance, and mold trials",
        "Space-saving two-unit layout with intuitive digital HMI temperature controls",
        "Detailed cavity & output specs available on engineering request"
      ],
      specAction: { label: "Request Specifications", quoteModel: "Semi Auto PET Stretch Blow Molding Machine" }
    },
    {
      id: "20-ltr-semi-auto",
      name: "20 Ltr Semi Auto PET Stretch Blow Molding Machine",
      subtitle: "Heavy-Duty Large-Format Jar & Dispenser Blowing System",
      category: "20 Ltr Jar",
      badge: "20 Ltr Jar Series",
      image: "assets/images/machines/20-ltr-semi-auto-pet-blow-molding.png",
      imageAlt: "Blowmech 20 Ltr Semi Auto PET Stretch Blow Molding Machine",
      description:
        "Purpose-built heavy-duty semi-automatic stretch blow molding machine engineered for large-capacity 20-litre packaged drinking water jars and bulk containers, combining high-force clamping with deep-penetration dual-zone infrared preform heating.",
      highlights: [
        "Designed for large-volume 20-litre water jars and bulk PET containers",
        "Heavy-duty long-stroke clamping & high-pressure blowing architecture",
        "High-intensity IR preform oven with dual-hand safety mold close controls",
        "Detailed utility & JPH specs available on engineering request"
      ],
      specAction: { label: "Request Specifications", quoteModel: "20 Ltr Semi Auto PET Stretch Blow Molding Machine" }
    }
  ],

  models: [
    {
      id: "bam-2-1000",
      name: "BAM-2/1000",
      variant: "Single Axis Electric Servo",
      cavities: "2 Cavities",
      outputAt1L: "3,600 BPH @ 1 Ltr",
      volumeRange: "200 – 1,000 ml",
      powerActual: "13.5 kW (55% load)",
      connectedLoad: "22.5 kW",
      airConsumptionHP: "125 CFM @ 1 Ltr",
      chilledWater: "5 TR (8–12 °C)",
      image: "assets/images/machines/machine-studio-view.jpg",
      imageAlt: "Blowmech BAM-2/1000 Single Axis Electric Servo PET Stretch Blow Molding Machine",
      summary:
        "Compact 2-cavity fully automatic PET stretch blow molding configuration engineered with electric servo stretching, 14 IR heaters, and low-footprint operation for medium-output bottling lines.",
      highlights: [
        "2 cavities | 100 mm cavity pitch",
        "3,600 BPH output at 1 litre container size",
        "200 – 1,000 ml container volume range",
        "13.5 kW actual power consumption (22.5 kW connected)"
      ]
    },
    {
      id: "bam-4-1000-single",
      name: "BAM-4/1000",
      variant: "Single Axis Electric Servo",
      cavities: "4 Cavities",
      outputAt1L: "5,400 BPH @ 1 Ltr",
      volumeRange: "200 – 1,500 ml",
      powerActual: "17.5 kW (55% load)",
      connectedLoad: "29.5 kW",
      airConsumptionHP: "187 CFM @ 1 Ltr",
      chilledWater: "6 TR (8–12 °C)",
      image: "assets/images/machines/all-electric-servo-main.jpg",
      imageAlt: "Blowmech BAM-4/1000 Single Axis Electric Servo 4-Cavity PET Stretch Blow Molding Machine",
      summary:
        "High-efficiency 4-cavity single-axis electric servo machine supporting wider 110 mm cavity pitch and container volumes up to 1,500 ml for mineral water, beverages, and packaging lines.",
      highlights: [
        "4 cavities | 110 mm cavity pitch",
        "5,400 BPH output at 1 litre container size",
        "200 – 1,500 ml container volume range",
        "17.5 kW actual power consumption (29.5 kW connected)"
      ]
    },
    {
      id: "bam-4-1000-all-electric",
      name: "BAM-4/1000",
      variant: "All Electric Servo",
      cavities: "4 Cavities",
      outputAt1L: "7,200 BPH @ 1 Ltr",
      volumeRange: "200 – 1,000 ml",
      powerActual: "27 kW (55% load)",
      connectedLoad: "49.5 kW",
      airConsumptionHP: "250 CFM @ 1 Ltr",
      chilledWater: "6 TR (8–12 °C)",
      image: "assets/images/machines/machine-front-hopper.jpg",
      imageAlt: "Blowmech BAM-4/1000 All Electric Servo High-Speed PET Stretch Blow Molding Machine",
      summary:
        "Flagship 4-cavity All Electric Servo configuration with 4 heating modules and 24 IR heaters, delivering up to 7,200 BPH at 1 litre with repeatable high-speed servo precision.",
      highlights: [
        "4 cavities | 100 mm cavity pitch | 4 heating modules",
        "7,200 BPH output at 1 litre container size",
        "24 IR heaters (48 kW heating power)",
        "27 kW actual power consumption (49.5 kW connected)"
      ]
    }
  ],

  specGroups: [
    {
      category: "Machine Details",
      rows: [
        { param: "Number of Cavities", unit: "Nos.", values: ["2", "4", "4"] },
        { param: "Cavity Pitch", unit: "mm", values: ["100", "110", "100"] },
        { param: "Mould Thickness", unit: "mm", values: ["180", "180", "180"] },
        { param: "Stretching Stroke", unit: "mm", values: ["450", "450", "450"] },
        { param: "Clamping Stroke", unit: "mm", values: ["70", "70", "70"] },
        { param: "Neck Outer Diameter (Min – Max)", unit: "mm", values: ["25–30", "25–30", "25–30"] }
      ]
    },
    {
      category: "Container & Production Output",
      rows: [
        { param: "Max. Product Diameter", unit: "mm", values: ["80", "80", "80"] },
        { param: "Max. Height", unit: "mm", values: ["280", "280", "280"] },
        { param: "Volume (Min – Max)*", unit: "ml", values: ["200–1000 ml", "200–1500 ml", "200–1000 ml*"] },
        { param: "Output at 1 Litre (200–1000 ml)", unit: "BPH", values: ["3600 @ 1 Ltr", "5400 @ 1 Ltr", "7200 @ 1 Ltr"] }
      ]
    },
    {
      category: "Heating & Connected Power",
      rows: [
        { param: "Length of Each Heating Module", unit: "mm", values: ["628 × 2", "628 × 2", "950 × 4"] },
        { param: "Heating Modules", unit: "Nos.", values: ["2", "2", "4"] },
        { param: "IR Heaters", unit: "Nos.", values: ["14", "14", "24"] },
        { param: "Total Heating Power", unit: "kW", values: ["21", "28", "48"] },
        { param: "Conveyor Motor & Blower", unit: "kW", values: ["1.5", "1.5", "1.5"] },
        { param: "Total Connected Load", unit: "kW", values: ["22.5", "29.5", "49.5"] },
        { param: "Actual Power Consumption (55%)", unit: "kW", values: ["13.5", "17.5", "27"] }
      ]
    },
    {
      category: "Air Consumption & Chilled Water",
      rows: [
        { param: "Operating Pressure (LP)", unit: "bar", values: ["8–10", "8–10", "8–10"] },
        { param: "LP Air Consumption (brochure entry)*", unit: "As printed*", values: ["60*", "80*", "80*"] },
        { param: "Blowing Pressure (HP)", unit: "bar", values: ["30–35", "30–35", "30–35"] },
        { param: "HP Air Consumption at 1 Litre", unit: "CFM", values: ["125", "187", "250"] },
        { param: "Chilled Water Temperature", unit: "°C", values: ["8–12 °C", "8–12 °C", "8–12 °C"] },
        { param: "Chilled Water Capacity", unit: "TR", values: ["5 TR", "6 TR", "6 TR"] }
      ]
    },
    {
      category: "Space & Machine Weight (Brochure Table)",
      rows: [
        { param: "Weight of Machine", unit: "Ton", values: ["To be confirmed", "4 Ton", "5 Ton"] },
        { param: "Machine + Preform Hopper Length (L)", unit: "mm", values: ["5245 (L)", "5245 (L)", "5310 (L)"] },
        { param: "Width (W)", unit: "mm", values: ["3480 (W)", "3470 (W)", "To be confirmed"] },
        { param: "Height (H)", unit: "mm", values: ["3660 (H)", "3660 (H)", "To be confirmed"] }
      ]
    }
  ]
};

(function () {
  let activeRangeFilter = "All";

  function createRangeCard(item) {
    const actionHtml = item.specAction.href
      ? `<a href="${item.specAction.href}" class="flex-1 text-center border border-[#C22324] text-[#C22324] hover:bg-[#C22324] hover:text-white text-xs font-semibold uppercase tracking-wider px-4 py-2.5 transition-colors">${item.specAction.label}</a>`
      : `<button type="button" data-quote-trigger data-quote-model="${item.specAction.quoteModel}" class="flex-1 text-center border border-[#C22324] text-[#C22324] hover:bg-[#C22324] hover:text-white text-xs font-semibold uppercase tracking-wider px-4 py-2.5 transition-colors">${item.specAction.label}</button>`;

    return `
      <article class="industrial-card bg-white border border-zinc-200 flex flex-col justify-between overflow-hidden group">
        <div>
          <div class="relative bg-[#F5F5F5] aspect-[16/10] overflow-hidden border-b border-zinc-200">
            <img
              src="${item.image}"
              alt="${item.imageAlt}"
              loading="lazy"
              class="w-full h-full object-contain p-2 transition-transform duration-500 group-hover:scale-105"
            />
            <div class="absolute top-3 left-3 bg-white/95 text-[#2B303A] border border-zinc-200 text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 shadow-sm">
              ${item.category}
            </div>
            <div class="absolute bottom-3 right-3 bg-[#C22324] text-white text-[11px] font-bold px-3 py-1">
              ${item.badge}
            </div>
          </div>
          <div class="p-6">
            <div class="text-xs font-semibold uppercase tracking-widest text-[#C22324] mb-1">
              ${item.subtitle}
            </div>
            <h3 class="text-xl font-bold text-[#2B303A] mb-2">${item.name}</h3>
            <p class="text-sm text-[#555555] leading-relaxed mb-4">${item.description}</p>
            <ul class="space-y-1.5 border-t border-zinc-100 pt-4 text-xs text-[#4B5563]">
              ${item.highlights
                .map(
                  (h) => `
                <li class="flex items-start gap-2">
                  <span class="w-1.5 h-1.5 rounded-full bg-[#C22324] mt-1.5 shrink-0"></span>
                  <span>${h}</span>
                </li>`
                )
                .join("")}
            </ul>
          </div>
        </div>
        <div class="px-6 pb-6 pt-2 flex flex-wrap gap-2.5">
          ${actionHtml}
          <button
            type="button"
            data-quote-trigger
            data-quote-model="${item.name}"
            class="flex-1 text-center bg-[#C22324] hover:bg-[#9E1B1C] text-white text-xs font-semibold uppercase tracking-wider px-4 py-2.5 transition-colors"
          >
            Enquire Now
          </button>
        </div>
      </article>
    `;
  }

  function renderProductRangeGrid() {
    const container = document.getElementById("product-range-grid");
    if (!container) return;
    const items =
      activeRangeFilter === "All"
        ? window.BLOWMECH_CATALOG.productRange
        : window.BLOWMECH_CATALOG.productRange.filter((p) => p.category === activeRangeFilter);
    container.innerHTML = items.map(createRangeCard).join("");
  }

  function createModelCard(model) {
    return `
      <article class="industrial-card bg-white border border-zinc-200 flex flex-col justify-between overflow-hidden group">
        <div>
          <div class="relative bg-zinc-100 aspect-[16/10] overflow-hidden border-b border-zinc-200">
            <img
              src="${model.image}"
              alt="${model.imageAlt}"
              loading="lazy"
              class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div class="absolute top-3 left-3 bg-white/95 text-[#2B303A] border border-zinc-200 text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 shadow-sm">
              ${model.cavities}
            </div>
            <div class="absolute bottom-3 right-3 bg-[#C22324] text-white text-xs font-bold px-3 py-1">
              ${model.outputAt1L}
            </div>
          </div>
          <div class="p-6">
            <div class="text-xs font-semibold uppercase tracking-widest text-[#C22324] mb-1">
              ${model.variant}
            </div>
            <h3 class="text-xl font-bold text-[#2B303A] mb-2">${model.name}</h3>
            <p class="text-sm text-[#555] leading-relaxed mb-4">${model.summary}</p>
            <ul class="space-y-1.5 border-t border-zinc-100 pt-4 text-xs text-[#343434]">
              ${model.highlights
                .map(
                  (h) => `
                <li class="flex items-start gap-2">
                  <span class="w-1.5 h-1.5 rounded-full bg-[#C22324] mt-1.5 shrink-0"></span>
                  <span>${h}</span>
                </li>`
                )
                .join("")}
            </ul>
          </div>
        </div>
        <div class="px-6 pb-6 pt-2 flex flex-wrap gap-2.5">
          <a
            href="pet-stretch-blow-molding-machine.html#specifications"
            class="flex-1 text-center border border-[#C22324] text-[#C22324] hover:bg-[#C22324] hover:text-white text-xs font-semibold uppercase tracking-wider px-4 py-2.5 transition-colors"
          >
            View Specifications
          </a>
          <button
            type="button"
            data-quote-trigger
            data-quote-model="${model.name} — ${model.variant}"
            class="flex-1 text-center bg-[#C22324] hover:bg-[#9E1B1C] text-white text-xs font-semibold uppercase tracking-wider px-4 py-2.5 transition-colors"
          >
            Request a Quote
          </button>
        </div>
      </article>
    `;
  }

  function renderFeaturedModels() {
    const container = document.getElementById("featured-models-grid");
    if (!container) return;
    container.innerHTML = window.BLOWMECH_CATALOG.models.map(createModelCard).join("");
  }

  function renderSpecTable() {
    const tbody = document.getElementById("spec-table-body");
    if (!tbody) return;
    let html = "";
    window.BLOWMECH_CATALOG.specGroups.forEach((group) => {
      html += `
        <tr class="bg-[#EEF1F5] text-[#C22324] border-y border-zinc-300">
          <td colspan="5" class="px-4 py-2.5 text-xs font-bold uppercase tracking-widest">
            ${group.category}
          </td>
        </tr>
      `;
      group.rows.forEach((row, idx) => {
        const bgClass = idx % 2 === 0 ? "bg-white" : "bg-[#F9FAFB]";
        html += `
          <tr class="${bgClass} border-b border-zinc-200 hover:bg-red-50/40 transition-colors">
            <td class="px-4 py-3 text-sm font-medium text-[#2B303A]">${row.param}</td>
            <td class="px-4 py-3 text-xs font-semibold text-[#777777]">${row.unit}</td>
            <td class="px-4 py-3 text-sm font-semibold text-[#2B303A] text-center">${row.values[0]}</td>
            <td class="px-4 py-3 text-sm font-semibold text-[#2B303A] text-center">${row.values[1]}</td>
            <td class="px-4 py-3 text-sm font-semibold text-[#C22324] text-center">${row.values[2]}</td>
          </tr>
        `;
      });
    });
    tbody.innerHTML = html;
  }

  function downloadSpecsCSV() {
    const lines = [
      "Category,Parameter,Units,BAM-2/1000 (Single Axis Electric Servo),BAM-4/1000 (Single Axis Electric Servo),BAM-4/1000 (All Electric Servo)"
    ];
    window.BLOWMECH_CATALOG.specGroups.forEach((group) => {
      group.rows.forEach((row) => {
        const esc = (v) => `"${String(v).replace(/"/g, '""')}"`;
        lines.push(
          [
            esc(group.category),
            esc(row.param),
            esc(row.unit),
            esc(row.values[0]),
            esc(row.values[1]),
            esc(row.values[2])
          ].join(",")
        );
      });
    });
    const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Blowmech-All-Electric-Servo-Technical-Specifications.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderProductRangeGrid();
    renderFeaturedModels();
    renderSpecTable();

    const rangeFilters = document.querySelectorAll("[data-range-filter]");
    rangeFilters.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeRangeFilter = btn.getAttribute("data-range-filter");
        rangeFilters.forEach((b) => {
          b.classList.remove("bg-[#C22324]", "text-white", "border-[#C22324]");
          b.classList.add("bg-white", "text-[#2B303A]", "border-zinc-300");
        });
        btn.classList.remove("bg-white", "text-[#2B303A]", "border-zinc-300");
        btn.classList.add("bg-[#C22324]", "text-white", "border-[#C22324]");
        renderProductRangeGrid();
      });
    });

    const csvBtn = document.getElementById("download-specs-csv");
    if (csvBtn) {
      csvBtn.addEventListener("click", downloadSpecsCSV);
    }
    const printBtn = document.getElementById("print-specs-btn");
    if (printBtn) {
      printBtn.addEventListener("click", () => window.print());
    }
  });
})();
