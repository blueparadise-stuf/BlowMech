/**
 * Blowmech and Allied Machineries — Form Validation, Quote Modal & Real Dispatch
 *
 * No fake success messages:
 * - If a <form> specifies a real backend endpoint via `data-endpoint="https://..."`
 *   (e.g., Formspree, Web3Forms, or a custom PHP/server handler), the form submits
 *   via fetch POST and reports the actual HTTP response.
 * - On pure static hosting without a configured backend (`data-endpoint=""`),
 *   after validating inputs, this script builds a ready-to-send payload and offers
 *   one-click dispatch via WhatsApp (+91 7486860683) or the user's Email client
 *   (purchase@blowmech.com), plus clipboard copy.
 */

(function () {
  const WHATSAPP_NUMBER = "917486860683";
  const PRIMARY_EMAIL = "purchase@blowmech.com";

  function validateField(input) {
    const val = (input.value || "").trim();
    const required = input.hasAttribute("required");
    if (required && !val) {
      return "This field is required.";
    }
    if (input.type === "email" && val) {
      const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
      if (!ok) return "Please enter a valid email address.";
    }
    if (input.type === "tel" && val) {
      const digits = val.replace(/\D/g, "");
      if (digits.length < 7) return "Please enter a valid contact number.";
    }
    return "";
  }

  function formatEnquiryText(form) {
    const data = new FormData(form);
    const lines = ["Blowmech Website Enquiry", "------------------------"];
    for (const [key, value] of data.entries()) {
      const cleanVal = String(value).trim();
      if (!cleanVal) continue;
      const label = key
        .replace(/_/g, " ")
        .replace(/\b\w/g, (c) => c.toUpperCase());
      lines.push(`${label}: ${cleanVal}`);
    }
    lines.push(`Page: ${window.location.href}`);
    return lines.join("\n");
  }

  function clearErrors(form) {
    form.querySelectorAll(".field-error").forEach((el) => el.remove());
    form.querySelectorAll("[aria-invalid='true']").forEach((el) => {
      el.removeAttribute("aria-invalid");
      el.classList.remove("border-[#C22324]");
    });
  }

  function showFieldError(input, message) {
    input.setAttribute("aria-invalid", "true");
    input.classList.add("border-[#C22324]");
    const err = document.createElement("p");
    err.className = "field-error text-xs text-[#C22324] mt-1 font-medium";
    err.textContent = message;
    input.parentElement.appendChild(err);
  }

  async function handleFormSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    clearErrors(form);

    let firstInvalid = null;
    const fields = form.querySelectorAll("input, select, textarea");
    fields.forEach((field) => {
      const msg = validateField(field);
      if (msg) {
        showFieldError(field, msg);
        if (!firstInvalid) firstInvalid = field;
      }
    });

    const statusBox = form.querySelector("[data-form-status]");
    if (firstInvalid) {
      firstInvalid.focus();
      if (statusBox) {
        statusBox.innerHTML = `
          <div class="p-3.5 bg-red-50 border border-[#C22324]/40 text-xs text-[#9E1B1C] font-medium">
            Please check the highlighted fields before continuing.
          </div>
        `;
      }
      return;
    }

    const endpoint = (form.getAttribute("data-endpoint") || "").trim();
    const summaryText = formatEnquiryText(form);
    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(summaryText)}`;
    const subject = encodeURIComponent(
      `Enquiry — ${form.querySelector('[name="product_interested"], [name="service_type"], [name="subject"]')?.value || "PET Stretch Blow Molding Machine"}`
    );
    const mailtoUrl = `mailto:${PRIMARY_EMAIL}?subject=${subject}&body=${encodeURIComponent(summaryText)}`;

    if (endpoint) {
      const submitBtn = form.querySelector('[type="submit"]');
      const origText = submitBtn ? submitBtn.innerHTML : "";
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Submitting...";
      }
      try {
        const res = await fetch(endpoint, {
          method: "POST",
          body: new FormData(form),
          headers: { Accept: "application/json" }
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        if (statusBox) {
          statusBox.innerHTML = `
            <div class="p-4 bg-emerald-50 border border-emerald-300 text-xs text-emerald-900">
              <strong class="block text-sm mb-1">Enquiry Submitted Successfully</strong>
              Thank you. Your enquiry has been transmitted to Blowmech and Allied Machineries.
            </div>
          `;
        }
        form.reset();
      } catch (err) {
        if (statusBox) {
          statusBox.innerHTML = `
            <div class="p-4 bg-red-50 border border-[#C22324]/40 text-xs text-[#9E1B1C] space-y-2">
              <strong class="block text-sm">Direct server submission unavailable (${err.message}).</strong>
              <p>Send your validated enquiry directly via WhatsApp or Email:</p>
              <div class="flex flex-wrap gap-2 pt-1">
                <a href="${waUrl}" target="_blank" rel="noopener" class="inline-flex items-center gap-1.5 bg-[#25D366] text-white px-3.5 py-2 font-semibold">Send via WhatsApp</a>
                <a href="${mailtoUrl}" class="inline-flex items-center gap-1.5 bg-[#C22324] hover:bg-[#9E1B1C] text-white px-3.5 py-2 font-semibold">Open Email Draft</a>
              </div>
            </div>
          `;
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = origText;
        }
      }
      return;
    }

    // Static hosting mode: present genuine instant dispatch actions (no fake success)
    if (statusBox) {
      statusBox.innerHTML = `
        <div class="p-4 bg-[#F5F5F5] border-l-4 border-[#C22324] text-xs text-[#202124] space-y-3">
          <div>
            <strong class="block text-sm font-bold text-[#202124]">Enquiry Ready to Send</strong>
            <p class="text-[#555] mt-1">
              Static hosting mode is active (no backend mail server connected). Choose how you would like to transmit your enquiry to Blowmech:
            </p>
          </div>
          <div class="flex flex-wrap gap-2.5">
            <a href="${waUrl}" target="_blank" rel="noopener" class="inline-flex items-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white px-4 py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors">
              Send via WhatsApp (+91 74868 60683)
            </a>
            <a href="${mailtoUrl}" class="inline-flex items-center gap-2 bg-[#C22324] hover:bg-[#9E1B1C] text-white px-4 py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors">
              Email (${PRIMARY_EMAIL})
            </a>
            <button type="button" data-copy-enquiry class="inline-flex items-center gap-2 border border-zinc-400 bg-white hover:bg-zinc-100 text-[#202124] px-3.5 py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors">
              Copy Summary
            </button>
          </div>
        </div>
      `;
      const copyBtn = statusBox.querySelector("[data-copy-enquiry]");
      if (copyBtn) {
        copyBtn.addEventListener("click", async () => {
          try {
            await navigator.clipboard.writeText(summaryText);
            copyBtn.textContent = "Copied!";
            setTimeout(() => (copyBtn.textContent = "Copy Summary"), 2000);
          } catch {
            copyBtn.textContent = "Copy failed";
          }
        });
      }
    }
  }

  function ensureQuoteModal() {
    let modal = document.getElementById("bm-quote-modal");
    if (modal) return modal;

    modal = document.createElement("div");
    modal.id = "bm-quote-modal";
    modal.className =
      "modal-backdrop fixed inset-0 z-[95] bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-labelledby", "quote-modal-title");
    modal.innerHTML = `
      <div class="relative w-full max-w-xl bg-white border border-zinc-200 shadow-2xl my-8">
        <div class="bg-[#F5F5F5] text-[#2B303A] px-6 py-4 flex items-center justify-between border-b-4 border-[#C22324]">
          <div>
            <span class="text-[10px] font-bold uppercase tracking-widest text-[#C22324] block">Blowmech and Allied Machineries</span>
            <h3 id="quote-modal-title" class="text-lg font-bold">Request a Machine Quotation</h3>
          </div>
          <button type="button" id="quote-modal-close" class="text-[#555] hover:text-[#C22324] p-1.5" aria-label="Close quote modal">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
        </div>
        <form data-bm-form data-endpoint="" novalidate class="p-6 space-y-4">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="block text-xs font-semibold uppercase tracking-wider text-[#343434] mb-1">Full Name *</label>
              <input type="text" name="full_name" required placeholder="Your full name" class="w-full border border-zinc-300 px-3 py-2 text-sm focus:outline-none focus:border-[#C22324]" />
            </div>
            <div>
              <label class="block text-xs font-semibold uppercase tracking-wider text-[#343434] mb-1">Company Name *</label>
              <input type="text" name="company_name" required placeholder="Organisation / Plant name" class="w-full border border-zinc-300 px-3 py-2 text-sm focus:outline-none focus:border-[#C22324]" />
            </div>
            <div>
              <label class="block text-xs font-semibold uppercase tracking-wider text-[#343434] mb-1">Email *</label>
              <input type="email" name="email" required placeholder="name@company.com" class="w-full border border-zinc-300 px-3 py-2 text-sm focus:outline-none focus:border-[#C22324]" />
            </div>
            <div>
              <label class="block text-xs font-semibold uppercase tracking-wider text-[#343434] mb-1">Phone / WhatsApp *</label>
              <input type="tel" name="phone" required placeholder="+91 98XXXXXXXX" class="w-full border border-zinc-300 px-3 py-2 text-sm focus:outline-none focus:border-[#C22324]" />
            </div>
            <div>
              <label class="block text-xs font-semibold uppercase tracking-wider text-[#343434] mb-1">Model / Product Interested In</label>
              <select id="quote-modal-model" name="product_interested" class="w-full border border-zinc-300 px-3 py-2 text-sm bg-white focus:outline-none focus:border-[#C22324]">
                <option value="All Electric Servo Series (General)">All Electric Servo Series (General)</option>
                <option value="BAM-2/1000 — Single Axis Electric Servo">BAM-2/1000 — Single Axis Electric Servo (3,600 BPH)</option>
                <option value="BAM-4/1000 — Single Axis Electric Servo">BAM-4/1000 — Single Axis Electric Servo (5,400 BPH)</option>
                <option value="BAM-4/1000 — All Electric Servo">BAM-4/1000 — All Electric Servo (7,200 BPH)</option>
                <option value="Hand Feed Automatic PET Stretch Blow Molding Machine">Hand Feed Automatic PET Stretch Blow Molding Machine</option>
                <option value="Semi Auto PET Stretch Blow Molding Machine">Semi Auto PET Stretch Blow Molding Machine</option>
                <option value="20 Ltr Semi Auto PET Stretch Blow Molding Machine">20 Ltr Semi Auto PET Stretch Blow Molding Machine</option>
                <option value="Customized Machine / Wide-Mouth Solution">Customized Machine / Wide-Mouth Solution</option>
                <option value="Genuine Spare Parts & Maintenance">Genuine Spare Parts & Maintenance</option>
              </select>
            </div>
            <div>
              <label class="block text-xs font-semibold uppercase tracking-wider text-[#343434] mb-1">Required Production Capacity</label>
              <input type="text" name="required_capacity" placeholder="e.g., 5,400 BPH @ 1 Ltr" class="w-full border border-zinc-300 px-3 py-2 text-sm focus:outline-none focus:border-[#C22324]" />
            </div>
          </div>
          <div>
            <label class="block text-xs font-semibold uppercase tracking-wider text-[#343434] mb-1">Project / Bottle Requirements *</label>
            <textarea name="message" required rows="3" placeholder="Bottle volume (ml), neck size (mm), application, and delivery location..." class="w-full border border-zinc-300 px-3 py-2 text-sm focus:outline-none focus:border-[#C22324]"></textarea>
          </div>
          <div data-form-status></div>
          <div class="flex flex-wrap items-center justify-between gap-3 pt-2">
            <span class="text-[11px] text-[#777777]">Direct line: +91 74868 60683</span>
            <button type="submit" class="bg-[#C22324] hover:bg-[#9E1B1C] text-white text-xs font-bold uppercase tracking-wider px-6 py-3 transition-colors">
              Prepare Enquiry
            </button>
          </div>
        </form>
      </div>
    `;
    document.body.appendChild(modal);

    const form = modal.querySelector("[data-bm-form]");
    form.addEventListener("submit", handleFormSubmit);

    modal.querySelector("#quote-modal-close").addEventListener("click", closeQuoteModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeQuoteModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("is-open")) {
        closeQuoteModal();
      }
    });

    return modal;
  }

  function openQuoteModal(preselectModel) {
    const modal = ensureQuoteModal();
    const select = modal.querySelector("#quote-modal-model");
    if (select && preselectModel) {
      const match = Array.from(select.options).find((opt) =>
        opt.value.toLowerCase().includes(preselectModel.toLowerCase().slice(0, 14))
      );
      if (match) select.value = match.value;
    }
    modal.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function closeQuoteModal() {
    const modal = document.getElementById("bm-quote-modal");
    if (modal) modal.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-bm-form]").forEach((form) => {
      form.addEventListener("submit", handleFormSubmit);
    });

    document.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-quote-trigger]");
      if (!trigger) return;
      e.preventDefault();
      openQuoteModal(trigger.getAttribute("data-quote-model") || "");
    });
  });
})();
