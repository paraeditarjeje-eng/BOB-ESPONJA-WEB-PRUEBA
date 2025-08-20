// Configuración de Tailwind
tailwind.config = {
  theme: {
    extend: {
      colors: {
        "amber-700": "#b45309",
        "amber-600": "#d97706",
        "amber-500": "#f59e0b" } } } };





// Menú móvil
document.
querySelector(".mobile-menu-button").
addEventListener("click", function () {
  const nav = document.querySelector("nav");
  nav.classList.toggle("hidden");
});

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth" });

  });
});