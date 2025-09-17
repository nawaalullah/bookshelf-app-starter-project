const STORAGE_KEY = "BOOKSHELF_APPS";
let books = [];

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("bookForm");
    const searchForm =  document.getElementById("searchBook");

    // submit form add book
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        addBook();
    });

    // submit form search book
    searchForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const query = document
            .getElementById("searchBookTitle")
            .value.trim()
            .toLowerCase();
        renderBooks(query);
    });

    if (isStorageExist()) {
        loadDataFromStorage();
    }
});

function addBook() {
    const title = document.getElementById("bookFormTitle").value;
    const author = document.getElementById("bookFormAuthor").value;
    const year = parseInt(document.getElementById("bookFormYear").value);
    const isComplete = document.getElementById("bookFormIsComplete").checked;

    const bookObject = {
        id: +new Date(),
        title,
        author,
        year,
        isComplete,
    };

    books.push(bookObject);
    saveData();
    renderBooks();
    document.getElementById("bookForm").reset();
}

function renderBooks(searchQuery = "") {
    const incompleteBookList = document.getElementById("incompleteBookList");
    const completeBookList = document.getElementById("completeBookList");

    incompleteBookList.innerHTML = "";
    completeBookList.innerHTML = "";

    for (const book of books) {
        if (searchQuery && !book.title.toLowerCase().includes(searchQuery.toLowerCase())) {
            continue;
        }

        const bookElement = makeBookElement(book);
        if (book.isComplete) {
            completeBookList.append(bookElement);
        } else {
            incompleteBookList.append(bookElement);
        }
    }
}

function makeBookElement(book) {
    const bookContainer = document.createElement("div");
    bookContainer.setAttribute("data-bookid", book.id);
    bookContainer.setAttribute("data-testid", "bookItem");

    const titleEl = document.createElement("h3");
    titleEl.setAttribute("data-testid", "bookItemTitle");
    titleEl.innerText = book.title;

    const authorEl = document.createElement("p");
    authorEl.setAttribute("data-testid", "bookItemAuthor");
    authorEl.innerText = `Penulis: ${book.author}`;

    const yearEl = document.createElement("p");
    yearEl.setAttribute("data-testid", "bookItemYear");
    yearEl.innerText = `Tahun: ${book.year}`;

    const actionDiv = document.createElement("div");

    // Tombol pindah rak
    const toggleBtn = document.createElement("button");
    toggleBtn.setAttribute("data-testid", "bookItemIsCompleteButton");
    toggleBtn.innerText = book.isComplete ? "Belum selesai dibaca" : "Selesai dibaca";
    toggleBtn.addEventListener("click", () => {
        toggleBookStatus(book.id);
    });

     // Tombol hapus
    const deleteBtn = document.createElement("button");
    deleteBtn.setAttribute("data-testid", "bookItemDeleteButton");
    deleteBtn.innerText = "Hapus Buku";
    deleteBtn.addEventListener("click", () => {
        deleteBook(book.id);
    });

     // Tombol edit
    const editBtn = document.createElement("button");
    editBtn.setAttribute("data-testid", "bookItemEditButton");
    editBtn.innerText = "Edit Buku";
    editBtn.addEventListener("click", () => {
        editBook(book.id);
    });

    actionDiv.append(toggleBtn, deleteBtn, editBtn);

    bookContainer.append(titleEl, authorEl, yearEl, actionDiv);
    return bookContainer;
}

function toggleBookStatus(bookId) {
    const book = books.find((b) => b.id == bookId);
    if (book) {
        book.isComplete = !book.isComplete;
        saveData();
        renderBooks();
    }
}

function deleteBook(bookId) {
    const book = books.find((b) => b.id == bookId);
    if (!book) return;

    const confirmDelete = confirm(`Apakah kamu yakin ingin menghapus buku "${book.title}"?`);
    if (!confirmDelete) return;

    books = books.filter((b) => b.id != bookId);
    saveData();
    renderBooks();
}

function editBook(bookId) {
    const book = books.find((b) => b.id == bookId);
    if (!book) return;

    const newTitle = prompt("Edit Judul:", book.title);
    const newAuthor = prompt("Edit Penulis:", book.author);
    const newYear = prompt("Edit Tahun:", book.year);

    if (newTitle && newAuthor && newYear) {
        book.title = newTitle;
        book.author = newAuthor;
        book.year = parseInt(newYear);
        saveData();
        renderBooks();
    }
}

// local storage
function saveData() {
    if (isStorageExist()) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
    }
}

function loadDataFromStorage() {
    const serializedData = localStorage.getItem(STORAGE_KEY);
    if (serializedData) {
        books = JSON.parse(serializedData);
    }
    renderBooks();
}

function isStorageExist() {
    if (typeof Storage === "undefined"

    ) {
        alert("Browser kamu tidak mendukung local Storage");
        return false;
    }
    return true;
}