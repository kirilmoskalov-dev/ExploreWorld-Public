"use strict";

// ==================================
// EXPLOREWORLD ACHIEVEMENTS
// STORAGE SECURITY INTEGRATION
// ==================================

const achievements = [
    {
        id: "first-step",
        name: "First Step",
        description: "Visit your first city",
        requiredCities: 1
    },
    {
        id: "explorer",
        name: "Explorer",
        description: "Visit 5 cities",
        requiredCities: 5
    },
    {
        id: "world-traveler",
        name: "World Traveler",
        description: "Visit 10 cities",
        requiredCities: 10
    },
    {
        id: "adventurer",
        name: "Adventurer",
        description: "Visit 25 cities",
        requiredCities: 25
    },
    {
        id: "travel-expert",
        name: "Travel Expert",
        description: "Visit 50 cities",
        requiredCities: 50
    },
    {
        id: "global-explorer",
        name: "Global Explorer",
        description: "Visit 75 cities",
        requiredCities: 75
    },
    {
        id: "century-traveler",
        name: "Century Traveler",
        description: "Visit 100 cities",
        requiredCities: 100
    },
    {
        id: "world-master",
        name: "World Master",
        description: "Visit 150 cities",
        requiredCities: 150
    },
    {
        id: "legendary-explorer",
        name: "Legendary Explorer",
        description: "Visit 200 cities",
        requiredCities: 200
    },
    {
        id: "exploreworld-legend",
        name: "ExploreWorld Legend",
        description: "Visit 250 cities",
        requiredCities: 250
    },
    {
        id: "goal-achiever",
        name: "Goal Achiever",
        description: "Complete your first travel goal",
        requiredGoals: 1
    },
    {
        id: "goal-explorer",
        name: "Goal Explorer",
        description: "Complete 5 travel goals",
        requiredGoals: 5
    },
    {
        id: "goal-hunter",
        name: "Goal Hunter",
        description: "Complete 10 travel goals",
        requiredGoals: 10
    },
    {
        id: "goal-adventurer",
        name: "Goal Adventurer",
        description: "Complete 25 travel goals",
        requiredGoals: 25
    },
    {
        id: "goal-expert",
        name: "Goal Expert",
        description: "Complete 50 travel goals",
        requiredGoals: 50
    },
    {
        id: "goal-master",
        name: "Goal Master",
        description: "Complete 75 travel goals",
        requiredGoals: 75
    },
    {
        id: "century-achiever",
        name: "Century Achiever",
        description: "Complete 100 travel goals",
        requiredGoals: 100
    },
    {
        id: "legendary-planner",
        name: "Legendary Planner",
        description: "Complete 150 travel goals",
        requiredGoals: 150
    },
    {
        id: "dream-conqueror",
        name: "Dream Conqueror",
        description: "Complete 200 travel goals",
        requiredGoals: 200
    },
    {
        id: "ultimate-dreamer",
        name: "Ultimate Dreamer",
        description: "Complete 250 travel goals",
        requiredGoals: 250
    }
];

// ==================================
// STORAGE CONFIGURATION
// ==================================

const achievementsStorageKey =
    "exploreWorldAchievements";

const validAchievementIds = new Set(
    achievements.map((achievement) => achievement.id)
);

// ==================================
// TRANSLATION HELPERS
// ==================================

function getAchievementTranslation(key, fallback) {

    const translated = t(key);

    if (
        typeof translated !== "string" ||
        translated.trim() === "" ||
        translated === key
    ) {
        return fallback;
    }

    return translated;
}

function getAchievementName(achievement) {

    return getAchievementTranslation(
        `achievement.${achievement.id}.name`,
        achievement.name
    );
}

function getAchievementDescription(achievement) {

    return getAchievementTranslation(
        `achievement.${achievement.id}.description`,
        achievement.description
    );
}

// ==================================
// VISITED CITIES COUNT
// ==================================

function getAchievementVisitedCount() {

    const savedCities = ExploreWorldStorage
        .readStringArray("visitedCities");

    const uniqueCities = new Set(savedCities);

    if (typeof cities !== "undefined" && Array.isArray(cities)) {

        const validCityNames = new Set(
            cities.map((city) => city.name)
        );

        return [...uniqueCities].filter(
            (name) => validCityNames.has(name)
        ).length;
    }

    return [...uniqueCities].filter(
        (name) => name.trim().length > 0
    ).length;
}

// ==================================
// COMPLETED GOALS COUNT
// ==================================

function getCompletedGoalsCount() {

    const goals = ExploreWorldStorage.readArray(
        "exploreWorldTravelGoals"
    );

    return goals.filter((goal) => {

        return (
            goal !== null &&
            typeof goal === "object" &&
            !Array.isArray(goal) &&
            typeof goal.goal === "string" &&
            goal.goal.trim().length > 0 &&
            goal.completed === true &&
            (
                goal.type === undefined ||
                goal.type === "city" ||
                goal.type === "custom"
            )
        );

    }).length;
}

// ==================================
// ACHIEVEMENT NOTIFICATION
// ==================================

function showAchievementNotification(achievement) {

    const notification = document.createElement("div");

    notification.classList.add(
        "achievement-notification"
    );

    notification.setAttribute("role", "status");

    const title = document.createElement("strong");

    const name = document.createElement("p");

    function updateNotificationLanguage() {

        title.textContent =
            t("achievement.unlockedTitle");

        name.textContent =
            getAchievementName(achievement);
    }

    updateNotificationLanguage();

    notification.append(title, name);

    document.body.appendChild(notification);

    document.addEventListener(
        "exploreworld:languagechange",
        updateNotificationLanguage
    );

    setTimeout(() => {

        document.removeEventListener(
            "exploreworld:languagechange",
            updateNotificationLanguage
        );

        notification.remove();

    }, 4500);
}

