// Hero entrance animation using GSAP
if (typeof gsap !== "undefined") {
  gsap.from(".title-hero", { y: 40, opacity: 0, duration: 0.9, ease: "power3.out", delay: 0.15 });
  gsap.from(".vertical-small", { x: -20, opacity: 0, duration: 0.9, ease: "power3.out", delay: 0.05 });
  gsap.from(".person img", { scale: 0.92, opacity: 0, duration: 1.2, ease: "elastic.out(1,0.6)", delay: 0.25 });
  gsap.from(".badge", { y: 10, opacity: 0, duration: 0.9, ease: "power3.out", delay: 0.35 });
}

// Subtle parallax on mousemove for person image (guarded)
(function(){
  const person = document.querySelector('.person');
  if (!person || typeof gsap === 'undefined') return;

  window.addEventListener('mousemove', (e) => {
    const rect = person.getBoundingClientRect();
    const cx = rect.left + rect.width/2;
    const cy = rect.top + rect.height/2;
    const dx = (e.clientX - cx) / rect.width;
    const dy = (e.clientY - cy) / rect.height;
    gsap.to('.person img', { x: dx * 18, y: dy * 12, rotation: dx * 2, duration: 0.6, ease: "power1.out" });
  });
})();

// Smooth scroll for nav links (if anchors used in future)
(function() {
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      // simple placeholder: scroll to top
      if (typeof gsap !== "undefined" && gsap.utils && gsap.to) {
        gsap.to(window, { scrollTo: 0, duration: 0.8, ease: "power2.inOut" });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  });
})();

// Intersection Observer for reveal on scroll with GSAP
(function() {
  const reveals = document.querySelectorAll('.reveal');
  if (!reveals.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        const el = entry.target;
        // stagger animation for children
        const left = el.querySelectorAll('.service-left, .service-right');
        if (left.length && typeof gsap !== "undefined") {
          gsap.fromTo(left,
            { y: 30, opacity: 0 },
            { y:0, opacity:1, duration:0.9, ease:"power3.out", stagger: 0.12 }
          );
        } else {
          left.forEach(node => node.style.opacity = 1);
        }
        io.unobserve(el);
      }
    });
  }, {threshold: 0.18});
  reveals.forEach(r => io.observe(r));
})();

// Book button micro-interaction
(function() {
  const bookBtn = document.getElementById('bookHero');
  if (!bookBtn) return;
  bookBtn.addEventListener('mouseenter', () => {
    if (typeof gsap !== "undefined") gsap.to('.btn', { scale: 1.03, duration: 0.18, ease: "power1.out" });
    else document.querySelectorAll('.btn').forEach(b=>b.style.transform='scale(1.03)');
  });
  bookBtn.addEventListener('mouseleave', () => {
    if (typeof gsap !== "undefined") gsap.to('.btn', { scale: 1, duration: 0.18, ease: "power1.out" });
    else document.querySelectorAll('.btn').forEach(b=>b.style.transform='scale(1)');
  });

  // click -> example action (redirect to booking)
  bookBtn.addEventListener('click', (e) => {
    // keep default behaviour in your project, here demo:
    window.location.href = 'booknow.html';
  });
})();

// Accessibility: focus outlines for keyboard users
document.addEventListener('keyup', function(e){
  if(e.key === "Tab") document.body.classList.add('show-focus');
});
