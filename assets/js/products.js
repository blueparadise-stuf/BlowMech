/**
 * Blowmech and Allied Machineries — Product & Technical Specification Data
 * Structured as an extensible catalog array so additional machine series and
 * models can be added cleanly without altering page templates.
 *
 * All specification values strictly follow the 2026 Company Brochure (Page 6)
 * and verified existing product documentation. Incomplete brochure entries are
 * explicitly flagged as "To be confirmed" rather than extrapolated.
 */

window.BLOWMECH_CATALOG = {
  seriesName: "Fully Automatic PET Stretch Blow Molding Machine — All Electric Servo Series",
  brochurePath: "assets/documents/blowmech-brochure-2026.pdf",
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
      image: "assets/images/machines/all-electric-servo-main.jpg",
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
      image: "assets/images/machines/machine-angle-1.jpg",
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
  ],

  subsystems: [
    {
      title: "Electric Servo Stretching Unit",
      badge: "Standard Feature",
      icon: "cpu",
      points: [
        "Precise bottle centring and uniform wall-thickness formation",
        "Stepless programmable stretching speed and stroke position",
        "No mechanical adjustments required when switching bottle sizes",
        "Smooth, silent, vibration-free operation with low maintenance"
      ]
    },
    {
      title: "High-Pressure Clamping Unit",
      badge: "Standard Feature",
      icon: "lock",
      points: [
        "Pneumatic / electric mold clamping configuration",
        "High-pressure wedge locking and mold compensation system",
        "Minimizes parting-line defects during high-pressure blowing",
        "Designed for rapid cycle times and consistent locking force"
      ]
    },
    {
      title: "Air Recovery & Management System",
      badge: "Energy Saver",
      icon: "wind",
      points: [
        "Optimized high-pressure air recovery circuit",
        "Sophisticated air management reduces overall compressor demand",
        "Lowers compressed air consumption and operating power costs"
      ]
    },
    {
      title: "Norgren Valve Manifold for Blowing",
      badge: "Pneumatic Precision",
      icon: "gauge",
      points: [
        "Proven high-pressure seal technology in a compact, lightweight block",
        "Higher flow rate with fast response time and cycle repeatability",
        "Low coil power draw (2 W per brochure; 1 W in earlier website spec)",
        "Reliable, maintenance-free valve operation"
      ]
    },
    {
      title: "Advanced IR Preform Heating Oven",
      badge: "Thermal Control",
      icon: "flame",
      points: [
        "Centralized heating control for uniform preform temperature profile",
        "Separated pre-heater oven equipped with single & double coated IR lamps",
        "Quick start-up and stable thermal conditioning across preform ranges"
      ]
    },
    {
      title: "Direct Bottle Discharge to Air Conveyor",
      badge: "Neck-Up Transfer",
      icon: "arrow-right-circle",
      points: [
        "Bottles are blown neck-up and discharged directly onto the air conveyor",
        "Eliminates cumbersome bottle tilting or post-blow re-orientation",
        "High-speed servo motor-controlled pick-and-place transfer unit"
      ]
    },
    {
      title: "Industry 4.0 Ready Controller",
      badge: "Optional Feature",
      icon: "activity",
      optional: true,
      points: [
        "Optional cloud-connected controller for live production monitoring",
        "Tracks machine uptime, downtime, alarms, and efficiency metrics",
        "Daily, weekly, and monthly graphical dashboards on PC or smartphone"
      ]
    }
  ],

  applications: [
    {
      title: "Mineral Water",
      image: "assets/images/applications/mineral-water.jpg",
      desc: "High-clarity PET bottles for packaged drinking water lines ranging from 200 ml single-serve packs to 1 L and 1.5 L formats (subject to model neck and volume limits)."
    },
    {
      title: "Soft Drinks & Carbonated Beverages",
      image: "assets/images/applications/soft-drinks.jpg",
      desc: "Pressure-resistant PET containers engineered with balanced biaxial stretching for carbonated soft drinks and soda packaging."
    },
    {
      title: "Juices & Ready-to-Drink",
      image: "assets/images/applications/juices.jpg",
      desc: "Uniform wall distribution and crisp neck finish precision for fruit juices, nectar, and flavoured beverage containers."
    },
    {
      title: "Milk & Dairy Packaging",
      image: "assets/images/applications/milk-dairy.jpg",
      desc: "Hygienic neck-up bottle handling suitable for dairy and flavoured milk PET bottle configurations."
    },
    {
      title: "Pharmaceuticals",
      image: "assets/images/applications/pharmaceuticals.jpg",
      desc: "Repeatable, clean electric servo molding for pharmaceutical syrups, liquid formulations, and healthcare containers."
    },
    {
      title: "Cosmetics & Personal Care",
      image: "assets/images/applications/cosmetics.jpg",
      desc: "Consistent surface clarity and aesthetic contour definition for cosmetic lotions, shampoos, and personal care bottles."
    },
    {
      title: "Household & Wide-Mouth Packaging",
      image: "assets/images/applications/households.jpg",
      desc: "Custom-configured molds and wide-mouth options (available as customized machine builds) for household liquids and utility containers."
    }
  ]
};

(function () {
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
            <div class="absolute top-3 left-3 bg-[#202124]/90 text-white text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1">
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
            <h3 class="text-xl font-bold text-[#202124] mb-2">${model.name}</h3>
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
            class="flex-1 text-center border border-[#202124] text-[#202124] hover:bg-[#202124] hover:text-white text-xs font-semibold uppercase tracking-wider px-4 py-2.5 transition-colors"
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
        <tr class="bg-[#202124] text-white">
          <td colspan="5" class="px-4 py-2.5 text-xs font-bold uppercase tracking-widest">
            ${group.category}
          </td>
        </tr>
      `;
      group.rows.forEach((row, idx) => {
        const bgClass = idx % 2 === 0 ? "bg-white" : "bg-[#F9FAFB]";
        html += `
          <tr class="${bgClass} border-b border-zinc-200 hover:bg-red-50/40 transition-colors">
            <td class="px-4 py-3 text-sm font-medium text-[#202124]">${row.param}</td>
            <td class="px-4 py-3 text-xs font-semibold text-[#777777]">${row.unit}</td>
            <td class="px-4 py-3 text-sm font-semibold text-[#202124] text-center">${row.values[0]}</td>
            <td class="px-4 py-3 text-sm font-semibold text-[#202124] text-center">${row.values[1]}</td>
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
    renderFeaturedModels();
    renderSpecTable();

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
