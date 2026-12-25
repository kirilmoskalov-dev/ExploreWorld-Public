// ==================================
// EXPLOREWORLD TRAVEL WORLD
// STORAGE SECURITY INTEGRATION
// ==================================

const visitedCities = ExploreWorldStorage.readStringArray(
    "visitedCities"
);


// ==================================
// ADD VISITED CITY
// ==================================

function addVisitedCity(cityName) {

    if (
        typeof cityName !== "string" ||
        cityName.trim() === ""
    ) {
        return;
    }

    if (!visitedCities.includes(cityName)) {

        const updatedCities = [
            ...visitedCities,
            cityName
        ];

        const saved = ExploreWorldStorage.writeJSON(
            "visitedCities",
            updatedCities
        );

        if (!saved) {

            console.warn(
                "[ExploreWorld Travel World] Unable to save visited city."
            );

            return;
        }

        visitedCities.push(cityName);
    }
}


// ==================================
// REMOVE VISITED CITY
// ==================================

function removeVisitedCity(cityName) {

    const index = visitedCities.indexOf(cityName);

    if (index !== -1) {

        const updatedCities = visitedCities.filter(
            name => name !== cityName
        );

        const saved = ExploreWorldStorage.writeJSON(
            "visitedCities",
            updatedCities
        );

        if (!saved) {

            console.warn(
                "[ExploreWorld Travel World] Unable to remove visited city."
            );

            return;
        }

        visitedCities.splice(index, 1);
    }
}


// ==================================
// VISITED CITIES COUNT
// ==================================

function getVisitedCount() {

    return visitedCities.length;
}