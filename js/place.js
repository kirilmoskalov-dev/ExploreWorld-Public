const params = new URLSearchParams(window.location.search);
const placeId = params.get("place");

const place = places.find(item =>
    item.id === placeId ||
    item.name.toLowerCase().replace(/\s+/g, "-") === placeId
);

const hero = document.querySelector(".place-hero");
const history = document.querySelector(".place-history");
const facts = document.querySelector(".quick-facts");
const visitorInfo = document.querySelector(".visitor-info");


// ==================================
// TRANSLATION HELPER
// ==================================

function getPlaceText(key, fallback) {

    const language =
        localStorage.getItem("exploreWorldLanguage") || "en";

    const translation =
        placeTranslations?.[place.id]?.[language];

    if (!translation) {
        return fallback;
    }

    const parts = key.split(".");

    let result = translation;

    for (const part of parts) {
        result = result?.[part];
    }

    return result ?? fallback;
}



// ==================================
// PLACE PAGE
// ==================================

if (place) {

    const backButton = document.querySelector(".back-button");

    if (backButton && place.city) {
        backButton.href =
            `city.html?city=${encodeURIComponent(place.city)}`;
    }

    const country = document.createElement("p");
    country.className = "place-country";

    const title = document.createElement("h1");

    const intro = document.createElement("p");
    intro.className = "place-intro";

    const image = document.createElement("img");
    image.className = "place-page-image";
    image.src = place.image.startsWith("../")
        ? place.image
        : `../${place.image}`;

    hero.append(country, title, intro, image);


    // HISTORY

    const historyTitle = document.createElement("h2");
    const historyText = document.createElement("p");

    history.append(historyTitle, historyText);


    // QUICK FACTS

    const factsTitle = document.createElement("h2");

    const factRows = [];

    if (place.facts) {
        place.facts.forEach((fact, index) => {

            const row = document.createElement("div");
            row.className = "fact";

            const label = document.createElement("strong");
            const value = document.createElement("span");

            row.append(label, value);
            factRows.push({ label, value, fact, index });
        });
    }

    facts.appendChild(factsTitle);

    factRows.forEach(({ label, value }) => {
        const row = document.createElement("div");
        row.className = "fact";

        row.append(label, value);
        facts.appendChild(row);
    });


    // VISITOR INFORMATION

    const visitorTitle = document.createElement("h2");
    const address = document.createElement("p");
    const hours = document.createElement("p");
    const tip = document.createElement("p");

    visitorInfo.append(visitorTitle, address, hours, tip);


    // ==================================
    // UPDATE LANGUAGE
    // ==================================

    function updatePlaceLanguage() {

        const placeName = getPlaceText("name", place.name);
        const cityName = getPlaceText("city", place.city);
        const countryName = getPlaceText("country", place.country);

        document.title = `${placeName} | ExploreWorld`;

        if (backButton && place.city) {
            backButton.textContent =
                `← ${t("place.backTo")} ${cityName}`;
        }

        country.textContent =
            `${cityName}, ${countryName}`.toUpperCase();

        title.textContent = placeName;

        intro.textContent = getPlaceText(
            "intro",
            place.intro
        );

        image.alt = placeName;

        historyTitle.textContent =
            `${t("place.historyOf")} ${placeName}`;

        historyText.textContent = getPlaceText(
            "history",
            place.history
        );

        factsTitle.textContent = t("place.quickFacts");

        factRows.forEach(({ label, value, fact, index }) => {

            label.textContent = getPlaceText(
                `facts.${index}.label`,
                fact.label
            );

            value.textContent = getPlaceText(
                `facts.${index}.value`,
                fact.value
            );
        });

        visitorTitle.textContent = t("place.planVisit");

        const placeAddress = getPlaceText(
            "address",
            place.address
        );

        const openingHours = getPlaceText(
            "openingHours",
            place.openingHours
        );

        const travelTip = getPlaceText(
            "travelTip",
            place.travelTip
        );

        address.textContent =
            `${t("place.address")}: ${placeAddress}`;

        hours.textContent =
            `${t("place.openingHours")}: ${openingHours}`;

        tip.textContent =
            `${t("place.travelTip")}: ${travelTip}`;
    }

    updatePlaceLanguage();

    document.addEventListener(
        "exploreworld:languagechange",
        updatePlaceLanguage
    );

} else {

    const placePage = document.querySelector(".place-page");

    function updatePlaceNotFoundLanguage() {
        if (placePage) {
            placePage.textContent = t("place.notFound");
        }
    }

    updatePlaceNotFoundLanguage();

    document.addEventListener(
        "exploreworld:languagechange",
        updatePlaceNotFoundLanguage
    );
}