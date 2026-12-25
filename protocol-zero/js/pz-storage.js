"use strict";

// ========================================
// PROTOCOL ZERO — MEMORY SYSTEM 2.0
// STORAGE SECURITY INTEGRATION
// ========================================

const PZ_STORAGE_KEY = "protocolZeroProgress";

const defaultProtocolProgress = Object.freeze({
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
});


// ========================================
// VALIDATE PROGRESS
// ========================================

function validateProtocolProgress(progress) {

    const validated = {
        ...defaultProtocolProgress
    };

    if (
        !progress ||
        typeof progress !== "object" ||
        Array.isArray(progress)
    ) {
        return validated;
    }

    Object.keys(defaultProtocolProgress).forEach((key) => {

        if (
            Object.hasOwn(progress, key) &&
            typeof progress[key] === "boolean"
        ) {
            validated[key] = progress[key];
        }

    });

    return validated;
}


// ========================================
// SAVE PROTOCOL PROGRESS
// ========================================

function saveProtocolProgress(progress) {

    const validated =
        validateProtocolProgress(progress);

    const saved =
        ExploreWorldStorage.writeJSON(
            PZ_STORAGE_KEY,
            validated
        );

    if (!saved) {

        console.warn(
            "[PZ-MEMORY] Progress save failed."
        );

        return false;
    }

    return true;
}


// ========================================
// LOAD PROTOCOL PROGRESS
// ========================================

function loadProtocolProgress() {

    const savedProgress =
        ExploreWorldStorage.readObject(
            PZ_STORAGE_KEY
        );

    return validateProtocolProgress(
        savedProgress
    );
}


// ========================================
// INITIALIZE PROGRESS
// ========================================

const protocolProgress =
    loadProtocolProgress();

console.log(
    "[PZ-MEMORY] Progress loaded."
);


// ========================================
// UPDATE PROTOCOL PROGRESS
// ========================================

function updateProtocolProgress(key) {

    if (
        typeof key !== "string" ||
        !Object.hasOwn(defaultProtocolProgress, key)
    ) {

        console.warn(
            "[PZ-MEMORY] Invalid progress key."
        );

        return false;
    }

    const updatedProgress = {

        ...loadProtocolProgress(),

        [key]: true
    };

    const saved =
        saveProtocolProgress(updatedProgress);

    if (!saved) {
        return false;
    }

    Object.assign(
        protocolProgress,
        updatedProgress
    );

    console.log(
        "[PZ-MEMORY] Progress saved:",
        key
    );

    return true;
}