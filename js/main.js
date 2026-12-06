const destinationCards = document.getElementById("destinationCards");

// Display destination cards on the homepage
function displayDestinations() {
    if (!destinationCards) return;

    destinationCards.innerHTML = destinations.map(destination => `
        <article class="destination-card">
            <img src="${destination.image}"
                 alt="Travel destination in ${destination.title}">

            <div class="card-content">
                <span class="category">${destination.category}</span>

                <h3>${destination.title}</h3>

                <p class="country">${destination.country}</p>

                <p>${destination.description}</p>

                <div class="card-actions">
                    <a href="detail.html?id=${destination.id}"
                       class="details-btn">View details</a>

                    <button type="button"
                            class="save-btn"
                            data-id="${destination.id}"
                            aria-pressed="false">
                        Save
                    </button>
                </div>
            </div>
        </article>
    `).join("");
}

displayDestinations();

// Dark mode
const darkMode = document.getElementById("darkMode");

if (darkMode) {
    darkMode.addEventListener("click", () => {
        const isDark = document.documentElement
            .getAttribute("data-bs-theme") === "dark";

        document.documentElement.setAttribute(
            "data-bs-theme", isDark ? "light" : "dark"
        );

        darkMode.textContent = isDark ? "Dark mode" : "Light mode";
        darkMode.setAttribute("aria-pressed", String(!isDark));
    });
}

// Saved destinations
const savedDestinations = new Set();
const savedCount = document.getElementById("savedCount");

// Update saved destinations when a button is clicked
if (destinationCards) {
    destinationCards.addEventListener("click", event => {
        const button = event.target.closest(".save-btn");

        if (!button) return;

        const id = button.dataset.id;

        if (savedDestinations.has(id)) {
            savedDestinations.delete(id);
            button.textContent = "Save";
            button.classList.remove("saved");
            button.setAttribute("aria-pressed", "false");
        } else {
            savedDestinations.add(id);
            button.textContent = "Saved";
            button.classList.add("saved");
            button.setAttribute("aria-pressed", "true");
        }

        savedCount.textContent = savedDestinations.size;
    });
}