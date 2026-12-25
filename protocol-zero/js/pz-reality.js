"use strict";

// ========================================
// PROTOCOL ZERO — REALITY ENGINE
// STORAGE SECURITY INTEGRATION
// ========================================

const realityAlert =
    document.getElementById("reality-alert");

const protocolTitle =
    document.querySelector(".protocol-container h1");

const analyzeBtn =
    document.getElementById("analyze-btn");

const corruptionAlert =
    document.getElementById("corruption-alert");

const corruptionVisual =
    document.getElementById("corruption-visual");


// ========================================
// REDUCED MOTION
// ========================================

function canAnimateReality() {

    return !window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;
}


// ========================================
// ERROR 701 — REALITY INSTABILITY
// ========================================

function activateError701() {

    if (!realityAlert || !protocolTitle) {
        return;
    }

    // VERIFY PREVIOUS STORY PROGRESS

    if (loadProtocolProgress().signalDetected !== true) {
        return;
    }

    // SAVE ERROR 701

    const saved =
        updateProtocolProgress("error701");

    if (!saved) {

        console.warn(
            "[PZ-701] Progress save failed."
        );

        return;
    }

    realityAlert.hidden = false;

    console.log(
        "[PZ-701] Reality instability detected."
    );

    // REALITY SHAKE ANIMATION

    if (canAnimateReality()) {

        protocolTitle.classList.add(
            "reality-shake"
        );

        setTimeout(() => {

            protocolTitle.classList.remove(
                "reality-shake"
            );

        }, 1200);
    }
}


// ========================================
// SIGNAL DETECTED EVENT
// ========================================

document.addEventListener(
    "pz:signal-detected",
    activateError701
);


// ========================================
// ERROR 702 — REALITY CORRUPTION
// ========================================

function activateError702() {

    if (
        !analyzeBtn ||
        !corruptionAlert ||
        !corruptionVisual
    ) {
        return;
    }

    // VERIFY PREVIOUS STORY PROGRESS

    if (loadProtocolProgress().error701 !== true) {
        return;
    }

    // SAVE ERROR 702

    const saved =
        updateProtocolProgress("error702");

    if (!saved) {

        console.warn(
            "[PZ-702] Progress save failed."
        );

        return;
    }

    // UPDATE INTERFACE

    analyzeBtn.disabled = true;

    analyzeBtn.textContent =
        "ANALYSIS COMPLETE";

    corruptionAlert.hidden = false;

    console.log(
        "[PZ-702] Reality corruption detected."
    );

    // CORRUPTION ANIMATION

    if (canAnimateReality()) {

        corruptionVisual.classList.add(
            "corruption-active"
        );

        setTimeout(() => {

            corruptionVisual.classList.remove(
                "corruption-active"
            );

        }, 1800);
    }
}


// ========================================
// ANALYZE ANOMALY EVENT
// ========================================

if (analyzeBtn) {

    analyzeBtn.addEventListener(
        "click",
        activateError702
    );
}