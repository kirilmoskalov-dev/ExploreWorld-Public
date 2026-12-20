// =========================================
// PROTOCOL ZERO — ERROR 704
// REALITY COLLAPSE & BEYOND REALITY
// =========================================

const pzCollapseAlert =
    document.getElementById("collapse-alert");

const pzCollapseWorld =
    document.getElementById("collapse-world");

const pzCollapseTitle =
    document.getElementById("collapse-title");

const pzCollapseStatus =
    document.getElementById("collapse-status");

const pzContinueButton =
    document.getElementById("continue-reality-btn");

const pzSkipButton =
    document.getElementById("collapse-skip-btn");

const pzMain =
    document.querySelector(".protocol-container");

const pzBeyondReality =
    document.getElementById("beyond-reality");

const pzGatewayBtn =
    document.getElementById("pz-gateway-btn");


// COLLAPSE STATE

let pzCollapseTimer;

let pzCollapseActive = false;
let pzCollapseFinished = false;


// =========================================
// CREATE 3D REALITY CUBES
// =========================================

function createRealityCubes() {

    pzCollapseWorld.replaceChildren();

    // REALITY BREACH

    const breachCore = document.createElement("div");

    breachCore.id = "breach-core";

    pzCollapseWorld.appendChild(breachCore);


    // MOBILE OPTIMIZATION

    const cubeCount =
        window.innerWidth < 600 ? 18 : 32;


    // SIX CUBE FACES

    const faces = [
        "front",
        "back",
        "right",
        "left",
        "top",
        "bottom"
    ];


    for (let i = 0; i < cubeCount; i++) {

        const cube = document.createElement("div");

        cube.classList.add("pz-cube");


        // START POSITION — BREACH CENTER

        const startX =
            50 + (Math.random() * 12 - 6);

        const startY =
            50 + (Math.random() * 12 - 6);

        cube.style.left = `${startX}%`;
        cube.style.top = `${startY}%`;


        // EXPLOSION DIRECTION

        const angle =
            Math.random() * Math.PI * 2;

        const distance =
            180 + Math.random() * 420;


        // 3D MOVEMENT

        const moveX = Math.cos(angle) * distance;
        const moveY = Math.sin(angle) * distance;
        const moveZ = 150 + Math.random() * 500;

        cube.style.setProperty(
            "--move-x",
            `${moveX}px`
        );

        cube.style.setProperty(
            "--move-y",
            `${moveY}px`
        );

        cube.style.setProperty(
            "--move-z",
            `${moveZ}px`
        );


        // 3D ROTATION

        cube.style.setProperty(
            "--rotate-x",
            `${Math.random() * 720 - 360}deg`
        );

        cube.style.setProperty(
            "--rotate-y",
            `${Math.random() * 720 - 360}deg`
        );

        cube.style.setProperty(
            "--rotate-z",
            `${Math.random() * 720 - 360}deg`
        );


        // DYNAMIC CUBE SIZE

        const size = 20 + Math.random() * 36;

        cube.style.setProperty(
            "--cube-size",
            `${size}px`
        );


        // CREATE SIX FACES

        faces.forEach((face) => {

            const side = document.createElement("div");

            side.classList.add(
                "pz-cube-face",
                face
            );

            cube.appendChild(side);

        });


        pzCollapseWorld.appendChild(cube);

    }

    console.log("[PZ-704] Reality cubes created.");

}


// =========================================
// START REALITY COLLAPSE
// =========================================

function startRealityCollapse() {

    // CHECK FRAGMENTS

    if (
        !protocolProgress.rotterdamCompleted ||
        !protocolProgress.newYorkCompleted ||
        pzCollapseActive
    ) {
        return;
    }


    // RESET STATE

    clearTimeout(pzCollapseTimer);

    pzCollapseActive = true;
    pzCollapseFinished = false;

    pzBeyondReality.hidden = true;
    pzGatewayBtn.hidden = true;
    pzCollapseWorld.hidden = false;

    pzCollapseWorld.replaceChildren();

    pzCollapseWorld.classList.remove("flash");

    pzCollapseAlert.classList.remove(
        "space-mode",
        "skip-motion"
    );


    // OPEN FULLSCREEN SCENE

    pzCollapseAlert.hidden = false;

    pzMain.inert = true;

    pzCollapseTitle.textContent =
        pzT("systemOverride")

    pzCollapseStatus.textContent =
        pzT("realityFailure")

    pzSkipButton.textContent =
        pzT("skipAnimation")

    pzSkipButton.focus();

    console.log(
        "[PZ-704] Reality collapse started."
    );


    // REDUCED MOTION

    if (
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches
    ) {

        finishRealityCollapse(true);

        return;

    }


    // SYSTEM OVERRIDE SEQUENCE

    pzCollapseTimer = setTimeout(() => {

        pzCollapseTitle.textContent =
            "ERROR 704";

        pzCollapseStatus.textContent =
            pzT("worldCollapsing")


        // REALITY BREACH

        pzCollapseWorld.classList.add("flash");

        createRealityCubes();


        // REVEAL SPACE AND MOON

        pzCollapseAlert.classList.add("space-mode");

        pzBeyondReality.hidden = false;

        console.log(
            "[PZ-704] External world emerging."
        );


        // COMPLETE THE SEQUENCE

        pzCollapseTimer = setTimeout(
            finishRealityCollapse,
            2500
        );

    }, 1500);

}


// =========================================
// FINISH REALITY COLLAPSE
// =========================================

function finishRealityCollapse(skipAnimation = false) {

    clearTimeout(pzCollapseTimer);


    // SKIP VISUAL EFFECTS

    if (skipAnimation) {

        pzCollapseAlert.classList.add("skip-motion");

    }


    // REMOVE REALITY FRAGMENTS

    pzCollapseWorld.replaceChildren();

    pzCollapseWorld.classList.remove("flash");

    pzCollapseWorld.hidden = true;


    // REVEAL BEYOND REALITY

    pzCollapseAlert.classList.add("space-mode");

    pzBeyondReality.hidden = false;


    // EXTERNAL WORLD DISCOVERED

    pzCollapseTitle.textContent =
        pzT("unknownWorld")

    pzCollapseStatus.textContent =
        pzT("earthBeginning")

    // UNLOCK THE GATEWAY

    pzGatewayBtn.hidden = false;

    pzCollapseFinished = true;


    // SAVE PROGRESS

    updateProtocolProgress("error704");


    // RETURN BUTTON

    pzSkipButton.textContent =
        pzT("returnInvestigation")


    console.log(
        "[PZ-704] External world discovered."
    );

    console.log(
        "[PZ-704] Gateway unlocked."
    );

}


// =========================================
// CLOSE REALITY COLLAPSE
// =========================================

function closeRealityCollapse() {

    clearTimeout(pzCollapseTimer);

    pzCollapseWorld.replaceChildren();

    pzCollapseWorld.classList.remove("flash");

    pzCollapseAlert.hidden = true;

    pzCollapseAlert.classList.remove(
        "space-mode",
        "skip-motion"
    );

    pzBeyondReality.hidden = true;

    pzGatewayBtn.hidden = true;

    pzMain.inert = false;

    pzCollapseActive = false;
    pzCollapseFinished = false;

    pzContinueButton.focus();

    console.log(
        "[PZ-704] Returned to investigation."
    );

}


// =========================================
// EVENT LISTENERS
// =========================================

pzContinueButton.addEventListener(
    "click",
    startRealityCollapse
);

pzSkipButton.addEventListener("click", () => {

    if (!pzCollapseFinished) {

        finishRealityCollapse(true);

        return;

    }

    closeRealityCollapse();

});