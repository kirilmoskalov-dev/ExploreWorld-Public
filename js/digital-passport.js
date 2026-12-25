"use strict";

// ==================================
// EXPLOREWORLD DIGITAL PASSPORT
// ==================================

// ==================================
// PASSPORT DATA & STORAGE ENGINE
// ==================================

const savedVisitedCities =
    ExploreWorldStorage.readStringArray("visitedCities");

const visitedCityNames = new Set(savedVisitedCities);

const passportVisitedCities = cities.filter((city) =>
    visitedCityNames.has(city.name)
);

const visitedCountries = [
    ...new Set(
        passportVisitedCities.map((city) => city.country)
    )
];

const PASSPORT_STAMPS_PER_PAGE = 6;

const totalStampPages = Math.ceil(
    passportVisitedCities.length / PASSPORT_STAMPS_PER_PAGE
);

let currentPassportPage = 0;

// ==================================
// DOM ELEMENTS
// ==================================

const passportBook =
    document.querySelector("#passportBook");

const passportContent =
    document.querySelector("#passportContent");

const passportPageControls =
    document.querySelector("#passportPageControls");

const passportFlipPage =
    document.querySelector("#passportFlipPage");

const passportPrevPage =
    document.querySelector("#passportPrevPage");

const passportNextPage =
    document.querySelector("#passportNextPage");

const openPassportButton =
    document.querySelector("#openPassportButton");

const passportDynamicPages =
    document.querySelector("#passportDynamicPages");

// ==================================
// COUNTRY FLAGS
// ==================================

const flagFiles = Object.freeze({
    "Argentina": "ar.png",
    "Austria": "at.png",
    "Australia": "au.png",
    "Belgium": "be.png",
    "Brazil": "br.png",
    "Canada": "ca.png",
    "Switzerland": "ch.png",
    "China": "cn.png",
    "Curaçao": "cw.png",
    "Czech Republic": "cz.png",
    "Germany": "de.png",
    "Egypt": "eg.png",
    "Spain": "es.png",
    "France": "fr.png",
    "United Kingdom": "gb.png",
    "Italy": "it.png",
    "Jordan": "jo.png",
    "Japan": "jp.png",
    "South Korea": "kr.png",
    "Morocco": "ma.png",
    "Mexico": "mx.png",
    "Netherlands": "nl.png",
    "Norway": "no.png",
    "New Zealand": "nz.png",
    "Poland": "pl.png",
    "Portugal": "pt.png",
    "Singapore": "sg.png",
    "Turkey": "tr.png",
    "Türkiye": "tr.png",
    "Ukraine": "ua.png",
    "United States": "us.png",
    "South Africa": "za.png",
    "Chile": "cl.png",
    "Slovenia": "si.png",
    "Finland": "fi.png"
});

// ==================================
// TRANSLATION HELPERS
// ==================================

function getPassportTranslation(key, fallback) {

    const translated = t(key);

    if (
        typeof translated !== "string" ||
        translated.trim() === "" ||
        translated === key
    ) {
        return fallback;
    }

    return translated;
}

function getPassportCityName(city) {

    return getPassportTranslation(
        `cityName.${city.name}`,
        city.name
    );
}

function getPassportCountryName(country) {

    return getPassportTranslation(
        `countryName.${country}`,
        country
    );
}

// ==================================
// FLAG HELPER
// ==================================

function createPassportFlag(country, className) {

    const flag = document.createElement("img");

    flag.classList.add(className);

    const flagFile = Object.hasOwn(flagFiles, country)
        ? flagFiles[country]
        : null;

    if (!flagFile) {

        flag.hidden = true;
        flag.alt = "";

        return flag;
    }

    flag.alt = `Flag of ${getPassportCountryName(country)}`;

    flag.addEventListener("error", () => {

        flag.hidden = true;

    }, { once: true });

    flag.src = `../images/flags/${flagFile}`;

    return flag;
}

// ==================================
// PASSPORT STATISTICS
// ==================================

function updatePassportStatistics() {

    const statistics = {
        passportCityCount: passportVisitedCities.length,
        passportCountryCount: visitedCountries.length,
        passportBookCityCount: passportVisitedCities.length,
        passportBookCountryCount: visitedCountries.length
    };

    Object.entries(statistics).forEach(([id, value]) => {

        const element = document.getElementById(id);

        if (element) {

            element.textContent = String(value);

        }
    });
}

// ==================================
// MINI TRAVEL STAMPS
// ==================================