// ==================================
// READ SAVED ACHIEVEMENTS
// ==================================

function readUnlockedAchievementIds() {

    const savedIds = ExploreWorldStorage
        .readStringArray(achievementsStorageKey);

    return new Set(
        savedIds.filter(
            (id) => validAchievementIds.has(id)
        )
    );
}

// ==================================
// UNLOCK ACHIEVEMENTS
// ==================================

function getUnlockedAchievements() {

    const unlockedIds =
        readUnlockedAchievementIds();

    const visitedCount =
        getAchievementVisitedCount();

    const completedGoals =
        getCompletedGoalsCount();

    const newlyUnlocked = achievements.filter(
        (achievement) => {

            if (unlockedIds.has(achievement.id)) {
                return false;
            }

            const requirementMet =
                achievement.requiredGoals !== undefined
                    ? completedGoals >= achievement.requiredGoals
                    : visitedCount >= achievement.requiredCities;

            return requirementMet;
        }
    );

    // SAVE ONLY WHEN NEW ACHIEVEMENTS EXIST

    if (newlyUnlocked.length > 0) {

        const updatedIds = [
            ...unlockedIds,
            ...newlyUnlocked.map(
                (achievement) => achievement.id
            )
        ];

        const saved = ExploreWorldStorage.writeJSON(
            achievementsStorageKey,
            updatedIds
        );

        if (saved) {

            newlyUnlocked.forEach((achievement) => {

                unlockedIds.add(achievement.id);

                showAchievementNotification(achievement);

            });

        } else {

            console.warn(
                "[ExploreWorld Achievements] Unable to save achievements."
            );
        }
    }

    return achievements.filter(
        (achievement) => unlockedIds.has(achievement.id)
    );
}

// ==================================
// DISPLAY ACHIEVEMENTS
// ==================================

function displayAchievements() {

    const cityGrid =
        document.querySelector("#cityAchievementsGrid");

    const goalGrid =
        document.querySelector("#goalAchievementsGrid");

    if (!cityGrid || !goalGrid) {
        return;
    }

    cityGrid.replaceChildren();

    goalGrid.replaceChildren();

    const unlocked = getUnlockedAchievements();

    const unlockedIds = new Set(
        unlocked.map((achievement) => achievement.id)
    );

    const visitedCount =
        getAchievementVisitedCount();

    const completedGoals =
        getCompletedGoalsCount();

    // ==================================
    // ACHIEVEMENT STATISTICS
    // ==================================

    const counter =
        document.querySelector("#achievementsCounter");

    const progressFill =
        document.querySelector("#achievementsProgressFill");

    const unlockedCount = unlocked.length;

    const totalCount = achievements.length;

    if (counter) {

        counter.textContent =
            `${unlockedCount} / ${totalCount}`;
    }

    if (progressFill) {

        const percentage = totalCount === 0
            ? 0
            : (unlockedCount / totalCount) * 100;

        progressFill.style.width =
            `${percentage}%`;
    }

    // ==================================
    // CREATE ACHIEVEMENT CARDS
    // ==================================

    const cityFragment =
        document.createDocumentFragment();

    const goalFragment =
        document.createDocumentFragment();

    achievements.forEach((achievement) => {

        const isUnlocked =
            unlockedIds.has(achievement.id);

        const card = document.createElement("article");

        card.classList.add("achievement-card");

        card.classList.add(
            isUnlocked ? "unlocked" : "locked"
        );

        // TITLE

        const title = document.createElement("h3");

        title.textContent =
            getAchievementName(achievement);

        // DESCRIPTION

        const description = document.createElement("p");

        description.textContent =
            getAchievementDescription(achievement);

        // STATUS

        const status = document.createElement("span");

        status.textContent = isUnlocked
            ? t("achievement.statusUnlocked")
            : t("achievement.statusLocked");

        // PROGRESS

        const progress = document.createElement("p");

        const isGoalAchievement =
            achievement.requiredGoals !== undefined;

        const required = isGoalAchievement
            ? achievement.requiredGoals
            : achievement.requiredCities;

        const current = isGoalAchievement
            ? completedGoals
            : visitedCount;

        const currentProgress = Math.min(
            current,
            required
        );

        const progressUnit = isGoalAchievement
            ? t("achievement.goalsUnit")
            : t("achievement.citiesUnit");

        progress.textContent =
            `${currentProgress} / ${required} ${progressUnit}`;

        // BUILD CARD

        card.append(
            title,
            description,
            progress,
            status
        );

        if (isGoalAchievement) {

            goalFragment.appendChild(card);

        } else {

            cityFragment.appendChild(card);

        }
    });

    cityGrid.appendChild(cityFragment);

    goalGrid.appendChild(goalFragment);
}

// ==================================
// LANGUAGE CHANGE
// ==================================

document.addEventListener(
    "exploreworld:languagechange",
    displayAchievements
);

// ==================================
// INITIALIZATION
// ==================================

if (typeof t === "function") {

    displayAchievements();

} else {

    document.addEventListener(
        "DOMContentLoaded",
        displayAchievements,
        { once: true }
    );
}

// EXPLOREWORLD PUBLIC BETA 1.1
// NEVER GIVE UP!