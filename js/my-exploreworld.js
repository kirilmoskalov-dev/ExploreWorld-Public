
function updateMyExploreWorldStats() {

    // VISITED CITIES

    const myVisitedCount = document.querySelector(
        "#myVisitedCount"
    );

    if (myVisitedCount) {
        myVisitedCount.textContent = getVisitedCount();
    }


    // TRAVEL GOALS

    let myGoals = [];

    try {
        const parsedGoals = JSON.parse(
            localStorage.getItem("exploreWorldTravelGoals") || "[]"
        );

        if (Array.isArray(parsedGoals)) {
            myGoals = parsedGoals;
        }

    } catch (error) {
        console.error("Failed to load travel goals:", error);
    }

    const myTotalGoals =
        document.querySelector("#myTotalGoals");

    const myCompletedGoals =
        document.querySelector("#myCompletedGoals");

    const completedGoalsCount = myGoals.filter((goal) => {
        return goal !== null &&
               typeof goal === "object" &&
               goal.completed === true;
    }).length;

    if (myTotalGoals) {
        myTotalGoals.textContent = myGoals.length;
    }

    if (myCompletedGoals) {
        myCompletedGoals.textContent = completedGoalsCount;
    }


    // ACHIEVEMENTS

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


    // DREAM DESTINATIONS

    const myDreamCount = document.querySelector(
        "#myDreamCount"
    );

    let savedDreamCities = [];

    try {
        const parsedDreamCities = JSON.parse(
            localStorage.getItem("exploreWorldDreamCities") || "[]"
        );

        if (Array.isArray(parsedDreamCities)) {
            savedDreamCities = parsedDreamCities.filter((cityName) => {
                return typeof cityName === "string";
            });
        }

    } catch (error) {
        console.error("Dream cities loading error:", error);
    }

    if (myDreamCount) {
        myDreamCount.textContent = savedDreamCities.length;
    }
}


// INITIAL UPDATE
updateMyExploreWorldStats();


// UPDATE WHEN RETURNING TO THE PAGE
window.addEventListener("pageshow", updateMyExploreWorldStats);