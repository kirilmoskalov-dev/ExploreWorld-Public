"use strict";

// ==================================
// EXPLOREWORLD — LIVE CITY API
// ==================================

async function fetchCityWeather(city) {

    if (
        !city ||
        !Number.isFinite(city.lat) ||
        !Number.isFinite(city.lng)
    ) {
        throw new Error("Invalid city coordinates");
    }

    const url = new URL(
        "https://api.open-meteo.com/v1/forecast"
    );

    url.searchParams.set("latitude", city.lat);
    url.searchParams.set("longitude", city.lng);
    url.searchParams.set(
        "current",
        "temperature_2m,weather_code"
    );
    url.searchParams.set("timezone", "auto");

    const response = await fetch(url, {
        signal: AbortSignal.timeout(5000)
    });

    if (!response.ok) {
        throw new Error("Weather request failed");
    }

    const data = await response.json();

    if (
        !data.current ||
        typeof data.current.temperature_2m !== "number" ||
        typeof data.current.weather_code !== "number" ||
        typeof data.timezone !== "string"
    ) {
        throw new Error("Invalid weather data");
    }

    return {
        temperature: data.current.temperature_2m,
        weatherCode: data.current.weather_code,
        timezone: data.timezone
    };
}

// ==================================
// EXPLOREWORLD — WEATHER FORECAST
// ==================================

async function fetchCityForecast(city) {

    if (
        !city ||
        !Number.isFinite(city.lat) ||
        !Number.isFinite(city.lng)
    ) {
        throw new Error("Invalid city coordinates");
    }

    const url = new URL(
        "https://api.open-meteo.com/v1/forecast"
    );

    url.searchParams.set("latitude", city.lat);
    url.searchParams.set("longitude", city.lng);

    url.searchParams.set(
        "daily",
        "temperature_2m_max,temperature_2m_min,weather_code"
    );

    url.searchParams.set("timezone", "auto");
    url.searchParams.set("forecast_days", "16");

    const response = await fetch(url, {
        signal: AbortSignal.timeout(5000)
    });

    if (!response.ok) {
        throw new Error("Forecast request failed");
    }

    const data = await response.json();

    if (
        !data.daily ||
        !Array.isArray(data.daily.time) ||
        !Array.isArray(data.daily.temperature_2m_max) ||
        !Array.isArray(data.daily.temperature_2m_min) ||
        !Array.isArray(data.daily.weather_code)
    ) {
        throw new Error("Invalid forecast data");
    }

    return data.daily.time.map((date, index) => ({
        date: date,
        max: data.daily.temperature_2m_max[index],
        min: data.daily.temperature_2m_min[index],
        weatherCode: data.daily.weather_code[index]
    }));
}