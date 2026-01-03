// 📌 1) Load history from localStorage
// ----------------------------
const historyData = JSON.parse(localStorage.getItem("history")) || [];

// ----------------------------
// 📌 2) Render history cards
// ----------------------------
const container = document.getElementById("historyContainer");

if (historyData.length === 0) {
    container.innerHTML = `
        <p class="text-center text-muted">No borrowed books yet.</p>
    `;
}

historyData.forEach((book, index) => {
    const card = document.createElement("div");
    card.className = "col-md-4";

    card.innerHTML = `
        <div class="card shadow-sm">
            <div class="card-body">
                <h5 class="card-title">${book.title}</h5>
                <p class="text-muted">Borrowed: ${book.date}</p>

                <button class="btn btn-primary btn-sm" id="toggleBtn-${index}">
                    Show Details
                </button>

                <p class="mt-3 d-none" id="details-${index}">
                    <strong>Author:</strong> ${book.author} <br>
                    <strong>Notes:</strong> ${book.details}
                </p>
            </div>
        </div>
    `;

    container.appendChild(card);
});

// ----------------------------
// 📌 3) Show / Hide button logic
// ----------------------------
historyData.forEach((_, index) => {
    const btn = document.getElementById(`toggleBtn-${index}`);
    const details = document.getElementById(`details-${index}`);

    btn.addEventListener("click", () => {
        details.classList.toggle("d-none");

        btn.textContent =
            details.classList.contains("d-none")
                ? "Show Details"
                : "Hide Details";
    });
});
