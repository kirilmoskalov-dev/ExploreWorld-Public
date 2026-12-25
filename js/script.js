// ============================================
// EXPLOREWORLD — CITY RENDERING ENGINE
// Version 2.1 — Responsive Images
// ============================================

const destinationsGrid =
    document.querySelector(".destinations-grid");

const searchInput =
    document.querySelector("#searchInput");

const countryFilter =
    document.querySelector("#countryFilter");

const loadMoreButton =
    document.querySelector("#loadMoreButton");

const noResults =
    document.querySelector("#noResults");

const surpriseButton =
    document.querySelector("#surpriseButton");

const CITIES_PER_PAGE = 24;

let visibleCount = CITIES_PER_PAGE;

let showFavoritesOnly =
    window.location.hash === "#favorites";


// ============================================
// 01 — STORAGE
// ============================================

let favorites =
    ExploreWorldStorage.readStringArray("favorites");


// ============================================
// 02 — RENDERING STATE
// ============================================

let matchingCities = [];

const renderedCards = new Map();

const countryOptions = [];

const cityIndex = new Map(
    cities.map(city => [city.name, city])
);


// ============================================
// RESPONSIVE CITY CARD IMAGES
// ============================================

const HOME_CARD_IMAGE_SIZES = [
    "auto",
    "(max-width: 650px) calc(100vw - 60px)",
    "(max-width: 800px) 50vw",
    "(max-width: 1100px) 33vw",
    "(max-width: 1440px) 25vw",
    "360px"
].join(", ");

const homeImageCatalogReady =
    typeof ExploreWorldImages !== "undefined"
        ? Promise.resolve()
            .then(() => ExploreWorldImages.loadCatalog())
            .catch(error => {
                console.warn(
                    "[ExploreWorld Images] Catalog unavailable.",
                    error
                );
                return false;
            })
        : Promise.resolve(false);


function setHomeOriginalImage(image, source) {

    try {

        if (
            typeof source !== "string" ||
            !source.startsWith("images/")
        ) {
            return;
        }

        const imageRoot = new URL(
            "images/",
            document.baseURI
        );

        const original = new URL(
            source,
            document.baseURI
        );

        if (
            original.origin !== imageRoot.origin ||
            !original.pathname.startsWith(imageRoot.pathname)
        ) {
            return;
        }

        image.removeAttribute("srcset");
        image.removeAttribute("sizes");

        image.src = original.href;

    } catch (error) {

        console.warn(
            "[ExploreWorld Images] Invalid original path.",
            error
        );
    }
}


async function loadHomeCardImage(image, city, card) {

    const ready = await homeImageCatalogReady;

    if (renderedCards.get(city.name)?.card !== card) {
        return;
    }

    if (ready) {

        try {

            const applied =
                await ExploreWorldImages.applyImage(
                    image,
                    city.image,
                    {
                        sizes: HOME_CARD_IMAGE_SIZES,
                        dimensions: true
                    }
                );

            if (applied) {
                return;
            }

        } catch (error) {

            console.warn(
                "[ExploreWorld Images] Card image fallback.",
                error
            );
        }
    }

    if (renderedCards.get(city.name)?.card === card) {

        setHomeOriginalImage(
            image,
            city.image
        );
    }
}


// ============================================
// 03 — COUNTRY NORMALIZATION
// ============================================

function normalizeCountry(country) {

    return country === "United States"
        ? "USA"
        : country;
}


// ============================================
// 04 — TRANSLATION ENGINE
// ============================================

function getTranslatedCityField(
    city,
    field,
    language = ExploreWorldStorage.readLanguage()
) {

    if (
        language === "en" ||
        typeof cityTranslations === "undefined"
    ) {
        return city[field];
    }

    return cityTranslations[city.name]?.[language]?.[field]
        ?? city[field];
}


// ============================================
// 05 — SEARCH INDEX
// ============================================

function normalizeSearchText(value) {

    return String(value ?? "")
        .toLowerCase()
        .trim();
}


