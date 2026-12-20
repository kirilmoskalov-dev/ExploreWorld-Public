// PROTOCOL ZERO — RESTORE PROGRESS

function restoreProtocolProgress() {

    if (protocolProgress.initialized) {

        systemStatus.textContent = pzT("protocolActivated")

        initializeBtn.textContent = pzT("systemOnline")
        initializeBtn.disabled = true;

        signalDetector.hidden = false;

    }

    // RESTORE SIGNAL DETECTOR

    if (protocolProgress.signalDetected) {

        signalProgress.value = 100;

        signalPercent.textContent = "100%";

        signalPoint.hidden = false;

        signalStatus.textContent = pzT("signalDetected")

        signalSource.textContent = pzT("sourceUnknown")

        realityStatus.textContent = pzT("realityUnstable")


        signalMessage.textContent =
            pzT("signalWarning");
        scanBtn.textContent = pzT("signalFound")

        scanBtn.disabled = true;

    }

    // RESTORE ERROR 701

    if (protocolProgress.error701) {

        realityAlert.hidden = false;

    }

    // RESTORE ERROR 702

    if (protocolProgress.error702) {

        corruptionAlert.hidden = false;

        analyzeBtn.disabled = true;

        analyzeBtn.textContent = pzT("analysisComplete")

    }

    // RESTORE ERROR 703

    if (protocolProgress.error703) {

        fragmentsAlert.hidden = true;

        locateFragmentsBtn.disabled = false;

        locateFragmentsBtn.textContent = pzT("locateFragments")

    }

    console.log("[PZ-MEMORY] Interface restored.");

}

restoreProtocolProgress();