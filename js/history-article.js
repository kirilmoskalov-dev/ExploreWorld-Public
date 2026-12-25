const params = new URLSearchParams(window.location.search);

const topicId = params.get("id");

const topic = historyTopics.find((item) => {
    return item.id === topicId;
});

const article = historyArticles.find((item) => {
    return item.id === topicId;
});

const articleTitle = document.querySelector("#articleTitle");
const articleDescription = document.querySelector("#articleDescription");
const articleSections = document.querySelector("#articleSections");

if (topic && article) {

    articleTitle.setAttribute(
        "data-i18n",
        `history.${topic.id}`
    );

    articleTitle.textContent = topic.title;

    articleDescription.setAttribute(
        "data-i18n",
        `history.${topic.id}Description`
    );

    articleDescription.textContent = topic.description;

    article.sections.forEach((section) => {

        const sectionElement = document.createElement("section");

        const heading = document.createElement("h2");

        heading.setAttribute(
            "data-i18n",
            `history.article.${topic.id}.${section.id}`
        );

        heading.textContent = section.title;

        sectionElement.appendChild(heading);

        if (topic.id === "mariupol" && section.id === "events2022") {

            const figure = document.createElement("figure");
            figure.classList.add("history-photo");

            const image = document.createElement("img");

            image.src = "../images/mariupol-before-2022.jpg";
            image.alt = "Mariupol, Ukraine, before 2022";

            image.setAttribute(
                "data-i18n-alt",
                "history.photo.mariupol.alt"
            );

            image.loading = "lazy";

            const caption = document.createElement("figcaption");

            caption.setAttribute(
                "data-i18n",
                "history.photo.mariupol.caption"
            );

            caption.textContent =
                "Mariupol before the full-scale invasion of 2022.";

            figure.append(image, caption);

            sectionElement.appendChild(figure);
        }

        if (topic.id === "september11") {

            const photos = {
                background: {
                    src: "../images/twin-towers-before.jpg",
                    alt: "The Twin Towers in New York City before September 11, 2001",
                    caption: "The Twin Towers before September 11, 2001."
                },
                remembrance: {
                    src: "../images/september11-memorial.jpg",
                    alt: "The National September 11 Memorial in New York City",
                    caption: "The National September 11 Memorial in New York City."
                }
            };

            const photo = photos[section.id];

            if (photo) {

                const figure = document.createElement("figure");
                figure.classList.add("history-photo");

                const image = document.createElement("img");

                image.src = photo.src;
                image.alt = photo.alt;

                image.setAttribute(
                    "data-i18n-alt",
                    `history.photo.september11.${section.id}.alt`
                );

                image.loading = "lazy";

                const caption = document.createElement("figcaption");

                caption.setAttribute(
                    "data-i18n",
                    `history.photo.september11.${section.id}.caption`
                );

                caption.textContent = photo.caption;

                figure.append(image, caption);

                sectionElement.appendChild(figure);
            }
        }

        section.paragraphs.forEach((paragraph, index) => {

            const paragraphElement = document.createElement("p");

            paragraphElement.setAttribute(
                "data-i18n",
                `history.article.${topic.id}.${section.id}.paragraph${index + 1}`
            );

            paragraphElement.textContent = paragraph;

            sectionElement.appendChild(paragraphElement);
        });

        const sourcesList = document.createElement("ul");

        section.sources.forEach((source) => {

            const listItem = document.createElement("li");

            const link = document.createElement("a");

            link.textContent = source.title;
            link.href = source.url;
            link.target = "_blank";
            link.rel = "noopener noreferrer";

            listItem.appendChild(link);
            sourcesList.appendChild(listItem);
        });

        if (section.sources.length > 0) {
            sectionElement.appendChild(sourcesList);
        }

        articleSections.appendChild(sectionElement);
    });

} else {

    articleTitle.setAttribute(
        "data-i18n",
        "history.article.notFound"
    );

    articleTitle.textContent = "Historical article not found.";
}


// ==================================
// LANGUAGE INITIALIZATION
// ==================================

if (typeof applyLanguage === "function") {

    const currentLanguage =
        ExploreWorldStorage.readLanguage();

    applyLanguage(currentLanguage);
}