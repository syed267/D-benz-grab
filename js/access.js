  document.addEventListener("DOMContentLoaded", () => {
    const productsGrid = document.getElementById("productsGrid");
    const productCountText = document.getElementById("productCountText");
    const paginationBar = document.getElementById("paginationBar");
    const prevBtn = document.getElementById("prevPageBtn");
    const nextBtn = document.getElementById("nextPageBtn");
    const pageButtons = Array.from(paginationBar.querySelectorAll(".page-num"));
    const searchInput = document.getElementById("searchInput");
    const clearBtn = document.getElementById("clearFiltersBtn");
    const emptyState = document.getElementById("emptyState");
    const catalogTop = document.getElementById("catalogTop");

    const allCards = Array.from(productsGrid.querySelectorAll(".product-card"));
    const ITEMS_PER_PAGE = 12;
    let currentPage = 1;

    function getFilteredCards() {
      const term = searchInput ? searchInput.value.trim().toLowerCase() : "";
      if (!term) return allCards;

      return allCards.filter((card) => {
        const title = card.querySelector(".card-title")?.textContent.toLowerCase() || "";
        const badge = card.querySelector(".card-badge")?.textContent.toLowerCase() || "";
        return title.includes(term) || badge.includes(term);
      });
    }

    function renderPage(scrollToTop = false) {
      const filteredCards = getFilteredCards();
      const totalItems = filteredCards.length;
      const totalPages = Math.max(1, Math.ceil(totalItems / ITEMS_PER_PAGE));

      if (currentPage > totalPages) currentPage = totalPages;

      const start = (currentPage - 1) * ITEMS_PER_PAGE;
      const end = start + ITEMS_PER_PAGE;
      const visibleCards = new Set(filteredCards.slice(start, end));

      allCards.forEach((card) => {
        card.style.display = visibleCards.has(card) ? "" : "none";
      });

      if (emptyState) {
        emptyState.hidden = totalItems > 0;
      }

      if (productCountText) {
        productCountText.innerHTML = `<strong>${visibleCards.size}</strong> product${visibleCards.size === 1 ? "" : "s"} · Page ${currentPage} of ${totalPages}`;
      }

      pageButtons.forEach((btn) => {
        const pageNum = Number(btn.dataset.page);
        btn.style.display = pageNum <= totalPages ? "inline-flex" : "none";
        btn.classList.toggle("active", pageNum === currentPage);
      });

      prevBtn.disabled = currentPage <= 1;
      nextBtn.disabled = currentPage >= totalPages;
      paginationBar.style.display = totalItems === 0 ? "none" : "flex";

      if (scrollToTop && catalogTop) {
        catalogTop.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }

    pageButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        currentPage = Number(btn.dataset.page);
        renderPage(true);
      });
    });

    prevBtn.addEventListener("click", () => {
      if (currentPage > 1) {
        currentPage--;
        renderPage(true);
      }
    });

    nextBtn.addEventListener("click", () => {
      const totalPages = Math.max(1, Math.ceil(getFilteredCards().length / ITEMS_PER_PAGE));
      if (currentPage < totalPages) {
        currentPage++;
        renderPage(true);
      }
    });

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        currentPage = 1;
        renderPage(false);
      });
    }

    if (clearBtn && searchInput) {
      clearBtn.addEventListener("click", () => {
        searchInput.value = "";
        currentPage = 1;
        renderPage(false);
        searchInput.focus();
      });
    }

    renderPage(false);
  });


  
  document.addEventListener("DOMContentLoaded", () => {
    const wrapper = document.querySelector(".hr-catalog-wrapper");
    if (!wrapper) return;

    const metaBar = wrapper.querySelector(".catalog-meta");
    const paginationBar = wrapper.querySelector(".pagination-bar");
    [metaBar, paginationBar].forEach(el => el && el.classList.add("hr-reveal"));

    const animateVisibleCards = () => {
      const cards = [...wrapper.querySelectorAll(".product-card")].filter(
        card => card.offsetParent !== null
      );
      cards.forEach((card, i) => {
        card.classList.remove("is-in");
        card.classList.add("hr-reveal");
        card.style.transitionDelay = `${Math.min(i % 4, 3) * 65}ms`;
        requestAnimationFrame(() => card.classList.add("is-in"));
      });
    };

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          if (entry.target.matches(".products-grid")) {
            animateVisibleCards();
          } else {
            entry.target.classList.add("is-in");
          }
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );

    const grid = wrapper.querySelector(".products-grid");
    if (grid) observer.observe(grid);
    if (metaBar) observer.observe(metaBar);
    if (paginationBar) observer.observe(paginationBar);

    // Re-animate when search input, clear button, or pagination changes
    const searchInput = wrapper.querySelector('input[type="search"], input[type="text"]');
    if (searchInput) {
      searchInput.addEventListener("input", () => setTimeout(animateVisibleCards, 30));
    }

    wrapper.addEventListener("click", e => {
      if (e.target.closest(".hr-clear-btn, .page-num, .page-nav-btn")) {
        setTimeout(animateVisibleCards, 30);
      }
    });
  });
