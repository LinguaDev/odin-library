const myLibrary = [];
const libraryContainer = document.querySelector('#libraryContainer');
const bookDialog = document.querySelector('#bookDialog');

function Book(title, author, pages, read) {
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
}

Book.prototype.toggleRead = function() {
    this.read = !this.read;
};

function addBookToLibrary(title, author, pages, read) {
    const newBook = new Book(title, author, pages, read);
    myLibrary.push(newBook);
    displayBooks();
}

function displayBooks() {
    libraryContainer.innerHTML = '';
    myLibrary.forEach(book => {
        const card = document.createElement('div');
        card.className = 'card';
        card.dataset.id = book.id;
        card.innerHTML = `
            <h3>${book.title}</h3>
            <p>${book.author}</p>
            <p>${book.pages} pages</p>
            <p>Status: ${book.read ? 'Read' : 'Not Read'}</p>
            <button class="toggleBtn">Toggle Read</button>
            <button class="removeBtn">Remove</button>
        `;
        libraryContainer.appendChild(card);
    });
}

// Event Listeners
document.querySelector('#openModal').addEventListener('click', () => bookDialog.showModal());
document.querySelector('#closeModal').addEventListener('click', () => bookDialog.close());

document.querySelector('#bookForm').addEventListener('submit', (e) => {
    e.preventDefault();
    addBookToLibrary(
        document.querySelector('#title').value,
        document.querySelector('#author').value,
        document.querySelector('#pages').value,
        document.querySelector('#read').checked
    );
    e.target.reset();
    bookDialog.close();
});

libraryContainer.addEventListener('click', (e) => {
    const id = e.target.parentElement.dataset.id;
    const book = myLibrary.find(b => b.id === id);
    
    if (e.target.classList.contains('removeBtn')) {
        const index = myLibrary.indexOf(book);
        myLibrary.splice(index, 1);
        displayBooks();
    } else if (e.target.classList.contains('toggleBtn')) {
        book.toggleRead();
        displayBooks();
    }
});