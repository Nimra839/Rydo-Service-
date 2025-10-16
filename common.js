document.addEventListener("DOMContentLoaded", async () => {
  // Load navbar
  const navbarContainer = document.createElement('div');
  document.body.prepend(navbarContainer);
  const navRes = await fetch('navbar.html');
  navbarContainer.innerHTML = await navRes.text();

  // Load footer
  const footerContainer = document.createElement('div');
  document.body.append(footerContainer);
  const footerRes = await fetch('footer.html');
  footerContainer.innerHTML = await footerRes.text();
});
