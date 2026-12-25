"use strict";

// ========================================
// EXPLOREWORLD — TRAVEL PLANNER
// STORAGE SECURITY INTEGRATION
// ========================================

const travelCitySelect =
    document.getElementById("travelCity");

const travelPlannerForm =
    document.getElementById("travelPlannerForm");

const travelStartDate =
    document.getElementById("travelStartDate");

const travelEndDate =
    document.getElementById("travelEndDate");

const departureCityInput =
    document.getElementById("departureCity");

const travelPlanResult =
    document.getElementById("travelPlanResult");

const deleteTravelPlanButton =
    document.getElementById("deleteTravelPlan");

const TRAVEL_PLAN_STORAGE_KEY =
    "exploreworld_travel_plan";

const travelLocaleMap = {
    en: "en-GB",
    nl: "nl-NL",
    uk: "uk-UA",
    ru: "ru-RU"
};

let travelCityClockInterval = null;
let travelWeatherRequestId = 0;
let travelForecastRequestId = 0;


// ========================================
// ADD CITIES
// ========================================

if (
    travelCitySelect &&
    typeof cities !== "undefined"
) {

    cities.forEach((city) => {

        const option =
            document.createElement("option");

        option.value = city.name;

        option.textContent =
            `${city.name}, ${city.country}`;

        travelCitySelect.appendChild(option);
    });
}


// ========================================
// DATE VALIDATION
// ========================================

function isValidTravelPlanDate(value) {

    if (
        typeof value !== "string" ||
        !/^\d{4}-\d{2}-\d{2}$/.test(value)
    ) {
        return false;
    }

    const date = new Date(
        `${value}T00:00:00Z`
    );

    return (
        Number.isFinite(date.getTime()) &&
        date.toISOString().slice(0, 10) === value
    );
}


function getDayNumber(dateString) {

    return Date.parse(
        `${dateString}T00:00:00Z`
    ) / 86400000;
}


// ========================================
// LANGUAGE HELPER
// ========================================

function getTravelLocale() {

    const language =
        ExploreWorldStorage.readLanguage();

    return travelLocaleMap[language] || "en-GB";
}


// ========================================
// CANCEL PREVIOUS REQUESTS
// ========================================

function cancelTravelLiveUpdates() {

    travelWeatherRequestId++;
    travelForecastRequestId++;

    if (travelCityClockInterval !== null) {

        clearInterval(travelCityClockInterval);

        travelCityClockInterval = null;
    }
}


// ========================================
// TRAVEL PLANNER — LIVE CITY
// ========================================

async function showTravelCityLive(city, container) {

    if (travelCityClockInterval !== null) {

        clearInterval(travelCityClockInterval);

        travelCityClockInterval = null;
    }

    const requestId = ++travelWeatherRequestId;

    const liveSection =
        document.createElement("section");

    liveSection.className = "travel-live-city";

    const title = document.createElement("h3");

    title.textContent = t("city.liveTitle");

    const grid = document.createElement("div");

    grid.className = "travel-live-grid";


    // WEATHER CARD

    const weatherCard =
        document.createElement("div");

    weatherCard.className = "travel-live-card";

    const weatherTitle =
        document.createElement("h4");

    weatherTitle.textContent =
        t("city.weatherLabel");

    const weatherValue =
        document.createElement("p");

    weatherValue.textContent =
        t("city.loadingWeather");

    weatherCard.append(
        weatherTitle,
        weatherValue
    );


    // LOCAL TIME CARD

    const timeCard =
        document.createElement("div");

    timeCard.className = "travel-live-card";

    const timeTitle =
        document.createElement("h4");

    timeTitle.textContent =
        t("city.timeLabel");

    const timeValue =
        document.createElement("p");

    timeValue.textContent =
        t("city.loadingTime");

    timeCard.append(
        timeTitle,
        timeValue
    );

    grid.append(
        weatherCard,
        timeCard
    );

    liveSection.append(
        title,
        grid
    );

    container.appendChild(liveSection);


    // LOAD LIVE DATA

    try {

        const weather =
            await fetchCityWeather(city);

        if (
            requestId !== travelWeatherRequestId
        ) {
            return;
        }

        if (
            !weather ||
            !Number.isFinite(weather.temperature) ||
            typeof weather.timezone !== "string"
        ) {

            throw new Error(
                "Invalid weather data"
            );
        }

        weatherValue.textContent =
            `🌡️ ${weather.temperature.toFixed(1)}°C`;

        const formatter =
            new Intl.DateTimeFormat("en-GB", {

                timeZone: weather.timezone,
                hour: "2-digit",
                minute: "2-digit",
                hourCycle: "h23"
            });

        function updateClock() {

            timeValue.textContent =
                `🕒 ${formatter.format(new Date())}`;
        }

        updateClock();

        travelCityClockInterval =
            setInterval(updateClock, 60000);

    } catch (error) {

        if (
            requestId !== travelWeatherRequestId
        ) {
            return;
        }

        console.warn(
            "[ExploreWorld Travel Planner] Live city unavailable."
        );

        weatherValue.textContent =
            t("city.weatherTemporarilyUnavailable");

        timeValue.textContent =
            t("city.localTimeUnavailable");
    }
}


