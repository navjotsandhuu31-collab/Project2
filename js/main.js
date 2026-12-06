const destinationCards = document.getElementById("destinationCards");

// Display destination cards on the homepage
function displayDestinations() {
    if (!destinationCards) return;

    destinationCards.innerHTML = destinations.map(destination => `
        <div class="col-12 md:col-6 lg:col-4">
    <article class="destination-card card">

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
</div>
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
// Display information for the selected destination
function displayDetails() {
    const detailSection = document.getElementById("destinationDetail");

    if (!detailSection) return;

    const params = new URLSearchParams(window.location.search);
    const id = Number(params.get("id"));

    const destination = destinations.find(item => item.id === id)
        || destinations[0];

    document.title = `${destination.title} | The Travel Edit`;

    detailSection.innerHTML = `
        <h1>${destination.title}, ${destination.country}</h1>
        <p>Discover your next travel experience.</p>

        <div class="detail-layout row">

            <div class="detail-main col-12 md:col-8">
                <img class="detail-image"
                     src="${destination.image}"
                     alt="Travel destination in ${destination.title}">

                <h2>Destination overview</h2>
                <p>${destination.description}</p>

                <div id="extraInfo" hidden>
                    <p>Take time to explore the local culture,
                    discover new experiences and enjoy the scenery
                    at your own pace.</p>
                </div>

                <button id="readMore" type="button"
                        aria-expanded="false"
                        aria-controls="extraInfo">
                    Read more
                </button>
            </div>

            <aside class="travel-info col-12 md:col-4">
                <h2>Travel information</h2>

                <div class="info-grid">
                    <strong>Country</strong>
                    <span>${destination.country}</span>

                    <strong>Category</strong>
                    <span>${destination.category}</span>

                    <strong>Best season</strong>
                    <span>${destination.season}</span>

                    <strong>Trip length</strong>
                    <span>${destination.duration}</span>
                </div>
            </aside>

        </div>
    `;

    const readMore = document.getElementById("readMore");
    const extraInfo = document.getElementById("extraInfo");

    // Show or hide additional information
    readMore.addEventListener("click", () => {
        extraInfo.hidden = !extraInfo.hidden;

        readMore.textContent = extraInfo.hidden
            ? "Read more" : "Show less";

        readMore.setAttribute(
            "aria-expanded", String(!extraInfo.hidden)
        );
    });
}

displayDetails();
// Live character counter
const message = document.getElementById("message");
const characterCount = document.getElementById("characterCount");

if (message && characterCount) {
    message.addEventListener("input", () => {
        characterCount.textContent =
            `${message.value.length} / 200 characters`;
    });
}

// Contact form submission
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", event => {
        event.preventDefault();

        document.getElementById("formStatus").textContent =
            "Thank you! Your form is complete. This is a demonstration website.";

        contactForm.reset();
        characterCount.textContent = "0 / 200 characters";
    });
}