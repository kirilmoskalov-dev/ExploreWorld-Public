"use strict";

// ========================================
// EXPLOREWORLD NAVIGATION 3.0
// NETWORK SECURITY INTEGRATION
// ========================================

const navigationScriptUrl =
    document.currentScript.src;

const siteRootUrl =
    new URL("../", navigationScriptUrl);


// ========================================
// LOAD SHARED HEADER
// ========================================

async function loadHeader() {

    try {

        const headerContainer =
            document.querySelector("#headerContainer");

        if (!headerContainer) {

            throw new Error(
                "Header container not found"
            );
        }


        // BUILD HEADER URL

        const headerUrl = new URL(
            "components/header.html",
            siteRootUrl
        );


        // VERIFY HEADER ORIGIN

        if (
            headerUrl.origin !== window.location.origin ||
            !["http:", "https:"].includes(headerUrl.protocol)
        ) {

            throw new Error(
                "Invalid header source"
            );
        }


        // SECURE HEADER REQUEST

        const response = await fetch(headerUrl, {

            mode: "same-origin",

            credentials: "omit",

            referrerPolicy: "no-referrer",

            redirect: "error",

            signal: AbortSignal.timeout(5000)
        });

        if (!response.ok) {

            throw new Error(
                "Failed to load header"
            );
        }


        // VALIDATE CONTENT TYPE

        const contentType =
            response.headers.get("content-type") || "";

        if (
            !contentType.toLowerCase().includes("text/html")
        ) {

            throw new Error(
                "Invalid header content type"
            );
        }

        const html =
            await response.text();

        if (!html.trim()) {

            throw new Error(
                "Empty header response"
            );
        }


        // INSERT TRUSTED LOCAL COMPONENT

        headerContainer.innerHTML = html;


        // ========================================
        // SET NAVIGATION LINKS
        // ========================================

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


        // ========================================
        // RESOLVE RELATIVE LINKS
        // ========================================

        headerContainer
            .querySelectorAll("a[href]")
            .forEach((link) => {

                const originalHref =
                    link.getAttribute("href");

                if (
                    !originalHref ||
                    originalHref.startsWith("#")
                ) {
                    return;
                }

                try {

                    const resolvedUrl = new URL(
                        originalHref,
                        siteRootUrl
                    );

                    const allowedProtocols = [
                        "http:",
                        "https:",
                        "mailto:",
                        "tel:"
                    ];

                    if (
                        !allowedProtocols.includes(
                            resolvedUrl.protocol
                        )
                    ) {

                        link.removeAttribute("href");

                        console.warn(
                            "[Navigation] Unsupported link protocol."
                        );

                        return;
                    }

                    link.href = resolvedUrl.href;

                    if (link.target === "_blank") {

                        link.relList.add(
                            "noopener",
                            "noreferrer"
                        );
                    }

                } catch {

                    link.removeAttribute("href");

                    console.warn(
                        "[Navigation] Invalid navigation link."
                    );
                }
            });


        // ========================================
        // RESOLVE FLAG IMAGE PATHS
        // ========================================

        headerContainer
            .querySelectorAll(".lang-flag[src]")
            .forEach((image) => {

                const originalSrc =
                    image.getAttribute("src");

                try {

                    const imageUrl = new URL(
                        originalSrc,
                        siteRootUrl
                    );

                    if (
                        imageUrl.origin !== siteRootUrl.origin ||
                        !["http:", "https:"].includes(
                            imageUrl.protocol
                        )
                    ) {

                        image.removeAttribute("src");

                        return;
                    }

                    image.src = imageUrl.href;

                } catch {

                    image.removeAttribute("src");
                }
            });


        // ========================================
        // APPLY SAVED LANGUAGE
        // ========================================

        const currentLanguage =
            ExploreWorldStorage.readLanguage();

        applyLanguage(currentLanguage);


        // ========================================
        // INITIALIZE MOBILE MENU
        // ========================================

        initializeMobileMenu();


        // ========================================
        // INITIALIZE DROPDOWNS
        // ========================================

        const dropdownButtons =
            headerContainer.querySelectorAll(
                ".nav-dropdown-toggle, .language-toggle"
            );

        function closeDropdowns() {

            dropdownButtons.forEach((button) => {

                button.parentElement.classList.remove(
                    "open"
                );

                button.setAttribute(
                    "aria-expanded",
                    "false"
                );
            });
        }

        dropdownButtons.forEach((button) => {

            button.addEventListener("click", () => {

                const dropdown =
                    button.parentElement;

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


        // ========================================
        // CLOSE DROPDOWNS WITH ESCAPE
        // ========================================

        document.addEventListener(
            "keydown",
            (event) => {

                if (event.key === "Escape") {

                    closeDropdowns();
                }
            }
        );


        // ========================================
        // CLOSE DROPDOWNS OUTSIDE HEADER
        // ========================================

        document.addEventListener(
            "click",
            (event) => {

                if (
                    !event.target.closest("#headerContainer")
                ) {

                    closeDropdowns();
                }
            }
        );


        // ========================================
        // CLOSE DROPDOWNS AFTER SELECTION
        // ========================================

        headerContainer.addEventListener(
            "click",
            (event) => {

                if (
                    event.target.closest(
                        ".nav-dropdown-menu a, .lang-btn"
                    )
                ) {

                    closeDropdowns();
                }
            }
        );

        console.log(
            "[ExploreWorld] Navigation 3.0 loaded."
        );

    } catch (error) {

        console.error(
            "[ExploreWorld] Navigation error:",
            error
        );
    }
}


// ========================================
// INITIALIZE NAVIGATION
// ========================================

loadHeader();