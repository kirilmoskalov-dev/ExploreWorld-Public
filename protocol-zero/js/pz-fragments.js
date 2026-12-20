const fragmentCities = cities.filter((city) => {
    return city.name === "Rotterdam" ||
        city.name === "New York City";
});

console.log(fragmentCities);

// LOAD CITY IMAGES

const fragmentCards = document.querySelectorAll(".fragment-card");

fragmentCards.forEach((card) => {

    const city = fragmentCities.find((item) => {
        return item.name === card.dataset.city;
    });

    if (city) {

        card.href = `../pages/city.html?city=${encodeURIComponent(city.name)}&protocol=zero`;

        const image = document.createElement("img");

        image.src = `../${city.image}`;
        image.alt = city.name;
        image.classList.add("fragment-image");

        image.draggable = false;

        card.prepend(image);
    }

});

// ERROR 703 — ACTIVATION

const locateFragmentsBtn = document.getElementById(
    "locate-fragments-btn"
);

const fragmentsAlert = document.getElementById(
    "fragments-alert"
);

function activateError703() {

    fragmentsAlert.hidden = false;

    locateFragmentsBtn.disabled = true;

    locateFragmentsBtn.textContent =
        pzT("fragmentsLocated");

    console.log("[PZ-703] Reality fragments detected.");

    updateProtocolProgress("error703");

}

locateFragmentsBtn.addEventListener(
    "click",
    activateError703
);

// ERROR 703 — PIXEL DISINTEGRATION

function disintegrateFragment(event) {

    event.preventDefault();

    const card = event.currentTarget;

    if (card.classList.contains("disintegrating")) {
        return;
    }

    // TEMPORARY CITY ACCESS

    sessionStorage.setItem(
        "pzActiveCity",
        card.dataset.city
    );

    // SAVE FRAGMENT VISIT

    if (card.dataset.city === "Rotterdam") {

        updateProtocolProgress("rotterdamVisited");

    }

    if (card.dataset.city === "New York City") {

        updateProtocolProgress("newYorkVisited");

    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        window.location.href = card.href;
        return;
    }

    card.classList.add("disintegrating");

    for (let i = 0; i < 80; i++) {

        const pixel = document.createElement("span");

        pixel.classList.add("fragment-pixel");

        pixel.style.left = `${Math.random() * 100}%`;
        pixel.style.top = `${Math.random() * 100}%`;

        pixel.style.setProperty(
            "--pixel-x",
            `${Math.random() * 160 - 80}px`
        );

        pixel.style.setProperty(
            "--pixel-y",
            `${Math.random() * 160 - 80}px`
        );

        card.appendChild(pixel);

    }

    console.log("[PZ-703] Fragment disintegrated.");

    setTimeout(() => {
        window.location.href = card.href;
    }, 900);

}



fragmentCards.forEach((card) => {

    card.addEventListener("click", disintegrateFragment);

});


// FRAGMENT INVESTIGATION STATUS

const fragmentStatus = document.getElementById(
    "fragment-status"
);

const continueRealityBtn = document.getElementById(
    "continue-reality-btn"
);

function updateFragmentStatus() {

    let visitedCount = 0;

    if (protocolProgress.rotterdamVisited) {
        visitedCount++;
    }

    if (protocolProgress.newYorkVisited) {
        visitedCount++;
    }

    fragmentStatus.textContent =
    `${pzT("fragmentsAccessed")}: ${visitedCount}/2`;

    continueRealityBtn.disabled = !(
        protocolProgress.rotterdamCompleted &&
        protocolProgress.newYorkCompleted
    );

}


updateFragmentStatus();

window.addEventListener("pageshow", () => {

    Object.assign(
        protocolProgress,
        loadProtocolProgress()
    );

    updateFragmentStatus();

});

