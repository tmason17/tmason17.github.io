const container = document.getElementById("classmates-container");
const status = document.getElementById("loading-status");

async function loadClassmates() {
    try {
        const response = await fetch("https://intro-form.tommyhost.ing/");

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
                try {
                    const imageUrl = new URL(
                        data.img,
                        record.jsonUrl || document.baseURI
                    );

                    if (
                        imageUrl.protocol === "https:" ||
                        imageUrl.protocol === "http:" ||
                        data.img.startsWith("data:image/")
                    ) {
                        const picture = document.createElement("img");

                        picture.alt = data.pictureAlt || `Photo of ${name}`;
                        picture.loading = "lazy";

                        picture.addEventListener("error", () => {
                            picture.remove();
                        });

                        picture.src = imageUrl.href;

                        card.appendChild(picture);
                    }
                } catch {
                    // Skip invalid image URLs.
                }
            }

            const mascotText = document.createElement("p");
            mascotText.textContent = mascot;

            card.appendChild(mascotText);

            const quote = document.createElement("blockquote");
            quote.textContent = data.quote
                ? `“${data.quote}”`
                : "No quote provided.";

            card.appendChild(quote);

            if (data.quoteAuthor) {
                const author = document.createElement("p");
                author.textContent = `— ${data.quoteAuthor}`;

                card.appendChild(author);
            }

            container.appendChild(card);
        }

        status.textContent = `${classmates.length} classmates found.`;

    } catch {
        status.textContent =
            "Unable to load classmates. Please try again later.";
    }
}

loadClassmates();