const navigationScriptUrl = document.currentScript.src;

const siteRootUrl = new URL("../", navigationScriptUrl);

async function loadHeader() {
    try {
        // 1. Load shared Header
        const headerUrl = new URL(
            "components/header.html",
            siteRootUrl
        );

        const response = await fetch(headerUrl);

        if (!response.ok) {
            throw new Error("Failed to load header");
        }

        const html = await response.text();

        const headerContainer =
            document.querySelector("#headerContainer");

        if (!headerContainer) {
            throw new Error("Header container not found");
        }

        headerContainer.innerHTML = html;

        console.table({
            loadedHtmlLength: html.length,
            insertedHtmlLength: headerContainer.innerHTML.length,
            moreInResponse: html.includes('data-i18n="nav.more"'),
            moreInDOM: !!headerContainer.querySelector('[data-i18n="nav.more"]'),
            languageInDOM: !!headerContainer.querySelector(".language-switcher"),
            favoritesInDOM: !!headerContainer.querySelector("#favoritesLink")
        });

        // 2. Set navigation links
        const homeUrl = new URL(
            "index.html",
            siteRootUrl
        ).href;

        const favoritesUrl = new URL(
            "index.html#favorites",
            siteRootUrl
        ).href;

        const siteLogo =
            headerContainer.querySelector("#siteLogo");

        const homeLink =
            headerContainer.querySelector("#homeLink");

        const favoritesLink =
            headerContainer.querySelector("#favoritesLink");

        if (siteLogo) {
            siteLogo.href = homeUrl;
        }

        if (homeLink) {
            homeLink.href = homeUrl;
        }

        if (favoritesLink) {
            favoritesLink.href = favoritesUrl;
        }

        // 3. Resolve relative links
        headerContainer
            .querySelectorAll("a[href]")
            .forEach((link) => {

                const originalHref =
                    link.getAttribute("href");

                if (
                    !originalHref ||
                    originalHref.startsWith("#") ||
                    originalHref.startsWith("http:") ||
                    originalHref.startsWith("https:") ||
                    originalHref.startsWith("mailto:") ||
                    originalHref.startsWith("tel:")
                ) {
                    return;
                }

                link.href = new URL(
                    originalHref,
                    siteRootUrl
                ).href;
            });

        // 4. Apply saved language
        const currentLanguage =
            localStorage.getItem("exploreWorldLanguage") || "en";

        applyLanguage(currentLanguage);

        // 5. Initialize mobile menu
        initializeMobileMenu();

        // 6. Initialize dropdowns
        const dropdownButtons =
            headerContainer.querySelectorAll(
                ".nav-dropdown-toggle, .language-toggle"
            );

        function closeDropdowns() {
            dropdownButtons.forEach((button) => {
                button.parentElement.classList.remove("open");

                button.setAttribute(
                    "aria-expanded",
                    "false"
                );
            });
        }

        dropdownButtons.forEach((button) => {
            button.addEventListener("click", () => {

                const dropdown = button.parentElement;

                const isOpen =
                    dropdown.classList.contains("open");

                closeDropdowns();

                if (!isOpen) {
                    dropdown.classList.add("open");

                    button.setAttribute(
                        "aria-expanded",
                        "true"
                    );
                }
            });
        });

        // 7. Close dropdowns with Escape
        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") {
                closeDropdowns();
            }
        });

        // 8. Close dropdowns outside Header
        document.addEventListener("click", (event) => {
            if (!event.target.closest("#headerContainer")) {
                closeDropdowns();
            }
        });

        // 9. Close dropdowns after selection
        headerContainer.addEventListener("click", (event) => {
            if (
                event.target.closest(
                    ".nav-dropdown-menu a, .lang-btn"
                )
            ) {
                closeDropdowns();
            }
        });

        console.log("ExploreWorld Navigation 3.0 loaded!");

    } catch (error) {
        console.error("Navigation error:", error);
    }
}

loadHeader();