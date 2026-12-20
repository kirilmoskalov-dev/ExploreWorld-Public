const realityAlert = document.getElementById("reality-alert");

const protocolTitle = document.querySelector(
    ".protocol-container h1"
);

function activateError701() {

    realityAlert.hidden = false;

    protocolTitle.classList.add("reality-shake");

    console.log("[PZ-701] Reality instability detected.");

    updateProtocolProgress("error701");


    setTimeout(() => {

        protocolTitle.classList.remove("reality-shake");

    }, 1200);

}

document.addEventListener(
    "pz:signal-detected",
    activateError701
);

// ERROR 702 — REALITY CORRUPTION

const analyzeBtn = document.getElementById("analyze-btn");

const corruptionAlert = document.getElementById(
    "corruption-alert"
);

const corruptionVisual = document.getElementById(
    "corruption-visual"
);

function activateError702() {

    analyzeBtn.disabled = true;
    analyzeBtn.textContent = "ANALYSIS COMPLETE";

    corruptionAlert.hidden = false;

    corruptionVisual.classList.add(
        "corruption-active"
    );

    console.log("[PZ-702] Reality corruption detected.");

    updateProtocolProgress("error702");

    setTimeout(() => {

        corruptionVisual.classList.remove(
            "corruption-active"
        );

    }, 1800);

}

analyzeBtn.addEventListener(
    "click",
    activateError702
);

