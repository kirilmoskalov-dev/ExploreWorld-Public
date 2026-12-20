const map = L.map("map", {
    zoomControl: false,
    minZoom: 2,
    maxZoom: 18
}).setView([20, 0], 2);

L.control.zoom({
    position: "bottomright"
}).addTo(map);

// WORLD MAP
L.tileLayer(
    "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
    {
        maxZoom: 19,
        attribution: '&copy; OpenStreetMap contributors'
    }
).addTo(map);


// MARKER ICONS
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




// DREAM DESTINATIONS
const dreamCities = JSON.parse(
    localStorage.getItem("exploreWorldDreamCities") || "[]"
);





// CHOOSE MARKER ICON
function getCityMarkerIcon(cityName) {

    

    if (visitedCities.includes(cityName)) {
        return visitedCityIcon;
    }

    if (dreamCities.includes(cityName)) {
        return dreamCityIcon;
    }

    return cityIcon;
}


// MARKER CLUSTER
const markerCluster = L.markerClusterGroup({
    showCoverageOnHover: false,
    maxClusterRadius: 45,
    spiderfyOnMaxZoom: true
});

const cityMarkers = [];


// CREATE CITY MARKERS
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
        image.src = "../" + city.image;
        image.alt = city.name;
        image.loading = "lazy";

        image.onerror = () => {
            image.style.display = "none";
        };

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
        visitedButton.className =
            "explore-popup-button visited-popup-btn";

        function updateVisitedPopupButton() {
            visitedButton.textContent =
                visitedCities.includes(city.name)
                    ? t("map.popupVisited")
                    : t("map.popupMarkVisited");
        }

        visitedButton.addEventListener("click", () => {

            if (visitedCities.includes(city.name)) {
                removeVisitedCity(city.name);
            } else {
                addVisitedCity(city.name);
            }

            updateVisitedPopupButton();

            marker.setIcon(
                getCityMarkerIcon(city.name)
            );
        });

        // DREAM BUTTON
        const dreamButton = document.createElement("button");
        dreamButton.className =
            "explore-popup-button dream-popup-btn";

        function updateDreamPopupButton() {

            const isDream = dreamCities.includes(city.name);

            dreamButton.textContent = isDream
                ? t("map.popupDreamAdded")
                : t("map.popupDreamToVisit");
        }

        dreamButton.addEventListener("click", () => {

            if (dreamCities.includes(city.name)) {

                const index = dreamCities.indexOf(city.name);
                dreamCities.splice(index, 1);

            } else {
                dreamCities.push(city.name);
            }

            localStorage.setItem(
                "exploreWorldDreamCities",
                JSON.stringify(dreamCities)
            );

            updateDreamPopupButton();

            marker.setIcon(
                getCityMarkerIcon(city.name)
            );
        });

        // UPDATE POPUP LANGUAGE
        function updatePopupLanguage() {
            exploreLink.textContent = t("map.popupExploreCity");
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
            className: "explore-leaflet-popup"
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


// MAP FILTERS
const mapFilterButtons =
    document.querySelectorAll(".map-filter-btn");

mapFilterButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const selectedFilter = button.dataset.filter;

        mapFilterButtons.forEach((btn) => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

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
    });
});