// =======================
//   Featured Books Data
// =======================
const books = [
    {
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        desc: "A classic American novel exploring themes of wealth, love, and the American Dream.",
        img: "https://covers.openlibrary.org/b/id/7222246-L.jpg"
    },
    {
        title: "1984",
        author: "George Orwell",
        desc: "A dystopian novel that warns about totalitarianism, surveillance, and loss of freedom.",
        img: "https://covers.openlibrary.org/b/id/153541-L.jpg"
    },
    {
        title: "To Kill a Mockingbird",
        author: "Harper Lee",
        desc: "A powerful story about racism, justice, and childhood innocence in the American South.",
        img: "https://covers.openlibrary.org/b/id/8228691-L.jpg"
    },
    {
        title: "The Alchemist",
        author: "Paulo Coelho",
        desc: "A philosophical novel about following your dreams and discovering your destiny.",
        img: "https://covers.openlibrary.org/b/id/8107896-L.jpg"
    },
    {
        title: "Harry Potter and the Sorcerer's Stone",
        author: "J.K. Rowling",
        desc: "The first book in the Harry Potter series, following Harry’s discovery of the magical world.",
        img: "https://covers.openlibrary.org/b/id/7984916-L.jpg"
    },
    {
        title: "The Hobbit",
        author: "J.R.R. Tolkien",
        desc: "A fantasy adventure story about Bilbo Baggins’ journey to reclaim a treasure guarded by a dragon.",
        img: "https://covers.openlibrary.org/b/id/6979861-L.jpg"
    }
];

// =======================
//   Load Book Cards
// =======================
const container = document.getElementById("book-container");

if (container) {
    books.forEach((book, index) => {
        container.innerHTML += `
            <div class="col-md-4 mb-4">
                <div class="card shadow h-100">
                    <img src="${book.img}" class="card-img-top rounded" alt="${book.title}">
                    <div class="card-body d-flex flex-column">
                        <h5 class="card-title">${book.title}</h5>
                        <h6 class="text-muted mb-2">${book.author}</h6>

                        <p class="card-text d-none flex-grow-1" id="desc-${index}">
                            ${book.desc}
                        </p>

                        <button class="btn btn-primary mt-auto" onclick="toggleDesc(${index}, this)">
                            Read More
                        </button>
                    </div>
                </div>
            </div>
        `;
    });
}

// =======================
//   Read More Toggle
// =======================
function toggleDesc(i, btn) {
    const desc = document.getElementById(`desc-${i}`);
    if (desc) {
        desc.classList.toggle("d-none");
        btn.textContent = desc.classList.contains("d-none") ? "Read More" : "Read Less";
    }
}
