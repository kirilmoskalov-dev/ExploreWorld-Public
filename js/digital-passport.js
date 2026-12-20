"use strict";
// ==================================
// MY DIGITAL PASSPORT
// ==================================
function openPassport() {
    const passportBook = document.querySelector("#passportBook");
    const passportContent = document.querySelector("#passportContent");
    const pageControls = document.querySelector("#passportPageControls");
    const flipPage = document.querySelector("#passportFlipPage");
    const previousButton = document.querySelector("#passportPrevPage");
    const nextButton = document.querySelector("#passportNextPage");
    if (!passportBook || !passportContent || !pageControls) {
        return;
    }
    const isOpen = passportBook.classList.toggle("is-open");
    passportContent.hidden = !isOpen;
    pageControls.hidden = !isOpen;
    // Update passport button text
    const passportButton = document.querySelector("#openPassportButton");
    if (passportButton) {
        const translationKey = isOpen
            ? "passport.close"
            : "passport.open";
        passportButton.setAttribute("data-i18n", translationKey);
        passportButton.textContent = t(translationKey);
    }
    if (!isOpen) {
        currentPassportPage = 0;
        resetDynamicPassportPages();
        flipPage?.classList.remove("is-turned");
        if (previousButton) {
            previousButton.disabled = true;
        }
        if (nextButton) {
            nextButton.disabled = false;
        }
    }
}
const openPassportButton = document.querySelector("#openPassportButton");
if (openPassportButton) {
    openPassportButton.addEventListener("click", openPassport);
}
// ==================================
// PASSPORT 4.0 - PAGE NAVIGATION
// ==================================
const passportFlipPage = document.querySelector("#passportFlipPage");
const passportPrevPage = document.querySelector("#passportPrevPage");
const passportNextPage = document.querySelector("#passportNextPage");
function flipPassportPage(turnForward) {
    if (!passportFlipPage || !passportPrevPage || !passportNextPage) {
        return;
    }
    const previousPage = currentPassportPage;
    if (turnForward) {
        currentPassportPage = Math.min(currentPassportPage + 1, totalStampPages);
    }
    else {
        currentPassportPage = Math.max(currentPassportPage - 1, 0);
    }
    if (currentPassportPage === previousPage) {
        return;
    }
    if (previousPage === 0 && currentPassportPage === 1) {
        passportFlipPage.classList.add("is-turned");
    }
    if (previousPage === 1 && currentPassportPage === 0) {
        passportFlipPage.classList.remove("is-turned");
    }
    if (currentPassportPage > 1 && turnForward) {
        const page = preparedPassportPages[currentPassportPage - 2];
        if (page) {
            page.classList.add("is-active");
            requestAnimationFrame(() => {
                page.classList.add("is-turned");
            });
        }
    }
    if (previousPage > 1 && !turnForward) {
        turnDynamicPassportPage(previousPage - 2, false);
    }
    passportPrevPage.disabled = currentPassportPage === 0;
    passportNextPage.disabled =
        currentPassportPage >= totalStampPages;
    renderPassportBookStamps();
}
if (passportNextPage) {
    passportNextPage.addEventListener("click", () => {
        flipPassportPage(true);
    });
}
if (passportPrevPage) {
    passportPrevPage.addEventListener("click", () => {
        flipPassportPage(false);
    });
}
/* ==================================
   PASSPORT STATISTICS 67
================================== */
function updatePassportStatistics() {
    const savedCities = JSON.parse(localStorage.getItem("visitedCities") || "[]");
    const cityCount = document.querySelector("#passportCityCount");
    if (!cityCount) {
        return;
    }
    cityCount.textContent = String(savedCities.length);
}
updatePassportStatistics();
// ==================================
// PASSPORT 4.1 - BOOK STATISTICS
// ==================================
function updatePassportBookStatistics() {
    const savedCities = JSON.parse(localStorage.getItem("visitedCities") || "[]");
    const bookCityCount = document.querySelector("#passportBookCityCount");
    const bookCountryCount = document.querySelector("#passportBookCountryCount");
    if (bookCityCount) {
        bookCityCount.textContent = String(savedCities.length);
    }
    if (bookCountryCount) {
        bookCountryCount.textContent = String(visitedCountries.length);
    }
}
/* ==================================
   PASSPORT DATA
================================== */
function getPassportCities(allCities, visitedNames) {
    return allCities.filter((city) => {
        return visitedNames.includes(city.name);
    });
}
const savedVisitedCities = JSON.parse(localStorage.getItem("visitedCities") || "[]");
const passportVisitedCities = getPassportCities(cities, savedVisitedCities);
const PASSPORT_STAMPS_PER_PAGE = 6;
let currentPassportPage = 0;
const totalStampPages = Math.ceil(passportVisitedCities.length / PASSPORT_STAMPS_PER_PAGE);
console.log("Passport stamp pages:", totalStampPages);
console.log("Passport visited cities:", passportVisitedCities);
/* ==================================
   VISITED COUNTRIES
================================== */
const visitedCountries = [
    ...new Set(passportVisitedCities.map((city) => city.country))
];
const countryCount = document.querySelector("#passportCountryCount");
if (countryCount) {
    countryCount.textContent = String(visitedCountries.length);
}
console.log("Visited countries:", visitedCountries);
updatePassportBookStatistics();
/* ==================================
   PASSPORT FLAG FILES
================================== */
const flagFiles = {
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
};

