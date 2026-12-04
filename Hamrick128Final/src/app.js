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

    const series = document.createElement("small");
    series.textContent = item.series || "Standalone";
    bookInfo.appendChild(series);

    const bookNumber = document.createElement("small");
    bookNumber.textContent = item.book_number
      ? "Book " + item.book_number
      : "";
    bookInfo.appendChild(bookNumber);

    const rating = document.createElement("small");
    rating.className = "book-rating";

    if (item.rating) {
      for (let i = 0; i < 5; i++) {
        const star = document.createElement("span");
        star.textContent = "★";
        star.className = "star";
        star.classList.toggle("on", i < item.rating);
        rating.appendChild(star);
      }
    } else {
      rating.textContent = "Not rated";
    }

    bookInfo.appendChild(rating);
  }
}


  // CREATE: add a new book using the input fields.
  async function addItem() {
    const titleInput = document.getElementById("title-input");
    const authorInput = document.getElementById("author-input");
    const seriesInput = document.getElementById("series-input");
    const bookNumberInput = document.getElementById("book-number-input");
    const ratingInput = document.getElementById("rating-input");

    const title = titleInput.value;
    const author = authorInput.value;
    const series = seriesInput.value;
    const bookNumber = bookNumberInput.value === ""
      ? null : Number(bookNumberInput.value);
    const rating = ratingInput.value === ""
      ? null : Number(ratingInput.value);

    if (title === "" || author === "") {
      alert("Please enter both a book title and author!");
      return;
    }

    if (bookNumber !== null &&
      (!Number.isInteger(bookNumber) || bookNumber < 1)) {
      alert("Please enter a valid book number!");
      return;
    }

    if (rating !== null &&
      (!Number.isInteger(rating) || rating < 1 || rating > 5)) {
      alert("Please enter a rating between 1 and 5!");
      return;
    }

    const response = await fetch("/api/add-item", {
      method: "POST",
      body: JSON.stringify({
        title: title,
        author: author,
        series: series,
        book_number: bookNumber,
        rating: rating
      }),
    });

    if (!response.ok) {
      alert("Unable to add book.");
      return;
    }

    titleInput.value = "";
    authorInput.value = "";
    seriesInput.value = "";
    bookNumberInput.value = "";
    ratingInput.value = "";

    loadItems();
  }

  // UPDATE: ask for new book details, then save them.
  async function editItem(id) {
    const newTitle = prompt("Enter the new book title:");

    if (newTitle === null || newTitle === "") {
      return;
    }

    const newAuthor = prompt("Enter the new author:");

    if (newAuthor === null || newAuthor === "") {
      return;
    }

    const newSeries = prompt("Enter the series name (optional):");

    if (newSeries === null) {
      return;
    }

    const bookNumberInput = prompt("Enter the book number (optional):");

    if (bookNumberInput === null) {
      return;
    }

    const newBookNumber = bookNumberInput === ""
      ? null : Number(bookNumberInput);

    if (newBookNumber !== null &&
      (!Number.isInteger(newBookNumber) || newBookNumber < 1)) {
      alert("Please enter a valid book number!");
      return;
    }

    const ratingInput = prompt("Enter a rating from 1 to 5 (optional):");

    if (ratingInput === null) {
      return;
    }

    const newRating = ratingInput === ""
      ? null : Number(ratingInput);

    if (newRating !== null &&
      (!Number.isInteger(newRating) || newRating < 1 || newRating > 5)) {
      alert("Please enter a rating between 1 and 5!");
      return;
    }

    const response = await fetch("/api/update-item", {
      method: "POST",
      body: JSON.stringify({
        id: id,
        title: newTitle,
        author: newAuthor,
        series: newSeries,
        book_number: newBookNumber,
        rating: newRating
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


  // Show the library as soon as the page opens
  loadItems();
