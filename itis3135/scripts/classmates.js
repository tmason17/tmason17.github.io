async function loadClassmates() {
    const container = document.getElementById("classmates-container");
    const loadingStatus = document.getElementById("loading-status");

    try {
       const response = await fetch(
    "https://api.allorigins.win/raw?url=" +
    encodeURIComponent("https://intro-form.tommyhost.ing/")
);

        if (!response.ok) {
            throw new Error("Unable to retrieve introductions.");
        }

        const all = await response.json();

        const classmates = Object.entries(all)
            .filter(([, record]) => record && record.introductionData)
            .sort((a, b) => {
                const first = a[1].introductionData.lastName || a[0];
                const second = b[1].introductionData.lastName || b[0];

                return String(first).localeCompare(String(second));
            });

        container.textContent = "";

        for (const [username, record] of classmates) {
            const data = record.introductionData;

            const name = [
                data.firstName,
                data.lastName
            ].filter(Boolean).join(" ") || username;

            const mascot = [
                data.adjectives,
                data.animal
            ].filter(Boolean).join(" ") || "Mascot not provided";

            const card = document.createElement("article");
            card.className = "classmate-card";

            const heading = document.createElement("h3");
            heading.textContent = name;
            card.appendChild(heading);

            if (typeof data.img === "string" && data.img.trim()) {
                const picture = document.createElement("img");

                picture.alt = data.pictureAlt || "Photo of " + name;
                picture.loading = "lazy";

                if (data.img.startsWith("data:image/")) {
                    picture.src = data.img;
                    card.appendChild(picture);
                } else {
                    try {
                        const imageUrl = new URL(
                            data.img,
                            record.jsonUrl || record.baseSiteUrl || document.baseURI
                        );

                        if (
                            imageUrl.protocol === "https:" ||
                            imageUrl.protocol === "http:"
                        ) {
                            picture.src = imageUrl.href;
                            card.appendChild(picture);
                        }
                    } catch (error) {
                        // Skip invalid image URLs.
                    }
                }
            }

            const mascotText = document.createElement("p");
            mascotText.textContent = mascot;
            card.appendChild(mascotText);

            const quote = document.createElement("blockquote");
            quote.textContent = data.quote
                ? '"' + data.quote + '"'
                : "No quote provided.";

            card.appendChild(quote);

            if (data.quoteAuthor) {
                const author = document.createElement("p");
                author.textContent = "- " + data.quoteAuthor;
                card.appendChild(author);
            }

            container.appendChild(card);
        }

        loadingStatus.textContent =
            classmates.length + " classmates found.";

    } catch (error) {
        console.error("Classmates error:", error);

        loadingStatus.textContent =
            "Unable to load classmates: " + error.message;
    }
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", loadClassmates);
} else {
    loadClassmates();
}