"use strict";

// ==================================//
// EXPLOREWORLD — TRAVEL PLANNER
// ==================================// 

// Find the city dropdown
const travelCitySelect =
    document.getElementById("travelCity");

// Add cities from cities.js
if (travelCitySelect && typeof cities !== "undefined") {

    cities.forEach((city) => {

        const option = document.createElement("option");

        option.value = city.name;

        option.textContent = `${city.name}, ${city.country}`;

        travelCitySelect.appendChild(option);

    });

}

// ==================================
// TRAVEL PLANNER — DATE VALIDATION
// ==================================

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

const TRAVEL_PLAN_STORAGE_KEY = "exploreworld_travel_plan";

// Convert a date string into a UTC day number
function getDayNumber(dateString) {

    const [year, month, day] =
        dateString.split("-").map(Number);

    return Date.UTC(year, month - 1, day) / 86400000;
}

// ==================================
// TRAVEL PLANNER — LIVE CITY
// ==================================

let travelCityClockInterval = null;
let travelWeatherRequestId = 0;

async function showTravelCityLive(city, container) {

    // Cancel the previous clock
    if (travelCityClockInterval !== null) {
        clearInterval(travelCityClockInterval);
        travelCityClockInterval = null;
    }

    // Identify the latest weather request
    const requestId = ++travelWeatherRequestId;

    const liveSection = document.createElement("section");
    liveSection.className = "travel-live-city";

    const title = document.createElement("h3");
    title.textContent = t("city.liveTitle");

    const grid = document.createElement("div");
    grid.className = "travel-live-grid";

    const weatherCard = document.createElement("div");
    weatherCard.className = "travel-live-card";

    const weatherTitle = document.createElement("h4");
    weatherTitle.textContent = t("city.weatherLabel");

    const weatherValue = document.createElement("p");
    weatherValue.textContent = t("city.loadingWeather");

    weatherCard.append(weatherTitle, weatherValue);

    const timeCard = document.createElement("div");
    timeCard.className = "travel-live-card";

    const timeTitle = document.createElement("h4");
    timeTitle.textContent = t("city.timeLabel");

    const timeValue = document.createElement("p");
    timeValue.textContent = t("city.loadingTime");

    timeCard.append(timeTitle, timeValue);

    grid.append(weatherCard, timeCard);
    liveSection.append(title, grid);
    container.appendChild(liveSection);

    try {

        const weather = await fetchCityWeather(city);

        // Ignore outdated requests
        if (requestId !== travelWeatherRequestId) {
            return;
        }

        weatherValue.textContent =
            `🌡️ ${weather.temperature.toFixed(1)}°C`;

        const formatter = new Intl.DateTimeFormat("en-GB", {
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

        if (requestId !== travelWeatherRequestId) {
            return;
        }

        console.error("Travel Live City error:", error);

        weatherValue.textContent =
            t("city.weatherTemporarilyUnavailable");

        timeValue.textContent =
            t("city.localTimeUnavailable");
    }

}

// ==================================
// TRAVEL PLANNER — DAILY FORECAST
// ==================================

let travelForecastRequestId = 0;

//67//

function getWeatherIcon(code) {

    if (code === 0) return "☀️";

    if (code >= 1 && code <= 2) return "🌤️";

    if (code === 3) return "☁️";

    if (code === 45 || code === 48) return "🌫️";

    if (code >= 51 && code <= 67) return "🌧️";

    if (code >= 71 && code <= 77) return "❄️";

    if (code >= 80 && code <= 82) return "🌦️";

    if (code >= 95 && code <= 99) return "⛈️";

    return "🌡️";
}

async function showTravelForecast(city, startDate, endDate, container) {

    const requestId = ++travelForecastRequestId;

    const section = document.createElement("section");
    section.className = "travel-day";

    const title = document.createElement("h3");
    title.textContent = t("travelPlanner.forecastTitle");

    const status = document.createElement("p");
    status.textContent = t("travelPlanner.loadingForecast");

    section.append(title, status);
    container.appendChild(section);

    try {

        const forecast = await fetchCityForecast(city);

        if (requestId !== travelForecastRequestId) {
            return;
        }

        const availableDays = forecast.filter(day => {
            return day.date >= startDate &&
                day.date <= endDate;
        });

        status.replaceChildren();

        if (availableDays.length === 0) {
            status.textContent =
                t("travelPlanner.noForecast")
            return;
        }
        const forecastGrid = document.createElement("div");
        forecastGrid.className = "forecast-grid";

        availableDays.forEach(day => {

            const card = document.createElement("div");
            card.className = "forecast-card";

            const date = document.createElement("p");
            date.className = "forecast-date";

            const language =
                localStorage.getItem("exploreWorldLanguage") || "en";

            const localeMap = {
                en: "en-GB",
                nl: "nl-NL",
                uk: "uk-UA",
                ru: "ru-RU"
            };

            date.textContent = new Date(
                `${day.date}T12:00:00Z`
            ).toLocaleDateString(
                localeMap[language] || "en-GB",
                {
                    timeZone: "UTC",
                    day: "numeric",
                    month: "short"
                }
            );

            const icon = document.createElement("span");
            icon.className = "forecast-icon";
            icon.textContent = getWeatherIcon(day.weatherCode);

            const temperature = document.createElement("p");
            temperature.className = "forecast-temperature";

            temperature.textContent =
                `${day.min}°C – ${day.max}°C`;

            card.append(date, icon, temperature);
            forecastGrid.appendChild(card);

        });

        section.appendChild(forecastGrid);




        const totalDays =
            getDayNumber(endDate) - getDayNumber(startDate) + 1;

        if (availableDays.length < totalDays) {

            const note = document.createElement("p");

            note.textContent =
                t("travelPlanner.partialForecast")

            section.appendChild(note);
        }

    } catch (error) {

        if (requestId !== travelForecastRequestId) {
            return;
        }

        console.error("Forecast error:", error);

        status.textContent =
            t("travelPlanner.forecastError")
    }
}

if (travelPlannerForm) {

    travelPlannerForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const selectedCityName = travelCitySelect.value;
        const departureCity = departureCityInput.value.trim();
        const startDate = travelStartDate.value;
        const endDate = travelEndDate.value;

        if (!selectedCityName || !startDate || !endDate) {
            return;
        }

        const startDay = getDayNumber(startDate);
        const endDay = getDayNumber(endDate);

        if (endDay < startDay) {

            travelPlanResult.hidden = false;
            travelPlanResult.textContent =
                "End date cannot be earlier than start date.";

            return;
        }

        const totalDays = endDay - startDay + 1;

        const selectedCity = cities.find((city) => {
            return city.name === selectedCityName;
        });

        if (!selectedCity) {
            travelPlanResult.hidden = false;
            travelPlanResult.textContent = "City not found.";
            return;
        }

        // Clear previous result
        travelPlanResult.replaceChildren();

        const heading = document.createElement("h2");
        heading.textContent =
            `✈️ ${selectedCity.name} — ${totalDays} ${t("travelPlanner.days")}`;

        travelPlanResult.appendChild(heading);

        // Show current weather and local time
        showTravelCityLive(selectedCity, travelPlanResult);

        // Show weather forecast for travel dates
        showTravelForecast(
            selectedCity,
            startDate,
            endDate,
            travelPlanResult
        );

        const places = selectedCity.places || [];
        const placesPerDay = 2;

        const daysWithPlaces = Math.min(
            totalDays,
            Math.ceil(places.length / placesPerDay)
        );

        for (let day = 0; day < daysWithPlaces; day++) {

            const daySection = document.createElement("section");
            daySection.className = "travel-day";

            const dayTitle = document.createElement("h3");

            // Calculate the actual date
            const [year, month, date] =
                startDate.split("-").map(Number);

            const currentDate =
                new Date(Date.UTC(year, month - 1, date));

            currentDate.setUTCDate(
                currentDate.getUTCDate() + day
            );

            const language = localStorage.getItem("exploreWorldLanguage") || "en";

            const localeMap = {
                en: "en-GB",
                nl: "nl-NL",
                uk: "uk-UA",
                ru: "ru-RU"
            };

            const formattedDate =
                currentDate.toLocaleDateString(
                    localeMap[language] || "en-GB",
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

            // Select places for this day
            const startIndex = day * placesPerDay;
            const endIndex = startIndex + placesPerDay;

            const dayPlaces = places.slice(startIndex, endIndex);

            const placesList = document.createElement("ul");

            dayPlaces.forEach((place) => {

                const listItem = document.createElement("li");
                listItem.textContent = place.name;

                placesList.appendChild(listItem);

            });

            daySection.appendChild(placesList);

            travelPlanResult.appendChild(daySection);
        }

        // Combine remaining free days
        const freeDays = totalDays - daysWithPlaces;

        if (freeDays > 0) {

            const freeDaysSection =
                document.createElement("section");

            freeDaysSection.className = "travel-day";

            const freeDaysTitle =
                document.createElement("h3");

            const firstFreeDay = daysWithPlaces + 1;

            freeDaysTitle.textContent =
                freeDays === 1
                    ? `${t("travelPlanner.freeDay")} ${firstFreeDay}`
                    : `${t("travelPlanner.freeDays")} ${firstFreeDay}–${totalDays}`;

            const freeDaysText =
                document.createElement("p");

            freeDaysText.textContent =
                `${freeDays} ${t("travelPlanner.freeDaysText")}`

            freeDaysSection.appendChild(freeDaysTitle);
            freeDaysSection.appendChild(freeDaysText);

            travelPlanResult.appendChild(freeDaysSection);
        }

        travelPlanResult.hidden = false;

        // ==================================
        // TRAVEL PLANNER — FIND FLIGHTS
        // ==================================

        if (departureCity) {

            const flightsSection =
                document.createElement("section");

            flightsSection.className = "travel-day";

            const flightsTitle =
                document.createElement("h3");

            flightsTitle.textContent =
                t("travelPlanner.findFlights");
            //67//
            const routeText =
                document.createElement("p");

            routeText.textContent =
                `${departureCity} → ${selectedCity.name}`;

            const flightsLink =
                document.createElement("a");

            // Create a search URL for flights
            const flightsURL =
                new URL("https://www.google.com/search");

            // Include route and travel dates
            const flightSearch =
                `Google Flights from ${departureCity} to ${selectedCity.name} departure ${startDate} return ${endDate}`;

            flightsURL.searchParams.set("q", flightSearch);

            flightsLink.href = flightsURL.toString();

            flightsLink.target = "_blank";
            flightsLink.rel = "noopener noreferrer";
            flightsLink.textContent =
                t("travelPlanner.searchFlights");
            flightsLink.className = "travel-flights-button";

            flightsSection.append(
                flightsTitle,
                routeText,
                flightsLink
            );

            travelPlanResult.appendChild(flightsSection);
        }

        // ==================================
        // TRAVEL PLANNER — FIND HOTELS
        // ==================================

        const hotelsSection =
            document.createElement("section");

        hotelsSection.className = "travel-day";

        const hotelsTitle =
            document.createElement("h3");

        hotelsTitle.textContent =
            t("travelPlanner.findHotels");

        const hotelsDescription =
            document.createElement("p");

        hotelsDescription.textContent =
            `${t("travelPlanner.hotelsDescription")} ${selectedCity.name}`;
        // Create a safe Google Search URL
        const hotelsURL =
            new URL("https://www.google.com/search");

        hotelsURL.searchParams.set(
            "q",
            `hotels in ${selectedCity.name}, ${selectedCity.country}`
        );

        const hotelsLink =
            document.createElement("a");

        hotelsLink.href = hotelsURL.toString();

        hotelsLink.target = "_blank";
        hotelsLink.rel = "noopener noreferrer";

        hotelsLink.className =
            "travel-flights-button";

        hotelsLink.textContent =
            t("travelPlanner.searchHotels");

        hotelsSection.append(
            hotelsTitle,
            hotelsDescription,
            hotelsLink
        );

        // ==================================
        // TRAVEL PLANNER — ATTRACTION TICKETS
        // ==================================

        const ticketsSection =
            document.createElement("section");

        ticketsSection.className = "travel-day";

        const ticketsTitle =
            document.createElement("h3");

        ticketsTitle.textContent =
            t("travelPlanner.ticketsTitle");

        const ticketsDescription =
            document.createElement("p");

        ticketsDescription.textContent =
            `${t("travelPlanner.ticketsDescription")} ${selectedCity.name}`;
        const ticketsURL =
            new URL("https://www.google.com/search");

        ticketsURL.searchParams.set(
            "q",
            `attraction tickets in ${selectedCity.name}, ${selectedCity.country}`
        );

        const ticketsLink =
            document.createElement("a");

        ticketsLink.href = ticketsURL.toString();

        ticketsLink.target = "_blank";
        ticketsLink.rel = "noopener noreferrer";

        ticketsLink.className =
            "travel-flights-button";

        ticketsLink.textContent =
            t("travelPlanner.searchTickets");


        ticketsSection.append(
            ticketsTitle,
            ticketsDescription,
            ticketsLink
        );

        travelPlanResult.appendChild(hotelsSection);

        travelPlanResult.appendChild(ticketsSection);

        // Save selected trip
        const travelPlan = {
            city: selectedCityName,
            departureCity: departureCity,
            startDate: startDate,
            endDate: endDate
        };

        try {
            localStorage.setItem(
                TRAVEL_PLAN_STORAGE_KEY,
                JSON.stringify(travelPlan)
            );

            deleteTravelPlanButton.hidden = false;

        } catch (error) {
            console.error("Could not save travel plan:", error);
        }
    });

}

// ==================================
// RESTORE SAVED TRAVEL PLAN
// ==================================

try {

    const savedPlanJSON =
        localStorage.getItem(TRAVEL_PLAN_STORAGE_KEY);

    if (savedPlanJSON) {

        const savedPlan = JSON.parse(savedPlanJSON);

        if (
            savedPlan &&
            typeof savedPlan.city === "string" &&
            typeof savedPlan.startDate === "string" &&
            typeof savedPlan.endDate === "string"
        ) {

            travelCitySelect.value = savedPlan.city;

            departureCityInput.value =
                typeof savedPlan.departureCity === "string"
                    ? savedPlan.departureCity
                    : "";
            travelStartDate.value = savedPlan.startDate;
            travelEndDate.value = savedPlan.endDate;

            // Generate the itinerary again
            travelPlannerForm.requestSubmit();

        }

    }

} catch (error) {

    console.error("Could not restore travel plan:", error);

}

// ==================================
// DELETE SAVED TRAVEL PLAN
// ==================================

if (deleteTravelPlanButton) {

    deleteTravelPlanButton.addEventListener("click", () => {

        try {
            localStorage.removeItem(TRAVEL_PLAN_STORAGE_KEY);
        } catch (error) {
            console.error("Could not delete travel plan:", error);
            return;
        }

        travelPlannerForm.reset();

        // Invalidate previous weather requests
        travelWeatherRequestId++;
        travelForecastRequestId++;

        if (travelCityClockInterval !== null) {
            clearInterval(travelCityClockInterval);
            travelCityClockInterval = null;
        }

        travelPlanResult.replaceChildren();
        travelPlanResult.hidden = true;

        deleteTravelPlanButton.hidden = true;

    });

}