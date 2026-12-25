// ========================================
// EXPLOREWORLD STORAGE ENGINE
// Version: 1.0
// ========================================
//
// Safe storage operations
// Data validation
// Error handling
// User progress protection
//
// ========================================
const ExploreWorldStorage = (() => {

    "use strict";

    // ========================================
    // SAFE STORAGE READ
    // ========================================



    function readStorage(key, fallback = null) {

        try {

            const value = localStorage.getItem(key);

            return value === null ? fallback : value;

        } catch (error) {

            console.warn(
                "[ExploreWorld Storage] Read failed:",
                key
            );

            return fallback;
        }
    }



    // ========================================
    // SAFE STORAGE WRITE
    // ========================================

    function writeStorage(key, value) {

        try {

            localStorage.setItem(key, value);

            return true;

        } catch (error) {

            console.warn(
                "[ExploreWorld Storage] Write failed:",
                key
            );

            return false;
        }
    }

    // ========================================
    // SAFE STORAGE REMOVE
    // ========================================

    function removeStorage(key) {

        try {

            localStorage.removeItem(key);

            return true;

        } catch (error) {

            console.warn(
                "[ExploreWorld Storage] Remove failed:",
                key
            );

            return false;
        }
    }

    // ========================================
    // SAFE JSON READ
    // ========================================

    function readJSON(key, fallback = null) {

        const value = readStorage(key);

        if (value === null) {
            return fallback;
        }

        try {

            return JSON.parse(value);

        } catch (error) {

            console.warn(
                "[ExploreWorld Storage] Invalid JSON:",
                key
            );

            return fallback;
        }
    }

    // ========================================
    // SAFE JSON WRITE
    // ========================================

    function writeJSON(key, value) {

        try {

            const serializedValue = JSON.stringify(
                value,
                (key, item) => {

                    if (
                        typeof item === "undefined" ||
                        typeof item === "function" ||
                        typeof item === "symbol"
                    ) {
                        throw new TypeError(
                            "Unsupported JSON value"
                        );
                    }

                    if (
                        typeof item === "number" &&
                        !Number.isFinite(item)
                    ) {
                        throw new TypeError(
                            "Invalid JSON number"
                        );
                    }

                    return item;
                }
            );

            if (serializedValue === undefined) {
                return false;
            }

            return writeStorage(key, serializedValue);

        } catch (error) {

            console.warn(
                "[ExploreWorld Storage] JSON write failed:",
                key
            );

            return false;
        }
    }

    // ========================================
    // SAFE ARRAY READ
    // ========================================

    function readArray(key, fallback = []) {

        const safeFallback = Array.isArray(fallback)
            ? fallback
            : [];

        const value = readJSON(key, safeFallback);

        if (!Array.isArray(value)) {

            console.warn(
                "[ExploreWorld Storage] Invalid array:",
                key
            );

            return safeFallback;
        }

        return value;
    }


    // ========================================
    // SAFE STRING ARRAY READ
    // ========================================

    function readStringArray(key, fallback = []) {

        const safeFallback = (
            Array.isArray(fallback) &&
            fallback.every(
                item => typeof item === "string"
            )
        ) ? fallback : [];

        const value = readArray(key, safeFallback);

        if (!value.every(
            item => typeof item === "string"
        )) {

            console.warn(
                "[ExploreWorld Storage] Invalid string array:",
                key
            );

            return safeFallback;
        }

        return value;
    }

    // ========================================
    // SAFE OBJECT READ
    // ========================================



    function readObject(key, fallback = {}) {

        const safeFallback = (
            fallback !== null &&
            typeof fallback === "object" &&
            !Array.isArray(fallback)
        ) ? fallback : {};

        const value = readJSON(key, safeFallback);

        if (
            value === null ||
            typeof value !== "object" ||
            Array.isArray(value)
        ) {

            console.warn(
                "[ExploreWorld Storage] Invalid object:",
                key
            );

            return safeFallback;
        }

        return value;
    }

    // ========================================
    // LANGUAGE VALIDATION
    // ========================================

    function validateLanguage(language) {

        const allowedLanguages = ["en", "nl", "uk", "ru"];

        if (!allowedLanguages.includes(language)) {

            console.warn(
                "[ExploreWorld Storage] Invalid language"
            );

            return "en";
        }

        return language;
    }

    // ========================================
    // SAFE LANGUAGE READ
    // ========================================

    function readLanguage(key = "exploreWorldLanguage") {

        const language = readStorage(key, "en");

        return validateLanguage(language);
    }

    // ========================================
    // SAFE SESSION READ
    // ========================================

    function readSession(key, fallback = null) {

        try {

            const value = sessionStorage.getItem(key);

            return value === null ? fallback : value;

        } catch (error) {

            console.warn(
                "[ExploreWorld Storage] Session read failed:",
                key
            );

            return fallback;
        }
    }

    function removeSession(key) {
        try {
            sessionStorage.removeItem(key);
            return true;
        } catch (error) {
            console.warn(
                "[ExploreWorld Storage] Session remove failed:",
                key
            );
            return false;
        }
    }

    // ========================================
    // SAFE SESSION WRITE
    // ========================================

    function writeSession(key, value) {

        try {

            sessionStorage.setItem(key, value);

            return true;

        } catch (error) {

            console.warn(
                "[ExploreWorld Storage] Session write failed:",
                key
            );

            return false;
        }
    }

    // ========================================
    // STORAGE ENGINE PUBLIC INTERFACE
    // ========================================

    // ========================================
    // STORAGE ENGINE PUBLIC INTERFACE
    // ========================================

    return Object.freeze({

        readStorage,
        writeStorage,
        removeStorage,

        readJSON,
        writeJSON,

        readArray,
        readStringArray,
        readObject,

        validateLanguage,
        readLanguage,

        readSession,
        writeSession,
        removeSession

    });
})();