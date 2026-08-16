// Grab the elements we need

const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll(".nav-link");

// 1. Toggle the mobile menu when the hamburger button is clicked

hamburger.addEventListener("click", function () {
  // Show/hide the menu
  navMenu.classList.toggle("open");

  // Animate the hamburger icon into an "X"
  hamburger.classList.toggle("active");

  // Update aria-expanded for accessibility
  const isOpen = navMenu.classList.contains("open");
  hamburger.setAttribute("aria-expanded", isOpen);
});

// 2. Close the mobile menu automatically after a nav link is clicked
//    (only relevant on mobile, but safe to run on all screen sizes)

navLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    navMenu.classList.remove("open");
    hamburger.classList.remove("active");
    hamburger.setAttribute("aria-expanded", "false");
  });
});