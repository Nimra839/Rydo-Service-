// AOS init
AOS.init({
  duration: 950,
  easing: 'ease-out-cubic',
  once: true
});

// booking form demo
document.getElementById('bookingForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Reservation request submitted (demo). Replace with actual integration.');
});
