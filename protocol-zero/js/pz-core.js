const initializeBtn = document.getElementById("initialize-btn");
const systemStatus = document.getElementById("system-status");

function initializeProtocol() {

    systemStatus.textContent =
        pzT("protocolActivated");

    initializeBtn.textContent =
        pzT("systemOnline");
    initializeBtn.disabled = true;

    // SHOW SIGNAL DETECTOR
    document.getElementById("signal-detector").hidden = false;

    console.log("[PZ-019] Protocol Zero initialized.");

    updateProtocolProgress("initialized");

}

initializeBtn.addEventListener("click", initializeProtocol);