const historyContainer = document.querySelector("#historyContainer");

if (historyContainer && typeof historyTopics !== "undefined") {

    historyTopics.forEach((topic) => {

        const card = document.createElement("article");
        card.classList.add("history-card");

        const title = document.createElement("h2");

        title.setAttribute(
            "data-i18n",
            `history.${topic.id}`
        );

        title.textContent = topic.title;

        const description = document.createElement("p");

        description.setAttribute(
            "data-i18n",
            `history.${topic.id}Description`
        );

        description.textContent = topic.description;
        const link = document.createElement("a");

        link.href = `history-article.html?id=${encodeURIComponent(topic.id)}`;
        link.classList.add("history-card-link");

        link.append(title, description);
        card.appendChild(link);

        historyContainer.appendChild(card);
    });

}