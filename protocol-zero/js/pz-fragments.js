"use strict";

// ========================================
// PROTOCOL ZERO — REALITY FRAGMENTS
// STORAGE SECURITY INTEGRATION
// ========================================

const fragmentCities = cities.filter((city) => {

    return city.name === "Rotterdam" ||
        city.name === "New York City";
});


// ========================================
// LOAD CITY IMAGES
// ========================================

const fragmentCards =
    document.querySelectorAll(".fragment-card");

fragmentCards.forEach((card) => {

    const city = fragmentCities.find((item) => {

        return item.name === card.dataset.city;
    });

    if (!city) {
        return;
    }

    card.href =
        `../pages/city.html?city=${encodeURIComponent(city.name)}&protocol=zero`;

    if (card.querySelector(".fragment-image")) {
        return;
    }

    const image =
        document.createElement("img");

    image.src = `../${city.image}`;

    image.alt = city.name;

    image.classList.add("fragment-image");

    image.loading = "lazy";

    image.draggable = false;

    card.prepend(image);
});


// ========================================
// ERROR 703 — ACTIVATION
// ========================================

const locateFragmentsBtn =
    document.getElementById("locate-fragments-btn");

const fragmentsAlert =
    document.getElementById("fragments-alert");

function activateError703() {

    if (!fragmentsAlert || !locateFragmentsBtn) {
        return;
    }

    const saved =
        updateProtocolProgress("error703");

    if (!saved) {

        console.warn(
            "[PZ-703] Activation save failed."
        );

        return;
    }

    fragmentsAlert.hidden = false;

    locateFragmentsBtn.disabled = true;

    locateFragmentsBtn.textContent =
        pzT("fragmentsLocated");

    console.log(
        "[PZ-703] Reality fragments detected."
    );
}

if (locateFragmentsBtn) {

    locateFragmentsBtn.addEventListener(
        "click",
        activateError703
    );
}


// ========================================
// ERROR 703 — PIXEL DISINTEGRATION
// ========================================

function disintegrateFragment(event) {

    event.preventDefault();

    const card = event.currentTarget;

    if (card.classList.contains("disintegrating")) {
        return;
    }

    const selectedCity = card.dataset.city;

    const progressKeys = {
        "Rotterdam": "rotterdamVisited",
        "New York City": "newYorkVisited"
    };

    if (!Object.hasOwn(progressKeys, selectedCity)) {

        console.warn(
            "[PZ-703] Invalid fragment city."
        );

        return;
    }

    if (loadProtocolProgress().error703 !== true) {
        return;
    }


    // TEMPORARY CITY ACCESS

    const accessSaved =
        ExploreWorldStorage.writeSession(
            "pzActiveCity",
            selectedCity
        );

    if (!accessSaved) {

        console.warn(
            "[PZ-703] Temporary access save failed."
        );

        return;
    }


    // SAVE FRAGMENT VISIT

    const visitSaved =
        updateProtocolProgress(
            progressKeys[selectedCity]
        );

    if (!visitSaved) {

        ExploreWorldStorage.removeSession(
            "pzActiveCity"
        );

        console.warn(
            "[PZ-703] Fragment visit save failed."
        );

        return;
    }

    updateFragmentStatus();


    // REDUCED MOTION

    if (
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches
    ) {

        window.location.href = card.href;

        return;
    }


    // PIXEL ANIMATION

    card.classList.add("disintegrating");

    for (let i = 0; i < 80; i++) {

        const pixel =
            document.createElement("span");

        pixel.classList.add("fragment-pixel");

        pixel.style.left =
            `${Math.random() * 100}%`;

        pixel.style.top =
            `${Math.random() * 100}%`;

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

    console.log(
        "[PZ-703] Fragment disintegrated."
    );

    setTimeout(() => {

        window.location.href = card.href;

    }, 900);
}


// ========================================
// FRAGMENT EVENT LISTENERS
// ========================================

fragmentCards.forEach((card) => {

    card.addEventListener(
        "click",
        disintegrateFragment
    );
});


// ========================================
// FRAGMENT INVESTIGATION STATUS
// ========================================

const fragmentStatus =
    document.getElementById("fragment-status");

const continueRealityBtn =
    document.getElementById("continue-reality-btn");

function updateFragmentStatus() {

    let visitedCount = 0;

    if (protocolProgress.rotterdamVisited) {
        visitedCount++;
    }

    if (protocolProgress.newYorkVisited) {
        visitedCount++;
    }

    if (fragmentStatus) {

        fragmentStatus.textContent =
            `${pzT("fragmentsAccessed")}: ${visitedCount}/2`;
    }

    if (continueRealityBtn) {

        continueRealityBtn.disabled = !(

            protocolProgress.rotterdamCompleted &&
            protocolProgress.newYorkCompleted

        );
    }
}


// ========================================
// INITIAL STATUS
// ========================================

updateFragmentStatus();


// ========================================
// RESTORE PROGRESS
// ========================================

window.addEventListener("pageshow", () => {

    Object.assign(
        protocolProgress,
        loadProtocolProgress()
    );

    fragmentCards.forEach((card) => {

        card.classList.remove("disintegrating");

        card.querySelectorAll(".fragment-pixel")
            .forEach((pixel) => pixel.remove());
    });

    updateFragmentStatus();
});