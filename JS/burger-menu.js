const burgerMenu = document.querySelector(".burger-menu");
const nav = document.querySelector(".nav");

burgerMenu.addEventListener("click", () => {
  burgerMenu.classList.toggle("active");
  nav.classList.toggle("active");
});

// Close menu when clicking on a link
document.querySelectorAll(".nav a").forEach((link) => {
  link.addEventListener("click", () => {
    burgerMenu.classList.remove("active");
    nav.classList.remove("active");
  });
});
