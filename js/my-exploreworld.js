
"use strict";

// ==================================
// MY EXPLOREWORLD STATISTICS
// STORAGE SECURITY INTEGRATION
// ==================================

function updateMyExploreWorldStats() {

    // ==================================
    // VISITED CITIES
    // ==================================

    const myVisitedCount = document.querySelector(
        "#myVisitedCount"
    );

    if (myVisitedCount) {
        myVisitedCount.textContent = getVisitedCount();
    }


    // ==================================
    // TRAVEL GOALS
    // ==================================

    const myGoals = ExploreWorldStorage
        .readArray("exploreWorldTravelGoals")
        .filter((goal) => {

            return (
                goal !== null &&
                typeof goal === "object" &&
                !Array.isArray(goal) &&
                typeof goal.goal === "string" &&
                goal.goal.trim().length > 0 &&
                typeof goal.completed === "boolean" &&
                (
                    goal.type === undefined ||
                    goal.type === "city" ||
                    goal.type === "custom"
                )
            );
        });

    const myTotalGoals =
        document.querySelector("#myTotalGoals");

    const myCompletedGoals =
        document.querySelector("#myCompletedGoals");

    const completedGoalsCount = myGoals.filter(
        (goal) => goal.completed === true
    ).length;

    if (myTotalGoals) {
        myTotalGoals.textContent = myGoals.length;
    }

    if (myCompletedGoals) {
        myCompletedGoals.textContent = completedGoalsCount;
    }


    // ==================================
    // ACHIEVEMENTS
    // ==================================

    const unlockedAchievements = getUnlockedAchievements();

    const myAchievementsCount = document.querySelector(
        "#myAchievementsCount"
    );

    const myAchievementsTotal = document.querySelector(
        "#myAchievementsTotal"
    );

    if (myAchievementsCount) {
        myAchievementsCount.textContent =
            unlockedAchievements.length;
    }

    if (myAchievementsTotal) {
        myAchievementsTotal.textContent =
            achievements.length;
    }

    const myAchievementsProgress = document.querySelector(
        "#myAchievementsProgress"
    );

    if (myAchievementsProgress) {
        myAchievementsProgress.max = achievements.length;
        myAchievementsProgress.value =
            unlockedAchievements.length;
    }


    // ==================================
    // DREAM DESTINATIONS
    // ==================================

    const myDreamCount = document.querySelector(
        "#myDreamCount"
    );

    const savedDreamCities = ExploreWorldStorage
        .readStringArray("exploreWorldDreamCities");

    const uniqueDreamCities = new Set(
        savedDreamCities.filter(
            (cityName) => cityName.trim().length > 0
        )
    );

    if (myDreamCount) {
        myDreamCount.textContent = uniqueDreamCities.size;
    }
}


// ==================================
// INITIAL UPDATE
// ==================================

updateMyExploreWorldStats();


// ==================================
// UPDATE WHEN RETURNING TO THE PAGE
// ==================================

window.addEventListener(
    "pageshow",
    updateMyExploreWorldStats
);