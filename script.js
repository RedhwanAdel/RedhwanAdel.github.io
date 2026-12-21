const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#site-nav");
const languageButtons = document.querySelectorAll("[data-language-toggle]");

let currentLanguage = getSavedPortfolioLanguage();
applyPortfolioLanguage(currentLanguage);

if (menuButton && navigation) {
  const closeMenu = () => {
    navigation.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", currentLanguage === "ar" ? "إغلاق قائمة التنقل" : "Open navigation");
  };

  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen
      ? (currentLanguage === "ar" ? "إغلاق قائمة التنقل" : "Close navigation")
      : (currentLanguage === "ar" ? "فتح قائمة التنقل" : "Open navigation"));
  });

  navigation.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

languageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentLanguage = currentLanguage === "ar" ? "en" : "ar";
    applyPortfolioLanguage(currentLanguage);
    if (menuButton) {
      const open = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-label", open
        ? (currentLanguage === "ar" ? "إغلاق قائمة التنقل" : "Close navigation")
        : (currentLanguage === "ar" ? "فتح قائمة التنقل" : "Open navigation"));
    }
  });
});
