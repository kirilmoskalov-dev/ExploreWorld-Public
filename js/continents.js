const continents = [
    {
        name: "Europe",
        image: "../images/europe.jpg"
    },
    {
        name: "North America",
        image: "../images/north-america.jpg"
    },
    {
        name: "South America",
        image: "../images/south-america.jpg"
    },
    {
        name: "Asia",
        image: "../images/asia.jpg"
    },
    {
        name: "Africa",
        image: "../images/africa.jpg"
    },
    {
        name: "Oceania",
        image: "../images/oceania.jpg"
    }
];

const continentsGrid = document.getElementById("continentsGrid");


// ==================================
// TRANSLATE CONTINENT NAME
// ==================================

function getContinentName(continent) {

    const key = `continentName.${continent.name}`;

    const translated = t(key);

    return translated === key
        ? continent.name
        : translated;
}


// ==================================
// RENDER CONTINENTS
// ==================================

function renderContinents() {

    if (!continentsGrid) {
        return;
    }

    continentsGrid.replaceChildren();

    continents.forEach((continent) => {

        const card = document.createElement("a");
        card.className = "continent-card";

        // Keep original English name in URL
        card.href =
            `countries.html?continent=${encodeURIComponent(continent.name)}`;

        const image = document.createElement("img");
        image.src = continent.image;
        image.alt = getContinentName(continent);
        image.loading = "lazy";

        const title = document.createElement("h2");
        title.textContent = getContinentName(continent);

        card.appendChild(image);
        card.appendChild(title);

        continentsGrid.appendChild(card);
    });
}


// ==================================
// LANGUAGE CHANGE
// ==================================

document.addEventListener(
    "exploreworld:languagechange",
    renderContinents
);


// ==================================
// INITIAL RENDER
// ==================================

renderContinents();