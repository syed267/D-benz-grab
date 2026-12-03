(function(){
  /* ADD YOUR OWN PHOTOS in "img" (file path, URL or data: URI). */
  var items=[
    {t:"Custom Designs",d:"Uniform styles tailored to your organisation’s needs.",img:"ass/cd.webp",g:"linear-gradient(160deg,#8b5cf6,#3b0f8c 70%,#1a0638)"},
    {t:"Logo Embroidery",d:"Professional logo embroidery for brand recognition.",img:"ass/bl.webp",g:"linear-gradient(160deg,#e0338f,#8e1250 70%,#2b0618)"},
    {t:"Custom Printing",d:"Personalised prints, names and branding elements.",img:"ass/cp.webp",g:"linear-gradient(160deg,#ffd23f,#d6730f 60%,#5a1b2e)"},
    {t:"Fabric & Colour Selection",d:"Choose suitable fabrics and colours that match your identity.",img:"ass/cpp.webp",g:"linear-gradient(160deg,#6d28d9,#c2185b 80%,#2a0a2e)"},
    {t:"Size & Fit Options",d:"Uniforms designed for different sizes and fitting preferences.",img:"ass/fit.webp",g:"linear-gradient(160deg,#a78bfa,#5b21b6 65%,#1d0a45)"},
    {t:"Accessories & Add-ons",d:"Matching ties, belts, caps, aprons and other uniform essentials.",img:"ass/addon.webp",g:"linear-gradient(160deg,#c2185b,#6b0f3e 65%,#240616)"}
  ];
  function tile(x,n){
    var title=x.t.replace(/&/g,"&amp;");
    var photo=x.img?'<img class="mtb-photo" src="'+x.img+'" alt="'+title+'" loading="lazy"><span class="mtb-tint"></span>':"";
    return '<article class="mtb-tile'+(x.img?" mtb-tile--photo":"")+'" style="--mtb-g:'+x.g+'">'+photo
      +'<div class="mtb-caption"><span class="mtb-num">'+("0"+(n+1)).slice(-2)+'</span><h3 class="mtb-tile-title">'+title+'</h3><p class="mtb-tile-text">'+x.d+'</p></div></article>';
  }
  function fill(id,from,to){
    var set=items.slice(from,to).map(function(x,k){return tile(x,from+k)}).join("");
    var half=set+set;
    document.getElementById(id).innerHTML=half+half;
  }
  fill("mtb-belt-1",0,6);
})();



  document.addEventListener("DOMContentLoaded", () => {
    // Auto-assign reveal directions to key sections
    const revealTargets = [
      { selector: ".who-content", cls: "reveal reveal-left" },
      { selector: ".who-video", cls: "reveal reveal-right" },
      { selector: ".founder-image", cls: "reveal reveal-left" },
      { selector: ".founder-content", cls: "reveal reveal-right" },
      { selector: ".ind-head, .manufacturing-heading, .mtb-header, .why-intro, .testimonials-header", cls: "reveal" },
      { selector: ".accordion", cls: "reveal reveal-scale" },
      { selector: ".process-card, .reason-card, .testimonial-card, .footer-grid > div", cls: "reveal", stagger: true }
    ];

    revealTargets.forEach(({ selector, cls, stagger }) => {
      document.querySelectorAll(selector).forEach((el, index) => {
        cls.split(" ").forEach(c => el.classList.add(c));
        if (stagger) {
          el.classList.add(`reveal-delay-${(index % 4) + 1}`);
        }
      });
    });

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
  });