const citySearchIndex = cities.map(city => {

    const translations =
        typeof cityTranslations !== "undefined"
            ? cityTranslations[city.name]
            : null;

    const searchTexts = [
        city.name,
        city.country,

        ...["nl", "uk", "ru"].flatMap(language => [
            translations?.[language]?.name,
            translations?.[language]?.country
        ])
    ];

    if (normalizeCountry(city.country) === "USA") {

        searchTexts.push(
            "USA",
            "United States"
        );
    }

    return {
        city: city,

        country: normalizeCountry(city.country),

        searchText: searchTexts
            .filter(Boolean)
            .map(normalizeSearchText)
            .join(" ")
    };
});


// ============================================
// 06 — COUNTRY FILTER
// ============================================

function initializeCountryFilter() {

    if (!countryFilter) {
        return;
    }

    const uniqueCountries = [
        ...new Set(
            cities.map(city =>
                normalizeCountry(city.country)
            )
        )
    ].sort();

    const fragment =
        document.createDocumentFragment();

    uniqueCountries.forEach(country => {

        const option =
            document.createElement("option");

        option.value = country;
        option.textContent = country;

        fragment.appendChild(option);

        countryOptions.push({
            option: option,
            country: country
        });
    });

    countryFilter.appendChild(fragment);
}


// ============================================
// 07 — UPDATE FAVORITE BUTTONS
// ============================================

function updateFavoriteButtons(cityName) {

    const elements = renderedCards.get(cityName);

    if (!elements) {
        return;
    }

    const isFavorite = favorites.includes(cityName);

    elements.favoriteButton.textContent =
        isFavorite ? "♥" : "♡";

    elements.saveButton.textContent =
        isFavorite
            ? t("home.saved")
            : t("home.save");

    elements.saveButton.classList.toggle(
        "saved",
        isFavorite
    );

    elements.favoriteButton.setAttribute(
        "aria-label",
        isFavorite
            ? t("home.removeFavorite")
            : t("home.addFavorite")
    );

    elements.favoriteButton.setAttribute(
        "aria-pressed",
        String(isFavorite)
    );

    elements.saveButton.setAttribute(
        "aria-pressed",
        String(isFavorite)
    );
}


// ============================================
// 08 — UPDATE VISITED BUTTON
// ============================================

function updateVisitedButton(cityName) {

    const elements = renderedCards.get(cityName);

    if (!elements) {
        return;
    }

    const isVisited =
        visitedCities.includes(cityName);

    elements.visitedButton.textContent =
        isVisited
            ? t("home.visited")
            : t("home.markVisited");

    elements.visitedButton.setAttribute(
        "aria-pressed",
        String(isVisited)
    );
}


// ============================================
// 09 — UPDATE CARD LANGUAGE
// ============================================

function updateCardLanguage(cityName, language) {

    const elements = renderedCards.get(cityName);

    const city = cityIndex.get(cityName);

    if (!elements || !city) {
        return;
    }

    elements.cityTitle.textContent =
        getTranslatedCityField(
            city,
            "name",
            language
        );

    elements.cityCountry.textContent =
        getTranslatedCityField(
            city,
            "country",
            language
        );

    elements.cityImage.alt =
        elements.cityTitle.textContent;

    elements.cityExploreButton.textContent =
        t("home.explore");

    updateFavoriteButtons(cityName);

    updateVisitedButton(cityName);
}


// ============================================
// 10 — CREATE CITY CARD
// ============================================

function createCityCard(city, language) {

    const card =
        document.createElement("article");

    card.className = "destinations-card";

    card.dataset.city = city.name;


    // CITY IMAGE

    const cityImage =
        document.createElement("img");

    cityImage.loading = "lazy";
    cityImage.decoding = "async";
    cityImage.alt = city.name;


    // FAVORITE BUTTON

    const favoriteButton =
        document.createElement("button");

    favoriteButton.type = "button";
    favoriteButton.className = "favorite-btn";
    favoriteButton.dataset.action = "favorite";


    // CITY TITLE

    const cityTitle =
        document.createElement("h3");


    // COUNTRY

    const cityCountry =
        document.createElement("p");


    // EXPLORE BUTTON

    const cityExploreButton =
        document.createElement("button");

    cityExploreButton.type = "button";
    cityExploreButton.dataset.action = "explore";
    cityExploreButton.dataset.city = city.name;


    // SAVE BUTTON

    const saveButton =
        document.createElement("button");

    saveButton.type = "button";
    saveButton.className = "save-btn";
    saveButton.dataset.action = "favorite";


    // VISITED BUTTON

    const visitedButton =
        document.createElement("button");

    visitedButton.type = "button";
    visitedButton.className = "visited-btn";
    visitedButton.dataset.action = "visited";


    // BUILD CARD

    card.append(
        cityImage,
        favoriteButton,
        cityTitle,
        cityCountry,
        cityExploreButton,
        saveButton,
        visitedButton
    );


    // REGISTER CARD

    renderedCards.set(city.name, {
        card: card,
        cityImage: cityImage,
        cityTitle: cityTitle,
        cityCountry: cityCountry,
        cityExploreButton: cityExploreButton,
        favoriteButton: favoriteButton,
        saveButton: saveButton,
        visitedButton: visitedButton
    });

    updateCardLanguage(city.name, language);

    void loadHomeCardImage(
        cityImage,
        city,
        card
    );

    return card;
}


