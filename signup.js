AOS.init({
  duration: 900,
  easing: 'ease-out-cubic',
  once: true
});

document.getElementById('signupForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Form submitted (demo). Replace with real submit handling.');
});
