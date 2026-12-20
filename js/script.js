const destinations = document.querySelector(".destinations");
const exploreButton = document.querySelector("#exploreButton");
const searchInput = document.querySelector("#searchInput");
const countryFilter = document.querySelector("#countryFilter");
const homeLink = document.querySelector("#homeLink");
const favoritesLink = document.querySelector("#favoritesLink");
const loadMoreButton = document.querySelector("#loadMoreButton");

let showFavoritesOnly = false;
let visibleCount = 24;

const CITIES_PER_PAGE = 24;


// ================================
// COUNTRY FILTER
// ================================

const countries = cities.map((city) => {
    if (city.country === "United States") {
        return "USA";
    }

    return city.country;
});

const uniqueCountries = [...new Set(countries)];
uniqueCountries.sort();

const countryOptions = [];

uniqueCountries.forEach((country) => {
    const option = document.createElement("option");

    option.value = country;
    option.textContent = country;

    countryFilter.appendChild(option);

    countryOptions.push({
        option: option,
        country: country
    });
});

countryFilter.addEventListener("change", () => {
    visibleCount = CITIES_PER_PAGE;
    filterCities();
});


// ================================
// EXPLORE BUTTONS
// ================================

const exploreButtons = document.querySelectorAll(".Explore");

exploreButtons.forEach((button) => {
    button.addEventListener("click", () => {
        window.location.href = "pages/city.html";
    });
});


// ================================
// CITY DATA
// ================================

const firstcity = cities[0];

if (firstcity) {
    const cityName = firstcity.name;
}

const secondcity = cities[1];

const destinationsGrid =
    document.querySelector(".destinations-grid");

const usaCities = cities.filter((city) => {
    return city.country === "USA" ||
        city.country === "United States";
});


// ================================
// FAVORITES STORAGE
// ================================

let favorites = [];

try {
    const savedFavorites = JSON.parse(
        localStorage.getItem("favorites") || "[]"
    );

    if (Array.isArray(savedFavorites)) {
        favorites = savedFavorites.filter((name) => {
            return typeof name === "string";
        });
    }

} catch (error) {
    console.error("Failed to load favorites:", error);
}


// ================================
// CITY CARD LANGUAGE UPDATERS
// ================================

const cityCardLanguageUpdaters = [];

function getTranslatedCityField(city, field) {
    const language = localStorage.getItem("exploreWorldLanguage") || "en";

    if (language === "en") {
        return city[field];
    }

    if (typeof cityTranslations === "undefined") {
        return city[field];
    }

    return cityTranslations[city.name]?.[language]?.[field]
        ?? city[field];
}


// ================================
// CREATE CITY CARDS
// ================================

cities.forEach((city) => {

    const card = document.createElement("article");
    card.classList.add("destinations-card");

    // CITY TITLE
    const cityTitle = document.createElement("h3");
    cityTitle.textContent = city.name;

    // COUNTRY
    const cityCountry = document.createElement("p");
    cityCountry.textContent = city.country;

    // EXPLORE BUTTON
    const cityExploreButton = document.createElement("button");

    cityExploreButton.dataset.city = city.name;

    cityExploreButton.addEventListener("click", () => {
        const selectedCity = city.name;

        window.location.href =
            `pages/city.html?city=${encodeURIComponent(selectedCity)}`;
    });

    // CITY IMAGE
    const cityImage = document.createElement("img");
    cityImage.src = city.image;
    cityImage.alt = city.name;
    cityImage.loading = "lazy";

    // FAVORITE HEART
    const favoriteButton = document.createElement("button");
    favoriteButton.classList.add("favorite-btn");

    // SAVE BUTTON
    const saveButton = document.createElement("button");
    saveButton.classList.add("save-btn");

    // VISITED BUTTON
    const visitedButton = document.createElement("button");
    visitedButton.classList.add("visited-btn");

    function updateVisitedButton() {
        visitedButton.textContent =
            visitedCities.includes(city.name)
                ? t("home.visited")
                : t("home.markVisited");
    }

    visitedButton.addEventListener("click", () => {

        if (visitedCities.includes(city.name)) {
            removeVisitedCity(city.name);
        } else {
            addVisitedCity(city.name);
        }

        updateVisitedButton();
        updateVisitedCount();

        if (typeof getUnlockedAchievements === "function") {
            getUnlockedAchievements();
        }
    });

    // UPDATE FAVORITE BUTTONS
    function updateFavoriteButtons() {

        if (favorites.includes(city.name)) {
            favoriteButton.textContent = "♥";
            saveButton.textContent = t("home.saved");
            saveButton.classList.add("saved");
        } else {
            favoriteButton.textContent = "♡";
            saveButton.textContent = t("home.save");
            saveButton.classList.remove("saved");
        }

        favoriteButton.setAttribute(
            "aria-label",
            favorites.includes(city.name)
                ? t("home.removeFavorite")
                : t("home.addFavorite")
        );
    }

    // ADD OR REMOVE FAVORITE
    function toggleFavorite() {

        if (favorites.includes(city.name)) {
            const index = favorites.indexOf(city.name);
            favorites.splice(index, 1);
        } else {
            favorites.push(city.name);
        }

        localStorage.setItem(
            "favorites",
            JSON.stringify(favorites)
        );

        updateFavoriteButtons();
        filterCities();
    }

    favoriteButton.addEventListener("click", toggleFavorite);
    saveButton.addEventListener("click", toggleFavorite);

    // LANGUAGE UPDATE
    function updateCardLanguage() {
        cityTitle.textContent = getTranslatedCityField(city, "name");
        cityCountry.textContent = getTranslatedCityField(city, "country");

        cityExploreButton.textContent = t("home.explore");
        updateFavoriteButtons();
        updateVisitedButton();
    }

    cityCardLanguageUpdaters.push(updateCardLanguage);

    updateCardLanguage();

    // BUILD CARD
    card.appendChild(cityImage);
    card.appendChild(favoriteButton);
    card.appendChild(cityTitle);
    card.appendChild(cityCountry);
    card.appendChild(cityExploreButton);
    card.appendChild(saveButton);
    card.appendChild(visitedButton);

    destinationsGrid.appendChild(card);
});