// ============================================
// 11 — RENDERING ENGINE
// ============================================

function renderCities() {

    if (!destinationsGrid) {
        return;
    }

    const language =
        ExploreWorldStorage.readLanguage();

    const visibleCities =
        matchingCities.slice(0, visibleCount);

    const visibleNames = new Set(
        visibleCities.map(city => city.name)
    );


    // REMOVE UNNECESSARY CARDS

    for (const [cityName, elements] of renderedCards) {

        if (!visibleNames.has(cityName)) {

            elements.card.remove();

            renderedCards.delete(cityName);
        }
    }


    // CREATE ONLY MISSING CARDS

    const fragment =
        document.createDocumentFragment();

    visibleCities.forEach(city => {

        if (!renderedCards.has(city.name)) {

            const card =
                createCityCard(city, language);

            fragment.appendChild(card);
        }
    });

    destinationsGrid.appendChild(fragment);


    // PRESERVE ORIGINAL CITY ORDER

    let currentNode =
        destinationsGrid.firstElementChild;

    visibleCities.forEach(city => {

        const card =
            renderedCards.get(city.name).card;

        if (card === currentNode) {

            currentNode =
                currentNode.nextElementSibling;

        } else {

            destinationsGrid.insertBefore(
                card,
                currentNode
            );
        }
    });


    // EMPTY RESULTS

    if (noResults) {

        noResults.style.display =
            visibleCities.length === 0
                ? "block"
                : "none";
    }


    // LOAD MORE VISIBILITY

    if (loadMoreButton) {

        loadMoreButton.hidden =
            matchingCities.length <= visibleCount;
    }
}


// ============================================
// 12 — SEARCH AND FILTER ENGINE
// ============================================

function filterCities() {

    const searchValue = normalizeSearchText(
        searchInput?.value
    );

    const selectedCountry =
        countryFilter?.value || "all";

    const favoriteSet = new Set(favorites);

    matchingCities = citySearchIndex
        .filter(item => {

            const matchesSearch =
                item.searchText.includes(searchValue);

            const matchesCountry =
                selectedCountry === "all" ||
                item.country === selectedCountry;

            const matchesFavorites =
                !showFavoritesOnly ||
                favoriteSet.has(item.city.name);

            return (
                matchesSearch &&
                matchesCountry &&
                matchesFavorites
            );
        })
        .map(item => item.city);

    renderCities();
}


// ============================================
// 13 — FAVORITES ENGINE
// ============================================

function toggleFavorite(cityName) {

    if (!cityIndex.has(cityName)) {
        return;
    }

    const updatedFavorites =
        favorites.includes(cityName)

            ? favorites.filter(
                name => name !== cityName
            )

            : [...favorites, cityName];

    const saved = ExploreWorldStorage.writeJSON(
        "favorites",
        updatedFavorites
    );

    if (!saved) {

        console.warn(
            "[ExploreWorld Favorites] Unable to save favorites."
        );

        return;
    }

    favorites = updatedFavorites;

    updateFavoriteButtons(cityName);

    if (showFavoritesOnly) {
        filterCities();
    }
}


// ============================================
// 14 — VISITED ENGINE
// ============================================

function toggleVisited(cityName) {

    if (!cityIndex.has(cityName)) {
        return;
    }

    const wasVisited =
        visitedCities.includes(cityName);

    if (wasVisited) {

        removeVisitedCity(cityName);

    } else {

        addVisitedCity(cityName);
    }

    const isVisited =
        visitedCities.includes(cityName);

    if (wasVisited === isVisited) {
        return;
    }

    updateVisitedButton(cityName);

    updateVisitedCount();

    if (
        typeof getUnlockedAchievements === "function"
    ) {
        getUnlockedAchievements();
    }
}


