/* ========================================
   EXPLOREWORLD SETTINGS ENGINE 1.1
======================================== */

(() => {
    "use strict";

    const SNOW_KEY = "exploreWorldHolidaySnow";

    const snowToggle =
        document.getElementById("snowToggle");

    const status =
        document.getElementById("settingsStatus");

    const performanceSelect =
        document.getElementById("performanceMode");

    const performanceStatus =
        document.getElementById("performanceStatus");

    /* ========================================
       PERFORMANCE SETTINGS
    ======================================== */

    if (performanceSelect) {

        performanceSelect.value =
            ExploreWorldPerformance.getMode();

        performanceSelect.addEventListener("change", () => {

            const saved = ExploreWorldPerformance.setMode(
                performanceSelect.value
            );

            if (!saved) {

                performanceSelect.value =
                    ExploreWorldPerformance.getMode();

                if (performanceStatus) {

                    performanceStatus.setAttribute(
                        "data-i18n",
                        "settings.saveError"
                    );

                    performanceStatus.textContent =
                        t("settings.saveError");
                }

                return;
            }

            if (performanceStatus) {

                performanceStatus.removeAttribute("data-i18n");
                performanceStatus.textContent = "";
            }
        });
    }

    /* ========================================
       HOLIDAY SNOW SETTINGS
    ======================================== */

    if (!snowToggle) {
        return;
    }

    function readSnowPreference() {

        return ExploreWorldStorage.readStorage(
            SNOW_KEY
        ) !== "off";
    }

    snowToggle.checked = readSnowPreference();

    snowToggle.addEventListener("change", () => {

        const enabled = snowToggle.checked;

        const saved = ExploreWorldStorage.writeStorage(
            SNOW_KEY,
            enabled ? "on" : "off"
        );

        if (!saved) {

            snowToggle.checked = readSnowPreference();

            if (status) {

                status.setAttribute(
                    "data-i18n",
                    "settings.saveError"
                );

                status.textContent =
                    t("settings.saveError");
            }

            return;
        }

        if (status) {

            status.removeAttribute("data-i18n");
            status.textContent = "";
        }

        document.dispatchEvent(
            new CustomEvent("exploreworld:snowchange")
        );
    });

})();