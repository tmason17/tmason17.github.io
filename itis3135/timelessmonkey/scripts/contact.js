
// Timeless Monkey interactive FAQ.
// Developed with assistance from ChatGPT.

document.addEventListener("DOMContentLoaded", function () {
    const questions = document.querySelectorAll(".faq-question");

    // Toggle the selected answer and update its accessibility state.
    questions.forEach(function (question) {
        question.addEventListener("click", function () {
            const answerId = question.getAttribute("aria-controls");
            const answer = document.getElementById(answerId);
            const isExpanded =
                question.getAttribute("aria-expanded") === "true";

            question.setAttribute("aria-expanded", String(!isExpanded));
            answer.hidden = isExpanded;
        });
    });
});
