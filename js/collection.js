
const filterButtons = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery-item");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

const closeBtn = document.querySelector(".lightbox-close");
const prevBtn = document.querySelector(".lightbox-nav.prev");
const nextBtn = document.querySelector(".lightbox-nav.next");

let currentIndex = 0;
let visibleImages = [];

// Category Filtering
filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        const filter = button.dataset.filter;

        galleryItems.forEach(item => {

            const category = item.dataset.category;

            if (filter === "all" || category === filter) {
                item.classList.remove("hide");
                item.classList.add("show");
            } else {
                item.classList.add("hide");
                item.classList.remove("show");
            }

        });

    });

});

// Get Visible Images
function updateVisibleImages() {
    visibleImages = [...galleryItems].filter(item =>
        !item.classList.contains("hide")
    );
}

// Open Lightbox
galleryItems.forEach(item => {

    item.addEventListener("click", () => {

        updateVisibleImages();

        currentIndex = visibleImages.indexOf(item);

        showImage();

        lightbox.classList.add("active");
        document.body.style.overflow = "hidden";

    });

});

function showImage() {
    const image = visibleImages[currentIndex].querySelector("img");

    lightboxImg.src = image.src;
    lightboxImg.alt = image.alt;
}

// Next Image
nextBtn.addEventListener("click", () => {

    currentIndex++;

    if (currentIndex >= visibleImages.length) {
        currentIndex = 0;
    }

    showImage();

});

// Previous Image
prevBtn.addEventListener("click", () => {

    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = visibleImages.length - 1;
    }

    showImage();

});

// Close Lightbox
function closeLightbox() {
    lightbox.classList.remove("active");
    document.body.style.overflow = "";
}

closeBtn.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", event => {
    if (event.target === lightbox) {
        closeLightbox();
    }
});

// Keyboard Navigation
document.addEventListener("keydown", event => {

    if (!lightbox.classList.contains("active")) return;

    if (event.key === "Escape") {
        closeLightbox();
    }

    if (event.key === "ArrowRight") {
        nextBtn.click();
    }

    if (event.key === "ArrowLeft") {
        prevBtn.click();
    }

});



  document.addEventListener("DOMContentLoaded", () => {
    const groups = [
      { selector: ".fabric-header, .accessories-heading, .accessories-cta", cls: "dbg-reveal" },
      { selector: ".dbg-purpose-text, .dbg-editorial-footer, .dbg-lookbook-header, .collection-cta .cta-content", cls: "dbg-reveal dbg-left" },
      { selector: ".dbg-purpose-visuals, .dbg-vision-content, .collection-cta .cta-action", cls: "dbg-reveal dbg-right" },
      {
        selector: ".fabric-card, .dbg-card, .dbg-lookbook-card, .accessory-card",
        cls: "dbg-reveal dbg-pop",
        stagger: true
      }
    ];

    groups.forEach(({ selector, cls, stagger }) => {
      document.querySelectorAll(selector).forEach((el, idx) => {
        cls.split(" ").forEach(c => el.classList.add(c));
        if (stagger) {
          el.classList.add(`dbg-d${(idx % 4) + 1}`);
        }
      });
    });

    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
    );

    document.querySelectorAll(".dbg-reveal").forEach(el => io.observe(el));

    // Smoothly re-reveal visible fabric cards when a filter pill is clicked
    document.querySelectorAll(".fabric-filter").forEach(btn => {
      btn.addEventListener("click", () => {
        requestAnimationFrame(() => {
          document.querySelectorAll(".fabric-card:not(.hidden-card)").forEach((card, i) => {
            card.classList.remove("is-visible");
            card.style.transitionDelay = `${(i % 4) * 60}ms`;
            requestAnimationFrame(() => card.classList.add("is-visible"));
          });
        });
      });
    });
  });
