function initializeMobileMenu() {
    const menuToggle = document.querySelector(
        "#headerContainer #menuToggle"
    );

    const navLinks = document.querySelector(
        "#headerContainer #navLinks"
    );

    if (!menuToggle || !navLinks) return;

    function updateMenuAccessibility() {
        const isOpen = navLinks.classList.contains("open");

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen
                ? t("mobileMenu.close")
                : t("mobileMenu.open")
        );

        menuToggle.textContent = isOpen ? "✕" : "☰";
    }

    function closeMobileMenu() {
        navLinks.classList.remove("open");
        updateMenuAccessibility();
    }

    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("open");
        updateMenuAccessibility();
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeMobileMenu();
        }
    });

    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMobileMenu);
    });

    document.addEventListener(
        "exploreworld:languagechange",
        updateMenuAccessibility
    );

    updateMenuAccessibility();
}