// ================================
// SEARCH + COUNTRY + FAVORITES
// ================================

const noResults = document.querySelector("#noResults");

function filterCities() {

    const searchValue = searchInput.value.toLowerCase().trim();
    const selectedCountry = countryFilter.value;

    const destinationsCards =
        document.querySelectorAll(".destinations-card");

    let foundCities = 0;
    let matchingCities = 0;

    destinationsCards.forEach((card, index) => {

        const city = cities[index];

        const searchTexts = [
            city.name,
            city.country,
            ...["nl", "uk", "ru"].flatMap((language) => [
                cityTranslations?.[city.name]?.[language]?.name,
                cityTranslations?.[city.name]?.[language]?.country
            ])
        ]
            .filter(Boolean)
            .join(" ")
            .toLowerCase();

        const matchesSearch =
            searchTexts.includes(searchValue) ||
            (
                searchValue === "usa" &&
                city.country === "United States"
            ) ||
            (
                searchValue === "united states" &&
                city.country === "USA"
            );

        const matchesCountry =
            selectedCountry === "all" ||
            city.country === selectedCountry ||
            (
                selectedCountry === "USA" &&
                city.country === "United States"
            );

        const matchesFavorites =
            !showFavoritesOnly ||
            favorites.includes(city.name);

        if (matchesSearch && matchesCountry && matchesFavorites) {
            matchingCities++;

            if (matchingCities <= visibleCount) {
                card.style.display = "";
                foundCities++;
            } else {
                card.style.display = "none";
            }
        } else {
            card.style.display = "none";
        }
    });

    noResults.style.display =
        foundCities === 0 ? "block" : "none";

    loadMoreButton.hidden = matchingCities <= visibleCount;
}



// ================================
// SEARCH EVENT
// ================================

searchInput.addEventListener("input", () => {
    visibleCount = CITIES_PER_PAGE;
    filterCities();
});

loadMoreButton.addEventListener("click", () => {
    visibleCount += CITIES_PER_PAGE;
    filterCities();
});


// ================================
// HOME + FAVORITES NAVIGATION
// ================================

document.addEventListener("click", (event) => {
    const homeButton = event.target.closest("#homeLink");
    const favoritesButton = event.target.closest("#favoritesLink");

    if (homeButton) {
        event.preventDefault();

        showFavoritesOnly = false;
        visibleCount = CITIES_PER_PAGE;

        filterCities();
    }

    if (favoritesButton) {
        event.preventDefault();

        showFavoritesOnly = true;
        visibleCount = CITIES_PER_PAGE;

        filterCities();
    }
});


// ================================
// VISITED CITIES COUNTER
// ================================

function updateVisitedCount() {

    const counter = document.querySelector("#visitedCount");

    if (counter) {
        counter.textContent = visitedCities.length;
    }
}

updateVisitedCount();


// ================================
// SURPRISE ME
// ================================

function surpriseMe() {

    if (cities.length === 0) return;

    const randomIndex = Math.floor(Math.random() * cities.length);
    const randomCity = cities[randomIndex];

    window.location.href =
        `pages/city.html?city=${encodeURIComponent(randomCity.name)}`;
}

const surpriseButton =
    document.querySelector("#surpriseButton");

if (surpriseButton) {
    surpriseButton.addEventListener("click", surpriseMe);
}


// ================================
// LANGUAGE CHANGE
// ================================

function updateHomeLanguage() {

    countryOptions.forEach(({ option, country }) => {
        // Country names will be translated in the Data phase.
        option.textContent = country;
    });

    cityCardLanguageUpdaters.forEach((updateCard) => {
        updateCard();
    });
}

document.addEventListener(
    "exploreworld:languagechange",
    updateHomeLanguage
);


// ================================
// INITIAL FILTER
// ================================

filterCities();