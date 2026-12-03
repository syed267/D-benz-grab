(function () {
      const QUOTE_CONFIG = {
        web3Endpoint: "https://api.web3forms.com/submit",
        perks: [
          {
            icon: "⏱",
            title: "Reply within one business day",
            desc: "A specialist, not an auto-responder."
          },
          {
            icon: "✦",
            title: "Bulk pricing, no hidden extras",
            desc: "Embroidery, labelling and packing included in the quote."
          }
        ],
        quantities: [
          "25 - 100 pcs",
          "100 - 500 pcs",
          "500 - 2,000 pcs",
          "2,000+ pcs",
          "Not sure yet"
        ],
        defaultQuantity: "25 - 100 pcs"
      };

      // Render left-column highlights
      const perksList = document.getElementById("perksList");
      perksList.innerHTML = QUOTE_CONFIG.perks
        .map(
          (perk) => `
            <div class="perk-item">
              <div class="perk-icon">${perk.icon}</div>
              <div>
                <div class="perk-title">${perk.title}</div>
                <div class="perk-desc">${perk.desc}</div>
              </div>
            </div>
          `
        )
        .join("");

      // Render quantity chips and sync hidden input for Web3Forms
      const chipsContainer = document.getElementById("quantityChips");
      const qtyHiddenInput = document.getElementById("approxQuantityInput");
      let selectedQuantity = QUOTE_CONFIG.defaultQuantity;
      qtyHiddenInput.value = selectedQuantity;

      chipsContainer.innerHTML = QUOTE_CONFIG.quantities
        .map(
          (qty) =>
            `<button type="button" class="chip ${qty === selectedQuantity ? "active" : ""}" data-qty="${qty}">${qty}</button>`
        )
        .join("");

      chipsContainer.addEventListener("click", (e) => {
        const chip = e.target.closest(".chip");
        if (!chip) return;
        selectedQuantity = chip.dataset.qty;
        qtyHiddenInput.value = selectedQuantity;
        chipsContainer.querySelectorAll(".chip").forEach((btn) => {
          btn.classList.toggle("active", btn === chip);
        });
      });

      // Character counter (0/1200)
      const reqTextarea = document.getElementById("requirements");
      const charCount = document.getElementById("charCount");
      const maxChars = Number(reqTextarea.getAttribute("maxlength")) || 1200;

      reqTextarea.addEventListener("input", () => {
        charCount.textContent = `${reqTextarea.value.length}/${maxChars}`;
      });

      // Web3Forms submission handler
      const form = document.getElementById("bulkQuoteForm");
      const submitBtn = document.getElementById("submitBtn");
      const submitBtnText = document.getElementById("submitBtnText");
      const statusMsg = document.getElementById("statusMsg");

      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        statusMsg.classList.remove("error");

        const nameVal = document.getElementById("name").value.trim();
        const emailVal = document.getElementById("email").value.trim();

        if (!nameVal || !emailVal) {
          statusMsg.classList.add("error");
          statusMsg.textContent = "Please enter your name and email address.";
          return;
        }

        const formData = new FormData(form);
        formData.append("replyto", emailVal);
        const payload = Object.fromEntries(formData.entries());

        if (!payload.access_key || payload.access_key === "YOUR_WEB3FORMS_ACCESS_KEY") {
          statusMsg.classList.add("error");
          statusMsg.textContent = "Please add your Web3Forms access_key in the form before sending.";
          return;
        }

        submitBtn.disabled = true;
        submitBtnText.textContent = "Sending...";
        statusMsg.textContent = "Sending your bulk quote inquiry...";

        try {
          const response = await fetch(QUOTE_CONFIG.web3Endpoint, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json"
            },
            body: JSON.stringify(payload)
          });

          const data = await response.json();

          if (response.ok && data.success) {
            statusMsg.textContent = `Thank you, ${nameVal}! Your bulk quote inquiry (${selectedQuantity}) has been sent to D'BENZ GARB.`;
            form.reset();
            charCount.textContent = `0/${maxChars}`;
            selectedQuantity = QUOTE_CONFIG.defaultQuantity;
            qtyHiddenInput.value = selectedQuantity;
            chipsContainer.querySelectorAll(".chip").forEach((btn) => {
              btn.classList.toggle("active", btn.dataset.qty === selectedQuantity);
            });
          } else {
            throw new Error(data.message || "Could not send inquiry. Please try again.");
          }
        } catch (error) {
          statusMsg.classList.add("error");
          statusMsg.textContent = error.message || "Network error while sending inquiry.";
        } finally {
          submitBtn.disabled = false;
          submitBtnText.textContent = "Send inquiry";
        }
      });
    })();

  
  document.addEventListener("DOMContentLoaded", () => {
    const targets = [
      { selector: ".inquiry-wrapper > div:first-child, .feedback-wrapper > div:first-child", cls: "q-reveal" },
      { selector: ".form-card", cls: "q-reveal q-delay-2" },
      { selector: ".perk-item", cls: "q-reveal", stagger: true }
    ];

    targets.forEach(({ selector, cls, stagger }) => {
      document.querySelectorAll(selector).forEach((el, idx) => {
        cls.split(" ").forEach(c => el.classList.add(c));
        if (stagger) el.classList.add(`q-delay-${(idx % 3) + 1}`);
      });
    });

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-shown");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );

    document.querySelectorAll(".q-reveal").forEach(el => observer.observe(el));

    // Toggle active visual state on quantity/category chips
    document.querySelectorAll(".chips-group").forEach(group => {
      group.addEventListener("click", e => {
        const chip = e.target.closest(".chip");
        if (!chip) return;
        group.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
        chip.classList.add("active");
      });
    });

    // Toggle active state on star rating buttons
    document.querySelectorAll(".star-rating").forEach(rating => {
      rating.addEventListener("click", e => {
        const btn = e.target.closest(".star-btn");
        if (!btn) return;
        const stars = [...rating.querySelectorAll(".star-btn")];
        const idx = stars.indexOf(btn);
        stars.forEach((s, i) => s.classList.toggle("active", i <= idx));
      });
    });
  });
