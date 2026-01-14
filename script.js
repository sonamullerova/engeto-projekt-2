// IKONKA ŠIPKY PRO NÁVRAT NA ZAČÁTEK STRÁNKY

const icon = document.getElementById("scroll-icon");

window.addEventListener("scroll", () => {
  /**
   * Zobrazí nebo skryje ikonku při scrollování
   * Ikonka se skryje/zobrazí, pokud je scrollY menší/větší než 400px
   */
  icon.classList.toggle("icon-hide", window.scrollY < 400);
});
