const signalDetector = document.getElementById("signal-detector");
const scanBtn = document.getElementById("scan-btn");

const signalProgress = document.getElementById("signal-progress");
const signalPercent = document.getElementById("signal-percent");

const signalStatus = document.getElementById("signal-status");
const signalSource = document.getElementById("signal-source");
const realityStatus = document.getElementById("reality-status");

const signalMessage = document.getElementById("signal-message");
const signalPoint = document.getElementById("signal-point");

const radar = document.querySelector(".radar");

function startSignalScan() {

    let progress = 0;

    scanBtn.disabled = true;
    scanBtn.textContent = "SCANNING...";

    signalStatus.textContent = "SIGNAL: SEARCHING";

    radar.classList.add("scanning");

    const scanInterval = setInterval(() => {

        progress += 1;

        signalProgress.value = progress;
        signalPercent.textContent = `${progress}%`;

        if (progress >= 100) {

            clearInterval(scanInterval);

            radar.classList.remove("scanning");

            signalPoint.hidden = false;

            signalStatus.textContent = "SIGNAL: DETECTED";
            signalSource.textContent = "SOURCE: UNKNOWN";
            realityStatus.textContent = "REALITY: UNSTABLE";

            signalMessage.textContent =
                "WARNING: UNKNOWN SIGNAL DETECTED. " +
                "The Earth is hiding something...";

            scanBtn.textContent = "SIGNAL FOUND";

            console.log("[PZ-019.1] Unknown signal detected.");

            updateProtocolProgress("signalDetected");

            document.dispatchEvent(
                new CustomEvent("pz:signal-detected")
            );
        }

    }, 60);
}

scanBtn.addEventListener("click", startSignalScan);