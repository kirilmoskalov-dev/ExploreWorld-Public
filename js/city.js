const params = new URLSearchParams(window.location.search);
const selectedCity = params.get("city");
const city = cities.find((city) => city.name === selectedCity);

// ==================================
// CITY TRANSLATION HELPER
// ==================================

function getCityText(field, fallback) {

    const language =
        localStorage.getItem("exploreWorldLanguage") || "en";

    if (
        language !== "en" &&
        city &&
        typeof cityTranslations !== "undefined"
    ) {
        const translation =
            cityTranslations[city.name]?.[language];

        return translation?.[field] ?? fallback;
    }

    return fallback;
}

let currentWeatherCode = null;
let weatherUnavailable = false;
let cityTimeUnavailable = false;

function getWeatherDescription(weatherCode) {
    if (weatherCode === 0) {
        return t("city.weatherClear");
    } else if (weatherCode === 1) {
        return t("city.weatherMainlyClear");
    } else if (weatherCode === 2) {
        return t("city.weatherPartlyCloudy");
    } else if (weatherCode === 3) {
        return t("city.weatherOvercast");
    } else if (weatherCode === 45 || weatherCode === 48) {
        return t("city.weatherFoggy");
    } else if (weatherCode >= 51 && weatherCode <= 57) {
        return t("city.weatherDrizzle");
    } else if (weatherCode >= 61 && weatherCode <= 67) {
        return t("city.weatherRainy");
    } else if (weatherCode >= 71 && weatherCode <= 77) {
        return t("city.weatherSnowy");
    } else if (weatherCode >= 80 && weatherCode <= 82) {
        return t("city.weatherRainShowers");
    } else if (weatherCode >= 85 && weatherCode <= 86) {
        return t("city.weatherSnowShowers");
    } else if (weatherCode >= 95 && weatherCode <= 99) {
        return t("city.weatherThunderstorm");
    } else {
        return t("city.weatherUnavailable");
    }
}

function updateWeatherLanguage() {
    const temperatureElement =
        document.querySelector("#cityTemperature");

    const descriptionElement =
        document.querySelector("#cityWeatherDescription");

    if (weatherUnavailable) {
        if (temperatureElement) {
            temperatureElement.textContent =
                t("city.weatherTemporarilyUnavailable");
        }

        return;
    }

    if (currentWeatherCode !== null && descriptionElement) {
        descriptionElement.textContent =
            getWeatherDescription(currentWeatherCode);
    }
}

async function getCityWeather(city) {

    const temperatureElement =
        document.querySelector("#cityTemperature");

    try {
        const url =
            `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lng}&current=temperature_2m,weather_code&timezone=auto`;

        const response = await fetch(url, {
            signal: AbortSignal.timeout(5000)
        });

        if (!response.ok) {
            throw new Error("Weather request failed");
        }

        const data = await response.json();

        currentWeatherCode = data.current.weather_code;
        weatherUnavailable = false;

        temperatureElement.textContent =
            `🌡️ ${data.current.temperature_2m}°C`;

        updateWeatherLanguage();

        return data.timezone;

    } catch (error) {
        console.error("Weather API error:", error);

        weatherUnavailable = true;
        updateWeatherLanguage();

        return null;
    }
}

function showCityTime(timezone) {

    const timeElement =
        document.querySelector("#cityLocalTime");

    function updateTime() {
        const time = new Intl.DateTimeFormat("en-GB", {
            timeZone: timezone,
            hour: "2-digit",
            minute: "2-digit",
            hour12: false
        }).format(new Date());

        timeElement.textContent = `🕒 ${time}`;
    }

    updateTime();
    setInterval(updateTime, 60000);
}

function updateCityTimeLanguage() {
    const timeElement =
        document.querySelector("#cityLocalTime");

    if (cityTimeUnavailable && timeElement) {
        timeElement.textContent =
            t("city.localTimeUnavailable");
    }
}

