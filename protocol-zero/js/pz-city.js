// PROTOCOL ZERO — CITY INVESTIGATION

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

    // VERIFY TEMPORARY ACCESS

    const activeCity = sessionStorage.getItem(
        "pzActiveCity"
    );

    const protocolMode = params.get("protocol");

    if (protocolMode !== "zero") {

        sessionStorage.removeItem("pzActiveCity");

        return;
    }

    if (activeCity !== selectedCity) {
        return;
    }

    // CHECK PROTOCOL ZERO PROGRESS

    let savedProgress;

    try {
        savedProgress = JSON.parse(
            localStorage.getItem("protocolZeroProgress")
        );
    } catch (error) {
        return;
    }

    if (!savedProgress || savedProgress.error703 !== true) {
        return;
    }

    // CLASSIFIED CITY FILES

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

    const currentAnomaly = anomalyData[selectedCity];

    console.log(
        "[PZ-CITY] Anomaly detected:",
        selectedCity
    );

    // CLASSIFIED PERSONNEL — FILE 007

    function revealZubastik(container) {

        if (selectedCity !== "New York City") {
            return;
        }

        if (container.querySelector(".pz-personnel")) {
            return;
        }

        const personnel = document.createElement("section");

        personnel.classList.add("pz-personnel");

        personnel.innerHTML = `
            <p>CLASSIFIED PERSONNEL RECORD</p>

            <img
                src="../protocol-zero/assets/zubastik.jpg"
                alt="Zubastik — Senior Software Developer"
                loading="lazy"
            >

            <h2>ZUBASTIK</h2>

            <p>Position: Senior Software Developer</p>
            <p>Location: Manhattan, New York</p>
            <p>Experience: 87 years</p>
            <p>Favorite language: TypeScript</p>
            <p>Weakness: while loops</p>
            <p>Salary: Unlimited fish</p>
            <p>Access level: PROTOCOL ZERO</p>


            <div class="pz-personnel-motto">

            <p>PERSONAL MOTTO</p>

            <h2>NEVER GIVE UP!</h2>

            <p class="pz-personnel-quote">
               Every Senior Developer was once a beginner.
               Keep learning, keep coding, and never give up.
            </p>

            <p class="pz-personnel-author">
               — Zubastik, Senior Software Developer
            </p>

           </div>

     <h3>CONFIDENTIAL — FILE 007</h3>          
`;

        container.appendChild(personnel);

    }

    // CLASSIFIED PERSONNEL — ACCESS BUTTON

    function unlockPersonnelFile(container) {

        if (selectedCity !== "New York City") {
            return;
        }

        if (container.querySelector(".pz-personnel-btn")) {
            return;
        }

        const personnelBtn = document.createElement("button");

        personnelBtn.type = "button";

        personnelBtn.classList.add("pz-personnel-btn");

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

    // CREATE CITY ANOMALY

    const cityContent = document.querySelector(".city-content");

    if (!cityContent) {
        return;
    }

    const anomalySection = document.createElement("section");

    anomalySection.classList.add("pz-city-anomaly");

    anomalySection.innerHTML = `
        <p class="pz-anomaly-code">
            CLASSIFIED — ${currentAnomaly.code}
        </p>

        <h2>${currentAnomaly.title}</h2>

        <p>${currentAnomaly.message}</p>

        <button id="pz-investigate-btn" type="button">
            INVESTIGATE SIGNAL
        </button>
    `;

    cityContent.appendChild(anomalySection);

    // RETURN TO PROTOCOL ZERO

    const returnLink = document.createElement("a");

    returnLink.classList.add("pz-return-link");

    returnLink.href = "../protocol-zero/index.html";

    returnLink.textContent = "RETURN TO PROTOCOL ZERO";

    anomalySection.appendChild(returnLink);

    returnLink.addEventListener("click", () => {

        sessionStorage.removeItem("pzActiveCity");

    });

    const investigateBtn = anomalySection.querySelector(
        "#pz-investigate-btn"
    );

    // RESTORE FRAGMENT PROGRESS

    if (savedProgress[currentAnomaly.progressKey] === true) {

        investigateBtn.disabled = true;

        investigateBtn.textContent =
            "FRAGMENT RECOVERED";

        const completedMessage = document.createElement("p");

        completedMessage.classList.add(
            "pz-completed-message"
        );

        completedMessage.textContent =
            `FRAGMENT ${currentAnomaly.code} ALREADY RECOVERED`;

        anomalySection.appendChild(completedMessage);

        unlockPersonnelFile(anomalySection);

        console.log(
            "[PZ-MEMORY] Fragment restored:",
            currentAnomaly.code
        );

    }

    // START INVESTIGATION

    investigateBtn.addEventListener("click", () => {

        console.log(
            `[PZ-${currentAnomaly.code}] Investigation started.`
        );

        investigateBtn.disabled = true;

        const puzzleSection = document.createElement("div");

        puzzleSection.classList.add("pz-puzzle");

        if (selectedCity === "New York City") {

            puzzleSection.classList.add("pz-code-puzzle");

        }

        puzzleSection.innerHTML = `
            <h3>
                ${selectedCity === "New York City"
                ? "SOURCE CODE TRANSMISSION"
                : "ENCRYPTED TRANSMISSION"}
            </h3>

            <p class="pz-encrypted-message">${currentAnomaly.encryptedMessage}</p>

            <p class="pz-puzzle-hint">
                ${currentAnomaly.hint}
            </p>

            <input
                id="pz-answer"
                type="text"
                placeholder="Enter decrypted message..."
            >

            <button id="pz-decrypt-btn" type="button">
                ${selectedCity === "New York City"
                ? "RESTORE TRANSMISSION"
                : "DECRYPT SIGNAL"}
            </button>

            <p id="pz-puzzle-status" aria-live="polite"></p>
        `;

        anomalySection.appendChild(puzzleSection);

        const answerInput = puzzleSection.querySelector(
            "#pz-answer"
        );

        const decryptBtn = puzzleSection.querySelector(
            "#pz-decrypt-btn"
        );

        const puzzleStatus = puzzleSection.querySelector(
            "#pz-puzzle-status"
        );

        // VERIFY ANSWER

        decryptBtn.addEventListener("click", () => {

            const userAnswer = answerInput.value
                .trim()
                .toUpperCase();

            puzzleStatus.classList.remove(
                "pz-success",
                "pz-error"
            );

            if (userAnswer === currentAnomaly.answer) {

                savedProgress[currentAnomaly.progressKey] = true;

                localStorage.setItem(
                    "protocolZeroProgress",
                    JSON.stringify(savedProgress)
                );

                puzzleStatus.textContent =
                    `FRAGMENT ${currentAnomaly.code} RECOVERED`;

                puzzleStatus.classList.add("pz-success");

                answerInput.disabled = true;
                decryptBtn.disabled = true;

                // UNLOCK OPTIONAL PERSONNEL FILE

                unlockPersonnelFile(anomalySection);

                console.log(
                    "[PZ-CITY] Fragment recovered:",
                    currentAnomaly.code
                );

            } else {

                puzzleStatus.textContent =
                    "ACCESS DENIED — TRY AGAIN";

                puzzleStatus.classList.add("pz-error");

            }

        });

    });

    // AUTOMATIC ANOMALY CLEANUP

    window.addEventListener("pageshow", () => {

        const activeCity = sessionStorage.getItem(
            "pzActiveCity"
        );

        if (activeCity !== selectedCity) {

            anomalySection.remove();

        }

    });

})();