function fillPassportStampGrid(container, pageIndex) {

    if (!container) {
        return;
    }

    container.replaceChildren();

    const start = pageIndex * PASSPORT_STAMPS_PER_PAGE;

    const pageCities = passportVisitedCities.slice(
        start,
        start + PASSPORT_STAMPS_PER_PAGE
    );

    pageCities.forEach((city) => {

        const stamp = document.createElement("div");

        stamp.classList.add("passport-book-mini-stamp");

        const cityName = document.createElement("span");

        cityName.textContent = getPassportCityName(city);

        stamp.appendChild(cityName);

        container.appendChild(stamp);

    });
}

// ==================================
// FIRST PASSPORT PAGE
// ==================================

function renderPassportBookStamps() {

    const bookStamps =
        document.querySelector("#passportBookStamps");

    fillPassportStampGrid(bookStamps, 0);
}

// ==================================
// DYNAMIC PAGE FACTORY
// ==================================

function createPassportPage(pageIndex) {

    const page = document.createElement("div");

    page.classList.add("passport-flip-page");

    // FRONT SIDE

    const front = document.createElement("div");

    front.classList.add("passport-flip-front");

    const frontHeading = document.createElement("h3");

    frontHeading.textContent =
        `${t("passport.stampsTitle")} ${pageIndex + 1}`;

    const frontStamps = document.createElement("div");

    frontStamps.classList.add("passport-book-stamps");

    fillPassportStampGrid(frontStamps, pageIndex);

    front.append(frontHeading, frontStamps);

    // BACK SIDE

    const back = document.createElement("div");

    back.classList.add("passport-flip-back");

    const backHeading = document.createElement("h3");

    backHeading.textContent =
        `${t("passport.memories")} ${pageIndex + 1}`;

    const backStamps = document.createElement("div");

    backStamps.classList.add("passport-book-stamps");

    fillPassportStampGrid(backStamps, pageIndex);

    back.append(backHeading, backStamps);

    // PAGE LAYERS

    page.style.setProperty(
        "--page-layer",
        String(totalStampPages + 2 - pageIndex)
    );

    page.style.setProperty(
        "--turned-layer",
        String(totalStampPages + 3 + pageIndex)
    );

    page.append(front, back);

    return page;
}

// ==================================
// CREATE DYNAMIC PAGES
// ==================================

function createPassportStampPages() {

    const pages = [];

    if (passportFlipPage) {

        passportFlipPage.style.setProperty(
            "--page-layer",
            String(totalStampPages + 2)
        );

        passportFlipPage.style.setProperty(
            "--turned-layer",
            String(totalStampPages + 3)
        );
    }

    for (let i = 1; i < totalStampPages; i++) {

        pages.push(createPassportPage(i));

    }

    return pages;
}

const preparedPassportPages = createPassportStampPages();

if (passportDynamicPages) {

    passportDynamicPages.replaceChildren(
        ...preparedPassportPages
    );

    passportDynamicPages.hidden = false;
}

// ==================================
// PAGE NAVIGATION
// ==================================

function updatePassportPageControls() {

    if (passportPrevPage) {

        passportPrevPage.disabled =
            currentPassportPage === 0;
    }

    if (passportNextPage) {

        passportNextPage.disabled =
            currentPassportPage >= totalStampPages;
    }
}

function updatePassportPageState() {

    if (passportFlipPage) {

        passportFlipPage.classList.toggle(
            "is-turned",
            currentPassportPage >= 1
        );
    }

    preparedPassportPages.forEach((page, index) => {

        const isTurned =
            currentPassportPage >= index + 2;

        page.classList.toggle("is-turned", isTurned);

        page.classList.toggle("is-active", isTurned);

    });

    updatePassportPageControls();
}

function flipPassportPage(turnForward) {

    if (!passportBook?.classList.contains("is-open")) {
        return;
    }

    if (turnForward) {

        currentPassportPage = Math.min(
            currentPassportPage + 1,
            totalStampPages
        );

    } else {

        currentPassportPage = Math.max(
            currentPassportPage - 1,
            0
        );
    }

    updatePassportPageState();
}

function resetDynamicPassportPages() {

    currentPassportPage = 0;

    updatePassportPageState();
}

// ==================================
// OPEN / CLOSE PASSPORT
// ==================================

function openPassport() {

    if (
        !passportBook ||
        !passportContent ||
        !passportPageControls
    ) {
        return;
    }

    const isOpen =
        passportBook.classList.toggle("is-open");

    passportContent.hidden = !isOpen;

    passportPageControls.hidden = !isOpen;

    if (openPassportButton) {

        const translationKey = isOpen
            ? "passport.close"
            : "passport.open";

        openPassportButton.setAttribute(
            "data-i18n",
            translationKey
        );

        openPassportButton.textContent =
            t(translationKey);

        openPassportButton.setAttribute(
            "aria-expanded",
            String(isOpen)
        );
    }

    if (!isOpen) {

        resetDynamicPassportPages();

    }

    updatePassportPageControls();
}

