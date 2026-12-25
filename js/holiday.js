/* ========================================
   EXPLOREWORLD — HOLIDAY ENGINE 1.1
   Christmas & New Year 2026–2027
   Protected Pages Edition
======================================== */

(() => {
    "use strict";

    const HOLIDAY_START = new Date(2026, 11, 23);
    const HOLIDAY_END = new Date(2027, 0, 14);

    const now = new Date();

    /* ========================================
       PROTECTED PAGES
    ======================================== */

    const currentPath =
        window.location.pathname.toLowerCase();

    const currentPage = currentPath
        .split("/")
        .pop();

    const urlParams = new URLSearchParams(
        window.location.search
    );

    const cityName = (
        urlParams.get("city") || ""
    ).trim().toLowerCase();

    const protocolMode = (
        urlParams.get("protocol") || ""
    ).trim().toLowerCase();

    const excludedPages = [
        "history-remembrance.html",
        "history-article.html"
    ];

    const isMemorialCity =
        currentPage === "city.html" &&
        cityName === "mariupol";

    const isProtocolCity =
        currentPage === "city.html" &&
        protocolMode === "zero";

    const isProtocolPage =
        currentPath.includes("/protocol-zero/") ||
        currentPath.endsWith("/protocol-zero");

    const isExcludedPage =
        excludedPages.includes(currentPage) ||
        isMemorialCity ||
        isProtocolCity ||
        isProtocolPage;

    const isHolidaySeason =
        now >= HOLIDAY_START && now < HOLIDAY_END;

    if (!isHolidaySeason || isExcludedPage) {
        return;
    }

    document.documentElement.classList.add("holiday-active");

    /* ========================================
       NEW YEAR COUNTDOWN ENGINE
    ======================================== */

    const countdown = document.getElementById("holidayCountdown");
    const greeting = document.getElementById("holidayGreeting");

    if (countdown) {

        const NEW_YEAR = new Date(2027, 0, 1);

        const daysElement = document.getElementById("holidayDays");
        const hoursElement = document.getElementById("holidayHours");
        const minutesElement = document.getElementById("holidayMinutes");
        const secondsElement = document.getElementById("holidaySeconds");

        if (
            daysElement &&
            hoursElement &&
            minutesElement &&
            secondsElement
        ) {

            let countdownInterval = null;

            function updateCountdown() {

                const remaining = NEW_YEAR.getTime() - Date.now();

                if (remaining <= 0) {

                    countdown.hidden = true;

                    if (greeting) {
                        greeting.hidden = false;
                    }

                    if (countdownInterval !== null) {
                        clearInterval(countdownInterval);
                    }

                    return;
                }

                const totalSeconds = Math.floor(remaining / 1000);

                const days = Math.floor(totalSeconds / 86400);
                const hours = Math.floor(totalSeconds / 3600) % 24;
                const minutes = Math.floor(totalSeconds / 60) % 60;
                const seconds = totalSeconds % 60;

                daysElement.textContent =
                    String(days).padStart(2, "0");

                hoursElement.textContent =
                    String(hours).padStart(2, "0");

                minutesElement.textContent =
                    String(minutes).padStart(2, "0");

                secondsElement.textContent =
                    String(seconds).padStart(2, "0");
            }

            updateCountdown();

            if (Date.now() < NEW_YEAR.getTime()) {

                countdown.hidden = false;

                if (greeting) {
                    greeting.hidden = true;
                }

                countdownInterval =
                    setInterval(updateCountdown, 1000);
            }
        }
    }

    /* ========================================
       ADAPTIVE SNOW ENGINE
    ======================================== */

    const canAnimateSnow = window.matchMedia(
        "(prefers-reduced-motion: no-preference)"
    );

    let snowContainer = null;

    function updateSnow() {

        const snowEnabled =
            ExploreWorldStorage.readStorage(
                "exploreWorldHolidaySnow"
            ) !== "off";

        const liteMode =
            document.documentElement.dataset.performance === "lite";

        if (!canAnimateSnow.matches ||
            !snowEnabled ||
            liteMode) {

            snowContainer?.remove();
            snowContainer = null;

            return;
        }

        if (snowContainer) {
            return;
        }

        const isMobileDevice = window.matchMedia(
            "(max-width: 1024px), (hover: none)"
        ).matches;

        const SNOWFLAKE_COUNT = isMobileDevice ? 10 : 24;

        snowContainer = document.createElement("div");

        snowContainer.className = "holiday-snow";
        snowContainer.setAttribute("aria-hidden", "true");

        for (let i = 0; i < SNOWFLAKE_COUNT; i++) {

            const snowflake = document.createElement("span");

            snowflake.className = "holiday-snowflake";
            snowflake.textContent = "❄";

            snowflake.style.left =
                `${Math.random() * 100}%`;

            snowflake.style.fontSize = isMobileDevice
                ? `${6 + Math.random() * 6}px`
                : `${8 + Math.random() * 10}px`;

            snowflake.style.opacity =
                `${0.3 + Math.random() * 0.6}`;

            snowflake.style.animationDuration = isMobileDevice
                ? `${12 + Math.random() * 8}s`
                : `${7 + Math.random() * 8}s`;

            snowflake.style.animationDelay =
                `${-Math.random() * 15}s`;

            snowContainer.appendChild(snowflake);
        }

        document.body.appendChild(snowContainer);
    }

    document.addEventListener(
        "exploreworld:performancechange",
        updateSnow
    );

    canAnimateSnow.addEventListener(
        "change",
        updateSnow
    );

    document.addEventListener(
        "exploreworld:snowchange",
        updateSnow
    );

    updateSnow();

})();