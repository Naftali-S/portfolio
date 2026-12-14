/**
 * menu.js (PD3)
 * Menu button for phones: shows or hides the header links.
 * On desktop the button is hidden by CSS and the links are always shown.
 */

const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.getElementById("site-nav");

// Open or close the menu, and tell screen readers whether it's open
menuToggle.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
