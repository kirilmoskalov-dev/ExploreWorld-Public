// =========================================
// PROTOCOL ZERO — THE GATEWAY
// NEXT TRANSMISSION COUNTDOWN
// =========================================

const transmissionDate = new Date(
    "2027-12-09T00:00:00+01:00"
).getTime();

const daysElement =
    document.getElementById("days");

const hoursElement =
    document.getElementById("hours");

const minutesElement =
    document.getElementById("minutes");

const secondsElement =
    document.getElementById("seconds");

const countdownMessage =
    document.getElementById("countdown-message");

const transmissionLog =
    document.getElementById("transmission-log");

let countdownInterval;

// GATEWAY LOCALIZATION

function translateGateway() {

    const elements = {

        ".gateway-header > span:first-child": "classified",
        ".connection-status": "connected",
        ".transmission-status": "transmissionReceived",
        ".chapter-title": "chapterTwo",
        ".coming-soon": "comingSoon",
        "#countdown-message": "nextTransmission",

        ".time-card:nth-child(1) p": "days",
        ".time-card:nth-child(2) p": "hours",
        ".time-card:nth-child(3) p": "minutes",
        ".time-card:nth-child(4) p": "seconds",

        ".transmission-date": "date",

        ".gateway-terminal p:nth-child(1)": "fragmentsRecovered",
        ".gateway-terminal p:nth-child(2)": "connectionEstablished",
        ".gateway-terminal p:nth-child(3)": "worldDiscovered",
        "#transmission-log": "waiting",

        ".gateway-story p:first-child": "storyOne",
        ".gateway-story h2": "storyTwo",
        ".gateway-story p:last-child": "storyThree",

        ".return-button": "returnProtocol",

        ".gateway-footer p:nth-child(3)": "fictionalExperience",
        "#lunar-imagery-label": "lunarImagery"

    };

    Object.entries(elements).forEach(([selector, key]) => {

        const element = document.querySelector(selector);

        if (element) {
            element.textContent = pzT(key);
        }

    });

    const moon = document.querySelector(".gateway-moon");

    if (moon) {
        moon.alt = pzT("moonAlt");
    }

}

translateGateway();
// FORMAT TIME

function formatTime(value) {

    return String(value).padStart(2, "0");

}


// UPDATE COUNTDOWN

function updateCountdown() {

    const now = Date.now();

    const remaining = transmissionDate - now;


    // TRANSMISSION DATE REACHED

    if (remaining <= 0) {

        daysElement.textContent = "00";
        hoursElement.textContent = "00";
        minutesElement.textContent = "00";
        secondsElement.textContent = "00";

        countdownMessage.textContent =
            pzT("transmissionOpen");

        transmissionLog.textContent =
            pzT("awaitingSignal");
        clearInterval(countdownInterval);

        return;

    }


    // CONVERT MILLISECONDS TO SECONDS

    const totalSeconds =
        Math.ceil(remaining / 1000);


    // CALCULATE TIME

    const days =
        Math.floor(totalSeconds / 86400);

    const hours =
        Math.floor((totalSeconds % 86400) / 3600);

    const minutes =
        Math.floor((totalSeconds % 3600) / 60);

    const seconds =
        totalSeconds % 60;


    // UPDATE HTML

    daysElement.textContent = formatTime(days);

    hoursElement.textContent = formatTime(hours);

    minutesElement.textContent = formatTime(minutes);

    secondsElement.textContent = formatTime(seconds);

}


// START COUNTDOWN

countdownInterval = setInterval(
    updateCountdown,
    1000
);

updateCountdown();

console.log(
    "[PZ-020] Beyond Earth transmission initialized."
);