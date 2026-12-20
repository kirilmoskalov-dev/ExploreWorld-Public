const visitedCities = JSON.parse(
    localStorage.getItem("visitedCities") || "[]"
);

function addVisitedCity(cityName) {

    if (!visitedCities.includes(cityName)) {

        visitedCities.push(cityName);

        localStorage.setItem(
            "visitedCities",
            JSON.stringify(visitedCities)
        );
    }
}

function removeVisitedCity(cityName) {

    const index = visitedCities.indexOf(cityName);

    if (index !== -1) {

        visitedCities.splice(index, 1);

        localStorage.setItem(
            "visitedCities",
            JSON.stringify(visitedCities)
        );
    }
}


function getVisitedCount() {
    return visitedCities.length;
}