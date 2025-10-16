// pricing.js
document.addEventListener("DOMContentLoaded", () => {
  // Load common navbar & footer
  Promise.all([
    fetch("navbar.html").then(r => r.text()),
    fetch("footer.html").then(r => r.text())
  ])
  .then(([nav, foot]) => {
    document.getElementById("navbar").innerHTML = nav;
    document.getElementById("footer").innerHTML = foot;
  })
  .then(() => {
    // Initialize animations
    if (window.AOS) AOS.init({ duration: 900, once: true, easing: "ease-out-cubic" });

    if (window.gsap && window.ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);

      // Hero animations
      gsap.from(".hero-title", { y: 40, opacity: 0, duration: 0.8, ease: "power3.out" });
      gsap.from(".vertical-label", { x: -30, opacity: 0, duration: 0.7, delay: 0.2 });
      gsap.from(".hero-person", { scale: 0.9, opacity: 0, duration: 1, delay: 0.3 });

      // Cards stagger
      gsap.from(".cards-wrap .card", {
        scrollTrigger: { trigger: ".cards-wrap", start: "top 80%" },
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15
      });

      // Banner entrance
      gsap.from(".promo-inner", {
        scrollTrigger: { trigger: ".promo-inner", start: "top 85%" },
        y: 40,
        opacity: 0,
        duration: 0.8
      });
    }
  });
});
