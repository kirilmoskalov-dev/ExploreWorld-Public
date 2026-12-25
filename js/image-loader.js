/* ============================================
   EXPLOREWORLD — ZUBASTIK IMAGE LOADER
   Version 1.0
   ============================================ */

const ExploreWorldImages = (() => {
    "use strict";

    const scriptURL = new URL(document.currentScript.src);

    const ROOT_URL = new URL("../", scriptURL);

    const CATALOG_URL = new URL(
        "data/image-catalog.json",
        ROOT_URL
    );

    const OPTIMIZED_URL = new URL(
        "images/optimized/",
        ROOT_URL
    );

    const SOURCE_PATTERN =
        /^images\/(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9_.-]+\.(?:jpg|jpeg|png|webp|avif|gif|bmp|tiff|tif)$/i;

    const HASH_PATTERN = /^[a-f0-9]{20}$/;

    const REQUEST_TIMEOUT = 8000;

    // ========================================
    // PROTECTED RESOURCES
    // ========================================

    const PROTECTED_DIRECTORIES = Object.freeze([
        "flags",
        "flags_webexploreword",
        "holiday"
    ]);

    const PROTECTED_FILENAMES = Object.freeze([
        "cl.png",
        "si.png",
        "nl-flag.png",
        "ru-flag.png",
        "uk-flag.png",
        "usa-flag.png",
        "twin-towers-before.jpg"
    ]);

    const PROTECTED_KEYWORDS = Object.freeze([
        "mariupol",
        "memorial",
        "remembrance",
        "history",
        "zubastik",
        "protocol",
        "error-703",
        "gateway",
        "chernobyl",
        "chornobyl",
        "auschwitz",
        "hiroshima",
        "nagasaki",
        "bucha",
        "holocaust"
    ]);

    let catalog = null;
    let pendingRequest = null;

    const imageStates = new WeakMap();


    // ========================================
    // 01 — VALIDATION
    // ========================================

    function isPositiveInteger(value) {
        return Number.isSafeInteger(value) && value > 0;
    }


    function isProtectedSource(source) {

        if (!isSafeSource(source)) {
            return false;
        }

        const normalized = source.toLowerCase();

        const parts = normalized.split("/");

        const filename = parts[parts.length - 1];

        const directories = parts.slice(1, -1);

        return (
            directories.some(directory =>
                PROTECTED_DIRECTORIES.includes(directory)
            ) ||

            PROTECTED_FILENAMES.includes(filename) ||

            PROTECTED_KEYWORDS.some(keyword =>
                normalized.includes(keyword)
            )
        );
    }


    function isSafeSource(source) {

        if (
            typeof source !== "string" ||
            !SOURCE_PATTERN.test(source)
        ) {
            return false;
        }

        if (
            source.includes("..") ||
            source.toLowerCase().startsWith(
                "images/optimized/"
            )
        ) {
            return false;
        }

        return true;
    }


    function validateCatalog(data) {

        if (
            !data ||
            data.version !== "1.0" ||
            !data.images ||
            typeof data.images !== "object" ||
            Array.isArray(data.images)
        ) {
            throw new Error("Invalid image catalog.");
        }

        const validated = new Map();

        for (const [source, entry] of Object.entries(
            data.images
        )) {

            if (
                !isSafeSource(source) ||
                !Array.isArray(entry) ||
                entry.length !== 4
            ) {
                throw new Error("Invalid catalog entry.");
            }

            const [width, height, hash, widths] = entry;

            if (
                !isPositiveInteger(width) ||
                !isPositiveInteger(height) ||
                typeof hash !== "string" ||
                !HASH_PATTERN.test(hash) ||
                !Array.isArray(widths) ||
                widths.length === 0 ||
                widths.length > 4
            ) {
                throw new Error("Invalid image metadata.");
            }

            let previousWidth = 0;

            for (const variantWidth of widths) {

                if (
                    !isPositiveInteger(variantWidth) ||
                    variantWidth <= previousWidth ||
                    variantWidth > width ||
                    variantWidth > 1920
                ) {
                    throw new Error("Invalid variant width.");
                }

                previousWidth = variantWidth;
            }

            validated.set(source, Object.freeze({
                width,
                height,
                hash,
                widths: Object.freeze([...widths])
            }));
        }

        return validated;
    }


    // ========================================
    // 02 — CATALOG LOADER
    // ========================================

    async function fetchCatalog() {

        if (
            CATALOG_URL.origin !== window.location.origin ||
            !["http:", "https:"].includes(CATALOG_URL.protocol)
        ) {
            throw new Error("Invalid image catalog URL.");
        }

        const controller = new AbortController();

        const timeout = setTimeout(
            () => controller.abort(),
            REQUEST_TIMEOUT
        );

        try {

            const response = await fetch(CATALOG_URL, {
                method: "GET",
                mode: "same-origin",
                credentials: "same-origin",
                redirect: "error",
                referrerPolicy: "no-referrer",
                signal: controller.signal,
            });

            if (!response.ok) {
                throw new Error(
                    `Catalog HTTP error: ${response.status}`
                );
            }

            const data = await response.json();

            return validateCatalog(data);

        } finally {

            clearTimeout(timeout);
        }
    }


    function loadCatalog() {

        if (catalog) {
            return Promise.resolve(true);
        }

        if (pendingRequest) {
            return pendingRequest;
        }

        pendingRequest = fetchCatalog()

            .then(result => {

                catalog = result;

                return true;
            })

            .catch(error => {

                console.warn(
                    "[ZUBASTIK IMAGES] Catalog unavailable:",
                    error.message
                );

                return false;
            })

            .finally(() => {

                pendingRequest = null;
            });

        return pendingRequest;
    }


    // ========================================
    // 03 — IMAGE URL ENGINE
    // ========================================

    function getOriginalURL(source) {

        if (!isSafeSource(source)) {
            return null;
        }

        return new URL(source, ROOT_URL).href;
    }


    function getImageData(source) {

        if (!catalog || !isSafeSource(source)) {
            return null;
        }

        return catalog.get(source) || null;
    }


    function getVariantURL(hash, width) {

        if (
            typeof hash !== "string" ||
            !HASH_PATTERN.test(hash) ||
            !isPositiveInteger(width) ||
            width > 1920
        ) {
            return null;
        }

        const filename = `image-${hash}-${width}.webp`;

        return new URL(
            filename,
            OPTIMIZED_URL
        ).href;
    }

    const PLACEHOLDER_URL = new URL(
        "images/system/image-unavailable.svg",
        ROOT_URL
    );



    function buildSrcset(entry) {

        return entry.widths.map(width => {

            const url = getVariantURL(
                entry.hash,
                width
            );

            return `${url} ${width}w`;

        }).join(", ");
    }


    // ========================================
    // 04 — ORIGINAL IMAGE FALLBACK
    // ========================================

    function applyOriginal(image, source) {

        const originalURL = getOriginalURL(source);

        if (!originalURL) {
            return false;
        }

        const state = imageStates.get(image);

        if (!state) {
            return false;
        }

        if (state.onError) {

            image.removeEventListener(
                "error",
                state.onError
            );
        }

        image.removeAttribute("srcset");
        image.removeAttribute("sizes");

        // Protected resources remain unchanged.

        if (isProtectedSource(source)) {

            state.onError = null;

            image.src = originalURL;

            return true;
        }

        // Final visual fallback.

        state.onError = () => {

            if (imageStates.get(image) !== state) {
                return;
            }

            console.warn(
                "[ZUBASTIK IMAGES] Original unavailable:",
                source
            );

            state.onError = () => {

                if (imageStates.get(image) !== state) {
                    return;
                }

                state.onError = null;

                image.classList.add(
                    "ew-image-unavailable"
                );

                // Transparent local pixel — no network request.

                image.src =
                    "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
            };

            image.addEventListener(
                "error",
                state.onError,
                { once: true }
            );

            image.src = PLACEHOLDER_URL.href;
        };

        image.addEventListener(
            "error",
            state.onError,
            { once: true }
        );

        image.src = originalURL;

        return true;
    }


    // ========================================
    // 05 — RESPONSIVE IMAGE ENGINE
    // ========================================

    async function applyImage(
        image,
        source,
        options = {}
    ) {

        if (
            !(image instanceof HTMLImageElement) ||
            !isSafeSource(source)
        ) {
            return false;
        }

        const previous = imageStates.get(image);

        if (previous?.onError) {
            image.removeEventListener(
                "error",
                previous.onError
            );
        }

        const state = {
            onError: null
        };

        imageStates.set(image, state);

        // Protected resources always use originals.

        if (isProtectedSource(source)) {
            return applyOriginal(image, source);
        }

        const loaded = await loadCatalog();

        // Ignore outdated asynchronous requests.
        if (imageStates.get(image) !== state) {
            return false;
        }

        const entry = loaded
            ? getImageData(source)
            : null;

        if (!entry) {
            return applyOriginal(image, source);
        }

        const sizes =
            typeof options.sizes === "string" &&
                options.sizes.trim()
                ? options.sizes
                : "100vw";

        const originalURL = getOriginalURL(source);

        state.onError = () => {

            if (imageStates.get(image) !== state) {
                return;
            }

            applyOriginal(image, source);
        };

        image.addEventListener(
            "error",
            state.onError,
            { once: true }
        );

        if (options.dimensions !== false) {

            image.width = entry.width;
            image.height = entry.height;
        }

        image.sizes = sizes;

        image.srcset = buildSrcset(entry);

        image.src = originalURL;

        return true;
    }


    // ========================================
    // 06 — PUBLIC API
    // ========================================

    function isReady() {
        return catalog !== null;
    }


    return Object.freeze({

        loadCatalog,
        applyImage,
        getImageData,
        getOriginalURL,
        isReady

    });

})();