// ========================================
// WEATHER ICONS
// ========================================

function getWeatherIcon(code) {

    if (code === 0) return "☀️";

    if (code >= 1 && code <= 2) return "🌤️";

    if (code === 3) return "☁️";

    if (code === 45 || code === 48) return "🌫️";

    if (code >= 51 && code <= 67) return "🌧️";

    if (code >= 71 && code <= 77) return "❄️";

    if (code >= 80 && code <= 82) return "🌦️";

    if (code >= 85 && code <= 86) return "🌨️";

    if (code >= 95 && code <= 99) return "⛈️";

    return "🌡️";
}


// ========================================
// TRAVEL PLANNER — DAILY FORECAST
// ========================================

async function showTravelForecast(
    city,
    startDate,
    endDate,
    container
) {

    const requestId =
        ++travelForecastRequestId;

    const section =
        document.createElement("section");

    section.className = "travel-day";

    const title =
        document.createElement("h3");

    title.textContent =
        t("travelPlanner.forecastTitle");

    const status =
        document.createElement("p");

    status.textContent =
        t("travelPlanner.loadingForecast");

    section.append(
        title,
        status
    );

    container.appendChild(section);

    try {

        const forecast =
            await fetchCityForecast(city);

        if (
            requestId !== travelForecastRequestId
        ) {
            return;
        }

        if (!Array.isArray(forecast)) {

            throw new Error(
                "Invalid forecast data"
            );
        }

        const availableDays =
            forecast.filter((day) => {

                return (
                    day !== null &&
                    typeof day === "object" &&
                    isValidTravelPlanDate(day.date) &&
                    Number.isFinite(day.min) &&
                    Number.isFinite(day.max) &&
                    day.date >= startDate &&
                    day.date <= endDate
                );
            });

        status.replaceChildren();

        if (availableDays.length === 0) {

            status.textContent =
                t("travelPlanner.noForecast");

            return;
        }

        const forecastGrid =
            document.createElement("div");

        forecastGrid.className =
            "forecast-grid";

        const locale = getTravelLocale();

        availableDays.forEach((day) => {

            const card =
                document.createElement("div");

            card.className = "forecast-card";

            const date =
                document.createElement("p");

            date.className = "forecast-date";

            date.textContent = new Date(
                `${day.date}T12:00:00Z`
            ).toLocaleDateString(locale, {

                timeZone: "UTC",
                day: "numeric",
                month: "short"
            });

            const icon =
                document.createElement("span");

            icon.className = "forecast-icon";

            icon.textContent =
                getWeatherIcon(day.weatherCode);

            const temperature =
                document.createElement("p");

            temperature.className =
                "forecast-temperature";

            temperature.textContent =
                `${day.min}°C – ${day.max}°C`;

            card.append(
                date,
                icon,
                temperature
            );

            forecastGrid.appendChild(card);
        });

        section.appendChild(forecastGrid);

        const totalDays =
            getDayNumber(endDate) -
            getDayNumber(startDate) + 1;

        if (availableDays.length < totalDays) {

            const note =
                document.createElement("p");

            note.textContent =
                t("travelPlanner.partialForecast");

            section.appendChild(note);
        }

    } catch (error) {

        if (
            requestId !== travelForecastRequestId
        ) {
            return;
        }

        console.warn(
            "[ExploreWorld Travel Planner] Forecast unavailable."
        );

        status.textContent =
            t("travelPlanner.forecastError");
    }
}


// ========================================
// EXTERNAL SEARCH LINK HELPER
// ========================================

function createTravelSearchLink(
    searchQuery,
    translationKey
) {

    const url = new URL(
        "https://www.google.com/search"
    );

    url.searchParams.set(
        "q",
        searchQuery
    );

    const link =
        document.createElement("a");

    link.href = url.toString();

    link.target = "_blank";

    link.rel = "noopener noreferrer";

    link.className =
        "travel-flights-button";

    link.textContent =
        t(translationKey);

    return link;
}


// ========================================
// DISPLAY PLANNER ERROR
// ========================================

function showTravelPlannerError(message) {

    cancelTravelLiveUpdates();

    if (!travelPlanResult) {
        return;
    }

    travelPlanResult.replaceChildren();

    travelPlanResult.textContent = message;

    travelPlanResult.hidden = false;
}


// ========================================
// TRAVEL PLANNER FORM
// ========================================

