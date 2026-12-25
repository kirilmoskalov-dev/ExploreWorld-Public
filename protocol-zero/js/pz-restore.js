"use strict";

// ========================================
// PROTOCOL ZERO — RESTORE PROGRESS
// STORAGE SECURITY INTEGRATION
// ========================================

function restoreProtocolProgress() {

    // LOAD VALIDATED PROGRESS

    Object.assign(
        protocolProgress,
        loadProtocolProgress()
    );


    // ========================================
    // RESTORE INITIALIZATION
    // ========================================

    if (
        protocolProgress.initialized &&
        systemStatus &&
        initializeBtn &&
        signalDetector
    ) {

        systemStatus.textContent =
            pzT("protocolActivated");

        initializeBtn.textContent =
            pzT("systemOnline");

        initializeBtn.disabled = true;

        signalDetector.hidden = false;
    }


    // ========================================
    // RESTORE SIGNAL DETECTOR
    // ========================================

    if (
        protocolProgress.signalDetected &&
        signalProgress &&
        signalPercent &&
        signalPoint &&
        signalStatus &&
        signalSource &&
        realityStatus &&
        signalMessage &&
        scanBtn
    ) {

        signalProgress.value = 100;

        signalPercent.textContent = "100%";

        signalPoint.hidden = false;

        signalStatus.textContent =
            pzT("signalDetected");

        signalSource.textContent =
            pzT("sourceUnknown");

        realityStatus.textContent =
            pzT("realityUnstable");

        signalMessage.textContent =
            pzT("signalWarning");

        scanBtn.textContent =
            pzT("signalFound");

        scanBtn.disabled = true;
    }


    // ========================================
    // RESTORE ERROR 701
    // ========================================

    if (
        protocolProgress.error701 &&
        realityAlert
    ) {

        realityAlert.hidden = false;
    }


    // ========================================
    // RESTORE ERROR 702
    // ========================================

    if (
        protocolProgress.error702 &&
        corruptionAlert &&
        analyzeBtn
    ) {

        corruptionAlert.hidden = false;

        analyzeBtn.disabled = true;

        analyzeBtn.textContent =
            pzT("analysisComplete");
    }


    // ========================================
    // RESTORE ERROR 703
    // ========================================

    if (
        protocolProgress.error703 &&
        fragmentsAlert &&
        locateFragmentsBtn
    ) {

        fragmentsAlert.hidden = false;

        locateFragmentsBtn.disabled = true;

        locateFragmentsBtn.textContent =
            pzT("fragmentsLocated");
    }


    // ========================================
    // RESTORE FRAGMENT STATUS
    // ========================================

    if (
        typeof updateFragmentStatus === "function"
    ) {

        updateFragmentStatus();
    }


    console.log(
        "[PZ-MEMORY] Interface restored."
    );
}


// ========================================
// INITIAL RESTORE
// ========================================

restoreProtocolProgress();


// ========================================
// RESTORE AFTER BROWSER NAVIGATION
// ========================================

window.addEventListener(
    "pageshow",
    (event) => {

        if (event.persisted) {

            restoreProtocolProgress();
        }
    }
);