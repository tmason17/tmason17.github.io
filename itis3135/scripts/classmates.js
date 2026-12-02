async function loadClassmates() {
    const container = document.getElementById("classmates-container");
    const loadingStatus = document.getElementById("loading-status");

    try {
        const response = await fetch("https://intro-form.tommyhost.ing/");
        if (!response.ok) {
            throw new Error("Unable to retrieve introductions.");
        }

        const all = await response.json();

        const usernames = Object.keys(all).sort((a, b) => {
            const first = (all[a].introductionData && all[a].introductionData.lastName) || a;
            const second = (all[b].introductionData && all[b].introductionData.lastName) || b;

            return String(first).localeCompare(String(second));
        });

        container.textContent = "";

        for (const username of usernames) {
            const data = all[username].introductionData;

            if (!data) {
                continue;
            }

            // Class used to style each classmate card.
            const card = document.createElement("article");
            card.className = "classmate-card";

            const fullName = [data.firstName, data.lastName]
                .filter(Boolean).join(" ") || username;

            const mascot = [data.adjectives, data.animal]
                .filter(Boolean).join(" ");

            const heading = document.createElement("h3");
            heading.textContent = fullName;
            card.appendChild(heading);

            if (data.img) {
                const picture = document.createElement("img");
                picture.src = data.img;
                picture.alt = data.pictureAlt || "Photo of " + fullName;
                picture.loading = "lazy";
                card.appendChild(picture);
            }

            const mascotText = document.createElement("p");
            mascotText.textContent = mascot;
            card.appendChild(mascotText);

            if (data.quote) {
                const quote = document.createElement("blockquote");
                quote.textContent = '"' + data.quote + '"';
                card.appendChild(quote);
            }

            if (data.quoteAuthor) {
                const author = document.createElement("p");
                author.textContent = "- " + data.quoteAuthor;
                card.appendChild(author);
            }

            container.appendChild(card);
        }

        loadingStatus.textContent =
            container.children.length + " classmates found.";

    } catch (error) {
        console.error("Classmates error:", error);
        loadingStatus.textContent =
            "Unable to load classmates: " + error.message;
    }
}

loadClassmates();