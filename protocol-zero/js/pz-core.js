"use strict";

// ========================================
// PROTOCOL ZERO — CORE SYSTEM
// ========================================

const initializeBtn =
    document.getElementById("initialize-btn");

const systemStatus =
    document.getElementById("system-status");

function initializeProtocol() {

    const signalDetector =
        document.getElementById("signal-detector");

    if (!initializeBtn || !systemStatus || !signalDetector) {
        return;
    }

    // SAVE PROTOCOL PROGRESS

    const saved =
        updateProtocolProgress("initialized");

    if (!saved) {

        console.warn(
            "[PZ-019] Initialization save failed."
        );

        return;
    }

    // UPDATE INTERFACE

    systemStatus.textContent =
        pzT("protocolActivated");

    initializeBtn.textContent =
        pzT("systemOnline");

    initializeBtn.disabled = true;

    // SHOW SIGNAL DETECTOR

    signalDetector.hidden = false;

    console.log(
        "[PZ-019] Protocol Zero initialized."
    );
}

if (initializeBtn) {

    initializeBtn.addEventListener(
        "click",
        initializeProtocol
    );
}