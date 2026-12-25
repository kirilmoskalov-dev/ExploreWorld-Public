// ========================================
// EXPLOREWORLD — CITY PAGE
// City Translation Engine 2.0
// ========================================

const params = new URLSearchParams(
    window.location.search
);

const selectedCity = params.get("city");

const city = cities.find(
    city => city.name === selectedCity
);

// ========================================
// ZUBASTIK IMAGE ENGINE — CITY PAGE
// ========================================

async function loadCityPageImage(image, source, sizes) {

    if (typeof ExploreWorldImages !== "undefined") {

        try {

            const applied =
                await ExploreWorldImages.applyImage(
                    image,
                    source,
                    {
                        sizes,
                        dimensions: true
                    }
                );

            if (applied) return;

        } catch (error) {

            console.warn(
                "[ZUBASTIK IMAGES] City image fallback.",
                error
            );
        }
    }

    if (
        typeof source === "string" &&
        /^images\/(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9_.-]+\.(jpg|jpeg|png|webp|avif|gif|bmp|tiff|tif)$/i.test(source) &&
        !source.includes("..")
    ) {

        image.src = `../${source}`;
    }
}


// ========================================
// CITY TRANSLATION HELPERS
// ========================================

function getCityText(field, fallback) {

    const language =
        ExploreWorldStorage.readLanguage();

    if (!city || language === "en") {
        return fallback;
    }

    if (
        typeof ExploreWorldCityTranslations !==
        "undefined"
    ) {

        return ExploreWorldCityTranslations.getCityField(
            city.name,
            language,
            field,
            fallback
        );
    }

    return fallback;
}


function getTranslatedPlace(place, field) {

    const language =
        ExploreWorldStorage.readLanguage();

    if (!city || language === "en") {
        return place[field];
    }

    if (
        typeof ExploreWorldCityTranslations !==
        "undefined"
    ) {

        return ExploreWorldCityTranslations.getPlaceField(
            city.name,
            language,
            place.id,
            field,
            place[field]
        );
    }

    return place[field];
}


// ========================================
// LIVE CITY — STATE
// ========================================

let currentWeatherCode = null;

let weatherUnavailable = false;

let cityTimeUnavailable = false;


// ========================================
// WEATHER DESCRIPTION
// ========================================

function getWeatherDescription(weatherCode) {

    if (weatherCode === 0) {

        return t("city.weatherClear");

    } else if (weatherCode === 1) {

        return t("city.weatherMainlyClear");

    } else if (weatherCode === 2) {

        return t("city.weatherPartlyCloudy");

    } else if (weatherCode === 3) {

        return t("city.weatherOvercast");

    } else if (
        weatherCode === 45 ||
        weatherCode === 48
    ) {

        return t("city.weatherFoggy");

    } else if (
        weatherCode >= 51 &&
        weatherCode <= 57
    ) {

        return t("city.weatherDrizzle");

    } else if (
        weatherCode >= 61 &&
        weatherCode <= 67
    ) {

        return t("city.weatherRainy");

    } else if (
        weatherCode >= 71 &&
        weatherCode <= 77
    ) {

        return t("city.weatherSnowy");

    } else if (
        weatherCode >= 80 &&
        weatherCode <= 82
    ) {

        return t("city.weatherRainShowers");

    } else if (
        weatherCode >= 85 &&
        weatherCode <= 86
    ) {

        return t("city.weatherSnowShowers");

    } else if (
        weatherCode >= 95 &&
        weatherCode <= 99
    ) {

        return t("city.weatherThunderstorm");
    }

    return t("city.weatherUnavailable");
}


// ========================================
// WEATHER LANGUAGE
// ========================================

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

    if (
        currentWeatherCode !== null &&
        descriptionElement
    ) {

        descriptionElement.textContent =
            getWeatherDescription(
                currentWeatherCode
            );
    }
}


// ========================================
// WEATHER API
// ========================================

