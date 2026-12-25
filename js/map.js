const map = L.map("map", {
    zoomControl: false,
    minZoom: 2,
    maxZoom: 18
}).setView([20, 0], 2);

L.control.zoom({
    position: "bottomright"
}).addTo(map);


// ==================================
// WORLD MAP
// ==================================

L.tileLayer(
    "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
    {
        maxZoom: 19,
        attribution: '&copy; OpenStreetMap contributors'
    }
).addTo(map);


// ==================================
// MARKER ICONS
// ==================================

const cityIcon = L.divIcon({
    className: "explore-marker-wrapper",
    html: '<div class="explore-marker"><span></span></div>',
    iconSize: [38, 46],
    iconAnchor: [19, 46],
    popupAnchor: [0, -40]
});

const visitedCityIcon = L.divIcon({
    className: "explore-marker-wrapper",
    html: '<div class="explore-marker visited-marker"><span></span></div>',
    iconSize: [38, 46],
    iconAnchor: [19, 46],
    popupAnchor: [0, -40]
});

const dreamCityIcon = L.divIcon({
    className: "explore-marker-wrapper",
    html: '<div class="explore-marker dream-marker"><span>★</span></div>',
    iconSize: [38, 46],
    iconAnchor: [19, 46],
    popupAnchor: [0, -40]
});


// ==================================
// DREAM DESTINATIONS STORAGE
// ==================================

const dreamCities = ExploreWorldStorage.readStringArray(
    "exploreWorldDreamCities"
);


// ==================================
// CHOOSE MARKER ICON
// ==================================

function getCityMarkerIcon(cityName) {

    if (visitedCities.includes(cityName)) {
        return visitedCityIcon;
    }

    if (dreamCities.includes(cityName)) {
        return dreamCityIcon;
    }

    return cityIcon;
}


// ==================================
// MARKER CLUSTER
// ==================================

const markerCluster = L.markerClusterGroup({
    showCoverageOnHover: false,
    maxClusterRadius: 45,
    spiderfyOnMaxZoom: true,
    removeOutsideVisibleBounds: false
});

const cityMarkers = [];

let currentMapFilter = "all";


// ==================================
// CREATE CITY MARKERS
// ==================================

