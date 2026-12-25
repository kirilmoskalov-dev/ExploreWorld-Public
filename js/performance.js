const ExploreWorldPerformance = (() => {
    "use strict";

    const STORAGE_KEY = "exploreWorldPerformanceMode";

    const VALID_MODES = Object.freeze([
        "full",
        "lite",
        "auto"
    ]);

    const DEFAULT_MODE = "auto";

    function validateMode(mode) {
        return VALID_MODES.includes(mode)
            ? mode
            : DEFAULT_MODE;
    }

    function getMode() {
        const savedMode =
            ExploreWorldStorage.readStorage(
                STORAGE_KEY,
                DEFAULT_MODE
            );

        return validateMode(savedMode);
    }

    function setMode(mode) {
        if (!VALID_MODES.includes(mode)) {
            return false;
        }

        const saved = ExploreWorldStorage.writeStorage(
            STORAGE_KEY,
            mode
        );

        if (!saved) {
            return false;
        }

        applyMode();

        return true;
    }

    function resolveMode() {
        const mode = getMode();

        if (mode !== "auto") {
            return mode;
        }

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        const saveData =
            navigator.connection?.saveData === true;

        return reducedMotion || saveData
            ? "lite"
            : "full";
    }

    function applyMode() {
        const mode = resolveMode();

        document.documentElement.dataset.performance = mode;

        document.dispatchEvent(
            new CustomEvent("exploreworld:performancechange", {
                detail: { mode }
            })
        );

        return mode;
    }

    function initialize() {

        applyMode();

        const motionPreference = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        motionPreference.addEventListener?.(
            "change",
            applyMode
        );

        navigator.connection?.addEventListener?.(
            "change",
            applyMode
        );
    }

    return Object.freeze({
        getMode,
        setMode,
        resolveMode,
        applyMode,
        initialize
    });


})();

ExploreWorldPerformance.initialize();