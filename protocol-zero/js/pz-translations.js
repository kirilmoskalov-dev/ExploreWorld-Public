"use strict";

// PROTOCOL ZERO — LOCALIZATION

const pzLanguages = ["en", "nl", "uk", "ru"];

const pzLanguage =
    ExploreWorldStorage.readLanguage();

const pzLanguageIndex =
    pzLanguages.indexOf(pzLanguage);

document.documentElement.lang = pzLanguage;
document.documentElement.lang = pzLanguage;


// TRANSLATION DICTIONARY

const pzTranslations = {

    classified: [
        "CLASSIFIED — FILE 020",
        "VERTROUWELIJK — DOSSIER 020",
        "ЗАСЕКРЕЧЕНО — ФАЙЛ 020",
        "ЗАСЕКРЕЧЕНО — ФАЙЛ 020"
    ],

    connected: [
        "● CONNECTED",
        "● VERBONDEN",
        "● ПІДКЛЮЧЕНО",
        "● ПОДКЛЮЧЕНО"
    ],

    transmissionReceived: [
        "[ TRANSMISSION RECEIVED ]",
        "[ TRANSMISSIE ONTVANGEN ]",
        "[ СИГНАЛ ОТРИМАНО ]",
        "[ СИГНАЛ ПОЛУЧЕН ]"
    ],

    chapterTwo: [
        "CHAPTER II — BEYOND THE SKY",
        "HOOFDSTUK II — VOORBIJ DE HEMEL",
        "РОЗДІЛ II — ЗА МЕЖАМИ НЕБА",
        "ГЛАВА II — ЗА ПРЕДЕЛАМИ НЕБА"
    ],

    comingSoon: [
        "COMING SOON",
        "BINNENKORT",
        "НЕЗАБАРОМ",
        "СКОРО"
    ],

    nextTransmission: [
        "NEXT TRANSMISSION IN",
        "VOLGENDE TRANSMISSIE OVER",
        "НАСТУПНИЙ СИГНАЛ ЧЕРЕЗ",
        "СЛЕДУЮЩИЙ СИГНАЛ ЧЕРЕЗ"
    ],

    days: ["DAYS", "DAGEN", "ДНІ", "ДНИ"],

    hours: ["HOURS", "UREN", "ГОДИНИ", "ЧАСЫ"],

    minutes: ["MINUTES", "MINUTEN", "ХВИЛИНИ", "МИНУТЫ"],

    seconds: ["SECONDS", "SECONDEN", "СЕКУНДИ", "СЕКУНДЫ"],

    date: [
        "09 DECEMBER 2027 — 00:00 CET",
        "09 DECEMBER 2027 — 00:00 CET",
        "09 ГРУДНЯ 2027 — 00:00 CET",
        "09 ДЕКАБРЯ 2027 — 00:00 CET"
    ],

    fragmentsRecovered: [
        "[OK] REALITY FRAGMENTS RECOVERED",
        "[OK] REALITEITSFRAGMENTEN HERSTELD",
        "[OK] ФРАГМЕНТИ РЕАЛЬНОСТІ ВІДНОВЛЕНО",
        "[OK] ФРАГМЕНТЫ РЕАЛЬНОСТИ ВОССТАНОВЛЕНЫ"
    ],

    connectionEstablished: [
        "[OK] CONNECTION ESTABLISHED",
        "[OK] VERBINDING TOT STAND GEBRACHT",
        "[OK] З'ЄДНАННЯ ВСТАНОВЛЕНО",
        "[OK] СОЕДИНЕНИЕ УСТАНОВЛЕНО"
    ],

    worldDiscovered: [
        "[INFO] NEW WORLD DISCOVERED",
        "[INFO] NIEUWE WERELD ONTDEKT",
        "[INFO] НОВИЙ СВІТ ВІДКРИТО",
        "[INFO] ОБНАРУЖЕН НОВЫЙ МИР"
    ],

    waiting: [
        "[WAITING] NEXT TRANSMISSION...",
        "[WACHTEN] VOLGENDE TRANSMISSIE...",
        "[ОЧІКУВАННЯ] НАСТУПНИЙ СИГНАЛ...",
        "[ОЖИДАНИЕ] СЛЕДУЮЩИЙ СИГНАЛ..."
    ],

    storyOne: [
        "You thought Earth was the entire story.",
        "Je dacht dat de aarde het hele verhaal was.",
        "Ти думав, що Земля — це вся історія.",
        "Ты думал, что Земля — это вся история."
    ],

    storyTwo: [
        "You were wrong.",
        "Je had het mis.",
        "Ти помилявся.",
        "Ты ошибался."
    ],

    storyThree: [
        "The universe is waiting.",
        "Het universum wacht.",
        "Всесвіт чекає.",
        "Вселенная ждёт."
    ],

    returnProtocol: [
        "RETURN TO PROTOCOL ZERO",
        "TERUG NAAR PROTOCOL ZERO",
        "ПОВЕРНУТИСЯ ДО PROTOCOL ZERO",
        "ВЕРНУТЬСЯ В PROTOCOL ZERO"
    ],

    transmissionOpen: [
        "TRANSMISSION WINDOW OPEN",
        "TRANSMISSIEVENSTER GEOPEND",
        "ВІКНО ПЕРЕДАЧІ ВІДКРИТО",
        "ОКНО ПЕРЕДАЧИ ОТКРЫТО"
    ],

    awaitingSignal: [
        "[WAITING] AWAITING THE NEXT SIGNAL...",
        "[WACHTEN] IN AFWACHTING VAN HET VOLGENDE SIGNAAL...",
        "[ОЧІКУВАННЯ] ЧЕКАЄМО НА НОВИЙ СИГНАЛ...",
        "[ОЖИДАНИЕ] ОЖИДАЕМ НОВЫЙ СИГНАЛ..."
    ],

    fictionalExperience: [
        "Fictional narrative experience",
        "Fictieve verhalende ervaring",
        "Вигаданий сюжетний досвід",
        "Вымышленная сюжетная история"
    ],

    moonAlt: [
        "The Moon photographed by NASA's Lunar Reconnaissance Orbiter",
        "De maan, gefotografeerd door NASA's Lunar Reconnaissance Orbiter",
        "Місяць на знімках апарата Lunar Reconnaissance Orbiter NASA",
        "Луна на снимках аппарата Lunar Reconnaissance Orbiter NASA"
    ],

    lunarImagery: [
        "Lunar imagery:",
        "Maanbeelden:",
        "Зображення Місяця:",
        "Изображения Луны:"
    ]

};


