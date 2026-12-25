"use strict";

// ========================================
// EXPLOREWORLD — LIVE CITY API
// API SECURITY INTEGRATION
// ========================================

const LIVE_CITY_API_URL =
    "https://api.open-meteo.com/v1/forecast";


// ========================================
// VALIDATE CITY COORDINATES
// ========================================

function validateWeatherCoordinates(city) {

    if (
        !city ||
        !Number.isFinite(city.lat) ||
        !Number.isFinite(city.lng) ||
        city.lat < -90 ||
        city.lat > 90 ||
        city.lng < -180 ||
        city.lng > 180
    ) {

        throw new Error(
            "Invalid city coordinates"
        );
    }
}


// ========================================
// VALIDATE TIMEZONE
// ========================================

function validateWeatherTimezone(timezone) {

    if (
        typeof timezone !== "string" ||
        !timezone.trim()
    ) {
        return false;
    }

    try {

        new Intl.DateTimeFormat("en-GB", {
            timeZone: timezone
        });

        return true;

    } catch {

        return false;
    }
}


// ========================================
// VALIDATE WEATHER DATE
// ========================================

function validateWeatherDate(date) {

    if (
        typeof date !== "string" ||
        !/^\d{4}-\d{2}-\d{2}$/.test(date)
    ) {
        return false;
    }

    const parsedDate =
        new Date(`${date}T00:00:00Z`);

    return (
        Number.isFinite(parsedDate.getTime()) &&
        parsedDate.toISOString().slice(0, 10) === date
    );
}


// ========================================
// BUILD WEATHER API URL
// ========================================

function createWeatherApiUrl(city) {

    validateWeatherCoordinates(city);

    const url = new URL(
        LIVE_CITY_API_URL
    );

    url.searchParams.set(
        "latitude",
        String(city.lat)
    );

    url.searchParams.set(
        "longitude",
        String(city.lng)
    );

    url.searchParams.set(
        "timezone",
        "auto"
    );

    return url;
}


// ========================================
// SECURE WEATHER REQUEST
// ========================================

async function requestWeatherData(url) {

    const response = await fetch(url, {

        signal: AbortSignal.timeout(5000),

        credentials: "omit",

        referrerPolicy: "no-referrer",

        redirect: "error"
    });

    if (!response.ok) {

        throw new Error(
            "Weather API request failed"
        );
    }

    return await response.json();
}


// ========================================
// CURRENT CITY WEATHER
// ========================================

async function fetchCityWeather(city) {

    const url =
        createWeatherApiUrl(city);

    url.searchParams.set(
        "current",
        "temperature_2m,weather_code"
    );

    const data =
        await requestWeatherData(url);


    // VALIDATE CURRENT WEATHER

    if (
        !Number.isFinite(
            data?.current?.temperature_2m
        ) ||
        !Number.isInteger(
            data?.current?.weather_code
        ) ||
        data.current.weather_code < 0 ||
        data.current.weather_code > 99 ||
        !validateWeatherTimezone(data.timezone)
    ) {

        throw new Error(
            "Invalid weather data"
        );
    }

    return {

        temperature:
            data.current.temperature_2m,

        weatherCode:
            data.current.weather_code,

        timezone:
            data.timezone
    };
}


// ========================================
// EXPLOREWORLD — WEATHER FORECAST
// ========================================

async function fetchCityForecast(city) {

    const url =
        createWeatherApiUrl(city);

    url.searchParams.set(
        "daily",
        "temperature_2m_max,temperature_2m_min,weather_code"
    );

    url.searchParams.set(
        "forecast_days",
        "16"
    );

    const data =
        await requestWeatherData(url);


    // VALIDATE FORECAST STRUCTURE

    const daily = data?.daily;

    if (
        !daily ||
        !Array.isArray(daily.time) ||
        !Array.isArray(daily.temperature_2m_max) ||
        !Array.isArray(daily.temperature_2m_min) ||
        !Array.isArray(daily.weather_code)
    ) {

        throw new Error(
            "Invalid forecast data"
        );
    }


    // VALIDATE ARRAY LENGTHS

    const forecastLength =
        daily.time.length;

    if (
        forecastLength === 0 ||
        forecastLength > 16 ||
        daily.temperature_2m_max.length !== forecastLength ||
        daily.temperature_2m_min.length !== forecastLength ||
        daily.weather_code.length !== forecastLength
    ) {

        throw new Error(
            "Invalid forecast array lengths"
        );
    }


    // VALIDATE INDIVIDUAL FORECAST DAYS

    const forecast = [];

    for (
        let index = 0;
        index < forecastLength;
        index++
    ) {

        const date =
            daily.time[index];

        const max =
            daily.temperature_2m_max[index];

        const min =
            daily.temperature_2m_min[index];

        const weatherCode =
            daily.weather_code[index];

        if (
            !validateWeatherDate(date) ||
            !Number.isFinite(max) ||
            !Number.isFinite(min) ||
            min > max ||
            !Number.isInteger(weatherCode) ||
            weatherCode < 0 ||
            weatherCode > 99
        ) {

            continue;
        }

        forecast.push({
            date,
            max,
            min,
            weatherCode
        });
    }


    // ENSURE VALID FORECAST EXISTS

    if (forecast.length === 0) {

        throw new Error(
            "No valid forecast data"
        );
    }

    return forecast;
}