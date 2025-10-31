document.addEventListener("DOMContentLoaded", () => {
  // 1. Seleciona os elementos pelo ID
  const btnMenu = document.getElementById("btn-menu");
  const mobileMenu = document.getElementById("mobile-menu");

  btnMenu.addEventListener("click", () => {
    btnMenu.classList.toggle("active");
    mobileMenu.classList.toggle("active");

    const isMenuOpen = btnMenu.classList.contains("active");

    if (isMenuOpen) {
      btnMenu.setAttribute("aria-expanded", "true");
      btnMenu.setAttribute("aria-label", "Close menu");
    } else {
      btnMenu.setAttribute("aria-expanded", "false");
      btnMenu.setAttribute("aria-label", "Open menu");
    }
  });
});
