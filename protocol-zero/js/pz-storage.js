// PROTOCOL ZERO — MEMORY SYSTEM

const PZ_STORAGE_KEY = "protocolZeroProgress";

const defaultProtocolProgress = {
    initialized: false,
    signalDetected: false,
    error701: false,
    error702: false,
    error703: false,
    rotterdamVisited: false,
    newYorkVisited: false,
    rotterdamCompleted: false,
    newYorkCompleted: false,
    error704: false
};

function saveProtocolProgress(progress) {

    localStorage.setItem(
        PZ_STORAGE_KEY,
        JSON.stringify(progress)
    );

}

function loadProtocolProgress() {

    const savedProgress = localStorage.getItem(
        PZ_STORAGE_KEY
    );

    if (!savedProgress) {
        return { ...defaultProtocolProgress };
    }

    try {
        return {
            ...defaultProtocolProgress,
            ...JSON.parse(savedProgress)
        };
    } catch (error) {
        console.warn("[PZ-MEMORY] Invalid saved data.");

        return { ...defaultProtocolProgress };
    }

}

const protocolProgress = loadProtocolProgress();

console.log("[PZ-MEMORY] Progress loaded:", protocolProgress);

function updateProtocolProgress(key) {

    protocolProgress[key] = true;

    saveProtocolProgress(protocolProgress);

    console.log("[PZ-MEMORY] Progress saved:", key);

}