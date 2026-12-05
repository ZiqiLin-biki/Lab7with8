// Lab 7 &8: Campus Cafe page (index.html). Test after each step.
// If you use an AI tool, describe how you used it in a comment here.

// PART B: CHANGE THE PAGE
const pageTitle = document.querySelector("#pageTitle");
const note = document.querySelector("#note");
const noteBtn = document.querySelector("#noteBtn");
const themeBtn = document.querySelector("#themeBtn");
const html = document.querySelector("html");

pageTitle.textContent = "Biki's Campus Cafe";

function toggleNote() {
    note.classList.toggle("d-none");

    if (note.classList.contains("d-none")) {
        noteBtn.textContent = "Show note";
        noteBtn.setAttribute("aria-expanded", "false");
    } else {
        noteBtn.textContent = "Hide note";
        noteBtn.setAttribute("aria-expanded", "true");
    }
}

noteBtn.addEventListener("click", toggleNote);

function toggleTheme() {
    if (html.getAttribute("data-bs-theme") === "light") {
        html.setAttribute("data-bs-theme", "dark");
        themeBtn.textContent = "Light mode";
        themeBtn.setAttribute("aria-pressed", "true");
    } else {
        html.setAttribute("data-bs-theme", "light");
        themeBtn.textContent = "Dark mode";
        themeBtn.setAttribute("aria-pressed", "false");
    }
}

themeBtn.addEventListener("click", toggleTheme);

// PART C: CARDS FROM THE ARRAY
// - priceLabel(price): "Free" if 0, "Under $5" if less than 5, else "$" + price.
// - cardHTML(item): returns the HTML for one card
//   (col-12 md:col-6 lg:col-4, card h-100, card-body).
//   It shows title, category, priceLabel(price) and a Save button with
//   class "save-btn", a data-id, and aria-pressed="false".
// - Draw the cards into #tourList with map and join.
// - Save buttons toggle is-saved, the text Save / Saved and aria-pressed.
//   #savedCount always shows how many items are saved.