// TRANSLATION FUNCTION

function pzT(key) {

    return pzTranslations[key]?.[pzLanguageIndex]
        ?? pzTranslations[key]?.[0]
        ?? key;

}

// ========================================
// LANGUAGE SWITCHER
// ========================================

const pzLanguageButtons =
    document.querySelectorAll(".pz-lang-btn");

pzLanguageButtons.forEach((button) => {

    const language = button.dataset.pzLang;

    const isActive = language === pzLanguage;

    button.classList.toggle("active", isActive);

    button.setAttribute(
        "aria-pressed",
        String(isActive)
    );

    button.addEventListener("click", () => {

        if (!pzLanguages.includes(language)) {
            return;
        }

        if (language === pzLanguage) {
            return;
        }

        const saved =
            ExploreWorldStorage.writeStorage(
                "exploreWorldLanguage",
                language
            );

        if (!saved) {

            console.warn(
                "[PZ-LANGUAGE] Unable to save language."
            );

            return;
        }

        window.location.reload();

    });
});

// =========================================
// PROTOCOL ZERO — CHAPTER I TRANSLATIONS
// EN / NL / UK / RU
// =========================================

Object.assign(pzTranslations, {

    // NAVIGATION

    backToExploreWorld: [
        "← BACK TO EXPLOREWORLD",
        "← TERUG NAAR EXPLOREWORLD",
        "← НАЗАД ДО EXPLOREWORLD",
        "← НАЗАД В EXPLOREWORLD"
    ],

    classified019: [
        "CLASSIFIED — FILE 019",
        "VERTROUWELIJK — DOSSIER 019",
        "ЗАСЕКРЕЧЕНО — ФАЙЛ 019",
        "ЗАСЕКРЕЧЕНО — ФАЙЛ 019"
    ],

    chapterOne: [
        "Chapter I — The Earth",
        "Hoofdstuk I — De aarde",
        "Розділ I — Земля",
        "Глава I — Земля"
    ],

    // SYSTEM INITIALIZATION

    systemStandby: [
        "SYSTEM STANDBY",
        "SYSTEEM IN STAND-BY",
        "СИСТЕМА В РЕЖИМІ ОЧІКУВАННЯ",
        "СИСТЕМА В РЕЖИМЕ ОЖИДАНИЯ"
    ],

    initializeProtocol: [
        "INITIALIZE PROTOCOL",
        "PROTOCOL INITIALISEREN",
        "ІНІЦІАЛІЗУВАТИ ПРОТОКОЛ",
        "ИНИЦИАЛИЗИРОВАТЬ ПРОТОКОЛ"
    ],

    protocolActivated: [
        "PROTOCOL ZERO ACTIVATED",
        "PROTOCOL ZERO GEACTIVEERD",
        "PROTOCOL ZERO АКТИВОВАНО",
        "PROTOCOL ZERO АКТИВИРОВАН"
    ],

    systemOnline: [
        "SYSTEM ONLINE",
        "SYSTEEM ONLINE",
        "СИСТЕМА В МЕРЕЖІ",
        "СИСТЕМА В СЕТИ"
    ],

    // SIGNAL DETECTOR

    signalDetector: [
        "SIGNAL DETECTOR",
        "SIGNAALDETECTOR",
        "ДЕТЕКТОР СИГНАЛУ",
        "ДЕТЕКТОР СИГНАЛА"
    ],

    scanProgress: [
        "SCAN PROGRESS",
        "SCANVOORTGANG",
        "ПРОГРЕС СКАНУВАННЯ",
        "ПРОГРЕСС СКАНИРОВАНИЯ"
    ],

    signalStandby: [
        "SIGNAL: STANDBY",
        "SIGNAAL: IN AFWACHTING",
        "СИГНАЛ: ОЧІКУВАННЯ",
        "СИГНАЛ: ОЖИДАНИЕ"
    ],

    sourceUnknown: [
        "SOURCE: UNKNOWN",
        "BRON: ONBEKEND",
        "ДЖЕРЕЛО: НЕВІДОМЕ",
        "ИСТОЧНИК: НЕИЗВЕСТЕН"
    ],

    realityStable: [
        "REALITY: STABLE",
        "REALITEIT: STABIEL",
        "РЕАЛЬНІСТЬ: СТАБІЛЬНА",
        "РЕАЛЬНОСТЬ: СТАБИЛЬНА"
    ],

    startScanning: [
        "START SCANNING",
        "SCAN STARTEN",
        "ПОЧАТИ СКАНУВАННЯ",
        "НАЧАТЬ СКАНИРОВАНИЕ"
    ],

    scanning: [
        "SCANNING...",
        "SCANNEN...",
        "СКАНУВАННЯ...",
        "СКАНИРОВАНИЕ..."
    ],

    signalDetected: [
        "SIGNAL: DETECTED",
        "SIGNAAL: GEDETECTEERD",
        "СИГНАЛ: ВИЯВЛЕНО",
        "СИГНАЛ: ОБНАРУЖЕН"
    ],

    realityUnstable: [
        "REALITY: UNSTABLE",
        "REALITEIT: INSTABIEL",
        "РЕАЛЬНІСТЬ: НЕСТАБІЛЬНА",
        "РЕАЛЬНОСТЬ: НЕСТАБИЛЬНА"
    ],

    signalFound: [
        "SIGNAL FOUND",
        "SIGNAAL GEVONDEN",
        "СИГНАЛ ЗНАЙДЕНО",
        "СИГНАЛ НАЙДЕН"
    ],

    signalWarning: [
        "WARNING: UNKNOWN SIGNAL DETECTED. The Earth is hiding something...",
        "WAARSCHUWING: ONBEKEND SIGNAAL GEDETECTEERD. De aarde verbergt iets...",
        "УВАГА: ВИЯВЛЕНО НЕВІДОМИЙ СИГНАЛ. Земля щось приховує...",
        "ВНИМАНИЕ: ОБНАРУЖЕН НЕИЗВЕСТНЫЙ СИГНАЛ. Земля что-то скрывает..."
    ],

    // ERROR 701

    realityMonitor: [
        "REALITY MONITOR",
        "REALITEITSMONITOR",
        "МОНІТОР РЕАЛЬНОСТІ",
        "МОНИТОР РЕАЛЬНОСТИ"
    ],

    logSignalDetected: [
        "[OK] SIGNAL DETECTED",
        "[OK] SIGNAAL GEDETECTEERD",
        "[OK] СИГНАЛ ВИЯВЛЕНО",
        "[OK] СИГНАЛ ОБНАРУЖЕН"
    ],

    logScanningComplete: [
        "[OK] SCANNING COMPLETE",
        "[OK] SCAN VOLTOOID",
        "[OK] СКАНУВАННЯ ЗАВЕРШЕНО",
        "[OK] СКАНИРОВАНИЕ ЗАВЕРШЕНО"
    ],

    logRealityInstability: [
        "[WARNING] REALITY INSTABILITY",
        "[WAARSCHUWING] INSTABIELE REALITEIT",
        "[УВАГА] НЕСТАБІЛЬНІСТЬ РЕАЛЬНОСТІ",
        "[ВНИМАНИЕ] НЕСТАБИЛЬНОСТЬ РЕАЛЬНОСТИ"
    ],

    logUnknownAnomaly: [
        "[ERROR] UNKNOWN ANOMALY",
        "[FOUT] ONBEKENDE ANOMALIE",
        "[ПОМИЛКА] НЕВІДОМА АНОМАЛІЯ",
        "[ОШИБКА] НЕИЗВЕСТНАЯ АНОМАЛИЯ"
    ],

    realityMessage701: [
        "The world you know is only the beginning.",
        "De wereld die je kent, is nog maar het begin.",
        "Світ, який ти знаєш, — лише початок.",
        "Мир, который ты знаешь, — лишь начало."
    ],

    analyzeAnomaly: [
        "ANALYZE ANOMALY",
        "ANOMALIE ANALYSEREN",
        "АНАЛІЗУВАТИ АНОМАЛІЮ",
        "АНАЛИЗИРОВАТЬ АНОМАЛИЮ"
    ],

    analysisComplete: [
        "ANALYSIS COMPLETE",
        "ANALYSE VOLTOOID",
        "АНАЛІЗ ЗАВЕРШЕНО",
        "АНАЛИЗ ЗАВЕРШЁН"
    ],

    // ERROR 702

    realityCorruption: [
        "REALITY CORRUPTION",
        "BESCHADIGDE REALITEIT",
        "ПОШКОДЖЕННЯ РЕАЛЬНОСТІ",
        "ПОВРЕЖДЕНИЕ РЕАЛЬНОСТИ"
    ],

    dataCorrupted: [
        "DATA CORRUPTED",
        "GEGEVENS BESCHADIGD",
        "ДАНІ ПОШКОДЖЕНО",
        "ДАННЫЕ ПОВРЕЖДЕНЫ"
    ],

    logSignalAnalyzed: [
        "[OK] SIGNAL ANALYZED",
        "[OK] SIGNAAL GEANALYSEERD",
        "[OK] СИГНАЛ ПРОАНАЛІЗОВАНО",
        "[OK] СИГНАЛ ПРОАНАЛИЗИРОВАН"
    ],

    logDataCorruption: [
        "[WARNING] DATA CORRUPTION",
        "[WAARSCHUWING] GEGEVENS BESCHADIGD",
        "[УВАГА] ПОШКОДЖЕННЯ ДАНИХ",
        "[ВНИМАНИЕ] ПОВРЕЖДЕНИЕ ДАННЫХ"
    ],

    logRealityMismatch: [
        "[ERROR] REALITY MISMATCH",
        "[FOUT] REALITEIT KOMT NIET OVEREEN",
        "[ПОМИЛКА] НЕВІДПОВІДНІСТЬ РЕАЛЬНОСТІ",
        "[ОШИБКА] НЕСООТВЕТСТВИЕ РЕАЛЬНОСТИ"
    ],

    realityMessage702: [
        "What if your world is not what you think it is?",
        "Wat als jouw wereld niet is wat je denkt?",
        "А що, як твій світ не такий, яким ти його вважаєш?",
        "А что, если твой мир не такой, каким ты его считаешь?"
    ],

    locateFragments: [
        "LOCATE FRAGMENTS",
        "FRAGMENTEN LOKALISEREN",
        "ЗНАЙТИ ФРАГМЕНТИ",
        "НАЙТИ ФРАГМЕНТЫ"
    ],

    // ERROR 703

    realityFragments: [
        "REALITY FRAGMENTS",
        "REALITEITSFRAGMENTEN",
        "ФРАГМЕНТИ РЕАЛЬНОСТІ",
        "ФРАГМЕНТЫ РЕАЛЬНОСТИ"
    ],

    twoAnomalies: [
        "TWO ANOMALIES DETECTED",
        "TWEE ANOMALIEËN GEDETECTEERD",
        "ВИЯВЛЕНО ДВІ АНОМАЛІЇ",
        "ОБНАРУЖЕНЫ ДВЕ АНОМАЛИИ"
    ],

    accessFragment: [
        "ACCESS FRAGMENT",
        "FRAGMENT OPENEN",
        "ВІДКРИТИ ФРАГМЕНТ",
        "ОТКРЫТЬ ФРАГМЕНТ"
    ],

    selectFragment: [
        "Select a fragment to investigate.",
        "Selecteer een fragment om te onderzoeken.",
        "Обери фрагмент для розслідування.",
        "Выбери фрагмент для расследования."
    ],

    fragmentsLocated: [
        "FRAGMENTS LOCATED",
        "FRAGMENTEN GEVONDEN",
        "ФРАГМЕНТИ ЗНАЙДЕНО",
        "ФРАГМЕНТЫ НАЙДЕНЫ"
    ],

    fragmentsAccessed: [
        "FRAGMENTS ACCESSED",
        "GEOPENDE FRAGMENTEN",
        "ВІДКРИТО ФРАГМЕНТІВ",
        "ОТКРЫТО ФРАГМЕНТОВ"
    ],

    continueInvestigation: [
        "CONTINUE INVESTIGATION",
        "ONDERZOEK VOORTZETTEN",
        "ПРОДОВЖИТИ РОЗСЛІДУВАННЯ",
        "ПРОДОЛЖИТЬ РАССЛЕДОВАНИЕ"
    ],

    // ERROR 704

    fictionalSequence: [
        "PROTOCOL ZERO — FICTIONAL SEQUENCE",
        "PROTOCOL ZERO — FICTIEVE SCÈNE",
        "PROTOCOL ZERO — ВИГАДАНА СЦЕНА",
        "PROTOCOL ZERO — ВЫМЫШЛЕННАЯ СЦЕНА"
    ],

    systemOverride: [
        "SYSTEM OVERRIDE",
        "SYSTEEMOVERSCHRIJVING",
        "ПЕРЕХОПЛЕННЯ КЕРУВАННЯ",
        "ПЕРЕХВАТ УПРАВЛЕНИЯ"
    ],

    initializingCollapse: [
        "INITIALIZING REALITY COLLAPSE...",
        "INSTORTING VAN DE REALITEIT WORDT GESTART...",
        "ІНІЦІАЛІЗАЦІЯ РУЙНУВАННЯ РЕАЛЬНОСТІ...",
        "ИНИЦИАЛИЗАЦИЯ РАЗРУШЕНИЯ РЕАЛЬНОСТИ..."
    ],

    realityFailure: [
        "[WARNING] REALITY FAILURE",
        "[WAARSCHUWING] REALITEITSSTORING",
        "[УВАГА] ЗБІЙ РЕАЛЬНОСТІ",
        "[ВНИМАНИЕ] СБОЙ РЕАЛЬНОСТИ"
    ],

    worldCollapsing: [
        "[ERROR] WORLD STRUCTURE COLLAPSING",
        "[FOUT] WERELDSTRUCTUUR STORT IN",
        "[ПОМИЛКА] СТРУКТУРА СВІТУ РУЙНУЄТЬСЯ",
        "[ОШИБКА] СТРУКТУРА МИРА РАЗРУШАЕТСЯ"
    ],

    unknownWorld: [
        "UNKNOWN WORLD DETECTED",
        "ONBEKENDE WERELD GEDETECTEERD",
        "ВИЯВЛЕНО НЕВІДОМИЙ СВІТ",
        "ОБНАРУЖЕН НЕИЗВЕСТНЫЙ МИР"
    ],

    externalWorld: [
        "EXTERNAL WORLD DISCOVERED",
        "EXTERNE WERELD ONTDEKT",
        "ВІДКРИТО ЗОВНІШНІЙ СВІТ",
        "ОТКРЫТ ВНЕШНИЙ МИР"
    ],

    earthBeginning: [
        "THE EARTH WAS ONLY THE BEGINNING...",
        "DE AARDE WAS NOG MAAR HET BEGIN...",
        "ЗЕМЛЯ БУЛА ЛИШЕ ПОЧАТКОМ...",
        "ЗЕМЛЯ БЫЛА ЛИШЬ НАЧАЛОМ..."
    ],

    enterGateway: [
        "ENTER THE GATEWAY",
        "BETREED DE POORT",
        "УВІЙТИ ДО ПОРТАЛУ",
        "ВОЙТИ В ПОРТАЛ"
    ],

    skipAnimation: [
        "SKIP ANIMATION",
        "ANIMATIE OVERSLAAN",
        "ПРОПУСТИТИ АНІМАЦІЮ",
        "ПРОПУСТИТЬ АНИМАЦИЮ"
    ],

    returnInvestigation: [
        "RETURN TO INVESTIGATION",
        "TERUG NAAR HET ONDERZOEK",
        "ПОВЕРНУТИСЯ ДО РОЗСЛІДУВАННЯ",
        "ВЕРНУТЬСЯ К РАССЛЕДОВАНИЮ"
    ]

});

