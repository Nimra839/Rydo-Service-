document.addEventListener("DOMContentLoaded", () => {
  // Load Navbar & Footer
  fetch("navbar.html").then(res => res.text()).then(html => {
    document.getElementById("navbar").innerHTML = html;
  });
  fetch("footer.html").then(res => res.text()).then(html => {
    document.getElementById("footer").innerHTML = html;
  });
});
// Smooth scroll (Get Started)
const getBtn = document.getElementById('getStartedBtn') || document.querySelector('.get-start');
if(getBtn){
  getBtn.addEventListener('click', function(e){
    e.preventDefault();
    const target = document.getElementById('about');
    if(!target) return;
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

// Tabs switching for Cars showcase
document.querySelectorAll('.car-tabs .tab').forEach(tab=>{
  tab.addEventListener('click', ()=>{
    document.querySelectorAll('.car-tabs .tab').forEach(t=>t.classList.remove('active'));
    tab.classList.add('active');

    // small content transition: pulse opacity
    const showcase = document.querySelector('.car-showcase .car-card');
    if(!showcase) return;
    showcase.style.opacity = 0;
    showcase.style.transform = 'translateY(8px)';
    setTimeout(()=> {
      showcase.style.opacity = 1;
      showcase.style.transform = 'translateY(0)';
    }, 220);
  });
});

// IntersectionObserver for reveal animations
const observerOptions = { root: null, rootMargin: '0px', threshold: 0.12 };
const io = new IntersectionObserver((entries, obs)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('in-view');
      obs.unobserve(entry.target);
    }
  });
}, observerOptions);
document.querySelectorAll('[data-animate]').forEach(el => io.observe(el));



// micro interaction for get-start arrow
const chev = document.querySelector('.chev-wrap');
const getStartBlock = document.querySelector('.get-start');
if(chev && getStartBlock){
  getStartBlock.addEventListener('mouseenter', ()=> chev.style.transform = 'translateY(-8px) rotate(-8deg)');
  getStartBlock.addEventListener('mouseleave', ()=> chev.style.transform = '');
}

