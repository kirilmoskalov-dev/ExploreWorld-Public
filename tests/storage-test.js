// ========================================
// EXPLOREWORLD STORAGE ENGINE TESTS
// Version: 1.0 — Final Edition
// ========================================

(() => {

    "use strict";

    const {
        readStorage,
        writeStorage,
        removeStorage,
        readJSON,
        writeJSON,
        readArray,
        readStringArray,
        readObject,
        validateLanguage,
        readLanguage,
        readSession,
        writeSession,
        removeSession
    } = ExploreWorldStorage;

    console.log("[Storage Test] Environment initialized");

    console.log(
        "[Storage Test] readStorage:",
        typeof readStorage === "function"
    );

    console.log(
        "[Storage Test] writeStorage:",
        typeof writeStorage === "function"
    );


    // ========================================
    // TEST ENGINE
    // ========================================

    let passedTests = 0;
    let failedTests = 0;

    function test(name, callback, options = {}) {

        const expectsError = Object.prototype.hasOwnProperty.call(
            options,
            "expectedError"
        );

        try {

            const result = callback();

            if (!expectsError && result === true) {

                passedTests++;
                console.log("[PASS]", name);

            } else {

                failedTests++;
                console.error("[FAIL]", name);

            }

        } catch (error) {

            if (expectsError && error === options.expectedError) {

                passedTests++;

                console.log(
                    "[PASS]",
                    name,
                    "(expected exception)"
                );

            } else {

                failedTests++;
                console.error("[ERROR]", name, error);

            }
        }
    }


    // ========================================
    // SAFE TEST CLEANUP
    // ========================================

    function cleanupTestKey(storageName, key) {

        try {

            window[storageName].removeItem(key);

        } catch (error) {

            failedTests++;

            console.error(
                "[CLEANUP ERROR]",
                storageName,
                key,
                error
            );
        }
    }


    // ========================================
    // BASIC STORAGE TESTS
    // ========================================

    const testKey = "__ew_test_" + Array.from(
        crypto.getRandomValues(new Uint32Array(4)),
        value => value.toString(16).padStart(8, "0")
    ).join("");

    try {

        test(
            "Write string",
            () => writeStorage(testKey, "ExploreWorld")
        );

        test(
            "Read string",
            () => readStorage(testKey) === "ExploreWorld"
        );

        test(
            "Missing key fallback",
            () => readStorage(testKey + "_missing", "default")
                === "default"
        );

    } finally {

        cleanupTestKey("localStorage", testKey);

    }


    // ========================================
    // JSON STORAGE TESTS
    // ========================================

    const jsonTestKey = testKey + "_json";

    const testCities = ["London", "Paris", "New York"];

    try {

        test(
            "Write JSON array",
            () => writeJSON(jsonTestKey, testCities)
        );

        test(
            "Read JSON array",
            () => JSON.stringify(readJSON(jsonTestKey))
                === JSON.stringify(testCities)
        );

        test(
            "Missing JSON fallback",
            () => readJSON(jsonTestKey + "_missing", "default")
                === "default"
        );

        test(
            "Prepare invalid JSON",
            () => writeStorage(jsonTestKey, "{invalid JSON")
        );

        test(
            "Invalid JSON fallback",
            () => readJSON(jsonTestKey, "fallback")
                === "fallback"
        );

        test(
            "Preserve original invalid data",
            () => readStorage(jsonTestKey) === "{invalid JSON"
        );

    } finally {

        cleanupTestKey("localStorage", jsonTestKey);

    }


    // ========================================
    // ARRAY VALIDATION TESTS
    // ========================================

    const arrayTestKey = testKey + "_array";

    try {

        test(
            "Valid array",
            () => writeJSON(arrayTestKey, ["London", "Paris"]) &&
                JSON.stringify(readArray(arrayTestKey))
                === '["London","Paris"]'
        );

        test(
            "Reject object",
            () => writeJSON(arrayTestKey, { city: "London" }) &&
                JSON.stringify(readArray(arrayTestKey)) === "[]"
        );

        test(
            "Reject string",
            () => writeJSON(arrayTestKey, "London") &&
                JSON.stringify(readArray(arrayTestKey)) === "[]"
        );

        test(
            "Reject number",
            () => writeJSON(arrayTestKey, 123) &&
                JSON.stringify(readArray(arrayTestKey)) === "[]"
        );

        test(
            "Reject null",
            () => writeJSON(arrayTestKey, null) &&
                JSON.stringify(readArray(arrayTestKey)) === "[]"
        );

        test(
            "Missing array fallback",
            () => JSON.stringify(
                readArray(arrayTestKey + "_missing")
            ) === "[]"
        );

    } finally {

        cleanupTestKey("localStorage", arrayTestKey);

    }


    // ========================================
    // OBJECT VALIDATION TESTS
    // ========================================

    const objectTestKey = testKey + "_object";

    try {

        const testSettings = {
            theme: "dark",
            animations: true
        };

        test(
            "Valid object",
            () => writeJSON(objectTestKey, testSettings) &&
                JSON.stringify(readObject(objectTestKey))
                === JSON.stringify(testSettings)
        );

        test(
            "Reject array as object",
            () => writeJSON(objectTestKey, ["London"]) &&
                JSON.stringify(readObject(objectTestKey)) === "{}"
        );

        test(
            "Reject string as object",
            () => writeJSON(objectTestKey, "London") &&
                JSON.stringify(readObject(objectTestKey)) === "{}"
        );

        test(
            "Reject number as object",
            () => writeJSON(objectTestKey, 123) &&
                JSON.stringify(readObject(objectTestKey)) === "{}"
        );

        test(
            "Reject null as object",
            () => writeJSON(objectTestKey, null) &&
                JSON.stringify(readObject(objectTestKey)) === "{}"
        );

        test(
            "Missing object fallback",
            () => JSON.stringify(
                readObject(objectTestKey + "_missing")
            ) === "{}"
        );

    } finally {

        cleanupTestKey("localStorage", objectTestKey);

    }


    // ========================================
    // LANGUAGE VALIDATION TESTS
    // ========================================

    test(
        "English language",
        () => validateLanguage("en") === "en"
    );

    test(
        "Dutch language",
        () => validateLanguage("nl") === "nl"
    );

    test(
        "Ukrainian language",
        () => validateLanguage("uk") === "uk"
    );

    test(
        "Russian language",
        () => validateLanguage("ru") === "ru"
    );

    test(
        "Reject unsupported language",
        () => validateLanguage("unknown") === "en"
    );

    test(
        "Reject empty language",
        () => validateLanguage("") === "en"
    );

    test(
        "Reject null language",
        () => validateLanguage(null) === "en"
    );

    test(
        "Reject numeric language",
        () => validateLanguage(123) === "en"
    );


    // ========================================
    // SESSION STORAGE TESTS
    // ========================================

    const sessionTestKey = testKey + "_session";

    try {

        test(
            "Write session data",
            () => writeSession(sessionTestKey, "Protocol Zero")
        );

        test(
            "Read session data",
            () => readSession(sessionTestKey) === "Protocol Zero"
        );

        test(
            "Missing session fallback",
            () => readSession(
                sessionTestKey + "_missing",
                "default"
            ) === "default"
        );

        test(
            "Overwrite session data",
            () => writeSession(sessionTestKey, "Updated") &&
                readSession(sessionTestKey) === "Updated"
        );

        test(
            "Storage isolation",
            () => writeStorage(sessionTestKey, "Permanent") &&
                writeSession(sessionTestKey, "Temporary") &&
                readStorage(sessionTestKey) === "Permanent" &&
                readSession(sessionTestKey) === "Temporary"
        );

        test(
            "Empty session value",
            () => writeSession(sessionTestKey, "") &&
                readSession(sessionTestKey, "default") === ""
        );

    } finally {

        cleanupTestKey("sessionStorage", sessionTestKey);
        cleanupTestKey("localStorage", sessionTestKey);

    }


    // ========================================
    // ERROR HANDLING TESTS
    // ========================================

    const errorTestKey = testKey + "_error";

    try {

        test(
            "Prepare original data",
            () => writeJSON(errorTestKey, { status: "original" })
        );

        test(
            "Reject undefined JSON",
            () => writeJSON(errorTestKey, undefined) === false
        );

        test(
            "Preserve data after undefined",
            () => readStorage(errorTestKey)
                === '{"status":"original"}'
        );

        const circularObject = {};

        circularObject.self = circularObject;

        test(
            "Reject circular object",
            () => writeJSON(errorTestKey, circularObject) === false
        );

        test(
            "Preserve data after circular object",
            () => readStorage(errorTestKey)
                === '{"status":"original"}'
        );

        test(
            "Reject BigInt JSON",
            () => writeJSON(errorTestKey, 123n) === false
        );

        test(
            "Preserve data after BigInt",
            () => readStorage(errorTestKey)
                === '{"status":"original"}'
        );

    } finally {

        cleanupTestKey("localStorage", errorTestKey);

    }


    // ========================================
    // DATA INTEGRITY TESTS
    // ========================================

    const integrityTestKey = testKey + "_integrity";

    try {

        test(
            "Preserve empty string",
            () => writeStorage(integrityTestKey, "") &&
                readStorage(integrityTestKey, "default") === ""
        );

        test(
            "Preserve zero",
            () => writeJSON(integrityTestKey, 0) &&
                readJSON(integrityTestKey, 100) === 0
        );

        test(
            "Preserve false",
            () => writeJSON(integrityTestKey, false) &&
                readJSON(integrityTestKey, true) === false
        );

        test(
            "Preserve JSON null",
            () => writeJSON(integrityTestKey, null) &&
                readJSON(integrityTestKey, "default") === null
        );

        test(
            "Preserve Unicode",
            () => writeStorage(
                integrityTestKey,
                "Hello | Привет | Привіт | 🌍"
            ) &&
                readStorage(integrityTestKey)
                === "Hello | Привет | Привіт | 🌍"
        );

        test(
            "Stored data independence",
            () => {

                const originalData = {
                    cities: ["London", "Paris"]
                };

                const saved = writeJSON(
                    integrityTestKey,
                    originalData
                );

                originalData.cities.push("Rotterdam");

                return saved &&
                    JSON.stringify(readJSON(integrityTestKey))
                    === '{"cities":["London","Paris"]}';
            }
        );

    } finally {

        cleanupTestKey("localStorage", integrityTestKey);

    }


    // ========================================
    // STORAGE ACCESS ERROR TESTS
    // ========================================

    const originalGetItem = Storage.prototype.getItem;
    const originalSetItem = Storage.prototype.setItem;

    const accessTestKey = testKey + "_access";

    try {

        Storage.prototype.getItem = function () {

            throw new DOMException(
                "Simulated access error",
                "SecurityError"
            );
        };

        test(
            "Handle localStorage read error",
            () => readStorage(accessTestKey, "fallback")
                === "fallback"
        );

        test(
            "Handle sessionStorage read error",
            () => readSession(accessTestKey, "fallback")
                === "fallback"
        );

        Storage.prototype.setItem = function () {

            throw new DOMException(
                "Simulated quota error",
                "QuotaExceededError"
            );
        };

        test(
            "Handle localStorage write error",
            () => writeStorage(accessTestKey, "test") === false
        );

        test(
            "Handle sessionStorage write error",
            () => writeSession(accessTestKey, "test") === false
        );

        test(
            "Handle JSON storage write error",
            () => writeJSON(accessTestKey, { test: true }) === false
        );

    } finally {

        Storage.prototype.getItem = originalGetItem;
        Storage.prototype.setItem = originalSetItem;

    }


    // ========================================
    // FALLBACK VALIDATION TESTS
    // ========================================

    const fallbackTestKey = testKey + "_fallback";

    test(
        "Reject invalid array fallback",
        () => JSON.stringify(
            readArray(fallbackTestKey, "invalid")
        ) === "[]"
    );

    test(
        "Reject invalid object fallback",
        () => JSON.stringify(
            readObject(fallbackTestKey, [])
        ) === "{}"
    );

    test(
        "Preserve valid array fallback",
        () => JSON.stringify(
            readArray(fallbackTestKey, ["London"])
        ) === '["London"]'
    );

    test(
        "Preserve valid object fallback",
        () => JSON.stringify(
            readObject(fallbackTestKey, { theme: "dark" })
        ) === '{"theme":"dark"}'
    );


    // ========================================
    // PUBLIC INTERFACE TESTS
    // ========================================

    test(
        "Storage interface exists",
        () => typeof ExploreWorldStorage === "object"
    );

    test(
        "Storage interface is frozen",
        () => Object.isFrozen(ExploreWorldStorage)
    );

    test(
        "Storage interface contains all methods",
        () => Object.keys(ExploreWorldStorage).length === 13 &&
            [
                "readStorage",
                "writeStorage",
                "removeStorage",
                "readJSON",
                "writeJSON",
                "readArray",
                "readStringArray",
                "readObject",
                "validateLanguage",
                "readLanguage",
                "readSession",
                "writeSession",
                "removeSession"
            ].every(name =>
                Object.prototype.hasOwnProperty.call(
                    ExploreWorldStorage,
                    name
                ) &&
                typeof ExploreWorldStorage[name] === "function"
            )
    );

    test(
        "Storage interface language validation",
        () => ExploreWorldStorage.validateLanguage("nl") === "nl"
    );


    // ========================================
    // NAMESPACE ISOLATION TESTS
    // ========================================

    test(
        "No global readStorage function",
        () => typeof window.readStorage === "undefined"
    );

    test(
        "No global writeStorage function",
        () => typeof window.writeStorage === "undefined"
    );

    test(
        "No global readJSON function",
        () => typeof window.readJSON === "undefined"
    );

    test(
        "No global writeJSON function",
        () => typeof window.writeJSON === "undefined"
    );

    test(
        "No global readSession function",
        () => typeof window.readSession === "undefined"
    );

    test(
        "No global writeSession function",
        () => typeof window.writeSession === "undefined"
    );

    test(
        "Public interface remains accessible",
        () => typeof ExploreWorldStorage.readStorage === "function" &&
            [
                "readArray",
                "readStringArray",
                "readObject",
                "validateLanguage",
                "readLanguage"
            ].every(name =>
                typeof window[name] === "undefined"
            )
    );


    // ========================================
    // SERIALIZATION INTEGRITY TESTS
    // ========================================

    const serializationTestKey = testKey + "_serialization";

    try {

        test(
            "Prepare serialization data",
            () => writeJSON(
                serializationTestKey,
                { status: "original" }
            )
        );

        test(
            "Reject NaN",
            () => writeJSON(serializationTestKey, NaN) === false
        );

        test(
            "Reject Infinity",
            () => writeJSON(serializationTestKey, Infinity) === false
        );

        test(
            "Reject negative Infinity",
            () => writeJSON(serializationTestKey, -Infinity) === false
        );

        test(
            "Reject nested undefined",
            () => writeJSON(serializationTestKey, {
                city: undefined
            }) === false
        );

        test(
            "Reject undefined array item",
            () => writeJSON(
                serializationTestKey,
                [undefined]
            ) === false
        );

        test(
            "Reject nested function",
            () => writeJSON(serializationTestKey, {
                action: () => true
            }) === false
        );

        test(
            "Reject symbol value",
            () => writeJSON(
                serializationTestKey,
                Symbol("test")
            ) === false
        );

        test(
            "Preserve original serialized data",
            () => readStorage(serializationTestKey)
                === '{"status":"original"}'
        );

    } finally {

        cleanupTestKey("localStorage", serializationTestKey);

    }


    // ========================================
    // STRING ARRAY VALIDATION TESTS
    // ========================================

    const schemaTestKey = testKey + "_schema";

    try {

        test(
            "Accept valid string array",
            () => writeJSON(schemaTestKey, ["London", "Paris"]) &&
                JSON.stringify(readStringArray(schemaTestKey))
                === '["London","Paris"]'
        );

        test(
            "Reject mixed array",
            () => writeJSON(schemaTestKey, ["London", 123]) &&
                JSON.stringify(readStringArray(schemaTestKey))
                === "[]"
        );

        test(
            "Reject null array item",
            () => writeJSON(schemaTestKey, ["London", null]) &&
                JSON.stringify(readStringArray(schemaTestKey))
                === "[]"
        );

        test(
            "Reject nested object",
            () => writeJSON(schemaTestKey, [{ city: "London" }]) &&
                JSON.stringify(readStringArray(schemaTestKey))
                === "[]"
        );

        test(
            "Accept empty array",
            () => writeJSON(schemaTestKey, []) &&
                JSON.stringify(readStringArray(schemaTestKey))
                === "[]"
        );

        test(
            "Preserve valid string array fallback",
            () => JSON.stringify(
                readStringArray(
                    schemaTestKey + "_missing",
                    ["Rotterdam"]
                )
            ) === '["Rotterdam"]'
        );

        test(
            "Reject invalid string array fallback",
            () => JSON.stringify(
                readStringArray(
                    schemaTestKey + "_missing",
                    [123, null]
                )
            ) === "[]"
        );

        test(
            "Preserve original invalid array",
            () => writeJSON(schemaTestKey, ["London", 123]) &&
                JSON.stringify(readStringArray(schemaTestKey))
                === "[]" &&
                readStorage(schemaTestKey) === '["London",123]'
        );

    } finally {

        cleanupTestKey("localStorage", schemaTestKey);

    }


    // ========================================
    // LANGUAGE INTEGRATION TESTS
    // ========================================

    const languageTestKey = testKey + "_language";

    try {

        test(
            "Read stored English",
            () => writeStorage(languageTestKey, "en") &&
                readLanguage(languageTestKey) === "en"
        );

        test(
            "Read stored Dutch",
            () => writeStorage(languageTestKey, "nl") &&
                readLanguage(languageTestKey) === "nl"
        );

        test(
            "Read stored Ukrainian",
            () => writeStorage(languageTestKey, "uk") &&
                readLanguage(languageTestKey) === "uk"
        );

        test(
            "Read stored Russian",
            () => writeStorage(languageTestKey, "ru") &&
                readLanguage(languageTestKey) === "ru"
        );

        test(
            "Reject invalid stored language",
            () => writeStorage(languageTestKey, "unknown") &&
                readLanguage(languageTestKey) === "en"
        );

        test(
            "Missing language fallback",
            () => readLanguage(languageTestKey + "_missing")
                === "en"
        );

        test(
            "Preserve original invalid language",
            () => readStorage(languageTestKey) === "unknown"
        );

    } finally {

        cleanupTestKey("localStorage", languageTestKey);

    }


    // ========================================
    // TEST ENGINE RELIABILITY
    // ========================================

    test(
        "Accept successful callback",
        () => true
    );

    let callbackExecutionCount = 0;

    test(
        "Execute callback",
        () => {

            callbackExecutionCount++;

            return true;
        }
    );

    test(
        "Callback executed exactly once",
        () => callbackExecutionCount === 1
    );

    test(
        "Callback storage integration",
        () => readLanguage(testKey + "_missing") === "en"
    );


    // ========================================
    // EXPECTED EXCEPTION TEST
    // ========================================

    const controlledError = new Error(
        "Controlled test exception"
    );

    const passedBefore = passedTests;
    const failedBefore = failedTests;

    test(
        "Test Engine catches exceptions",
        () => {
            throw controlledError;
        },
        {
            expectedError: controlledError
        }
    );

    test(
        "Execution continues after exception",
        () => passedTests === passedBefore + 1 &&
            failedTests === failedBefore
    );

    // ========================================
    // REMOVAL SECURITY TESTS
    // ========================================

    const removalKey = testKey + "_removal";
    const protectedKey = testKey + "_protected";

    try {

        test(
            "Prepare removal test data",
            () =>
                writeStorage(removalKey, "Local") &&
                writeSession(removalKey, "Session") &&
                writeStorage(protectedKey, "Protected Local") &&
                writeSession(protectedKey, "Protected Session")
        );

        test(
            "Remove localStorage item",
            () => removeStorage(removalKey) === true
        );

        test(
            "Verify localStorage item removed",
            () => readStorage(removalKey) === null
        );

        test(
            "Preserve unrelated localStorage data",
            () => readStorage(protectedKey) === "Protected Local"
        );

        test(
            "Preserve session after local removal",
            () => readSession(removalKey) === "Session"
        );

        test(
            "Remove missing localStorage item",
            () => removeStorage(removalKey) === true
        );

        test(
            "Remove sessionStorage item",
            () => removeSession(removalKey) === true
        );

        test(
            "Verify sessionStorage item removed",
            () => readSession(removalKey) === null
        );

        test(
            "Preserve unrelated sessionStorage data",
            () => readSession(protectedKey) === "Protected Session"
        );

        test(
            "Remove missing sessionStorage item",
            () => removeSession(removalKey) === true
        );

        // Simulate storage removal errors

        const originalRemoveItem = Storage.prototype.removeItem;

        try {

            Storage.prototype.removeItem = function () {

                throw new DOMException(
                    "Simulated removal error",
                    "SecurityError"
                );
            };

            test(
                "Handle localStorage removal error",
                () =>
                    removeStorage(protectedKey) === false &&
                    readStorage(protectedKey) === "Protected Local"
            );

            test(
                "Handle sessionStorage removal error",
                () =>
                    removeSession(protectedKey) === false &&
                    readSession(protectedKey) === "Protected Session"
            );

        } finally {

            Storage.prototype.removeItem = originalRemoveItem;
        }

    } finally {

        cleanupTestKey("localStorage", removalKey);
        cleanupTestKey("localStorage", protectedKey);

        cleanupTestKey("sessionStorage", removalKey);
        cleanupTestKey("sessionStorage", protectedKey);
    }


    // ========================================
    // TEST SUMMARY
    // ========================================

    console.log("Passed:", passedTests);
    console.log("Failed:", failedTests);

})();