const statesGrid = document.getElementById("statesGrid");

const allStates = [
    "Alabama",
    "Alaska",
    "Arizona",
    "Arkansas",
    "California",
    "Colorado",
    "Connecticut",
    "Delaware",
    "Florida",
    "Georgia",
    "Hawaii",
    "Idaho",
    "Illinois",
    "Indiana",
    "Iowa",
    "Kansas",
    "Kentucky",
    "Louisiana",
    "Maine",
    "Maryland",
    "Massachusetts",
    "Michigan",
    "Minnesota",
    "Mississippi",
    "Missouri",
    "Montana",
    "Nebraska",
    "Nevada",
    "New Hampshire",
    "New Jersey",
    "New Mexico",
    "New York",
    "North Carolina",
    "North Dakota",
    "Ohio",
    "Oklahoma",
    "Oregon",
    "Pennsylvania",
    "Rhode Island",
    "South Carolina",
    "South Dakota",
    "Tennessee",
    "Texas",
    "Utah",
    "Vermont",
    "Virginia",
    "Washington",
    "West Virginia",
    "Wisconsin",
    "Wyoming"
];

// ==================================
// STATE TRANSLATIONS
// ==================================

const stateTranslations = {
    California: {
        en: "California",
        nl: "Californië",
        uk: "Каліфорнія",
        ru: "Калифорния"
    },

    Florida: {
        en: "Florida",
        nl: "Florida",
        uk: "Флорида",
        ru: "Флорида"
    },

    Texas: {
        en: "Texas",
        nl: "Texas",
        uk: "Техас",
        ru: "Техас"
    }
};


// ==================================
// AVAILABLE STATES
// ==================================

const usaCities = cities.filter((city) => {
    return city.country === "USA" ||
           city.country === "United States";
});

const availableStates = [...new Set(
    usaCities
        .map((city) => city.state)
        .filter((state) => {
            return state && state !== "District of Columbia";
        })
)];


// ==================================
// TRANSLATION HELPER
// ==================================

function getTranslatedStateName(state) {
    const language =
        localStorage.getItem("exploreWorldLanguage") || "en";

    return stateTranslations[state]?.[language] ?? state;
}


// ==================================
// RENDER STATES
// ==================================

function renderStates() {

    if (!statesGrid) {
        return;
    }

    statesGrid.replaceChildren();

    allStates.forEach((state) => {

        const card = document.createElement("a");
        card.className = "continent-card";

        const title = document.createElement("h2");

        title.textContent = getTranslatedStateName(state);

        const hasCities = availableStates.includes(state);

        if (hasCities) {
            card.href =
                `state.html?state=${encodeURIComponent(state)}`;
        }

        const status = document.createElement("p");

        status.textContent = hasCities
            ? t("states.exploreCities")
            : t("states.comingSoon");

        card.appendChild(title);
        card.appendChild(status);

        statesGrid.appendChild(card);
    });
}


// ==================================
// LANGUAGE CHANGE
// ==================================

document.addEventListener(
    "exploreworld:languagechange",
    renderStates
);


// ==================================
// INITIAL RENDER
// ==================================

renderStates();