async function getCityWeather(city) {

    const temperatureElement =
        document.querySelector("#cityTemperature");

    try {

        // VALIDATE COORDINATES

        const latitude = Number(city.lat);

        const longitude = Number(city.lng);

        if (
            city.lat == null ||
            city.lng == null ||
            String(city.lat).trim() === "" ||
            String(city.lng).trim() === "" ||
            !Number.isFinite(latitude) ||
            !Number.isFinite(longitude) ||
            latitude < -90 ||
            latitude > 90 ||
            longitude < -180 ||
            longitude > 180
        ) {

            throw new Error(
                "Invalid city coordinates"
            );
        }


        // BUILD API URL

        const url = new URL(
            "https://api.open-meteo.com/v1/forecast"
        );

        url.searchParams.set(
            "latitude",
            String(latitude)
        );

        url.searchParams.set(
            "longitude",
            String(longitude)
        );

        url.searchParams.set(
            "current",
            "temperature_2m,weather_code"
        );

        url.searchParams.set(
            "timezone",
            "auto"
        );


        // WEATHER REQUEST

        const response = await fetch(url, {

            signal: AbortSignal.timeout(5000),

            credentials: "omit",

            referrerPolicy: "no-referrer",

            redirect: "error"

        });

        if (!response.ok) {

            throw new Error(
                "Weather request failed"
            );
        }

        const data = await response.json();


        // VALIDATE API RESPONSE

        if (
            !Number.isFinite(
                data?.current?.temperature_2m
            ) ||
            !Number.isInteger(
                data?.current?.weather_code
            )
        ) {

            throw new Error(
                "Invalid weather response"
            );
        }


        // UPDATE WEATHER

        currentWeatherCode =
            data.current.weather_code;

        weatherUnavailable = false;

        if (temperatureElement) {

            temperatureElement.textContent =
                `🌡️ ${data.current.temperature_2m}°C`;
        }

        updateWeatherLanguage();


        // VALIDATE TIMEZONE

        if (
            typeof data.timezone !== "string" ||
            !data.timezone.trim()
        ) {

            return null;
        }

        try {

            new Intl.DateTimeFormat("en-GB", {

                timeZone: data.timezone

            });

        } catch {

            console.warn(
                "[ExploreWorld] Invalid API timezone."
            );

            return null;
        }

        return data.timezone;

    } catch (error) {

        console.warn(
            "[ExploreWorld] Weather request unavailable."
        );

        currentWeatherCode = null;

        weatherUnavailable = true;

        updateWeatherLanguage();

        return null;
    }
}


// ========================================
// CITY LOCAL TIME
// ========================================

function showCityTime(timezone) {

    const timeElement =
        document.querySelector("#cityLocalTime");

    if (!timeElement) return;

    const formatter = new Intl.DateTimeFormat(
        "en-GB",
        {
            timeZone: timezone,
            hour: "2-digit",
            minute: "2-digit",
            hour12: false
        }
    );

    function updateTime() {

        const time = formatter.format(
            new Date()
        );

        timeElement.textContent = `🕒 ${time}`;
    }

    updateTime();

    setInterval(updateTime, 60000);
}


function updateCityTimeLanguage() {

    const timeElement =
        document.querySelector("#cityLocalTime");

    if (
        cityTimeUnavailable &&
        timeElement
    ) {

        timeElement.textContent =
            t("city.localTimeUnavailable");
    }
}


// ========================================
// CITY PAGE INITIALIZATION
// ========================================

