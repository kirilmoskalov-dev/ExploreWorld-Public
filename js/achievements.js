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

const achievementsStorageKey = "exploreWorldAchievements";


// ================================
// TRANSLATION HELPERS
// ================================

function getAchievementName(achievement) {
    return t(`achievement.${achievement.id}.name`);
}

function getAchievementDescription(achievement) {
    return t(`achievement.${achievement.id}.description`);
}


// ================================
// COMPLETED GOALS COUNT
// ================================

function getCompletedGoalsCount() {

    try {
        const goals = JSON.parse(
            localStorage.getItem("exploreWorldTravelGoals") || "[]"
        );

        if (!Array.isArray(goals)) {
            return 0;
        }

        return goals.filter((goal) => {
            return goal.completed === true;
        }).length;

    } catch (error) {
        console.error("Goals loading error:", error);
        return 0;
    }
}


// ================================
// ACHIEVEMENT NOTIFICATION
// ================================

function showAchievementNotification(achievement) {

    const notification = document.createElement("div");
    notification.classList.add("achievement-notification");

    const title = document.createElement("strong");
    const name = document.createElement("p");

    function updateNotificationLanguage() {
        title.textContent = t("achievement.unlockedTitle");
        name.textContent = getAchievementName(achievement);
    }

    updateNotificationLanguage();

    notification.appendChild(title);
    notification.appendChild(name);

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


// ================================
// UNLOCKED ACHIEVEMENTS
// ================================

function getUnlockedAchievements() {

    let unlockedIds = [];

    try {
        const saved = JSON.parse(
            localStorage.getItem(achievementsStorageKey) || "[]"
        );

        if (Array.isArray(saved)) {
            unlockedIds = saved.filter(
                (id) => typeof id === "string"
            );
        }

    } catch (error) {
        console.error("Achievements loading error:", error);
    }

    const visitedCount = getVisitedCount();
    const completedGoals = getCompletedGoalsCount();

    achievements.forEach((achievement) => {

        const requirementMet =
            achievement.requiredGoals !== undefined
                ? completedGoals >= achievement.requiredGoals
                : visitedCount >= achievement.requiredCities;

        if (
            requirementMet &&
            !unlockedIds.includes(achievement.id)
        ) {
            unlockedIds.push(achievement.id);

            showAchievementNotification(achievement);
        }
    });

    localStorage.setItem(
        achievementsStorageKey,
        JSON.stringify(unlockedIds)
    );

    return achievements.filter((achievement) =>
        unlockedIds.includes(achievement.id)
    );
}


// ================================
// DISPLAY ACHIEVEMENTS
// ================================

function displayAchievements() {

    const cityGrid =
        document.querySelector("#cityAchievementsGrid");

    const goalGrid =
        document.querySelector("#goalAchievementsGrid");

    if (!cityGrid || !goalGrid) return;

    cityGrid.replaceChildren();
    goalGrid.replaceChildren();

    const unlocked = getUnlockedAchievements();

    const visitedCount = getVisitedCount();
    const completedGoals = getCompletedGoalsCount();

    const counter =
        document.querySelector("#achievementsCounter");

    const progressFill =
        document.querySelector("#achievementsProgressFill");

    const unlockedCount = unlocked.length;
    const totalCount = achievements.length;

    if (counter) {
        counter.textContent = `${unlockedCount} / ${totalCount}`;
    }

    if (progressFill) {
        const percentage = totalCount === 0
            ? 0
            : (unlockedCount / totalCount) * 100;

        progressFill.style.width = `${percentage}%`;
    }

    achievements.forEach((achievement) => {

        const isUnlocked = unlocked.some((item) => {
            return item.id === achievement.id;
        });

        const card = document.createElement("article");
        card.classList.add("achievement-card");

        card.classList.add(
            isUnlocked ? "unlocked" : "locked"
        );

        const title = document.createElement("h3");
        title.textContent = getAchievementName(achievement);

        const description = document.createElement("p");
        description.textContent =
            getAchievementDescription(achievement);

        const status = document.createElement("span");
        status.textContent = isUnlocked
            ? t("achievement.statusUnlocked")
            : t("achievement.statusLocked");

        const progress = document.createElement("p");

        const isGoalAchievement =
            achievement.requiredGoals !== undefined;

        const required = isGoalAchievement
            ? achievement.requiredGoals
            : achievement.requiredCities;

        const current = isGoalAchievement
            ? completedGoals
            : visitedCount;

        const currentProgress = Math.min(current, required);

        const progressUnit = isGoalAchievement
            ? t("achievement.goalsUnit")
            : t("achievement.citiesUnit");

        progress.textContent =
            `${currentProgress} / ${required} ${progressUnit}`;

        card.appendChild(title);
        card.appendChild(description);
        card.appendChild(progress);
        card.appendChild(status);

        if (isGoalAchievement) {
            goalGrid.appendChild(card);
        } else {
            cityGrid.appendChild(card);
        }
    });
}


// ================================
// LANGUAGE CHANGE
// ================================

document.addEventListener(
    "exploreworld:languagechange",
    displayAchievements
);


// ================================
// INITIAL DISPLAY
// ================================

if (typeof t === "function") {
    displayAchievements();
} else {
    document.addEventListener(
        "DOMContentLoaded",
        displayAchievements
    );
}