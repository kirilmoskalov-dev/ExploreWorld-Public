"use strict";

// ========================================
// PROTOCOL ZERO — CITY INVESTIGATION
// STORAGE SECURITY INTEGRATION
// ========================================

(() => {

    const params = new URLSearchParams(
        window.location.search
    );

    const selectedCity = params.get("city");

    const anomalyCities = [
        "Rotterdam",
        "New York City"
    ];

    if (!anomalyCities.includes(selectedCity)) {
        return;
    }


    // ========================================
    // VERIFY TEMPORARY ACCESS
    // ========================================

    const activeCity =
        ExploreWorldStorage.readSession(
            "pzActiveCity"
        );

    const protocolMode =
        params.get("protocol");

    if (protocolMode !== "zero") {

        ExploreWorldStorage.removeSession(
            "pzActiveCity"
        );

        return;
    }

    if (activeCity !== selectedCity) {
        return;
    }


    // ========================================
    // CHECK PROTOCOL ZERO PROGRESS
    // ========================================

    const savedProgress =
        loadProtocolProgress();

    if (savedProgress.error703 !== true) {
        return;
    }


    // ========================================
    // CLASSIFIED CITY FILES
    // ========================================

    const anomalyData = {

        "Rotterdam": {

            code: "NL-001",

            title: "THE ORIGIN",

            message: "Every signal has a beginning.",

            progressKey: "rotterdamCompleted",

            encryptedMessage: "RULJLQ",

            hint: "Shift each letter 3 positions backwards.",

            answer: "ORIGIN"
        },

        "New York City": {

            code: "US-002",

            title: "THE FUTURE",

            message: "The future is closer than you think.",

            progressKey: "newYorkCompleted",

            encryptedMessage: `const origin = "Rotterdam";
const destination = "New York";

const future = ["D", "R", "E", "A", "M"];

console.log(future.join(""));`,

            hint: "Enter the output to restore the transmission.",

            answer: "DREAM"
        }
    };

    const currentAnomaly =
        anomalyData[selectedCity];

    console.log(
        "[PZ-CITY] Anomaly detected:",
        selectedCity
    );


    // ========================================
    // CLASSIFIED PERSONNEL — FILE 007
    // ========================================

    function revealZubastik(container) {

        if (selectedCity !== "New York City") {
            return;
        }

        if (container.querySelector(".pz-personnel")) {
            return;
        }

        const personnel =
            document.createElement("section");

        personnel.classList.add("pz-personnel");

        function createTextElement(
            tag,
            text,
            className
        ) {

            const element =
                document.createElement(tag);

            element.textContent = text;

            if (className) {
                element.className = className;
            }

            return element;
        }

        const image =
            document.createElement("img");

        image.src =
            "../protocol-zero/assets/zubastik.jpg";

        image.alt =
            "Zubastik — Senior Software Developer";

        image.loading = "lazy";

        personnel.append(

            createTextElement(
                "p",
                "CLASSIFIED PERSONNEL RECORD"
            ),

            image,

            createTextElement("h2", "ZUBASTIK"),

            createTextElement(
                "p",
                "Position: Senior Software Developer"
            ),

            createTextElement(
                "p",
                "Location: Manhattan, New York"
            ),

            createTextElement(
                "p",
                "Experience: 87 years"
            ),

            createTextElement(
                "p",
                "Favorite language: TypeScript"
            ),

            createTextElement(
                "p",
                "Weakness: while loops"
            ),

            createTextElement(
                "p",
                "Salary: Unlimited fish"
            ),

            createTextElement(
                "p",
                "Access level: PROTOCOL ZERO"
            )
        );

        const motto =
            document.createElement("div");

        motto.className = "pz-personnel-motto";

        motto.append(

            createTextElement(
                "p",
                "PERSONAL MOTTO"
            ),

            createTextElement(
                "h2",
                "NEVER GIVE UP!"
            ),

            createTextElement(
                "p",
                "Every Senior Developer was once a beginner. Keep learning, keep coding, and never give up.",
                "pz-personnel-quote"
            ),

            createTextElement(
                "p",
                "— Zubastik, Senior Software Developer",
                "pz-personnel-author"
            )
        );

        personnel.append(

            motto,

            createTextElement(
                "h3",
                "CONFIDENTIAL — FILE 007"
            )
        );

        container.appendChild(personnel);
    }


    // ========================================
    // CLASSIFIED PERSONNEL — ACCESS BUTTON
    // ========================================

    function unlockPersonnelFile(container) {

        if (selectedCity !== "New York City") {
            return;
        }

        if (container.querySelector(".pz-personnel-btn")) {
            return;
        }

        const personnelBtn =
            document.createElement("button");

        personnelBtn.type = "button";

        personnelBtn.classList.add(
            "pz-personnel-btn"
        );

        personnelBtn.textContent =
            "UNLOCK PERSONNEL FILE 007";

        container.appendChild(personnelBtn);

        personnelBtn.addEventListener("click", () => {

            revealZubastik(container);

            personnelBtn.disabled = true;

            personnelBtn.textContent =
                "PERSONNEL FILE UNLOCKED";

            console.log(
                "[PZ-007] Personnel file unlocked."
            );
        });
    }


    // ========================================
    // CREATE CITY ANOMALY
    // ========================================

    const cityContent =
        document.querySelector(".city-content");

    if (
        !cityContent ||
        cityContent.querySelector(".pz-city-anomaly")
    ) {
        return;
    }

    const anomalySection =
        document.createElement("section");

    anomalySection.classList.add(
        "pz-city-anomaly"
    );

    const anomalyCode =
        document.createElement("p");

    anomalyCode.className =
        "pz-anomaly-code";

    anomalyCode.textContent =
        `CLASSIFIED — ${currentAnomaly.code}`;

    const anomalyTitle =
        document.createElement("h2");

    anomalyTitle.textContent =
        currentAnomaly.title;

    const anomalyMessage =
        document.createElement("p");

    anomalyMessage.textContent =
        currentAnomaly.message;

    const investigateBtn =
        document.createElement("button");

    investigateBtn.id =
        "pz-investigate-btn";

    investigateBtn.type = "button";

    investigateBtn.textContent =
        "INVESTIGATE SIGNAL";

    anomalySection.append(

        anomalyCode,

        anomalyTitle,

        anomalyMessage,

        investigateBtn
    );

    cityContent.appendChild(
        anomalySection
    );


    // ========================================
    // RETURN TO PROTOCOL ZERO
    // ========================================

    const returnLink =
        document.createElement("a");

    returnLink.classList.add(
        "pz-return-link"
    );

    returnLink.href =
        "../protocol-zero/index.html";

    returnLink.textContent =
        "RETURN TO PROTOCOL ZERO";

    anomalySection.appendChild(returnLink);

    returnLink.addEventListener("click", () => {

        ExploreWorldStorage.removeSession(
            "pzActiveCity"
        );

    });


    // ========================================
    // RESTORE FRAGMENT PROGRESS
    // ========================================

    if (
        savedProgress[currentAnomaly.progressKey] === true
    ) {

        investigateBtn.disabled = true;

        investigateBtn.textContent =
            "FRAGMENT RECOVERED";

        const completedMessage =
            document.createElement("p");

        completedMessage.classList.add(
            "pz-completed-message"
        );

        completedMessage.textContent =
            `FRAGMENT ${currentAnomaly.code} ALREADY RECOVERED`;

        anomalySection.appendChild(
            completedMessage
        );

        unlockPersonnelFile(anomalySection);

        console.log(
            "[PZ-MEMORY] Fragment restored:",
            currentAnomaly.code
        );
    }


    // ========================================
    // START INVESTIGATION
    // ========================================

    investigateBtn.addEventListener("click", () => {

        console.log(
            `[PZ-${currentAnomaly.code}] Investigation started.`
        );

        investigateBtn.disabled = true;

        const puzzleSection =
            document.createElement("div");

        puzzleSection.classList.add("pz-puzzle");

        if (selectedCity === "New York City") {

            puzzleSection.classList.add(
                "pz-code-puzzle"
            );
        }

        const puzzleTitle =
            document.createElement("h3");

        puzzleTitle.textContent =
            selectedCity === "New York City"

                ? "SOURCE CODE TRANSMISSION"

                : "ENCRYPTED TRANSMISSION";

        const encryptedMessage =
            document.createElement("p");

        encryptedMessage.className =
            "pz-encrypted-message";

        encryptedMessage.textContent =
            currentAnomaly.encryptedMessage;

        const puzzleHint =
            document.createElement("p");

        puzzleHint.className =
            "pz-puzzle-hint";

        puzzleHint.textContent =
            currentAnomaly.hint;

        const answerInput =
            document.createElement("input");

        answerInput.id = "pz-answer";

        answerInput.type = "text";

        answerInput.placeholder =
            "Enter decrypted message...";

        const decryptBtn =
            document.createElement("button");

        decryptBtn.id = "pz-decrypt-btn";

        decryptBtn.type = "button";

        decryptBtn.textContent =
            selectedCity === "New York City"

                ? "RESTORE TRANSMISSION"

                : "DECRYPT SIGNAL";

        const puzzleStatus =
            document.createElement("p");

        puzzleStatus.id =
            "pz-puzzle-status";

        puzzleStatus.setAttribute(
            "aria-live",
            "polite"
        );

        puzzleSection.append(

            puzzleTitle,

            encryptedMessage,

            puzzleHint,

            answerInput,

            decryptBtn,

            puzzleStatus
        );

        anomalySection.appendChild(
            puzzleSection
        );


        // ========================================
        // VERIFY ANSWER
        // ========================================

        decryptBtn.addEventListener("click", () => {

            const userAnswer =
                answerInput.value
                    .trim()
                    .toUpperCase();

            puzzleStatus.classList.remove(

                "pz-success",

                "pz-error"
            );

            if (userAnswer === currentAnomaly.answer) {

                const saved =
                    updateProtocolProgress(
                        currentAnomaly.progressKey
                    );

                if (!saved) {

                    puzzleStatus.textContent =
                        "MEMORY ERROR — PLEASE TRY AGAIN";

                    puzzleStatus.classList.add(
                        "pz-error"
                    );

                    return;
                }

                puzzleStatus.textContent =
                    `FRAGMENT ${currentAnomaly.code} RECOVERED`;

                puzzleStatus.classList.add(
                    "pz-success"
                );

                answerInput.disabled = true;

                decryptBtn.disabled = true;

                unlockPersonnelFile(
                    anomalySection
                );

                console.log(
                    "[PZ-CITY] Fragment recovered:",
                    currentAnomaly.code
                );

            } else {

                puzzleStatus.textContent =
                    "ACCESS DENIED — TRY AGAIN";

                puzzleStatus.classList.add(
                    "pz-error"
                );
            }
        });
    });


    // ========================================
    // AUTOMATIC ANOMALY CLEANUP
    // ========================================

    window.addEventListener("pageshow", () => {

        const activeCity =
            ExploreWorldStorage.readSession(
                "pzActiveCity"
            );

        if (activeCity !== selectedCity) {

            anomalySection.remove();
        }
    });

})();