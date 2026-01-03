const books = [
    {
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        summary: "A classic American novel exploring themes of wealth, love, and the American Dream.",
        genre: "Classic Literature",
        img: "https://covers.openlibrary.org/b/id/7222246-L.jpg"
    },
    {
        title: "1984",
        author: "George Orwell",
        summary: "A dystopian novel that warns about totalitarianism, surveillance, and loss of freedom.",
        genre: "Dystopian Fiction",
        img: "https://covers.openlibrary.org/b/id/153541-L.jpg"
    },
    {
        title: "To Kill a Mockingbird",
        author: "Harper Lee",
        summary: "A story about racism, justice, and childhood innocence in the American South.",
        genre: "Historical Fiction / Social Justice",
        img: "https://covers.openlibrary.org/b/id/8228691-L.jpg"
    },
    {
        title: "The Alchemist",
        author: "Paulo Coelho",
        summary: "A philosophical novel about following your dreams and discovering your destiny.",
        genre: "Philosophical Fiction",
        img: "https://covers.openlibrary.org/b/id/8107896-L.jpg"
    },
    {
        title: "Harry Potter and the Sorcerer's Stone",
        author: "J.K. Rowling",
        summary: "The first book in the Harry Potter series, following Harry’s discovery of the magical world.",
        genre: "Fantasy / Young Adult",
        img: "https://covers.openlibrary.org/b/id/7984916-L.jpg"
    },
    {
        title: "The Hobbit",
        author: "J.R.R. Tolkien",
        summary: "A fantasy adventure about Bilbo Baggins’ journey to reclaim a treasure guarded by a dragon.",
        genre: "Fantasy Adventure",
        img: "https://covers.openlibrary.org/b/id/6979861-L.jpg"
    },
    {
        title: "The Innovators",
        author: "Walter Isaacson",
        summary: "A book telling the story of the inventors and thinkers who helped create the digital age.",
        genre: "Technology History / Biography",
        img: "https://covers.openlibrary.org/b/id/8225263-L.jpg"
    },
    {
        title: "The Fourth Industrial Revolution",
        author: "Klaus Schwab",
        summary: "A book exploring how emerging technologies are transforming society and the global economy.",
        genre: "Technology / Future Studies",
        img: "https://covers.openlibrary.org/b/id/12506357-L.jpg"
    }
];




const container = document.getElementById("books-container");
const searchInput = document.getElementById("search");
const genreFilter = document.getElementById("genreFilter");


// Render books

function renderBooks(list) {
  if (list.length === 0) {
    container.innerHTML = "<h6>No books found</h6>";
    return;   // ⛔️ توقف الفانكشن هنا و ماتكملش باقي الكود
    
  }

  container.innerHTML = list.map(book => `
    <div class="col-6 col-md-3 mb-3">
      <div class="card h-100 p-1">
        <img src="${book.img}" class="card-img-top" style="height:350px; object-fit:cover">
        <div class="card-body p-2">
          <h6 class="card-title fs-6">${book.title}</h6>
          <p class="fs-7 mb-1"><strong>Author:</strong> ${book.author}</p>
          <p class="fs-7 mb-1"><strong>Genre:</strong> ${book.genre}</p>
          <p class="fs-7 mb-1"><strong>Summary:</strong> ${book.summary}</p>
        </div>
      </div>
    </div>
  `).join("");
}

// Filter books

function applyFilters() {
  const q = searchInput.value.toLowerCase();
  const g = genreFilter.value;

  const filtered = books.filter(b =>
    b.title.toLowerCase().includes(q) &&
    (g === "all" || b.genre === g)
  );

  renderBooks(filtered);
}

// Events

searchInput.addEventListener("keyup", applyFilters);
genreFilter.addEventListener("change", applyFilters);

// Initial render
renderBooks(books);