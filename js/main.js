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