const params = new URLSearchParams(window.location.search);

const selectedState = params.get("state");

const stateTitle = document.getElementById("stateTitle");

const stateCitiesGrid = document.getElementById("stateCitiesGrid");


// ==================================
// FILTER CITIES BY STATE
// ==================================

const stateCities = cities.filter((city) => {
    return city.state === selectedState &&
        (city.country === "USA" ||
            city.country === "United States");
});


// ==================================
// TRANSLATION HELPER
// ==================================

function getStatePageTranslation(key, fallback) {
    const translated = t(key);

    return translated === key ? fallback : translated;
}


// ==================================
// RENDER STATE PAGE
// ==================================

function renderStatePage() {

    if (!stateTitle || !stateCitiesGrid) {
        return;
    }

    if (stateCities.length > 0) {

        const language =
            localStorage.getItem("exploreWorldLanguage") || "en";

        const translatedState =
            typeof stateTranslations !== "undefined"
                ? stateTranslations[selectedState]?.[language] ?? selectedState
                : selectedState;

        stateTitle.textContent =
            `${t("state.explore")} ${translatedState}`;

    } else {

        stateTitle.textContent =
            t("state.noCities");
    }


    stateCitiesGrid.replaceChildren();

    stateCities.forEach((city) => {

        const card = document.createElement("a");
        card.className = "continent-card";

        // Keep original name in the URL
        card.href =
            `city.html?city=${encodeURIComponent(city.name)}`;

        const title = document.createElement("h2");


        const language =
            localStorage.getItem("exploreWorldLanguage") || "en";

        title.textContent =
            typeof cityTranslations !== "undefined"
                ? cityTranslations[city.name]?.[language]?.name ?? city.name
                : city.name;

        card.appendChild(title);
        stateCitiesGrid.appendChild(card);
    });
}


// ==================================
// LANGUAGE CHANGE
// ==================================

document.addEventListener(
    "exploreworld:languagechange",
    renderStatePage
);


// ==================================
// INITIAL RENDER
// ==================================

renderStatePage();
