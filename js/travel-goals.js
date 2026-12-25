"use strict";

// ==================================
// EXPLOREWORLD TRAVEL GOALS
// STORAGE SECURITY INTEGRATION
// ==================================

const STORAGE_KEY = "exploreWorldTravelGoals";

// ==================================
// STORAGE VALIDATION
// ==================================

function isValidTravelGoal(item) {
    return (
        item !== null &&
        typeof item === "object" &&
        !Array.isArray(item) &&
        typeof item.goal === "string" &&
        item.goal.trim().length > 0 &&
        typeof item.completed === "boolean" &&
        (
            item.type === undefined ||
            item.type === "city" ||
            item.type === "custom"
        )
    );
}

let travelGoals = ExploreWorldStorage
    .readArray(STORAGE_KEY)
    .filter(isValidTravelGoal)
    .map((item) => ({
        goal: item.goal,
        type: item.type || "city",
        completed: item.completed
    }));

// ==================================
// DOM ELEMENTS
// ==================================

const goalInput = document.getElementById("goal-input");
const addGoalButton = document.getElementById("add-goal-btn");
const goalsList = document.getElementById("goals-list");

const emptyGoals = document.getElementById("empty-goals");
const completedGoals = document.getElementById("completed-goals");
const totalGoals = document.getElementById("total-goals");
const progressFill = document.getElementById("goals-progress-fill");
const citySuggestions = document.getElementById("city-suggestions");

const cityModeButton = document.getElementById("city-mode-btn");
const customModeButton = document.getElementById("custom-mode-btn");

let selectedCity = null;
let goalMode = "city";

// ==================================
// SAFE STORAGE
// ==================================

function saveGoals(updatedGoals) {

    const saved = ExploreWorldStorage.writeJSON(
        STORAGE_KEY,
        updatedGoals
    );

    if (!saved) {

        console.warn(
            "[ExploreWorld Travel Goals] Unable to save goals."
        );

        return false;
    }

    travelGoals = updatedGoals;

    return true;
}

// ==================================
// CITY SEARCH
// ==================================

function searchCities() {

    const searchText = goalInput.value.trim().toLowerCase();

    selectedCity = null;

    citySuggestions.replaceChildren();

    if (!searchText) {

        citySuggestions.hidden = true;

        return;
    }

    const matchingCities = cities.filter((city) =>
        city.name.toLowerCase().includes(searchText)
    ).slice(0, 8);

    matchingCities.forEach((city) => {

        const suggestion = document.createElement("button");

        suggestion.type = "button";
        suggestion.className = "city-suggestion";

        suggestion.textContent =
            `${city.name}, ${city.country}`;

        suggestion.addEventListener("click", () => {

            selectedCity = city.name;

            goalInput.value = city.name;

            citySuggestions.hidden = true;

        });

        citySuggestions.appendChild(suggestion);

    });

    citySuggestions.hidden = matchingCities.length === 0;
}

// ==================================
// GOAL MODE TRANSLATIONS
// ==================================

function updateGoalModeText() {

    if (goalMode === "city") {

        goalInput.placeholder = t("goals.searchPlaceholder");

        addGoalButton.textContent = t("goals.addCity");

    } else {

        goalInput.placeholder = t("goals.customPlaceholder");

        addGoalButton.textContent = t("goals.addGoal");

    }
}

// ==================================
// SWITCH GOAL MODE
// ==================================

function switchGoalMode(mode) {

    if (mode !== "city" && mode !== "custom") {
        return;
    }

    goalMode = mode;

    selectedCity = null;

    goalInput.value = "";

    citySuggestions.replaceChildren();

    citySuggestions.hidden = true;

    updateGoalModeText();

    cityModeButton.classList.toggle(
        "active",
        goalMode === "city"
    );

    customModeButton.classList.toggle(
        "active",
        goalMode === "custom"
    );
}

// ==================================
// RENDER TRAVEL GOALS
// ==================================

