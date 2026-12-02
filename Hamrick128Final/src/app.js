// app.js runs in the browser.
//
// The browser can't talk to the database directly. Instead, it uses fetch()
// to send a message to one of our Netlify Functions (in netlify/functions/),
// and the function talks to the database.
//
// "async" and "await" are needed whenever we talk to the server.
// "await" just means: wait for the server to answer before moving on.


// READ: get all the books from the server and display them.
async function loadItems() {
    const response = await fetch("/api/get-items");
    const items = await response.json();

    const list = document.getElementById("item-list");
    list.innerHTML = "";

    for (const item of items) {
        list.innerHTML += `
            <li>
                <span class="book-info"></span>
                <button onclick="editItem(${item.id})">Edit</button>
                <button onclick="deleteItem(${item.id})">Delete</button>
            </li>
        `;

        const bookInfo = list.lastElementChild.querySelector(".book-info");
        bookInfo.textContent = item.title;

        const author = document.createElement("small");
        author.textContent = item.author || "Unknown Author";
        bookInfo.appendChild(author);
    }
}


// CREATE: add a new book using the title and author inputs.
async function addItem() {
    const titleInput = document.getElementById("title-input");
    const authorInput = document.getElementById("author-input");

    const title = titleInput.value;
    const author = authorInput.value;

    if (title === "" || author === "") {
        alert("Please enter both a book title and author!");
        return;
    }

    const response = await fetch("/api/add-item", {
        method: "POST",
        body: JSON.stringify({ title: title, author: author }),
    });

    if (!response.ok) {
        alert("Unable to add book.");
        return;
    }

    titleInput.value = "";
    authorInput.value = "";
    loadItems();
}


// UPDATE: ask for a new title and author, then save them.
async function editItem(id) {
    const newTitle = prompt("Enter the new book title:");

    if (newTitle === null || newTitle === "") {
        return;
    }

    const newAuthor = prompt("Enter the new author:");

    if (newAuthor === null || newAuthor === "") {
        return;
    }

    const response = await fetch("/api/update-item", {
        method: "POST",
        body: JSON.stringify({
            id: id,
            title: newTitle,
            author: newAuthor
        }),
    });

    if (!response.ok) {
        alert("Unable to update book.");
        return;
    }

    loadItems();
}


// DELETE: remove a book from the library.
async function deleteItem(id) {
    if (!confirm("Are you sure you want to delete this book?")) {
        return;
    }

    const response = await fetch("/api/delete-item", {
        method: "POST",
        body: JSON.stringify({ id: id }),
    });

    if (!response.ok) {
        alert("Unable to delete book.");
        return;
    }

    loadItems();
}

// Display the library as soon as the page opens.
loadItems();