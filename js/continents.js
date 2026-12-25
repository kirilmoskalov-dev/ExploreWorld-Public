// ==================================
// EXPLOREWORLD — CONTINENTS
// Zubastik Image Engine 1.0
// ==================================

const continents = [
    {
        name: "Europe",
        image: "images/europe.jpg"
    },
    {
        name: "North America",
        image: "images/north-america.jpg"
    },
    {
        name: "South America",
        image: "images/south-america.jpg"
    },
    {
        name: "Asia",
        image: "images/asia.jpg"
    },
    {
        name: "Africa",
        image: "images/africa.jpg"
    },
    {
        name: "Oceania",
        image: "images/oceania.jpg"
    }
];

const continentsGrid =
    document.getElementById("continentsGrid");

const continentElements = [];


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
// ZUBASTIK IMAGE ENGINE
// ==================================

async function loadContinentImage(image, source) {

    if (
        typeof source !== "string" ||
        !/^images\/[a-zA-Z0-9_-]+\.jpg$/i.test(source)
    ) {
        return;
    }

    if (typeof ExploreWorldImages !== "undefined") {

        try {

            const applied =
                await ExploreWorldImages.applyImage(
                    image,
                    source,
                    {
                        sizes: "auto, 100vw",
                        dimensions: true
                    }
                );

            if (applied) return;

        } catch (error) {

            console.warn(
                "[ZUBASTIK IMAGES] Continent image fallback.",
                error
            );
        }
    }

    image.removeAttribute("srcset");
    image.removeAttribute("sizes");

    image.src = `../${source}`;
}


// ==================================
// RENDER CONTINENTS
// ==================================

function renderContinents() {

    if (!continentsGrid) {
        return;
    }

    continentElements.length = 0;

    const fragment =
        document.createDocumentFragment();

    continents.forEach((continent) => {

        const card = document.createElement("a");

        card.className = "continent-card";

        card.href =
            `countries.html?continent=${encodeURIComponent(continent.name)}`;

        const image = document.createElement("img");

        image.alt = getContinentName(continent);

        image.loading = "lazy";

        image.decoding = "async";

        const title = document.createElement("h2");

        title.textContent =
            getContinentName(continent);

        card.appendChild(image);

        card.appendChild(title);

        fragment.appendChild(card);

        continentElements.push({
            continent,
            image,
            title
        });
    });

    continentsGrid.replaceChildren(fragment);

    continentElements.forEach(({ continent, image }) => {

        void loadContinentImage(
            image,
            continent.image
        );
    });
}


// ==================================
// UPDATE LANGUAGE WITHOUT REBUILDING
// ==================================

function updateContinentsLanguage() {

    continentElements.forEach((elements) => {

        const translatedName =
            getContinentName(elements.continent);

        elements.title.textContent =
            translatedName;

        elements.image.alt =
            translatedName;
    });
}


// ==================================
// LANGUAGE CHANGE
// ==================================

document.addEventListener(
    "exploreworld:languagechange",
    updateContinentsLanguage
);


// ==================================
// INITIAL RENDER
// ==================================

renderContinents();