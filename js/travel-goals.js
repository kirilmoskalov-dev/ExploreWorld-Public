const STORAGE_KEY = "exploreWorldTravelGoals";

let travelGoals = JSON.parse(
    localStorage.getItem(STORAGE_KEY) || "[]"
);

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

function saveGoals() {
    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(travelGoals)
    );
}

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

function updateGoalModeText() {
    if (goalMode === "city") {
        goalInput.placeholder = t("goals.searchPlaceholder");
        addGoalButton.textContent = t("goals.addCity");
    } else {
        goalInput.placeholder = t("goals.customPlaceholder");
        addGoalButton.textContent = t("goals.addGoal");
    }
}

function switchGoalMode(mode) {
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

function renderGoals() {
    goalsList.innerHTML = "";

    travelGoals.forEach((item, index) => {
        const goalCard = document.createElement("div");
        goalCard.className = "goal-card";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = item.completed;

        checkbox.addEventListener("change", () => {
            travelGoals[index].completed = checkbox.checked;

            saveGoals();
            renderGoals();

            if (typeof getUnlockedAchievements === "function") {
                getUnlockedAchievements();
            }
        });

        const goalText = document.createElement("span");
        goalText.textContent = item.goal;

        if (item.completed) {
            goalText.classList.add("goal-completed");
        }

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "🗑️";
        deleteButton.type = "button";

        deleteButton.setAttribute(
            "aria-label",
            t("goals.deleteGoal")
        );

        deleteButton.addEventListener("click", () => {
            travelGoals.splice(index, 1);

            saveGoals();
            renderGoals();
        });

        goalCard.append(checkbox, goalText, deleteButton);
        goalsList.appendChild(goalCard);
    });

    const completed = travelGoals.filter(
        item => item.completed
    ).length;

    const total = travelGoals.length;

    completedGoals.textContent = completed;
    totalGoals.textContent = total;

    const percentage = total === 0
        ? 0
        : (completed / total) * 100;

    progressFill.style.width = `${percentage}%`;

    emptyGoals.hidden = total > 0;
}

function addGoal() {
    let goal = "";
    let type = goalMode;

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

    const alreadyAdded = travelGoals.some((item) =>
        item.goal.toLowerCase() === goal.toLowerCase() &&
        (item.type || "city") === type
    );

    if (alreadyAdded) {
        alert(t("goals.duplicateAlert"));
        return;
    }

    travelGoals.push({
        goal: goal,
        type: type,
        completed: false
    });

    saveGoals();
    renderGoals();

    selectedCity = null;
    goalInput.value = "";

    citySuggestions.hidden = true;
    citySuggestions.replaceChildren();

    goalInput.focus();
}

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

function renderTravelGoalsLanguage() {
    updateGoalModeText();
    renderGoals();
}

document.addEventListener("exploreworld:languagechange", () => {
    renderTravelGoalsLanguage();
});

renderGoals();
switchGoalMode("city");