// =========================================
// PROTOCOL ZERO — STATIC INTERFACE
// =========================================

function translateProtocol() {

    const elements = {

        // NAVIGATION

        ".pz-back-link": "backToExploreWorld",
        ".classified": "classified019",
        ".subtitle": "chapterOne",

        // INITIALIZATION

        "#system-status": "systemStandby",
        "#initialize-btn": "initializeProtocol",

        // SIGNAL DETECTOR

        "#signal-detector h2": "signalDetector",
        ".radar + p": "scanProgress",
        "#signal-status": "signalStandby",
        "#signal-source": "sourceUnknown",
        "#reality-status": "realityStable",
        "#scan-btn": "startScanning",

        // ERROR 701

        "#reality-alert .reality-code": "realityMonitor",

        "#reality-alert .reality-log p:nth-child(1)":
            "logSignalDetected",

        "#reality-alert .reality-log p:nth-child(2)":
            "logScanningComplete",

        "#reality-alert .reality-log p:nth-child(3)":
            "logRealityInstability",

        "#reality-alert .reality-log p:nth-child(4)":
            "logUnknownAnomaly",

        "#reality-alert .reality-message":
            "realityMessage701",

        "#analyze-btn": "analyzeAnomaly",

        // ERROR 702

        "#corruption-alert .reality-code":
            "realityCorruption",

        ".corrupted-text": "dataCorrupted",

        "#corruption-alert .reality-log p:nth-child(1)":
            "logSignalAnalyzed",

        "#corruption-alert .reality-log p:nth-child(2)":
            "logDataCorruption",

        "#corruption-alert .reality-log p:nth-child(3)":
            "logRealityMismatch",

        "#corruption-alert .reality-message":
            "realityMessage702",

        "#locate-fragments-btn": "locateFragments",

        // ERROR 703

        "#fragments-alert .reality-code":
            "realityFragments",

        "#fragments-alert > h2 + p":
            "twoAnomalies",

        ".fragment-card span": "accessFragment",

        "#fragment-status": "selectFragment",

        "#continue-reality-btn":
            "continueInvestigation",

        // ERROR 704

        ".pz-collapse-label": "fictionalSequence",

        "#collapse-title": "systemOverride",

        "#collapse-status": "initializingCollapse",

        ".pz-space-message": "externalWorld",

        "#pz-gateway-btn": "enterGateway",

        "#collapse-skip-btn": "skipAnimation"

    };


    Object.entries(elements).forEach(([selector, key]) => {

        const matchingElements =
            document.querySelectorAll(selector);

        matchingElements.forEach((element) => {

            element.textContent = pzT(key);

        });

    });


    // ACCESSIBILITY

    const progress =
        document.getElementById("signal-progress");

    if (progress) {

        progress.setAttribute(
            "aria-label",
            pzT("scanProgress")
        );

    }

}


// INITIALIZE TRANSLATIONS

if (document.querySelector(".protocol-container")) {

    translateProtocol();

}