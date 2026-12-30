(() => {
    "use strict";

    const player = document.getElementById("holidayAudioPlayer");

    if (!player) return;

    const audio = document.getElementById("holidayAudio");
    const trackName = document.getElementById("holidayTrackName");
    const playButton = document.getElementById("holidayPlay");
    const previousButton = document.getElementById("holidayPrevious");
    const nextButton = document.getElementById("holidayNext");
    const volumeInput = document.getElementById("holidayVolume");

    if (
        !audio ||
        !trackName ||
        !playButton ||
        !previousButton ||
        !nextButton ||
        !volumeInput
    ) return;

    // HOLIDAY EVENT PERIOD

    const START_DATE = new Date(2026, 11, 23).getTime();
    const END_DATE = new Date(2027, 0, 14).getTime();

    function isHolidayActive() {

        const now = Date.now();

        return (
            now >= START_DATE &&
            now < END_DATE &&
            document.documentElement.classList.contains(
                "holiday-active"
            )
        );
    }

    // HOLIDAY PLAYLIST

    const playlist = Object.freeze([
        {
            title: "Silent Night",
            src: "audio/silent-night.mp3"
        },
        {
            title: "Jingle Bells 3",
            src: "audio/jingle-bells.mp3"
        },
        {
            title: "We Wish You a Merry Christmas",
            src: "audio/merry-christmas.mp3"
        }
    ]);

    let currentTrack = 0;
    let loadedTrack = -1;

    audio.volume = 0.25;

    // PLAYER INTERFACE

    function updateInterface() {

        trackName.textContent =
            playlist[currentTrack].title;

        playButton.classList.toggle(
            "is-playing",
            !audio.paused
        );

        playButton.setAttribute(
            "aria-label",
            t(audio.paused ? "audio.play" : "audio.pause")
        );
        previousButton.setAttribute(
            "aria-label",
            t("audio.previous")
        );

        nextButton.setAttribute(
            "aria-label",
            t("audio.next")
        );

        player.setAttribute(
            "aria-label",
            t("audio.label")
        );
    }
    // LAZY AUDIO LOADING

    function loadTrack() {
        if (loadedTrack === currentTrack) return;

        audio.src = playlist[currentTrack].src;
        loadedTrack = currentTrack;
    }

    // PLAYBACK

    async function playTrack() {
        if (!isHolidayActive()) return;

        loadTrack();

        try {
            await audio.play();
        } catch (error) {
            if (error.name !== "AbortError") {
                console.warn(
                    "Holiday Audio: playback unavailable."
                );
            }
        }

        updateInterface();
    }

    function pauseTrack() {
        audio.pause();
        updateInterface();
    }

    function changeTrack(direction) {
        const wasPlaying = !audio.paused;

        audio.pause();

        currentTrack =
            (currentTrack + direction + playlist.length)
            % playlist.length;

        audio.removeAttribute("src");
        audio.load();

        loadedTrack = -1;

        updateInterface();

        if (wasPlaying) {
            playTrack();
        }
    }

    // PLAYER CONTROLS

    playButton.addEventListener("click", () => {
        if (audio.paused) {
            playTrack();
        } else {
            pauseTrack();
        }
    });

    previousButton.addEventListener("click", () => {
        changeTrack(-1);
    });

    nextButton.addEventListener("click", () => {
        changeTrack(1);
    });

    // VOLUME CONTROL

    volumeInput.addEventListener("input", () => {
        const value = Number(volumeInput.value);

        if (!Number.isFinite(value)) return;

        audio.volume =
            Math.min(1, Math.max(0, value / 100));
    });

    // AUTOMATIC NEXT TRACK

    audio.addEventListener("ended", () => {
        changeTrack(1);
        playTrack();
    });

    audio.addEventListener("play", updateInterface);
    audio.addEventListener("pause", updateInterface);

    audio.addEventListener("error", () => {
        console.warn("Holiday Audio: track unavailable.");
        updateInterface();
    });

    // AUTOMATIC EVENT EXPIRATION

    const eventTimer = setInterval(() => {
        if (!isHolidayActive()) {
            audio.pause();
            audio.removeAttribute("src");
            audio.load();

            player.hidden = true;

            const musicToggle = document.querySelector(
                ".holiday-music-toggle"
            );

            if (musicToggle) {
                musicToggle.hidden = true;
                musicToggle.setAttribute("aria-expanded", "false");
            }

            clearInterval(eventTimer);
        }
    }, 60000);

    // INITIALIZATION

    // ========================================
    // MOBILE MENU INTEGRATION
    // ========================================

    const mobileScreen = window.matchMedia(
        "(max-width: 600px)"
    );

    const originalPosition = document.createComment(
        "Holiday Audio Position"
    );

    player.parentNode.insertBefore(
        originalPosition,
        player
    );

    function initializeMobileAudio() {

        const navLinks = document.querySelector(
            "#headerContainer #navLinks"
        );

        if (!navLinks) return false;

        const musicToggle = document.createElement("button");

        musicToggle.type = "button";
        musicToggle.className = "holiday-music-toggle";
        musicToggle.textContent = t("audio.menu");

        musicToggle.setAttribute(
            "data-i18n",
            "audio.menu"
        );

        musicToggle.setAttribute(
            "aria-controls",
            "holidayAudioPlayer"
        );

        musicToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        navLinks.appendChild(musicToggle);

        function updateMobileLayout() {

            player.classList.remove("mobile-visible");

            musicToggle.setAttribute(
                "aria-expanded",
                "false"
            );

            if (mobileScreen.matches) {

                navLinks.appendChild(player);

            } else {

                originalPosition.parentNode.insertBefore(
                    player,
                    originalPosition.nextSibling
                );
            }
        }

        musicToggle.addEventListener("click", () => {

            if (!isHolidayActive()) return;

            const isVisible = player.classList.toggle(
                "mobile-visible"
            );

            musicToggle.setAttribute(
                "aria-expanded",
                String(isVisible)
            );
        });

        if (typeof mobileScreen.addEventListener === "function") {

            mobileScreen.addEventListener(
                "change",
                updateMobileLayout
            );

        } else {

            mobileScreen.addListener(updateMobileLayout);
        }

        updateMobileLayout();

        return true;
    }

    if (!initializeMobileAudio()) {

        const headerContainer = document.getElementById(
            "headerContainer"
        );

        if (headerContainer) {

            const observer = new MutationObserver(() => {

                if (initializeMobileAudio()) {

                    observer.disconnect();
                }
            });

            observer.observe(headerContainer, {
                childList: true,
                subtree: true
            });

            setTimeout(() => {
                observer.disconnect();
            }, 10000);
        }
    }

    document.addEventListener(
        "exploreworld:languagechange",
        updateInterface
    );

    updateInterface();
    player.hidden = false;

})();