function renderPassportStamps() {
/* ==================================
     COUNTRY FLAGS
================================== */
    function getCountryFlag(country) {
        const flags = {
            "United States": "🇺🇸",
            "Spain": "🇪🇸",
            "Netherlands": "🇳🇱",
            "France": "🇫🇷",
            "Germany": "🇩🇪",
            "Italy": "🇮🇹",
            "United Kingdom": "🇬🇧",
            "Japan": "🇯🇵",
            "Ukraine": "🇺🇦",
            "Portugal": "🇵🇹",
            "Mexico": "🇲🇽",
            "Morocco": "🇲🇦",
            "Curaçao": "🇨🇼",
            "Chile": "🇨🇱",
            "Slovenia": "🇸🇮",
            "Canada": "🇨🇦",
            "Georgia": "🇬🇪",
            "Austria": "🇦🇹"
        };
        return flags[country] ?? "🌍";
    }
    const stampsContainer = document.querySelector("#passportStamps");
    if (!stampsContainer) {
        return;
    }
    stampsContainer.replaceChildren();
    passportVisitedCities.forEach((city) => {
        const stamp = document.createElement("div");
        stamp.classList.add("passport-stamp");
        const cityImage = document.createElement("img");
        cityImage.classList.add("passport-stamp-image");
        cityImage.src = `../${city.image}`;
        cityImage.alt = `View of ${city.name}`;
        cityImage.loading = "lazy";
        const cityName = document.createElement("h3");
        const translatedCity = t(`cityName.${city.name}`);
        cityName.textContent =
            translatedCity === `cityName.${city.name}`
                ? city.name
                : translatedCity;
        const countryFlag = document.createElement("img");
        countryFlag.classList.add("passport-stamp-flag");
        const flagFile = flagFiles[city.country];
        if (flagFile) {
            countryFlag.src = `../images/flags/${flagFile}`;
            countryFlag.alt = `Flag of ${city.country}`;
        }
        else {
            countryFlag.alt = "";
            countryFlag.hidden = true;
        }
        const countryName = document.createElement("p");
        countryName.textContent = t(`countryName.${city.country}`);
        stamp.append(cityImage, countryFlag, cityName, countryName);
        stampsContainer.appendChild(stamp);
    });
}
renderPassportStamps();
// ==================================
// PASSPORT 4.2 - MINI TRAVEL STAMPS
// ==================================
function renderPassportBookStamps() {
    const bookStamps = document.querySelector("#passportBookStamps");
    if (!bookStamps) {
        return;
    }
    bookStamps.replaceChildren();
    const stampPageIndex = Math.max(0, currentPassportPage - 1);
    const start = stampPageIndex * PASSPORT_STAMPS_PER_PAGE;
    const pageCities = passportVisitedCities.slice(start, start + PASSPORT_STAMPS_PER_PAGE);
    pageCities.forEach((city) => {
        const miniStamp = document.createElement("div");
        miniStamp.classList.add("passport-book-mini-stamp");
        const cityName = document.createElement("span");
        const translatedCity = t(`cityName.${city.name}`);
        cityName.textContent =
            translatedCity === `cityName.${city.name}`
                ? city.name
                : translatedCity;
        miniStamp.appendChild(cityName);
        bookStamps.appendChild(miniStamp);
    });
}
renderPassportBookStamps();
// ==================================
// PASSPORT 4.4 - DYNAMIC PAGE FACTORY
// ==================================
function createPassportPage(frontTitle, backTitle) {
    const page = document.createElement("div");
    page.classList.add("passport-flip-page");
    const front = document.createElement("div");
    front.classList.add("passport-flip-front");
    const frontHeading = document.createElement("h3");
    frontHeading.textContent = frontTitle;
    front.appendChild(frontHeading);
    const back = document.createElement("div");
    back.classList.add("passport-flip-back");
    const backHeading = document.createElement("h3");
    backHeading.textContent = backTitle;
    back.appendChild(backHeading);
    page.append(front, back);
    return page;
}
function createPassportStampPages() {
    const pages = [];
    for (let i = 1; i < totalStampPages; i++) {
        const page = createPassportPage(`${t("passport.stampsTitle")} ${i + 1}`, `${t("passport.memories")} ${i + 1}`);
        fillPassportStampPage(page, i);
        page.style.setProperty("--page-layer", String(totalStampPages - i));
        pages.push(page);
    }
    return pages;
}
function fillPassportStampPage(page, pageIndex) {
    const back = page.querySelector(".passport-flip-back");
    if (!back) {
        return;
    }
    const start = pageIndex * PASSPORT_STAMPS_PER_PAGE;
    const pageCities = passportVisitedCities.slice(start, start + PASSPORT_STAMPS_PER_PAGE);
    const stampsGrid = document.createElement("div");
    stampsGrid.classList.add("passport-book-stamps");
    pageCities.forEach((city) => {
        const stamp = document.createElement("div");
        stamp.classList.add("passport-book-mini-stamp");
        const translatedCity = t(`cityName.${city.name}`);
        stamp.textContent =
            translatedCity === `cityName.${city.name}`
                ? city.name
                : translatedCity;
        stampsGrid.appendChild(stamp);
    });
    back.appendChild(stampsGrid);
}
function updatePassportDynamicTranslations() {
    preparedPassportPages.forEach((page, index) => {
        const frontTitle = page.querySelector(".passport-flip-front h3");
        const backTitle = page.querySelector(".passport-flip-back h3");
        if (frontTitle) {
            frontTitle.textContent =
                `${t("passport.stampsTitle")} ${index + 2}`;
        }
        if (backTitle) {
            backTitle.textContent =
                `${t("passport.memories")} ${index + 2}`;
        }
        const start = (index + 1) * PASSPORT_STAMPS_PER_PAGE;
        const pageCities = passportVisitedCities.slice(start, start + PASSPORT_STAMPS_PER_PAGE);
        const stamps = page.querySelectorAll(".passport-book-mini-stamp");
        stamps.forEach((stamp, stampIndex) => {
            const city = pageCities[stampIndex];
            if (!city)
                return;
            const key = `cityName.${city.name}`;
            const translated = t(key);
            stamp.textContent =
                translated === key ? city.name : translated;
        });
    });
}
const preparedPassportPages = createPassportStampPages();
console.log("Prepared passport pages:", preparedPassportPages.length);
const passportDynamicPages = document.querySelector("#passportDynamicPages");
if (passportDynamicPages) {
    passportDynamicPages.replaceChildren(...preparedPassportPages);
    passportDynamicPages.hidden = false;
    console.log("Passport pages in DOM:", passportDynamicPages.children.length);
}
function resetDynamicPassportPages() {
    preparedPassportPages.forEach((page) => {
        page.classList.remove("is-turned");
    });
}
function turnDynamicPassportPage(pageIndex, turnForward) {
    const page = preparedPassportPages[pageIndex];
    if (!page) {
        return;
    }
    page.classList.toggle("is-turned", turnForward);
}
/* ==================================
   EXPLOREWORLD VISA COLLECTION 2.0
================================== */
function renderPassportVisas() {
    const visasContainer = document.querySelector("#passportVisas");
    if (!visasContainer) {
        return;
    }
    visasContainer.replaceChildren();
    visitedCountries.forEach((country, index) => {
        const visa = document.createElement("article");
        visa.classList.add("passport-visa");
        // 3D rotating container
        const visaInner = document.createElement("div");
        visaInner.classList.add("passport-visa-inner");
        // Front side
        const visaFront = document.createElement("div");
        visaFront.classList.add("passport-visa-front");
        // Visa number
        const visaNumber = document.createElement("span");
        visaNumber.classList.add("passport-visa-number");
        visaNumber.textContent =
            `EW-${String(index + 1).padStart(3, "0")}`;
        // Country flag
        const visaImage = document.createElement("img");
        visaImage.classList.add("passport-visa-image");
        const flagFile = flagFiles[country];
        if (flagFile) {
            visaImage.src = `../images/flags/${flagFile}`;
            visaImage.alt = `Flag of ${country}`;
        }
        else {
            visaImage.hidden = true;
            visaImage.alt = "";
        }
        // Country information
        const visaDetails = document.createElement("div");
        visaDetails.classList.add("passport-visa-details");
        const visaLabel = document.createElement("p");
        visaLabel.classList.add("passport-visa-label");
        visaLabel.textContent = t("passport.collectorEdition");
        const visaTitle = document.createElement("h3");
        const countryKey = `countryName.${country}`;
        const translatedCountry = t(countryKey);
        visaTitle.textContent =
            translatedCountry === countryKey
                ? country
                : translatedCountry;
        // Visited cities
        const countryCities = passportVisitedCities.filter((city) => city.country === country);
        const visaBack = document.createElement("div");
        visaBack.classList.add("passport-visa-back");
        const backTitle = document.createElement("h3");
        backTitle.textContent = t("passport.citiesExplored");
        const citiesList = document.createElement("ul");
        countryCities.forEach((city) => {
            const cityItem = document.createElement("li");
            const translatedCity = t(`cityName.${city.name}`);
            cityItem.textContent =
                translatedCity === `cityName.${city.name}`
                    ? city.name
                    : translatedCity;
            citiesList.appendChild(cityItem);
        });
        visaBack.append(backTitle, citiesList);
        const visaCities = document.createElement("p");
        visaCities.classList.add("passport-visa-cities");
        const count = countryCities.length;
        const cityKey = count === 1
            ? "passport.cityVisited"
            : "passport.citiesVisited";
        visaCities.textContent = `${count} ${t(cityKey)}`;
        // Status
        const visaStatus = document.createElement("span");
        visaStatus.classList.add("passport-visa-status");
        visaStatus.textContent = t("passport.visited");
        visaDetails.append(visaLabel, visaTitle, visaCities, visaStatus);
        visaFront.append(visaNumber, visaImage, visaDetails);
        visaInner.append(visaFront, visaBack);
        visa.appendChild(visaInner);
        // Make visa interactive
        visa.tabIndex = 0;
        visa.setAttribute("role", "button");
        visa.setAttribute("aria-pressed", "false");
        visa.setAttribute("aria-label", `Show visited cities in ${country}`);
        function flipVisa() {
            const isFlipped = visa.classList.toggle("is-flipped");
            visa.setAttribute("aria-pressed", String(isFlipped));
            visa.setAttribute("aria-label", isFlipped
                ? `Show front of ${country} visa`
                : `Show visited cities in ${country}`);
        }
        visa.addEventListener("click", flipVisa);
        visa.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                flipVisa();
            }
        });
        visasContainer.appendChild(visa);
    });
}
renderPassportVisas();
document.addEventListener("exploreworld:languagechange", () => {
    renderPassportStamps();
    renderPassportVisas();
    renderPassportBookStamps();
    updatePassportDynamicTranslations();
});
//60 + 7 = ???? true ////
