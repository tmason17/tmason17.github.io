
// Timeless Monkey watch customization calculator.
// Developed with assistance from ChatGPT.

document.addEventListener("DOMContentLoaded", function () {
    const customizer = document.getElementById("watch-customizer");
    const watchModel = document.getElementById("watch-model");
    const watchStrap = document.getElementById("watch-strap");
    const watchEngraving = document.getElementById("watch-engraving");
    const watchTotal = document.getElementById("watch-total");

    // Calculate the total using the selected customization options.
    function updateTotal() {
        const total =
            Number(watchModel.value) +
            Number(watchStrap.value) +
            Number(watchEngraving.value);

        watchTotal.textContent = total.toLocaleString("en-US", {
            style: "currency",
            currency: "USD"
        });
    }

    customizer.addEventListener("change", updateTotal);

    // Recalculate after the form returns to its default values.
    customizer.addEventListener("reset", function () {
        setTimeout(updateTotal, 0);
    });

    updateTotal();
});