// ============================================
// 15 — CITY NAVIGATION
// ============================================

function openCity(cityName) {

    if (!cityIndex.has(cityName)) {
        return;
    }

    window.location.href =
        `pages/city.html?city=${encodeURIComponent(cityName)}`;
}


// ============================================
// 16 — EVENT DELEGATION
// ============================================

if (destinationsGrid) {

    destinationsGrid.addEventListener(
        "click",
        event => {

            if (!(event.target instanceof Element)) {
                return;
            }

            const button =
                event.target.closest(
                    "button[data-action]"
                );

            if (
                !button ||
                !destinationsGrid.contains(button)
            ) {
                return;
            }

            const card =
                button.closest(".destinations-card");

            if (!card) {
                return;
            }

            const cityName = card.dataset.city;

            if (!cityIndex.has(cityName)) {
                return;
            }

            if (
                renderedCards.get(cityName)?.card !== card
            ) {
                return;
            }

            switch (button.dataset.action) {

                case "explore":

                    openCity(cityName);
                    break;

                case "favorite":

                    toggleFavorite(cityName);
                    break;

                case "visited":

                    toggleVisited(cityName);
                    break;
            }
        }
    );
}


// ============================================
// 17 — SEARCH EVENTS
// ============================================

searchInput?.addEventListener(
    "input",
    () => {

        visibleCount = CITIES_PER_PAGE;

        filterCities();
    }
);

countryFilter?.addEventListener(
    "change",
    () => {

        visibleCount = CITIES_PER_PAGE;

        filterCities();
    }
);


// ============================================
// 18 — INCREMENTAL LOAD MORE
// ============================================

loadMoreButton?.addEventListener(
    "click",
    () => {

        visibleCount += CITIES_PER_PAGE;

        renderCities();
    }
);


// ============================================
// 19 — HOME AND FAVORITES NAVIGATION
// ============================================

document.addEventListener(
    "click",
    event => {

        if (!(event.target instanceof Element)) {
            return;
        }

        const homeButton =
            event.target.closest("#homeLink");

        const favoritesButton =
            event.target.closest("#favoritesLink");

        if (!homeButton && !favoritesButton) {
            return;
        }

        event.preventDefault();

        showFavoritesOnly =
            Boolean(favoritesButton);

        visibleCount = CITIES_PER_PAGE;

        window.location.hash =
            showFavoritesOnly
                ? "favorites"
                : "";

        filterCities();
    }
);

window.addEventListener(
    "hashchange",
    () => {

        showFavoritesOnly =
            window.location.hash === "#favorites";

        visibleCount = CITIES_PER_PAGE;

        filterCities();
    }
);


// ============================================
// 20 — VISITED COUNTER
// ============================================

function updateVisitedCount() {

    const counter =
        document.querySelector("#visitedCount");

    if (counter) {

        counter.textContent =
            visitedCities.length;
    }
}


// ============================================
// 21 — SURPRISE ME
// ============================================

function surpriseMe() {

    if (cities.length === 0) {
        return;
    }

    const randomIndex = Math.floor(
        Math.random() * cities.length
    );

    openCity(cities[randomIndex].name);
}

surpriseButton?.addEventListener(
    "click",
    surpriseMe
);


// ============================================
// 22 — LEGACY EXPLORE BUTTONS
// ============================================

document.querySelectorAll(".Explore")
    .forEach(button => {

        button.addEventListener(
            "click",
            () => {

                window.location.href =
                    "pages/city.html";
            }
        );
    });


// ============================================
// 23 — LANGUAGE CHANGE
// ============================================

function updateHomeLanguage() {

    const language =
        ExploreWorldStorage.readLanguage();

    countryOptions.forEach(
        ({ option, country }) => {

            option.textContent = country;
        }
    );

    for (const cityName of renderedCards.keys()) {

        updateCardLanguage(
            cityName,
            language
        );
    }
}

document.addEventListener(
    "exploreworld:languagechange",
    updateHomeLanguage
);


// ============================================
// 24 — INITIALIZATION
// ============================================

initializeCountryFilter();

updateVisitedCount();

filterCities();