if (city) {

    const cityContent = document.querySelector(".city-content");
    const placeGrid = document.querySelector(".place-grid");
    const placesSection = document.querySelector(".places-section");

    const placesTitle = document.createElement("h2");
    const cityTitle = document.createElement("h1");

    placesTitle.textContent =
        city.placesTitle || t("city.popularPlaces");

    cityTitle.textContent = city.name;

    const cityCountry = document.createElement("p");
    cityCountry.textContent = city.country;

    const cityImage = document.createElement("img");
    cityImage.classList.add("city-image");
    cityImage.src = `../${city.image}`;
    cityImage.alt = city.name;

    const cityDescription = document.createElement("p");
    cityDescription.textContent = city.description;

    cityContent.appendChild(cityTitle);
    cityContent.appendChild(cityCountry);
    cityContent.appendChild(cityImage);
    cityContent.appendChild(cityDescription);

    // MY DREAM DESTINATIONS

    const dreamSection =
        document.querySelector("#dreamSection");

    const dreamButton =
        document.querySelector("#dreamButton");

    const dreamMessage =
        document.querySelector("#dreamMessage");

    function updateDreamButton() {
        if (!dreamButton) return;

        const dreamCities = JSON.parse(
            localStorage.getItem("exploreWorldDreamCities") || "[]"
        );

        const isDream = dreamCities.includes(city.name);

        dreamButton.classList.toggle("is-dream", isDream);

        dreamButton.textContent = isDream
            ? t("city.dreamAdded")
            : t("city.dreamToVisit");

        if (dreamMessage) {
            dreamMessage.hidden = !isDream;

            dreamMessage.textContent = isDream
                ? t("city.dreamMessage")
                : "";
        }
    }

    if (dreamSection && dreamButton) {

        dreamSection.hidden = false;

        dreamButton.addEventListener("click", () => {

            let dreamCities = JSON.parse(
                localStorage.getItem("exploreWorldDreamCities") || "[]"
            );

            if (dreamCities.includes(city.name)) {
                dreamCities = dreamCities.filter(
                    dreamCity => dreamCity !== city.name
                );
            } else {
                dreamCities.push(city.name);
            }

            localStorage.setItem(
                "exploreWorldDreamCities",
                JSON.stringify(dreamCities)
            );

            updateDreamButton();
        });

        updateDreamButton();
    }

    // LIVE CITY

    const liveCitySection =
        document.querySelector("#liveCitySection");

    if (
        liveCitySection &&
        Number.isFinite(Number(city.lat)) &&
        Number.isFinite(Number(city.lng)) &&
        city.lat !== null &&
        city.lng !== null
    ) {
        liveCitySection.hidden = false;

        getCityWeather(city).then((timezone) => {

            if (timezone) {
                showCityTime(timezone);
            } else {
                cityTimeUnavailable = true;
                updateCityTimeLanguage();
            }
        });
    }

    // EXPLOREWORLD STORIES

    const storySection =
        document.querySelector("#cityStorySection");

    const storyButton =
        document.querySelector("#storyButton");

    const storyText =
        document.querySelector("#storyText");

    if (city.story && storySection && storyButton && storyText) {

        storySection.hidden = false;

        storyText.textContent = getCityText("story", city.story);

        function updateStoryButton() {
            storyButton.textContent = storyText.hidden
                ? t("city.discoverStory")
                : t("city.hideStory");
        }

        storyButton.addEventListener("click", () => {
            storyText.hidden = !storyText.hidden;
            updateStoryButton();
        });

        updateStoryButton();

        document.addEventListener(
            "exploreworld:languagechange",
            updateStoryButton
        );
    }

    // POPULAR PLACES

    function getTranslatedPlace(place, field) {

        const language =
            localStorage.getItem("exploreWorldLanguage") || "en";

        const translation =
            cityTranslations?.[city.name]?.[language];

        const placeId =
            place.id ||
            place.name.toLowerCase().replace(/\s+/g, "-");

        return translation?.places?.[placeId]?.[field]
            ?? place[field];
    }

    placesSection.insertBefore(placesTitle, placeGrid);

    if (city.places) {

        city.places.forEach((place) => {

            const placeCard = document.createElement("article");
            placeCard.classList.add("place-card");

            if (place.image) {
                const placeImage = document.createElement("img");
                placeImage.src = `../${place.image}`;
                placeImage.alt = place.name;
                placeCard.appendChild(placeImage);
            }

             const placeTitle = document.createElement("h3");

            placeTitle.textContent =
                getTranslatedPlace(place, "name");

            placeCard.appendChild(placeTitle);


            const placeDescription = document.createElement("p");

            placeDescription.textContent =
                getTranslatedPlace(place, "description");

            placeCard.appendChild(placeDescription);

            const exploreButton = document.createElement("a");
            exploreButton.classList.add("explore-btn");

            exploreButton.textContent = t("city.explore");

            const targetId =
                place.id ||
                place.name.toLowerCase().replace(/\s+/g, "-");

            exploreButton.href =
                `place.html?place=${encodeURIComponent(targetId)}`;

            placeCard.appendChild(exploreButton);
            placeGrid.appendChild(placeCard);

            document.addEventListener(
                "exploreworld:languagechange",
                () => {

                    exploreButton.textContent =
                        t("city.explore");

                    placeTitle.textContent =
                        getTranslatedPlace(place, "name");

                    placeDescription.textContent =
                        getTranslatedPlace(place, "description");
                }
            );
        });
    }

    function updateCityLanguage() {

        const translatedName =
            getCityText("name", city.name);

        const translatedCountry =
            getCityText("country", city.country);

        cityTitle.textContent = translatedName;

        cityCountry.textContent = translatedCountry;

        cityDescription.textContent =
            getCityText("description", city.description);

        cityImage.alt = translatedName;

        document.title = `${translatedName} | ExploreWorld`;

        placesTitle.textContent = getCityText(
            "placesTitle",
            city.placesTitle || t("city.popularPlaces")
        );

        if (storyText && city.story) {
            storyText.textContent =
                getCityText("story", city.story);
        }

        const timeLocation =
            document.querySelector("#cityTimeLocation");

        if (timeLocation) {
            timeLocation.textContent =
                `${translatedName}, ${translatedCountry}`;
        }

        updateDreamButton();
        updateWeatherLanguage();
        updateCityTimeLanguage();

    }

    updateCityLanguage();

    document.addEventListener(
        "exploreworld:languagechange",
        updateCityLanguage
    );


} else {

    const cityContent =
        document.querySelector(".city-content");

    const message = document.createElement("h2");

    function updateNotFoundMessage() {
        message.textContent = t("city.notFound");
    }

    updateNotFoundMessage();

    cityContent.appendChild(message);

    document.addEventListener(
        "exploreworld:languagechange",
        updateNotFoundMessage
    );
}


/* MARIUPOL MEMORIAL */

const memorialSection =
    document.getElementById("mariupol-memorial");

if (memorialSection && city?.name === "Mariupol") {
    memorialSection.classList.add("active");
}


// CITY TIME LOCATION

const locationElement =
    document.querySelector("#cityTimeLocation");

if (locationElement && city) {
    locationElement.textContent =
        `${city.name}, ${city.country}`;
}

// ==================================
// PROTOCOL ZERO — CITY INTEGRATION
// ==================================

if (
    city?.name === "Rotterdam" ||
    city?.name === "New York City"
) {

    const pzStyles = document.createElement("link");

    pzStyles.rel = "stylesheet";
    pzStyles.href = "../protocol-zero/css/pz-city.css";

    document.head.appendChild(pzStyles);

    const pzScript = document.createElement("script");

    pzScript.src = "../protocol-zero/js/pz-city.js";

    document.body.appendChild(pzScript);

}