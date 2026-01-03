const books = [ 
    { title: "Atomic Habits", author: "James Clear" },
    { title: "The 48 Laws of Power", author: "Robert Greene" },
    { title: "Deep Work", author: "Cal Newport" },
    { title: "The Psychology of Money", author: "Morgan Housel" },
    { title: "Rich Dad Poor Dad", author: "Robert Kiyosaki" },
    { title: "The Intelligent Investor", author: "Benjamin Graham" }
];

function renderBooks() {
    const container = document.getElementById("book-container");
    container.innerHTML = "";

    books.forEach((book, index) => {
        const card = document.createElement("div");
        card.className = "book-card";

        card.innerHTML = `
            <h3>${book.title}</h3>
            <p>${book.author}</p>

            <div class="checkbox-area">
                <input type="checkbox" id="b-${index}">
                <label for="b-${index}">Select</label>
            </div>
        `;

        // 📌 When user selects a book → Save to history
        card.querySelector("input").addEventListener("change", (e) => {
            if (e.target.checked) {

                // 1) Create book object to save
                const borrowedBook = {
                    title: book.title,
                    author: book.author,
                    date: new Date().toLocaleDateString(),
                    details: "Borrowed successfully"
                };

                // 2) Read existing history
                let history = JSON.parse(localStorage.getItem("history")) || [];

                // 3) Add new book
                history.push(borrowedBook);

                // 4) Save back
                localStorage.setItem("history", JSON.stringify(history));

                // ✅ fixed alert
                alert(`You selected: ${book.title} (Saved to history)`);

                // Optional: disable checkbox after saving
                e.target.disabled = true;
                // Update borrowed list UI
                renderBorrowed();
            }
        });

        container.appendChild(card);
    });
}

// Render borrowed list from localStorage
function renderBorrowed() {
    const container = document.getElementById("borrowed-container");
    if (!container) return;

    const history = JSON.parse(localStorage.getItem("history")) || [];

    if (history.length === 0) {
        container.innerHTML = `<p class="text-muted">No borrowed books yet.</p>`;
        return;
    }

    container.innerHTML = "";
    history.forEach((book) => {
        const el = document.createElement("div");
        el.className = "borrowed-item mb-2 p-2 border rounded";
        el.innerHTML = `
            <strong>${book.title}</strong> — <em>${book.author}</em>
            <div class="text-muted small">Borrowed: ${book.date}</div>
        `;
        container.appendChild(el);
    });
}

// Clear history helper
function clearHistory() {
    localStorage.removeItem("history");
    renderBorrowed();
}

document.addEventListener("DOMContentLoaded", () => {
    renderBooks();
    renderBorrowed();

    const clearBtn = document.getElementById("clearHistoryBtn");
    if (clearBtn) {
        clearBtn.addEventListener("click", () => {
            if (confirm("Clear all borrowing history?")) {
                clearHistory();
                // Re-enable all checkboxes so user can borrow again
                document.querySelectorAll('#book-container input[type=checkbox]').forEach(cb => {
                    cb.checked = false;
                    cb.disabled = false;
                });
            }
        });
    }
});