// ==================================
// ZUBASTIK IMAGE ENGINE — PASSPORT
// ==================================

const passportStampElements = [];

async function loadPassportImage(image, source) {

    if (
        typeof source !== "string" ||
        !/^images\/(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9_.-]+\.(jpg|jpeg|png|webp|avif|gif|bmp|tiff|tif)$/i.test(source) ||
        source.includes("..")
    ) {
        return;
    }

    if (typeof ExploreWorldImages !== "undefined") {

        try {

            const applied =
                await ExploreWorldImages.applyImage(
                    image,
                    source,
                    {
                        sizes: "auto, 100vw",
                        dimensions: true
                    }
                );

            if (applied) return;

        } catch (error) {

            console.warn(
                "[ZUBASTIK IMAGES] Passport image fallback.",
                error
            );
        }
    }

    image.removeAttribute("srcset");
    image.removeAttribute("sizes");

    image.src = `../${source}`;
}

// ==================================
// PASSPORT PHOTO STAMPS
// ==================================

function renderPassportStamps() {

    const stampsContainer =
        document.querySelector("#passportStamps");

    if (!stampsContainer) {
        return;
    }

    passportStampElements.length = 0;

    const fragment =
        document.createDocumentFragment();

    passportVisitedCities.forEach((city) => {

        const stamp = document.createElement("div");

        stamp.classList.add("passport-stamp");


        // CITY IMAGE

        const cityImage =
            document.createElement("img");

        cityImage.classList.add(
            "passport-stamp-image"
        );

        cityImage.alt =
            `View of ${getPassportCityName(city)}`;

        cityImage.loading = "lazy";

        cityImage.decoding = "async";


        // COUNTRY FLAG

        const countryFlag = createPassportFlag(
            city.country,
            "passport-stamp-flag"
        );


        // CITY NAME

        const cityName =
            document.createElement("h3");

        cityName.textContent =
            getPassportCityName(city);


        // COUNTRY NAME

        const countryName =
            document.createElement("p");

        countryName.textContent =
            getPassportCountryName(city.country);


        // BUILD STAMP

        stamp.append(
            cityImage,
            countryFlag,
            cityName,
            countryName
        );

        fragment.appendChild(stamp);


        // STORE DOM REFERENCES

        passportStampElements.push({
            city,
            cityImage,
            countryFlag,
            cityName,
            countryName
        });
    });

    stampsContainer.replaceChildren(fragment);


    // LOAD OPTIMIZED IMAGES

    passportStampElements.forEach((elements) => {

        void loadPassportImage(
            elements.cityImage,
            elements.city.image
        );
    });
}


// ==================================
// UPDATE PHOTO STAMP TRANSLATIONS
// ==================================

function updatePassportStampTranslations() {

    passportStampElements.forEach((elements) => {

        const translatedCity =
            getPassportCityName(elements.city);

        const translatedCountry =
            getPassportCountryName(
                elements.city.country
            );

        elements.cityName.textContent =
            translatedCity;

        elements.countryName.textContent =
            translatedCountry;

        elements.cityImage.alt =
            `View of ${translatedCity}`;

        if (!elements.countryFlag.hidden) {

            elements.countryFlag.alt =
                `Flag of ${translatedCountry}`;
        }
    });
}

// ==================================
// DIGITAL VISA COLLECTION
// ==================================

