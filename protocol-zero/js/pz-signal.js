"use strict";

// ========================================
// PROTOCOL ZERO — SIGNAL DETECTOR
// STORAGE SECURITY INTEGRATION
// ========================================

const signalDetector =
    document.getElementById("signal-detector");

const scanBtn =
    document.getElementById("scan-btn");

const signalProgress =
    document.getElementById("signal-progress");

const signalPercent =
    document.getElementById("signal-percent");

const signalStatus =
    document.getElementById("signal-status");

const signalSource =
    document.getElementById("signal-source");

const realityStatus =
    document.getElementById("reality-status");

const signalMessage =
    document.getElementById("signal-message");

const signalPoint =
    document.getElementById("signal-point");

const radar =
    document.querySelector(".radar");

let isSignalScanning = false;


// ========================================
// START SIGNAL SCAN
// ========================================

function startSignalScan() {

    if (
        !signalDetector ||
        !scanBtn ||
        !signalProgress ||
        !signalPercent ||
        !signalStatus ||
        !signalSource ||
        !realityStatus ||
        !signalMessage ||
        !signalPoint ||
        !radar ||
        isSignalScanning
    ) {
        return;
    }

    isSignalScanning = true;

    let progress = 0;

    signalProgress.value = 0;

    signalPercent.textContent = "0%";

    signalMessage.textContent = "";

    signalPoint.hidden = true;

    scanBtn.disabled = true;

    scanBtn.textContent = "SCANNING...";

    signalStatus.textContent =
        "SIGNAL: SEARCHING";

    radar.classList.add("scanning");


    // ========================================
    // SCANNING PROGRESS
    // ========================================

    const scanInterval = setInterval(() => {

        progress += 1;

        signalProgress.value = progress;

        signalPercent.textContent =
            `${progress}%`;

        if (progress < 100) {
            return;
        }

        clearInterval(scanInterval);

        radar.classList.remove("scanning");

        isSignalScanning = false;


        // ========================================
        // SAVE SIGNAL PROGRESS
        // ========================================

        const saved =
            updateProtocolProgress(
                "signalDetected"
            );

        if (!saved) {

            signalProgress.value = 0;

            signalPercent.textContent = "0%";

            signalStatus.textContent =
                "SIGNAL: STANDBY";

            signalMessage.textContent =
                "MEMORY ERROR — PLEASE TRY AGAIN";

            scanBtn.textContent =
                "START SCANNING";

            scanBtn.disabled = false;

            console.warn(
                "[PZ-019.1] Signal progress save failed."
            );

            return;
        }


        // ========================================
        // SIGNAL DETECTED
        // ========================================

        signalPoint.hidden = false;

        signalStatus.textContent =
            "SIGNAL: DETECTED";

        signalSource.textContent =
            "SOURCE: UNKNOWN";

        realityStatus.textContent =
            "REALITY: UNSTABLE";

        signalMessage.textContent =
            "WARNING: UNKNOWN SIGNAL DETECTED. " +
            "The Earth is hiding something...";

        scanBtn.textContent =
            "SIGNAL FOUND";

        console.log(
            "[PZ-019.1] Unknown signal detected."
        );


        // ========================================
        // ACTIVATE NEXT STORY EVENT
        // ========================================

        document.dispatchEvent(
            new CustomEvent("pz:signal-detected")
        );

    }, 60);
}


// ========================================
// EVENT LISTENER
// ========================================

if (scanBtn) {

    scanBtn.addEventListener(
        "click",
        startSignalScan
    );
}