if (
    travelPlannerForm &&
    travelCitySelect &&
    departureCityInput &&
    travelStartDate &&
    travelEndDate &&
    travelPlanResult
) {

    travelPlannerForm.addEventListener(
        "submit",
        (event) => {

            event.preventDefault();

            const selectedCityName =
                travelCitySelect.value;

            const departureCity =
                departureCityInput.value.trim();

            const startDate =
                travelStartDate.value;

            const endDate =
                travelEndDate.value;


            // VALIDATE FORM

            if (
                !selectedCityName ||
                !isValidTravelPlanDate(startDate) ||
                !isValidTravelPlanDate(endDate)
            ) {

                showTravelPlannerError(
                    "Please select a city and valid travel dates."
                );

                return;
            }

            const startDay =
                getDayNumber(startDate);

            const endDay =
                getDayNumber(endDate);

            if (endDay < startDay) {

                showTravelPlannerError(
                    "End date cannot be earlier than start date."
                );

                return;
            }

            const totalDays =
                endDay - startDay + 1;

            const selectedCity =
                cities.find((city) => {

                    return city.name ===
                        selectedCityName;
                });

            if (!selectedCity) {

                showTravelPlannerError(
                    "City not found."
                );

                return;
            }


            // CLEAR PREVIOUS RESULT

            cancelTravelLiveUpdates();

            travelPlanResult.replaceChildren();

            const heading =
                document.createElement("h2");

            heading.textContent =
                `✈️ ${selectedCity.name} — ${totalDays} ${t("travelPlanner.days")}`;

            travelPlanResult.appendChild(
                heading
            );


            // LIVE CITY

            showTravelCityLive(
                selectedCity,
                travelPlanResult
            );


            // DAILY FORECAST

            showTravelForecast(
                selectedCity,
                startDate,
                endDate,
                travelPlanResult
            );


            // TRAVEL ITINERARY

            const places =
                Array.isArray(selectedCity.places)
                    ? selectedCity.places
                    : [];

            const placesPerDay = 2;

            const daysWithPlaces = Math.min(

                totalDays,

                Math.ceil(
                    places.length / placesPerDay
                )
            );

            const locale = getTravelLocale();

            for (
                let day = 0;
                day < daysWithPlaces;
                day++
            ) {

                const daySection =
                    document.createElement("section");

                daySection.className =
                    "travel-day";

                const dayTitle =
                    document.createElement("h3");

                const currentDate = new Date(
                    `${startDate}T00:00:00Z`
                );

                currentDate.setUTCDate(
                    currentDate.getUTCDate() + day
                );

                const formattedDate =
                    currentDate.toLocaleDateString(
                        locale,
                        {
                            timeZone: "UTC",
                            day: "numeric",
                            month: "short",
                            year: "numeric"
                        }
                    );

                dayTitle.textContent =
                    `${t("travelPlanner.day")} ${day + 1} — ${formattedDate}`;

                daySection.appendChild(dayTitle);

                const startIndex =
                    day * placesPerDay;

                const endIndex =
                    startIndex + placesPerDay;

                const dayPlaces =
                    places.slice(
                        startIndex,
                        endIndex
                    );

                const placesList =
                    document.createElement("ul");

                dayPlaces.forEach((place) => {

                    const listItem =
                        document.createElement("li");

                    listItem.textContent =
                        place.name;

                    placesList.appendChild(
                        listItem
                    );
                });

                daySection.appendChild(
                    placesList
                );

                travelPlanResult.appendChild(
                    daySection
                );
            }


            // FREE DAYS

            const freeDays =
                totalDays - daysWithPlaces;

            if (freeDays > 0) {

                const freeDaysSection =
                    document.createElement("section");

                freeDaysSection.className =
                    "travel-day";

                const freeDaysTitle =
                    document.createElement("h3");

                const firstFreeDay =
                    daysWithPlaces + 1;

                freeDaysTitle.textContent =
                    freeDays === 1

                        ? `${t("travelPlanner.freeDay")} ${firstFreeDay}`

                        : `${t("travelPlanner.freeDays")} ${firstFreeDay}–${totalDays}`;

                const freeDaysText =
                    document.createElement("p");

                freeDaysText.textContent =
                    `${freeDays} ${t("travelPlanner.freeDaysText")}`;

                freeDaysSection.append(
                    freeDaysTitle,
                    freeDaysText
                );

                travelPlanResult.appendChild(
                    freeDaysSection
                );
            }


            // ==================================
            // FIND FLIGHTS
            // ==================================

            if (departureCity) {

                const flightsSection =
                    document.createElement("section");

                flightsSection.className =
                    "travel-day";

                const flightsTitle =
                    document.createElement("h3");

                flightsTitle.textContent =
                    t("travelPlanner.findFlights");

                const routeText =
                    document.createElement("p");

                routeText.textContent =
                    `${departureCity} → ${selectedCity.name}`;

                const flightSearch =
                    `Google Flights from ${departureCity} to ${selectedCity.name} departure ${startDate} return ${endDate}`;

                const flightsLink =
                    createTravelSearchLink(
                        flightSearch,
                        "travelPlanner.searchFlights"
                    );

                flightsSection.append(
                    flightsTitle,
                    routeText,
                    flightsLink
                );

                travelPlanResult.appendChild(
                    flightsSection
                );
            }


            // ==================================
            // FIND HOTELS
            // ==================================

            const hotelsSection =
                document.createElement("section");

            hotelsSection.className =
                "travel-day";

            const hotelsTitle =
                document.createElement("h3");

            hotelsTitle.textContent =
                t("travelPlanner.findHotels");

            const hotelsDescription =
                document.createElement("p");

            hotelsDescription.textContent =
                `${t("travelPlanner.hotelsDescription")} ${selectedCity.name}`;

            const hotelsLink =
                createTravelSearchLink(

                    `hotels in ${selectedCity.name}, ${selectedCity.country}`,

                    "travelPlanner.searchHotels"
                );

            hotelsSection.append(
                hotelsTitle,
                hotelsDescription,
                hotelsLink
            );

            travelPlanResult.appendChild(
                hotelsSection
            );


            // ==================================
            // ATTRACTION TICKETS
            // ==================================

            const ticketsSection =
                document.createElement("section");

            ticketsSection.className =
                "travel-day";

            const ticketsTitle =
                document.createElement("h3");

            ticketsTitle.textContent =
                t("travelPlanner.ticketsTitle");

            const ticketsDescription =
                document.createElement("p");

            ticketsDescription.textContent =
                `${t("travelPlanner.ticketsDescription")} ${selectedCity.name}`;

            const ticketsLink =
                createTravelSearchLink(

                    `attraction tickets in ${selectedCity.name}, ${selectedCity.country}`,

                    "travelPlanner.searchTickets"
                );

            ticketsSection.append(
                ticketsTitle,
                ticketsDescription,
                ticketsLink
            );

            travelPlanResult.appendChild(
                ticketsSection
            );

            travelPlanResult.hidden = false;


            // ==================================
            // SAVE TRAVEL PLAN
            // ==================================

            const travelPlan = {

                city: selectedCityName,

                departureCity: departureCity,

                startDate: startDate,

                endDate: endDate
            };

            const saved =
                ExploreWorldStorage.writeJSON(

                    TRAVEL_PLAN_STORAGE_KEY,

                    travelPlan
                );

            if (saved) {

                if (deleteTravelPlanButton) {

                    deleteTravelPlanButton.hidden =
                        false;
                }

            } else {

                console.warn(
                    "[ExploreWorld Travel Planner] Save failed."
                );
            }
        }
    );
}


