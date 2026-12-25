// ========================================
// EXPLOREWORLD — CITY TRANSLATION ENGINE
// Version 2.0 — Dynamic Translation Loader
// ========================================

const ExploreWorldCityTranslations = (() => {

    "use strict";

    // ========================================
    // 01 — CONFIGURATION
    // ========================================

    const scriptURL = new URL(
        document.currentScript.src
    );

    const DETAILS_URL = new URL(
        "../data/city-details/",
        scriptURL
    );

    const MANIFEST_URL = new URL(
        "manifest.json",
        DETAILS_URL
    );

    const LANGUAGES = Object.freeze([
        "nl",
        "uk",
        "ru"
    ]);

    const REQUIRED_FIELDS = Object.freeze([
        "name",
        "country",
        "continent",
        "description",
        "story",
        "placesTitle"
    ]);

    const REQUEST_TIMEOUT = 8000;

    const FILENAME_PATTERN =
        /^city-[a-z0-9-]{1,60}-[a-f0-9]{12}\.json$/;


    // ========================================
    // 02 — MEMORY CACHE
    // ========================================

    const cityCache = new Map();

    const pendingRequests = new Map();

    let manifestCache = null;

    let manifestRequest = null;


    // ========================================
    // 03 — VALIDATION HELPERS
    // ========================================

    function isObject(value) {

        return (
            value !== null &&
            typeof value === "object" &&
            !Array.isArray(value)
        );
    }


    function isValidText(value) {

        return (
            typeof value === "string" &&
            value.trim().length > 0
        );
    }


    function hasOwn(object, key) {

        return Object.prototype.hasOwnProperty.call(
            object,
            key
        );
    }


    function isKnownCity(cityName) {

        return (
            isValidText(cityName) &&
            typeof cities !== "undefined" &&
            Array.isArray(cities) &&
            cities.some(
                city => city.name === cityName
            )
        );
    }


    // ========================================
    // 04 — IMMUTABLE CACHE DATA
    // ========================================

    function deepFreeze(value) {

        if (
            value !== null &&
            typeof value === "object" &&
            !Object.isFrozen(value)
        ) {

            Object.values(value).forEach(
                deepFreeze
            );

            Object.freeze(value);
        }

        return value;
    }


    // ========================================
    // 05 — SAFE JSON REQUEST
    // ========================================

    async function fetchJSON(url) {

        if (
            url.origin !== window.location.origin ||
            !url.pathname.startsWith(
                DETAILS_URL.pathname
            )
        ) {

            throw new Error(
                "Invalid translation URL."
            );
        }

        const controller = new AbortController();

        const timeout = setTimeout(
            () => controller.abort(),
            REQUEST_TIMEOUT
        );

        try {

            const response = await fetch(url, {

                method: "GET",

                credentials: "same-origin",

                redirect: "error",

                referrerPolicy: "no-referrer",

                signal: controller.signal

            });

            if (!response.ok) {

                throw new Error(
                    `HTTP ${response.status}`
                );
            }

            return await response.json();

        } finally {

            clearTimeout(timeout);
        }
    }


    // ========================================
    // 06 — MANIFEST VALIDATOR
    // ========================================

    function validateManifest(data) {

        if (!isObject(data)) {

            throw new Error(
                "Invalid manifest structure."
            );
        }

        const manifest = Object.create(null);

        const filenames = new Set();

        for (const [cityName, filename] of
            Object.entries(data)) {

            if (
                !isKnownCity(cityName) ||
                typeof filename !== "string" ||
                !FILENAME_PATTERN.test(filename)
            ) {

                throw new Error(
                    "Invalid manifest entry."
                );
            }

            if (filenames.has(filename)) {

                throw new Error(
                    "Duplicate manifest filename."
                );
            }

            filenames.add(filename);

            manifest[cityName] = filename;
        }

        if (
            Object.keys(manifest).length !==
            cities.length
        ) {

            throw new Error(
                "Incomplete city manifest."
            );
        }

        return Object.freeze(manifest);
    }


    // ========================================
    // 07 — MANIFEST LOADER
    // ========================================

    async function loadManifest() {

        if (manifestCache) {

            return manifestCache;
        }

        if (manifestRequest) {

            return manifestRequest;
        }

        manifestRequest = (async () => {

            try {

                const data = await fetchJSON(
                    MANIFEST_URL
                );

                manifestCache = validateManifest(
                    data
                );

                return manifestCache;

            } finally {

                manifestRequest = null;
            }

        })();

        return manifestRequest;
    }


    // ========================================
    // 08 — CITY DATA VALIDATOR
    // ========================================

    function validateCityData(cityName, data) {

        if (!isObject(data)) {

            throw new Error(
                "Invalid city translation structure."
            );
        }

        const sourceCity = cities.find(
            city => city.name === cityName
        );

        if (
            !sourceCity ||
            !Array.isArray(sourceCity.places)
        ) {

            throw new Error(
                "Invalid English city source."
            );
        }

        const expectedIds = new Set(
            sourceCity.places.map(
                place => place.id
            )
        );

        const availableLanguages =
            Object.keys(data);

        if (
            availableLanguages.length !==
            LANGUAGES.length ||
            availableLanguages.some(
                language =>
                    !LANGUAGES.includes(language)
            )
        ) {

            throw new Error(
                "Invalid translation languages."
            );
        }

        for (const language of LANGUAGES) {

            const translation = data[language];

            if (!isObject(translation)) {

                throw new Error(
                    `Missing language: ${language}`
                );
            }

            for (const field of REQUIRED_FIELDS) {

                if (
                    !hasOwn(translation, field) ||
                    !isValidText(translation[field])
                ) {

                    throw new Error(
                        `Invalid translation field: ${field}`
                    );
                }
            }

            if (!isObject(translation.places)) {

                throw new Error(
                    "Invalid places object."
                );
            }

            const actualIds = Object.keys(
                translation.places
            );

            if (
                actualIds.length !== expectedIds.size ||
                actualIds.some(
                    id => !expectedIds.has(id)
                )
            ) {

                throw new Error(
                    "City place IDs do not match."
                );
            }

            for (const placeId of expectedIds) {

                const place =
                    translation.places[placeId];

                if (
                    !isObject(place) ||
                    !isValidText(place.name) ||
                    !isValidText(place.description)
                ) {

                    throw new Error(
                        "Invalid place translation."
                    );
                }
            }
        }

        return deepFreeze(data);
    }


    // ========================================
    // 09 — DYNAMIC CITY LOADER
    // ========================================

    async function loadCity(cityName) {

        if (!isKnownCity(cityName)) {

            return null;
        }

        if (cityCache.has(cityName)) {

            return cityCache.get(cityName);
        }

        if (pendingRequests.has(cityName)) {

            return pendingRequests.get(cityName);
        }

        const request = (async () => {

            try {

                const manifest =
                    await loadManifest();

                if (!hasOwn(manifest, cityName)) {

                    throw new Error(
                        "City missing from manifest."
                    );
                }

                const filename = manifest[cityName];

                const cityURL = new URL(
                    filename,
                    DETAILS_URL
                );

                const data = await fetchJSON(
                    cityURL
                );

                const validated = validateCityData(
                    cityName,
                    data
                );

                cityCache.set(
                    cityName,
                    validated
                );

                return validated;

            } catch (error) {

                console.warn(
                    "[ExploreWorld Translation Engine]",
                    error.message
                );

                return null;

            } finally {

                pendingRequests.delete(cityName);
            }

        })();

        pendingRequests.set(
            cityName,
            request
        );

        return request;
    }


    // ========================================
    // 10 — GET CITY TRANSLATION
    // ========================================

    function getCityTranslation(
        cityName,
        language
    ) {

        if (!LANGUAGES.includes(language)) {

            return null;
        }

        const data = cityCache.get(cityName);

        if (!data || !hasOwn(data, language)) {

            return null;
        }

        return data[language];
    }


    // ========================================
    // 11 — GET CITY FIELD
    // ========================================

    function getCityField(
        cityName,
        language,
        field,
        fallback = ""
    ) {

        if (!REQUIRED_FIELDS.includes(field)) {

            return fallback;
        }

        const translation = getCityTranslation(
            cityName,
            language
        );

        if (
            translation &&
            hasOwn(translation, field) &&
            isValidText(translation[field])
        ) {

            return translation[field];
        }

        return fallback;
    }


    // ========================================
    // 12 — GET PLACE FIELD
    // ========================================

    function getPlaceField(
        cityName,
        language,
        placeId,
        field,
        fallback = ""
    ) {

        if (
            !isValidText(placeId) ||
            !["name", "description"].includes(field)
        ) {

            return fallback;
        }

        const translation = getCityTranslation(
            cityName,
            language
        );

        if (
            !translation ||
            !hasOwn(translation.places, placeId)
        ) {

            return fallback;
        }

        const place = translation.places[placeId];

        return (
            hasOwn(place, field) &&
            isValidText(place[field])
        )
            ? place[field]
            : fallback;
    }


    // ========================================
    // 13 — CACHE STATUS
    // ========================================

    function isLoaded(cityName) {

        return cityCache.has(cityName);
    }


    // ========================================
    // 14 — PUBLIC API
    // ========================================

    return Object.freeze({

        loadCity,

        getCityTranslation,

        getCityField,

        getPlaceField,

        isLoaded

    });

})();