if (city) {

    const cityContent =
        document.querySelector(".city-content");

    const placeGrid =
        document.querySelector(".place-grid");

    const placesSection =
        document.querySelector(".places-section");

    const placesTitle =
        document.createElement("h2");

    const cityTitle =
        document.createElement("h1");

    placesTitle.textContent =
        city.placesTitle ||
        t("city.popularPlaces");

    cityTitle.textContent = city.name;

    const cityCountry =
        document.createElement("p");

    cityCountry.textContent = city.country;

    const cityImage =
        document.createElement("img");

    cityImage.classList.add("city-image");

    cityImage.alt = city.name;

    cityImage.loading = "eager";

    cityImage.decoding = "async";

    cityImage.fetchPriority = "high";

    void loadCityPageImage(
        cityImage,
        city.image,
        "100vw"
    );
    const cityDescription =
        document.createElement("p");

    cityDescription.textContent =
        city.description;

    cityContent.appendChild(cityTitle);

    cityContent.appendChild(cityCountry);

    cityContent.appendChild(cityImage);

    cityContent.appendChild(cityDescription);


    // ========================================
    // MY DREAM DESTINATIONS
    // ========================================

    const dreamSection =
        document.querySelector("#dreamSection");

    const dreamButton =
        document.querySelector("#dreamButton");

    const dreamMessage =
        document.querySelector("#dreamMessage");


    function updateDreamButton() {

        if (!dreamButton) return;

        const dreamCities =
            ExploreWorldStorage.readStringArray(
                "exploreWorldDreamCities"
            );

        const isDream =
            dreamCities.includes(city.name);

        dreamButton.classList.toggle(
            "is-dream",
            isDream
        );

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

        dreamButton.addEventListener(
            "click",
            () => {

                let dreamCities =
                    ExploreWorldStorage.readStringArray(
                        "exploreWorldDreamCities"
                    );

                if (dreamCities.includes(city.name)) {

                    dreamCities = dreamCities.filter(
                        dreamCity =>
                            dreamCity !== city.name
                    );

                } else {

                    dreamCities.push(city.name);
                }

                const saved =
                    ExploreWorldStorage.writeJSON(
                        "exploreWorldDreamCities",
                        dreamCities
                    );

                if (!saved) {

                    console.warn(
                        "[ExploreWorld Dream Destinations] Unable to save."
                    );

                    return;
                }

                updateDreamButton();
            }
        );

        updateDreamButton();
    }


    // ========================================
    // LIVE CITY
    // ========================================

    const liveCitySection =
        document.querySelector("#liveCitySection");

    if (
        liveCitySection &&
        city.lat != null &&
        city.lng != null &&
        String(city.lat).trim() !== "" &&
        String(city.lng).trim() !== "" &&
        Number.isFinite(Number(city.lat)) &&
        Number.isFinite(Number(city.lng))
    ) {

        liveCitySection.hidden = false;

        getCityWeather(city).then(timezone => {

            if (timezone) {

                showCityTime(timezone);

            } else {

                cityTimeUnavailable = true;

                updateCityTimeLanguage();
            }
        });
    }


    // ========================================
    // EXPLOREWORLD STORIES
    // ========================================

    const storySection =
        document.querySelector("#cityStorySection");

    const storyButton =
        document.querySelector("#storyButton");

    const storyText =
        document.querySelector("#storyText");


    function updateStoryButton() {

        if (!storyButton || !storyText) return;

        storyButton.textContent =
            storyText.hidden
                ? t("city.discoverStory")
                : t("city.hideStory");
    }


    if (
        city.story &&
        storySection &&
        storyButton &&
        storyText
    ) {

        storySection.hidden = false;

        storyText.textContent =
            getCityText("story", city.story);

        storyButton.addEventListener(
            "click",
            () => {

                storyText.hidden =
                    !storyText.hidden;

                updateStoryButton();
            }
        );

        updateStoryButton();
    }


    // ========================================
    // POPULAR PLACES — DOM REFERENCES
    // ========================================

    const placeElements = [];

    placesSection.insertBefore(
        placesTitle,
        placeGrid
    );


    // ========================================
    // POPULAR PLACES — RENDERING
    // ========================================

    if (Array.isArray(city.places)) {

        const fragment =
            document.createDocumentFragment();

        city.places.forEach(place => {

            const placeCard =
                document.createElement("article");

            placeCard.classList.add("place-card");

            let placeImage = null;

            if (place.image) {

                placeImage =
                    document.createElement("img");

                placeImage.alt = place.name;

                placeImage.loading = "lazy";

                placeImage.decoding = "async";

                void loadCityPageImage(
                    placeImage,
                    place.image,
                    "auto, 100vw"
                );

                placeCard.appendChild(placeImage);
            }

            const placeTitle =
                document.createElement("h3");

            placeTitle.textContent =
                getTranslatedPlace(place, "name");

            placeCard.appendChild(placeTitle);

            const placeDescription =
                document.createElement("p");

            placeDescription.textContent =
                getTranslatedPlace(
                    place,
                    "description"
                );

            placeCard.appendChild(
                placeDescription
            );

            const exploreButton =
                document.createElement("a");

            exploreButton.classList.add(
                "explore-btn"
            );

            exploreButton.textContent =
                t("city.explore");

            const targetId =
                place.id ||
                place.name
                    .toLowerCase()
                    .replace(/\s+/g, "-");

            exploreButton.href =
                `place.html?place=${encodeURIComponent(targetId)}`;

            placeCard.appendChild(exploreButton);

            fragment.appendChild(placeCard);


            // Store DOM references for language updates.

            placeElements.push({

                place,

                placeImage,

                placeTitle,

                placeDescription,

                exploreButton

            });
        });

        placeGrid.appendChild(fragment);
    }


    // ========================================
    // UPDATE PLACE TRANSLATIONS
    // ========================================

    function updatePlaceTranslations() {

        placeElements.forEach(elements => {

            const {

                place,

                placeImage,

                placeTitle,

                placeDescription,

                exploreButton

            } = elements;

            const translatedName =
                getTranslatedPlace(place, "name");

            placeTitle.textContent =
                translatedName;

            placeDescription.textContent =
                getTranslatedPlace(
                    place,
                    "description"
                );

            exploreButton.textContent =
                t("city.explore");

            if (placeImage) {

                placeImage.alt =
                    translatedName;
            }
        });
    }


    // ========================================
    // UPDATE CITY LANGUAGE
    // ========================================

    function updateCityLanguage() {

        const translatedName =
            getCityText("name", city.name);

        const translatedCountry =
            getCityText("country", city.country);

        cityTitle.textContent =
            translatedName;

        cityCountry.textContent =
            translatedCountry;

        cityDescription.textContent =
            getCityText(
                "description",
                city.description
            );

        cityImage.alt =
            translatedName;

        document.title =
            `${translatedName} | ExploreWorld`;

        placesTitle.textContent =
            getCityText(
                "placesTitle",
                city.placesTitle ||
                t("city.popularPlaces")
            );

        if (storyText && city.story) {

            storyText.textContent =
                getCityText(
                    "story",
                    city.story
                );
        }

        const timeLocation =
            document.querySelector(
                "#cityTimeLocation"
            );

        if (timeLocation) {

            timeLocation.textContent =
                `${translatedName}, ${translatedCountry}`;
        }

        updateDreamButton();

        updateStoryButton();

        updatePlaceTranslations();

        updateWeatherLanguage();

        updateCityTimeLanguage();
    }


    // ========================================
    // ASYNCHRONOUS TRANSLATION CONTROLLER
    // ========================================

    let translationRevision = 0;


    async function refreshCityLanguage() {

        const revision =
            ++translationRevision;

        const language =
            ExploreWorldStorage.readLanguage();

        // English source requires no JSON request.

        if (language === "en") {

            updateCityLanguage();

            return;
        }

        // Safe fallback if the loader is unavailable.

        if (
            typeof ExploreWorldCityTranslations ===
            "undefined"
        ) {

            updateCityLanguage();

            return;
        }

        // Use already loaded data immediately.

        if (
            ExploreWorldCityTranslations.isLoaded(
                city.name
            )
        ) {

            updateCityLanguage();

            return;
        }

        // Render available content while loading.

        updateCityLanguage();

        await ExploreWorldCityTranslations.loadCity(
            city.name
        );

        // Ignore outdated language requests.

        if (revision !== translationRevision) {

            return;
        }

        // Render the current language.
        // English fallback remains available on failure.

        updateCityLanguage();
    }


    // ========================================
    // INITIAL LANGUAGE & GLOBAL EVENT
    // ========================================

    document.addEventListener(
        "exploreworld:languagechange",
        refreshCityLanguage
    );

    refreshCityLanguage();


} else {

    // ========================================
    // CITY NOT FOUND
    // ========================================

    const cityContent =
        document.querySelector(".city-content");

    const message =
        document.createElement("h2");

    function updateNotFoundMessage() {

        message.textContent =
            t("city.notFound");
    }

    updateNotFoundMessage();

    cityContent.appendChild(message);

    document.addEventListener(
        "exploreworld:languagechange",
        updateNotFoundMessage
    );
}


// ========================================
// MARIUPOL MEMORIAL
// ========================================

const memorialSection =
    document.getElementById("mariupol-memorial");

if (
    memorialSection &&
    city?.name === "Mariupol"
) {

    memorialSection.classList.add("active");
}


// ========================================
// PROTOCOL ZERO — CITY INTEGRATION
// ========================================

if (
    city?.name === "Rotterdam" ||
    city?.name === "New York City"
) {

    const pzStyles =
        document.createElement("link");

    pzStyles.rel = "stylesheet";

    pzStyles.href =
        "../protocol-zero/css/pz-city.css";

    document.head.appendChild(pzStyles);

    const pzScript =
        document.createElement("script");

    pzScript.src =
        "../protocol-zero/js/pz-city.js";

    document.body.appendChild(pzScript);
}