// ========================================
// RESTORE SAVED TRAVEL PLAN
// ========================================

const savedPlan =
    ExploreWorldStorage.readObject(
        TRAVEL_PLAN_STORAGE_KEY
    );

if (
    travelPlannerForm &&
    travelCitySelect &&
    departureCityInput &&
    travelStartDate &&
    travelEndDate &&
    travelPlanResult &&
    typeof cities !== "undefined" &&
    typeof savedPlan.city === "string" &&
    cities.some(
        city => city.name === savedPlan.city
    ) &&
    isValidTravelPlanDate(savedPlan.startDate) &&
    isValidTravelPlanDate(savedPlan.endDate) &&
    savedPlan.endDate >= savedPlan.startDate
) {

    travelCitySelect.value =
        savedPlan.city;

    departureCityInput.value =
        typeof savedPlan.departureCity === "string"
            ? savedPlan.departureCity
            : "";

    travelStartDate.value =
        savedPlan.startDate;

    travelEndDate.value =
        savedPlan.endDate;

    travelPlannerForm.requestSubmit();
}


// ========================================
// DELETE SAVED TRAVEL PLAN
// ========================================

if (
    deleteTravelPlanButton &&
    travelPlannerForm &&
    travelPlanResult
) {

    deleteTravelPlanButton.addEventListener(
        "click",
        () => {

            const removed =
                ExploreWorldStorage.removeStorage(
                    TRAVEL_PLAN_STORAGE_KEY
                );

            if (!removed) {

                console.warn(
                    "[ExploreWorld Travel Planner] Delete failed."
                );

                return;
            }

            travelPlannerForm.reset();

            cancelTravelLiveUpdates();

            travelPlanResult.replaceChildren();

            travelPlanResult.hidden = true;

            deleteTravelPlanButton.hidden = true;
        }
    );
}


// ========================================
// INITIALIZATION COMPLETE
// ========================================

console.log(
    "ExploreWorld Travel Planner — Storage Engine integrated!"
);