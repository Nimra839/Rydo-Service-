window.addEventListener('DOMContentLoaded', () => {
  // hero entrance
  gsap.from(".hero-overlay h1", { x: -40, opacity: 0, duration: 0.9, ease: "power3.out" });
  gsap.from(".hero-overlay .muted", { y: 18, opacity: 0, duration: 0.9, delay: 0.08 });

  // reveal sections
  const revealEls = document.querySelectorAll('.reveal, .reveal-section');
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        gsap.to(entry.target, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" });
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.18 });

  revealEls.forEach(el => io.observe(el));

  // button hover effects
  document.querySelectorAll('.click-here, .download-btn').forEach(btn=>{
    btn.addEventListener('mouseenter', ()=> gsap.to(btn, { scale: 1.03, duration: 0.12 }));
    btn.addEventListener('mouseleave', ()=> gsap.to(btn, { scale: 1, duration: 0.12 }));
  });
});
