let myLibrary = [];

class Book {
  constructor(id, title, author, pages, read) {
    this.id = id;
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
  }
  reading() {
    this.read = !this.read;
    return this.read;
  }
}

function addBookToLibrary(id, titile, author, pages, read) {
  const book = new Book(id, titile, author, pages, read);
  myLibrary.push(book);
}

function displayBooks(books) {
  const tableBody = document.querySelector("tbody");
  tableBody.replaceChildren();
  books.forEach((element) => {
    const tableRow = document.createElement("tr");
    tableBody.appendChild(tableRow);

    for (const value in element) {
      let isOwn = element.hasOwnProperty(value);
      if (isOwn) {
        const tableData = document.createElement("td");
        if (value === "read") {
          let toggleBtn = toggleReading(element);
          tableData.appendChild(toggleBtn);
        } else {
          tableData.textContent = element[value];
        }
        tableRow.appendChild(tableData);
      }
    }
    let removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";
    removeBtn.classList.add("remove-btn");
    removeBtn.id = element["id"];
    removeBtn.addEventListener("click", () => removeBook(element["id"]));
    let newTd = document.createElement("td");
    tableRow.appendChild(newTd);
    newTd.appendChild(removeBtn);
  });
}
function removeBook(id) {
  myLibrary = myLibrary.filter((book) => book.id != id);
  displayBooks(myLibrary);
}
function toggleReading(obj) {
  let readingToggleButton = document.createElement("button");
  readingToggleButton.id = "toggleBtn";
  if (obj["read"] === true) {
    readingToggleButton.classList.add("blue-button");
    readingToggleButton.textContent = "Yes";
  } else {
    readingToggleButton.classList.add("red-button");
    readingToggleButton.textContent = "No";
  }
  readingToggleButton.addEventListener("click", () => {
    if (!obj.reading()) {
      readingToggleButton.classList.replace("blue-button", "red-button");
      readingToggleButton.textContent = "No";
    } else {
      readingToggleButton.classList.replace("red-button", "blue-button");
      readingToggleButton.textContent = "Yes";
    }
  });
  return readingToggleButton;
}
addBookToLibrary(
  crypto.randomUUID(),
  "Atomic Habits",
  "James Clear",
  320,
  true,
);
addBookToLibrary(crypto.randomUUID(), "The Secret", "Rhonda Byrne", 198, true);
addBookToLibrary(
  crypto.randomUUID(),
  "The One Thing",
  "Gary W. Keller and Jay Papasan",
  240,
  false,
);
addBookToLibrary(crypto.randomUUID(), "Deep Work", "Cal Newport", 304, true);
addBookToLibrary(
  crypto.randomUUID(),
  "Thinking, Fast and Slow",
  "Daniel Kahneman",
  512,
  false,
);
addBookToLibrary(
  crypto.randomUUID(),
  "The Psychology of Money",
  "Morgan Housel",
  256,
  true,
);
addBookToLibrary(
  crypto.randomUUID(),
  "Rich Dad Poor Dad",
  "Robert T. Kiyosaki",
  336,
  false,
);
addBookToLibrary(
  crypto.randomUUID(),
  "Can't Hurt Me",
  "David Goggins",
  364,
  true,
);
addBookToLibrary(
  crypto.randomUUID(),
  "Make Time",
  "Jake Knapp and John Zeratsky",
  304,
  false,
);
addBookToLibrary(
  crypto.randomUUID(),
  "Essentialism",
  "Greg McKeown",
  272,
  true,
);

displayBooks(myLibrary);

const dialog = document.querySelector("dialog");
const showButton = document.querySelector("dialog + button");
const closeButton = document.querySelector("dialog .close-button");
const submitBtn = dialog.querySelector("#submitBtn");

const title = dialog.querySelector("#title");
const author = dialog.querySelector("#author");
const pages = dialog.querySelector("#pages");
const read = dialog.querySelector("#read");

const titleError = dialog.querySelector("#titleError");
const authorError = dialog.querySelector("#authorError");
const pageError = dialog.querySelector("#pageError");

// "Show the dialog" button opens the dialog modally
showButton.addEventListener("click", () => {
  dialog.showModal();
});

// "Close" button closes the dialog
closeButton.addEventListener("click", () => {
  dialog.close();
});

submitBtn.addEventListener("click", (event) => {
  event.preventDefault();
  if (title.value == "" || author.value == "" || pages.value == "") {
    if (title.value === "") {
      titleError.textContent = "Title is require *";
    } else {
      titleError.textContent = "";
    }
    if (pages.value === "") {
      pageError.textContent = "Page is require *";
    } else {
      pageError.textContent = "";
    }
    if (author.value === "") {
      authorError.textContent = "Author is require *";
    } else {
      authorError.textContent = "";
    }

    return;
  } else {
    addBookToLibrary(
      crypto.randomUUID(),
      title.value,
      author.value,
      pages.value,
      read.checked,
    );
    displayBooks(myLibrary);
    clearInput();
  }

  dialog.close();
});

function clearInput() {
  title.value = "";
  pages.value = "";
  author.value = "";
}
