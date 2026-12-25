const featureSuggestionForm = document.querySelector(
    "#featureSuggestionForm"
);

if (featureSuggestionForm) {

    featureSuggestionForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const suggestionType = document.querySelector(
            "#suggestionType"
        ).value;

        const suggestionTitle = document.querySelector(
            "#suggestionTitle"
        ).value.trim();

        const suggestionDescription = document.querySelector(
            "#suggestionDescription"
        ).value.trim();

        if (
            !suggestionType ||
            suggestionTitle.length < 3 ||
            suggestionDescription.length < 10
        ) {
            alert(t("support.requiredFields"));
            return;
        }

        const email = "exploreworld.support@gmail.com";

        const suggestionTypeKey = {
            "New City": "support.newCity",
            "New Feature": "support.newFeature",
            "Design Improvement": "support.designImprovement",
            "Other": "support.other"
        };

        const translatedSuggestionType = t(
            suggestionTypeKey[suggestionType] || "support.other"
        );

        const subject =
            `${t("support.emailSuggestionSubject")}: ${suggestionTitle}`;

        const body =
            `${t("support.emailSuggestionType")}: ${translatedSuggestionType}\n\n` +
            `${t("support.emailTitle")}: ${suggestionTitle}\n\n` +
            `${t("support.emailDescription")}:\n${suggestionDescription}`;

        const gmailParams = new URLSearchParams({
            view: "cm",
            fs: "1",
            to: email,
            su: subject,
            body: body
        });

        const gmailLink =
            `https://mail.google.com/mail/?${gmailParams.toString()}`;

        window.open(
            gmailLink,
            "_blank",
            "noopener,noreferrer"
        );

    });

}

const bugReportForm = document.querySelector("#bugReportForm");

if (bugReportForm) {

    bugReportForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const bugType = document.querySelector("#bugType").value;

        const bugPage = document.querySelector("#bugPage").value.trim();

        const bugDescription = document.querySelector(
            "#bugDescription"
        ).value.trim();

        if (
            !bugType ||
            !bugPage ||
            bugDescription.length < 10
        ) {
            alert(t("support.requiredFields"));
            return;
        }

        const email = "exploreworld.support@gmail.com";

        const bugTypeKey = {
            map: "support.mapProblem",
            weather: "support.weatherProblem",
            design: "support.designProblem",
            feature: "support.featureProblem",
            other: "support.other"
        };

        const translatedBugType = t(
            bugTypeKey[bugType] || "support.other"
        );

        const subject =
            `${t("support.emailBugSubject")}: ${translatedBugType}`;

        const body =
            `${t("support.emailProblemType")}: ${translatedBugType}\n\n` +
            `${t("support.pageUrl")}: ${bugPage}\n\n` +
            `${t("support.emailDescription")}:\n${bugDescription}`;

        const gmailParams = new URLSearchParams({
            view: "cm",
            fs: "1",
            to: email,
            su: subject,
            body: body
        });

        const gmailLink =
            `https://mail.google.com/mail/?${gmailParams.toString()}`;

        window.open(
            gmailLink,
            "_blank",
            "noopener,noreferrer"
        );
    });

}