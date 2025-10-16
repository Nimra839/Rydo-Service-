document.addEventListener("DOMContentLoaded", () => {
  // Load navbar & footer
  Promise.all([
    fetch("navbar.html").then(res => res.text()),
    fetch("footer.html").then(res => res.text())
  ]).then(([nav, foot]) => {
    document.getElementById("navbar").innerHTML = nav;
    document.getElementById("footer").innerHTML = foot;
  });

  // Tracking Functionality
  const trackBtn = document.getElementById("trackBtn");
  const trackingInput = document.getElementById("trackingId");
  const resultDiv = document.getElementById("trackingResult");

  if (trackBtn && trackingInput && resultDiv) {
    trackBtn.addEventListener("click", () => {
      const id = trackingInput.value.trim();
      if (!id) {
        resultDiv.innerHTML = "<p>Please enter a valid tracking ID.</p>";
        return;
      }
      resultDiv.innerHTML = `<p>Tracking ID: <strong>${id}</strong><br>Status: <span style="color:#0a7cff;">On the way 🚗</span></p>`;
    });
  }

  // GSAP Animations
  if (typeof gsap !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
    gsap.utils.toArray(".reveal, .reveal-slide, .reveal-card").forEach(el => {
      gsap.from(el, {
        opacity: 0,
        y: 50,
        duration: 1,
        scrollTrigger: { trigger: el, start: "top 80%" }
      });
    });
  }
});
