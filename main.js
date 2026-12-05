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
const tourList = document.querySelector("#tourList");
const savedCount = document.querySelector("#savedCount");
const count = document.querySelector("#count");

savedCount.parentElement.setAttribute("role", "status");
savedCount.parentElement.setAttribute("aria-live", "polite");
savedCount.parentElement.setAttribute("aria-atomic", "true");

function priceLabel(price) {
    if (price === 0) {
        return "Free";
    } else if (price < 5) {
        return "Under $5";
    } else {
        return `$${price}`;
    }
}

function cardHTML(item) {
    return `
        <div class="col-12 md:col-6 lg:col-4">
            <article class="card h-100">
                <div class="card-body">
                    <h2 class="card-title">${item.title}</h2>
                    <p class="card-text">${item.category}</p>
                    <p class="card-text">${priceLabel(item.price)}</p>
                    <button
                        type="button"
                        class="btn-solid theme-primary save-btn"
                        data-id="${item.id}"
                        aria-pressed="false">
                        Save
                    </button>
                </div>
            </article>
        </div>
    `;
}

tourList.innerHTML = items.map(cardHTML).join("");
count.textContent = `${items.length} menu items available.`;
savedCount.textContent = "0";

function toggleSave(event) {
    const button = event.target.closest(".save-btn");

    if (!button) {
        return;
    }

    const card = button.closest(".card");
    card.classList.toggle("is-saved");

    if (card.classList.contains("is-saved")) {
        button.textContent = "Saved";
        button.setAttribute("aria-pressed", "true");
    } else {
        button.textContent = "Save";
        button.setAttribute("aria-pressed", "false");
    }

    const savedCards = tourList.querySelectorAll(".is-saved");
    savedCount.textContent = savedCards.length;
}

tourList.addEventListener("click", toggleSave);

const filters = document.querySelector("#filters");

function filterItems(event) {
    const button = event.target.closest(".filter-btn");
    if (!button) return;

    const category = button.dataset.category;
    const cards = tourList.querySelectorAll(".card");
    let visibleCount = 0;

    for (const card of cards) {
        const saveButton = card.querySelector(".save-btn");
        const item = items.find(function (item) {
            return String(item.id) === saveButton.dataset.id;
        });

        const showCard = category === "All" || item.category === category;

        card.parentElement.classList.toggle("d-none", !showCard);

        if (showCard) {
            visibleCount = visibleCount + 1;
        }
    }

    const buttons = filters.querySelectorAll(".filter-btn");

    for (const filterButton of buttons) {
        const active = filterButton === button;
        filterButton.classList.toggle("is-active", active);
        filterButton.setAttribute("aria-pressed", String(active));
    }

    count.textContent = `${visibleCount} menu items available.`;
}

filters.addEventListener("click", filterItems);