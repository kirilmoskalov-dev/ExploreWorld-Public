const params = new URLSearchParams(window.location.search);

const selectedCountry = params.get("country");

const countryTitle = document.getElementById("countryTitle");
const citiesGrid = document.getElementById("citiesGrid");


// ==================================
// COUNTRY DATA
// ==================================

const countryExists = cities.some((city) => {
    if (selectedCountry === "United States") {
        return city.country === "USA" ||
               city.country === "United States";
    }

    return city.country === selectedCountry;
});

const countryCities = cities.filter((city) => {
    if (selectedCountry === "United States") {
        return city.country === "USA" ||
               city.country === "United States";
    }

    return city.country === selectedCountry;
});


// ==================================
// TRANSLATION HELPER
// ==================================

function getCountryPageTranslation(key, fallback) {
    const translated = t(key);

    return translated === key ? fallback : translated;
}

// ==================================
// CITY NAME TRANSLATION
// ==================================

function getTranslatedCityName(city, language) {

    if (language === "en") {
        return city.name;
    }

    if (typeof cityTranslations === "undefined") {
        return city.name;
    }

    return cityTranslations[city.name]?.[language]?.name
        ?? city.name;
}


// ==================================
// RENDER COUNTRY LANGUAGE
// ==================================

function renderCountryLanguage(language) {

    if (!countryTitle || !citiesGrid) {
        return;
    }

    const lang = ["en", "nl", "uk", "ru"].includes(language)
        ? language
        : "en";

    if (!countryExists) {

        countryTitle.textContent =
            t("country.notFound");

        citiesGrid.replaceChildren();
        return;
    }

    const translatedCountry = getCountryPageTranslation(
        `countryName.${selectedCountry}`,
        selectedCountry
    );

    countryTitle.textContent =
        `${t("country.explore")} ${translatedCountry}`;

    citiesGrid.replaceChildren();

    countryCities.forEach((city) => {

        const card = document.createElement("a");
        card.className = "continent-card";

        // Keep original city name in the URL
        card.href =
            `city.html?city=${encodeURIComponent(city.name)}`;

        const title = document.createElement("h2");

        // City names will be translated in the Data phase
        title.textContent = getTranslatedCityName(city, lang);

        card.appendChild(title);
        citiesGrid.appendChild(card);
    });
}


// ==================================
// LANGUAGE CHANGE
// ==================================

document.addEventListener(
    "exploreworld:languagechange",
    (event) => {
        renderCountryLanguage(event.detail.language);
    }
);


// ==================================
// INITIAL RENDER
// ==================================

const savedCountryLanguage =
    localStorage.getItem("exploreWorldLanguage") || "en";

renderCountryLanguage(savedCountryLanguage);