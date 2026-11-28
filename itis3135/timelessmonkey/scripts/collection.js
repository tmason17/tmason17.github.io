
// Timeless Monkey interactive collection filter.
// Developed with assistance from ChatGPT.

document.addEventListener("DOMContentLoaded", function () {
    const watchFilter = document.getElementById("watch-filter");
    const watchItems = document.querySelectorAll("#watch-list li");
    const filterResult = document.getElementById("filter-result");

    // Display only watches matching the selected style.
    watchFilter.addEventListener("change", function () {
        const selectedStyle = watchFilter.value;
        let visibleCount = 0;

        watchItems.forEach(function (watch) {
            const matchesStyle =
                selectedStyle === "all" ||
                watch.dataset.style === selectedStyle;

            watch.hidden = !matchesStyle;

            if (matchesStyle) {
                visibleCount++;
            }
        });

        filterResult.textContent =
            visibleCount === 1
                ? "Showing 1 watch style."
                : "Showing all " + visibleCount + " watch styles.";
    });
});
