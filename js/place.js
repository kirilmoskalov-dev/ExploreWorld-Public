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
// ZUBASTIK IMAGE ENGINE
// ==================================

async function loadAttractionImage(image, source) {

    if (typeof source !== "string") {
        return;
    }

    const normalizedSource = source.startsWith("../")
        ? source.slice(3)
        : source;

    if (
        !/^images\/(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9_.-]+\.(jpg|jpeg|png|webp|avif|gif|bmp|tiff|tif)$/i.test(normalizedSource) ||
        normalizedSource.includes("..")
    ) {
        return;
    }

    if (typeof ExploreWorldImages !== "undefined") {

        try {

            const applied =
                await ExploreWorldImages.applyImage(
                    image,
                    normalizedSource,
                    {
                        sizes: "100vw",
                        dimensions: true
                    }
                );

            if (applied) return;

        } catch (error) {

            console.warn(
                "[ZUBASTIK IMAGES] Attraction image fallback.",
                error
            );
        }
    }

    image.removeAttribute("srcset");
    image.removeAttribute("sizes");

    image.src = `../${normalizedSource}`;
}


// ==================================
// TRANSLATION HELPER
// ==================================

function getPlaceText(key, fallback) {

    const language = ExploreWorldStorage.readLanguage();

    if (typeof placeTranslations === "undefined") {
        return fallback;
    }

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

    image.alt = place.name;

    image.loading = "eager";

    image.decoding = "async";

    image.fetchPriority = "high";

    void loadAttractionImage(image, place.image);

    hero.append(country, title, intro, image);


    // ==================================
    // HISTORY
    // ==================================

    const historyTitle = document.createElement("h2");
    const historyText = document.createElement("p");

    history.append(historyTitle, historyText);


    // ==================================
    // QUICK FACTS
    // ==================================

    const factsTitle = document.createElement("h2");

    const factRows = [];

    facts.appendChild(factsTitle);

    if (place.facts) {

        place.facts.forEach((fact, index) => {

            const row = document.createElement("div");
            row.className = "fact";

            const label = document.createElement("strong");
            const value = document.createElement("span");

            row.append(label, value);
            facts.appendChild(row);

            factRows.push({
                label,
                value,
                fact,
                index
            });
        });
    }


    // ==================================
    // VISITOR INFORMATION
    // ==================================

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