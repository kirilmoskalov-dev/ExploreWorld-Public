const params = new URLSearchParams(window.location.search);

const selectedContinent = params.get("continent");

const continentTitle = document.getElementById("continentTitle");

const countriesGrid = document.getElementById("countriesGrid");


// ==================================
// COUNTRY AND CONTINENT DATA
// ==================================

const countryContinents = {
    "France": "Europe",
    "Italy": "Europe",
    "Netherlands": "Europe",
    "Germany": "Europe",
    "Spain": "Europe",
    "Portugal": "Europe",
    "United Kingdom": "Europe",
    "Ukraine": "Europe",
    "Poland": "Europe",
    "Switzerland": "Europe",
    "Norway": "Europe",
    "Austria": "Europe",
    "Belgium": "Europe",
    "Czech Republic": "Europe",
    "Finland": "Europe",
    "Slovenia": "Europe",

    "United States": "North America",
    "USA": "North America",
    "Canada": "North America",
    "Mexico": "North America",

    "Brazil": "South America",
    "Argentina": "South America",
    "Chile": "South America",

    "Japan": "Asia",
    "South Korea": "Asia",
    "Singapore": "Asia",
    "China": "Asia",
    "Hong Kong": "Asia",
    "Türkiye": "Asia",

    "South Africa": "Africa",
    "Egypt": "Africa",
    "Morocco": "Africa",

    "Australia": "Oceania",
    "New Zealand": "Oceania"
};

const validContinents = [
    ...new Set(Object.values(countryContinents))
];


// ==================================
// TRANSLATION HELPERS
// ==================================

function getTranslatedContinent(continent) {
    const key = `continentName.${continent}`;
    const translated = t(key);

    return translated === key ? continent : translated;
}

function getTranslatedCountry(country) {
    const key = `countryName.${country}`;
    const translated = t(key);

    return translated === key ? country : translated;
}


// ==================================
// SELECT COUNTRIES
// ==================================

const selectedCountries = [...new Set(
    cities
        .filter((city) => {
            return countryContinents[city.country] === selectedContinent;
        })
        .map((city) => {
            if (city.country === "USA") {
                return "United States";
            }

            return city.country;
        })
)];


// ==================================
// RENDER PAGE
// ==================================

function renderContinentCountries() {

    if (!continentTitle || !countriesGrid) {
        return;
    }

    if (!selectedContinent) {

        continentTitle.textContent =
            t("countries.chooseContinent");

    } else if (validContinents.includes(selectedContinent)) {

        const continentName =
            getTranslatedContinent(selectedContinent);

        continentTitle.textContent =
            `${t("countries.explore")} ${continentName}`;

    } else {

        continentTitle.textContent =
            t("countries.continentNotFound");
    }


    countriesGrid.replaceChildren();

    selectedCountries.forEach((country) => {

        const card = document.createElement("a");
        card.className = "continent-card";

        if (country === "United States") {
            card.href = "states.html";
        } else {
            card.href =
                `country.html?country=${encodeURIComponent(country)}`;
        }

        const title = document.createElement("h2");

        title.textContent = getTranslatedCountry(country);

        card.appendChild(title);
        countriesGrid.appendChild(card);
    });
}


// ==================================
// LANGUAGE CHANGE
// ==================================

document.addEventListener(
    "exploreworld:languagechange",
    renderContinentCountries
);


// ==================================
// INITIAL RENDER
// ==================================

renderContinentCountries();