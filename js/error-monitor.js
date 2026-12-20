const ERROR_KEY = "exploreWorldErrors";

window.addEventListener("error", (event) => {
    console.log("ExploreWorld Error:", event.message);

    const savedErrors = JSON.parse(
        localStorage.getItem(ERROR_KEY) || "[]"
    );

    const newError = {
        message: event.message,
        page: window.location.pathname,
        timestamp: Date.now()
    };

    savedErrors.push(newError);

    const recentErrors = savedErrors.slice(-20);

    localStorage.setItem(
        ERROR_KEY,
        JSON.stringify(recentErrors)
    );
});