cities.forEach((city) => {

    if (
        Number.isFinite(city.lat) &&
        Number.isFinite(city.lng) &&
        city.lat >= -90 &&
        city.lat <= 90 &&
        city.lng >= -180 &&
        city.lng <= 180
    ) {

        const marker = L.marker(
            [city.lat, city.lng],
            {
                icon: getCityMarkerIcon(city.name)
            }
        );


        // POPUP

        const popup = document.createElement("div");
        popup.className = "explore-popup";

        const image = document.createElement("img");

        image.className = "explore-popup-image";
        image.alt = city.name;
        image.loading = "lazy";
        image.decoding = "async";

        let popupImageInitialized = false;

        marker.on("popupopen", async () => {

            if (popupImageInitialized) return;

            popupImageInitialized = true;

            const source = city.image;

            if (
                typeof source !== "string" ||
                !/^images\/(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9_.-]+\.(jpg|jpeg|png|webp|avif|gif|bmp|tiff|tif)$/i.test(source) ||
                source.includes("..")
            ) {
                image.hidden = true;
                return;
            }

            if (typeof ExploreWorldImages !== "undefined") {

                try {

                    const applied =
                        await ExploreWorldImages.applyImage(
                            image,
                            source,
                            {
                                sizes: "280px",
                                dimensions: false
                            }
                        );

                    if (applied) return;

                } catch (error) {

                    console.warn(
                        "[ZUBASTIK IMAGES] Map image fallback.",
                        error
                    );
                }
            }

            image.removeAttribute("srcset");
            image.removeAttribute("sizes");

            image.src = `../${source}`;
        });
        const content = document.createElement("div");
        content.className = "explore-popup-content";

        const country = document.createElement("p");
        country.className = "explore-popup-country";
        country.textContent = city.country;

        const title = document.createElement("h3");
        title.className = "explore-popup-title";
        title.textContent = city.name;


        // EXPLORE CITY LINK

        const exploreLink = document.createElement("a");
        exploreLink.className = "explore-popup-button";

        exploreLink.href =
            `city.html?city=${encodeURIComponent(city.name)}`;


        // VISITED BUTTON

        const visitedButton = document.createElement("button");

        visitedButton.type = "button";

        visitedButton.className =
            "explore-popup-button visited-popup-btn";

        function updateVisitedPopupButton() {

            visitedButton.textContent =
                visitedCities.includes(city.name)
                    ? t("map.popupVisited")
                    : t("map.popupMarkVisited");
        }

        visitedButton.addEventListener("click", () => {

            const wasVisited =
                visitedCities.includes(city.name);

            if (wasVisited) {

                removeVisitedCity(city.name);

            } else {

                addVisitedCity(city.name);
            }

            const isVisited =
                visitedCities.includes(city.name);

            if (wasVisited === isVisited) {
                return;
            }

            updateVisitedPopupButton();

            marker.setIcon(
                getCityMarkerIcon(city.name)
            );

            if (
                currentMapFilter === "visited" ||
                currentMapFilter === "not-visited"
            ) {
                applyMapFilter(currentMapFilter);
            }
        });


        // DREAM BUTTON

        const dreamButton = document.createElement("button");

        dreamButton.type = "button";

        dreamButton.className =
            "explore-popup-button dream-popup-btn";

        function updateDreamPopupButton() {

            const isDream = dreamCities.includes(city.name);

            dreamButton.textContent = isDream
                ? t("map.popupDreamAdded")
                : t("map.popupDreamToVisit");
        }

        dreamButton.addEventListener("click", () => {

            const updatedDreamCities =
                dreamCities.includes(city.name)

                    ? dreamCities.filter(
                        name => name !== city.name
                    )

                    : [...dreamCities, city.name];

            const saved = ExploreWorldStorage.writeJSON(
                "exploreWorldDreamCities",
                updatedDreamCities
            );

            if (!saved) {

                console.warn(
                    "[ExploreWorld Map] Unable to save dream destinations."
                );

                return;
            }

            dreamCities.splice(
                0,
                dreamCities.length,
                ...updatedDreamCities
            );

            updateDreamPopupButton();

            marker.setIcon(
                getCityMarkerIcon(city.name)
            );

            if (currentMapFilter === "dream") {

                applyMapFilter(currentMapFilter);
            }
        });


        // UPDATE POPUP LANGUAGE

        function updatePopupLanguage() {

            const language =
                ExploreWorldStorage.readLanguage();

            // CITY NAME

            const translatedCityName =
                typeof cityTranslations !== "undefined"
                    ? cityTranslations[city.name]?.[language]?.name
                    ?? city.name
                    : city.name;

            title.textContent = translatedCityName;

            image.alt = translatedCityName;


            // COUNTRY NAME

            const countryName =
                city.country === "USA"
                    ? "United States"
                    : city.country;

            const countryKey =
                `countryName.${countryName}`;

            const translatedCountry = t(countryKey);

            country.textContent =
                translatedCountry === countryKey
                    ? countryName
                    : translatedCountry;


            // POPUP BUTTONS

            exploreLink.textContent =
                t("map.popupExploreCity");

            updateVisitedPopupButton();
            updateDreamPopupButton();
        }

        updatePopupLanguage();

        document.addEventListener(
            "exploreworld:languagechange",
            updatePopupLanguage
        );


        // BUILD POPUP

        content.appendChild(country);
        content.appendChild(title);
        content.appendChild(exploreLink);
        content.appendChild(visitedButton);
        content.appendChild(dreamButton);

        popup.appendChild(image);
        popup.appendChild(content);

        marker.bindPopup(popup, {
            maxWidth: 280,
            minWidth: 240,
            className: "explore-leaflet-popup",
            autoPan: true,
            closeOnClick: false
        });

        // Keep popup open on repeated marker clicks
        marker.off("click", marker._openPopup);

        marker.on("click", () => {
            if (!marker.isPopupOpen()) {
                marker.openPopup();
            }
        });


        // SAVE MARKER

        cityMarkers.push({
            cityName: city.name,
            marker: marker
        });

        markerCluster.addLayer(marker);
    }
});

map.addLayer(markerCluster);


// ==================================
// MAP FILTERS
// ==================================

const mapFilterButtons =
    document.querySelectorAll(".map-filter-btn");

const allowedMapFilters = [
    "all",
    "visited",
    "not-visited",
    "dream"
];


// ==================================
// APPLY MAP FILTER
// ==================================

function applyMapFilter(selectedFilter) {

    if (!allowedMapFilters.includes(selectedFilter)) {

        selectedFilter = "all";
    }

    currentMapFilter = selectedFilter;

    mapFilterButtons.forEach((button) => {

        button.classList.toggle(
            "active",
            button.dataset.filter === selectedFilter
        );
    });

    markerCluster.clearLayers();

    cityMarkers.forEach((item) => {

        const isVisited =
            visitedCities.includes(item.cityName);

        const isDream =
            dreamCities.includes(item.cityName);

        if (
            selectedFilter === "all" ||
            (selectedFilter === "visited" && isVisited) ||
            (selectedFilter === "not-visited" && !isVisited) ||
            (selectedFilter === "dream" && isDream)
        ) {

            markerCluster.addLayer(item.marker);
        }
    });
}


// ==================================
// FILTER BUTTON EVENTS
// ==================================

mapFilterButtons.forEach((button) => {

    button.addEventListener("click", () => {

        applyMapFilter(button.dataset.filter);
    });
});


// ==================================
// INITIAL MAP FILTER
// ==================================

const mapUrlParams =
    new URLSearchParams(window.location.search);

const initialMapFilter =
    mapUrlParams.get("filter") || "all";

applyMapFilter(initialMapFilter);