function renderPassportVisas() {

    const visasContainer =
        document.querySelector("#passportVisas");

    if (!visasContainer) {
        return;
    }

    visasContainer.replaceChildren();

    const fragment = document.createDocumentFragment();

    visitedCountries.forEach((country, index) => {

        const translatedCountry =
            getPassportCountryName(country);

        const countryCities = passportVisitedCities.filter(
            (city) => city.country === country
        );

        // MAIN VISA

        const visa = document.createElement("article");

        visa.classList.add("passport-visa");

        // INNER CONTAINER

        const visaInner = document.createElement("div");

        visaInner.classList.add("passport-visa-inner");

        // FRONT SIDE

        const visaFront = document.createElement("div");

        visaFront.classList.add("passport-visa-front");

        // VISA NUMBER

        const visaNumber = document.createElement("span");

        visaNumber.classList.add("passport-visa-number");

        visaNumber.textContent =
            `EW-${String(index + 1).padStart(3, "0")}`;

        // COUNTRY FLAG

        const visaImage = createPassportFlag(
            country,
            "passport-visa-image"
        );

        // VISA DETAILS

        const visaDetails = document.createElement("div");

        visaDetails.classList.add("passport-visa-details");

        const visaLabel = document.createElement("p");

        visaLabel.classList.add("passport-visa-label");

        visaLabel.textContent =
            t("passport.collectorEdition");

        const visaTitle = document.createElement("h3");

        visaTitle.textContent = translatedCountry;

        // VISITED CITY COUNT

        const visaCities = document.createElement("p");

        visaCities.classList.add("passport-visa-cities");

        const count = countryCities.length;

        const cityKey = count === 1
            ? "passport.cityVisited"
            : "passport.citiesVisited";

        visaCities.textContent =
            `${count} ${t(cityKey)}`;

        // VISA STATUS

        const visaStatus = document.createElement("span");

        visaStatus.classList.add("passport-visa-status");

        visaStatus.textContent =
            t("passport.visited");

        visaDetails.append(
            visaLabel,
            visaTitle,
            visaCities,
            visaStatus
        );

        visaFront.append(
            visaNumber,
            visaImage,
            visaDetails
        );

        // BACK SIDE

        const visaBack = document.createElement("div");

        visaBack.classList.add("passport-visa-back");

        const backTitle = document.createElement("h3");

        backTitle.textContent =
            t("passport.citiesExplored");

        const citiesList = document.createElement("ul");

        countryCities.forEach((city) => {

            const cityItem = document.createElement("li");

            cityItem.textContent =
                getPassportCityName(city);

            citiesList.appendChild(cityItem);

        });

        visaBack.append(backTitle, citiesList);

        // BUILD VISA

        visaInner.append(visaFront, visaBack);

        visa.appendChild(visaInner);

        // ACCESSIBILITY

        visa.tabIndex = 0;

        visa.setAttribute("role", "button");

        visa.setAttribute("aria-pressed", "false");

        visa.setAttribute(
            "aria-label",
            `${t("passport.citiesExplored")}: ${translatedCountry}`
        );

        // FLIP VISA

        function flipVisa() {

            const isFlipped =
                visa.classList.toggle("is-flipped");

            visa.setAttribute(
                "aria-pressed",
                String(isFlipped)
            );
        }

        visa.addEventListener("click", flipVisa);

        visa.addEventListener("keydown", (event) => {

            if (
                event.key === "Enter" ||
                event.key === " "
            ) {

                event.preventDefault();

                flipVisa();
            }
        });

        fragment.appendChild(visa);

    });

    visasContainer.appendChild(fragment);
}

// ==================================
// DYNAMIC PAGE TRANSLATIONS
// ==================================

function updatePassportDynamicTranslations() {

    preparedPassportPages.forEach((page, index) => {

        const pageIndex = index + 1;

        const frontTitle = page.querySelector(
            ".passport-flip-front h3"
        );

        const backTitle = page.querySelector(
            ".passport-flip-back h3"
        );

        const frontStamps = page.querySelector(
            ".passport-flip-front .passport-book-stamps"
        );

        const backStamps = page.querySelector(
            ".passport-flip-back .passport-book-stamps"
        );

        if (frontTitle) {

            frontTitle.textContent =
                `${t("passport.stampsTitle")} ${pageIndex + 1}`;
        }

        if (backTitle) {

            backTitle.textContent =
                `${t("passport.memories")} ${pageIndex + 1}`;
        }

        fillPassportStampGrid(frontStamps, pageIndex);

        fillPassportStampGrid(backStamps, pageIndex);

    });
}

// ==================================
// EVENT LISTENERS
// ==================================

openPassportButton?.addEventListener(
    "click",
    openPassport
);

passportNextPage?.addEventListener("click", () => {

    flipPassportPage(true);

});

passportPrevPage?.addEventListener("click", () => {

    flipPassportPage(false);

});

// ==================================
// LANGUAGE CHANGE
// ==================================

document.addEventListener(
    "exploreworld:languagechange",
    () => {

        updatePassportStampTranslations();

        renderPassportVisas();

        renderPassportBookStamps();

        updatePassportDynamicTranslations();

    }
);

// ==================================
// INITIALIZATION
// ==================================

updatePassportStatistics();

renderPassportStamps();

renderPassportBookStamps();

renderPassportVisas();

updatePassportPageState();

console.info("[Digital Passport] Initialized", {
    cities: passportVisitedCities.length,
    countries: visitedCountries.length,
    pages: totalStampPages
});

// NEVER GIVE UP!
// EXPLOREWORLD BETA 1.1