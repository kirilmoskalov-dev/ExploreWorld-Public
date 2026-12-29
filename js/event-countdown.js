/* ========================================
   EXPLOREWORLD — MYSTERY EVENT ENGINE
======================================== */

(() => {
    "use strict";

    const countdown = document.getElementById("mysteryCountdown");

    if (!countdown) return;

    const EVENT_DATE = new Date(
        "2027-01-23T12:00:00+01:00"
    ).getTime();

    const DAY = 86400000;

    const elements = {
        days: document.getElementById("mysteryDays"),
        hours: document.getElementById("mysteryHours"),
        minutes: document.getElementById("mysteryMinutes"),
        seconds: document.getElementById("mysterySeconds"),
        clueLabel: document.getElementById("mysteryClueLabel"),
        clueText: document.getElementById("mysteryClueText")
    };

    if (Object.values(elements).some(element => !element)) {
        return;
    }

    /* AUTOMATIC CLUE ENGINE */

    const clues = [
        {
            days: 1,
            id: "006",
            key: "mystery.clue6",
            text: "Tomorrow, the mystery ends."
        },
        {
            days: 5,
            id: "005",
            key: "mystery.clue5",
            text: "The lights never truly go out."
        },
        {
            days: 10,
            id: "004",
            key: "mystery.clue4",
            text: "Five pieces. One extraordinary destination."
        },
        {
            days: 15,
            id: "003",
            key: "mystery.clue3",
            text: "Look beyond the skyline."
        },
        {
            days: 20,
            id: "002",
            key: "mystery.clue2",
            text: "A place where cultures meet."
        },
        {
            days: Infinity,
            id: "001",
            key: "mystery.clue1",
            text: "Millions of stories begin here."
        }
    ];

    let activeClue = null;
    let timerId = null;

    function updateClue(remaining, force = false) {
        const days = Math.ceil(remaining / DAY);

        const clue = clues.find(
            item => days <= item.days
        );

        if (!clue || (!force && activeClue === clue.id)) {
            return;
        }

        activeClue = clue.id;

        const clueLabel = typeof t === "function"
            ? t("mystery.clueLabel")
            : "CLUE";

        elements.clueLabel.textContent =
            `${clueLabel} #${clue.id}`;
        elements.clueText.dataset.i18n = clue.key;

        const translated = typeof t === "function"
            ? t(clue.key)
            : null;

        elements.clueText.textContent =
            translated && translated !== clue.key
                ? translated
                : clue.text;
    }

    /* COUNTDOWN ENGINE */

    function formatNumber(value) {
        return String(value).padStart(2, "0");
    }

    function updateCountdown() {
        const remaining = Math.max(
            0,
            EVENT_DATE - Date.now()
        );

        const totalSeconds = Math.ceil(remaining / 1000);

        const days = Math.floor(totalSeconds / 86400);

        const hours = Math.floor(
            (totalSeconds % 86400) / 3600
        );

        const minutes = Math.floor(
            (totalSeconds % 3600) / 60
        );

        const seconds = totalSeconds % 60;

        elements.days.textContent = formatNumber(days);
        elements.hours.textContent = formatNumber(hours);
        elements.minutes.textContent = formatNumber(minutes);
        elements.seconds.textContent = formatNumber(seconds);

        if (remaining === 0) {
            countdown.hidden = true;

            clearInterval(timerId);
            timerId = null;

            return;
        }

        updateClue(remaining);

        countdown.hidden = false;
    }

    /* LANGUAGE INTEGRATION */

    document.addEventListener(
        "exploreworld:languagechange",
        () => {
            const remaining = EVENT_DATE - Date.now();

            if (remaining > 0) {
                updateClue(remaining, true);
            }
        }
    );

    /* INITIALIZATION */
     
     updateCountdown();

    if (Date.now() < EVENT_DATE) {
        timerId = setInterval(updateCountdown, 1000);
    }

})();