function renderGoals() {

    goalsList.replaceChildren();

    travelGoals.forEach((item, index) => {

        const goalCard = document.createElement("div");

        goalCard.className = "goal-card";

        // CHECKBOX

        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";

        checkbox.checked = item.completed;

        checkbox.setAttribute(
            "aria-label",
            item.goal
        );

        checkbox.addEventListener("change", () => {

            const updatedGoals = travelGoals.map(
                (goal, goalIndex) => {

                    if (goalIndex !== index) {
                        return goal;
                    }

                    return {
                        ...goal,
                        completed: checkbox.checked
                    };
                }
            );

            if (!saveGoals(updatedGoals)) {

                checkbox.checked = item.completed;

                return;
            }

            renderGoals();

            if (
                typeof getUnlockedAchievements === "function"
            ) {

                getUnlockedAchievements();

            }
        });

        // GOAL TEXT

        const goalText = document.createElement("span");

        goalText.textContent = item.goal;

        if (item.completed) {

            goalText.classList.add("goal-completed");

        }

        // DELETE BUTTON

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "🗑️";

        deleteButton.type = "button";

        deleteButton.setAttribute(
            "aria-label",
            t("goals.deleteGoal")
        );

        deleteButton.addEventListener("click", () => {

            const updatedGoals = travelGoals.filter(
                (_, goalIndex) => goalIndex !== index
            );

            if (!saveGoals(updatedGoals)) {
                return;
            }

            renderGoals();

        });

        goalCard.append(
            checkbox,
            goalText,
            deleteButton
        );

        goalsList.appendChild(goalCard);

    });

    // STATISTICS

    const completed = travelGoals.filter(
        (item) => item.completed
    ).length;

    const total = travelGoals.length;

    completedGoals.textContent = String(completed);

    totalGoals.textContent = String(total);

    // PROGRESS BAR

    const percentage = total === 0
        ? 0
        : (completed / total) * 100;

    progressFill.style.width = `${percentage}%`;

    emptyGoals.hidden = total > 0;
}

// ==================================
// ADD TRAVEL GOAL
// ==================================

function addGoal() {

    let goal = "";

    const type = goalMode;

    if (goalMode === "city") {

        if (!selectedCity) {

            alert(t("goals.selectCityAlert"));

            return;
        }

        goal = selectedCity;

    } else {

        goal = goalInput.value.trim();

        if (!goal) {

            alert(t("goals.enterGoalAlert"));

            return;
        }
    }

    // DUPLICATE PROTECTION

    const alreadyAdded = travelGoals.some((item) =>

        item.goal.toLowerCase() === goal.toLowerCase() &&
        item.type === type

    );

    if (alreadyAdded) {

        alert(t("goals.duplicateAlert"));

        return;
    }

    // PREPARE UPDATED GOALS

    const updatedGoals = [
        ...travelGoals,
        {
            goal: goal,
            type: type,
            completed: false
        }
    ];

    // SAVE BEFORE UPDATING UI

    if (!saveGoals(updatedGoals)) {
        return;
    }

    renderGoals();

    selectedCity = null;

    goalInput.value = "";

    citySuggestions.hidden = true;

    citySuggestions.replaceChildren();

    goalInput.focus();
}

// ==================================
// EVENT LISTENERS
// ==================================

addGoalButton.addEventListener("click", addGoal);

cityModeButton.addEventListener("click", () => {

    switchGoalMode("city");

});

customModeButton.addEventListener("click", () => {

    switchGoalMode("custom");

});

goalInput.addEventListener("input", () => {

    if (goalMode === "city") {

        searchCities();

    }
});

// ==================================
// LANGUAGE CHANGE
// ==================================

function renderTravelGoalsLanguage() {

    updateGoalModeText();

    renderGoals();
}

document.addEventListener(
    "exploreworld:languagechange",
    () => {

        renderTravelGoalsLanguage();

    }
);

// ==================================
// INITIALIZATION
// ==================================

renderGoals();

switchGoalMode("city");

// EXPLOREWORLD BETA 1.1
// NEVER GIVE UP!